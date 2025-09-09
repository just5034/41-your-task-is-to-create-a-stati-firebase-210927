import type { Property } from '@/types';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { BedDouble, Bath } from 'lucide-react';

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(property.price);

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col bg-card">
      <div className="relative w-full aspect-[4/3]">
        <Image
          src={property.imageUrl}
          alt={`View of ${property.address}`}
          fill
          className="object-cover"
          data-ai-hint={property.imageHint}
        />
      </div>
      <CardContent className="p-6 flex-grow">
        <h2 className="text-3xl font-bold text-primary font-headline">{formattedPrice}</h2>
        <p className="text-muted-foreground mt-2 text-base">{property.address}</p>
      </CardContent>
      <CardFooter className="p-6 pt-4 border-t bg-secondary/30">
        <div className="flex items-center gap-6 text-foreground">
          <div className="flex items-center gap-2">
            <BedDouble className="w-5 h-5 text-primary" />
            <span className="font-medium">{property.bedrooms}</span>
            <span className="text-sm text-muted-foreground">Bed</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-5 h-5 text-primary" />
            <span className="font-medium">{property.bathrooms}</span>
            <span className="text-sm text-muted-foreground">Bath</span>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
