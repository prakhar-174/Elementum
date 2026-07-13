import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
      // Set initial state of mobile menu
      gsap.set(menuRef.current, { x: '100%' });
      gsap.set(overlayRef.current, { opacity: 0, display: 'none' });
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Show backdrop
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        display: 'block',
        ease: 'power2.out'
      });
      // Slide in panel
      gsap.to(menuRef.current, {
        x: '0%',
        duration: 0.5,
        ease: 'power3.out',
        display: 'flex'
      });
    } else {
      // Hide backdrop
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set(overlayRef.current, { display: 'none' });
        }
      });
      // Slide out panel
      gsap.to(menuRef.current, {
        x: '100%',
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => {
          gsap.set(menuRef.current, { display: 'none' });
        }
      });
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav ref={navRef} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-8 absolute top-0 left-0 right-0 z-50 bg-transparent">
        <div className="w-1/4 text-3xl font-gerbil font-normal cursor-pointer text-left relative z-[60]">Elementum</div>

        {/* Desktop Links */}
        <div className="hidden md:flex w-2/4 justify-center space-x-12 relative z-[60]">
          <a href="#home" className="text-lg font-satoshi font-normal hover:text-elementum-red transition-colors relative group">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#studio" className="text-lg font-satoshi font-normal hover:text-elementum-red transition-colors relative group">
            Studio
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#services" className="text-lg font-satoshi font-normal hover:text-elementum-red transition-colors relative group">
            Services
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="text-lg font-satoshi font-normal hover:text-elementum-red transition-colors relative group">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#faqs" className="text-lg font-satoshi font-normal hover:text-elementum-red transition-colors relative group">
            FAQ's
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-elementum-red transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* Hamburger Button (Mobile Only) */}
        <div className="w-1/4 flex justify-end relative z-[70] md:hidden">
          <button
            onClick={toggleMenu}
            className="flex flex-col gap-1.5 p-2 focus:outline-none group"
          >
            <span className={`block w-7 h-0.5 rounded-full transition-all duration-300 ${isOpen ? 'bg-black opacity-0' : 'bg-black group-hover:bg-elementum-red'}`}></span>
            <span className={`block w-7 h-0.5 rounded-full transition-all duration-300 ${isOpen ? 'bg-black opacity-0' : 'bg-black group-hover:bg-elementum-red'}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <div
        ref={overlayRef}
        onClick={toggleMenu}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80] hidden md:hidden"
      ></div>

      {/* Mobile Side Panel */}
      <div
        ref={menuRef}
        className="fixed inset-y-0 right-0 w-full sm:w-[400px] bg-[#0F0F0F] shadow-2xl flex flex-col z-[90] hidden md:hidden h-[100dvh] overflow-y-auto"
      >
        <div className="p-8 md:p-12 flex flex-col min-h-full">
          {/* Top: Close button */}
          <div className="flex justify-end w-full mb-12">
            <button onClick={toggleMenu} className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gray-800 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col flex-1 w-full mt-4">
            {[
              { num: '01', label: 'Home', href: '#home' },
              { num: '02', label: 'Studio', href: '#studio' },
              { num: '03', label: 'Services', href: '#services' },
              { num: '04', label: 'Contact', href: '#contact' },
              { num: '05', label: 'FAQ\'s', href: '#faqs' },
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={toggleMenu}
                className="flex items-center gap-8 py-6 border-b border-gray-800/60 hover:bg-white/5 transition-colors group"
              >
                <span className="text-elementum-red font-satoshi text-sm md:text-base font-medium">{link.num}</span>
                <span className="text-[28px] md:text-3xl font-satoshi font-medium text-white group-hover:text-gray-300">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Bottom Contact */}
          <div className="flex flex-col mt-16 pb-8">
            <div className="flex gap-4">
              {['in', 'tw', 'em'].map((icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gray-800 hover:border-gray-500 transition-all text-gray-400 hover:text-white">
                  {icon === 'in' && <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" /></svg>}
                  {icon === 'tw' && <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>}
                  {icon === 'em' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><polyline points="22,6 12,13 2,6"></polyline></svg>}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
