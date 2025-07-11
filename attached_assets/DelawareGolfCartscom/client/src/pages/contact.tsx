import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import ContactForm from "@/components/contact-form";
import SEOHead from "@/components/seo-head";

export default function Contact() {
  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 5:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 5:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ];

  const contactMethods = [
    {
      icon: MapPin,
      title: "Visit Our Showroom",
      info: "5158 N Dupont Hwy, Dover, DE 19901",
      action: "Get Directions",
      href: "https://maps.google.com/?q=5158+N+Dupont+Hwy,+Dover,+DE+19901"
    },
    {
      icon: Phone,
      title: "Call Us",
      info: "1-844-844-6638",
      action: "Call Now",
      href: "tel:1-844-844-6638"
    },
    {
      icon: Mail,
      title: "Email Us",
      info: "info@delawaregolfcarts.com",
      action: "Send Email",
      href: "mailto:info@delawaregolfcarts.com"
    }
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      href: "https://www.facebook.com/TigonGolfCartsDover/",
      color: "text-blue-600"
    },
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/tigongolfcarts/",
      color: "text-pink-600"
    },
    {
      name: "YouTube",
      icon: Youtube,
      href: "https://www.youtube.com/@TIGONGolfCartsDelaware",
      color: "text-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-light">
      <SEOHead
        title="Contact Delaware Golf Carts - Golf Cart Sales & Service in Dover, DE"
        description="Contact Delaware Golf Carts for expert golf cart sales, service, and parts. Located in Dover, Delaware. Call 1-844-844-6658 or email sales@tigongolfcarts.com."
        keywords="contact Delaware golf carts, Dover golf cart dealer, golf cart service Delaware, TIGON golf carts contact, golf cart sales Dover"
        ogTitle="Contact Delaware Golf Carts - Expert Golf Cart Services"
        ogDescription="Get in touch with Delaware's premier golf cart dealership. Professional sales, service, and parts in Dover, DE."
        ogUrl="https://delawaregolfcarts.com/contact"
      />
      {/* Header */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-dark mb-4">
              Contact Delaware Golf Carts
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to find your perfect golf cart? Get in touch with our team today! 
              We're here to help with sales, service, and all your golf cart needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                  <p className="text-gray-600 mb-4">{method.info}</p>
                  <a 
                    href={method.href}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {method.action}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>

            {/* Business Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {businessHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="font-medium">{schedule.day}</span>
                        <span className="text-gray-600">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Follow Us</CardTitle>
                  <p className="text-gray-600">Stay connected for updates and promotions</p>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors ${social.color}`}
                      >
                        <social.icon className="w-6 h-6" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Financing Available</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    We offer flexible financing options to make your golf cart purchase affordable:
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      0% financing on select models
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Flexible payment terms
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Quick approval process
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      Competitive rates
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Visit Our Dover Showroom
            </h2>
            <p className="text-xl text-gray-600">
              Conveniently located on N Dupont Highway in Dover, Delaware
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Easy to Find</h3>
              <p className="text-gray-600 mb-4">
                Our showroom is located on the busy N Dupont Highway corridor in Dover, 
                making us easily accessible from anywhere in Delaware. We have plenty of 
                parking and a large indoor showroom to browse our inventory.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-primary mr-2" />
                  <span>5158 N Dupont Hwy, Dover, DE 19901</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-2" />
                  <span>1-844-844-6638</span>
                </div>
              </div>
            </div>
            
            <div className="rounded-lg overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3485.4180291402736!2d-75.57706322404762!3d39.22029357165704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c77ba3e39cc337%3A0xb23d179d88f9bd16!2sTigon%20Golf%20Carts!5e1!3m2!1sen!2sus!4v1751908086121!5m2!1sen!2sus" 
                width="100%" 
                height="450" 
                style={{border: 0}} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Tigon Golf Carts Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Areas We Serve
            </h2>
            <p className="text-xl text-gray-600">
              We proudly serve customers throughout Delaware and surrounding areas
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Northern Delaware</h3>
                <p className="text-gray-600 text-sm">
                  Wilmington, Newark, Middletown, Bear, Pike Creek, New Castle, 
                  Claymont, Elsmere, Delaware City
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Central Delaware</h3>
                <p className="text-gray-600 text-sm">
                  Dover, Smyrna, Clayton, Harrington, Milford, Camden, 
                  Cheswold, Frederica, Magnolia
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">Southern Delaware</h3>
                <p className="text-gray-600 text-sm">
                  Rehoboth Beach, Bethany Beach, Lewes, Selbyville, Georgetown,
                  Seaford, Laurel, Delmar, Bridgeville
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
