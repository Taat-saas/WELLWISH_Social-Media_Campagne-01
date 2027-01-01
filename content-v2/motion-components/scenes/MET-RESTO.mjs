// MET-RESTO · Série « Métiers » · Restaurant (exemple illustratif : Marco et Casa Marco sont fictifs)
import { build } from './_met.mjs';
export const { meta, html } = build({ id: 'MET-RESTO', name: 'Marco', biz: 'Casa Marco', sector: 'Restauration', img: '_marco.png',
  hook: 'Restaurant : voici ce qu\'on te proposerait 🍝', url: 'casa-marco.fr', heroKick: 'Trattoria', heroTitle: 'CASA<br>MARCO', siteBtn: 'Réserver une table', siteBtnShort: 'Réserver',
  pal: ['#7A2E1D', '#B4532F', '#E9A46A', '#FBF4E8'], mono: 'C', logoWord: 'Casa Marco',
  rows: [['🍽️', 'Une salle remplie par les habitués', 'habitués'], ['📞', 'Réservations au téléphone, en plein service', 'téléphone'], ['📖', 'Ta carte invisible en ligne', 'nulle']],
  query: 'restaurant italien près de moi', comps: [['Trattoria del Ponte', 'Restaurant italien'], ['Pizzeria Nova', 'Pizzeria'], ['Osteria Bella', 'Restaurant italien']], probSub: 'Tes futurs clients<br>ne te trouvent pas.',
  supports: [['Menu', 'Antipasti · Pizze · Dolci', 'menu'], ['Casa Marco', 'Carte de visite', 'visite'], ['Affiche devanture', 'Réservez en ligne', 'affiche']],
  siteA: ['site', 1], items: ['Antipasti', 'Pizze', 'Dolci'], itemsA: ['carte', 3], resA: ['réservation', 1], steps: ['1 · Date', '2 · Couverts', '3 · Nom'],
  gCat: 'Restaurant italien', waMsg: 'Bonsoir ! Une table pour 4 ce soir, c\'est possible ? 🍝', res3: ['Réservation en ligne, même en plein service', 'réservent'] });
