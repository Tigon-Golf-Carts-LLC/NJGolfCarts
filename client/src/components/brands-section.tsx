export default function BrandsSection() {
  const brands = [
    {
      name: "Club Car",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      description: "Premium golf carts with advanced technology"
    },
    {
      name: "EZ-GO",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      description: "Reliable and efficient golf cart solutions"
    },
    {
      name: "Yamaha",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      description: "High-quality performance golf carts"
    },
    {
      name: "Garia",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      description: "Luxury golf carts with premium features"
    },
    {
      name: "Tomberlin",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      description: "Street-legal LSV and golf cart options"
    },
    {
      name: "StarEV",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop",
      description: "Electric vehicle innovation"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Authorized Dealer for Top Brands
          </h2>
          <p className="text-lg text-gray-600">
            We carry the most trusted names in golf cart manufacturing
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-transform cursor-pointer"
            >
              <div className="bg-gray-50 rounded-lg p-6 mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                <div className="w-full h-12 bg-gray-200 rounded flex items-center justify-center mb-3">
                  <span className="text-sm font-semibold text-gray-600">{brand.name}</span>
                </div>
                <h3 className="font-semibold text-neutral-dark mb-1">{brand.name}</h3>
                <p className="text-xs text-gray-600">{brand.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            As an authorized dealer, we provide genuine parts, factory warranties, and certified service for all major brands.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center bg-secondary/10 px-4 py-2 rounded-full">
              <span className="text-secondary font-medium">✓ Factory Warranties</span>
            </div>
            <div className="flex items-center bg-secondary/10 px-4 py-2 rounded-full">
              <span className="text-secondary font-medium">✓ Genuine Parts</span>
            </div>
            <div className="flex items-center bg-secondary/10 px-4 py-2 rounded-full">
              <span className="text-secondary font-medium">✓ Certified Service</span>
            </div>
            <div className="flex items-center bg-secondary/10 px-4 py-2 rounded-full">
              <span className="text-secondary font-medium">✓ Expert Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}