import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDaysIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Events = () => {
  // Dummy static data - will be replaced with API call later
  const events = [
    {
      id: 1,
      name: 'Lakeside Music Festival',
      date: '2024-03-15',
      time: '6:00 PM',
      description:
        'Join us for an evening of live music by the lake. Featuring local and international artists.',
      location: 'Main Lake Area',
    },
    {
      id: 2,
      name: 'Sunset Yoga Session',
      date: '2024-03-20',
      time: '5:30 PM',
      description:
        'Relax and rejuvenate with our guided yoga session as the sun sets over the lake.',
      location: 'Lakeside Deck',
    },
    {
      id: 3,
      name: 'Nature Photography Workshop',
      date: '2024-03-25',
      time: '9:00 AM',
      description:
        'Learn photography techniques from professionals in our beautiful natural setting.',
      location: 'Nature Trail',
    },
    {
      id: 4,
      name: 'Beach Party Night',
      date: '2024-04-01',
      time: '8:00 PM',
      description:
        'Dance the night away at our beach party with DJ, bonfire, and delicious food.',
      location: 'Beach Area',
    },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join us for exciting events and celebrations
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {events.map((event) => (
            <motion.div
              key={event.id}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-neutral rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-secondary">
                    {event.name}
                  </h3>
                  <div className="bg-primary text-secondary px-4 py-2 rounded-lg font-semibold text-sm">
                    {formatDate(event.date)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {event.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-700">
                    <ClockIcon className="h-5 w-5 mr-2 text-primary" />
                    <span className="font-medium">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <MapPinIcon className="h-5 w-5 mr-2 text-primary" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Events;

