import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full bg-[#F7F3EE] min-h-screen text-black overflow-x-hidden no-scrollbar">
      <Navbar />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="studio">
          <Features />
        </div>
        <div id="services">
          <Services />
        </div>
        <Testimonials />
      </main>
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default App;
