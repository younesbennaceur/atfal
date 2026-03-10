import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Heart, Rocket } from 'lucide-react';

const Hero = () => {
  // Variants pour les animations d'apparition
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const popUpVariant = {
    hidden: { opacity: 0, y: 40, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.5, duration: 0.8 } }
  };

  return (

    <div className="relative w-full min-h-[80vh] overflow-hidden flex items-center px-8 md:px-16 py-24 bg-[#eff6fa] z-0">
      
      {/* =========================================
          BACKGROUND SVG ANIMÉ (Reproduction de l'image)
          ========================================= */}
          
      {/* 1. La tache rose (Haut Gauche) */}
      <motion.div 
        animate={{ scale: [1, 1.03, 1], rotate: [0, 2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-[350px] h-[350px] md:w-[500px] md:h-[500px] -z-10 -translate-x-1/4 -translate-y-1/4"
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path fill="#f7e1ee" d="M39.7,-47.9C52.6,-36.8,65.2,-25.1,70.5,-10.1C75.8,4.9,73.8,23.1,64.1,37.3C54.4,51.5,37,61.6,20.2,65.5C3.3,69.4,-13.1,67,-27.6,60.1C-42.1,53.2,-54.8,41.9,-62.7,27.5C-70.6,13.1,-73.8,-4.4,-68.8,-20.1C-63.8,-35.8,-50.7,-49.6,-36.3,-60.1C-21.9,-70.6,-6.1,-77.8,6.8,-80.4C19.7,-83,32.6,-81,39.7,-47.9Z" transform="translate(100 100) scale(1.2)" />
        </svg>
      </motion.div>

      {/* 2. La tache violette (Bas Droite) */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-0 w-[400px] h-[300px] md:w-[600px] md:h-[400px] -z-10 translate-x-1/4 translate-y-1/4"
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path fill="#e6dcf9" d="M51.5,-63.1C65.3,-53.4,74,-36.7,78.2,-19.1C82.4,-1.5,82.1,17.1,73.4,32.3C64.7,47.5,47.7,59.3,29.8,66.1C11.9,72.9,-6.9,74.7,-24.1,69.7C-41.3,64.7,-57,52.8,-67.2,37.2C-77.4,21.6,-82.1,2.4,-77.9,-14.9C-73.7,-32.2,-60.6,-47.5,-45.5,-56.9C-30.4,-66.3,-15.2,-69.8,1.6,-71.8C18.4,-73.8,36.8,-74.3,51.5,-63.1Z" transform="translate(100 100) scale(1.4) rotate(-20)" />
        </svg>
      </motion.div>

      {/* 3. L'étoile jaune (Centre Haut) */}
      <motion.div 
        animate={{ rotate: [-10, 10, -10], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[25%] left-[42%] -z-10"
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="#fde047" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </motion.div>

      {/* 4. Le nuage blanc (Haut Droite) */}
      <motion.div 
        animate={{ x: [-15, 15, -15], y: [-5, 5, -5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] right-[20%] -z-10 opacity-90"
      >
        <svg width="70" height="50" viewBox="0 0 24 24" fill="#ffffff" stroke="#ffffff" strokeWidth="1.5">
          <path d="M17.5 19C19.9853 19 22 16.9853 22 14.5C22 12.1813 20.2528 10.2721 18.0066 10.0249C17.6534 6.64344 14.8157 4 11.3333 4C7.81846 4 4.96024 6.67195 4.65476 10.1005C2.58983 10.597 1 12.4491 1 14.6667C1 17.0599 2.9401 19 5.33333 19H17.5Z"/>
        </svg>
      </motion.div>

      {/* 5. Bonus : Petit avion en papier d'enfant qui plane doucement en fond */}
      <motion.div 
        animate={{ 
          x: [0, 100, 200, 300, 400], 
          y: [0, -30, 20, -10, -50],
          rotate: [15, 0, 20, 5, 25],
          opacity: [0, 0.4, 0.4, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] left-[10%] -z-10 text-[#00a8ff]/30"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      </motion.div>


      {/* =========================================
          CONTENU DU HERO (Texte, Boutons, Image)
          ========================================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 items-center w-full mt-10">
        
        {/* --- COLONNE GAUCHE --- */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6">
          
          <motion.div variants={popUpVariant} className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-sm w-max border border-white">
            <span className="text-[#00a8ff] font-extrabold text-sm tracking-wide">✨ Ludo-pédagogie & Inclusion</span>
          </motion.div>

          <motion.h1 variants={popUpVariant} className="text-[2.75rem] md:text-5xl lg:text-6xl font-black text-[#1a202c] leading-[1.2] tracking-tight">
            L’inclusion de la <br />
            {/* Ligne 1 */}
            <span className="relative text-[#00a8ff] inline-block z-10">
              neuro-atypie
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "105%", opacity: 1 }}
                transition={{ delay: 1, duration: 0.6, type: "spring" }}
                className="absolute bottom-1.5 -left-2 h-3.5 bg-[#f39c12] -z-10 rounded-full"
              />
            </span>
            <span className="text-[#00a8ff]"> et de </span>
            {/* Ligne 2 */}
            <span className="relative text-[#00a8ff] inline-block z-10">
              l’autisme :
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "105%", opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6, type: "spring" }}
                className="absolute bottom-1.5 -left-2 h-3.5 bg-[#f39c12] -z-10 rounded-full"
              />
            </span> <br />
             un défi collectif
          </motion.h1>

          <motion.div variants={popUpVariant} className="bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white max-w-lg shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <p className="text-slate-600 text-[1.1rem] leading-relaxed font-medium">
              Développer des comportements inclusifs, ça ne se décrète pas. <strong className="text-[#a55eea] font-extrabold">Ça s'apprend, se vit</strong>, et se construit en jouant — dès le plus jeune âge ! 🧸
            </p>
          </motion.div>

          <motion.div variants={popUpVariant} className="flex flex-wrap items-center gap-5 mt-2">
            <motion.button 
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#00a8ff] text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-[0_10px_20px_rgba(0,168,255,0.3)] transition-shadow"
            >
              Découvrir la méthode <ArrowRight size={20} strokeWidth={3} />
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/80 backdrop-blur-sm text-slate-700 px-8 py-4 rounded-full font-bold flex items-center gap-3 shadow-sm border border-white transition-all hover:bg-white"
            >
              <span className="bg-[#eff6fa] p-2 rounded-full text-[#00a8ff]"><Play size={16} fill="currentColor" /></span>
              Voir la vidéo
            </motion.button>
          </motion.div>
        </motion.div>

        {/* --- COLONNE DROITE --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4, delay: 0.4 }}
          className="relative w-full aspect-square md:h-[500px] mt-10 lg:mt-0"
        >
          <motion.div 
            animate={{ y: [-15, 10, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#e3f2fd] rounded-[40px] p-3 shadow-2xl rotate-2"
          >
            <div className="w-full h-full bg-white rounded-[30px] overflow-hidden border-4 border-white shadow-inner relative">
              <img src="./hero.png" alt="Enfants jouant" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-8 -right-4 md:-right-8 bg-white p-3 rounded-full shadow-lg border border-white z-20"
          >
            <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="bg-[#00a8ff] p-4 rounded-full text-white cursor-pointer">
              <Heart size={32} fill="currentColor" />
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0, x: -50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.8, type: "spring", bounce: 0.6 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="absolute -bottom-6 -left-4 md:-left-12 bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-xl flex items-center gap-4 border border-white z-20 cursor-pointer"
          >
            <div className="bg-[#f39c12] text-white text-4xl font-black px-5 py-4 rounded-2xl shadow-inner">
              240
            </div>
            <div className="flex flex-col pr-4">
              <span className="text-xs font-black text-slate-400 tracking-widest uppercase mb-1">Enfants</span>
              <span className="text-sm font-bold text-slate-800 leading-snug">Sensibilisés <br /> ce mois-ci ! <motion.div animate={{y: [-2, 2, -2]}} transition={{repeat: Infinity, duration: 1.5}} className="inline-block"><Rocket size={18} className="text-red-500" /></motion.div></span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;