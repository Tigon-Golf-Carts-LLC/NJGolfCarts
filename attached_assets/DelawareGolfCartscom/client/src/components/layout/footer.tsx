import { Link } from "wouter";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <MapPin className="text-white w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Delaware Golf Carts</h3>
                <p className="text-sm text-gray-300">Premium Dealership</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Delaware's premier golf cart dealership serving customers throughout the state 
              with quality new and used golf carts, expert service, and competitive financing.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/TigonGolfCartsDover/" className="text-gray-300 hover:text-white">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/tigongolfcarts/" className="text-gray-300 hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@TIGONGolfCartsDelaware" className="text-gray-300 hover:text-white">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/inventory?brand=denago" className="hover:text-white">DENAGO</Link></li>
              <li><Link href="/inventory?brand=evolution" className="hover:text-white">EVOLUTION</Link></li>
              <li><Link href="/inventory" className="hover:text-white">ALL GOLF CARTS</Link></li>
              <li><Link href="/services" className="hover:text-white">SERVICE</Link></li>
              <li><Link href="/contact" className="hover:text-white">FINANCING</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">BEACHES IN DELAWARE</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Rehoboth Beach</li>
              <li>Bethany Beach</li>
              <li>Dewey Beach</li>
              <li>Lewes Beach</li>
              <li>Cape Henlopen State Park</li>
              <li>Delaware Seashore State Park</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                5158 N Dupont Hwy<br />Dover, DE 19901
              </p>
              <p className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:1-844-844-6638" className="text-primary hover:underline">
                  1-844-844-6638
                </a>
              </p>
              <p className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <a href="mailto:info@delawaregolfcarts.com" className="text-primary hover:underline">
                  info@delawaregolfcarts.com
                </a>
              </p>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-400">Mon-Fri: 9:00 AM - 5:00 PM</p>
              <p className="text-sm text-gray-400">Sat: 9:00 AM - 5:00 PM</p>
              <p className="text-sm text-gray-400">Sun: Closed</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Delaware Golf Carts. All rights reserved.</p>
          <p className="mt-2">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link> | 
            <Link href="/terms" className="hover:text-white ml-1">Terms of Service</Link> | 
            <a href="https://tigongolfcarts.com/delaware/" className="hover:text-white ml-1">
              Delaware Golf Carts Source
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
