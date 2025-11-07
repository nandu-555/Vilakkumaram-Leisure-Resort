import React from 'react';
import Hero from '../components/Hero';
import Highlights from '../components/Highlights';
import Events from '../components/Events';
import Gallery from '../components/Gallery';
import BookingForm from '../components/BookingForm';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Highlights />
      <Events />
      <Gallery />
      <BookingForm />
    </div>
  );
};

export default Home;

