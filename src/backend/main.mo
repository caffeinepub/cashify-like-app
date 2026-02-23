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
import Set "mo:core/Set";
import List "mo:core/List";
import Migration "migration";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Specify the data migration function in the with-clause
(with migration = Migration.run)
actor {
  type DeviceCategory = {
    #smartphones;
    #tablets;
    #laptops;
    #smartwatches;
  };

  type DeviceStatus = { #available; #sold; #reserved };
  type RefurbishmentGrade = { #likeNew; #good; #fair };

  public type Brand = {
    id : Nat;
    name : Text;
  };

  public type Model = {
    id : Nat;
    name : Text;
    brandId : Nat;
    category : DeviceCategory;
  };

  type Device = {
    id : Nat;
    name : Text;
    brandId : Nat;
    modelId : Nat;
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
    repairStatus : Text;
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
    category : Text;
    compatibleDeviceCategories : [Text];
    description : Text;
    price : Nat;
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

  public type UserProfile = {
    name : Text;
    email : Text;
    phone : Text;
    address : Text;
  };

  module Device {
    public func compare(device1 : Device, device2 : Device) : Order.Order {
      switch (device1.category, device2.category) {
        case (_, _) {
          switch (Text.compare(device1.name, device2.name)) {
            case (#equal) { Nat.compare(device1.brandId, device2.brandId) };
            case (order) { order };
          };
        };
      };
    };
  };

  // Data Stores
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let brands = Map.empty<Nat, Brand>();
  let models = Map.empty<Nat, Model>();
  let devices = Map.empty<Nat, Device>();
  let purchaseRequests = Map.empty<Nat, PurchaseRequest>();
  let repairRequests = Map.empty<Nat, RepairRequest>();
  let accessories = Map.empty<Nat, Accessory>();
  let accessoryPurchaseRequests = Map.empty<Nat, AccessoryPurchaseRequest>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextBrandId = 1;
  var nextModelId = 1;
  var nextDeviceId = 1;
  var nextRepairRequestId = 1;
  var nextAccessoryId = 1;
  var nextAccessoryPurchaseId = 1;

  // Brand Management (Admin-only)
  public shared ({ caller }) func addBrand(name : Text) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add brands");
    };

    let brandId = nextBrandId;
    let brand : Brand = { id = brandId; name };
    brands.add(brandId, brand);
    nextBrandId += 1;
    brandId;
  };

  public query ({ caller }) func getBrands() : async [Brand] {
    brands.values().toArray();
  };

  public query ({ caller }) func getBrand(id : Nat) : async ?Brand {
    brands.get(id);
  };

  public shared ({ caller }) func updateBrand(id : Nat, name : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update brands");
    };

    switch (brands.get(id)) {
      case (null) { Runtime.trap("Brand not found") };
      case (?_) {
        let updatedBrand : Brand = { id; name };
        brands.add(id, updatedBrand);
      };
    };
  };

  public shared ({ caller }) func deleteBrand(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete brands");
    };

    brands.remove(id);
  };

  // Model Management (Admin-only)
  public shared ({ caller }) func addModel(name : Text, brandId : Nat, category : DeviceCategory) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add models");
    };

    if (brands.get(brandId) == null) {
      Runtime.trap("Brand not found");
    };

    let modelId = nextModelId;
    let model : Model = {
      id = modelId;
      name;
      brandId;
      category;
    };
    models.add(modelId, model);
    nextModelId += 1;
    modelId;
  };

  public query ({ caller }) func getModels() : async [Model] {
    models.values().toArray();
  };

  public query ({ caller }) func getModelsByBrand(brandId : Nat) : async [Model] {
    models.values().toArray().filter(func(model) { model.brandId == brandId });
  };

  public query ({ caller }) func getModel(id : Nat) : async ?Model {
    models.get(id);
  };

  public shared ({ caller }) func updateModel(
    id : Nat,
    name : Text,
    brandId : Nat,
    category : DeviceCategory,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update models");
    };

    if (brands.get(brandId) == null) {
      Runtime.trap("Brand not found");
    };

    switch (models.get(id)) {
      case (null) { Runtime.trap("Model not found") };
      case (?_) {
        let updatedModel : Model = {
          id;
          name;
          brandId;
          category;
        };
        models.add(id, updatedModel);
      };
    };
  };

  public shared ({ caller }) func deleteModel(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete models");
    };

    models.remove(id);
  };

  // Device Management (Admin-only)
  public shared ({ caller }) func addDevice(
    name : Text,
    brandId : Nat,
    modelId : Nat,
    category : DeviceCategory,
    imageUrl : Text,
    purchasePrice : Float,
    refurbishmentGrade : RefurbishmentGrade,
    warrantyInfo : Text,
  ) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add devices");
    };

    if (brands.get(brandId) == null) { Runtime.trap("Brand not found") };
    if (models.get(modelId) == null) { Runtime.trap("Model not found") };

    let deviceId = nextDeviceId;
    let device : Device = {
      id = deviceId;
      name;
      brandId;
      modelId;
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

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public query functions (no auth required - accessible to all)
  public query func getDevicesByCategory(category : DeviceCategory) : async [Device] {
    devices.values().toArray().filter(func(device) { device.category == category });
  };

  public query func getAvailableDevicesByCategoryAndGrade(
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

  public query func getAvailableDevices() : async [Device] {
    devices.values().toArray().filter(func(device) { device.status == #available });
  };

  public query func getDevice(deviceId : Nat) : async ?Device {
    devices.get(deviceId);
  };

  public query func calculatePriceQuote(deviceId : Nat, condition : DeviceCondition) : async Float {
    let basePrice = switch (devices.get(deviceId)) {
      case (null) { Runtime.trap("Device not found") };
      case (?device) { device.purchasePrice };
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
      Runtime.trap("Unauthorized: Only users can create purchase requests");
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
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update purchase status");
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

  // Repair Request Management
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
      Runtime.trap("Unauthorized: Only users can create repair requests");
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

    if (AccessControl.isAdmin(accessControlState, caller)) {
      repairRequests.values().toArray();
    } else {
      repairRequests.values().toArray().filter(func(request) { request.userPrincipal == caller });
    };
  };

  public shared ({ caller }) func updateRepairStatus(
    requestId : Nat,
    repairStatus : Text,
    estimatedCost : ?Nat,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update repair status");
    };

    let repairRequest = switch (repairRequests.get(requestId)) {
      case (null) { Runtime.trap("Repair request not found") };
      case (?request) { request };
    };

    let updatedRepairRequest = { repairRequest with repairStatus; estimatedCost };
    repairRequests.add(requestId, updatedRepairRequest);
  };

  public query ({ caller }) func getAllRepairRequests() : async [RepairRequest] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all repair requests");
    };
    repairRequests.values().toArray();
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
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add accessories");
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
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update accessory stock");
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

  public query func getAvailableAccessories() : async [Accessory] {
    accessories.values().toArray().filter(func(accessory) { accessory.stockQuantity > 0 });
  };

  public query func getAccessoriesByCategory(category : Text) : async [Accessory] {
    accessories.values().toArray().filter(func(accessory) { accessory.category == category });
  };

  public query func getAllAccessories() : async [Accessory] {
    accessories.values().toArray();
  };

  public shared ({ caller }) func createAccessoryPurchase(
    accessoryId : Nat,
    quantity : Nat,
    deliveryAddress : Text,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can purchase accessories");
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
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update accessory purchase status");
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
      Runtime.trap("Unauthorized: Only users can view purchases");
    };

    if (AccessControl.isAdmin(accessControlState, caller)) {
      accessoryPurchaseRequests.values().toArray();
    } else {
      accessoryPurchaseRequests.values().toArray().filter(
        func(request) { request.buyerPrincipal == caller },
      );
    };
  };
};

