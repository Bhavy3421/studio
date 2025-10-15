'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
      {categories.map((category, index) => (
        <motion.div
          key={category.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -5, scale: 1.05 }}
        >
          <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-pointer group">
            <CardContent className="p-6 flex flex-col items-center justify-center aspect-square">
              <category.icon className="w-10 h-10 text-primary mb-3 transition-transform duration-300 group-hover:scale-110" />
              <p className="font-semibold text-center text-sm md:text-base group-hover:text-primary transition-colors duration-300">{category.name}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
