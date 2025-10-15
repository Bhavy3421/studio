import { providers } from '@/lib/data';
import { ProviderCard } from '@/components/provider-card';

export default function ProvidersPage() {
  return (
    <div className="container mx-auto px-6 lg:px-8 py-12">
      <h1 className="font-headline text-4xl font-bold mb-8">Our Professionals</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {providers.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
      </div>
    </div>
  );
}
