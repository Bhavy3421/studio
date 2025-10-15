
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  ChevronRight,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { services, providers, testimonials, whyChooseUsItems } from '@/lib/data';
import { ServiceCard } from '@/components/service-card';
import { ProviderCard } from '@/components/provider-card';
import { CategoryGrid } from '@/components/category-grid';
import { SearchBar } from '@/components/search-bar';
import { AIAssistant } from '@/components/ai-assistant';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <main className="flex-grow">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative py-24 md:py-32 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-primary/10 -z-10"></div>
          <div className="absolute inset-0 bg-grid-white/[0.02] -z-10"></div>
          <div className="container mx-auto px-6 lg:px-8">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold font-headline tracking-tight"
            >
              Get Any <span className="text-primary">Service</span>,
              <br />
              Right at Your Doorstep
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
            >
              Find trusted professionals for any task. From home repairs to cleaning
              services, we've got you covered.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
            >
              <div className="w-full sm:w-auto">
                <SearchBar />
              </div>
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/services">
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.section>

        {/* Categories Section */}
        <motion.section
          id="categories"
          className="py-16 md:py-24"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
              Browse by Category
            </h2>
            <CategoryGrid />
          </div>
        </motion.section>


        {/* Featured Services Section */}
        <motion.section
          id="services"
          className="py-16 md:py-24 bg-secondary/30"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
              Featured Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.slice(0, 3).map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" asChild>
                <Link href="/services">
                  View All Services <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.section>

        {/* Why Choose Us Section */}
        <motion.section
          className="py-16 md:py-24"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6">
                  Why Choose JustCall?
                </h2>
                <p className="text-muted-foreground mb-8">
                  We are committed to providing you with the best service experience. Here’s what sets us apart.
                </p>
                <div className="space-y-6">
                  {whyChooseUsItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-primary/10 text-primary p-3 rounded-full">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative h-96">
                <Image 
                  src="https://picsum.photos/seed/why-choose-us/800/600" 
                  alt="Happy customer" 
                  fill
                  className="rounded-2xl object-cover"
                  data-ai-hint="happy customer"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Testimonials Section */}
        <motion.section
          className="py-16 md:py-24 bg-secondary/30"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
              What Our Customers Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-card/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                       <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.section>
        
        {/* Call to Action Section */}
        <motion.section 
          className="py-24"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Book your first service today and experience the convenience of JustCall.
            </p>
            <Button size="lg" asChild>
              <Link href="/services">
                Book a Service Now
                <Sparkles className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.section>
        
        <AIAssistant />
      </main>
    </div>
  );
}
