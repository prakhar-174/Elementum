import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-content', {
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          fastScrollEnd: true,
          preventOverlaps: true,
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-elementum-green pt-32 pb-8 px-8 md:px-24 flex flex-col items-center">
      
      {/* Subscribe Section */}
      <div className="footer-content w-full max-w-[1400px] flex flex-col items-center mb-32">
        <h2 className="text-[clamp(48px,12vw,100px)] leading-[1] md:leading-[1.1] font-gerbil text-black text-center mb-6 break-words px-4">
          Subscribe to<br />our newsletter
        </h2>
        <p className="text-xl md:text-2xl font-satoshi text-black text-center mb-10 max-w-[600px]">
          To make your stay special and even more memorable
        </p>
        <button className="bg-black text-white px-10 py-5 rounded-full text-xl font-satoshi font-bold hover:scale-105 hover:bg-gray-800 transition-all duration-300 shadow-md">
          Subscribe Now
        </button>
      </div>

      <div className="footer-content w-full max-w-[1600px] border-t border-black mb-16"></div>

      {/* Links Section */}
      <div className="footer-content w-full max-w-[1600px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24 text-left">
        
        {/* Company */}
        <div className="flex flex-col">
          <h4 className="text-[22px] font-gerbil text-black mb-8">Company</h4>
          <div className="flex flex-col space-y-6">
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Studio
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Service
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Blog
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>

        {/* Terms & Policies */}
        <div className="flex flex-col">
          <h4 className="text-[22px] font-gerbil text-black mb-8">Terms & Policies</h4>
          <div className="flex flex-col space-y-6">
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Privacy Policy
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Terms & Conditions
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Explore
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Accessibility
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>

        {/* Follow Us */}
        <div className="flex flex-col">
          <h4 className="text-[22px] font-gerbil text-black mb-8">Follow Us</h4>
          <div className="flex flex-col space-y-6">
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Instagram
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              LinkedIn
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Youtube
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-xl font-satoshi text-black hover:text-elementum-red transition-colors w-fit relative group">
              Twitter
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>

        {/* Address */}
        <div className="flex flex-col">
          <h4 className="text-[22px] font-gerbil text-black mb-8 invisible">Address</h4>
          <div className="flex flex-col space-y-8 text-xl font-friends text-black">
            <p className="leading-relaxed">
              1498w Fulton ste, STE<br />
              2D Chicago, IL 63867.
            </p>
            <p>
              (123) 456789000
            </p>
            <p>
              info@elementum.com
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-content text-center w-full">
        <p className="text-lg font-satoshi text-black">
          ©2023 Elementum. All rights reserved
        </p>
      </div>

    </footer>
  );
};

export default Footer;
