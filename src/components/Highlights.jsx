import React from 'react';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  CameraIcon,
  CalendarDaysIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

const Highlights = () => {
  const highlights = [
    {
      icon: HomeIcon,
      title: 'Lakeside View',
      description:
        'Wake up to breathtaking views of the serene lake surrounded by lush greenery. Every room offers a perfect blend of comfort and nature.',
    },
    {
      icon: SparklesIcon,
      title: 'Nature Retreat',
      description:
        'Immerse yourself in the tranquility of nature. Perfect for relaxation, meditation, and reconnecting with the natural world.',
    },
    {
      icon: CalendarDaysIcon,
      title: 'Event Venue',
      description:
        'Host your special events and parties in our beautiful lakeside venue. From weddings to corporate gatherings, we make it memorable.',
    },
    {
      icon: CameraIcon,
      title: 'Scenic Beauty',
      description:
        'Capture stunning moments with picturesque landscapes. A photographer\'s paradise with endless opportunities for beautiful shots.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-20 bg-neutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what makes Vilakkumaram Leisure a unique destination
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Highlights;

