// MET-COWORK · Série « Métiers » · Coworking (exemple illustratif : Hugo et Hugo Work sont fictifs) — textes : src/data/secteurs.ts (coworking)
import { build } from './_met2.mjs';
export const { meta, html } = build({ id: 'MET-COWORK', name: 'Hugo', biz: 'Hugo Work', sector: 'Coworking & espaces pro', img: '_hugo.png', chezN: 1,
  hook: 'Coworking : voici ce qu\'on te proposerait 💻', url: 'hugo-work.fr', heroKick: 'Espace de coworking', heroTitle: 'HUGO<br>WORK', siteBtn: 'Réserver un poste',
  pal: ['#3F1D2B', '#8B2E4F', '#F9A8D4', '#FDF4F8'],
  rows: [['📞', 'Réservation par appel ou par mail', 'appel'], ['🗓️', 'Un planning tenu à la main', 'planning'], ['🔍', 'Introuvable dans ton quartier', 'quartier']],
  probIc: '🪑', probTitle: 'Tes créneaux restent vides', probA: ['créneaux'], probSub: 'Parce que réserver reste compliqué.',
  lev: [['La réservation en ligne', '💳', [['💶', 'Paiement en ligne', 'paiement'], ['✅', 'Confirmation automatique', 'confirmation'], ['🌙', 'Même le soir', 'soir']]],
        ['Un planning automatique', '🗓️', [['🔄', 'Qui se tient tout seul', 'seul'], ['🔔', 'Avec ses rappels', 'rappels']]],
        ['Ta présence locale', '📍', [['🗺️', 'Fiche Google', 'fiche'], ['⭐', 'Avis', 'avis'], ['🏙️', 'Pages de quartier', 'quartier', 2]]]],
  waStart: ['relie'], waMsg: 'Bonjour, un poste dispo demain matin ? 💻',
  resTitle: 'Remplir les créneaux, pas les tableurs', res: [['✅', 'Tu remplis les créneaux', 'créneaux', 2], ['🚫', 'Pas les tableurs', 'tableurs']] });
