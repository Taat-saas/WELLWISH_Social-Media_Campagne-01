// MET-BTP · Série « Métiers » · Artisan du BTP (exemple illustratif : Mathieu et Mathieu Rénovation sont fictifs)
import { build } from './_met.mjs';
export const { meta, html } = build({ id: 'MET-BTP', name: 'Mathieu', biz: 'Mathieu Rénovation', sector: 'Artisans du BTP', img: '_karim.png',
  hook: 'Artisan du BTP : voici ce qu\'on te proposerait 🛠️', url: 'mathieu-renovation.fr', heroKick: 'Votre artisan', heroTitle: 'MATHIEU<br>RÉNOVATION', siteBtn: 'Demander un devis', siteBtnShort: 'Demander un devis',
  pal: ['#1F3A5F', '#2F5D8A', '#F28C28', '#F4F1EA'], mono: 'M', logoWord: 'Rénovation',
  rows: [['🗣️', 'Des chantiers par bouche-à-oreille', 'bouche-à-oreille'], ['📞', 'Devis au téléphone, en plein travail', 'devis'], ['📷', 'Tes réalisations cachées dans ton téléphone', 'réalisations']],
  query: 'artisan rénovation près de moi', comps: [['Rénov Habitat Pro', 'Entreprise de rénovation'], ['Atelier Bâti Plus', 'Entreprise générale'], ['Maison & Travaux', 'Entreprise de rénovation']], probSub: 'Tes futurs clients<br>ne te trouvent pas.',
  supports: [['Mathieu Rénovation', 'Carte de visite', 'visite'], ['Flocage utilitaire', 'Ton véhicule devient ta pub', 'flocage'], ['Panneau de chantier', 'Devis en ligne', 'panneau']],
  siteA: ['site', 1], items: ['Salle de bain', 'Cuisine', 'Peinture'], itemsA: ['réalisations', 2], resA: ['devis', 2], steps: ['1 · Projet', '2 · Photos', '3 · Contact'],
  gCat: 'Entreprise de rénovation', waMsg: 'Bonjour, je vous envoie les photos de ma salle de bain 📷', res3: ['Demandes de devis en ligne, même sur chantier', 'contactent'] });
