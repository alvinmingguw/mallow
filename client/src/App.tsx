import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BottomNav } from "@/components/BottomNav";
import Home from "@/pages/Home";
import DiscoverMalls from "@/pages/DiscoverMalls";
import MallDetail from "@/pages/MallDetail";
import MapNavigation from "@/pages/MapNavigation";
import StoreDetail from "@/pages/StoreDetail";
import ParkingBooking from "@/pages/ParkingBooking";
import VoucherShop from "@/pages/VoucherShop";
import VoucherWallet from "@/pages/VoucherWallet";
import Promotions from "@/pages/Promotions";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/discover" component={DiscoverMalls} />
      <Route path="/mall/:id" component={MallDetail} />
      <Route path="/map" component={MapNavigation} />
      <Route path="/store/:id" component={StoreDetail} />
      <Route path="/parking" component={ParkingBooking} />
      <Route path="/vouchers" component={VoucherShop} />
      <Route path="/vouchers/wallet" component={VoucherWallet} />
      <Route path="/promotions" component={Promotions} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-muted flex justify-center">
          <div className="w-full max-w-md relative bg-background flex flex-col" style={{ height: "100svh", paddingTop: "env(safe-area-inset-top, 0px)" }}>
            <div className="flex-1 min-h-0 overflow-hidden">
              <Router />
            </div>
            <BottomNav />
          </div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
