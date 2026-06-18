// ============================================================
//  CARTE — initialisation, marqueurs, panneau détail
// ============================================================

const map = L.map('map').setView([46.197, -1.415], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19
}).addTo(map);

// --- Icônes : pin composteur, même forme, couleur différente ---

function creerIconePin(couleur) {
  const html = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="38" viewBox="0 0 30 38">
    <path d="M15 1C7.82 1 2 6.82 2 14C2 22 15 37 15 37C15 37 28 22 28 14C28 6.82 22.18 1 15 1Z"
          fill="${couleur}" stroke="white" stroke-width="1.5"/>
    <g transform="translate(15,13) scale(0.48) translate(-12,-12)"
       stroke="white" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect x="4" y="9" width="16" height="12" rx="1"/>
      <path d="M3 9h18"/>
      <path d="M9 9V6h6v3"/>
      <path d="M7 13h10"/>
      <path d="M7 17h10"/>
    </g>
  </svg>`;
  return L.divIcon({
    html,
    className: '',
    iconSize: [30, 38],
    iconAnchor: [15, 38],
    popupAnchor: [0, -40]
  });
}

const iconeCollectif  = creerIconePin('#2d8a4e');
const iconeDecheterie = creerIconePin('#d85a30');

// --- Layers séparés pour les filtres ---
const layerCollectifs  = L.layerGroup().addTo(map);
const layerDecheteries = L.layerGroup().addTo(map);

const markersCollectifs  = [];
const markersDecheteries = [];

// ============================================================
//  PANNEAU DE DÉTAIL — ouvert au clic sur un marqueur ou une carte
// ============================================================
const detailPanel   = document.getElementById('detail-panel');
const detailContent = document.getElementById('detail-content');

function ouvrirDetail(item, type) {
  const estCollectif = type === 'collectif';
  const couleur = estCollectif ? '#7ed99a' : '#f0a583';
  const label   = estCollectif ? 'Composteur collectif' : 'Composteur grutable';

  let html = `
    <div class="flex items-center gap-2 mb-1">
      <span class="w-3 h-3 rounded-full shrink-0" style="background:${couleur}"></span>
      <span class="text-xs font-semibold uppercase tracking-wide" style="color:${couleur}">${label}</span>
    </div>
    <h3 class="text-xl font-semibold text-white mt-2">${item.commune}</h3>
    <p class="text-sm text-slate-300 mt-2 leading-relaxed">${item.lieu}</p>
  `;

  if (estCollectif) {
    html += `
      <div class="mt-4 pt-4 border-t border-white/10 space-y-3 text-sm">
        <div>
          <span class="block text-xs font-semibold uppercase tracking-wide text-slate-400">Accès</span>
          <span class="block text-slate-200 mt-0.5">${item.ouverture}</span>
        </div>
        <div>
          <span class="block text-xs font-semibold uppercase tracking-wide text-slate-400">Installé par</span>
          <span class="block text-slate-200 mt-0.5">${item.installePar === 'Mairie' ? 'La commune' : 'Communauté de communes'}</span>
        </div>
        ${item.inauguration ? `
        <div>
          <span class="block text-xs font-semibold uppercase tracking-wide text-slate-400">Date d'inauguration</span>
          <span class="block text-slate-200 mt-0.5">${item.inauguration}</span>
        </div>` : ''}
      </div>
    `;

    if (item.contact && (item.contact.nom || item.contact.email)) {
      html += `
        <div class="mt-4 pt-4 border-t border-white/10">
          <span class="block text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Contact référent</span>
          <div class="bg-white/5 rounded-lg p-3 text-sm">
            <p class="font-medium text-white">${item.contact.nom}</p>
            <p class="text-slate-400 text-xs mt-0.5">${item.contact.role}</p>
            ${item.contact.tel ? `<p class="text-slate-300 text-xs mt-2">📞 ${item.contact.tel}</p>` : ''}
            ${item.contact.email ? `<p class="text-slate-300 text-xs mt-1">✉️ ${item.contact.email}</p>` : ''}
          </div>
        </div>
      `;
    }

    if (item.derniereAction) {
      html += `
        <div class="mt-4 pt-4 border-t border-white/10">
          <span class="block text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Dernier suivi</span>
          <div class="bg-white/5 rounded-lg p-3 text-sm">
            <p class="text-xs text-slate-400">${item.derniereAction.date}</p>
            <p class="font-medium text-white mt-1">${item.derniereAction.action}</p>
            ${item.derniereAction.commentaire ? `<p class="text-slate-300 text-xs mt-1.5 leading-relaxed">${item.derniereAction.commentaire}</p>` : ''}
          </div>
        </div>
      `;
    }
  } else {
    html += `
      <div class="mt-4 pt-4 border-t border-white/10">
        <span class="text-xs font-semibold uppercase tracking-wide text-slate-400">Capacité</span>
        <p class="text-sm text-slate-200 font-medium mt-1">${item.capacite}</p>
      </div>
    `;
  }

  html += `
    <div class="mt-4 pt-4 border-t border-white/10 text-xs text-slate-500 font-mono">
      ${item.lat.toFixed(6)}, ${item.lng.toFixed(6)}
    </div>
  `;

  detailContent.innerHTML = html;
  detailPanel.classList.add('open');
}

document.getElementById('btn-detail-close').addEventListener('click', () => {
  detailPanel.classList.remove('open');
});

// --- Placement des composteurs collectifs ---
COMPOSTEURS_COLLECTIFS.forEach(c => {
  const marker = L.marker([c.lat, c.lng], { icon: iconeCollectif }).addTo(layerCollectifs);
  marker.on('click', () => {
    map.panTo([c.lat, c.lng]);
    ouvrirDetail(c, 'collectif');
  });
  markersCollectifs.push(marker);
});

// --- Placement des composteurs grutables ---
COMPOSTEURS_DECHETERIES.forEach(d => {
  const marker = L.marker([d.lat, d.lng], { icon: iconeDecheterie }).addTo(layerDecheteries);
  marker.on('click', () => {
    map.panTo([d.lat, d.lng]);
    ouvrirDetail(d, 'decheterie');
  });
  markersDecheteries.push(marker);
});

// --- Boutons toggle filtres ---
function toggleLayer(layer, btn) {
  if (map.hasLayer(layer)) {
    map.removeLayer(layer);
    btn.classList.add('opacity-50', 'grayscale');
  } else {
    map.addLayer(layer);
    btn.classList.remove('opacity-50', 'grayscale');
  }
}

document.getElementById('btn-collectifs').addEventListener('click', function () {
  toggleLayer(layerCollectifs, this);
});

document.getElementById('btn-decheteries').addEventListener('click', function () {
  toggleLayer(layerDecheteries, this);
});
