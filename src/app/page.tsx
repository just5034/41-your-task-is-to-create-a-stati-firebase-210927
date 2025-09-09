import { PropertyCard } from '@/components/property-card';
import { properties } from '@/data/properties';

export default function Home() {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold font-headline text-primary tracking-tight">
            Property Vista
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Welcome to our exclusive property showcase. Explore our curated selection of fine homes and estates, presented for your consideration.
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>
      <footer className="text-center py-6 border-t bg-secondary/30">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Property Vista. All rights reserved.</p>
      </footer>
    </div>
  );
}
