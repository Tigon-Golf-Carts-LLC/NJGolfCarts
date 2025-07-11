import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Wrench, Percent, Leaf, Award, Users, MapPin, Phone } from "lucide-react";
import GolfCartCard from "@/components/golf-cart-card";
import SEOHead from "@/components/seo-head";
import type { GolfCart } from "@shared/schema";
import beachHeroImage from "@/assets/beach-hero.jpg";
import aboutBeachImage from "@/assets/about-beach.jpg";

export default function Home() {
  const { data: golfCarts, isLoading } = useQuery<GolfCart[]>({
    queryKey: ["/api/golf-carts"],
  });

  const featuredCarts = golfCarts?.slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Delaware Golf Carts - Premium Golf Cart Dealership"
        description="Delaware's premier golf cart dealership offering DENAGO and EVOLUTION electric golf carts, sales, service, and parts in Dover, Delaware."
        keywords="golf cart, Delaware, DENAGO, EVOLUTION, electric vehicle, golf cart sales, golf cart service, Dover Delaware, beach golf cart, street legal"
        ogTitle="Delaware Golf Carts - Premium Golf Cart Dealership"
        ogDescription="Discover our extensive selection of new and used golf carts, custom builds, and professional services. Serving Dover, Wilmington, Newark, and all of Delaware."
        ogImage="https://delawaregolfcarts.com/attached_assets/delaware golf carts beach driving , delaware beach rentals_1751915512071.jpg"
        ogUrl="https://delawaregolfcarts.com/"
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-secondary to-blue-400 text-white">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Delaware's Premier Golf Cart Dealership
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Discover our extensive selection of new and used golf carts, custom builds, 
                and professional services. Serving Dover, Wilmington, Newark, and all of Delaware.
              </p>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                    <Link href="/inventory">View Inventory</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
                    <Link href="/contact">Get Quote</Link>
                  </Button>
                </div>
                <div className="flex justify-start">
                  <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <a href="https://tigongolfcarts.com/delaware/" target="_blank" rel="noopener noreferrer">
                      View Dealership Vehicles
                    </a>
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-center">
              <img 
                src={beachHeroImage}
                alt="Delaware Golf Carts Beach Driving"
                className="rounded-lg shadow-2xl mx-auto max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Why Choose Delaware Golf Carts?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're more than just a dealership - we're your partner in golf cart ownership 
              with comprehensive services and unmatched expertise.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-gray-600">
                  Top-rated brands including Yamaha, Club Car, EZGO, and Evolution 
                  with rigorous quality standards.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Service</h3>
                <p className="text-gray-600">
                  Professional maintenance, repairs, and customization by certified technicians.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Percent className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">0% Financing</h3>
                <p className="text-gray-600">
                  Flexible payment options with 0% financing available on select models.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Eco-Friendly</h3>
                <p className="text-gray-600">
                  Electric golf carts for sustainable, quiet, and efficient transportation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">Featured Golf Carts</h2>
            <p className="text-xl text-gray-600">
              Check out some of our most popular models
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-200"></div>
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-8 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCarts.map((cart) => (
                <GolfCartCard key={cart.id} cart={cart} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/inventory">View Full Inventory</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-dark mb-6">
                About Delaware Golf Carts
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Since 2010, Delaware Golf Carts has been Delaware's premier golf cart dealership, 
                serving customers throughout the state from our Dover location. We're proud to be 
                an authorized dealer for top brands and your trusted partner in golf cart ownership.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Award className="text-accent w-5 h-5 mr-3" />
                  <span className="font-semibold">Authorized dealer for 9+ premium brands</span>
                </div>
                <div className="flex items-center">
                  <Users className="text-accent w-5 h-5 mr-3" />
                  <span className="font-semibold">Over 5,000 satisfied customers</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-accent w-5 h-5 mr-3" />
                  <span className="font-semibold">Serving all of Delaware and surrounding areas</span>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/about">Learn More About Us</Link>
                </Button>
              </div>
            </div>
            <div className="text-center">
              <img 
                src={aboutBeachImage}
                alt="Delaware Golf Carts Beach Adventure"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "John D.",
                location: "Rehoboth Beach",
                text: "Excellent service and great prices! The team helped me find the perfect cart for our beach house. Highly recommended!",
                rating: 5,
              },
              {
                name: "Maria R.",
                location: "Wilmington",
                text: "The custom work they did on our cart was amazing. Professional service and attention to detail. Will definitely return!",
                rating: 5,
              },
              {
                name: "Robert T.",
                location: "Dover",
                text: "Quick financing approval and great selection. The staff was knowledgeable and helped us find exactly what we needed.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-gray-600">5.0</span>
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="ml-3">
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Golf Cart?</h2>
          <p className="text-xl mb-8">
            Contact us today for pricing, availability, and to schedule a test drive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
              <a href="tel:1-844-844-6638">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
