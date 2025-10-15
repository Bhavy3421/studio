'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, User, ChevronsRight, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Provider } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface ProviderCardProps {
  provider: Provider;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Dialog>
      <motion.div whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 300 }}>
        <Card className="overflow-hidden bg-card/50 hover:border-primary/50 transition-all duration-300 group">
          <CardContent className="p-4 flex items-center gap-4">
            <Avatar className="h-20 w-20 border-2 border-primary/20">
              <AvatarImage src={provider.image} alt={provider.name} data-ai-hint={provider.dataAiHint} />
              <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-headline font-semibold text-lg">{provider.name}</h3>
              <Badge variant="secondary" className="mt-1">{provider.service}</Badge>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-primary" />
                  <span>{provider.experience}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span>{provider.rating}</span>
                </div>
              </div>
            </div>
             <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="group-hover:text-primary">
                    <ChevronsRight className="w-5 h-5" />
                </Button>
            </DialogTrigger>
          </CardContent>
        </Card>
      </motion.div>

      <DialogContent className="sm:max-w-[425px] bg-card/80 backdrop-blur-xl border-white/20">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24 border-2 border-primary/20">
              <AvatarImage src={provider.image} alt={provider.name} />
              <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="font-headline text-2xl">{provider.name}</DialogTitle>
              <DialogDescription>{provider.service}</DialogDescription>
               <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-primary" />
                  <span>{provider.experience}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span>{provider.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-muted-foreground leading-relaxed">{provider.bio}</p>
        </div>
        <Button disabled>Contact {provider.name}</Button>
      </DialogContent>
    </Dialog>
  );
}
