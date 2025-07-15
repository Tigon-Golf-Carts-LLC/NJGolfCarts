import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Inventory from "@/pages/inventory";
import Rentals from "@/pages/rentals";
import Services from "@/pages/services";
import Financing from "@/pages/financing";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import VehicleDetail from "@/pages/vehicle-detail";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import NotFound from "@/pages/not-found";

// County Pages
import AtlanticCountyGolfCarts from "@/pages/atlantic-county-golf-carts";
import BergenCountyGolfCarts from "@/pages/bergen-county-golf-carts";
import BurlingtonCountyGolfCarts from "@/pages/burlington-county-golf-carts";
import CamdenCountyGolfCarts from "@/pages/camden-county-golf-carts";
import CapeMayCountyGolfCarts from "@/pages/cape-may-county-golf-carts";
import CumberlandCountyGolfCarts from "@/pages/cumberland-county-golf-carts";
import EssexCountyGolfCarts from "@/pages/essex-county-golf-carts";
import GloucesterCountyGolfCarts from "@/pages/gloucester-county-golf-carts";
import HudsonCountyGolfCarts from "@/pages/hudson-county-golf-carts";
import HunterdonCountyGolfCarts from "@/pages/hunterdon-county-golf-carts";
import MercerCountyGolfCarts from "@/pages/mercer-county-golf-carts";
import MiddlesexCountyGolfCarts from "@/pages/middlesex-county-golf-carts";
import MonmouthCountyGolfCarts from "@/pages/monmouth-county-golf-carts";
import MorrisCountyGolfCarts from "@/pages/morris-county-golf-carts";
import OceanCountyGolfCarts from "@/pages/ocean-county-golf-carts";
import PassaicCountyGolfCarts from "@/pages/passaic-county-golf-carts";
import SalemCountyGolfCarts from "@/pages/salem-county-golf-carts";
import SomersetCountyGolfCarts from "@/pages/somerset-county-golf-carts";
import SussexCountyGolfCarts from "@/pages/sussex-county-golf-carts";
import UnionCountyGolfCarts from "@/pages/union-county-golf-carts";
import WarrenCountyGolfCarts from "@/pages/warren-county-golf-carts";

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/inventory" component={Inventory} />
        <Route path="/rentals" component={Rentals} />
        <Route path="/services" component={Services} />
        <Route path="/financing" component={Financing} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/vehicle/:slug" component={VehicleDetail} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        
        {/* County Pages */}
        <Route path="/atlantic-county-golf-carts" component={AtlanticCountyGolfCarts} />
        <Route path="/bergen-county-golf-carts" component={BergenCountyGolfCarts} />
        <Route path="/burlington-county-golf-carts" component={BurlingtonCountyGolfCarts} />
        <Route path="/camden-county-golf-carts" component={CamdenCountyGolfCarts} />
        <Route path="/cape-may-county-golf-carts" component={CapeMayCountyGolfCarts} />
        <Route path="/cumberland-county-golf-carts" component={CumberlandCountyGolfCarts} />
        <Route path="/essex-county-golf-carts" component={EssexCountyGolfCarts} />
        <Route path="/gloucester-county-golf-carts" component={GloucesterCountyGolfCarts} />
        <Route path="/hudson-county-golf-carts" component={HudsonCountyGolfCarts} />
        <Route path="/hunterdon-county-golf-carts" component={HunterdonCountyGolfCarts} />
        <Route path="/mercer-county-golf-carts" component={MercerCountyGolfCarts} />
        <Route path="/middlesex-county-golf-carts" component={MiddlesexCountyGolfCarts} />
        <Route path="/monmouth-county-golf-carts" component={MonmouthCountyGolfCarts} />
        <Route path="/morris-county-golf-carts" component={MorrisCountyGolfCarts} />
        <Route path="/ocean-county-golf-carts" component={OceanCountyGolfCarts} />
        <Route path="/passaic-county-golf-carts" component={PassaicCountyGolfCarts} />
        <Route path="/salem-county-golf-carts" component={SalemCountyGolfCarts} />
        <Route path="/somerset-county-golf-carts" component={SomersetCountyGolfCarts} />
        <Route path="/sussex-county-golf-carts" component={SussexCountyGolfCarts} />
        <Route path="/union-county-golf-carts" component={UnionCountyGolfCarts} />
        <Route path="/warren-county-golf-carts" component={WarrenCountyGolfCarts} />
        
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
