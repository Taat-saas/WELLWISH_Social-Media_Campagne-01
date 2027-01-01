// MET-TRANSPORT · Série « Métiers » · Transport & Logistique (exemple illustratif : Samir et Samir Transports sont fictifs) — textes : src/data/secteurs.ts (transport-logistique)
import { build } from './_met2.mjs';
export const { meta, html } = build({ id: 'MET-TRANSPORT', name: 'Samir', biz: 'Samir Transports', sector: 'Transport & Logistique', img: '_samir.png', chezN: 1,
  hook: 'Transport : voici ce qu\'on te proposerait 🚚', url: 'samir-transports.fr', heroKick: 'Transport & logistique', heroTitle: 'SAMIR<br>TRANSPORTS', siteBtn: 'Suivre une livraison',
  pal: ['#1F2937', '#374151', '#FBBF24', '#F7F7F5'],
  rows: [['🧩', '3 systèmes qui ne se parlent pas', 'systèmes'], ['⏱️', 'Le client apprend le retard avant toi', 'retard'], ['📦', 'Écarts de stock vus trop tard', 'stock']],
  probIc: '🙈', probTitle: 'Tu ne vois pas ce qui se passe', probA: ['vois'], probSub: 'Jusqu\'à ce que le client appelle.',
  lev: [['Une vue unique sur tes flux', '🗺️', [['👁️', 'Tous tes flux, une seule vue', 'vue'], ['🔌', 'Alimentée par tes outils existants', 'existants']]],
        ['Des alertes sur les écarts', '🔔', [['🔔', 'Sur les écarts', 'alertes'], ['⚡', 'Dès qu\'un écart apparaît', 'apparaissent']]],
        ['Un suivi pour ton client', '📍', [['🔎', 'Consulté par le client lui-même', 'consulte'], ['📲', 'Notifications aux étapes qui comptent', 'notifications']]]],
  waStart: ['envoyer'], waMsg: 'Votre livraison arrive cet après-midi 🚚',
  resTitle: 'Tu vois, avant que le client appelle', res: [['👀', 'Tu vois ce qui se passe', 'vois', 2], ['📞', 'Avant que le client appelle', 'appelle']] });
