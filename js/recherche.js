/* Recherche rapide : pays, empires et régions, accessible depuis toutes les pages.
   Ouverture par le bouton loupe du dock, la touche « / » ou Ctrl+K (Cmd+K sur Mac). */
(function () {
  'use strict';

  // Autres noms courants, pour retrouver un pays sous l'appellation qu'on connaît.
  var AUTRES_NOMS = {
    'birmanie': ['Myanmar'],
    'eswatini': ['Swaziland'],
    'etats-unis': ['USA', 'Amérique', 'US'],
    'royaume-uni': ['Angleterre', 'Grande-Bretagne', 'Écosse', 'Pays de Galles', 'UK'],
    'pays-bas': ['Hollande'],
    'iran': ['Perse'],
    'tchequie': ['République tchèque', 'Bohême'],
    'rdc': ['République démocratique du Congo', 'Zaïre', 'Congo-Kinshasa'],
    'congo': ['Congo-Brazzaville'],
    'coree': ['Corée du Nord', 'Corée du Sud'],
    'bielorussie': ['Belarus'],
    'cap-vert': ['Cabo Verde'],
    'timor-oriental': ['Timor-Leste'],
    'macedoine-du-nord': ['Macédoine'],
    'cote-ivoire': ["Côte d'Ivoire"],
    'emirats': ['Émirats arabes unis', 'Dubaï'],
    'vatican': ['Saint-Siège'],
    'sri-lanka': ['Ceylan'],
    'thailande': ['Siam'],
    'benin': ['Dahomey'],
    'burkina-faso': ['Haute-Volta'],
    'zimbabwe': ['Rhodésie'],
    'ghana': ['Gold Coast'],
    'israel-palestine': ['Israël', 'Palestine', 'Gaza', 'Cisjordanie'],
    'kirghizistan': ['Kirghizie'],
    'moldavie': ['Moldova']
  };

  function normaliser(t) {
    return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').trim();
  }

  var index = null;
  function construireIndex() {
    var regions = {};
    (HISTOIRE.regions || []).forEach(function (r) { regions[r.id] = r.nom; });
    index = [];
    (HISTOIRE.pays || []).forEach(function (p) {
      var noms = [p.nom].concat(AUTRES_NOMS[p.id] || []);
      index.push({ titre: p.nom, type: regions[p.region] || 'Pays', lien: '#/pays/' + p.id, cles: noms.map(normaliser), autres: AUTRES_NOMS[p.id] || [] });
    });
    (HISTOIRE.empires || []).forEach(function (e) {
      index.push({ titre: e.nom, type: 'Royaume disparu', lien: '#/empires/' + e.id, cles: [normaliser(e.nom)], autres: [] });
    });
    (HISTOIRE.regions || []).forEach(function (r) {
      index.push({ titre: r.nom, type: 'Région', lien: '#/region/' + r.id, cles: [normaliser(r.nom)], autres: [] });
    });
  }

  // Score : début du nom > début d'un mot > contenu ailleurs.
  function chercher(q) {
    q = normaliser(q);
    if (!q) return [];
    var res = [];
    index.forEach(function (it) {
      var meilleur = 0, viaAutre = null;
      it.cles.forEach(function (c, i) {
        var s = 0;
        if (c === q) s = 4;
        else if (c.indexOf(q) === 0) s = 3;
        else if ((' ' + c.replace(/-/g, ' ')).indexOf(' ' + q) >= 0) s = 2;
        else if (c.indexOf(q) >= 0) s = 1;
        if (i > 0) s -= 0.5;
        if (s > meilleur) { meilleur = s; viaAutre = i > 0 ? it.autres[i - 1] : null; }
      });
      if (meilleur > 0) res.push({ it: it, s: meilleur, via: viaAutre });
    });
    res.sort(function (a, b) { return b.s - a.s || a.it.titre.localeCompare(b.it.titre, 'fr'); });
    return res.slice(0, 8);
  }

  var fond, champ, liste, choix = 0, resultats = [];

  function creer() {
    fond = document.createElement('div');
    fond.className = 'palette-fond';
    fond.hidden = true;
    fond.innerHTML =
      '<div class="palette" role="dialog" aria-modal="true" aria-label="Recherche rapide">' +
        '<div class="palette-champ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
        '<input type="search" placeholder="Un pays, un empire, une région" aria-label="Rechercher" autocomplete="off" spellcheck="false">' +
        '<kbd>Échap</kbd></div>' +
        '<ul class="palette-liste" role="listbox"></ul>' +
        '<p class="palette-aide">Entrée pour ouvrir, flèches pour choisir</p>' +
      '</div>';
    document.body.appendChild(fond);
    champ = fond.querySelector('input');
    liste = fond.querySelector('.palette-liste');

    fond.addEventListener('mousedown', function (e) { if (e.target === fond) fermer(); });
    champ.addEventListener('input', majListe);
    champ.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); choix = Math.min(choix + 1, resultats.length - 1); surligner(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); choix = Math.max(choix - 1, 0); surligner(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (resultats[choix]) aller(resultats[choix].it.lien); }
      else if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    });
    liste.addEventListener('click', function (e) {
      var li = e.target.closest('li[data-lien]');
      if (li) aller(li.dataset.lien);
    });
  }

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function majListe() {
    resultats = chercher(champ.value);
    choix = 0;
    if (!champ.value.trim()) { liste.innerHTML = ''; return; }
    if (!resultats.length) { liste.innerHTML = '<li class="palette-vide">Aucun résultat.</li>'; return; }
    liste.innerHTML = resultats.map(function (r, i) {
      return '<li role="option" data-lien="' + r.it.lien + '"' + (i === 0 ? ' class="choisi" aria-selected="true"' : '') + '>' +
        '<strong>' + esc(r.it.titre) + '</strong>' +
        (r.via ? '<em>' + esc(r.via) + '</em>' : '') +
        '<span>' + esc(r.it.type) + '</span></li>';
    }).join('');
  }

  function surligner() {
    liste.querySelectorAll('li[data-lien]').forEach(function (li, i) {
      li.classList.toggle('choisi', i === choix);
      li.setAttribute('aria-selected', i === choix ? 'true' : 'false');
      if (i === choix) li.scrollIntoView({ block: 'nearest' });
    });
  }

  function ouvrir(texte) {
    if (!index) construireIndex();
    if (!fond) creer();
    fond.hidden = false;
    document.documentElement.classList.add('palette-ouverte');
    champ.value = texte || '';
    majListe();
    champ.focus();
  }

  function fermer() {
    if (!fond || fond.hidden) return;
    fond.hidden = true;
    document.documentElement.classList.remove('palette-ouverte');
  }

  function aller(lien) {
    fermer();
    if (location.hash === lien) window.dispatchEvent(new HashChangeEvent('hashchange'));
    else location.hash = lien;
  }

  document.addEventListener('keydown', function (e) {
    var cible = e.target, saisie = /INPUT|TEXTAREA|SELECT/.test(cible.tagName) || cible.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ouvrir(); }
    else if (e.key === '/' && !saisie) { e.preventDefault(); ouvrir(); }
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ouvrir-recherche]');
    if (b) { e.preventDefault(); ouvrir(); }
  });

  HISTOIRE.recherche = { ouvrir: ouvrir, fermer: fermer, chercher: function (q) { if (!index) construireIndex(); return chercher(q); } };
})();
