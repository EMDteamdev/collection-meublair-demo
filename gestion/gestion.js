(() => {
  const CLE = 'meublair-crm-v1', WEB = 'meublair-web';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ETAPES = [['À rappeler', '#e3a857'], ['Prix envoyé', '#8fb8e8'], ['Commande confirmée', '#c9a6e8'], ['En fabrication', '#ff8d73'], ['Livré', '#7fc98a']];
  const h = n => Date.now() - n * 3600e3;
  // Données fictives de démonstration (noms, numéros et montants inventés)
  const depart = () => ({
    demandes: [
      { id: 'd1', date: h(2), nom: 'Mélanie Vachon', entreprise: '', tel: '418 555-0142', courriel: 'm.vachon@exemple.ca', ville: 'Sainte-Marie', vehicule: 'Cadillac #600', img: 'p-cadillac-toit.png', travaux: ['Avec toit', 'Quantité : 1', 'Ma cour'], note: '', statut: 'Nouvelle' },
      { id: 'd2', date: h(6), nom: 'Jardins du Lac', entreprise: 'Centre de jardin', tel: '418 555-0177', courriel: 'achats@exemple.ca', ville: 'Lac-Etchemin', vehicule: 'Adirondack #700', img: 'p-adirondack.png', travaux: ['Quantité : 3 ou plus', 'Mon commerce'], note: '', statut: 'Nouvelle' },
      { id: 'd3', date: h(27), nom: 'Denis Poulin', entreprise: '', tel: '418 555-0109', courriel: '', ville: 'Beauceville', vehicule: 'Balançoire suspendue #410', img: 'p-suspendue-toit.png', travaux: ['Sans toit', 'Quantité : 1', 'Un cadeau'], note: '', statut: 'Rappelée' },
      { id: 'd4', date: h(52), nom: 'Camping des Érables', entreprise: 'Camping', tel: '418 555-0188', courriel: 'info@exemple.ca', ville: 'Saint-Georges', vehicule: 'Table à parterre #721', img: 'p-pique-nique.png', travaux: ['Quantité : 3 ou plus', 'Mon commerce'], note: '', statut: 'Pipeline' },
      { id: 'd5', date: h(98), nom: 'Lucie Rodrigue', entreprise: '', tel: '418 555-0155', courriel: 'lucie.r@exemple.ca', ville: 'Vallée-Jonction', vehicule: 'Table ovale et 4 chaises #724', img: 'p-table-ovale.png', travaux: ['Quantité : 1', 'Ma cour'], note: '', statut: 'Pipeline' }
    ],
    cartes: [
      { id: 'c1', nom: 'Camping des Érables', entreprise: 'Camping', vehicule: 'Table à parterre #721', travaux: '6 unités', montant: 0, etape: 0, image: '../commun/img/p-pique-nique.png' },
      { id: 'c2', nom: 'Lucie Rodrigue', entreprise: '', vehicule: 'Table ovale et 4 chaises #724', travaux: '1 ensemble', montant: 1450, etape: 1, image: '../commun/img/p-table-ovale.png' },
      { id: 'c3', nom: 'Quincaillerie Fecteau', entreprise: 'Détaillant', vehicule: 'Adirondack #700', travaux: '24 chaises', montant: 5280, etape: 1, image: '../commun/img/p-adirondack.png' },
      { id: 'c4', nom: 'Marc Giguère', entreprise: '', vehicule: 'Deluxe #500', travaux: 'Avec toit', montant: 2150, etape: 2, image: '../commun/img/p-deluxe.png' },
      { id: 'c5', nom: 'Résidence du Coteau', entreprise: 'Résidence pour aînés', vehicule: 'Banc sur billes #400', travaux: '4 bancs avec toit', montant: 3960, etape: 3, image: '../commun/img/p-banc-toit.png' },
      { id: 'c6', nom: 'Sylvie Lessard', entreprise: '', vehicule: 'Confort #375', travaux: 'Toit pointu', montant: 1890, etape: 3, image: '../commun/img/p-confort.png' },
      { id: 'c7', nom: 'Pépinière du Rang', entreprise: 'Détaillant', vehicule: 'Boîtes à fleurs #708', travaux: '30 ensembles', montant: 2700, etape: 4, image: '../commun/img/p-boites-fleurs.png' }
    ]
  });
  let d;
  try { d = JSON.parse(localStorage.getItem(CLE)) || depart(); } catch { d = depart(); }
  // Demandes venues du vrai formulaire du site (même navigateur)
  try {
    const web = JSON.parse(localStorage.getItem(WEB) || '[]');
    web.forEach(w => { if (!d.demandes.some(x => x.id === w.id)) d.demandes.unshift({ ...w, statut: 'Nouvelle', duSite: true }); });
  } catch {}
  const sauve = () => { try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {} };
  sauve();
  const argent = n => n.toLocaleString('fr-CA') + ' $';
  const quand = t => { const m = Math.round((Date.now() - t) / 60e3); return m < 2 ? "à l'instant" : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toast = m => { const t = $('[data-toast]'); t.textContent = m; t.classList.add('vu'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('vu'), 2200); };
  const vig = (x, cls = 'vig') => x.img ? `<img class="${cls}" src="../commun/img/${esc(x.img)}" alt="">` : (cls === 'vig' ? '<span class="vig"></span>' : '');
  const badge = () => { const n = d.demandes.filter(x => x.statut === 'Nouvelle').length; $$('[data-badge]').forEach(b => { b.textContent = n; b.hidden = !n; }); };
  $('[data-reset]').addEventListener('click', () => { localStorage.removeItem(CLE); localStorage.removeItem(WEB); location.reload(); });

  const fiche = $('[data-fiche]'), voile = $('[data-voile]');
  const ferme = () => { fiche.hidden = voile.hidden = true; };
  voile.addEventListener('click', ferme);
  addEventListener('keydown', e => e.key === 'Escape' && ferme());

  /* ---------- Demandes ---------- */
  if (document.body.dataset.page === 'demandes') {
    let filtre = 'Toutes';
    const rendu = () => {
      const sem = d.demandes.filter(x => Date.now() - x.date < 7 * 864e5).length;
      const n = s => d.demandes.filter(x => x.statut === s).length;
      $('[data-chiffres]').innerHTML = [[n('Nouvelle'), 'nouvelles à traiter'], [sem, 'reçues cette semaine'], [n('Rappelée'), 'clients rappelés'], [n('Pipeline'), 'passées au pipeline']].map(c => `<div class="chiffre"><b>${c[0]}</b><span>${c[1]}</span></div>`).join('');
      $('[data-filtres]').innerHTML = ['Toutes', 'Nouvelle', 'Rappelée', 'Pipeline', 'Archivée'].map(f => `<button role="tab" aria-selected="${f === filtre}" data-f="${f}">${f === 'Toutes' ? 'Toutes' : f === 'Pipeline' ? 'Au pipeline' : f + 's'}</button>`).join('');
      const l = d.demandes.filter(x => filtre === 'Toutes' ? x.statut !== 'Archivée' : x.statut === filtre).sort((a, b) => b.date - a.date);
      $('[data-liste]').innerHTML = l.length ? l.map(x => `<button class="demande ${x.statut === 'Nouvelle' ? 'nouvelle' : ''}" data-id="${x.id}">
        ${vig(x)}
        <span><strong>${esc(x.nom)}</strong><small>${esc(x.entreprise || 'Particulier')}${x.ville ? ', ' + esc(x.ville) : ''} · ${esc(x.vehicule)}</small></span>
        <span class="travaux">${x.travaux.map(t => `<i class="tag" style="font-style:normal">${esc(t)}</i>`).join('')}</span>
        <span class="etat ${x.statut}">${x.statut === 'Pipeline' ? 'Au pipeline' : x.statut}</span>
        <span class="quand">${quand(x.date)}</span></button>`).join('') : '<div class="vide">Aucune demande dans cette vue.</div>';
      badge();
    };
    const ouvre = id => {
      const x = d.demandes.find(y => y.id === id); if (!x) return;
      fiche.innerHTML = `<button class="x" aria-label="Fermer">×</button>
        <h2>${esc(x.nom)}</h2><p class="sous">${esc(x.entreprise || 'Particulier')} · reçue ${quand(x.date)}${x.duSite ? ' · depuis le formulaire du site' : ''}</p>
        ${vig(x, 'grand')}
        <dl><div><dt>Meuble</dt><dd>${esc(x.vehicule)}</dd></div><div><dt>Options</dt><dd>${esc(x.travaux.join(', '))}</dd></div><div><dt>Ville</dt><dd>${esc(x.ville || '—')}</dd></div></dl>
        <dl style="margin-top:0">
        <div><dt>Téléphone</dt><dd>${esc(x.tel)}</dd></div><div><dt>Courriel</dt><dd>${esc(x.courriel || '—')}</dd></div>
        <div><dt>Statut</dt><dd><span class="etat ${x.statut}">${x.statut === 'Pipeline' ? 'Au pipeline' : x.statut}</span></dd></div></dl>
        <div class="actions">
          <a class="btn or" href="tel:${esc(x.tel.replace(/\D/g, ''))}" data-a="Rappelée">Appeler ${esc(x.tel)}</a>
          ${x.statut !== 'Pipeline' ? '<button class="btn ligne" data-a="Pipeline">Envoyer au pipeline</button>' : '<a class="btn ligne" href="pipeline.html">Voir dans le pipeline</a>'}
          ${x.statut === 'Nouvelle' ? '<button class="btn ligne" data-a="Rappelée">Marquer comme rappelée</button>' : ''}
          ${x.statut !== 'Archivée' ? '<button class="btn discret" data-a="Archivée">Archiver</button>' : ''}
        </div>`;
      fiche.hidden = voile.hidden = false;
      $('.x', fiche).onclick = ferme; $('.x', fiche).focus();
      $$('[data-photo]', fiche).forEach(b => b.addEventListener('click', () => { const g = $('img.grand', fiche); if (g) { g.src = x.images[+b.dataset.photo]; g.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } $$('[data-photo]', fiche).forEach(o => o.classList.toggle('actif', o === b)); }));
      $$('[data-a]', fiche).forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (a === 'Pipeline' && !d.cartes.some(c => c.src === x.id)) d.cartes.unshift({ id: 'c' + Date.now(), src: x.id, nom: x.nom, entreprise: x.entreprise, vehicule: x.vehicule, travaux: x.travaux.join(', '), montant: 0, etape: 0, image: x.img ? '../commun/img/' + x.img : '' });
        if (!(a === 'Rappelée' && x.statut !== 'Nouvelle')) x.statut = a;
        sauve(); rendu(); ouvre(id);
        toast(a === 'Pipeline' ? 'Ajoutée au pipeline, colonne « À rappeler »' : a === 'Archivée' ? 'Demande archivée' : 'Marquée comme rappelée');
        if (a === 'Archivée') ferme();
      }));
    };
    $('[data-filtres]').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { filtre = b.dataset.f; rendu(); } });
    $('[data-liste]').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) ouvre(b.dataset.id); });
    rendu();
  }

  /* ---------- Pipeline ---------- */
  if (document.body.dataset.page === 'pipeline') {
    const zone = $('[data-colonnes]');
    const bouge = (id, n) => { const c = d.cartes.find(x => x.id === id); if (!c || n < 0 || n > 4 || c.etape === n) return; c.etape = n; sauve(); rendu(); toast(`${c.nom} → ${ETAPES[n][0]}`); };
    const rendu = () => {
      zone.innerHTML = ETAPES.map(([nom, coul], i) => {
        const cs = d.cartes.filter(c => c.etape === i), tot = cs.reduce((s, c) => s + c.montant, 0);
        return `<div class="col" data-col="${i}" style="--coul:${coul}"><header><h2>${nom}</h2><span>${cs.length} · ${argent(tot)}</span></header><div class="barre"></div><div class="cartes">${cs.map(c => `
          <article class="carte" draggable="true" data-id="${c.id}">${c.image ? `<img class="photo-carte" src="${c.image}" alt="" draggable="false">` : ''}<strong>${esc(c.nom)}</strong><small>${esc(c.entreprise || 'Particulier')}</small><small>${esc(c.vehicule)} · ${esc(c.travaux)}</small>
          <div class="pied-c"><span class="montant">${c.montant ? argent(c.montant) : 'Prix à envoyer'}</span><span class="fleches"><button aria-label="Reculer d'une étape" data-m="-1" ${i === 0 ? 'disabled' : ''}>←</button><button aria-label="Avancer d'une étape" data-m="1" ${i === 4 ? 'disabled' : ''}>→</button></span></div></article>`).join('')}</div></div>`;
      }).join('');
      const actif = d.cartes.filter(c => c.etape < 4).reduce((s, c) => s + c.montant, 0);
      $('[data-total]').innerHTML = `<b>${argent(actif)}</b>en cours, ${d.cartes.filter(c => c.etape < 4).length} dossiers`;
      badge();
    };
    zone.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const c = d.cartes.find(x => x.id === b.closest('.carte').dataset.id); bouge(c.id, c.etape + +b.dataset.m); });
    let enMain = null;
    zone.addEventListener('dragstart', e => { const c = e.target.closest('.carte'); if (!c) return; enMain = c.dataset.id; c.classList.add('glisse'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', enMain); });
    zone.addEventListener('dragend', () => { enMain = null; $$('.cible,.glisse', zone).forEach(x => x.classList.remove('cible', 'glisse')); });
    zone.addEventListener('dragover', e => { const col = e.target.closest('.col'); if (!col || !enMain) return; e.preventDefault(); $$('.cible', zone).forEach(x => x !== col && x.classList.remove('cible')); col.classList.add('cible'); });
    zone.addEventListener('drop', e => { const col = e.target.closest('.col'); if (!col || !enMain) return; e.preventDefault(); bouge(enMain, +col.dataset.col); });
    rendu();
  }
})();
