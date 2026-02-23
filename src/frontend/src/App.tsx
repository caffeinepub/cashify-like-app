import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import DeviceCatalog from './pages/DeviceCatalog';
import DeviceValuation from './pages/DeviceValuation';
import DeviceValuationStart from './pages/DeviceValuationStart';
import PickupScheduling from './pages/PickupScheduling';
import PickupConfirmation from './pages/PickupConfirmation';
import UserProfile from './pages/UserProfile';
import SaleTracking from './pages/SaleTracking';
import BuyDevices from './pages/BuyDevices';
import BuyAccessories from './pages/BuyAccessories';
import RepairBooking from './pages/RepairBooking';
import RepairConfirmation from './pages/RepairConfirmation';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const catalogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/catalog',
  component: DeviceCatalog,
});

const buyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/buy',
  component: BuyDevices,
});

const buyAccessoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/buy-accessories',
  component: BuyAccessories,
});

const valuationStartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/valuation',
  component: DeviceValuationStart,
});

const valuationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/valuation/$deviceId',
  component: DeviceValuation,
});

const pickupSchedulingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/schedule-pickup/$deviceId',
  component: PickupScheduling,
});

const pickupConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pickup-confirmed',
  component: PickupConfirmation,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: UserProfile,
});

const trackingSalesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/track-sales',
  component: SaleTracking,
});

const repairBookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/repair-booking',
  component: RepairBooking,
});

const repairConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/repair-confirmation',
  component: RepairConfirmation,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  catalogRoute,
  buyRoute,
  buyAccessoriesRoute,
  valuationStartRoute,
  valuationRoute,
  pickupSchedulingRoute,
  pickupConfirmationRoute,
  profileRoute,
  trackingSalesRoute,
  repairBookingRoute,
  repairConfirmationRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
