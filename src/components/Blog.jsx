import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, ArrowRight, ExternalLink } from 'lucide-react';

const News = () => {
  // Les données de tes posts LinkedIn basées sur tes liens
  const linkedinPosts = [
    {
      id: 1,
      image: "/blog1.jpg",
      title: "Handicap, Accessibilité & Entrepreneuriat Social",
      excerpt: "Découvrez notre dernière publication sur les enjeux de l'accessibilité et comment l'entrepreneuriat social peut changer la donne pour l'inclusion.",
      link: "https://www.linkedin.com/posts/sahdia-ichou-5b91b61a_handicap-accessibilitaez-entrepreneuriatsocial-ugcPost-7430323261139247104-oQLl?utm_source=share&utm_medium=member_desktop", // [cite: 168, 169]
      tags: ["#Handicap", "#Accessibilité"],
      date: "Sur LinkedIn"
    },
    {
      id: 2,
      image: "/blog2.jpg",
      title: "Impact, Autisme et Inclusion sur le terrain",
      excerpt: "Retour sur nos actions récentes. L'impact de la ludo-pédagogie se mesure chaque jour auprès des enfants. On vous raconte tout !",
      link: "https://www.linkedin.com/posts/sahdia-ichou-5b91b61a_impact-autisme-inclusion-ugcPost-7424164303756247040-Jk31?utm_source=share&utm_medium=member_desktop", // [cite: 170, 171]
      tags: ["#Autisme", "#Inclusion"],
      date: "Sur LinkedIn"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  return (
    <section className="relative w-full py-24 px-8 md:px-16 bg-[#eff6fa] overflow-hidden">
      
      {/* Éléments décoratifs en arrière-plan */}
      <motion.div 
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-[-5%] w-72 h-72 bg-[#e2f1ff] rounded-full mix-blend-multiply filter blur-3xl opacity-60"
      />
      
      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
        
        {/* En-tête de la section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="bg-[#e2f1ff] text-[#0a66c2] px-4 py-1.5 rounded-full text-sm font-bold inline-flex items-center gap-2 mb-4 shadow-sm border border-[#0a66c2]/10">
            <Linkedin size={16} /> Actualités
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0b132b] mb-4">
            Quoi de neuf chez <span className="text-[#0a66c2]">ATFAL ?</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Suivez nos dernières actions, nos réflexions et notre impact directement sur notre page LinkedIn.
          </p>
        </motion.div>

        {/* Grille des posts (2 colonnes) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full"
        >
          {linkedinPosts.map((post) => (
            <motion.a 
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2.5rem] p-5 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col group transition-all duration-300 hover:shadow-[0_20px_50px_rgba(10,102,194,0.15)] hover:border-[#0a66c2]/30 block"
            >
              {/* Image d'en-tête de l'article */}
              <div className="w-full h-64 bg-slate-100 rounded-[2rem] mb-6 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                
                {/* Badge LinkedIn sur l'image */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg text-[#0a66c2]">
                  <Linkedin size={24} fill="currentColor" />
                </div>
              </div>

              <div className="flex flex-col flex-grow px-3">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((tag, i) => (
                     <span key={i} className="text-xs font-bold text-[#0a66c2] bg-[#0a66c2]/10 px-3 py-1 rounded-full">
                       {tag}
                     </span>
                  ))}
                </div>

                {/* Titre et extrait */}
                <h3 className="text-2xl font-black text-[#0b132b] mb-3 leading-tight group-hover:text-[#0a66c2] transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                  {post.excerpt}
                </p>
                
                {/* Pied de la carte (Bouton d'action) */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <span className="text-sm font-bold text-slate-400">{post.date}</span>
                  <div className="flex items-center gap-2 text-[#0a66c2] font-bold group-hover:translate-x-2 transition-transform">
                    Lire le post <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Bouton global pour voir toute la page LinkedIn */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
         <a 
  href="https://www.linkedin.com/search/results/all/?keywords=association%20atfal"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-3 bg-white text-[#0a66c2] border-2 border-[#0a66c2]/20 hover:border-[#0a66c2] px-8 py-4 rounded-full font-bold shadow-sm hover:shadow-lg transition-all"
>
            <Linkedin size={20} fill="currentColor" />
            Voir toute notre actualité
            <ExternalLink size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default News;