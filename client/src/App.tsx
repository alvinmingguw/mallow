import { Switch, Route, Link, useLocation } from "wouter";
import { Home as HomeIcon, Compass, MapPin, Car, Ticket, Tag, User } from "lucide-react";
import "./mallow.css";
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


const desktopLinks = [
  { href: "/", name: "Home", Icon: HomeIcon },
  { href: "/discover", name: "Mall directory", Icon: MapPin },
  { href: "/map", name: "Navigate", Icon: Compass },
  { href: "/parking", name: "Parking", Icon: Car },
  { href: "/vouchers", name: "Vouchers", Icon: Ticket },
  { href: "/promotions", name: "Offers", Icon: Tag },
  { href: "/profile", name: "Account", Icon: User },
];

function App() {
  const [location] = useLocation();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="mallow-app">
          <aside className="mallow-desktop-side">
            <Link href="/" className="mallow-brand">Malligence</Link>
            <nav aria-label="Desktop navigation">
              {desktopLinks.map(({ href, name, Icon }) => {
                const selected = location === href || (href !== "/" && location.startsWith(href + "/")) ||
                  (href === "/discover" && /^\/(mall|store)\//.test(location));
                return <Link key={href} href={href} aria-current={selected ? "page" : undefined}><Icon size={18} aria-hidden="true" />{name}</Link>;
              })}
            </nav>
            <p className="mallow-side-meta">JAKARTA · CONCEPT EDITION</p>
          </aside>
          <div className="mallow-preview-bar"><b>Prototype preview</b><span>Sample data · no real bookings or payments</span></div>
          <main className="mallow-main" id="mallow-main"><Router /></main>
          <div className="mallow-mobile-nav"><BottomNav /></div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
