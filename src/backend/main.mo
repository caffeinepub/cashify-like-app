import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Float "mo:core/Float";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Iter "mo:core/Iter";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type DeviceCategory = {
    #smartphones;
    #tablets;
    #laptops;
    #smartwatches;
  };

  type DeviceStatus = { #available; #sold; #reserved };
  type RefurbishmentGrade = { #likeNew; #good; #fair };

  type Device = {
    id : Nat;
    name : Text;
    brand : Text;
    category : DeviceCategory;
    imageUrl : Text;
    status : DeviceStatus;
    purchasePrice : Float;
    refurbishmentGrade : RefurbishmentGrade;
    warrantyInfo : Text;
  };

  type DeviceCondition = {
    screenCondition : Text;
    bodyCondition : Text;
    functionalIssues : Bool;
    age : Nat; // in months
    accessoriesIncluded : Bool;
  };

  type SaleStatus = {
    #quotePending;
    #pickupScheduled;
    #deviceReceived;
    #paymentProcessed;
  };

  type PickupSchedule = {
    date : Text;
    timeSlot : Text;
    address : Text;
  };

  type SaleRequest = {
    deviceId : Nat;
    condition : DeviceCondition;
    priceQuote : Float;
    pickupSchedule : ?PickupSchedule;
    status : SaleStatus;
    timestamp : Time.Time;
  };

  type PurchaseStatus = { #pending; #confirmed; #shipped; #delivered };

  type PurchaseRequest = {
    deviceId : Nat;
    buyerPrincipal : Principal;
    purchasePrice : Float;
    purchaseDate : Time.Time;
    deliveryAddress : Text;
    status : PurchaseStatus;
  };

  type RepairRequest = {
    requestId : Nat;
    userPrincipal : Principal;
    deviceCategory : Text;
    deviceBrand : Text;
    deviceModel : Text;
    issueDescription : Text;
    preferredDate : Text;
    preferredTimeSlot : Text;
    address : Text;
    repairStatus : Text; // #pending | #scheduled | #inProgress | #completed | #cancelled
    requestDate : Int;
    estimatedCost : ?Nat;
  };

  type AccessoryAvailability = {
    #available;
    #out_of_stock;
  };

  type Accessory = {
    accessoryId : Nat;
    name : Text;
    category : Text; // E.g., "Charger", "Case"
    compatibleDeviceCategories : [Text];
    description : Text;
    price : Nat; // In cents for simplicity
    imageUrl : Text;
    stockQuantity : Nat;
    availability : AccessoryAvailability;
  };

  type AccessoryPurchaseStatus = {
    #pending;
    #confirmed;
    #shipped;
    #delivered;
  };

  type AccessoryPurchaseRequest = {
    purchaseId : Nat;
    accessoryId : Nat;
    buyerPrincipal : Principal;
    quantity : Nat;
    totalPrice : Nat;
    purchaseDate : Int;
    deliveryAddress : Text;
    purchaseStatus : AccessoryPurchaseStatus;
  };

  module Device {
    public func compare(device1 : Device, device2 : Device) : Order.Order {
      switch (device1.category, device2.category) {
        case (_, _) {
          switch (Text.compare(device1.name, device2.name)) {
            case (#equal) { Text.compare(device1.brand, device2.brand) };
            case (order) { order };
          };
        };
      };
    };
  };

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let devices = Map.empty<Nat, Device>();
  let purchaseRequests = Map.empty<Nat, PurchaseRequest>();
  let repairRequests = Map.empty<Nat, RepairRequest>();
  let accessories = Map.empty<Nat, Accessory>();
  let accessoryPurchaseRequests = Map.empty<Nat, AccessoryPurchaseRequest>();

  var nextDeviceId = 1;
  var nextRepairRequestId = 1;
  var nextAccessoryId = 1;
  var nextAccessoryPurchaseId = 1;

  // Device Management (Admin-only)
  public shared ({ caller }) func addDevice(
    name : Text,
    brand : Text,
    category : DeviceCategory,
    imageUrl : Text,
    purchasePrice : Float,
    refurbishmentGrade : RefurbishmentGrade,
    warrantyInfo : Text,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Only admin can add device");
    };

    let deviceId = nextDeviceId;
    let device : Device = {
      id = deviceId;
      name;
      brand;
      category;
      imageUrl;
      status = #available;
      purchasePrice;
      refurbishmentGrade;
      warrantyInfo;
    };
    devices.add(deviceId, device);
    nextDeviceId += 1;
    deviceId;
  };

  // Public query functions (no auth required)
  public query ({ caller }) func getDevicesByCategory(category : DeviceCategory) : async [Device] {
    devices.values().toArray().filter(func(device) { device.category == category });
  };

  public query ({ caller }) func getAvailableDevicesByCategoryAndGrade(
    category : DeviceCategory,
    grade : RefurbishmentGrade,
  ) : async [Device] {
    devices.values().toArray().filter(
      func(device) {
        device.category == category and
        device.refurbishmentGrade == grade and
        device.status == #available
      }
    );
  };

  public query ({ caller }) func getAvailableDevices() : async [Device] {
    devices.values().toArray().filter(func(device) { device.status == #available });
  };

  public query ({ caller }) func getDevice(deviceId : Nat) : async ?Device {
    devices.get(deviceId);
  };

  public query ({ caller }) func calculatePriceQuote(deviceId : Nat, condition : DeviceCondition) : async Float {
    let basePrice = switch (devices.get(deviceId)) {
      case (null) { Runtime.trap("Device not found") };
      case (?_) { 100.0 };
    };

    var price = basePrice;

    switch (condition.screenCondition) {
      case ("poor") { price *= 0.8 };
      case ("average") { price *= 0.9 };
      case ("good") { price *= 1.0 };
      case ("like new") { price *= 1.1 };
      case (_) {};
    };

    switch (condition.bodyCondition) {
      case ("poor") { price *= 0.85 };
      case ("average") { price *= 0.92 };
      case ("good") { price *= 1.0 };
      case ("like new") { price *= 1.05 };
      case (_) {};
    };

    if (condition.functionalIssues) { price *= 0.7 };
    if (condition.age > 24) { price *= 0.75 };
    if (not condition.accessoriesIncluded) { price *= 0.95 };

    price;
  };

  // Purchase Request Management
  public shared ({ caller }) func createPurchaseRequest(
    deviceId : Nat,
    purchasePrice : Float,
    deliveryAddress : Text,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Only users can create purchase requests");
    };

    let device = switch (devices.get(deviceId)) {
      case (null) { Runtime.trap("Device not found") };
      case (?dev) {
        if (dev.status != #available) {
          Runtime.trap("Device not available for purchase");
        };
        dev;
      };
    };

    let purchaseRequest : PurchaseRequest = {
      deviceId;
      buyerPrincipal = caller;
      purchasePrice;
      purchaseDate = Time.now();
      deliveryAddress;
      status = #pending;
    };

    purchaseRequests.add(deviceId, purchaseRequest);

    let updatedDevice = { device with status = #reserved };
    devices.add(deviceId, updatedDevice);

    deviceId;
  };

  public shared ({ caller }) func updatePurchaseStatus(deviceId : Nat, status : PurchaseStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Only admin can update purchase status");
    };

    let purchaseRequest = switch (purchaseRequests.get(deviceId)) {
      case (null) { Runtime.trap("Purchase request not found") };
      case (?pr) { pr };
    };

    let updatedPurchaseRequest = { purchaseRequest with status };
    purchaseRequests.add(deviceId, updatedPurchaseRequest);

    if (status == #delivered) {
      let device = switch (devices.get(deviceId)) {
        case (null) { Runtime.trap("Device not found") };
        case (?dev) { dev };
      };
      let updatedDevice = { device with status = #sold };
      devices.add(deviceId, updatedDevice);
    };
  };

  public shared ({ caller }) func createRepairRequest(
    deviceCategory : Text,
    deviceBrand : Text,
    deviceModel : Text,
    issueDescription : Text,
    preferredDate : Text,
    preferredTimeSlot : Text,
    address : Text,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Only users can create repair requests");
    };

    let requestId = nextRepairRequestId;
    let requestDate = Time.now();

    let repairRequest : RepairRequest = {
      requestId;
      userPrincipal = caller;
      deviceCategory;
      deviceBrand;
      deviceModel;
      issueDescription;
      preferredDate;
      preferredTimeSlot;
      address;
      repairStatus = "pending";
      requestDate;
      estimatedCost = null;
    };

    repairRequests.add(requestId, repairRequest);
    nextRepairRequestId += 1;
    requestId;
  };

  public query ({ caller }) func getUserRepairRequests() : async [RepairRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view repair requests");
    };
    repairRequests.values().toArray().filter(func(request) { request.userPrincipal == caller });
  };

  public shared ({ caller }) func updateRepairStatus(
    requestId : Nat,
    repairStatus : Text,
    estimatedCost : ?Nat,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Only admin can update repair status");
    };

    let repairRequest = switch (repairRequests.get(requestId)) {
      case (null) { Runtime.trap("Repair request not found") };
      case (?request) { request };
    };

    let updatedRepairRequest = { repairRequest with repairStatus; estimatedCost };
    repairRequests.add(requestId, updatedRepairRequest);
  };

  public query ({ caller }) func getAllRepairRequests() : async [RepairRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all repair requests");
    };
    let iter = repairRequests.values();
    iter.toArray();
  };

  // Accessory Management
  public shared ({ caller }) func addAccessory(
    name : Text,
    category : Text,
    compatibleDeviceCategories : [Text],
    description : Text,
    price : Nat,
    imageUrl : Text,
    stockQuantity : Nat,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Only admin can add accessories");
    };

    let accessoryId = nextAccessoryId;
    let accessory : Accessory = {
      accessoryId;
      name;
      category;
      compatibleDeviceCategories;
      description;
      price;
      imageUrl;
      stockQuantity;
      availability = if (stockQuantity > 0) { #available } else {
        #out_of_stock;
      };
    };

    accessories.add(accessoryId, accessory);
    nextAccessoryId += 1;
    accessoryId;
  };

  public shared ({ caller }) func updateAccessoryStock(
    accessoryId : Nat,
    stockQuantity : Nat,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Only admin can update accessory stock");
    };

    let accessory = switch (accessories.get(accessoryId)) {
      case (null) { Runtime.trap("Accessory not found") };
      case (?acc) { acc };
    };

    let updatedAccessory = {
      accessory with
      stockQuantity;
      availability = if (stockQuantity > 0) { #available } else {
        #out_of_stock;
      };
    };
    accessories.add(accessoryId, updatedAccessory);
  };

  public query ({ caller }) func getAvailableAccessories() : async [Accessory] {
    accessories.values().toArray().filter(func(accessory) { accessory.stockQuantity > 0 });
  };

  public query ({ caller }) func getAccessoriesByCategory(category : Text) : async [Accessory] {
    accessories.values().toArray().filter(func(accessory) { accessory.category == category });
  };

  public shared ({ caller }) func createAccessoryPurchase(
    accessoryId : Nat,
    quantity : Nat,
    deliveryAddress : Text,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Only users can purchase accessories");
    };

    let accessory = switch (accessories.get(accessoryId)) {
      case (null) { Runtime.trap("Accessory not found") };
      case (?acc) {
        if (acc.stockQuantity < quantity) {
          Runtime.trap("Not enough stock available");
        };
        acc;
      };
    };

    let totalPrice = accessory.price * quantity;
    let purchaseId = nextAccessoryPurchaseId;
    let purchaseDate = Time.now();

    let purchaseRequest : AccessoryPurchaseRequest = {
      purchaseId;
      accessoryId;
      buyerPrincipal = caller;
      quantity;
      totalPrice;
      purchaseDate;
      deliveryAddress;
      purchaseStatus = #pending;
    };

    accessoryPurchaseRequests.add(purchaseId, purchaseRequest);

    let updatedAccessory = {
      accessory with
      stockQuantity = accessory.stockQuantity - quantity;
      availability = if (accessory.stockQuantity - quantity > 0) {
        #available;
      } else { #out_of_stock };
    };

    accessories.add(accessoryId, updatedAccessory);
    nextAccessoryPurchaseId += 1;
    purchaseId;
  };

  public shared ({ caller }) func updateAccessoryPurchaseStatus(
    purchaseId : Nat,
    status : AccessoryPurchaseStatus,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Only admin can update accessory purchase status");
    };

    let purchaseRequest = switch (accessoryPurchaseRequests.get(purchaseId)) {
      case (null) { Runtime.trap("Purchase request not found") };
      case (?pr) { pr };
    };

    let updatedPurchaseRequest = { purchaseRequest with purchaseStatus = status };
    accessoryPurchaseRequests.add(purchaseId, updatedPurchaseRequest);
  };

  public query ({ caller }) func getUserAccessoryPurchases() : async [AccessoryPurchaseRequest] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Only users can view their purchases");
    };

    accessoryPurchaseRequests.values().toArray().filter(
      func(request) { request.buyerPrincipal == caller },
    );
  };

  public query ({ caller }) func getAllAccessories() : async [Accessory] {
    accessories.values().toArray();
  };
};
