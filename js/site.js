/* Comportements du site (généré par build.py à partir de maquettes/commun/commun.js) : révélations, bande de photos, demande de prix par étapes.
   La demande de prix est une simulation : rien n'est envoyé. */
(function () {
  var M = window.MEUBLAIR, IMG = 'img/';
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Révélations au défilement */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  document.querySelectorAll('[data-rev]').forEach(function (el, i) {
    if (!io || reduit) { el.classList.add('vu'); return; }
    io.observe(el);
  });

  /* Barre du haut : état après défilement */
  var barre = document.querySelector('[data-barre]');
  if (barre) { var maj = function () { barre.classList.toggle('pleine', window.scrollY > 40); }; maj(); window.addEventListener('scroll', maj, { passive: true }); }

  /* Premier écran : les photos s'enchaînent seules, en fondu enchaîné.
     La nouvelle photo apparaît par-dessus l'ancienne, qui continue son mouvement : aucun saut, aucun passage au noir. */
  document.querySelectorAll('[data-diapo]').forEach(function (zone) {
    var vues = [].slice.call(zone.querySelectorAll('[data-vue]')); if (vues.length < 2) return;
    var i = 0, FONDU = 3200, PAUSE = 6500;
    function adresse(v) { return (v.style.backgroundImage.match(/url\(["']?([^"')]+)/) || [])[1]; }
    function estVideo(v) { return v.tagName === 'VIDEO'; }
    function prete(v) { // image chargée et décodée, ou vidéo prête à jouer, avant de la montrer
      if (v._prete) return v._prete;
      if (estVideo(v)) {
        v._prete = new Promise(function (r) {
          if (v.readyState >= 4) return r();
          v.addEventListener('canplaythrough', r, { once: true }); v.addEventListener('error', r, { once: true });
          v.preload = 'auto'; v.load(); setTimeout(r, 6000);
        });
        return v._prete;
      }
      var im = new Image(); im.src = adresse(v);
      v._prete = im.decode ? im.decode().catch(function () {}) : new Promise(function (r) { im.onload = im.onerror = r; });
      return v._prete;
    }
    function montre(v) { zone.classList.toggle('ambiance-on', estVideo(v)); if (estVideo(v)) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    function duree(v) { return estVideo(v) ? 7400 : PAUSE; }
    vues[0].classList.add('on');
    if (reduit) { zone.classList.toggle('ambiance-on', estVideo(vues[0])); return; }
    montre(vues[0]); prete(vues[1]);
    function suivante() {
      var n = (i + 1) % vues.length, avant = vues[i], apres = vues[n];
      prete(apres).then(function () {
        vues.forEach(function (v) { v.classList.remove('avant'); });
        avant.classList.add('avant'); avant.classList.remove('on');
        apres.classList.add('on'); i = n; montre(apres);
        setTimeout(function () { avant.classList.remove('avant'); if (estVideo(avant)) { avant.pause(); try { avant.currentTime = 0; } catch (e) {} } }, FONDU + 200);
        prete(vues[(n + 1) % vues.length]);
        setTimeout(suivante, duree(apres));
      });
    }
    setTimeout(suivante, duree(vues[0]));
  });

  /* Bande de photos qui défile seule (contenu doublé pour la boucle) */
  document.querySelectorAll('[data-bande]').forEach(function (b) { b.innerHTML += b.innerHTML; });

  /* Vidéo d'ambiance : joue seulement quand elle est visible */
  document.querySelectorAll('video[data-auto]').forEach(function (v) {
    if (reduit) { v.removeAttribute('autoplay'); return; }
    if (!io) { v.play(); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? v.play().catch(function () {}) : v.pause(); }); }, { threshold: 0.2 }).observe(v);
  });

  /* Familles : gabarit commun, style propre à chaque maquette */
  document.querySelectorAll('[data-familles]').forEach(function (zone) {
    zone.innerHTML = M.familles.map(function (f) {
      return '<article class="fam" data-rev>' +
        '<a class="fam-vis" href="' + f.page + '" aria-label="Voir : ' + f.nom + '">' +
          '<img class="fam-photo" src="' + IMG + f.photo + '-m.jpg" alt="" loading="lazy">' +
          '<img class="fam-objet" src="' + IMG + f.img + '" alt="' + f.nom + ' en cèdre" loading="lazy"></a>' +
        '<div class="fam-txt"><h3>' + f.nom + '</h3><p>' + f.phrase + '</p>' +
        '<ul class="fam-mod">' + f.modeles.map(function (m) {
          return '<li><a href="#prix" data-choix="' + f.id + '" data-modele="' + m.id + '">' + m.nom + (m.no ? ' <span>' + m.no + '</span>' : '') + '</a></li>';
        }).join('') + '<li><a class="fam-tout" href="' + f.page + '">Tout voir <span>→</span></a></li></ul></div></article>';
    }).join('');
    zone.querySelectorAll('[data-rev]').forEach(function (el) { io && !reduit ? io.observe(el) : el.classList.add('vu'); });
  });

  /* FAQ */
  document.querySelectorAll('.faq details').forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) document.querySelectorAll('.faq details').forEach(function (o) { if (o !== d) o.open = false; }); });
  });


  /* Carte (Leaflet + OpenStreetMap) */
  (function () { var el = document.getElementById('carte'); if (!el || !window.L) return;
    var c = L.map(el, { scrollWheelZoom: false, dragging: !('ontouchstart' in window), zoomControl: true }).setView([46.325, -70.88], 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© les contributeurs d’OpenStreetMap', maxZoom: 17 }).addTo(c);
    L.marker([46.3089, -70.8786], { icon: L.divIcon({ className: 'repere', html: '<span></span>', iconSize: [26, 26], iconAnchor: [13, 26] }) }).addTo(c).bindTooltip('Saint-Joseph-de-Beauce', { permanent: true, direction: 'top', offset: [0, -26], className: 'repere-nom' });
  })();

  /* Menu : liste « Nos meubles » et tiroir mobile */
  (function () {
    var mb = document.querySelector('[data-menu]');
    if (mb) { var mm = mb.parentNode;
      mb.addEventListener('click', function () { var o = mm.classList.toggle('ouvert'); mb.setAttribute('aria-expanded', o); });
      document.addEventListener('click', function (e) { if (!mm.contains(e.target)) { mm.classList.remove('ouvert'); mb.setAttribute('aria-expanded', 'false'); } });
    }
    var b = document.querySelector('[data-burger]'), t = document.querySelector('[data-tiroir]'); if (!b || !t) return;
    function regle(o) { t.hidden = !o; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); document.documentElement.classList.toggle('menu-ouvert', o); if (o) requestAnimationFrame(function () { t.classList.add('vu'); }); else t.classList.remove('vu'); }
    b.addEventListener('click', function () { regle(t.hidden); });
    t.addEventListener('click', function (e) { if (e.target.closest('a')) regle(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !t.hidden) { regle(false); b.focus(); } });
  })();

  /* Demande de prix par étapes */
  var zone = document.querySelector('[data-prix]'); if (!zone) return;
  var etat = { etape: 0, fam: null, mod: null, toit: null, qte: '1', pour: null };
  var titres = ['Qu’est-ce qui manque dans votre cour?', '', 'Comment le voulez-vous?', 'Où peut-on vous répondre?'];
  function fam() { return M.familles.filter(function (f) { return f.id === etat.fam; })[0]; }
  function mod() { var f = fam(); return f && f.modeles.filter(function (m) { return m.id === etat.mod; })[0]; }
  function tuile(attr, val, img, nom, detail, actif) {
    return '<button type="button" class="tuile' + (actif ? ' actif' : '') + '" ' + attr + '="' + val + '">' +
      (img ? '<img src="' + IMG + img + '" alt="">' : '') + '<strong>' + nom + '</strong>' + (detail ? '<span>' + detail + '</span>' : '') + '</button>';
  }
  function choix(nom, cle, opts) {
    return '<fieldset class="choix"><legend>' + nom + '</legend><div>' + opts.map(function (o) {
      return '<button type="button" class="puce' + (etat[cle] === o ? ' actif' : '') + '" data-set="' + cle + '" data-val="' + o + '">' + o + '</button>';
    }).join('') + '</div></fieldset>';
  }
  function rendre() {
    var f = fam(), m = mod(), h = '';
    var t = etat.etape === 1 && f ? 'Quel modèle de ' + f.nom.toLowerCase().replace('balançoires suspendues et bancs', 'balançoire ou de banc') + '?' : titres[etat.etape];
    if (etat.etape === 0) h = '<div class="tuiles">' + M.familles.map(function (x) { return tuile('data-fam', x.id, x.img, x.nom, '', etat.fam === x.id); }).join('') + '</div>';
    if (etat.etape === 1) h = '<div class="tuiles">' + f.modeles.map(function (x) { return tuile('data-mod', x.id, x.img, x.nom + (x.no ? ' ' + x.no : ''), x.detail, etat.mod === x.id); }).join('') + '</div>';
    if (etat.etape === 2) h = (m && m.toit ? choix('Avec un toit?', 'toit', ['Avec toit', 'Sans toit', 'Je ne sais pas encore']) : '') +
      choix('Combien en voulez-vous?', 'qte', ['1', '2', '3 ou plus']) + choix('C’est pour…', 'pour', ['Ma cour', 'Mon commerce', 'Un cadeau']);
    if (etat.etape === 3) h = '<div class="champs">' +
      '<label>Votre nom<input name="nom" autocomplete="name" required></label>' +
      '<label>Téléphone<input name="tel" type="tel" inputmode="tel" autocomplete="tel" required></label>' +
      '<label>Courriel<input name="courriel" type="email" autocomplete="email"></label>' +
      '<label>Votre ville<input name="ville" autocomplete="address-level2"></label></div>';
    if (etat.etape === 4) {
      zone.innerHTML = '<div class="merci"><img src="' + IMG + (m ? m.img : 'p-adirondack.png') + '" alt=""><h3>C’est noté.</h3>' +
        '<p>Votre demande pour ' + (m ? m.nom + ' ' + m.no : 'un meuble') + ' est prête. Dans la vraie version, elle part directement à l’usine de Saint-Joseph-de-Beauce.</p>' +
        '<p class="note">Démonstration : rien n’a été envoyé à l’usine. La demande est visible dans le tableau de bord.</p><div class="merci-nav"><a class="btn" href="gestion/">Voir la demande dans le tableau de bord</a><button type="button" class="btn btn-2" data-recommencer>Faire une autre demande</button></div></div>';
      return;
    }
    var recap = '<aside class="recap"><div class="recap-img">' + (m || f ? '<img src="' + IMG + (m ? m.img : f.img) + '" alt="">' : '<img src="' + IMG + 'logo-brun.png" class="recap-logo" alt="">') + '</div>' +
      '<dl>' + (f ? '<div><dt>Famille</dt><dd>' + f.nom + '</dd></div>' : '') + (m ? '<div><dt>Modèle</dt><dd>' + m.nom + ' ' + m.no + '</dd></div>' : '') +
      (etat.toit ? '<div><dt>Toit</dt><dd>' + etat.toit + '</dd></div>' : '') + (etat.etape >= 2 ? '<div><dt>Quantité</dt><dd>' + etat.qte + '</dd></div>' : '') +
      (etat.pour ? '<div><dt>Pour</dt><dd>' + etat.pour + '</dd></div>' : '') + '</dl>' + (!f ? '<p>Votre choix s’affiche ici à mesure.</p>' : '') + '</aside>';
    zone.innerHTML = '<div class="prix-grille"><form class="prix-form" novalidate>' +
      '<div class="etapes" aria-hidden="true">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i <= etat.etape ? 'fait' : '') + '"></i>'; }).join('') + '</div>' +
      '<h3 class="prix-q">' + t + '</h3>' + h +
      '<div class="prix-nav">' + (etat.etape > 0 ? '<button type="button" class="btn btn-2" data-retour>Retour</button>' : '<span></span>') +
      (etat.etape >= 2 ? '<button type="submit" class="btn">' + (etat.etape === 3 ? 'Envoyer ma demande' : 'Continuer') + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' : '') + '</div>' +
      (etat.etape === 3 ? '<p class="legal">En envoyant, vous acceptez qu’on vous contacte au sujet de cette demande. <a href="confidentialite.html">Politique de confidentialité</a></p>' : '') +
      '</form>' + recap + '</div>';
  }
  zone.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.fam) { etat.fam = b.dataset.fam; etat.mod = null; etat.toit = null; etat.etape = 1; }
    else if (b.dataset.mod) { etat.mod = b.dataset.mod; etat.etape = 2; }
    else if (b.dataset.set) { etat[b.dataset.set] = b.dataset.val; }
    else if (b.hasAttribute('data-retour')) { etat.etape -= 1; }
    else if (b.hasAttribute('data-recommencer')) { etat = { etape: 0, fam: null, mod: null, toit: null, qte: '1', pour: null }; }
    else return;
    rendre();
  });
  zone.addEventListener('submit', function (e) {
    e.preventDefault();
    if (etat.etape === 3) {
      var f = e.target; if (!f.nom.value.trim() || !f.tel.value.trim()) { (f.nom.value.trim() ? f.tel : f.nom).focus(); return; }
      /* Démo : la demande est gardée dans ce navigateur et apparaît dans le tableau de bord (/gestion) */
      try {
        var m = mod(), fa = fam(), web = JSON.parse(localStorage.getItem('meublair-web') || '[]');
        web.push({ id: 'w' + Date.now(), date: Date.now(), nom: f.nom.value.trim(), entreprise: '', tel: f.tel.value.trim(), courriel: f.courriel.value.trim(), ville: f.ville.value.trim(),
          vehicule: m ? (m.nom + ' ' + m.no).trim() : fa.nom, img: m ? m.img : fa.img, travaux: [etat.toit, 'Quantité : ' + etat.qte, etat.pour].filter(Boolean), note: '' });
        localStorage.setItem('meublair-web', JSON.stringify(web));
      } catch (err) {}
    }
    etat.etape += 1; rendre();
  });
  /* Un clic sur une famille ou un modèle préremplit la demande */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-choix]'); if (!a) return;
    etat.fam = a.dataset.choix; etat.mod = a.dataset.modele || null; etat.toit = null; etat.etape = etat.mod ? 2 : 1; rendre();
  });
  rendre();
})();
