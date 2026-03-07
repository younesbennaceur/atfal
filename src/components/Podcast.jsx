import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Play, SkipBack, SkipForward, Volume2, Youtube } from 'lucide-react';

const Podcast = () => {
  return (
    <section className="relative w-full py-24 px-8 md:px-16 bg-[#0b132b] overflow-hidden font-sans">
      
      {/* Éléments de fond décoratifs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#00a8ff] rounded-full mix-blend-screen filter blur-[150px] opacity-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#a55eea] rounded-full mix-blend-screen filter blur-[150px] opacity-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* =========================================
            COLONNE GAUCHE : TEXTE & CTA
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start"
        >
          {/* Badge Podcast */}
          <div className="bg-[#1a2b4c] text-[#00a8ff] px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-[#00a8ff]/20">
            Podcast
          </div>

          {/* Titre */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            5 minutes <br /> dans le regard
          </h2>

          {/* Description fournie */}
          <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl text-justify md:text-left">
            <strong className="text-white">5 minutes dans le regard</strong> est un podcast de l’Association ATFAL qui donne la parole aux personnes concernées par l’autisme : parents, adultes autistes et professionnels. 
            <br /><br />
            En quelques minutes, chaque épisode partage un témoignage authentique sur les réalités du quotidien, les défis et les espoirs liés à l’autisme. Ces récits courts permettent de mieux comprendre l’autisme à travers l’expérience vécue. 
            <br /><br />
            L’objectif est de sensibiliser, déconstruire les idées reçues et favoriser l’inclusion. Une invitation à regarder l’autisme autrement, à hauteur d’humain.
          </p>

          {/* Boutons d'action vers YouTube */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.a 
              href="https://www.youtube.com/@AssociationATFAL"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-transparent border border-slate-500 hover:border-white text-white px-8 py-3.5 rounded-full font-bold transition-colors"
            >
              <Youtube size={20} className="text-[#ff0000]" />
              Découvrir sur YouTube
            </motion.a>

            <motion.a 
              href="https://www.youtube.com/@AssociationATFAL"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="text-[#00a8ff] font-bold text-sm hover:text-white transition-colors"
            >
              Voir tous les épisodes
            </motion.a>
          </div>
        </motion.div>


        {/* =========================================
            COLONNE DROITE : LE LECTEUR AUDIO DESIGN
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative w-full max-w-md mx-auto lg:ml-auto"
        >
          {/* Le conteneur du lecteur audio qui flotte */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="bg-[#151c33] rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 flex flex-col items-center relative z-10"
          >
            
            {/* Top bar de la carte */}
            <div className="w-full flex justify-between items-center mb-8">
              <span className="text-[#00a8ff] text-[10px] font-black tracking-widest uppercase">Écouter maintenant</span>
              <Volume2 size={18} className="text-slate-500" />
            </div>

            {/* Pochette de l'épisode (Carré avec gradient) */}
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="w-48 h-48 rounded-3xl bg-gradient-to-br from-[#00a8ff] to-[#a55eea] shadow-lg flex items-center justify-center mb-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play size={40} className="text-white drop-shadow-lg" fill="currentColor" />
              </div>
              <Mic size={64} className="text-white drop-shadow-md" />
            </motion.div>

            {/* Titres */}
            <h3 className="text-white text-2xl font-black mb-1 text-center">5 minutes dans le regard</h3>
            <p className="text-slate-400 text-sm mb-8 text-center">Épisode 1 : Le regard des parents</p>

            {/* Barre de progression */}
            <div className="w-full flex flex-col gap-2 mb-8">
              <div className="w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-gradient-to-r from-[#00a8ff] to-[#a55eea] rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
                </div>
              </div>
              <div className="flex justify-between w-full text-[10px] font-bold text-slate-500">
                <span>01:23</span>
                <span>05:00</span>
              </div>
            </div>

            {/* Contrôles de lecture */}
            <div className="flex items-center gap-8">
              <button className="text-slate-400 hover:text-white transition-colors">
                <SkipBack size={24} fill="currentColor" />
              </button>
              
              <motion.a 
                href="https://www.youtube.com/@AssociationATFAL"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-shadow"
              >
                <Play size={28} className="text-[#0b132b] ml-1" fill="currentColor" />
              </motion.a>

              <button className="text-slate-400 hover:text-white transition-colors">
                <SkipForward size={24} fill="currentColor" />
              </button>
            </div>

          </motion.div>

          {/* Ombre portée stylisée en dessous de la carte */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-[#00a8ff]/20 blur-3xl rounded-full -z-10"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default Podcast;