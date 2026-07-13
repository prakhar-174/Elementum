import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const headerRef = useRef(null);
  const avatarsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
          fastScrollEnd: true,
          preventOverlaps: true,
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      // Card animation
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 75%',
          fastScrollEnd: true,
          preventOverlaps: true,
        },
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power4.out'
      });

      // Avatars stagger
      avatarsRef.current.forEach((avatar, index) => {
        gsap.from(avatar, {
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 75%',
            fastScrollEnd: true,
            preventOverlaps: true,
          },
          scale: 0,
          opacity: 0,
          duration: 0.8,
          delay: 0.3 + index * 0.1,
          ease: 'back.out(1.5)'
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !avatarsRef.current.includes(el)) {
      avatarsRef.current.push(el);
    }
  };

  return (
    <section ref={containerRef} className="relative w-full py-24 px-4 overflow-hidden flex flex-col items-center justify-center min-h-[800px]">

      {/* Header */}
      <div ref={headerRef} className="flex flex-col items-center mb-16 z-20">
        <div className="bg-elementum-green px-6 py-2 rounded-full mb-6 text-lg font-satoshi font-medium border border-elementum-green">
          Testimonials
        </div>
        <h2 className="text-[40px] md:text-[56px] leading-[1.1] font-gerbil text-black text-center max-w-[700px] tracking-tight">
          What our customer<br />says About Us
        </h2>
      </div>

      {/* Main Content Area */}
      <div className="relative w-full max-w-[1400px] flex justify-center items-center h-[500px]">

        {/* Decorative Floating Avatars */}
        {/* Left Side Avatars */}
        <div ref={addToRefs} className="absolute left-[5%] top-[10%] w-[100px] md:w-[125px] h-[100px] md:h-[125px] rounded-full overflow-hidden shadow-lg z-10">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200" alt="Customer" className="w-full h-full object-cover" />
        </div>
        <div ref={addToRefs} className="absolute left-[15%] bottom-[10%] w-[150px] md:w-[216px] h-[150px] md:h-[216px] rounded-full overflow-hidden shadow-xl z-20">
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300" alt="Customer" className="w-full h-full object-cover" />
        </div>
        <div ref={addToRefs} className="absolute left-[2%] bottom-[30%] w-[60px] md:w-[74px] h-[60px] md:h-[74px] rounded-full overflow-hidden bg-elementum-pink shadow-md z-10 flex items-center justify-center text-white text-xl">
          ★
        </div>
        <div ref={addToRefs} className="absolute left-[10%] top-[70%] w-[90px] md:w-[123px] h-[90px] md:h-[123px] rounded-full overflow-hidden shadow-md z-0 bg-elementum-yellow"></div>

        {/* Right Side Avatars */}
        <div ref={addToRefs} className="absolute right-[5%] top-[5%] w-[120px] md:w-[146px] h-[120px] md:h-[146px] rounded-full overflow-hidden shadow-lg z-10">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200" alt="Customer" className="w-full h-full object-cover" />
        </div>
        <div ref={addToRefs} className="absolute right-[12%] bottom-[15%] w-[200px] md:w-[295px] h-[200px] md:h-[295px] rounded-full overflow-hidden shadow-xl z-20">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400" alt="Customer" className="w-full h-full object-cover" />
        </div>
        <div ref={addToRefs} className="absolute right-[22%] top-[15%] w-[70px] md:w-[90px] h-[70px] md:h-[90px] rounded-full overflow-hidden bg-elementum-gray shadow-sm z-10"></div>
        <div ref={addToRefs} className="absolute right-[20%] top-[45%] w-[90px] md:w-[112px] h-[90px] md:h-[112px] rounded-full overflow-hidden shadow-md z-0">
          <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200" alt="Customer" className="w-full h-full object-cover" />
        </div>

        {/* Central Testimonial Card */}
        <div
          ref={cardRef}
          className="relative z-30 w-[95%] max-w-[880px] bg-elementum-green/30 backdrop-blur-sm rounded-[60px] p-8 md:p-16 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          {/* Quote marks */}
          <div className="absolute top-8 left-8 md:top-12 md:left-12 opacity-50">
            <span className="text-[80px] font-gerbil text-black leading-none font-bold">"</span>
          </div>
          <div className="absolute bottom-[-20px] right-8 md:bottom-[-20px] md:right-12 opacity-50 rotate-180">
            <span className="text-[80px] font-gerbil text-black leading-none font-bold">"</span>
          </div>

          <p className="text-[20px] md:text-[30px] leading-[1.4] font-satoshi text-black px-4 md:px-8">
            Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
