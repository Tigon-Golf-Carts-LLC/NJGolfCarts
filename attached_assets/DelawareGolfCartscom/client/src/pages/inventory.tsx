import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import GolfCartCard from "@/components/golf-cart-card";
import SEOHead from "@/components/seo-head";
import type { GolfCart } from "@shared/schema";

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");

  const { data: golfCarts, isLoading } = useQuery<GolfCart[]>({
    queryKey: ["/api/golf-carts", searchQuery, selectedCategory, selectedType],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.set('search', searchQuery);
      if (selectedCategory !== 'all') params.set('category', selectedCategory);
      if (selectedType !== 'all') params.set('type', selectedType);
      
      const url = `/api/golf-carts${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch golf carts');
      return response.json();
    },
    staleTime: 0, // Force fresh data
    cacheTime: 0, // Don't cache results
  });



  const filteredCarts = golfCarts || [];

  const categories = [
    { value: "all", label: "All Carts" },
  ];

  const types = [
    { value: "all", label: "All Types" },
    { value: "2x4", label: "2X4" },
    { value: "4x4", label: "4X4" },
  ];

  return (
    <div className="min-h-screen bg-neutral-light">
      <SEOHead
        title="Golf Cart Inventory - DENAGO & EVOLUTION Electric Golf Carts | Delaware Golf Carts"
        description="Browse our extensive inventory of DENAGO and EVOLUTION electric golf carts. New and used models available with financing options in Dover, Delaware."
        keywords="golf cart inventory, DENAGO golf carts, EVOLUTION golf carts, electric golf carts, Dover Delaware, golf cart sales, 2X4, 4X4"
        ogTitle="Golf Cart Inventory - Premium Electric Golf Carts"
        ogDescription="Explore our complete selection of DENAGO and EVOLUTION electric golf carts with advanced filtering and detailed specifications."
        ogImage="https://delawaregolfcarts.com/images/DENAGONEVCITY_1751893047472.jpg"
        ogUrl="https://delawaregolfcarts.com/inventory"
      />
      {/* Header */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-neutral-dark mb-4">
              Our Golf Cart Inventory
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our extensive selection of new and used golf carts from top manufacturers
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search golf carts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.value)}
                  className="whitespace-nowrap"
                >
                  {category.label}
                </Button>
              ))}
              
              {/* Brand Filters */}
              <Button
                variant={selectedCategory === "denago" ? "default" : "outline"}
                onClick={() => setSelectedCategory("denago")}
                className={`whitespace-nowrap ${selectedCategory === "denago" ? "bg-orange-600 hover:bg-orange-700 text-white border-orange-600" : "bg-orange-600 hover:bg-orange-700 text-white border-orange-600"}`}
              >
                DENAGO
              </Button>
              <Button
                variant={selectedCategory === "evolution" ? "default" : "outline"}
                onClick={() => setSelectedCategory("evolution")}
                className={`whitespace-nowrap ${selectedCategory === "evolution" ? "bg-green-600 hover:bg-green-700 text-white border-green-600" : "bg-green-600 hover:bg-green-700 text-white border-green-600"}`}
              >
                EVOLUTION
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <Button
                  key={type.value}
                  variant={selectedType === type.value ? "default" : "outline"}
                  onClick={() => setSelectedType(type.value)}
                  className={`whitespace-nowrap ${selectedType === type.value && type.value !== "all" ? "bg-blue-500 hover:bg-blue-600 text-white border-blue-500" : ""}`}
                >
                  {type.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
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
          ) : filteredCarts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No golf carts found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or filters</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">
                  Showing {filteredCarts.length} golf cart{filteredCarts.length !== 1 ? 's' : ''}
                </p>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {selectedCategory !== "all" && (
                      <Badge variant="secondary" className="mr-1">
                        {selectedCategory === "denago" ? "DENAGO" : selectedCategory === "evolution" ? "EVOLUTION" : categories.find(c => c.value === selectedCategory)?.label}
                      </Badge>
                    )}
                    {selectedType !== "all" && (
                      <Badge variant="secondary" className="mr-1">
                        {types.find(t => t.value === selectedType)?.label}
                      </Badge>
                    )}
                  </span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCarts.map((cart) => (
                  <GolfCartCard key={cart.id} cart={cart} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Didn't Find What You're Looking For?</h2>
          <p className="text-xl mb-8">
            We have more inventory arriving weekly and can help you find the perfect golf cart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <a href="/contact">Contact Us</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
              <a href="tel:1-844-844-6638">Call: 1-844-844-6638</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
