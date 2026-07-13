import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.services-header', {
        scrollTrigger: {
          trigger: '.services-header',
          start: 'top 80%',
          fastScrollEnd: true,
          preventOverlaps: true,
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      // List items stagger
      itemsRef.current.forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            fastScrollEnd: true,
            preventOverlaps: true,
          },
          y: 40,
          opacity: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out'
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

  const services = [
    {
      title: "Colaborative & partnership",
      subtitle: "Office of multiple\ninterest content"
    },
    {
      title: "We talk about our weight",
      subtitle: "The hanger US Air force\ndigital experimental"
    },
    {
      title: "Piloting digital confidence",
      subtitle: "Delta faucet content,\nsocial, digital"
    }
  ];

  return (
    <section ref={containerRef} className="w-full py-24 px-8 md:px-24 flex justify-center bg-[#FAFAFA]">
      <div className="w-full max-w-[1600px] flex flex-col">

        {/* Header */}
        <div className="services-header flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <h2 className="text-[60px] md:text-[100px] leading-[1.1] font-gerbil text-black">
            What we can<br />offer you!
          </h2>
          <div className="bg-elementum-green px-8 py-4 rounded-full text-xl font-satoshi font-medium self-start md:self-end mb-4">
            Services
          </div>
        </div>

        {/* Services List */}
        <div className="flex flex-col border-t border-elementum-gray">
          {services.map((service, idx) => (
            <div
              key={idx}
              ref={addToRefs}
              className="flex flex-col md:flex-row justify-between items-start md:items-center py-12 md:py-16 border-b border-elementum-gray group hover:bg-white transition-colors cursor-pointer"
            >
              <div className="flex-1 max-w-[400px] mb-6 md:mb-0 pr-8">
                <p className="text-2xl md:text-[30px] leading-snug font-satoshi text-black whitespace-pre-line">
                  {service.subtitle}
                </p>
              </div>
              <div className="flex-[3] flex justify-between items-center w-full relative">
                <h3 className="text-[26px] leading-[1.1] md:text-[56px] font-gerbil text-black tracking-tight pr-6 break-words">
                  {service.title}
                </h3>
                
                {/* Right Arrow (thin line arrow instead of circle) */}
                <div className="w-8 md:w-16 h-px bg-black relative shrink-0 group-hover:w-12 md:group-hover:w-24 group-hover:bg-elementum-red transition-all duration-300">
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 border-r border-t border-black group-hover:border-elementum-red rotate-45"></span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
