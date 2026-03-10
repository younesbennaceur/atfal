// src/data/toolData.js
export const toolsData = [
  {
    id: "kit-katy-pique",
    tag: "JEU DE SOCIÉTÉ",
    tagColor: "text-blue-600 bg-blue-100",
    title: "Kit pédagogique - Katy Pique", 
    subtitle: "Le jeu coopératif pour comprendre l’autisme autrement", 
    public: "enfants (6–12 ans) – milieu scolaire et périscolaire", 
    format: "jeu de plateau ludo-pédagogique", 
    price: "120 euros TTC", 
    helloAssoLink: "https://www.helloasso.com/associations/atfal/boutiques/jeux-de-sensibilisation-a-l-autisme/widget-vignette", 
    widgetIframe: `<iframe id="haWidget" allowtransparency="true" src="https://www.helloasso.com/associations/atfal/boutiques/jeux-de-sensibilisation-a-l-autisme/widget-vignette" style="width:350px;border:none;" onload="window.addEventListener( 'message', function(e) { const dataHeight = e.data.height; const haWidgetElement = document.getElementById('haWidget'); haWidgetElement.height = dataHeight + 'px'; } )"></iframe>`,
    description: "Katy Pique est un jeu coopératif qui permet aux enfants de découvrir les réalités de l’autisme à travers des situations concrètes.", 
    listIntro: "Les joueurs doivent coopérer pour :", 
    list: [
      "comprendre les besoins spécifiques d’un camarade autiste", 
      "adapter leur environnement", 
      "développer empathie et entraide" 
    ],
    objectives: [
      "Déconstruire les stéréotypes", 
      "Développer les compétences psychosociales", 
      "Favoriser l’inclusion dans la classe" 
    ],
    difference: "Pas de mise en scène caricaturale du handicap. Le jeu travaille sur les interactions et l’environnement, pas sur la “différence” comme problème.", 
    availability: "Disponible à l’achat pour les écoles, associations, structures éducatives et familles qui veulent parler du handicap à leurs enfants.", 
    btnText: "Commander",
    isTool: true,
    
    // NOUVEAUX CHAMPS MEDIAS
    image: "/katypick.png", 
    videoType: "youtube", 
    videoUrl: "https://www.youtube.com/watch?v=Uac8jgaFBr4" 
  },
  {
    id: "katy-pique-7-familles",
    tag: "LIVRE & JEU",
    tagColor: "text-purple-600 bg-purple-100",
    title: "Katy Pique & les 6 enfants extraordinaires", 
    subtitle: "Le jeu des 7 familles revisité pour parler de diversité", 
    public: "enfants dès 5/6 ans", 
    format: "jeu de cartes – type 7 familles", 
    price: "17 euros TTC", 
    helloAssoLink: "https://www.helloasso.com/associations/atfal/boutiques/jeu-de-7-familles-katy-pique-et-les-6-enfants-extraordinaires/widget-vignette", 
    widgetIframe: `<iframe id="haWidget" allowtransparency="true" src="https://www.helloasso.com/associations/atfal/boutiques/jeu-de-7-familles-katy-pique-et-les-6-enfants-extraordinaires/widget-vignette" style="width:350px;border:none;" onload="window.addEventListener( 'message', function(e) { const dataHeight = e.data.height; const haWidgetElement = document.getElementById('haWidget'); haWidgetElement.height = dataHeight + 'px'; } )"></iframe>`,
    description: "Un jeu simple et accessible pour découvrir différents profils d’enfants, dont des enfants avec des besoins spécifiques.", 
    listIntro: "Chaque famille met en lumière :", 
    list: [
      "des forces", 
      "des particularités", 
      "des façons différentes d’apprendre et d’interagir" 
    ],
    objectives: [
      "Normaliser la diversité", 
      "Valoriser les singularités", 
      "Initier les discussions en classe ou en famille" 
    ],
    difference: "Un outil léger, rapide à mettre en place, idéal en introduction à un travail plus approfondi sur l’inclusion.", 
    availability: "Disponible à la commande pour écoles, centres de loisirs et familles.", 
    btnText: "Commander", // <-- Modifié ici
    isTool: true,

    // MEDIAS MIS À JOUR POUR GOOGLE DRIVE
    image: "/Photo jeu de 7 familles.png", 
    videoType: "gdrive", 
    videoUrl: "https://drive.google.com/file/d/1Z_gAZyMp24vnxHhgp9nh9PBute2kOGVe/preview" 
  },
  {
    id: "ateliers-autisme",
    tag: "FORMATION",
    tagColor: "text-teal-600 bg-teal-100",
    title: "Ateliers d’acculturation à l’autisme", 
    subtitle: "Comprendre pour mieux inclure", 
    public: "enseignants, animateurs, équipes éducatives, structures périscolaires", 
    format: "mises en situation, études de cas, outils concrets, temps d’échange", 
    description: "Nos ateliers permettent aux professionnels de :", 
    listIntro: "Objectifs de l'atelier :",
    list: [
      "Comprendre le spectre de l’autisme", 
      "Identifier les besoins spécifiques", 
      "Adapter leurs pratiques pédagogiques", 
      "Construire des environnements inclusifs" 
    ],
    objectives: [],
    btnText: "Nous contacter",
    isTool: false,

    image: "/hero.png", 
    videoType: null, 
    videoUrl: null
  },
  {
    id: "ateliers-jeu",
    tag: "FORMATION",
    tagColor: "text-orange-600 bg-orange-100",
    title: "Ateliers d’acculturation au jeu", 
    subtitle: "Utiliser le jeu comme levier pédagogique", 
    public: "professionnels de l’éducation, animateurs, formateurs, structures associatives", 
    format: "Atelier interactif et mise en pratique",
    description: "Ces ateliers permettent d’apprendre à :", 
    listIntro: "Programme de la formation :",
    list: [
      "Utiliser Katy Pique de manière autonome", 
      "Animer une séance ludopédagogique", 
      "Structurer un débrief pédagogique", 
      "Transformer un jeu en outil d’apprentissage" 
    ],
    objectives: [
      "Rendre les équipes autonomes dans l’utilisation du jeu comme outil d’inclusion." 
    ],
    btnText: "Nous contacter",
    isTool: false,

    image: "/mission2.1.png", 
    videoType: null,
    videoUrl: null
  }
];