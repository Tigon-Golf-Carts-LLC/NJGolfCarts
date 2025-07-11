import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Battery, Users, Zap, Fuel } from "lucide-react";
import { Link } from "wouter";
import type { GolfCart } from "@shared/schema";

interface GolfCartCardProps {
  cart: GolfCart;
  onViewDetails?: (cart: GolfCart) => void;
}

const generateSlug = (name: string): string => {
  return name.toLowerCase()
    .replace(/[®™]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
    .replace(/^-+|-+$/g, '');
};

export default function GolfCartCard({ cart, onViewDetails }: GolfCartCardProps) {
  const formatPrice = (price: string) => {
    // Handle prices that already include $ symbol
    if (price.includes('$')) {
      return price;
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(price));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'new':
        return 'bg-green-500';
      case 'used':
        return 'bg-orange-500';
      case 'custom':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getTypeColor = (type: string) => {
    const lowerType = type.toLowerCase();
    switch (lowerType) {
      case 'electric':
        return 'bg-blue-500';
      case 'gas':
        return 'bg-red-500';
      case '2x4':
      case '4x4':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={cart.imageUrl ? `/images/${cart.imageUrl}` : "/images/placeholder-golf-cart.jpg"} 
          alt={cart.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/placeholder-golf-cart.jpg";
          }}
        />
        <div className="absolute top-4 left-4">
          <Badge className={`${getCategoryColor(cart.category)} text-white`}>
            {cart.category.toUpperCase()}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge className={`${getTypeColor(cart.type)} text-white`}>
            {cart.type.toUpperCase()}
          </Badge>
        </div>
      </div>
      
      <CardHeader>
        <h3 className="text-xl font-semibold">{cart.name}</h3>
        <p className="text-gray-600">{cart.description}</p>
      </CardHeader>
      
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-primary">{formatPrice(cart.price)}</span>
          <span className="text-sm text-gray-500">{cart.topSpeed} MPH Top Speed</span>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <Battery className="w-4 h-4 text-green-500 mr-2" />
            <span>{cart.range || 'N/A'}</span>
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 text-blue-500 mr-2" />
            <span>{cart.passengers} Passengers</span>
          </div>
          {cart.type === 'electric' && (
            <div className="flex items-center">
              <Zap className="w-4 h-4 text-yellow-500 mr-2" />
              <span>{cart.chargingTime || 'N/A'}</span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter>
        <Button className="w-full" asChild>
          <Link href={`/vehicle/${generateSlug(cart.name)}`}>
            View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
