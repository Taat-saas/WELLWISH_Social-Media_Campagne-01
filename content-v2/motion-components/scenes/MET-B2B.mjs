// MET-B2B · Série « Métiers » · Services B2B (exemple illustratif : Claire et Claire Conseil sont fictifs) — textes : src/data/secteurs.ts (services-b2b)
import { build } from './_met2.mjs';
export const { meta, html } = build({ id: 'MET-B2B', name: 'Claire', biz: 'Claire Conseil', sector: 'Services B2B', img: '_claire.png', chezN: 1,
  hook: 'Services B2B : voici ce qu\'on te proposerait 💼', url: 'claire-conseil.fr', heroKick: 'Cabinet de conseil', heroTitle: 'CLAIRE<br>CONSEIL', siteBtn: 'Parler de votre projet',
  pal: ['#15304F', '#2C5282', '#90CDF4', '#F0F6FC'],
  rows: [['🏢', 'Un site qui parle de toi, pas du problème du visiteur', 'parle'], ['❔', 'Des demandes impossibles à qualifier', 'budget'], ['🤝', 'Une prospection qui dépend du réseau', 'prospection']],
  probIc: '🎯', probTitle: 'Être trouvée, crédible, recontactée', probA: ['trouvée'], probSub: 'Trois choses que ton site ne fait pas encore.',
  lev: [['Un site par problème client', '🧩', [['🔎', 'Structuré par problème client', 'structuré'], ['📄', 'Une page par prestation vendue', 'page']]],
        ['Un formulaire qui qualifie', '📝', [['🏷️', 'Secteur · Taille', 'secteur'], ['💶', 'Budget · Échéance', 'échéance']]],
        ['Des contenus utiles', '💡', [['❓', 'Les questions de tes prospects', 'questions'], ['📨', 'Envoyés en suivi par tes commerciaux', 'suivi']]]],
  waStart: ['relie'], waMsg: 'Bonjour, suite à votre article, on peut en parler ? 📅',
  resTitle: 'Des demandes qualifiées', res: [['🎯', 'Des demandes plus précises', 'précises'], ['📅', 'Des rendez-vous mieux préparés', 'préparés']] });
