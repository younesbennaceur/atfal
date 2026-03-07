import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Navbar = () => {
  // 1. Liens de navigation
  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Notre Mission", path: "/notre-mission" },
    { name: "L'impact", path: "/notre-impact" },
    { name: "Outils & Ateliers", path: "/outils-ateliers" },
    { name: "Podcast", path: "/podcast" },
    { name: "Actualités", path: "/actualites" }
  ];

  // 2. Options de langue avec de VRAIES images (API FlagCDN)
  const languages = [
    { 
      code: "FR", 
      flagUrl: "https://flagcdn.com/fr.svg", 
      label: "Français" 
    },
    { 
      code: "AR", 
      flagUrl: "https://flagcdn.com/dz.svg", 
      label: "العربية" 
    }
  ];

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  
  // État pour gérer la langue et l'ouverture du dropdown
  const [activeLang, setActiveLang] = useState(languages[0]);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-white shadow-sm py-4 border-b border-white/50'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 w-full relative">
        
        {/* --- LOGO ANIMÉ --- */}
        <Link to="/">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='h-12 cursor-pointer' 
            src="/logo.png" 
            alt="Logo ATFAL" 
          />
        </Link>

        {/* --- LIENS DE NAVIGATION --- */}
        <div className="hidden lg:flex items-center gap-2 text-slate-600 font-medium text-sm">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.path;

            return (
              <Link 
                key={index} 
                to={link.path}
                className="relative px-4 py-2 cursor-pointer flex flex-col items-center"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="nav-bubble"
                    className="absolute inset-0 bg-[#e2f1ff] rounded-full -z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                
                <motion.span 
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive || hoveredIndex === index ? 'text-[#00a8ff] font-bold' : 'text-slate-600'
                  }`}
                  whileHover={{ y: -2 }}
                >
                  {link.name}
                </motion.span>

                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute bottom-1 w-1.5 h-1.5 bg-[#00a8ff] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* --- ACTIONS À DROITE --- */}
        <div className="flex items-center gap-4">
          
          {/* ====================================
              DROPDOWN DES LANGUES (Vrais drapeaux)
              ==================================== */}
          <div className="relative">
            {/* Bouton pour ouvrir/fermer le menu */}
            <motion.button 
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-sm text-sm font-bold transition-all border ${
                isLangMenuOpen ? 'bg-blue-50 border-blue-200 text-[#00a8ff]' : 'bg-slate-50 border-slate-100 text-slate-700 hover:shadow-md'
              }`}
            >
              {/* Vrai drapeau (Image) */}
              <img 
                src={activeLang.flagUrl} 
                alt={`Drapeau ${activeLang.label}`} 
                className="w-5 h-5 object-cover rounded-full border border-slate-200"
              />
              {activeLang.code}
              <motion.div animate={{ rotate: isLangMenuOpen ? 180 : 0 }}>
                <ChevronDown size={16} />
              </motion.div>
            </motion.button>

            {/* Menu déroulant */}
            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-12 right-0 bg-white border border-slate-100 shadow-xl rounded-2xl p-2 min-w-[140px] flex flex-col gap-1 z-50"
                  onMouseLeave={() => setIsLangMenuOpen(false)} // Ferme si la souris quitte la zone
                >
                  {languages.map((lang, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveLang(lang);
                        setIsLangMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-colors text-sm font-semibold ${
                        activeLang.code === lang.code 
                          ? 'bg-[#e2f1ff] text-[#00a8ff]' 
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {/* Vrai drapeau (Image) dans la liste */}
                      <img 
                        src={lang.flagUrl} 
                        alt={`Drapeau ${lang.label}`} 
                        className="w-5 h-5 object-cover rounded-full border border-slate-200"
                      />
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* ====================================
              BOUTON FAIRE UN DON 
              ==================================== */}
          <motion.a 
            href="https://www.helloasso.com/associations/atfal/formulaires/1"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block bg-[#f39c12] text-white px-6 py-2.5 rounded-full font-bold shadow-lg"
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
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;