import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navLinks = [
    "Notre Mission", "L'impact", "Nos Ateliers", "Boutique", "Podcast", "Actualités"
  ];

  // État pour l'effet magnétique du menu
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  // État pour détecter le scroll et changer le fond de la navbar
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    
    <div
      
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
        bg-white  shadow-sm py-4 border-b border-white/50`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 w-full">
        
        {/* --- LOGO ANIMÉ --- */}
       <div>
        <img  className='h-12' src="./logo.png" alt="" />
       </div>

        {/* --- LIENS DE NAVIGATION (Effet bulle fluide) --- */}
        <div className="hidden md:flex items-center gap-2 text-slate-600 font-medium text-sm">
          {navLinks.map((link, index) => (
            <div 
              key={index} 
              className="relative px-4 py-2 cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Bulle d'arrière-plan */}
              {hoveredIndex === index && (
                <div
                  layoutId="nav-bubble"
                  className="absolute inset-0 bg-[#e2f1ff] rounded-full -z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              <span 
                className={`relative z-10 transition-colors duration-200 ${
                  hoveredIndex === index ? 'text-[#00a8ff] font-bold' : 'text-slate-600'
                }`}
                whileHover={{ y: -2 }}
              >
                {link}
              </span>
            </div>
          ))}
        </div>

        {/* --- ACTIONS À DROITE --- */}
        <div className="flex items-center gap-4">
          {/* Bouton FR avec drapeau dansant */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold text-slate-700 hover:shadow-md transition-shadow"
          >
            <motion.span 
              animate={{ rotate: [0, 15, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
              className="text-lg"
            >
              🇫🇷
            </motion.span> 
            FR
          </motion.button>
          
          {/* Bouton Don qui palpite */}
          <motion.button 
            className="bg-[#f39c12] text-white px-6 py-2.5 rounded-full font-bold shadow-lg"
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                "0px 4px 15px rgba(243, 156, 18, 0.2)", 
                "0px 4px 20px rgba(243, 156, 18, 0.6)", 
                "0px 4px 15px rgba(243, 156, 18, 0.2)"
              ] 
            }}
            transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
          >
            Faire un don
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;