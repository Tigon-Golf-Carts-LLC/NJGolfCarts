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

// County Rental Pages
import AtlanticCountyGolfCartRentals from "@/pages/rentals/atlantic-county-golf-cart-rentals";
import BergenCountyGolfCartRentals from "@/pages/rentals/bergen-county-golf-cart-rentals";
import BurlingtonCountyGolfCartRentals from "@/pages/rentals/burlington-county-golf-cart-rentals";
import CamdenCountyGolfCartRentals from "@/pages/rentals/camden-county-golf-cart-rentals";
import CapeMayCountyGolfCartRentals from "@/pages/rentals/cape-may-county-golf-cart-rentals";
import CumberlandCountyGolfCartRentals from "@/pages/rentals/cumberland-county-golf-cart-rentals";
import EssexCountyGolfCartRentals from "@/pages/rentals/essex-county-golf-cart-rentals";
import GloucesterCountyGolfCartRentals from "@/pages/rentals/gloucester-county-golf-cart-rentals";
import HudsonCountyGolfCartRentals from "@/pages/rentals/hudson-county-golf-cart-rentals";
import HunterdonCountyGolfCartRentals from "@/pages/rentals/hunterdon-county-golf-cart-rentals";
import MercerCountyGolfCartRentals from "@/pages/rentals/mercer-county-golf-cart-rentals";
import MiddlesexCountyGolfCartRentals from "@/pages/rentals/middlesex-county-golf-cart-rentals";
import MonmouthCountyGolfCartRentals from "@/pages/rentals/monmouth-county-golf-cart-rentals";
import MorrisCountyGolfCartRentals from "@/pages/rentals/morris-county-golf-cart-rentals";
import OceanCountyGolfCartRentals from "@/pages/rentals/ocean-county-golf-cart-rentals";
import PassaicCountyGolfCartRentals from "@/pages/rentals/passaic-county-golf-cart-rentals";
import SalemCountyGolfCartRentals from "@/pages/rentals/salem-county-golf-cart-rentals";
import SomersetCountyGolfCartRentals from "@/pages/rentals/somerset-county-golf-cart-rentals";
import SussexCountyGolfCartRentals from "@/pages/rentals/sussex-county-golf-cart-rentals";
import UnionCountyGolfCartRentals from "@/pages/rentals/union-county-golf-cart-rentals";
import WarrenCountyGolfCartRentals from "@/pages/rentals/warren-county-golf-cart-rentals";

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
        
        {/* County Rental Pages */}
        <Route path="/rentals/atlantic-county-golf-cart-rentals" component={AtlanticCountyGolfCartRentals} />
        <Route path="/rentals/bergen-county-golf-cart-rentals" component={BergenCountyGolfCartRentals} />
        <Route path="/rentals/burlington-county-golf-cart-rentals" component={BurlingtonCountyGolfCartRentals} />
        <Route path="/rentals/camden-county-golf-cart-rentals" component={CamdenCountyGolfCartRentals} />
        <Route path="/rentals/cape-may-county-golf-cart-rentals" component={CapeMayCountyGolfCartRentals} />
        <Route path="/rentals/cumberland-county-golf-cart-rentals" component={CumberlandCountyGolfCartRentals} />
        <Route path="/rentals/essex-county-golf-cart-rentals" component={EssexCountyGolfCartRentals} />
        <Route path="/rentals/gloucester-county-golf-cart-rentals" component={GloucesterCountyGolfCartRentals} />
        <Route path="/rentals/hudson-county-golf-cart-rentals" component={HudsonCountyGolfCartRentals} />
        <Route path="/rentals/hunterdon-county-golf-cart-rentals" component={HunterdonCountyGolfCartRentals} />
        <Route path="/rentals/mercer-county-golf-cart-rentals" component={MercerCountyGolfCartRentals} />
        <Route path="/rentals/middlesex-county-golf-cart-rentals" component={MiddlesexCountyGolfCartRentals} />
        <Route path="/rentals/monmouth-county-golf-cart-rentals" component={MonmouthCountyGolfCartRentals} />
        <Route path="/rentals/morris-county-golf-cart-rentals" component={MorrisCountyGolfCartRentals} />
        <Route path="/rentals/ocean-county-golf-cart-rentals" component={OceanCountyGolfCartRentals} />
        <Route path="/rentals/passaic-county-golf-cart-rentals" component={PassaicCountyGolfCartRentals} />
        <Route path="/rentals/salem-county-golf-cart-rentals" component={SalemCountyGolfCartRentals} />
        <Route path="/rentals/somerset-county-golf-cart-rentals" component={SomersetCountyGolfCartRentals} />
        <Route path="/rentals/sussex-county-golf-cart-rentals" component={SussexCountyGolfCartRentals} />
        <Route path="/rentals/union-county-golf-cart-rentals" component={UnionCountyGolfCartRentals} />
        <Route path="/rentals/warren-county-golf-cart-rentals" component={WarrenCountyGolfCartRentals} />
        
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
