import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Award, 
  Users, 
  MapPin, 
  Wrench, 
  Star,
  Calendar,
  Heart,
  Target
} from "lucide-react";
import SEOHead from "@/components/seo-head";
import beachImage from "@assets/delaware golf carts beach driving , delaware beach rentals_1751915512071.jpg";

export default function About() {
  const stats = [
    {
      icon: Calendar,
      value: "14+",
      label: "Years in Business",
      description: "Serving Delaware since 2010"
    },
    {
      icon: Users,
      value: "5,000+",
      label: "Happy Customers",
      description: "Satisfied customers across Delaware"
    },
    {
      icon: Award,
      value: "9+",
      label: "Premium Brands",
      description: "Authorized dealer partnerships"
    },
    {
      icon: Wrench,
      value: "100%",
      label: "Service Quality",
      description: "Certified technicians on staff"
    }
  ];

  const values = [
    {
      icon: Star,
      title: "Quality First",
      description: "We only carry the highest quality golf carts and parts from trusted manufacturers."
    },
    {
      icon: Heart,
      title: "Customer Focused",
      description: "Your satisfaction is our priority. We're committed to exceeding your expectations."
    },
    {
      icon: Target,
      title: "Expert Service",
      description: "Our certified technicians have the knowledge and experience to handle any job."
    }
  ];

  const team = [
    {
      name: "Mike Johnson",
      role: "Owner & General Manager",
      experience: "20+ years in golf cart industry",
      specialties: ["Business Operations", "Customer Relations", "Industry Expertise"]
    },
    {
      name: "Sarah Davis",
      role: "Service Manager",
      experience: "15+ years in automotive service",
      specialties: ["Maintenance & Repair", "Technical Diagnostics", "Team Leadership"]
    },
    {
      name: "Tom Wilson",
      role: "Sales Manager",
      experience: "12+ years in golf cart sales",
      specialties: ["New & Used Sales", "Custom Builds", "Customer Education"]
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-light">
      <SEOHead
        title="About Delaware Golf Carts - Premier Golf Cart Dealer in Dover, Delaware"
        description="Learn about Delaware Golf Carts, Dover's trusted golf cart dealer since 2010. Expert sales, service, and parts for DENAGO and EVOLUTION golf carts."
        keywords="about Delaware golf carts, Dover golf cart dealer, TIGON golf carts, Delaware golf cart sales, golf cart service Dover"
        ogTitle="About Delaware Golf Carts - Your Trusted Golf Cart Experts"
        ogDescription="Discover the story behind Delaware's premier golf cart dealership. 14+ years of experience serving customers throughout Delaware."
        ogUrl="https://delawaregolfcarts.com/about"
      />
      {/* Header */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-dark mb-4">
              About Delaware Golf Carts
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted partner in golf cart ownership since 2010. We're more than just a dealership - 
              we're your local golf cart experts.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-dark mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2010, Delaware Golf Carts began as a small family business with a simple mission: 
                to provide Delaware residents with quality golf carts and exceptional service. From our Dover 
                location, we've grown to become Delaware's premier golf cart dealership.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What started as a passion for golf carts has evolved into a comprehensive dealership offering 
                new and used sales, custom builds, professional service, and parts. We're proud to serve 
                customers throughout Delaware and surrounding areas.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Today, we're an authorized dealer for over 9 premium brands and have helped thousands of 
                customers find their perfect golf cart. Our commitment to quality, service, and customer 
                satisfaction remains as strong as ever.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
            <div className="text-center">
              <img 
                src={beachImage}
                alt="TIGON Golf Cart - Delaware Beach Driving at Sunset"
                className="rounded-lg shadow-lg w-full max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              By the Numbers
            </h2>
            <p className="text-xl text-gray-600">
              Our experience and commitment to excellence speaks for itself.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <h3 className="text-lg font-semibold mb-2">{stat.label}</h3>
                  <p className="text-gray-600 text-sm">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-dark mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              The experienced professionals who make Delaware Golf Carts special.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">{member.name}</h3>
                  <p className="text-primary text-center font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-center mb-4">{member.experience}</p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Specialties:</p>
                    <ul className="text-sm text-gray-600">
                      {member.specialties.map((specialty, specIndex) => (
                        <li key={specIndex} className="flex items-center">
                          <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                          {specialty}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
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
              Proudly serving customers throughout Delaware and surrounding areas.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Northern Delaware</h3>
                <p className="text-gray-600">Wilmington, Newark, Middletown, Bear, Pike Creek, New Castle</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Central Delaware</h3>
                <p className="text-gray-600">Dover, Smyrna, Clayton, Harrington, Milford, Camden</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Southern Delaware</h3>
                <p className="text-gray-600">Rehoboth Beach, Bethany Beach, Lewes, Selbyville, Georgetown</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Experience the Delaware Golf Carts Difference?
          </h2>
          <p className="text-xl mb-8">
            Visit our Dover showroom or contact us today to learn more about our golf carts and services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/contact">Visit Our Showroom</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/inventory">View Our Inventory</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
