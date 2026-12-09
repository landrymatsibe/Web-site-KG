/* ============================================================
   CONTENU MODIFIABLE : changez ici vos numéros, prix et créations.
   ============================================================ */
window.KG = {
  whatsapp: "237641114903",
  phoneDisplay: "+237 6 41 11 49 03",
  adminUrl: "",                       // ex. "https://.../admin.html" pour afficher le lien en pied de page

  demo: { n1: "Amélie", n2: "Nathan", month: 12, day: 18 },

  // Photos de la démonstration (facultatif), ex. ["assets/photos/1.jpg", "assets/photos/2.jpg"]
  demoPhotos: [],

  // Créations réelles. Ajoutez image: "assets/creations/nom.jpg" pour montrer une capture dans l'enveloppe.
  creations: [
    { a: "Ide",    b: "Juste",  tone: "grenat", note: { fr: "Invitation digitale", en: "Digital invitation" }, url: "https://ghislainwedding.online/invitation/ide-et-juste?v=de2a14b5" },
    { a: "Audrey", b: "Cédric", tone: "indigo", note: { fr: "Invitation digitale", en: "Digital invitation" }, url: "https://ghislainwedding.online/invitation/audrey-et-cedric?v=4e2291d3" },
    { a: "Sandra", b: "Jason",  tone: "sauge",  note: { fr: "Invitation digitale", en: "Digital invitation" }, url: "https://ghislainwedding.online/invitation/sandra-et-jason" },
    { a: "Raïssa", b: "Gilles", tone: "rose",   note: { fr: "Invitation digitale", en: "Digital invitation" }, url: "https://ghislainwedding.online/invitation/raissa-et-gilles?v=2423c464" },
    { a: "Ide",    b: "Juste",  tone: "encre",  note: { fr: "Deuxième création", en: "Second design" },        url: "https://ghislainwedding.online/invitation/ide-juste?v=bc9899a8" }
  ],

  plans: [
    { id: "pdf",   price: 7000,  tag: { fr: "Essentiel",  en: "Essential" },  name: { fr: "Invitation PDF",       en: "PDF invitation" },       desc: { fr: "Une invitation élégante, prête à être partagée.", en: "An elegant invitation, ready to share." } },
    { id: "digi",  price: 15000, tag: { fr: "Digital",    en: "Digital" },    name: { fr: "Invitation digitale",  en: "Digital invitation" },   desc: { fr: "Un mini-site interactif pour partager les informations du mariage.", en: "An interactive mini-site to share your wedding details." } },
    { id: "anim",  price: 25000, tag: { fr: "Expérience", en: "Experience" }, name: { fr: "Invitation animée",    en: "Animated invitation" },  desc: { fr: "Une présentation animée et immersive de votre célébration.", en: "An animated, immersive presentation of your celebration." } },
    { id: "full",  price: 45000, featured: true, tag: { fr: "Signature", en: "Signature" }, name: { fr: "Pack digital complet", en: "Complete digital pack" }, desc: { fr: "Une expérience complète avec QR code et fonctionnalités avancées.", en: "A complete experience with QR code and advanced features." } }
  ],

  ribbon: {
    fr: ["Invitations digitales", "Invitations animées", "Billets personnalisés", "QR codes à l’entrée", "Plans de table", "Filtres Snapchat", "Papeterie de mariage"],
    en: ["Digital invitations", "Animated invitations", "Custom tickets", "QR check-in", "Table plans", "Snapchat filters", "Wedding stationery"]
  }
};
