import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  // Animations au scroll
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <footer className="relative w-full pt-24 pb-8 px-8 md:px-16 bg-[#f4faff] overflow-hidden">
      
      {/* =========================================
          BACKGROUND ANIMÉ (Formes Pastel)
          ========================================= */}
      
      {/* Tache Rose (Haut Gauche) */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-10 -left-10 w-[400px] h-[400px] bg-[#fdf3f8] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] -z-10"
      />

      {/* Tache Violette (Bas Droite) */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -right-10 w-[500px] h-[300px] bg-[#f3efff] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] -z-10"
      />

      {/* Petit Nuage (Haut Droite) */}
      <motion.div 
        animate={{ x: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-20 -z-10 text-white opacity-80"
      >
        <svg width="60" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.5 17.5C4.01472 17.5 2 15.4853 2 13C2 10.5147 4.01472 8.5 6.5 8.5C6.84501 8.5 7.18086 8.53874 7.50285 8.61211C8.36672 5.37805 11.3683 3 15 3C19.4183 3 23 6.58172 23 11C23 11.1648 22.995 11.3283 22.9852 11.4905C23.5901 12.0833 24 12.9463 24 13.9C24 15.8882 22.3882 17.5 20.4 17.5H6.5Z"/>
        </svg>
      </motion.div>


      {/* =========================================
          CONTENU PRINCIPAL
          ========================================= */}
      <div className="max-w-6xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20"
        >
          
          {/* --- COLONNE GAUCHE : FORMULAIRE --- */}
          <motion.div variants={itemVariants} className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-50 relative z-10">
            <h3 className="text-3xl font-black text-[#0b132b] mb-3 flex items-center gap-3">
              <span className="bg-yellow-100 text-yellow-500 p-2 rounded-xl"><Heart size={24} fill="currentColor" /></span>
              Agir Ensemble
            </h3>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Une question, une envie de partenariat ou simplement envie d'échanger ? Contactez-nous.
            </p>

            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-[#0b132b] ml-1">Nom</label>
                  <input type="text" placeholder="Votre nom" className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00a8ff]/50 transition-all placeholder:text-slate-400" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-[#0b132b] ml-1">Email</label>
                  <input type="email" placeholder="votre@email.com" className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00a8ff]/50 transition-all placeholder:text-slate-400" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-[#0b132b] ml-1">Message</label>
                <textarea rows="4" placeholder="Comment pouvons-nous vous aider ?" className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00a8ff]/50 transition-all placeholder:text-slate-400 resize-none"></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#00a8ff] text-white font-bold py-4 rounded-2xl mt-2 shadow-[0_10px_20px_rgba(0,168,255,0.2)] hover:bg-[#0097e6] transition-colors"
              >
                Envoyer le message
              </motion.button>
            </form>
          </motion.div>


          {/* --- COLONNE DROITE : INFOS DE CONTACT --- */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center h-full pt-4 lg:pl-10">
            
            {/* Étoile animée */}
            <motion.div 
              animate={{ rotate: [-10, 10, -10], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-6 text-[#fde047]"
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </motion.div>

            <h2 className="text-4xl font-black text-[#0b132b] mb-10">
              Association ATFAL
            </h2>

            <div className="flex flex-col gap-8 mb-12">
              {/* Adresse */}
              <div className="flex items-center gap-5 group cursor-default">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <MapPin size={24} />
                </div>
                <span className="text-lg font-medium text-slate-700">Résidence de l'accessibilité<br/>Mairie du 20ème, Paris</span>
              </div>

              {/* Téléphone */}
              <a href="tel:0621447794" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <Phone size={24} />
                </div>
                <span className="text-lg font-medium text-slate-700 group-hover:text-purple-600 transition-colors">06 21 44 77 94</span>
              </a>

              {/* Email */}
              <a href="mailto:contact.atfal.association@gmail.com" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <Mail size={24} />
                </div>
                <span className="text-lg font-medium text-slate-700 group-hover:text-orange-600 transition-colors">contact.atfal.association@gmail.com</span>
              </a>
            </div>

            {/* Réseaux Sociaux */}
            <div>
              <h4 className="font-black text-[#0b132b] text-xl mb-4">Suivez-nous</h4>
              <div className="flex items-center gap-4">
                <motion.a 
                  href="https://www.linkedin.com/search/results/all/?keywords=association%20atfal" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0a66c2] hover:border-[#0a66c2] hover:shadow-md transition-all"
                >
                  <Linkedin size={22} strokeWidth={1.5} />
                </motion.a>
                <motion.a 
                  href="https://www.instagram.com/asso_atfal/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#E1306C] hover:border-[#E1306C] hover:shadow-md transition-all"
                >
                  <Instagram size={22} strokeWidth={1.5} />
                </motion.a>
              </div>
            </div>

          </motion.div>
        </motion.div>

        {/* =========================================
            BARRE DU BAS (Copyright & Liens Légaux)
            ========================================= */}
        <div className="border-t border-slate-200/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          <p className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} Association ATFAL. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-sm font-bold text-slate-500">
            <a href="#" className="hover:text-[#00a8ff] transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-[#00a8ff] transition-colors">Politique de Confidentialité</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;