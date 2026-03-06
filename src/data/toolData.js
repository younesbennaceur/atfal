// src/data/toolData.js
export const toolsData = [
  {
    id: "kit-katy-pique",
    tag: "JEU DE SOCIÉTÉ",
    tagColor: "text-blue-600 bg-blue-100",
    title: "Kit pédagogique - Katy Pique", // [cite: 47]
    subtitle: "Le jeu coopératif pour comprendre l’autisme autrement", // [cite: 48]
    public: "enfants (6–12 ans) – milieu scolaire et périscolaire", // [cite: 49]
    format: "jeu de plateau ludo-pédagogique", // [cite: 49]
    price: "120 euros TTC", // [cite: 115]
    helloAssoLink: "https://www.helloasso.com/associations/atfal/boutiques/jeux-de-sensibilisation-a-l-autisme/widget", // [cite: 117]
    description: "Katy Pique est un jeu coopératif qui permet aux enfants de découvrir les réalités de l’autisme à travers des situations concrètes.", // [cite: 50]
    listIntro: "Les joueurs doivent coopérer pour :", // [cite: 51]
    list: [
      "comprendre les besoins spécifiques d’un camarade autiste", // [cite: 52]
      "adapter leur environnement", // [cite: 53]
      "développer empathie et entraide" // [cite: 54]
    ],
    objectives: [
      "Déconstruire les stéréotypes", // [cite: 56]
      "Développer les compétences psychosociales", // [cite: 57]
      "Favoriser l’inclusion dans la classe" // [cite: 58]
    ],
    difference: "Pas de mise en scène caricaturale du handicap. Le jeu travaille sur les interactions et l’environnement, pas sur la “différence” comme problème.", // [cite: 59, 60]
    availability: "Disponible à l’achat pour les écoles, associations, structures éducatives et familles qui veulent parler du handicap à leurs enfants.", // [cite: 61]
    btnText: "Commander",
    isTool: true,
    
    // NOUVEAUX CHAMPS MEDIAS
    image: "/katypick.png", 
    videoType: "youtube", // Définit le type de lecteur
    videoUrl: "https://www.youtube.com/watch?v=Uac8jgaFBr4" // Remplace TON_ID_YOUTUBE par l'ID de la vidéo MAAF [cite: 62]
  },
  {
    id: "katy-pique-7-familles",
    tag: "LIVRE & JEU",
    tagColor: "text-purple-600 bg-purple-100",
    title: "Katy Pique & les 6 enfants extraordinaires", // [cite: 65]
    subtitle: "Le jeu des 7 familles revisité pour parler de diversité", // [cite: 66]
    public: "enfants dès 5/6 ans", // [cite: 67]
    format: "jeu de cartes – type 7 familles", // [cite: 67]
    price: "17 euros TTC", // [cite: 122]
    helloAssoLink: "https://www.helloasso.com/associations/atfal/boutiques/jeux-de-sensibilisation-a-l-autisme/widget", // [cite: 125]
    description: "Un jeu simple et accessible pour découvrir différents profils d’enfants, dont des enfants avec des besoins spécifiques.", // [cite: 68]
    listIntro: "Chaque famille met en lumière :", // [cite: 69]
    list: [
      "des forces", // [cite: 70]
      "des particularités", // [cite: 71]
      "des façons différentes d’apprendre et d’interagir" // [cite: 72]
    ],
    objectives: [
      "Normaliser la diversité", // [cite: 74]
      "Valoriser les singularités", // [cite: 75]
      "Initier les discussions en classe ou en famille" // [cite: 76]
    ],
    difference: "Un outil léger, rapide à mettre en place, idéal en introduction à un travail plus approfondi sur l’inclusion.", // [cite: 77]
    availability: "Disponible à la commande pour écoles, centres de loisirs et familles.", // [cite: 78]
    btnText: "Découvrir",
    isTool: true,

    // NOUVEAUX CHAMPS MEDIAS
    image: "/Photo jeu de 7 familles.png", // 
    videoType: "local", // Indique qu'il faut un lecteur vidéo classique
    videoUrl: "/video - jeu de 7 familles.mov" // Chemin vers ton fichier mp4 
  },
  {
    id: "ateliers-autisme",
    tag: "FORMATION",
    tagColor: "text-teal-600 bg-teal-100",
    title: "Ateliers d’acculturation à l’autisme", // [cite: 80]
    subtitle: "Comprendre pour mieux inclure", // [cite: 81]
    public: "enseignants, animateurs, équipes éducatives, structures périscolaires", // [cite: 83, 84, 85, 86]
    format: "mises en situation, études de cas, outils concrets, temps d’échange", // [cite: 93, 94, 95, 96]
    description: "Nos ateliers permettent aux professionnels de :", // [cite: 87]
    listIntro: "Objectifs de l'atelier :",
    list: [
      "Comprendre le spectre de l’autisme", // [cite: 88]
      "Identifier les besoins spécifiques", // [cite: 89]
      "Adapter leurs pratiques pédagogiques", // [cite: 90]
      "Construire des environnements inclusifs" // [cite: 91]
    ],
    objectives: [],
    btnText: "Nous contacter",
    isTool: false,

    // NOUVEAUX CHAMPS MEDIAS
    image: "/assets/images/atelier-autisme.jpg", // [cite: 97]
    videoType: null, // Pas de vidéo pour l'instant
    videoUrl: null
  },
  {
    id: "ateliers-jeu",
    tag: "FORMATION",
    tagColor: "text-orange-600 bg-orange-100",
    title: "Ateliers d’acculturation au jeu", // [cite: 98]
    subtitle: "Utiliser le jeu comme levier pédagogique", // [cite: 99]
    public: "professionnels de l’éducation, animateurs, formateurs, structures associatives", // [cite: 101, 102, 103, 104]
    format: "Atelier interactif et mise en pratique",
    description: "Ces ateliers permettent d’apprendre à :", // [cite: 105]
    listIntro: "Programme de la formation :",
    list: [
      "Utiliser Katy Pique de manière autonome", // [cite: 106]
      "Animer une séance ludopédagogique", // [cite: 107]
      "Structurer un débrief pédagogique", // [cite: 108]
      "Transformer un jeu en outil d’apprentissage" // [cite: 109]
    ],
    objectives: [
      "Rendre les équipes autonomes dans l’utilisation du jeu comme outil d’inclusion." // [cite: 110]
    ],
    btnText: "Nous contacter",
    isTool: false,

    // NOUVEAUX CHAMPS MEDIAS
    image: "/assets/images/atelier-jeu.jpg", // [cite: 111]
    videoType: null,
    videoUrl: null
  }
];