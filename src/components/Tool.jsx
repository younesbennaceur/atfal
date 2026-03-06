import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toolsData } from '../data/toolData';

const ToolsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  return (
    <section className="py-24 px-8 md:px-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="bg-[#e2f1ff] text-[#00a8ff] px-4 py-1.5 rounded-full text-sm font-bold inline-block mb-4">
            Notre Impact
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0b132b] mb-4">
            Nos Outils <span className="text-[#41e1a2]">& Ateliers</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Des ressources concrètes pour sensibiliser, former et accompagner les équipes pédagogiques.
          </p>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {toolsData.map((tool) => (
            <motion.div key={tool.id} variants={cardVariants} whileHover={{ y: -10 }} className="bg-white rounded-3xl p-4 shadow-lg border border-slate-100 flex flex-col group transition-all">
              
              <div className="w-full h-48 bg-slate-100 rounded-2xl mb-5 overflow-hidden relative">
                <img src={tool.image} alt={tool.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-black ${tool.tagColor}`}>
                  {tool.tag}
                </div>
              </div>

              <div className="flex flex-col flex-grow px-2">
                <h3 className="text-xl font-bold text-[#0b132b] mb-2 leading-snug">{tool.title}</h3>
                <p className="text-slate-500 text-sm mb-6">{tool.subtitle}</p>
                
                {/* 🔴 LE LIEN MAGIQUE DE REACT ROUTER 🔴 */}
                <Link to={`/outil/${tool.id}`} className="mt-auto">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} className={`w-max px-6 py-2.5 rounded-full font-bold flex items-center gap-2 text-sm transition-colors border ${tool.isTool ? "text-slate-700 hover:border-blue-400" : "bg-[#f39c12] text-white border-none"}`}>
                    {tool.btnText}
                    {tool.isTool ? <ArrowRight size={16} /> : <Users size={16} />}
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ToolsSection;