import React from 'react';
import Hero from '../components/Hero';
import EditorialJourney from '../components/EditorialJourney';
import ShortAbout from '../components/ShortAbout';
import FounderSection from '../components/FounderSection';
import WhyChooseUs from '../components/WhyChooseUs';
import SocialMediaHub from '../components/SocialMediaHub';
import Testimonials from '../components/Testimonials';
import CampusCommand from '../components/CampusCommand';

const Home = () => {
  return (
    <div className="bg-[#080808] text-white overflow-x-clip">
      <Hero />
      <EditorialJourney />
      <ShortAbout />
      <FounderSection />
      <WhyChooseUs />
      <SocialMediaHub />
      <Testimonials />
      <CampusCommand />
    </div>
  );
};

export default Home;
