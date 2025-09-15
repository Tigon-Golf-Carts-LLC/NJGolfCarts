import { useEffect } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, Clock, Award, Users, DollarSign, Leaf, ArrowRight, Calendar } from "lucide-react";
import type { GolfCart } from "@shared/schema";

export default function BurlingtonCountyGolfCarts() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: featuredCarts } = useQuery<GolfCart[]>({
    queryKey: ['/api/golf-carts/featured'],
  });

  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Only the finest golf carts from trusted manufacturers like Evolution and Denago."
    },
    {
      icon: Users,
      title: "Expert Service",
      description: "Professional technicians providing comprehensive maintenance and repair services."
    },
    {
      icon: DollarSign,
      title: "0% Financing",
      description: "Flexible financing options available to make your golf cart purchase affordable."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Electric golf carts that are environmentally conscious and cost-effective."
    }
  ];

  const brands = [
    { name: "EVOLUTION", logo: "/brand-logos/evolution.png" },
    { name: "DENAGO", logo: "/brand-logos/denago.png" },
    { name: "SWIFT EV", logo: "/brand-logos/swift-ev.png" },
    { name: "ICON", logo: "/brand-logos/icon.png" },
    { name: "CLUB CAR", logo: "/brand-logos/clubcar.png" },
    { name: "EZ-GO", logo: "/brand-logos/ezgo.png" }
  ];

  return (
    <div>
      <SEOHead
        title="Burlington County Golf Carts - New Jersey's Premier Golf Cart Dealership"
        description="Discover premium golf carts in Burlington County, NJ. Evolution & Denago electric golf carts with expert service, financing, and rentals. Serving all of Burlington County."
        keywords="Burlington County golf carts, golf carts Burlington County NJ, electric golf carts Burlington County, golf cart dealer Burlington County"
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Burlington County Golf Carts
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              New Jersey's trusted golf cart dealership serving Burlington County with premium electric golf carts, expert service, and flexible financing options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-green-600 hover:bg-green-700 text-white">
                <Link href="/inventory">Shop Golf Carts</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-white text-blue-900 hover:bg-blue-100 border-2 border-white">
                <Link href="/contact">Get Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Burlington County Golf Carts?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Top Golf Cart Brands</h2>
          <p className="text-center text-gray-600 mb-12">
            We carry the top golf cart brands in Burlington County
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl font-bold text-gray-600">{brand.name.charAt(0)}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{brand.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Golf Carts in Burlington County</h2>
            <p className="text-lg text-gray-600">
              Discover our premium selection of electric golf carts perfect for Burlington County residents
            </p>
          </div>
          
          {featuredCarts && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredCarts.slice(0, 3).map((cart: any) => (
                <Card key={cart.id} className="shadow-lg hover:shadow-xl transition-shadow">
                  <div className="aspect-square bg-gray-200 rounded-t-lg overflow-hidden">
                    <img
                      src={cart.imageUrl}
                      alt={cart.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{cart.title}</CardTitle>
                    <CardDescription>{cart.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-green-600">
                        ${cart.price.toLocaleString()}
                      </span>
                      <Button asChild>
                        <Link href={`/vehicle/${cart.title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/inventory">View All Golf Carts</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Serving Burlington County Since 2009</h2>
              <p className="text-lg text-gray-600 mb-6">
                As Burlington County's premier golf cart dealership, we've been providing exceptional service 
                and quality golf carts to communities throughout the region. From Mount Laurel to Pemberton, 
                we're your trusted partner for all golf cart needs.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We specialize in electric golf carts from Evolution and Denago, offering sales, service, 
                rentals, and financing options to meet every customer's needs in Burlington County.
              </p>
              <Button size="lg" asChild className="bg-green-600 hover:bg-green-700">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
            <div>
              <img
                src="/nj-golf-carts-showroom.jpg"
                alt="New Jersey Golf Carts Showroom serving Burlington County"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Golf Cart?</h2>
          <p className="text-xl mb-8">
            Contact us today to explore our inventory and find the ideal golf cart for your Burlington County lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-green-600 hover:bg-green-700">
              <Link href="/contact">Get Started</Link>
            </Button>
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90">
              <Link href="/rentals/burlington-county-golf-cart-rentals">
                <Calendar className="mr-2 h-5 w-5" />
                Golf Cart Rentals
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-white text-blue-900 hover:bg-blue-100 border-2 border-white">
              <a href="tel:1-844-844-6638">
                <Phone className="mr-2 h-5 w-5" />
                Call 1-844-844-6638
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}