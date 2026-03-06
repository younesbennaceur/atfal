import React from 'react';
import { motion } from 'framer-motion';
import { Smile, MapPin, GraduationCap, Users } from 'lucide-react';

const Impact = () => {
  // Variants pour l'apparition en cascade au scroll
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.5, duration: 0.8 } }
  };

  return (
    <section className="relative w-full py-24 px-8 md:px-16 bg-[#fcfdff] overflow-hidden">
      
      {/* Éléments de fond (Kids & Fun) */}
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-32 h-32 bg-[#fff4e6] rounded-full filter blur-3xl opacity-60 -z-10"
      />
      <motion.div 
        animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-48 h-48 bg-[#eef2ff] rounded-full filter blur-3xl opacity-60 -z-10"
      />

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* --- EN-TÊTE DE LA SECTION --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          className="text-center mb-16 flex flex-col items-center gap-4"
        >
          <div className="bg-[#fff4e6] text-[#f39c12] px-4 py-1.5 rounded-full text-sm font-bold tracking-wide shadow-sm">
            Notre Impact
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0b132b]">
            Un impact concret sur le <span className="text-[#f39c12]">terrain</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mt-2">
            Depuis janvier 2025, l'association ATFAL a déjà touché des centaines de vies grâce à la ludo-pédagogie. Et ce n'est que le début.
          </p>
        </motion.div>

        {/* --- GRILLE BENTO (Les fameuses cartes colorées) --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full auto-rows-[1fr]"
        >
          
          {/* COLONNE GAUCHE (2 petites cartes empilées) */}
          <div className="md:col-span-1 flex flex-col gap-6 h-full">
            {/* Carte Bleue : Animateurs ATFAL */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="bg-[#12ccfc] rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(18,204,252,0.25)] flex flex-col flex-grow justify-between relative overflow-hidden group"
            >
              <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-6">
                <GraduationCap size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-5xl font-black mb-1">15</h3>
                <p className="text-white/90 font-medium text-sm leading-snug">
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
              className="bg-[#41e1a2] rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(65,225,162,0.25)] flex flex-col flex-grow justify-between relative overflow-hidden group"
            >
              <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-6">
                <Users size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-5xl font-black mb-1">15</h3>
                <p className="text-white/90 font-medium text-sm leading-snug">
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
            className="md:col-span-2 bg-[#ffaa00] rounded-[2.5rem] p-8 text-white shadow-[0_20px_40px_rgba(255,170,0,0.3)] flex flex-col justify-end relative overflow-hidden min-h-[300px] group"
          >
            {/* Grande icône en fond */}
            <Smile size={250} className="absolute -top-10 -right-10 text-white/10 rotate-12 group-hover:rotate-6 transition-transform duration-500" />
            
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center absolute top-8 left-8 backdrop-blur-sm">
              <Smile size={24} className="text-white" />
            </div>

            <div className="relative z-10 mt-auto">
              <h3 className="text-7xl font-black mb-2 flex items-baseline gap-3">
                800
              </h3>
              <p className="text-white/95 font-bold text-xl mb-1">
                Enfants sensibilisés à la neuroatypie
              </p>
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm mt-2">
                🚀 ~100 enfants par mois en moyenne
              </div>
            </div>
          </motion.div>

          {/* COLONNE DROITE (La carte Violette pour les territoires) */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            className="md:col-span-1 bg-[#a55eea] rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(165,94,234,0.3)] flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-6">
              <MapPin size={20} className="text-white" />
            </div>
            
            <div className="mt-auto">
              <h3 className="text-5xl font-black mb-3">6</h3>
              <p className="text-white font-bold text-lg leading-tight mb-2">
                Territoires investis
              </p>
              <ul className="text-white/80 text-xs font-medium space-y-1.5 mt-3 border-t border-white/20 pt-3">
                <li className="flex items-start gap-1.5"><span className="text-[#facc15] mt-0.5">•</span> Paris (19e, 20e)</li>
                <li className="flex items-start gap-1.5"><span className="text-[#facc15] mt-0.5">•</span> Seine-Saint-Denis (St-Denis, Aulnay, Drancy)</li>
                <li className="flex items-start gap-1.5"><span className="text-[#facc15] mt-0.5">•</span> Marseille</li>
              </ul>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Impact;