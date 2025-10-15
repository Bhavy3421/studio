'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Star,
  Sparkles,
  Zap,
  Briefcase,
  Users,
  Search,
  CheckCircle,
  PlusCircle,
  MinusCircle,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { services, providers, testimonials, categories, howItWorks, faqs, locations } from '@/lib/data';
import { ServiceCard } from '@/components/service-card';
import { ProviderCard } from '@/components/provider-card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Input } from '@/components/ui/input';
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
        <section className="relative py-24 md:py-40 text-center overflow-hidden bg-secondary/20">
            <div className="absolute inset-0 bg-grid-white/[0.02] -z-10"></div>
            <div className="container mx-auto px-6 lg:px-8">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl md:text-6xl font-bold font-headline tracking-tight"
                >
                  Connect with Trusted Local Service Providers
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground"
                >
                  Book services from verified professionals in your area—fast and easy
                </motion.p>
                <motion.div 
                    className="relative mt-8 mx-auto w-full max-w-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search for 'plumber', 'tutor'..."
                        className="w-full h-16 pl-14 pr-6 text-lg rounded-full bg-background/70 backdrop-blur-sm border-2"
                    />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4"
                >
                  <Button size="lg" asChild>
                    <Link href="/services">
                      Find a Service
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/providers">
                      Become a Service Provider
                    </Link>
                  </Button>
                </motion.div>
            </div>
        </section>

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
              Browse Popular Categories
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.name}
                  variants={{
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
                  }}
                  initial="initial"
                  whileInView="animate"
                  whileHover={{ y: -5, scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="text-center p-6 bg-card/50 hover:bg-card hover:shadow-lg transition-all duration-300 cursor-pointer rounded-2xl">
                     <Image src={category.image} alt={category.name} width={64} height={64} className="mx-auto mb-4 h-16 w-16" data-ai-hint={category.dataAiHint} />
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{category.tagline}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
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

        {/* How It Works Section */}
        <motion.section
          className="py-16 md:py-24"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center relative">
              {/* Dashed line connector for desktop */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-px -translate-y-10">
                <svg width="100%" height="2" className="stroke-current text-border">
                  <line x1="0" y1="1" x2="100%" y2="1" strokeWidth="2" strokeDasharray="8 8" />
                </svg>
              </div>
              {howItWorks.map((step, index) => (
                <div key={index} className="relative z-10">
                  <div className="flex items-center justify-center mx-auto w-20 h-20 rounded-full bg-primary/10 text-primary border-2 border-primary/20 mb-4">
                     <span className="font-headline text-2xl font-bold">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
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
                     <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground/50'}`} />
                        ))}
                    </div>
                    <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                    <div className="flex items-center">
                       <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Provider CTA Section */}
        <motion.section
          className="py-16 md:py-24"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8">
             <Card className="bg-primary/10 border-2 border-primary/20 p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Join as a Service Provider</h2>
                  <p className="text-lg text-muted-foreground mb-6">Reach more customers and grow your business with JustCall.</p>
                  <Button size="lg">Sign Up to Provide Services</Button>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <p className="font-medium">Verified Customers</p>
                  </div>
                   <div className="flex items-center gap-3">
                    <Zap className="w-6 h-6 text-primary" />
                    <p className="font-medium">Easy Payments</p>
                  </div>
                   <div className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-primary" />
                    <p className="font-medium">Profile Analytics</p>
                  </div>
                   <div className="flex items-center gap-3">
                    <Award className="w-6 h-6 text-primary" />
                    <p className="font-medium">Build Your Reputation</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.section>
        
        {/* Popular Locations Section */}
         <motion.section
          className="py-16 md:py-24 bg-secondary/30"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Areas We Serve</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12">Find top-rated professionals in major cities across the country.</p>
            <div className="flex flex-wrap justify-center gap-4">
              {locations.map((location) => (
                <Badge key={location} variant="outline" className="px-4 py-2 text-lg">
                  {location}
                </Badge>
              ))}
            </div>
          </div>
        </motion.section>

        {/* FAQ Section */}
        <motion.section
          className="py-16 md:py-24"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.section>
        
        {/* Footer CTA Section */}
        <motion.section 
          className="py-24 bg-primary/10"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Start Finding Services Today</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Sign up free and connect with top-rated local professionals in minutes.
            </p>
            <Button size="lg" asChild>
              <Link href="/services">
                Find a Service Now
                <Sparkles className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.section>
      </main>
      <AIAssistant />
    </div>
  );
}
