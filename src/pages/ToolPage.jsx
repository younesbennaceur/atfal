import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toolsData } from '../data/toolData';

const ToolsPage = () => {
  // Animations qui se déclenchent dès l'ouverture de la page
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  return (
    // On utilise min-h-screen et pt-32 pour passer sous la navbar
    <div className="relative min-h-screen w-full pt-32 pb-24 px-8 md:px-16 bg-[#fcfdff] overflow-hidden">
      
      {/* =========================================
          DÉCORATIONS DE FOND ANIMÉES
          ========================================= */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[-5%] w-72 h-72 bg-[#e2f1ff] rounded-full mix-blend-multiply filter blur-3xl opacity-60 -z-10"
      />
      <motion.div 
        animate={{ x: [0, 20, 0], y: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-[-5%] w-80 h-80 bg-[#f3efff] rounded-full mix-blend-multiply filter blur-3xl opacity-60 -z-10"
      />


      <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
        
        {/* =========================================
            EN-TÊTE DE LA PAGE
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-center mb-20 flex flex-col items-center gap-4"
        >
          <div className="bg-[#e2f1ff] text-[#00a8ff] px-5 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-sm flex items-center gap-2">
            <Wrench size={18} /> Le Catalogue
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-[#0b132b] leading-tight mb-2">
            Nos Outils <span className="text-[#41e1a2]">& Ateliers</span>
          </h1>
          <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">
            Découvrez nos ressources concrètes conçues pour sensibiliser les enfants, former les professionnels et accompagner les équipes pédagogiques.
          </p>
        </motion.div>

        {/* =========================================
            GRILLE DES CARTES
            ========================================= */}
        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          animate="visible" 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full"
        >
          {toolsData.map((tool) => (
            <motion.div 
              key={tool.id} 
              variants={cardVariants} 
              whileHover={{ y: -10 }} 
              className="bg-white rounded-[2rem] p-4 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col group transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
            >
              
              {/* Image et Tag */}
              <div className="w-full h-48 bg-slate-100 rounded-2xl mb-5 overflow-hidden relative border border-slate-50">
                <img 
                  src={tool.image || `/api/placeholder/400/300`} 
                  alt={tool.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wide shadow-sm ${tool.tagColor}`}>
                  {tool.tag}
                </div>
              </div>

              {/* Contenu Texte */}
              <div className="flex flex-col flex-grow px-2">
                <h3 className="text-xl font-black text-[#0b132b] mb-2 leading-snug group-hover:text-[#00a8ff] transition-colors">{tool.title}</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">{tool.subtitle}</p>
                
                {/* Bouton d'action avec React Router */}
                <Link to={`/outil/${tool.id}`} className="mt-auto block">
                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.95 }} 
                    className={`w-max px-6 py-3 rounded-2xl font-bold flex items-center gap-2 text-sm transition-all ${
                      tool.isTool 
                        ? "text-slate-700 bg-white border border-slate-200 hover:border-[#00a8ff] hover:text-[#00a8ff] shadow-sm" 
                        : "bg-[#f39c12] text-white border-none shadow-[0_8px_20px_rgba(243,156,18,0.3)] hover:shadow-[0_12px_25px_rgba(243,156,18,0.4)]"
                    }`}
                  >
                    {tool.btnText}
                    {tool.isTool ? <ArrowRight size={16} /> : <Users size={16} />}
                  </motion.button>
                </Link>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default ToolsPage;