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
      <Card className="overflow-hidden bg-white/60 dark:bg-gray-950/60 backdrop-blur-lg h-full flex flex-col group transition-all duration-300 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-md hover:shadow-xl hover:border-primary/30">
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
        </div>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-xl text-gray-800 dark:text-gray-100">{service.name}</CardTitle>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-bold text-gray-800 dark:text-gray-100">{service.rating}</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 pt-1">{service.description}</p>
        </CardHeader>
        <CardContent className="flex-grow">
           <Badge variant="secondary">{service.category}</Badge>
        </CardContent>
        <CardFooter className="flex justify-between items-center bg-gray-50 dark:bg-gray-900/50 p-4">
          <p className="text-lg font-semibold text-primary">
            ₹{service.price}
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">/visit</span>
          </p>
          <Button asChild>
            <Link href={`/services/${service.id}`}>View Details</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
