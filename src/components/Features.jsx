import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const containerRef = useRef(null);
  const feature1Ref = useRef(null);
  const feature2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Feature 1 animation
      gsap.from(feature1Ref.current.children, {
        scrollTrigger: {
          trigger: feature1Ref.current,
          start: 'top 80%',
          fastScrollEnd: true,
          preventOverlaps: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Feature 2 animation
      gsap.from(feature2Ref.current.children, {
        scrollTrigger: {
          trigger: feature2Ref.current,
          start: 'top 80%',
          fastScrollEnd: true,
          preventOverlaps: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full py-24 px-8 md:px-24 flex flex-col items-center gap-32">

      {/* Feature 1 */}
      <div ref={feature1Ref} className="w-full max-w-[1400px] flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
        <div className="flex-1 flex flex-col items-start text-left">
          <div className="bg-elementum-green px-6 py-2 rounded-full mb-8 text-lg font-satoshi font-medium border border-elementum-green">
            About Us
          </div>
          <h2 className="text-[40px] md:text-[56px] leading-[1.1] font-gerbil text-black mb-6">
            Tomorrow should<br />be better than today
          </h2>
          <p className="text-xl md:text-2xl font-satoshi text-gray-700 leading-relaxed mb-8 max-w-[600px]">
            We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
          </p>
          <button className="text-xl font-satoshi font-medium hover:text-elementum-red transition-colors relative group">
            Read more
            <span className="absolute left-0 -bottom-2 w-full h-px bg-black group-hover:bg-elementum-red transition-colors"></span>
          </button>
        </div>

        <div className="flex-1 relative w-full aspect-square md:aspect-video lg:aspect-square max-w-[600px] rounded-[500px] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=800" alt="Team collaborating" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Feature 2 */}
      <div ref={feature2Ref} className="w-full max-w-[1400px] flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-32">
        <div className="flex-1 flex flex-col items-start text-left">
          <div className="bg-elementum-green px-6 py-2 rounded-full mb-8 text-lg font-satoshi font-medium border border-elementum-green">
            Our Mission
          </div>
          <h2 className="text-[40px] md:text-[56px] leading-[1.1] font-gerbil text-black mb-6">
            See how we can help you progress
          </h2>
          <p className="text-xl md:text-2xl font-satoshi text-gray-700 leading-relaxed mb-8 max-w-[600px]">
            We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.
          </p>
          <button className="text-xl font-satoshi font-medium hover:text-elementum-red transition-colors relative group">
            Read more
            <span className="absolute left-0 -bottom-2 w-full h-px bg-black group-hover:bg-elementum-red transition-colors"></span>
          </button>
        </div>

        <div className="flex-1 relative w-full aspect-square md:aspect-video lg:aspect-square max-w-[600px] rounded-[500px] overflow-hidden">
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800&h=800" alt="Business strategy" className="w-full h-full object-cover" />
        </div>
      </div>

    </section>
  );
};

export default Features;
