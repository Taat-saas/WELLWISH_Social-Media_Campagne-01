// MET-ECOM · Série « Métiers » · E-commerce & Retail (exemple illustratif : Léo et Maison Léo sont fictifs) — textes : src/data/secteurs.ts (e-commerce-retail)
import { build } from './_met2.mjs';
export const { meta, html } = build({ id: 'MET-ECOM', name: 'Léo', biz: 'Maison Léo', sector: 'E-commerce & Retail', img: '_leo.png', chezN: 1,
  hook: 'E-commerce : voici ce qu\'on te proposerait 🛍️', url: 'maison-leo.fr', heroKick: 'Boutique en ligne', heroTitle: 'MAISON<br>LÉO', siteBtn: 'Découvrir la boutique',
  pal: ['#3D2B56', '#6B4C9A', '#C9A7F0', '#F6F1FC'],
  rows: [['🛒', 'Du trafic, mais des paniers abandonnés', 'panier'], ['🏪', 'Un seul canal de vente', 'seul'], ['❓', 'Impossible de lire ta vraie marge', 'commissions']],
  probIc: '📉', probTitle: 'Ta rentabilité', probA: ['rentabilité'], probSub: 'Personne ne la voit.',
  lev: [['Ton parcours d\'achat', '🧭', [['🧩', 'Repris là où il perd des clients', 'parcours'], ['🚫', 'Plutôt qu\'acheter plus de trafic', "d'acheter"]]],
        ['Tes marketplaces', '🛍️', [['➕', 'De nouveaux canaux de vente', 'marketplaces'], ['🔁', 'Un seul flux produit', 'flux'], ['✋', 'Sans travail à la main', 'main']]],
        ['Ta marge, lisible', '📊', [['📈', 'Canal par canal', 'mesurer'], ['📦', 'Produit par produit', 'produit', 2]]]],
  waStart: ['relie'], waMsg: 'Bonjour ! Ce vase existe en bleu ? 🏺',
  resTitle: 'Tu vends, et tu sais ce que ça rapporte', res: [['🎯', 'Là où la demande existe déjà', 'vends'], ['💶', 'Une marge enfin lisible', 'rapporte']] });
