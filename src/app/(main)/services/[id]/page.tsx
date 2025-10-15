'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Star, Zap, Clock, Shield, ArrowLeft } from 'lucide-react';
import { services } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import { ServiceCard } from '@/components/service-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function ServiceDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;
  const { addBooking } = useApp();
  const { toast } = useToast();

  const service = services.find((s) => s.id === Number(id));

  if (!service) {
    return (
      <div className="container mx-auto py-12 text-center">
        <h1 className="text-2xl font-bold">Service not found</h1>
        <Button onClick={() => router.push('/services')} className="mt-4">
          Back to Services
        </Button>
      </div>
    );
  }

  const handleBookNow = () => {
    addBooking(service);
    toast({
      title: 'Service Booked!',
      description: `${service.name} has been added to your bookings.`,
    });
  };

  const relatedServices = services.filter(s => s.category === service.category && s.id !== service.id);

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-[50vh] w-full">
        <Image
          src={service.image}
          alt={service.name}
          fill
          className="object-cover"
          data-ai-hint={service.dataAiHint}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12 container mx-auto">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white">{service.name}</h1>
          <p className="mt-2 text-lg text-white/80 max-w-2xl">{service.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-12">
        <div className="mb-8">
            <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
            </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="font-headline text-3xl font-bold mb-6">Service Details</h2>
            <div className="grid grid-cols-2 gap-6 text-sm mb-8">
                <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg">
                    <Zap className="w-6 h-6 text-primary"/>
                    <div>
                        <p className="font-semibold">Quick Booking</p>
                        <p className="text-muted-foreground">Book in 2 minutes</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg">
                    <Clock className="w-6 h-6 text-primary"/>
                    <div>
                        <p className="font-semibold">Flexible Schedule</p>
                        <p className="text-muted-foreground">Choose your own time</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg">
                    <Shield className="w-6 h-6 text-primary"/>
                    <div>
                        <p className="font-semibold">Verified Professionals</p>
                        <p className="text-muted-foreground">100% satisfaction guaranteed</p>
                    </div>
                </div>
            </div>
            <div className="prose prose-invert max-w-none text-muted-foreground">
              <p>Our professional {service.name.toLowerCase()} service provides top-quality workmanship for all your needs. Whether it's a small repair or a large installation, our team of experienced and verified experts is here to help.</p>
              <p>We pride ourselves on reliability, transparency, and customer satisfaction. All our services are backed by the JustCall guarantee.</p>
            </div>
          </div>

          <div className="md:col-span-1">
             <div className="sticky top-24 bg-card/50 rounded-xl border border-border p-6">
                <div className="flex justify-between items-center mb-4">
                    <p className="text-lg font-semibold">Price</p>
                    <p className="text-2xl font-bold text-primary">₹{service.price}</p>
                </div>
                 <div className="flex justify-between items-center mb-6">
                    <p className="text-lg font-semibold">Rating</p>
                    <div className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-5 h-5 fill-current" />
                        <span className="font-bold text-lg text-white">{service.rating}</span>
                    </div>
                </div>
                <Button size="lg" className="w-full" onClick={handleBookNow}>Book Now</Button>
                <p className="text-xs text-muted-foreground mt-4 text-center">You can manage your booking later.</p>
             </div>
          </div>
        </div>
        
        {relatedServices.length > 0 && (
          <div className="mt-20">
            <h2 className="font-headline text-3xl font-bold mb-8">Related Services in {service.category}</h2>
            <Carousel opts={{ align: "start" }} className="w-full">
              <CarouselContent>
                {relatedServices.map((relatedService, index) => (
                  <CarouselItem key={relatedService.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <ServiceCard service={relatedService} index={index} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        )}
      </div>
    </div>
  );
}
