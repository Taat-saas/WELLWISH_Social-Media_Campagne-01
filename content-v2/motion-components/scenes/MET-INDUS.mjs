// MET-INDUS · Série « Métiers » · Industrie (exemple illustratif : Nadia et l'Atelier Nadia sont fictifs) — textes : src/data/secteurs.ts (industrie)
import { build } from './_met2.mjs';
export const { meta, html } = build({ id: 'MET-INDUS', name: 'Nadia', biz: 'Atelier Nadia', sector: 'Industrie', img: '_nadia.png', chezN: 1, puisN: 2,
  hook: 'Industrie : voici ce qu\'on te proposerait 🏭', url: 'atelier-nadia.fr', heroKick: 'Usinage & fabrication', heroTitle: 'ATELIER<br>NADIA', siteBtn: 'Espace client',
  pal: ['#3B2A1F', '#7C4A2D', '#F59E0B', '#FAF6F1'],
  rows: [['📝', 'Relevés saisis 2 fois : papier puis ordinateur', 'papier'], ['📧', 'Devis par mail, sans trace', 'mail'], ['🔒', 'Un ERP consulté au bureau seulement', 'ERP']],
  probIc: '📄', probTitle: 'Tout ce qui se fait sur papier', probA: ['papier', 2], probSub: 'Et qu\'il faut ressaisir ensuite.',
  lev: [['La saisie à l\'atelier', '📱', [['📲', 'Sur tablette', 'tablette'], ['🏭', 'Là où le travail se fait', 'travail']]],
        ['Un portail client', '🌐', [['📦', 'Commandes', 'commandes'], ['📄', 'Documents', 'documents'], ['📍', 'Suivi', 'suivi']]],
        ['Des passerelles vers ton ERP', '🔗', [['🔌', 'Connectées à ton ERP', 'passerelles'], ['♻️', 'Plutôt qu\'un remplacement', 'remplacement']]]],
  waStart: ['relie'], waMsg: 'Bonjour, ma commande part toujours vendredi ? 📦',
  resTitle: 'Le bureau ne ressaisit plus', res: [['✅', 'Fini la double saisie', 'ressaisit'], ['📈', 'Les écarts vus le jour même', 'jour']] });
