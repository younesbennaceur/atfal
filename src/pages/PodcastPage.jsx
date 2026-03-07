import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Play, SkipBack, SkipForward, Volume2, Youtube } from 'lucide-react';

const PodcastPage = () => {
  return (
    // min-h-screen et pt-32 pour s'adapter à la navbar fixe
    <div className="relative min-h-screen w-full pt-32 pb-24 px-8 md:px-16 bg-[#0b132b] overflow-hidden font-sans">
      
      {/* =========================================
          ÉLÉMENTS DE FOND DÉCORATIFS (Lumières)
          ========================================= */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#00a8ff] rounded-full mix-blend-screen filter blur-[150px]" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#a55eea] rounded-full mix-blend-screen filter blur-[150px]" 
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 h-full">
        
        {/* =========================================
            COLONNE GAUCHE : TEXTE & CTA
            ========================================= */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start"
        >
          {/* Badge Podcast */}
          <div className="bg-[#1a2b4c] text-[#00a8ff] px-5 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-[#00a8ff]/20 shadow-[0_0_15px_rgba(0,168,255,0.1)]">
            Podcast
          </div>

          {/* Titre */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-8 tracking-tight">
            5 minutes <br /> dans le regard
          </h1>

          {/* Description fournie */}
          <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl md:text-left">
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
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-transparent border border-slate-500 hover:border-white text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg"
            >
              <Youtube size={24} className="text-[#ff0000]" />
              Découvrir sur YouTube
            </motion.a>

            <motion.a 
              href="https://www.youtube.com/@AssociationATFAL"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="text-[#00a8ff] font-bold hover:text-white transition-colors flex items-center gap-2"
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
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="relative w-full max-w-md mx-auto lg:ml-auto"
        >
          {/* Le conteneur du lecteur audio qui flotte */}
          <motion.div 
            animate={{ y: [-15, 10, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="bg-[#151c33] rounded-[3rem] p-10 shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/5 flex flex-col items-center relative z-10"
          >
            
            {/* Top bar de la carte */}
            <div className="w-full flex justify-between items-center mb-10">
              <span className="text-[#00a8ff] text-[10px] font-black tracking-widest uppercase">Écouter maintenant</span>
              <Volume2 size={20} className="text-slate-500" />
            </div>

            {/* Pochette de l'épisode (Carré avec gradient) */}
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="w-56 h-56 rounded-3xl bg-gradient-to-br from-[#00a8ff] to-[#a55eea] shadow-2xl flex items-center justify-center mb-10 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Play size={48} className="text-white drop-shadow-lg" fill="currentColor" />
              </div>
              <Mic size={72} className="text-white/90 drop-shadow-md" />
            </motion.div>

            {/* Titres */}
            <h3 className="text-white text-3xl font-black mb-2 text-center">5 minutes dans le regard</h3>
            <p className="text-slate-400 text-base mb-10 text-center">Épisode 1 : Le regard des parents</p>

            {/* Barre de progression */}
            <div className="w-full flex flex-col gap-3 mb-10">
              <div className="w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden cursor-pointer">
                <div className="w-1/3 h-full bg-gradient-to-r from-[#00a8ff] to-[#a55eea] rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-md"></div>
                </div>
              </div>
              <div className="flex justify-between w-full text-xs font-bold text-slate-500">
                <span>01:23</span>
                <span>05:00</span>
              </div>
            </div>

            {/* Contrôles de lecture */}
            <div className="flex items-center gap-10">
              <button className="text-slate-400 hover:text-white transition-colors">
                <SkipBack size={28} fill="currentColor" />
              </button>
              
              {/* Le bouton Play redirige vers YouTube */}
              <motion.a 
                href="https://www.youtube.com/@AssociationATFAL"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-shadow"
              >
                <Play size={32} className="text-[#0b132b] ml-1.5" fill="currentColor" />
              </motion.a>

              <button className="text-slate-400 hover:text-white transition-colors">
                <SkipForward size={28} fill="currentColor" />
              </button>
            </div>

          </motion.div>

          {/* Ombre portée stylisée en dessous de la carte */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[80%] h-24 bg-[#00a8ff]/20 blur-3xl rounded-full -z-10"></div>
        </motion.div>

      </div>
    </div>
  );
};

export default PodcastPage;