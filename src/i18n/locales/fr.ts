import { at } from "../config";
import type { Dict } from "../types";

const ONE = "L'attention est la nouvelle monnaie.";
const TWO = " Nous créons des vidéos qui la méritent.";

const fr: Dict = {
  meta: {
    home: {
      title: "Afolayan O. Jason | Vidéo, motion design et contenu pour les marques",
      description:
        "Vidéos de lancement, publicités UGC par IA, motion design et récits de marque, ainsi que des articles, des publications sociales et des textes marketing.",
    },
    about: {
      title: "À propos | Afolayan O. Jason",
      description:
        "Jason dirige un studio vidéo spécialisé dans les vidéos de lancement, les formats courts et les histoires de marque, et rédige les articles, publications et textes marketing qui les accompagnent.",
    },
    quote: {
      title: "Demander un devis | Afolayan O. Jason",
      description: "Décrivez votre projet en quatre étapes rapides et recevez un devis sur mesure sous 24 heures.",
    },
    blog: {
      title: "Blog | Afolayan O. Jason",
      description: "Vidéo, motion et contenu : notre façon de penser, ce que nous créons et ce que nous apprenons.",
    },
  },
  nav: { home: "Accueil", projects: "Projets", blog: "Blog", contact: "Contact", workWithUs: "Démarrer un projet", language: "Langue", menu: "Menu" },
  hero: {
    title: "Du script au lancement, nous créons du contenu qui se fait remarquer.",
    sub: "Vidéo, motion et contenu pour les réseaux sociaux, au service des marques.",
    primary: "Démarrer un projet",
    secondary: "Voir nos réalisations",
  },
  idea: {
    label: "L'idée",
    lineOne: ONE,
    lineTwo: TWO,
    flicker: [at(ONE, "est", 1), at(ONE, "nouvelle", 4), at(ONE, "nouvelle", 7), at(ONE, "monnaie", 0)],
    body:
      "Chaque marque se bat pour les mêmes quelques secondes. Nous réalisons des vidéos qui les gagnent : une idée claire dès le premier instant, un mouvement dont chaque geste a une raison d'être, et un son qui retient l'attention jusqu'à l'appel à l'action. Du premier script au montage final, chaque choix vise à retenir l'attention et à pousser à l'action.",
    points: [
      { title: "L'histoire d'abord", text: "Nous partons du script, pas des effets. Quand l'idée est claire, le mouvement a quelque chose à dire." },
      { title: "Pensé pour le fil d'actualité", text: "Monté pour TikTok, Reels, Shorts et la publicité, et conçu pour se lire sur mobile, même sans le son." },
      {
        title: "De A à Z",
        text: "Script, motion, montage et livraison au même endroit, avec les articles et publications qui vont avec, pour que rien ne se perde entre deux étapes.",
      },
    ],
  },
  work: {
    title: "Réalisations choisies",
    sub: "Chaque catégorie. Chaque format. Chaque résultat.",
    all: "Tout",
    tabs: ["Motion design", "Vidéos longues", "Contenus courts", "Rendus produits 3D"],
    tabsLabel: "Catégories du portfolio",
    watch: "Regarder",
    more: "Autres réalisations",
  },
  process: {
    title: "Processus",
    sub: "Comment un projet passe de l'idée au lancement.",
    steps: [
      { title: "Brief", text: "Vous partagez le script ou l'idée, votre logo, vos couleurs et polices, le format (9:16 ou 16:9), la durée et l'appel à l'action." },
      { title: "Storyboard et validation", text: "Vous recevez d'abord un plan court ou un storyboard. Rien n'est produit avant votre validation." },
      { title: "Production et livraison", text: "Une animation propre et réfléchie, exportée au bon format pour chaque plateforme où vous publiez." },
    ],
    primary: "Travaillons ensemble",
    secondary: "Voir les projets",
  },
  services: {
    title: "Ce que nous faisons",
    sub: "La vidéo est ce que nous faisons de mieux, et nous écrivons aussi les mots qui l'entourent. Choisissez ce qui correspond à votre projet et recevez un devis sur mesure sous 24 heures.",
    tagMost: "Le plus demandé",
    tagAlso: "Aussi proposé",
    cta: "Demander un devis",
    items: [
      {
        id: "ai-ugc",
        name: "Publicités UGC par IA",
        statement: "Nous créons des publicités verticales pour TikTok, Reels et Shorts dans le style des créateurs de contenu. Nous écrivons l’accroche, montrons votre produit en action avec un avatar IA et ajoutons les sous-titres, le son et les animations au montage.",
        cta: "Demander un devis UGC",
      },
      {
        name: "Vidéos de lancement et de promotion",
        statement: "Nous réalisons les vidéos qui lancent produits et applications : des histoires claires, un motion soigné et un son pensé pour retenir l'attention.",
      },
      {
        name: "Formats courts et publicité",
        statement: "Des vidéos verticales pensées pour le fil sur TikTok, Reels et Shorts, faites pour arrêter le défilement sans ressembler à une pub.",
      },
      {
        name: "Histoires et formats longs",
        statement: "Histoires de fondateurs, vlogs, tutoriels et podcasts, montés pour que les gens restent jusqu'au bout.",
      },
      {
        name: "Rédaction et contenu marketing",
        statement: "Articles de blog, publications pour les réseaux, scripts et textes marketing, écrits avec la voix de votre marque pour que vos mots travaillent autant que votre vidéo.",
      },
    ],
  },
  proof: {
    title: "Des marques de tous les secteurs nous font confiance",
    caption: "Avis clients, affichés dans leur version originale en anglais.",
    platforms: { crypto: "Marque crypto", agency: "Agence", fiverr: "Fiverr", amazon: "Vendeur Amazon" },
  },
  blog: {
    title: "Blog",
    readMore: "Lire la suite",
    viewAll: "Voir tous les articles",
    pageSub: "Vidéo, motion et contenu : notre façon de penser, ce que nous créons et ce que nous apprenons.",
    back: "Retour au blog",
    englishNote: "Cet article est en anglais.",
  },
  cta: {
    title: "Prêt à créer quelque chose de grand ?",
    sub: "Créons quelque chose que votre public n'oubliera pas.",
    button: "Démarrer un projet",
    copyright: "© 2026 Afolayan O. Jason. Certains travaux présentés appartiennent à nos clients et à leurs partenaires.",
  },  footer: {
    tagline: "Vidéo, motion design et contenus sociaux pour les marques, du script au lancement.",
    explore: "Explorer",
    services: "Services",
    contact: "Contact",
    home: "Accueil",
    work: "Travaux choisis",
    about: "À propos",
    blog: "Blog",
    startProject: "Démarrer un projet",
    email: "E-mail",
    terms: "Conditions d'utilisation",
    privacy: "Confidentialité",
  },
  clients: { title: "Les marques pour lesquelles nous avons créé du contenu" },
  legal: { englishNote: "Ce texte juridique n'existe qu'en anglais. La version anglaise fait foi." },

  quote: {
    steps: [
      {
        key: "service",
        title: "De quoi avez-vous besoin ?",
        options: [
          { value: "Launch & Promo Video", label: "Vidéo de lancement et promo" },
          { value: "AI UGC Ads", slug: "ai-ugc", label: "Publicités UGC par IA" },
          { value: "Short-Form & Ads", label: "Formats courts et pub" },
          { value: "Stories & Long-Form", label: "Histoires et formats longs" },
          { value: "Writing & Marketing Content", label: "Rédaction et contenu marketing" },
          { value: "Something Else", label: "Autre chose" },
        ],
      },
      {
        key: "scope",
        title: "Quelle est l'ampleur du projet ?",
        options: [
          { value: "Just one video", label: "Une seule vidéo" },
          { value: "A few videos", label: "Quelques vidéos" },
          { value: "Ongoing monthly content", label: "Contenu mensuel régulier" },
        ],
      },
      {
        key: "timeline",
        title: "Pour quand en avez-vous besoin ?",
        options: [
          { value: "ASAP, it's urgent", label: "Dès que possible, c'est urgent" },
          { value: "2–4 weeks", label: "Dans 2 à 4 semaines" },
          { value: "I'm flexible", label: "Je suis flexible" },
        ],
      },
      {
        key: "budget",
        title: "Quelle est votre fourchette de budget ?",
        subtitle: "Cela nous aide à proposer la bonne offre. Sans engagement.",
        options: [
          { value: "Under $100", label: "Moins de 100 $" },
          { value: "$100–400", label: "100 à 400 $" },
          { value: "$400+", label: "Plus de 400 $" },
          { value: "Not sure yet, let's discuss", label: "Pas encore sûr, discutons-en" },
        ],
      },
    ],
    final: { title: "Où devons-nous envoyer votre devis ?", sub: "Nous vous répondrons sous 24 heures." },
    name: "Nom",
    email: "E-mail",
    notes: "Autre chose à nous dire ?",
    optional: "(facultatif)",
    namePh: "Votre nom",
    notesPh: "Détails du projet, références, délais...",
    send: "Envoyer ma demande de devis",
    sending: "Envoi en cours...",
    fallback: "Si le formulaire ne fonctionne pas, écrivez à",
    stepOf: "Étape {n} sur {total}",
    back: "Retour",
    thanksTitle: "Merci. Votre demande a bien été envoyée.",
    thanksSub: "Nous examinerons vos réponses et reviendrons vers vous sous 24 heures.",
    errFill: "Veuillez renseigner votre nom et votre e-mail.",
    errEmail: "Veuillez saisir une adresse e-mail valide.",
    errSend: "Impossible d'envoyer votre demande. Réessayez ou écrivez à olasubomiafolayan@gmail.com.",
  },
  about: {
    role: "Motion Designer",
    text:
      "Nous sommes dirigés par Jason, un motion designer dont le cœur de métier est la vidéo : vidéos de lancement, formats courts et histoires longues. Nous écrivons aussi des articles de blog, des publications pour les réseaux sociaux et des textes marketing pour les accompagner. Nous travaillons avec des fondateurs, des marques e-commerce et des équipes créatives qui veulent des visuels qui ne se contentent pas d'être beaux. Ils convertissent.",
    skillsTitle: "Outils et compétences",
    stats: [{ label: "Années d'expérience" }, { label: "Projets livrés" }, { label: "Note moyenne" }, { label: "Clients dans le monde" }],
    cta: "Travaillons ensemble",
  },
  notFound: { title: "Oups ! Page introuvable", home: "Retour à l'accueil" },
};

export default fr;
