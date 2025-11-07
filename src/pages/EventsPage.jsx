import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDaysIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/outline';

const EventsPage = () => {
  // Dummy static data - will be replaced with API call later
  const events = [
    {
      id: 1,
      name: 'Lakeside Music Festival',
      date: '2024-03-15',
      time: '6:00 PM',
      description:
        'Join us for an evening of live music by the lake. Featuring local and international artists performing a variety of genres. Food and beverages will be available.',
      location: 'Main Lake Area',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop',
    },
    {
      id: 2,
      name: 'Sunset Yoga Session',
      date: '2024-03-20',
      time: '5:30 PM',
      description:
        'Relax and rejuvenate with our guided yoga session as the sun sets over the lake. Suitable for all levels. Mats and props provided.',
      location: 'Lakeside Deck',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    },
    {
      id: 3,
      name: 'Nature Photography Workshop',
      date: '2024-03-25',
      time: '9:00 AM',
      description:
        'Learn photography techniques from professionals in our beautiful natural setting. Capture stunning landscapes, wildlife, and lake views.',
      location: 'Nature Trail',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop',
    },
    {
      id: 4,
      name: 'Beach Party Night',
      date: '2024-04-01',
      time: '8:00 PM',
      description:
        'Dance the night away at our beach party with DJ, bonfire, and delicious food. A perfect way to celebrate and have fun.',
      location: 'Beach Area',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop',
    },
    {
      id: 5,
      name: 'Lakeside Barbecue',
      date: '2024-04-10',
      time: '7:00 PM',
      description:
        'Enjoy a delicious barbecue dinner by the lake with live music and a cozy atmosphere. Perfect for families and groups.',
      location: 'Lakeside Restaurant',
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop',
    },
    {
      id: 6,
      name: 'Bird Watching Tour',
      date: '2024-04-15',
      time: '6:00 AM',
      description:
        'Join our expert guide for an early morning bird watching tour. Discover the diverse bird species that call our area home.',
      location: 'Nature Trail',
      image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800&h=600&fit=crop',
    },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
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
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&h=800&fit=crop')",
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
            Upcoming <span className="text-primary">Events</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Join us for exciting events and celebrations
          </p>
        </motion.div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {events.map((event) => (
              <motion.div
                key={event.id}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-secondary px-4 py-2 rounded-lg font-semibold text-sm">
                    {formatDate(event.date)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-secondary mb-3">
                    {event.name}
                  </h3>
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
    </div>
  );
};

export default EventsPage;

