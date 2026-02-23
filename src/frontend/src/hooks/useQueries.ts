import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { DeviceCategory, DeviceCondition, RefurbishmentGrade, type Device, type RepairRequest, type Accessory, type AccessoryPurchaseRequest, type UserProfile, type Brand, type Model } from '../backend';
import { Principal } from '@icp-sdk/core/principal';

// Local type definitions for sale functionality (not yet implemented in backend)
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

// Brand queries
export function useBrands() {
  const { actor, isFetching } = useActor();

  return useQuery<Brand[]>({
    queryKey: ['brands'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBrands();
    },
    enabled: !!actor && !isFetching,
  });
}

// Model queries
export function useModelsByBrand(brandId: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Model[]>({
    queryKey: ['models', brandId?.toString()],
    queryFn: async () => {
      if (!actor || brandId === null) return [];
      return actor.getModelsByBrand(brandId);
    },
    enabled: !!actor && !isFetching && brandId !== null,
  });
}

// Device queries
export function useGetDevicesByCategory(category: DeviceCategory, brandId?: bigint | null, modelId?: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Device[]>({
    queryKey: ['devices', category, brandId?.toString(), modelId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      const devices = await actor.getDevicesByCategory(category);
      
      // Client-side filtering by brand and model
      let filtered = devices;
      if (brandId !== null && brandId !== undefined) {
        filtered = filtered.filter(device => device.brandId === brandId);
      }
      if (modelId !== null && modelId !== undefined) {
        filtered = filtered.filter(device => device.modelId === modelId);
      }
      
      return filtered;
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

// Sale request functionality - not yet implemented in backend
export function useCreateSaleRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ deviceId, condition, priceQuote }: { deviceId: bigint; condition: DeviceCondition; priceQuote: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      // Backend does not yet have createSaleRequest method
      throw new Error('Sale request functionality is not yet available. This feature is coming soon!');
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
      // Backend does not yet have schedulePickup method
      throw new Error('Pickup scheduling functionality is not yet available. This feature is coming soon!');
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
      // Backend does not yet have getUserSales method
      return [];
    },
    enabled: !!actor && !isFetching && !!userPrincipal,
  });
}

// Device management (admin)
export function useAddDevice() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      name, 
      brandId,
      modelId,
      category, 
      imageUrl,
      purchasePrice = 0,
      refurbishmentGrade = RefurbishmentGrade.good,
      warrantyInfo = '90-day warranty'
    }: { 
      name: string; 
      brandId: bigint;
      modelId: bigint;
      category: DeviceCategory; 
      imageUrl: string;
      purchasePrice?: number;
      refurbishmentGrade?: RefurbishmentGrade;
      warrantyInfo?: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addDevice(name, brandId, modelId, category, imageUrl, purchasePrice, refurbishmentGrade, warrantyInfo);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
      queryClient.invalidateQueries({ queryKey: ['availableDevices'] });
    },
  });
}

// Available devices for purchase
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

// Purchase requests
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

// Repair requests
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
      queryClient.invalidateQueries({ queryKey: ['repairRequests'] });
    },
  });
}

export function useUserRepairRequests() {
  const { actor, isFetching } = useActor();

  return useQuery<RepairRequest[]>({
    queryKey: ['repairRequests'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserRepairRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

// Accessories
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
      if (category === 'All') {
        return actor.getAllAccessories();
      }
      return actor.getAccessoriesByCategory(category);
    },
    enabled: !!actor && !isFetching,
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
      queryClient.invalidateQueries({ queryKey: ['accessoryPurchases'] });
    },
  });
}

export function useUserAccessoryPurchases() {
  const { actor, isFetching } = useActor();

  return useQuery<AccessoryPurchaseRequest[]>({
    queryKey: ['accessoryPurchases'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserAccessoryPurchases();
    },
    enabled: !!actor && !isFetching,
  });
}

// User profile
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}
