import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

import vector2510 from '../assets/icons/Vector 2510.svg';
import vector2511 from '../assets/icons/Vector 2511.svg';
import vector5 from '../assets/icons/Vector 5.svg';
import ellipse736 from '../assets/icons/Ellipse 736.svg';

const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline words stagger
      gsap.from('.headline-word', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.2
      });

      // Decorative shapes pop in
      gsap.from('.decor-shape', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: 0.5
      });

      // Portrait circles stagger
      gsap.from('.portrait-circle', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.8
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full min-h-[90vh] flex flex-col items-center pt-[150px] pb-32 overflow-hidden">

      {/* Decorative left squiggles */}
      <div className="decor-shape absolute left-0 top-[35%] w-24 h-56 z-0 will-change-transform [transform:translateZ(0)]">
        <img src={vector2510} alt="red squiggle" className="absolute left-[-20px] top-0 h-full object-contain" />
        <img src={vector2511} alt="black squiggle" className="absolute left-[10px] top-[10px] h-full object-contain" />
      </div>

      {/* Right purple shape from figma */}
      <img src={ellipse736} alt="purple shape" className="decor-shape absolute right-[5%] top-[30%] w-20 md:w-28 z-0 will-change-transform [transform:translateZ(0)]" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 md:mt-12">

        {/* Headline */}
        <h3 className="font-gerbil text-center leading-[1.1] text-[#000000] text-[clamp(36px,8vw,80px)] max-w-[1200px] tracking-tight">

          <div className="flex flex-wrap justify-center gap-x-3 md:gap-x-6 relative">
            <span className="headline-word">The</span>
            <span className="headline-word relative inline-block">
              <span className="relative z-10">thinkers</span>
              {/* Golden underline SVG from figma */}
              <img src={vector5} alt="golden underline" className="absolute -bottom-4 left-[-5%] w-[110%] h-auto" />
            </span>
            <span className="headline-word">and</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-3 md:gap-x-6 mt-2 md:mt-6">
            <span className="headline-word">doers</span>
            <span className="headline-word">were</span>
            <span className="headline-word bg-[#FFC2EA] rounded-full px-5 py-0 inline-block leading-tight md:leading-snug">
              changing
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-3 md:gap-x-6 mt-2 md:mt-6">
            <span className="headline-word">the</span>
            <span className="headline-word bg-[#D7EEDD] rounded-full px-5 py-0 inline-block leading-tight md:leading-snug">
              status
            </span>
            <span className="headline-word">Quo</span>
            <span className="headline-word">with</span>
          </div>
        </h3>

        {/* Body subtext below headline */}
        <p className="mt-10 md:mt-14 text-sm md:text-base font-satoshi font-normal text-[#4A4A4A] max-w-[700px] text-center leading-relaxed">
          We are a team of strategists, designers communicators, researchers. Together,<br className="hidden md:block" />
          we believe that progress only happens when you refuse to play things safe.
        </p>

      </div>

      {/* Scattered Portrait Images */}
      <div className="relative w-full max-w-[1300px] h-[400px] mt-16 z-20 hidden md:block mx-auto">
        
        {/* C1: Leftmost bottom (overlaps C2) */}
        <div className="portrait-circle absolute left-[0%] top-[55%] w-[140px] h-[140px] rounded-full overflow-hidden shadow-lg will-change-transform [transform:translateZ(0)] z-20">
          <img src="https://i.pravatar.cc/300?img=11" alt="Team member" className="w-full h-full object-cover" />
        </div>
        
        {/* C2: Leftmost top (behind C1) */}
        <div className="portrait-circle absolute left-[7%] top-[25%] w-[130px] h-[130px] rounded-full overflow-hidden shadow-md will-change-transform [transform:translateZ(0)] z-10">
          <img src="https://i.pravatar.cc/300?img=12" alt="Team member" className="w-full h-full object-cover" />
        </div>

        {/* C3: Center-left high up */}
        <div className="portrait-circle absolute left-[27%] top-[5%] w-[150px] h-[150px] rounded-full overflow-hidden shadow-lg will-change-transform [transform:translateZ(0)] z-10">
          <img src="https://i.pravatar.cc/300?img=13" alt="Team member" className="w-full h-full object-cover" />
        </div>

        {/* C4: Center bottom lowest */}
        <div className="portrait-circle absolute left-[41%] top-[65%] w-[170px] h-[170px] rounded-full overflow-hidden shadow-xl will-change-transform [transform:translateZ(0)] z-10">
          <img src="https://i.pravatar.cc/300?img=14" alt="Team member" className="w-full h-full object-cover" />
        </div>

        {/* C5: Center-right middle (behind C6) */}
        <div className="portrait-circle absolute left-[59%] top-[35%] w-[140px] h-[140px] rounded-full overflow-hidden shadow-md will-change-transform [transform:translateZ(0)] z-10">
          <img src="https://i.pravatar.cc/300?img=15" alt="Team member" className="w-full h-full object-cover" />
        </div>
        
        {/* C6: Center-right bottom (overlaps C5) */}
        <div className="portrait-circle absolute left-[66%] top-[55%] w-[130px] h-[130px] rounded-full overflow-hidden shadow-lg will-change-transform [transform:translateZ(0)] z-20">
          <img src="https://i.pravatar.cc/300?img=16" alt="Team member" className="w-full h-full object-cover" />
        </div>

        {/* C7: Far right high up */}
        <div className="portrait-circle absolute left-[78%] top-[12%] w-[160px] h-[160px] rounded-full overflow-hidden shadow-lg will-change-transform [transform:translateZ(0)] z-10">
          <img src="https://i.pravatar.cc/300?img=17" alt="Team member" className="w-full h-full object-cover" />
        </div>

        {/* C8: Far right bottom */}
        <div className="portrait-circle absolute right-[0%] top-[60%] w-[140px] h-[140px] rounded-full overflow-hidden shadow-lg will-change-transform [transform:translateZ(0)] z-10">
          <img src="https://i.pravatar.cc/300?img=18" alt="Team member" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Mobile portraits (simplified) */}
      <div className="relative w-full h-[200px] mt-12 z-20 md:hidden overflow-hidden flex flex-wrap justify-center items-center gap-4 px-4">
        <div className="portrait-circle w-[80px] h-[80px] rounded-full overflow-hidden shadow-md will-change-transform [transform:translateZ(0)]">
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300" alt="Team" className="w-full h-full object-cover" />
        </div>
        <div className="portrait-circle w-[100px] h-[100px] rounded-full overflow-hidden shadow-md will-change-transform [transform:translateZ(0)]">
          <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=300&h=300" alt="Team" className="w-full h-full object-cover" />
        </div>
        <div className="portrait-circle w-[90px] h-[90px] rounded-full overflow-hidden shadow-md will-change-transform [transform:translateZ(0)]">
          <img src="https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=300&h=300" alt="Team" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
