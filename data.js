// ============================================================
//  DONNÉES — Composteurs de l'Île de Ré
//  Source : tableau_de_suivi_composteur_collectif.xlsx
//  Note : contacts bénévoles exclus (données personnelles),
//         seuls les contacts officiels (agents/élus) sont repris.
// ============================================================

// Composteurs collectifs des communes
const COMPOSTEURS_COLLECTIFS = [
  {
    lat: 46.147261, lng: -1.311089,
    commune: "Sainte-Marie-de-Ré",
    lieu: "Parking des Jaulaines, près du 7 rue des Jaulaines",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert au public",
    inauguration: "16/06/2023",
    contact: { nom: "Alexandra Mudet", role: "Assistante des Services Techniques", tel: "06.80.51.38.42", email: "ctm@saintemariedere.fr" },
    derniereAction: { date: "31/10 et 01/11/2025", action: "Distribution de compost", commentaire: "1er bac de maturation vidé, presque tout un bac supplémentaire" }
  },
  {
    lat: 46.157112, lng: -1.334133,
    commune: "Sainte-Marie-de-Ré",
    lieu: "Parking rue de la Rampe, près du 32 rue de la Rampe",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert au public",
    inauguration: "03/07/2024",
    contact: { nom: "Alexandra Mudet", role: "Assistante des Services Techniques", tel: "06.80.51.38.42", email: "ctm@saintemariedere.fr" },
    derniereAction: { date: "17/06/2026", action: "Fermeture temporaire", commentaire: "Plus de bénévoles disponibles" }
  },
  {
    lat: 46.160074, lng: -1.277351,
    commune: "Rivedoux-Plage",
    lieu: "Parking des Tamaris, près du 5 rue du Comte d'Hastrel",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert au public",
    inauguration: "06/06/2024",
    contact: { nom: "Christophe Dumas", role: "DGS", tel: "06.80.51.38.42", email: "dst@rivedoux17.fr" },
    derniereAction: { date: "2025", action: "Changement de bac", commentaire: "" }
  },
  {
    lat: 46.209055, lng: -1.521304,
    commune: "Ars-en-Ré",
    lieu: "Parking en face du 58 rue d'Angleterre",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert au public",
    inauguration: "05/06/2025",
    contact: { nom: "Dan Papot", role: "DGS", tel: "", email: "dgs@arsenre.fr" },
    derniereAction: { date: "06/2026", action: "Distribution de compost", commentaire: "6 personnes présentes. Communication non faite au niveau de la mairie" }
  },
  {
    lat: 46.207329, lng: -1.511141,
    commune: "Ars-en-Ré",
    lieu: "Parking, rue de la Mission",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert au public",
    inauguration: null,
    contact: { nom: "Dan Papot", role: "DGS", tel: "", email: "dgs@arsenre.fr" },
    derniereAction: null
  },
  {
    lat: 46.19012, lng: -1.38960,
    commune: "Le Bois-Plage-en-Ré",
    lieu: "Jardin pédagogique, impasse du Meunier",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert aux heures d'ouverture du jardin",
    inauguration: null,
    contact: { nom: "David Guibert", role: "Responsable jardin pédagogique", tel: "", email: "david.guibert@leboisplage.fr" },
    derniereAction: null
  },
  {
    lat: 46.188653, lng: -1.390330,
    commune: "Le Bois-Plage-en-Ré",
    lieu: "Parking de la Graine",
    nb: 1, installePar: "Mairie",
    ouverture: "Ouvert au public",
    inauguration: null,
    contact: { nom: "Quentin Hedja", role: "Responsable développement durable", tel: "", email: "quentin.hejda@leboisplage.fr" },
    derniereAction: null
  },
  {
    lat: 46.183137, lng: -1.391968,
    commune: "Le Bois-Plage-en-Ré",
    lieu: "Rue des Barjottes",
    nb: 1, installePar: "Mairie",
    ouverture: "Ouvert au public",
    inauguration: null,
    contact: { nom: "Quentin Hedja", role: "Responsable développement durable", tel: "", email: "quentin.hejda@leboisplage.fr" },
    derniereAction: null
  },
  {
    lat: 46.200264, lng: -1.426400,
    commune: "La Couarde-sur-Mer",
    lieu: "Site des jardins familiaux, près du parking du Goisil",
    nb: 1, installePar: "CDC",
    ouverture: "Seulement pour les jardiniers",
    inauguration: "03/06/2023",
    contact: { nom: "Michaël Mariaud", role: "DST", tel: "06.29.91.07.16", email: "technique@lacouardesurmer.fr" },
    derniereAction: null
  },
  {
    lat: 46.181101, lng: -1.326431,
    commune: "La Flotte",
    lieu: "Rue des Bois — Verger communal",
    nb: 1, installePar: "CDC",
    ouverture: "Ouvert au public",
    inauguration: null,
    contact: { nom: "Louis Audoin", role: "DST", tel: "", email: "dst@laflotte.fr" },
    derniereAction: null
  },
];

// Composteurs grutables en déchèterie
const COMPOSTEURS_DECHETERIES = [
  {
    lat: 46.21580, lng: -1.53120,
    commune: "Ars-en-Ré",
    lieu: "Déchèterie d'Ars-en-Ré, Route de Saint-Clément",
    capacite: "Grand volume"
  },
  {
    lat: 46.19028, lng: -1.36909,
    commune: "Le Bois-Plage-en-Ré",
    lieu: "Déchèterie du Bois-Plage, La Croix Blanche — Le Morinand",
    capacite: "Grand volume"
  },
  {
    lat: 46.15855, lng: -1.31759,
    commune: "Sainte-Marie-de-Ré",
    lieu: "Déchèterie de Sainte-Marie-de-Ré",
    capacite: "Grand volume"
  },
  {
    lat: 46.22070, lng: -1.44742,
    commune: "Loix",
    lieu: "Déchèterie de Loix, Chemin de la Petite Tonille",
    capacite: "Grand volume"
  },
  {
    lat: 46.244991, lng: -1.514311,
    commune: "Les Portes-en-Ré",
    lieu: "Déchèterie des Portes-en-Ré, Le Marais du Pas Thomas",
    capacite: "Grand volume"
  },
];
