import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Products from '../components/Products';
import QuoteForm from '../components/QuoteForm';
import AppointmentForm from '../components/AppointmentForm';
import Chatbot from '../components/Chatbot';

const HomePage: React.FC = () => {
  const [showChatbot, setShowChatbot] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      if (scrollPosition > windowHeight * 0.5) {
        setShowChatbot(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      <motion.div style={{ opacity }}>
        <Hero />
        <Products />
        <QuoteForm />
        <AppointmentForm />
      </motion.div>
      <Footer />
      {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} />}
    </div>
  );
};

export default HomePage;
