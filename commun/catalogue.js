/* Catalogue réel de Collection Meublair (source : collectionmeublair.com et page Facebook du client).
   Aucun prix : le client n'en publie pas. Les éléments « vu sur Facebook » restent à confirmer. */
window.MEUBLAIR = {
  tel: '418 397-4813', telHref: 'tel:+14183974813',
  courriel: 'info@collectionmeublair.com',
  adresse: '180, rang des Érables Nord, Saint-Joseph-de-Beauce (Québec) G0S 2V0',
  familles: [
    { id: 'balancoires', nom: 'Balançoires sur billes', phrase: 'Deux ou quatre places face à face, une table au centre, un roulement doux et silencieux.',
      img: 'p-cadillac-toit.png', photo: 'parasol-champ',
      modeles: [
        { id: '375', nom: 'Confort', no: '#375', detail: '4 places, toit pointu ou rond', img: 'p-confort.png', toit: true },
        { id: '500', nom: 'Deluxe', no: '#500', detail: '4 places, familiale', img: 'p-deluxe.png', toit: true },
        { id: '600', nom: 'Cadillac', no: '#600', detail: '4 places, bancs indépendants', img: 'p-cadillac-toit.png', toit: true },
        { id: '650', nom: 'Cadillac 2 places', no: '#650', detail: '2 places, avec ou sans toit', img: 'p-cadillac.png', toit: true },
        { id: '350', nom: '2 places', no: '#350', detail: 'Table fixe, toit en option', img: 'p-parasol.png', toit: true }
      ] },
    { id: 'suspendues', nom: 'Balançoires suspendues et bancs', phrase: 'Sur chaînes ou sur billes, pour la galerie ou le fond de la cour.',
      img: 'p-suspendue.png', photo: 'suspendue-grange',
      modeles: [
        { id: '410', nom: 'Balançoire suspendue', no: '#410', detail: 'Sur support de bois, avec ou sans toit', img: 'p-suspendue-toit.png', toit: true },
        { id: '410S', nom: 'Siège suspendu', no: '#410S', detail: '4 pi (2 places) ou 5 pi (3 places)', img: 'p-siege-suspendu.png' },
        { id: '400', nom: 'Banc sur billes', no: '#400 et #405', detail: '2 places, toit #400R en option', img: 'p-banc-billes.png', toit: true },
        { id: '707', nom: 'Banc de galerie', no: '#707', detail: '2 places', img: 'p-banc-galerie.png' }
      ] },
    { id: 'chaises', nom: 'Chaises', phrase: 'L’Adirondack faite à la main, et tout ce qui va autour.',
      img: 'p-adirondack.png', photo: 'adirondack-cloture',
      modeles: [
        { id: '700', nom: 'Adirondack', no: '#700', detail: 'Larges appuie-bras', img: 'p-adirondack.png' },
        { id: '705', nom: 'Loveseat Adirondack', no: '#705', detail: '2 places', img: 'p-loveseat.png' },
        { id: '706', nom: 'Chaise pour enfant', no: '#706', detail: 'De 2 à 8 ans', img: 'p-enfant.png' },
        { id: '707B', nom: 'Chaise longue', no: '#707B', detail: 'Sur roues', img: 'p-longue.png' },
        { id: '401', nom: 'Chaise sur billes', no: '#401 et #406', detail: '1 place', img: 'p-chaise-billes.png' },
        { id: '701', nom: 'Chaise pliante', no: '#701', detail: 'Siège en « S »', img: 'p-pliante.png' }
      ] },
    { id: 'tables', nom: 'Tables', phrase: 'De la petite table d’appoint à l’ensemble à dîner pour quatre.',
      img: 'p-table-ovale.png', photo: 'terrasse-ovale',
      modeles: [
        { id: '724', nom: 'Table ovale et 4 chaises', no: '#724', detail: 'Dossiers en éventail ou à l’horizontale', img: 'p-table-ovale.png' },
        { id: '721', nom: 'Table à parterre', no: '#721', detail: 'Pièces de 1,5 po', img: 'p-pique-nique.png' },
        { id: '702', nom: 'Table rectangulaire', no: '#702', detail: 'Près d’une Adirondack', img: 'p-table.png' },
        { id: '402', nom: 'Table utilitaire', no: '#402', detail: 'Deux tablettes', img: 'p-table-utilitaire.png' }
      ] },
    { id: 'jardin', nom: 'Jardin et rangement', phrase: 'Boîtes à fleurs, étagères et bacs pour finir la cour.',
      img: 'p-jardiniere.png', photo: 'jardiniere',
      modeles: [
        { id: '708', nom: 'Boîtes à fleurs', no: '#708', detail: 'Ensemble de 3', img: 'p-boites-fleurs.png' },
        { id: '404', nom: 'Étagères', no: '#404 et #407', detail: '3 ou 5 tablettes', img: 'p-etagere.png' },
        { id: 'jard', nom: 'Jardinière surélevée', no: '', detail: 'Vue sur leur page Facebook', img: 'p-jardiniere.png' },
        { id: 'coffre', nom: 'Coffre de rangement', no: '', detail: 'Vu sur leur page Facebook', img: 'p-coffre.png' }
      ] }
  ]
};
