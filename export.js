// ============================================================
//  EXPORT PDF — Geoapify Static Maps (POST) + jsPDF
//  POST utilisé pour éviter la limite de longueur d'URL
// ============================================================

const GEOAPIFY_KEY = '3a32945cd5ca4576ae9b2a85b07a178f';

async function exportPDF() {
  const btn = document.getElementById('btn-pdf');
  const labelOriginal = btn.innerHTML;
  btn.innerHTML = '⏳ Chargement carte...';
  btn.disabled = true;

  try {
    // ── Construire les marqueurs ──
    // Format Geoapify : "lonlat:LNG,LAT;color:%23COULEUR;size:medium;type:circle"
    // Séparés par | dans l'URL GET ou tableau en POST

    const markersCollectifs = COMPOSTEURS_COLLECTIFS.map(c =>
      `lonlat:${c.lng},${c.lat};color:%232d8a4e;size:medium;type:circle`
    );

    const markersDecheteries = COMPOSTEURS_DECHETERIES.map(d =>
      `lonlat:${d.lng},${d.lat};color:%23d85a30;size:medium;type:circle`
    );

    const allMarkers = [...markersCollectifs, ...markersDecheteries].join('|');

    // ── Appel GET avec markers séparés par | ──
    const url = 'https://maps.geoapify.com/v1/staticmap'
      + '?style=osm-bright'
      + '&width=1754&height=986'
      + '&center=lonlat:-1.43,46.195'
      + '&zoom=11'
      + '&scaleFactor=1'
      + '&marker=' + allMarkers
      + '&apiKey=' + GEOAPIFY_KEY;

    const response = await fetch(url);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Geoapify ${response.status} : ${text}`);
    }

    const blob = await response.blob();
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload  = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    // ── Générer le PDF ──
    btn.innerHTML = '⏳ Création PDF...';
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

    const PW     = 297;
    const PH     = 210;
    const HEADER = 12;
    const FOOTER = 10;
    const MAP_Y  = HEADER;
    const MAP_H  = PH - HEADER - FOOTER;

    // Header
    pdf.setFillColor(0, 45, 59);
    pdf.rect(0, 0, PW, HEADER, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9);
    pdf.text("CARTE DES COMPOSTEURS COLLECTIFS DE L'ÎLE DE RÉ", 8, 8);
    const date = new Date().toLocaleDateString('fr-FR', { day:'2-digit', month:'long', year:'numeric' });
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7);
    pdf.setTextColor(172, 226, 172);
    pdf.text('Exporté le ' + date, PW - 8, 8, { align: 'right' });

    // Image carte (pleine largeur)
    pdf.addImage(base64, 'JPEG', 0, MAP_Y, PW, MAP_H);

    // Footer légende
    const FY = PH - FOOTER;
    pdf.setFillColor(172, 226, 172);
    pdf.rect(0, FY, PW, FOOTER, 'F');

    pdf.setFillColor(45, 138, 78);
    pdf.circle(10, FY + FOOTER / 2, 1.8, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(26, 77, 26);
    pdf.text('Composteur collectif (commune)', 13.5, FY + FOOTER / 2 + 0.8);

    pdf.setFillColor(216, 90, 48);
    pdf.roundedRect(73, FY + FOOTER / 2 - 1.8, 3.6, 3.6, 0.5, 0.5, 'F');
    pdf.setTextColor(120, 45, 15);
    pdf.text('Composteur grutage (déchèterie)', 78, FY + FOOTER / 2 + 0.8);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);
    pdf.setTextColor(60, 90, 60);
    pdf.text('© OpenStreetMap contributors — Geoapify', PW - 8, FY + FOOTER / 2 + 0.8, { align: 'right' });

    pdf.save('composteurs-ile-de-re.pdf');

  } catch (err) {
    console.error('Erreur export PDF :', err);
    alert('Erreur : ' + err.message);
  } finally {
    btn.innerHTML = labelOriginal;
    btn.disabled = false;
  }
}
