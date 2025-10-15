import Image from 'next/image';
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { SearchBar } from '@/components/search-bar';
import { CategoryGrid } from '@/components/category-grid';
import { testimonials, whyChooseUsItems } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function Home() {
  return (
    <div className="relative">
      {/* Background Gradient and Glow */}
      <div className="absolute top-0 left-0 w-full h-[100vh] bg-gradient-to-br from-background via-background to-primary/20 -z-10"></div>
      <div className="absolute top-[-10rem] right-[-10rem] w-[40rem] h-[40rem] bg-accent/10 rounded-full blur-[150px] -z-10"></div>
       <div className="absolute top-[20rem] left-[-20rem] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[150px] -z-10"></div>

      {/* Hero Section */}
      <section className="container mx-auto px-6 lg:px-8 py-24 md:py-32 text-center flex flex-col items-center">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter !leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
          Find Trusted Local Services
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Near You</span>
        </h1>
        <p className="max-w-2xl mx-auto mt-6 text-lg text-muted-foreground">
          From electricians to cleaners, book verified professionals for any job, anytime.
        </p>
        <div className="mt-10 w-full flex justify-center">
          <SearchBar />
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="container mx-auto px-6 lg:px-8 py-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Browse by Category</h2>
        <CategoryGrid />
      </section>

      {/* Why Choose Us Section */}
      <section className="container mx-auto px-6 lg:px-8 py-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Why Choose JustCall Local?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {whyChooseUsItems.map((item, index) => (
            <Card key={index} className="bg-white/5 border-white/10 text-center p-8">
              <h3 className="font-headline text-xl font-semibold mb-3 text-primary">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-6 lg:px-8 py-16">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="bg-white/5 border-white/10">
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <p className="text-lg italic text-foreground/90">"{testimonial.quote}"</p>
                      <div className="flex items-center gap-4 mt-6">
                        <Avatar>
                          <AvatarImage src={testimonial.image} data-ai-hint={testimonial.dataAiHint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
    </div>
  );
}
