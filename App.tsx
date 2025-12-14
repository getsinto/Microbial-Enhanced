import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedIn from './components/FeaturedIn';
import WhyUs from './components/WhyUs';
import Solutions from './components/Solutions';
import About from './components/About';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import IndustryRecognition from './components/IndustryRecognition';
import Resources from './components/Resources';
import Grants from './components/Grants';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import StickyCTA from './components/StickyCTA';
import ScrollCTA from './components/ScrollCTA';
import ExitIntentPopup from './components/ExitIntentPopup';
import LiveChatWidget from './components/LiveChatWidget';

function App() {
  return (
    <div className="text-brand-navy">
      <Header />
      <main className="pb-24 md:pb-0">
        <Hero />
        <FeaturedIn />
        <WhyUs />
        <Solutions />
        <About />
        <CaseStudies />
        <Testimonials />
        <IndustryRecognition />
        <Resources />
        <Grants />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
      <CookieConsent />
      <ScrollCTA />
      <ExitIntentPopup />
      <LiveChatWidget />
    </div>
  );
}

export default App;