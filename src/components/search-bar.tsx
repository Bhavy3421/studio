'use client';

import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';

export function SearchBar() {
  return (
    <motion.div
      className="relative w-full max-w-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        <Search className="h-5 w-5 text-muted-foreground" />
      </div>
      <Input
        type="search"
        placeholder="Search for 'plumber', 'electrician'..."
        className="w-full h-14 pl-12 pr-4 text-lg rounded-full bg-white/5 backdrop-blur-lg border-2 border-white/10 focus:border-primary/50 transition-all duration-300 shadow-lg"
      />
    </motion.div>
  );
}
