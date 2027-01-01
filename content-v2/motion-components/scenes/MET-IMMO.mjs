// MET-IMMO · Série « Métiers » · Immobilier (exemple illustratif : Thomas et Thomas Immobilier sont fictifs) — textes : src/data/secteurs.ts (immobilier)
import { build } from './_met2.mjs';
export const { meta, html } = build({ id: 'MET-IMMO', name: 'Thomas', biz: 'Thomas Immobilier', sector: 'Immobilier', img: '_thomas.png', chezN: 1,
  hook: 'Agence immobilière : voici ce qu\'on te proposerait 🏠', url: 'thomas-immobilier.fr', heroKick: 'Votre agence', heroTitle: 'THOMAS<br>IMMOBILIER', siteBtn: 'Voir les biens',
  pal: ['#1E3A34', '#2F6B5E', '#E0B872', '#F4F8F6'],
  rows: [['🗂️', 'Infos dispersées : logiciel, mails, tableurs', 'dispersées'], ['📞', 'Des appels pour une simple info', 'consulter'], ['🔁', 'Annonces republiées à la main', 'republies']],
  probIc: '⌨️', probTitle: 'La ressaisie', probA: ['ressaisie'], probSub: 'La même information, saisie plusieurs fois.',
  lev: [['Tes données au même endroit', '🗄️', [['📥', 'Toutes tes données de gestion', 'données'], ['📍', 'Au même endroit', 'endroit']]],
        ['Un espace propriétaires & locataires', '🔑', [['👥', 'Propriétaires et locataires', 'consultent'], ['📄', 'Leurs documents, sans t\'appeler', 'documents']]],
        ['Les tâches répétitives, automatisées', '⚙️', [['⏰', 'Relances', 'relances'], ['🧾', 'Quittances', 'quittances'], ['📣', 'Publication des annonces', 'publication']]]],
  waStart: ['relie'], waMsg: 'Bonjour, la visite de jeudi tient toujours ? 🔑',
  resTitle: 'Plus de temps sur le terrain', res: [['✍️', 'Moins de ressaisie', 'ressaisie', 2], ['🚗', 'Plus de temps sur le terrain', 'terrain']] });
