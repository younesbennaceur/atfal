import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Users, Lightbulb, CheckCircle2 } from 'lucide-react';

const MissionPage = () => {
  // Variants d'animation pour le scroll
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: "spring", bounce: 0.4 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#fcfdff] pt-32 pb-16 overflow-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative px-8 md:px-16 mb-16">
        {/* Déco de fond */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#e2f1ff] to-transparent rounded-full filter blur-3xl opacity-50 -z-10" />

        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center">
            <motion.div variants={fadeUp} className="bg-[#fff4e6] text-[#f39c12] px-5 py-2 rounded-full text-sm font-black tracking-widest uppercase mb-6 flex items-center gap-2">
              <Target size={18} /> Notre Mission
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-black text-[#0b132b] leading-[1.1] mb-8">
              Changer le regard sur la <span className="text-[#00a8ff]">neuro-diversité</span> et plus spécifiquement sur <span className="text-[#a55eea]">l'autisme</span>.
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl text-slate-600 leading-relaxed font-medium max-w-2xl">
              ATFAL agit pour faire de l'inclusion des personnes autistes une réalité concrète dans les écoles et les différentes sphères de la société.
            </motion.p>
          </motion.div>
        </div>
      </section>


      {/* ================= PILIER 1 : SENSIBILISER ================= */}
      <section className="px-8 md:px-16 py-16 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer}>
            <motion.div variants={fadeUp} className="w-16 h-16 bg-blue-100 text-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Heart size={32} />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl font-black text-[#0b132b] mb-4">1. Sensibiliser autrement</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-600 text-lg mb-6 leading-relaxed">
              Nous concevons des outils ludo-pédagogiques qui permettent aux enfants de :
            </motion.p>
            <motion.ul variants={staggerContainer} className="flex flex-col gap-3 mb-8">
              {["Comprendre ce qu'est l'autisme", "Développer l'empathie", "Identifier les besoins spécifiques de leurs camarades", "Questionner leurs représentations"].map((item, i) => (
                <motion.li key={i} variants={fadeUp} className="flex items-center gap-3 font-medium text-slate-700 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                  <CheckCircle2 className="text-[#00a8ff]" size={20} /> {item}
                </motion.li>
              ))}
            </motion.ul>
            <motion.div variants={fadeUp} className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-[#00a8ff]">
              <p className="italic text-slate-600 font-medium">
                "Nous refusons les approches descendantes et culpabilisantes. Nous croyons en l'apprentissage par l'expérience, le jeu et l'intelligence collective."
              </p>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative h-[500px]">
            <div className="absolute inset-0 bg-[#e2f1ff] rounded-[3rem] rotate-3 -z-10"></div>
            <img src="/mission1.png" alt="Sensibiliser autrement" className="w-full h-full object-cover rounded-[2.5rem] shadow-xl" />
          </motion.div>
        </div>
      </section>


      {/* ================= PILIER 2 : FORMER ================= */}
      <section className="px-8 md:px-16 py-24 bg-[#f3efff] relative mt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Grille de 3 photos (comme demandé dans le document) */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid grid-cols-2 gap-4 h-[500px]">
            <img src="/mission2.1.png" alt="Formation 1" className="w-full h-full object-cover rounded-[2rem] shadow-md col-span-1 row-span-2" />
            <img src="/mission2.2.png" alt="Formation 2" className="w-full h-[240px] object-cover rounded-[2rem] shadow-md" />
            <img src="/mission2.3.png" alt="Formation 3" className="w-full h-[240px] object-cover rounded-[2rem] shadow-md self-end" />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer} className="lg:pl-8">
            <motion.div variants={fadeUp} className="w-16 h-16 bg-purple-200 text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Users size={32} />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl font-black text-[#0b132b] mb-4">2. Former et autonomiser les professionnels</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-700 text-lg mb-6 leading-relaxed font-medium">
              L'inclusion ne peut pas reposer uniquement sur la bonne volonté. Nous accompagnons :
            </motion.p>
            <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4 mb-8">
              {["Les enseignants", "Les animateurs", "Les structures périscolaires", "Les équipes éducatives"].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="bg-white p-4 rounded-2xl shadow-sm text-center font-bold text-[#a55eea] border border-purple-100 hover:scale-105 transition-transform">
                  {item}
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="bg-[#a55eea] text-white p-6 rounded-2xl shadow-lg">
              <h4 className="font-black mb-2 flex items-center gap-2"><Target size={20}/> Objectif</h4>
              <p className="font-medium">Leur donner des outils concrets pour adapter leurs pratiques et créer des environnements sécurisants pour tous les enfants.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* ================= PILIER 3 : INNOVER ================= */}
      <section className="px-8 md:px-16 py-24 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer}>
            <motion.div variants={fadeUp} className="w-16 h-16 bg-orange-100 text-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Lightbulb size={32} />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl font-black text-[#0b132b] mb-4">3. Innover pour un impact durable</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-600 text-lg mb-6 leading-relaxed">
              ATFAL développe des dispositifs pédagogiques innovants, dont :
            </motion.p>
            <motion.ul variants={staggerContainer} className="flex flex-col gap-3 mb-8">
              <motion.li variants={fadeUp} className="flex items-center gap-3 font-bold text-slate-700 bg-orange-50 p-4 rounded-xl border border-orange-100">
                <span className="w-2 h-2 rounded-full bg-[#f39c12]"></span> Des jeux ludo-pédagogiques
              </motion.li>
              <motion.li variants={fadeUp} className="flex items-center gap-3 font-bold text-slate-700 bg-orange-50 p-4 rounded-xl border border-orange-100">
                <span className="w-2 h-2 rounded-full bg-[#f39c12]"></span> Des ateliers expérimentaux
              </motion.li>
            </motion.ul>
            <motion.div variants={fadeUp} className="bg-[#fff4e6] p-6 rounded-2xl border border-orange-200 relative">
              <p className="text-[#d35400] font-medium mb-4">
                Nous cherchons à dépasser la "gamification cosmétique" (points, badges, récompenses) pour créer des expériences réellement transformatrices.
              </p>
              <div className="bg-[#f39c12] text-white p-4 rounded-xl shadow-md font-bold text-center">
                Notre ambition : faire de l'inclusion une compétence collective, durable et mesurable.
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative h-[500px]">
             {/* Double image comme demandé dans le doc (Impact durable + debrief) */}
             <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-xl z-10 border-4 border-white">
                <img src="/mission3.1.png" alt="Impact durable" className="w-full h-full object-cover" />
             </div>
             <div className="absolute bottom-0 left-0 w-3/5 h-3/5 bg-slate-300 rounded-[2.5rem] overflow-hidden shadow-2xl z-20 border-4 border-white">
                <img src="/mission3.2.png" alt="Debrief pédagogique" className="w-full h-full object-cover" />
             </div>
             <div className="absolute inset-0 bg-[#ffe0b2] rounded-[3rem] -rotate-3 -z-10"></div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default MissionPage;