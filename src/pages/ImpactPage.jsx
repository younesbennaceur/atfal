import React from 'react';
import { motion } from 'framer-motion';
import { Smile, MapPin, GraduationCap, Users } from 'lucide-react';

const ImpactPage = () => {
  // Variants pour l'apparition en cascade au chargement de la page
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  return (
    // min-h-screen et pt-32 (padding-top) pour compenser la navbar fixe
    <div className="relative min-h-screen w-full pt-32 pb-24 px-8 md:px-16 bg-[#fcfdff] overflow-hidden">
      
      {/* Éléments de fond (Kids & Fun) */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[10%] w-64 h-64 bg-[#fff4e6] rounded-full filter blur-[100px] opacity-60 -z-10"
      />
      <motion.div 
        animate={{ x: [0, 30, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-96 h-96 bg-[#eef2ff] rounded-full filter blur-[120px] opacity-60 -z-10"
      />

      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
        
        {/* --- EN-TÊTE DE LA PAGE --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 flex flex-col items-center gap-4"
        >
          <div className="bg-[#fff4e6] text-[#f39c12] px-5 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-sm">
            Notre Impact
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-[#0b132b] leading-tight">
            Un impact concret sur le <span className="text-[#f39c12]">terrain</span>
          </h1>
          <p className="text-slate-500 text-xl max-w-2xl mt-4 font-medium">
            Depuis janvier 2025, l'association ATFAL a déjà touché des centaines de vies grâce à la ludo-pédagogie. Et ce n'est que le début.
          </p>
        </motion.div>

        {/* --- GRILLE BENTO (Les fameuses cartes colorées) --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full auto-rows-[1fr]"
        >
          
          {/* COLONNE GAUCHE (2 petites cartes empilées) */}
          <div className="md:col-span-1 flex flex-col gap-6 h-full">
            {/* Carte Bleue : Animateurs ATFAL */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-[#12ccfc] rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(18,204,252,0.25)] flex flex-col flex-grow justify-between relative overflow-hidden group cursor-default"
            >
              <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-6xl font-black mb-2">15</h3>
                <p className="text-white/95 font-bold text-sm leading-snug">
                  Animateurs ATFAL formés à l'autisme et à la ludo-pédagogie
                </p>
              </div>
              {/* Effet brillant au survol */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </motion.div>

            {/* Carte Verte : Animateurs Paris */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-[#41e1a2] rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(65,225,162,0.25)] flex flex-col flex-grow justify-between relative overflow-hidden group cursor-default"
            >
              <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <Users size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-6xl font-black mb-2">15</h3>
                <p className="text-white/95 font-bold text-sm leading-snug">
                  Animateurs de la ville de Paris formés à la méthode
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </motion.div>
          </div>

          {/* COLONNE CENTRALE (La grande carte Orange - Les Enfants) */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="md:col-span-2 bg-[#ffaa00] rounded-[2.5rem] p-10 text-white shadow-[0_20px_40px_rgba(255,170,0,0.3)] flex flex-col justify-end relative overflow-hidden min-h-[400px] group cursor-default"
          >
            {/* Grande icône en fond */}
            <Smile size={300} className="absolute -bottom-10 -right-10 text-white/10 rotate-12 group-hover:rotate-6 transition-transform duration-500" />
            
            <div className="bg-white/20 w-16 h-16 rounded-3xl flex items-center justify-center absolute top-10 left-10 backdrop-blur-sm">
              <Smile size={32} className="text-white" />
            </div>

            <div className="relative z-10 mt-auto">
              <h3 className="text-8xl font-black mb-4 flex items-baseline gap-3">
                800
              </h3>
              <p className="text-white/95 font-black text-2xl mb-3">
                Enfants sensibilisés à la neuroatypie
              </p>
              <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm">
                🚀 Environ 100 enfants par mois !
              </div>
            </div>
          </motion.div>

          {/* COLONNE DROITE (La carte Violette pour les territoires) */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            className="md:col-span-1 bg-[#a55eea] rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(165,94,234,0.3)] flex flex-col justify-between relative overflow-hidden group cursor-default"
          >
            <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
              <MapPin size={24} className="text-white" />
            </div>
            
            <div className="mt-auto">
              <h3 className="text-6xl font-black mb-4">6</h3>
              <p className="text-white font-black text-xl leading-tight mb-4">
                Territoires investis
              </p>
              <ul className="text-white/90 text-sm font-semibold space-y-2 mt-4 border-t border-white/20 pt-4">
                <li className="flex items-start gap-2"><span className="text-[#facc15] mt-0.5">★</span> Paris (19e, 20e)</li>
                <li className="flex items-start gap-2"><span className="text-[#facc15] mt-0.5">★</span> 93 (St-Denis, Aulnay, Drancy)</li>
                <li className="flex items-start gap-2"><span className="text-[#facc15] mt-0.5">★</span> Marseille</li>
              </ul>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default ImpactPage;