import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Target, Users, LayoutTemplate, Star, PlayCircle } from 'lucide-react';
import { toolsData } from '../data/toolData'; 

const ToolDetailsPage = () => {
  const { id } = useParams(); 
  const toolData = toolsData.find(tool => tool.id === id);

  if (!toolData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fcfdff]">
        <h2 className="text-2xl font-bold mb-4">Oups, cette page n'existe pas !</h2>
        <Link to="/" className="text-[#00a8ff] hover:underline flex items-center gap-2"><ArrowLeft size={20}/> Retourner à l'accueil</Link>
      </div>
    );
  }
  const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";
  if (url.includes("embed")) return url; // C'est déjà bon
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1]?.split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes("youtube.com/watch")) {
    const urlParams = new URLSearchParams(new URL(url).search);
    return `https://www.youtube.com/embed/${urlParams.get("v")}`;
  }
  return url;
};

  return (
    <div className="min-h-screen bg-[#fcfdff] py-12 px-6 md:px-16">
      
      <Link to="/">
        <motion.button whileHover={{ x: -5 }} className="flex items-center gap-2 text-slate-500 font-medium hover:text-[#0b132b] mb-12 transition-colors">
          <ArrowLeft size={20} /> Retour aux outils
        </motion.button>
      </Link>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* ================= COLONNE GAUCHE (Médias & Achat) ================= */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-8">
          
          {/* L'IMAGE PRINCIPALE */}
          <div className="w-full aspect-square bg-blue-50 rounded-[3rem] p-6 shadow-inner border border-blue-100 relative overflow-hidden">
            <img src={toolData.image || "/api/placeholder/800/800"} alt={toolData.title} className="w-full h-full object-cover rounded-[2rem] shadow-md" />
            <div className={`absolute top-10 left-10 px-4 py-1.5 rounded-full text-sm font-black shadow-sm ${toolData.tagColor}`}>
              {toolData.tag}
            </div>
          </div>

         {/* LA VIDÉO YOUTUBE */}
          {toolData.videoType === "youtube" && (
            <div className="w-full aspect-video rounded-[2rem] overflow-hidden shadow-lg border border-slate-200">
              <iframe 
                width="100%" 
                height="100%" 
                src={getYouTubeEmbedUrl(toolData.videoUrl)} 
                title="Vidéo de présentation" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          )}

          {/* LA VIDÉO LOCALE (.mp4) */}
          {toolData.videoType === "local" && (
            <div className="w-full aspect-video rounded-[2rem] overflow-hidden shadow-lg border border-slate-200 bg-black">
              <video className="w-full h-full object-cover" controls preload="metadata">
                <source src={toolData.videoUrl} type="video/mp4" />
                Votre navigateur ne supporte pas la lecture de cette vidéo.
              </video>
            </div>
          )}

          {/* 🔴 NOUVEAU : LA VIDÉO GOOGLE DRIVE 🔴 */}
          {toolData.videoType === "gdrive" && (
            <div className="w-full aspect-video rounded-[2rem] overflow-hidden shadow-lg border border-slate-200 bg-slate-100">
              <iframe 
                src={toolData.videoUrl} 
                width="100%" 
                height="100%" 
                allow="autoplay" 
                title="Vidéo Google Drive"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          )}

          {/* LA ZONE D'ACHAT OU DE CONTACT */}
          {toolData.isTool ? (
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center gap-6 mt-4">
              <div className="w-full flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Prix unitaire</p>
                  <p className="text-4xl font-black text-[#0b132b]">{toolData.price}</p>
                </div>
              </div>
              <div className="w-full mt-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <iframe 
                  id="haWidget" 
                  allowtransparency="true" 
                  scrolling="auto" 
                  src={toolData.helloAssoLink} 
                  style={{ width: "100%", height: "450px", border: "none" }}
                  title="Formulaire HelloAsso"
                ></iframe>
              </div>
            </div>
          ) : (
             <div className="bg-[#fff4e6] p-8 rounded-3xl text-center shadow-md mt-4">
                <h4 className="text-[#d35400] text-xl font-black mb-2">Envie d'organiser cet atelier ?</h4>
                <p className="text-[#d35400]/80 mb-6 font-medium">Contactez notre équipe pour un devis personnalisé.</p>
                <button className="bg-[#f39c12] text-white px-8 py-3 rounded-full font-bold shadow-lg w-full hover:bg-[#e67e22] transition-colors">Nous écrire</button>
             </div>
          )}
        </motion.div>

        {/* ================= COLONNE DROITE (Infos détaillées) ================= */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex flex-col">
          <h1 className="text-4xl md:text-5xl font-black text-[#0b132b] mb-3 leading-tight">{toolData.title}</h1>
          <p className="text-xl text-[#00a8ff] font-bold mb-8">{toolData.subtitle}</p>

          <div className="flex flex-col gap-3 bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-8">
            <div className="flex items-start gap-3">
              <div className="text-slate-400 mt-0.5"><Users size={18} /></div>
              <div><span className="font-bold text-slate-700">Public : </span><span className="text-slate-600">{toolData.public}</span></div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-slate-400 mt-0.5"><LayoutTemplate size={18} /></div>
              <div><span className="font-bold text-slate-700">Format : </span><span className="text-slate-600">{toolData.format}</span></div>
            </div>
          </div>

          <p className="text-slate-600 text-lg mb-4 leading-relaxed">{toolData.description}</p>
          <p className="font-bold text-slate-700 mb-2">{toolData.listIntro}</p>
          <ul className="flex flex-col gap-2 mb-8 ml-2">
            {toolData.list.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-[#f39c12]" /> {item}
              </li>
            ))}
          </ul>

          {toolData.objectives.length > 0 && (
            <>
              <h3 className="text-xl font-black text-[#0b132b] flex items-center gap-2 mb-4">
                <Target className="text-[#a55eea]" size={24} /> Objectifs pédagogiques
              </h3>
              <ul className="flex flex-col gap-3 mb-8">
                {toolData.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 bg-purple-50/50 p-3 rounded-xl border border-purple-100/50">
                    <CheckCircle2 className="text-[#a55eea] shrink-0 mt-0.5" size={20} />
                    <span className="font-medium">{obj}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {toolData.difference && (
            <div className="bg-[#fff4e6] p-6 rounded-2xl border border-[#ffe0b2] relative mb-6">
              <Star className="absolute top-6 right-6 text-[#f39c12] opacity-20" size={40} />
              <h4 className="font-black text-[#d35400] mb-2 uppercase text-sm tracking-wider">Ce qui le différencie</h4>
              <p className="text-[#d35400] font-medium leading-relaxed">{toolData.difference}</p>
            </div>
          )}

          {toolData.availability && (
            <p className="text-sm text-slate-500 italic mt-auto">{toolData.availability}</p>
          )}

        </motion.div>
      </div>
    </div>
  );
};

export default ToolDetailsPage;