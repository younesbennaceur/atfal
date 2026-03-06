import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, BookOpen, Download } from 'lucide-react';

const Pedagogy = () => {
  // Variants pour l'apparition au scroll (stagger effect)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20, scale: 0.9 },
    visible: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", bounce: 0.5 } }
  };

  const listItems = [
    "Ateliers ludiques et interactifs",
    "Mises en situation réelles",
    "Débriefing pédagogique bienveillant",
    "Outils concrets pour le quotidien"
  ];

  return (
    <section className="relative w-full py-24 px-8 md:px-16  overflow-hidden">
      
      {/* Petits éléments de déco en arrière-plan */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 left-[-5%] w-64 h-64 border-[40px] border-[#eff6fa] rounded-full opacity-50 -z-10"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* =========================================
            COLONNE GAUCHE : TEXTE & MÉTHODE
            ========================================= */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }} // L'animation se déclenche quand 30% est visible
          className="flex flex-col gap-6"
        >
          {/* Sur-titre */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <div className="w-8 h-1 bg-[#a55eea] rounded-full"></div>
            <span className="text-[#a55eea] font-black tracking-widest text-sm uppercase">
              Notre pédagogie
            </span>
          </motion.div>

          {/* Titre */}
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-[#0b132b] leading-tight">
            Comprendre l'autisme <br />
            en <span className="text-[#a55eea]">expérimentant la différence</span>
          </motion.h2>

          {/* Paragraphe */}
          <motion.p variants={itemVariants} className="text-slate-600 text-lg leading-relaxed max-w-lg">
            L'inclusion ne s'apprend pas dans les livres, elle se vit. Notre approche repose sur le jeu, la mise en situation concrète et des temps de débrief guidés pour déconstruire les préjugés.
          </motion.p>

          {/* Liste à puces animée */}
          <motion.ul variants={containerVariants} className="flex flex-col gap-4 mt-2">
            {listItems.map((item, index) => (
              <motion.li 
                key={index} 
                variants={itemVariants}
                whileHover={{ x: 10 }} // Petit effet au survol
                className="flex items-center gap-3 text-slate-700 font-medium cursor-default"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.5 + (index * 0.1), type: "spring", bounce: 0.6 }}
                >
                  <CheckCircle2 className="text-[#2ecc71] w-6 h-6" />
                </motion.div>
                {item}
              </motion.li>
            ))}
          </motion.ul>

          {/* Bouton */}
          <motion.div variants={itemVariants} className="mt-6">
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#a55eea] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-[0_8px_20px_rgba(165,94,234,0.3)] transition-shadow hover:shadow-[0_12px_25px_rgba(165,94,234,0.4)]"
            >
              En savoir plus sur la méthode <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* =========================================
            COLONNE DROITE : CARTE DE TÉLÉCHARGEMENT
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="relative w-full max-w-md mx-auto lg:ml-auto mt-10 lg:mt-0"
        >
          {/* Widget Flottant Orange (Téléchargement) */}
          <motion.div 
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 md:-top-8 md:-right-8 z-20"
          >
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="bg-[#f39c12] w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer"
            >
              <Download size={24} strokeWidth={2.5} />
            </motion.div>
          </motion.div>

          {/* La Carte Blanche */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-100 relative z-10 flex flex-col items-center text-center">
            
            {/* Icône Livre */}
            <motion.div 
              whileHover={{ rotate: [-10, 10, -10, 0] }}
              className="w-16 h-16 bg-[#eff6fa] rounded-2xl flex items-center justify-center text-[#00a8ff] mb-6 shadow-inner"
            >
              <BookOpen size={28} strokeWidth={2} />
            </motion.div>

            {/* Texte de la carte */}
            <h3 className="text-2xl font-bold text-[#0b132b] mb-4">
              Vos premiers pas vers l'inclusion
            </h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Téléchargez notre guide pédagogique gratuit et recevez nos meilleures ressources chaque semaine.
            </p>

            {/* Formulaire */}
            <form className="w-full flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col text-left w-full gap-1.5">
                <label className="text-xs font-bold text-slate-400 ml-2">Votre adresse email</label>
                <input 
                  type="email" 
                  placeholder="exemple@ecole.fr" 
                  className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00a8ff]/50 focus:border-[#00a8ff] transition-all"
                  required
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#00a8ff] text-white font-bold py-4 rounded-xl shadow-[0_8px_20px_rgba(0,168,255,0.25)] mt-2 hover:bg-[#0097e6] transition-colors"
              >
                Télécharger gratuitement
              </motion.button>
            </form>

            <p className="text-[10px] text-slate-400 mt-5">
              Nous respectons vos données. Désinscription à tout moment.
            </p>
          </div>
          
          {/* Ombre douce en dessous de la carte pour accentuer l'effet 3D */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-10 bg-slate-200/50 rounded-full blur-xl -z-10"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default Pedagogy;