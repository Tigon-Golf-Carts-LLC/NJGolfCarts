import { useParams, useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import type { GolfCart } from "@shared/schema";

export default function VehicleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const { data: cart, isLoading, error } = useQuery<GolfCart>({
    queryKey: [`/api/golf-carts/slug/${slug}`],
    enabled: !!slug
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-light flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading vehicle details...</p>
        </div>
      </div>
    );
  }

  if (error || !cart) {
    return (
      <div className="min-h-screen bg-neutral-light flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Not Found</h1>
          <p className="text-gray-600 mb-6">The vehicle you're looking for doesn't exist.</p>
          <Button onClick={() => setLocation("/inventory")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Inventory
          </Button>
        </div>
      </div>
    );
  }

  const specifications = [
    { label: "Top Speed", value: `${cart.topSpeed} mph` },
    { label: "Range", value: cart.range },
    { label: "Charging Time", value: cart.chargingTime },
    { label: "Motor Type", value: cart.motorType },
    { label: "Length", value: cart.length },
    { label: "Width", value: cart.width },
    { label: "Height", value: cart.height },
    { label: "Wheelbase", value: cart.wheelbase },
    { label: "Payload", value: cart.payload },
    { label: "Ground Clearance", value: cart.groundClearance },
  ].filter(spec => spec.value);

  return (
    <div className="min-h-screen bg-neutral-light">
      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/inventory")}
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Inventory
          </Button>
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/inventory" className="hover:text-primary">Inventory</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{cart.name}</span>
          </nav>
        </div>
      </div>

      {/* Vehicle Hero */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <Badge className="bg-blue-500 text-white hover:bg-blue-600 border-blue-500">
                  {cart.brand}
                </Badge>
                <Badge className={cart.available ? "bg-green-500 text-white hover:bg-green-600 border-green-500" : "bg-red-500 text-white hover:bg-red-600 border-red-500"}>
                  {cart.available ? "Available" : "Sold"}
                </Badge>
                <Badge className="bg-blue-500 text-white hover:bg-blue-600 border-blue-500">
                  {cart.type.toUpperCase()}
                </Badge>
              </div>
              <h1 className="text-4xl font-bold text-neutral-dark mb-4">
                {cart.name}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {cart.description}
              </p>
              <div className="text-3xl font-bold text-primary mb-6">
                {cart.price}
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <Link href="/contact">Get Quote</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="tel:1-844-844-6638">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>
                {cart.dealershipUrl && (
                  <Button variant="secondary" size="lg" asChild>
                    <a 
                      href={cart.dealershipUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      View at Golf Cart Dealership
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <div className="relative">
              <img
                src={cart.imageUrl ? `/images/${cart.imageUrl}` : '/images/placeholder-golf-cart.jpg'}
                alt={cart.name}
                className="w-full h-auto rounded-lg shadow-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/images/placeholder-golf-cart.jpg';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                      <span className="font-medium text-gray-700">{spec.label}:</span>
                      <span className="text-gray-900">{spec.value}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Passengers:</span>
                    <span className="text-gray-900">{cart.passengers}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Type:</span>
                    <Badge className="bg-blue-500 text-white hover:bg-blue-600 border-blue-500">
                      {cart.type.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Category:</span>
                    <span className="text-gray-900 capitalize">{cart.category}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {cart.features?.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  )) || (
                    <p className="text-gray-500">No features listed for this vehicle.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-dark mb-4">
            Ready to Experience the {cart.brand} {cart.model}?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact us today for pricing, availability, and to schedule a test drive.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:1-844-844-6638">
                <Phone className="w-4 h-4 mr-2" />
                1-844-844-6638
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="mailto:info@delawaregolfcarts.com">
                <Mail className="w-4 h-4 mr-2" />
                Email Us
              </a>
            </Button>
          </div>
          
          <Separator className="my-8" />
          
          <div className="flex justify-center items-center text-gray-600">
            <MapPin className="w-5 h-5 mr-2" />
            <span>5158 N Dupont Hwy, Dover, DE 19901</span>
          </div>
        </div>
      </section>
    </div>
  );
}