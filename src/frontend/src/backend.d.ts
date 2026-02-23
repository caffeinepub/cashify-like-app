import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Accessory {
    stockQuantity: bigint;
    accessoryId: bigint;
    name: string;
    description: string;
    availability: AccessoryAvailability;
    imageUrl: string;
    category: string;
    price: bigint;
    compatibleDeviceCategories: Array<string>;
}
export interface DeviceCondition {
    age: bigint;
    bodyCondition: string;
    screenCondition: string;
    functionalIssues: boolean;
    accessoriesIncluded: boolean;
}
export interface RepairRequest {
    requestId: bigint;
    issueDescription: string;
    repairStatus: string;
    preferredTimeSlot: string;
    userPrincipal: Principal;
    preferredDate: string;
    address: string;
    deviceBrand: string;
    estimatedCost?: bigint;
    deviceCategory: string;
    requestDate: bigint;
    deviceModel: string;
}
export interface AccessoryPurchaseRequest {
    deliveryAddress: string;
    purchaseDate: bigint;
    accessoryId: bigint;
    purchaseStatus: AccessoryPurchaseStatus;
    buyerPrincipal: Principal;
    quantity: bigint;
    totalPrice: bigint;
    purchaseId: bigint;
}
export interface Device {
    id: bigint;
    status: DeviceStatus;
    purchasePrice: number;
    name: string;
    refurbishmentGrade: RefurbishmentGrade;
    imageUrl: string;
    category: DeviceCategory;
    brand: string;
    warrantyInfo: string;
}
export enum AccessoryAvailability {
    available = "available",
    out_of_stock = "out_of_stock"
}
export enum AccessoryPurchaseStatus {
    shipped = "shipped",
    pending = "pending",
    delivered = "delivered",
    confirmed = "confirmed"
}
export enum DeviceCategory {
    laptops = "laptops",
    smartwatches = "smartwatches",
    tablets = "tablets",
    smartphones = "smartphones"
}
export enum DeviceStatus {
    sold = "sold",
    reserved = "reserved",
    available = "available"
}
export enum RefurbishmentGrade {
    fair = "fair",
    good = "good",
    likeNew = "likeNew"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAccessory(name: string, category: string, compatibleDeviceCategories: Array<string>, description: string, price: bigint, imageUrl: string, stockQuantity: bigint): Promise<bigint>;
    addDevice(name: string, brand: string, category: DeviceCategory, imageUrl: string, purchasePrice: number, refurbishmentGrade: RefurbishmentGrade, warrantyInfo: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    calculatePriceQuote(deviceId: bigint, condition: DeviceCondition): Promise<number>;
    createAccessoryPurchase(accessoryId: bigint, quantity: bigint, deliveryAddress: string): Promise<bigint>;
    createPurchaseRequest(deviceId: bigint, purchasePrice: number, deliveryAddress: string): Promise<bigint>;
    createRepairRequest(deviceCategory: string, deviceBrand: string, deviceModel: string, issueDescription: string, preferredDate: string, preferredTimeSlot: string, address: string): Promise<bigint>;
    getAccessoriesByCategory(category: string): Promise<Array<Accessory>>;
    getAllAccessories(): Promise<Array<Accessory>>;
    getAllRepairRequests(): Promise<Array<RepairRequest>>;
    getAvailableAccessories(): Promise<Array<Accessory>>;
    getAvailableDevices(): Promise<Array<Device>>;
    getAvailableDevicesByCategoryAndGrade(category: DeviceCategory, grade: RefurbishmentGrade): Promise<Array<Device>>;
    getCallerUserRole(): Promise<UserRole>;
    getDevice(deviceId: bigint): Promise<Device | null>;
    getDevicesByCategory(category: DeviceCategory): Promise<Array<Device>>;
    getUserAccessoryPurchases(): Promise<Array<AccessoryPurchaseRequest>>;
    getUserRepairRequests(): Promise<Array<RepairRequest>>;
    isCallerAdmin(): Promise<boolean>;
    updateAccessoryPurchaseStatus(purchaseId: bigint, status: AccessoryPurchaseStatus): Promise<void>;
    updateAccessoryStock(accessoryId: bigint, stockQuantity: bigint): Promise<void>;
    updatePurchaseStatus(deviceId: bigint, status: PurchaseStatus): Promise<void>;
    updateRepairStatus(requestId: bigint, repairStatus: string, estimatedCost: bigint | null): Promise<void>;
}
