# Composteurs — Île de Ré

Carte interactive des composteurs de la Communauté de communes de l'Île de Ré.

## Lancer le projet

Ouvrir **`composteurs.html`** directement dans un navigateur.
Aucune installation requise (Tailwind CSS et Leaflet sont chargés via CDN).

## Fonctionnalités

- Carte OpenStreetMap avec marqueurs pour les composteurs collectifs (vert) et les composteurs grutables en déchèterie (orange)
- Filtres pour afficher/masquer chaque type
- Panneau latéral listant tous les sites, cliquables pour centrer la carte
- Export PDF en un clic

## Modifier les données

Toutes les coordonnées GPS et infos sont dans **`data.js`**.

### Composteurs collectifs
```js
const COMPOSTEURS_COLLECTIFS = [
  { lat: 46.147261, lng: -1.311089, commune: "Sainte-Marie-de-Ré", lieu: "...", nb: 1, installePar: "CDC" },
  // ajouter une ligne par composteur
];
```

### Composteurs grutables (déchèteries)
```js
const COMPOSTEURS_DECHETERIES = [
  { lat: 46.21580, lng: -1.53120, commune: "Ars-en-Ré", lieu: "...", capacite: "Grand volume" },
  // ajouter une ligne par déchèterie
];
```

## Structure du projet
```
composteurs-ile-de-re/
├── composteurs.html   → page principale (fichier à ouvrir)
├── map.js             → carte, marqueurs, sidebar
├── data.js            → coordonnées GPS (à modifier)
├── export.js          → génération de l'export PDF
├── print.html          → page utilisée pour l'export PDF
└── README.md           → ce fichier
```
