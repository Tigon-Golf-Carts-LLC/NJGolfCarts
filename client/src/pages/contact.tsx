import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";
import ContactSection from "@/components/contact-section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Car, Wrench, DollarSign, Users } from "lucide-react";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us - NJ Golf Carts";
  }, []);

  const contactReasons = [
    {
      icon: Car,
      title: "Sales Inquiries",
      description: "Questions about our new or used golf cart inventory",
    },
    {
      icon: Wrench,
      title: "Service & Repair",
      description: "Schedule maintenance or repair services",
    },
    {
      icon: DollarSign,
      title: "Financing",
      description: "Learn about our financing options and get pre-approved",
    },
    {
      icon: Users,
      title: "General Questions",
      description: "Any other questions about our services",
    },
  ];

  return (
    <div>
      <SEOHead
        title="Contact NJ Golf Carts - Sales, Service & Support | 1-844-844-6638"
        description="Contact NJ Golf Carts for sales, service, and support. Call 1-844-844-6638 or visit our Newark location. Mon-Fri 9AM-5PM, Sat 9AM-5PM."
        keywords="contact NJ Golf Carts, phone number, location, hours, Newark New Jersey"
      />
      <Navigation />
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-dark mb-4">
              Contact NJ Golf Carts
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get in touch with our team for all your golf cart needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactReasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{reason.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">{reason.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <ContactSection />

          <div className="mt-16 bg-neutral-light rounded-lg p-8">
            <h2 className="text-3xl font-bold text-neutral-dark text-center mb-8">
              Visit Our Location
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-accent mr-3" />
                  <div>
                    <div className="font-semibold text-neutral-dark">Address</div>
                    <div className="text-gray-600">
                      123 Golf Cart Lane<br />
                      Newark, NJ 07102
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-accent mr-3" />
                  <div>
                    <div className="font-semibold text-neutral-dark">Phone</div>
                    <div className="text-gray-600">1-844-844-6638</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-accent mr-3" />
                  <div>
                    <div className="font-semibold text-neutral-dark">Email</div>
                    <div className="text-gray-600">info@njgolfcarts.com</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-accent mr-3" />
                  <div>
                    <div className="font-semibold text-neutral-dark">Hours</div>
                    <div className="text-gray-600">
                      Mon-Fri: 9AM-5PM<br />
                      Sat: 9AM-5PM<br />
                      Sun: Closed
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-neutral-dark mb-4">
                  Directions
                </h3>
                <p className="text-gray-600 mb-4">
                  We're conveniently located in Newark, New Jersey, easily accessible from major highways
                  and serving customers throughout the state.
                </p>
                <p className="text-gray-600">
                  <strong>From I-95:</strong> Take Exit 68 toward Newark, follow signs to Golf Cart Lane.
                  <br />
                  <strong>From Route 1:</strong> Head north on Route 1, turn right on Golf Cart Lane.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
