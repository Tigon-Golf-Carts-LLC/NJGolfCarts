import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SEOHead from "@/components/seo-head";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead
        title="Privacy Policy | NJ Golf Carts"
        description="Read NJ Golf Carts privacy policy to understand how we collect, use, and protect your personal information."
      />
      <Navigation />
      
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-neutral-dark mb-8">
              Privacy Policy
            </h1>
            
            <div className="text-gray-600 mb-6">
              <p className="mb-4">
                <strong>Effective Date:</strong> January 14, 2025
              </p>
              <p className="mb-4">
                <strong>Last Updated:</strong> January 14, 2025
              </p>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  1. Information We Collect
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We collect information you provide directly to us, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Name, email address, and phone number when you contact us</li>
                    <li>Information about your golf cart interests and preferences</li>
                    <li>Messages and communications you send to us</li>
                    <li>Information provided when requesting service or financing</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  2. How We Use Your Information
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Respond to your inquiries and provide customer service</li>
                    <li>Process sales transactions and service requests</li>
                    <li>Send you information about our products and services</li>
                    <li>Improve our website and services</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  3. Information Sharing
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>With your consent</li>
                    <li>To comply with legal requirements</li>
                    <li>To protect our rights and property</li>
                    <li>With service providers who assist us in operating our business</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  4. Data Security
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  5. Your Rights
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    You have the right to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Access and update your personal information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Request information about how your data is processed</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  6. Cookies and Tracking
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Our website may use cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic. You can control cookie settings through your browser preferences.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  7. Changes to This Policy
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last Updated" date.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-neutral-dark mb-4">
                  8. Contact Us
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    If you have any questions about this privacy policy, please contact us:
                  </p>
                  <ul className="list-none space-y-2">
                    <li><strong>Phone:</strong> <a href="tel:1-844-844-6638" className="text-primary hover:underline">1-844-844-6638</a></li>
                    <li><strong>Email:</strong> <a href="mailto:info@njgolfcarts.com" className="text-primary hover:underline">info@njgolfcarts.com</a></li>
                  </ul>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}