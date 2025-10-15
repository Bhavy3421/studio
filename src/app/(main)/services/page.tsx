import { services } from '@/lib/data';
import { ServiceCard } from '@/components/service-card';
import { SearchBar } from '@/components/search-bar';

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-6 lg:px-8 py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">All Services</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Find and book any service you need. All our professionals are verified and reviewed by customers like you.
        </p>
        <div className="mt-8 w-full max-w-lg">
          <SearchBar />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </div>
  );
}
