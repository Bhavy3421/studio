'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';

const cardVariants = {
  initial: { opacity: 0, y: 20, rotateX: -10 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.08,
      ease: "easeOut"
    }
  }),
  hover: {
    y: -8,
    scale: 1.05,
    boxShadow: "0px 15px 30px -10px rgba(var(--primary), 0.2)",
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6" style={{ perspective: 1000 }}>
      {categories.map((category, index) => (
        <motion.div
          key={category.name}
          variants={cardVariants}
          initial="initial"
          whileInView="animate"
          whileHover="hover"
          viewport={{ once: true }}
          custom={index}
        >
          <Card className="bg-white/60 dark:bg-black/30 backdrop-blur-lg border border-gray-200 dark:border-gray-800 hover:border-primary/50 transition-all duration-300 cursor-pointer group rounded-2xl shadow-md hover:shadow-xl">
            <CardContent className="p-6 flex flex-col items-center justify-center aspect-square">
              <category.icon className="w-10 h-10 text-primary mb-3 transition-transform duration-300 group-hover:scale-110" />
              <p className="font-semibold text-center text-sm md:text-base text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors duration-300">{category.name}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
