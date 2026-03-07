import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Smile, Star } from 'lucide-react';

const Testimonials = () => {
  // Les données des témoignages avec les avatars illustrés
  const testimonials = [
    {
      name: "Julie",
      role: "Animatrice ATFAL",
      color: "blue",
      bgColor: "bg-[#e2f1ff]",
      textColor: "text-[#00a8ff]",
      icon: <Sparkles size={18} />,
      // Avatar généré automatiquement pour "Julie" avec un fond bleu très clair
      image: "https://api.dicebear.com/9.x/lorelei/svg?seed=Julie&backgroundColor=e2f1ff", 
      content: (
        <>
          <p className="mb-3">
            Animer les sessions de sensibilisation à l’autisme a été une expérience très enrichissante pour moi. Pour pouvoir intervenir auprès des enfants, j’ai d’abord dû approfondir mes propres connaissances sur l’autisme, ce qui a été extrêmement instructif.
          </p>
          <p className="mb-3">
            Les enfants m’ont beaucoup apporté lors de mes interventions. Malgré le fait que les sessions se déroulaient juste avant l’heure du déjeuner, la plupart d’entre eux restaient concentrés et participaient activement au jeu, en formulant des remarques très pertinentes.
          </p>
          <p>
            Je suis très heureuse d’avoir eu l’opportunité de sensibiliser ces enfants à la neurodiversité. On observe une <strong className="text-[#00a8ff]">véritable évolution</strong> entre le début et la fin du jeu : leurs connaissances s’enrichissent et leur regard change. Cela montre qu’ils font un réel effort pour se mettre à la place des <strong className="text-[#00a8ff]">« enfants extraordinaires »</strong>.
          </p>
        </>
      )
    },
    {
      name: "Axelle",
      role: "Animatrice ATFAL",
      color: "purple",
      bgColor: "bg-[#f3efff]",
      textColor: "text-[#a55eea]",
      icon: <Smile size={18} />,
      // Avatar généré pour "Axelle" avec un fond violet clair
      image: "https://api.dicebear.com/9.x/lorelei/svg?seed=Axelle&backgroundColor=f3efff",
      content: (
        <>
          <p className="mb-3">
            Cette expérience m’a appris à adapter ma posture et mon vocabulaire en fonction de l’âge des enfants, de leur sensibilité et de leur niveau de connaissance. J’ai compris l’importance de simplifier certaines notions complexes et de rendre les animations très interactives.
          </p>
          <p className="mb-3">
            Lors des séances, j’ai observé une <strong className="text-[#a55eea]">forte implication</strong> des élèves et une grande curiosité. Le jeu constitue un excellent support pour <strong className="text-[#a55eea]">libérer la parole</strong> et instaurer rapidement un climat de confiance.
          </p>
          <p>
            Plus largement, cette expérience m’a montré que les enfants sont très réceptifs aux questions de neurodiversité. Avec les bons outils, l’inclusion et l’empathie peuvent être comprises très tôt. Le jeu Katy Pique contribue réellement à développer des <strong className="text-[#a55eea]">environnements plus bienveillants</strong>.
          </p>
        </>
      )
    },
    {
      name: "Lucyle",
      role: "Animatrice ATFAL",
      color: "orange",
      bgColor: "bg-[#fff4e6]",
      textColor: "text-[#f39c12]",
      icon: <Star size={18} />,
      // Avatar généré pour "Lucyle" avec un fond orange clair
      image: "https://api.dicebear.com/9.x/lorelei/svg?seed=Lucyle&backgroundColor=fff4e6",
      content: (
        <>
          <p className="mb-3">
            Cette expérience m’a appris à adapter mes animations et à transmettre des connaissances sur les différents types d’autisme à un public qui n’y est pas forcément sensibilisé.
          </p>
          <p className="mb-3">
            Le jeu Katy Pique est un <strong className="text-[#f39c12]">excellent support pédagogique</strong>. Il permet aux enfants de mieux comprendre la question de l’autisme et de s’identifier aux personnages du jeu.
          </p>
          <p>
            Les enfants m’ont beaucoup apporté. Certains arrivaient avec des idées très approximatives — pensant par exemple que l’autisme était une maladie des oreilles — et repartent avec une <strong className="text-[#f39c12]">meilleure compréhension du spectre de l’autisme</strong>. À la fin de l’animation, on sent souvent naître chez eux une envie d’adopter un regard plus empathique.
          </p>
        </>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  return (
    <section className="relative w-full py-24 px-8 md:px-16 bg-[#fcfdff] overflow-hidden">
      
      {/* Fond animé décoratif */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] border-[40px] border-[#eff6fa] rounded-full opacity-50 -z-10"
      />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* En-tête de la section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="bg-[#e2f1ff] text-[#00a8ff] px-4 py-1.5 rounded-full text-sm font-bold inline-block mb-4 shadow-sm">
            Sur le terrain
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0b132b] mb-4">
            Ce que disent nos <span className="text-[#a55eea]">animatrices</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Découvrez les retours d'expérience de l'équipe ATFAL lors de leurs interventions ludo-pédagogiques dans les écoles.
          </p>
        </motion.div>

        {/* Grille des témoignages */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] p-8 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col relative group transition-all duration-300"
            >
              {/* Grosse Guillemet en arrière-plan */}
              <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <Quote size={80} className={testimonial.textColor} fill="currentColor" />
              </div>

              {/* En-tête de la carte (Avatar + Nom) */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                
                {/* L'AVATAR ICI */}
                <div className={`w-16 h-16 rounded-full p-1 shadow-md relative flex items-center justify-center border-2 border-white bg-white`}>
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover rounded-full" />
                  
                  {/* Petite icône superposée */}
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm border border-slate-100 ${testimonial.textColor}`}>
                    {testimonial.icon}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-black text-[#0b132b]">{testimonial.name}</h3>
                  <p className={`text-sm font-bold ${testimonial.textColor}`}>{testimonial.role}</p>
                </div>
              </div>

              {/* Contenu du texte */}
              <div className="text-slate-600 text-sm leading-relaxed relative z-10 flex-grow">
                {testimonial.content}
              </div>

              {/* Ligne de décoration en bas */}
              <div className={`w-full h-1.5 rounded-full mt-8 opacity-20 ${testimonial.bgColor}`}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;