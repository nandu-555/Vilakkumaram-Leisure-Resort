import React from 'react';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  CameraIcon,
  CalendarDaysIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

const About = () => {
  const features = [
    {
      icon: HomeIcon,
      title: 'Luxurious Accommodation',
      description:
        'Experience comfort and luxury in our well-appointed rooms with stunning lake views. Each room is designed to provide a perfect blend of modern amenities and natural beauty.',
    },
    {
      icon: SparklesIcon,
      title: 'Nature Immersion',
      description:
        'Surrounded by pristine nature, our resort offers a peaceful retreat from the hustle and bustle of city life. Wake up to the sounds of birds and the gentle lapping of lake water.',
    },
    {
      icon: CalendarDaysIcon,
      title: 'Event Excellence',
      description:
        'Host your special events and celebrations in our beautiful lakeside venue. From intimate gatherings to grand celebrations, we make every moment memorable.',
    },
    {
      icon: CameraIcon,
      title: 'Scenic Beauty',
      description:
        'Every corner of Vilakkumaram Leisure offers breathtaking views. Capture stunning sunsets, serene lake views, and lush greenery that will stay with you forever.',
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
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=800&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            About <span className="text-primary">Vilakkumaram Leisure</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Your perfect getaway destination near the lake
          </p>
        </motion.div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-6">
              Our Story
            </h2>
            <div className="max-w-4xl mx-auto space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Nestled near a pristine lake surrounded by lush greenery,
                Vilakkumaram Leisure is a haven for those seeking peace,
                adventure, and celebration. Our resort combines the tranquility
                of nature with modern amenities to create an unforgettable
                experience.
              </p>
              <p>
                Whether you're looking for a peaceful retreat, planning a
                special event, or simply want to reconnect with nature,
                Vilakkumaram Leisure offers the perfect setting. Our commitment
                to excellence ensures that every guest leaves with cherished
                memories.
              </p>
              <p>
                From stunning lakeside views to world-class event facilities,
                we've created a destination that celebrates both the beauty of
                nature and the joy of human connection.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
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
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              To provide an exceptional hospitality experience that combines the
              serenity of nature with modern comfort, creating lasting memories
              for our guests while preserving the natural beauty that surrounds
              us.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;

