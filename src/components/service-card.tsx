
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Service } from '@/lib/data';

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300 } }}
    >
      <Card className="overflow-hidden bg-card/50 h-full flex flex-col group transition-all duration-300 border-border rounded-2xl shadow-sm hover:shadow-xl hover:border-primary/30">
        <div className="relative w-full h-48 overflow-hidden">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={service.dataAiHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           {service.featured && (
             <Badge className="absolute top-3 right-3" variant="default">Featured</Badge>
           )}
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-xl">{service.name}</CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{service.providerName}</span>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
           <Badge variant="secondary">{service.category}</Badge>
        </CardContent>
        <CardFooter className="flex justify-between items-center bg-secondary/20 p-4">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-bold text-foreground">{service.rating}</span>
          </div>
          <p className="text-lg font-semibold text-primary">
            ₹{service.price}
            <span className="text-sm font-normal text-muted-foreground">/hr</span>
          </p>
        </CardFooter>
         <div className="p-4 pt-0">
             <Button asChild className="w-full">
                <Link href={`/services/${service.id}`}>Book Now</Link>
            </Button>
         </div>
      </Card>
    </motion.div>
  );
}
