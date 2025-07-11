import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Wrench, 
  Paintbrush, 
  Settings, 
  Truck, 
  Clock, 
  CheckCircle, 
  DollarSign,
  Phone
} from "lucide-react";
import maintenanceImage from "@/assets/maintenance-repair.jpeg";
import rentalImage from "@/assets/rental-image.jpg";
import partsImage from "@/assets/parts-accessories.jpeg";

export default function Services() {
  const services = [
    {
      title: "Maintenance & Repair",
      icon: Wrench,
      description: "Keep your golf cart running smoothly with our expert maintenance and repair services.",
      features: [
        "Regular maintenance services",
        "Engine and motor repairs",
        "Battery replacement",
        "Brake and tire service",
        "Diagnostic testing",
        "Warranty work"
      ],
      pricing: "Starting at $99",
      image: maintenanceImage
    },
    {
      title: "Golf Cart Rentals",
      icon: Paintbrush,
      description: "Rent the perfect golf cart for your Delaware beach adventure or special event.",
      features: [
        "2 seaters",
        "4 seaters",
        "6 seaters",
        "8 seaters",
        "Utility golf carts",
        "Street legal"
      ],
      pricing: "Starting at $245",
      image: rentalImage
    },
    {
      title: "Parts & Accessories",
      icon: Settings,
      description: "Wide selection of OEM and aftermarket parts to keep your cart in top condition.",
      features: [
        "OEM and aftermarket parts",
        "Windshields and enclosures",
        "Seat covers and cushions",
        "Utility accessories",
        "Batteries and chargers",
        "Tires and wheels"
      ],
      pricing: "Competitive Pricing",
      image: partsImage
    }
  ];

  const additionalServices = [
    {
      title: "Free Pickup & Delivery",
      icon: Truck,
      description: "We'll pick up your cart and deliver it back to you"
    },
    {
      title: "Same Day Service",
      icon: Clock,
      description: "Quick turnaround on most repair services"
    },
    {
      title: "Quality Guarantee",
      icon: CheckCircle,
      description: "All work backed by our satisfaction guarantee"
    },
    {
      title: "Competitive Pricing",
      icon: DollarSign,
      description: "Fair, transparent pricing with no hidden fees"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-light">
      {/* Header */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-dark mb-4">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Complete golf cart solutions from sales to service - we're your one-stop shop 
              for all things golf cart related.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <p className="text-gray-600">{service.description}</p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-primary">{service.pricing}</p>
                    </div>
                    <Button asChild>
                      <Link href="/contact">Get Quote</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Why Choose Our Service?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We go above and beyond to ensure your golf cart experience is exceptional.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Service Highlight */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Mobile Service Available</h2>
            <p className="text-xl mb-8">
              Can't bring your cart to us? No problem! We offer convenient mobile service 
              throughout Delaware.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center">
                <Truck className="w-12 h-12 mr-4" />
                <div className="text-left">
                  <h3 className="text-xl font-semibold">On-Site Service</h3>
                  <p className="text-blue-100">We come to your location</p>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Clock className="w-12 h-12 mr-4" />
                <div className="text-left">
                  <h3 className="text-xl font-semibold">Quick Response</h3>
                  <p className="text-blue-100">Same day service available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Our Service Areas
            </h2>
            <p className="text-xl text-gray-600">
              We proudly serve customers throughout Delaware and surrounding areas.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">N</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Northern Delaware</h3>
                <p className="text-gray-600">Wilmington, Newark, Middletown, Bear, Pike Creek</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Central Delaware</h3>
                <p className="text-gray-600">Dover, Smyrna, Clayton, Harrington, Milford</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Southern Delaware</h3>
                <p className="text-gray-600">Rehoboth Beach, Bethany Beach, Lewes, Selbyville</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-dark mb-4">
            Ready to Service Your Golf Cart?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact us today to schedule your service appointment or get a quote for custom work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/contact">Schedule Service</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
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
