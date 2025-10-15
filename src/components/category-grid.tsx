'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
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
          <Card className="overflow-hidden bg-white/60 dark:bg-black/30 backdrop-blur-lg border border-gray-200 dark:border-gray-800 hover:border-primary/50 transition-all duration-300 cursor-pointer group rounded-2xl shadow-md hover:shadow-xl">
            <CardContent className="p-0 flex flex-col items-center justify-center">
              <div className="relative w-full h-32">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                  data-ai-hint={category.dataAiHint}
                />
              </div>
              <p className="font-semibold text-center text-sm md:text-base text-gray-800 dark:text-gray-200 group-hover:text-primary transition-colors duration-300 py-4">
                {category.name}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
