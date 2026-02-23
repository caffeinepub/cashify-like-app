import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { DeviceCategory, DeviceCondition, RefurbishmentGrade, type Device, type RepairRequest, type Accessory, type AccessoryPurchaseRequest } from '../backend';
import { Principal } from '@icp-sdk/core/principal';

// Local type definitions for sale functionality (backend types removed)
export enum SaleStatus {
  quotePending = 'quotePending',
  pickupScheduled = 'pickupScheduled',
  deviceReceived = 'deviceReceived',
  paymentProcessed = 'paymentProcessed',
}

export interface PickupSchedule {
  date: string;
  timeSlot: string;
  address: string;
}

export interface SaleRequest {
  deviceId: bigint;
  condition: DeviceCondition;
  priceQuote: number;
  pickupSchedule?: PickupSchedule;
  status: SaleStatus;
  timestamp: bigint;
}

export function useGetDevicesByCategory(category: DeviceCategory) {
  const { actor, isFetching } = useActor();

  return useQuery<Device[]>({
    queryKey: ['devices', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDevicesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCalculatePriceQuote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ deviceId, condition }: { deviceId: bigint; condition: DeviceCondition }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.calculatePriceQuote(deviceId, condition);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['price-quote'] });
    },
  });
}

export function useCreateSaleRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ deviceId, condition, priceQuote }: { deviceId: bigint; condition: DeviceCondition; priceQuote: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      // TODO: Backend needs to implement createSaleRequest method
      throw new Error('Sale functionality not yet implemented in backend');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-sales'] });
    },
  });
}

export function useSchedulePickup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ deviceId, date, timeSlot, address }: { deviceId: bigint; date: string; timeSlot: string; address: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      // TODO: Backend needs to implement schedulePickup method
      throw new Error('Pickup scheduling not yet implemented in backend');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-sales'] });
    },
  });
}

export function useGetUserSales(userPrincipal?: Principal) {
  const { actor, isFetching } = useActor();

  return useQuery<SaleRequest[]>({
    queryKey: ['user-sales', userPrincipal?.toString()],
    queryFn: async () => {
      if (!actor || !userPrincipal) return [];
      // TODO: Backend needs to implement getUserSales method
      return [];
    },
    enabled: !!actor && !isFetching && !!userPrincipal,
  });
}

export function useAddDevice() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      name, 
      brand, 
      category, 
      imageUrl,
      purchasePrice = 0,
      refurbishmentGrade = RefurbishmentGrade.good,
      warrantyInfo = '90-day warranty'
    }: { 
      name: string; 
      brand: string; 
      category: DeviceCategory; 
      imageUrl: string;
      purchasePrice?: number;
      refurbishmentGrade?: RefurbishmentGrade;
      warrantyInfo?: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addDevice(name, brand, category, imageUrl, purchasePrice, refurbishmentGrade, warrantyInfo);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
    },
  });
}

export function useAvailableDevices() {
  const { actor, isFetching } = useActor();

  return useQuery<Device[]>({
    queryKey: ['availableDevices'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableDevices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAvailableDevicesByCategoryAndGrade(category: DeviceCategory, grade: RefurbishmentGrade) {
  const { actor, isFetching } = useActor();

  return useQuery<Device[]>({
    queryKey: ['availableDevices', category, grade],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableDevicesByCategoryAndGrade(category, grade);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePurchase() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ deviceId, purchasePrice, deliveryAddress }: { deviceId: bigint; purchasePrice: number; deliveryAddress: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createPurchaseRequest(deviceId, purchasePrice, deliveryAddress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableDevices'] });
      queryClient.invalidateQueries({ queryKey: ['userPurchases'] });
    },
  });
}

export function useUserPurchases() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['userPurchases'],
    queryFn: async () => {
      if (!actor) return [];
      // Backend doesn't have getUserPurchases yet, return empty array
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateRepairRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      deviceCategory,
      deviceBrand,
      deviceModel,
      issueDescription,
      preferredDate,
      preferredTimeSlot,
      address,
    }: {
      deviceCategory: string;
      deviceBrand: string;
      deviceModel: string;
      issueDescription: string;
      preferredDate: string;
      preferredTimeSlot: string;
      address: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createRepairRequest(
        deviceCategory,
        deviceBrand,
        deviceModel,
        issueDescription,
        preferredDate,
        preferredTimeSlot,
        address
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userRepairRequests'] });
    },
  });
}

export function useUserRepairRequests() {
  const { actor, isFetching } = useActor();

  return useQuery<RepairRequest[]>({
    queryKey: ['userRepairRequests'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserRepairRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateRepairStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      requestId,
      repairStatus,
      estimatedCost,
    }: {
      requestId: bigint;
      repairStatus: string;
      estimatedCost: bigint | null;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateRepairStatus(requestId, repairStatus, estimatedCost);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userRepairRequests'] });
    },
  });
}

// Accessory hooks
export function useAvailableAccessories() {
  const { actor, isFetching } = useActor();

  return useQuery<Accessory[]>({
    queryKey: ['availableAccessories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableAccessories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAccessoriesByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Accessory[]>({
    queryKey: ['accessories', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAccessoriesByCategory(category);
    },
    enabled: !!actor && !isFetching && category !== 'All',
  });
}

export function useCreateAccessoryPurchase() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      accessoryId,
      quantity,
      deliveryAddress,
    }: {
      accessoryId: bigint;
      quantity: bigint;
      deliveryAddress: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createAccessoryPurchase(accessoryId, quantity, deliveryAddress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableAccessories'] });
      queryClient.invalidateQueries({ queryKey: ['accessories'] });
      queryClient.invalidateQueries({ queryKey: ['userAccessoryPurchases'] });
    },
  });
}

export function useUserAccessoryPurchases() {
  const { actor, isFetching } = useActor();

  return useQuery<AccessoryPurchaseRequest[]>({
    queryKey: ['userAccessoryPurchases'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserAccessoryPurchases();
    },
    enabled: !!actor && !isFetching,
  });
}
