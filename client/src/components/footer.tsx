import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">NJ Golf Carts</h3>
            <p className="text-gray-400 mb-4">
              New Jersey's premier golf cart dealership serving customers across the state with quality carts and expert service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-google"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link href="/inventory" className="text-gray-400 hover:text-white">Inventory</Link></li>
              <li><Link href="/rentals" className="text-gray-400 hover:text-white">Rentals</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link href="/financing" className="text-gray-400 hover:text-white">Financing</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white">About</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/inventory" className="text-gray-400 hover:text-white">New Golf Carts</Link></li>
              <li><Link href="/inventory" className="text-gray-400 hover:text-white">Used Golf Carts</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white">Custom Builds</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white">Service & Repair</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white">Parts & Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-400">
              <div>Phone: 1-844-844-6638</div>
              <div>Email: info@njgolfcarts.com</div>
              <div>
                <strong className="text-white">Hours:</strong><br />
                Mon-Fri: 9AM-5PM<br />
                Sat: 9AM-5PM<br />
                Sun: Closed
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 NJ Golf Carts. All rights reserved. | <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link> | <Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link></p>
          <p className="mt-2">
            <a href="https://tigongolfcarts.com/new-jersey/" target="_blank" rel="dofollow" className="hover:text-white">New Jersey Golf Carts</a> Serving all of New Jersey including Atlantic County, Bergen County, Burlington County, Camden County, Cape May County, Cumberland County, Essex County, Gloucester County, Hudson County, Hunterdon County, Mercer County, Middlesex County, Monmouth County, Morris County, Ocean County, Passaic County, Salem County, Somerset County, Sussex County, Union County, Warren County.
          </p>
        </div>
      </div>
    </footer>
  );
}
