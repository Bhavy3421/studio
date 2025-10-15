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
      <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
        <Search className="h-5 w-5 text-gray-400 dark:text-gray-500" />
      </div>
      <Input
        type="search"
        placeholder="Search for 'plumber', 'electrician'..."
        className="w-full h-16 pl-16 pr-6 text-lg rounded-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg border-2 border-gray-200 dark:border-gray-800 focus:border-primary/50 transition-all duration-300 shadow-lg text-gray-800 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-500"
      />
    </motion.div>
  );
}
