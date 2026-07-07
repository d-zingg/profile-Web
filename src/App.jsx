import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 600,
      once: true,
      easing: 'ease-out-quad',
      offset: 60
    });
  }, []);

  return (
    <div className="w-100 min-vh-100 position-relative">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}