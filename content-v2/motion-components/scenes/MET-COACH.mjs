// MET-COACH · Série « Métiers » · Coach sportif (exemple illustratif : Julie et Julie Move sont fictifs)
import { build } from './_met.mjs';
export const { meta, html } = build({ id: 'MET-COACH', name: 'Julie', biz: 'Julie Move', sector: 'Coachs sportifs', img: '_julie.png',
  hook: 'Coaching sportif : voici ce qu\'on te proposerait 💪', url: 'julie-move.fr', heroKick: 'Coaching', heroTitle: 'JULIE<br>MOVE', siteBtn: 'Réserver une séance', siteBtnShort: 'Réserver',
  pal: ['#0B4F4A', '#0F766E', '#5EEAD4', '#EFFAF7'], mono: 'J', logoWord: 'Julie Move',
  rows: [['💬', 'Séances réservées par messages', 'messages'], ['🗓️', 'Tes créneaux annoncés nulle part', 'créneaux'], ['📣', 'Tes nouveautés passent inaperçues', 'anciens']],
  query: 'coach sportif près de moi', comps: [['FitStudio Urban', 'Coach sportif'], ['Coach Energy', 'Coach sportif'], ['Move & Go', 'Salle de sport']], probSub: 'Tes futurs clients<br>ne te trouvent pas.',
  supports: [['Julie Move', 'Carte de visite', 'visite'], ['Flyer', 'Tes séances, ton planning', 'flyer'], ['Tenue à ton image', 'Ton logo, partout', 'tenue']],
  siteA: ['site', 1], probTitle: 'Ta présence locale', probA: ['présence'], hl: ['une image cohérente partout,'], items: ['Coaching perso', 'Small group', 'Bilan forme'], itemsA: ['séances', 2], resA: ['réservation', 1], steps: ['1 · Séance', '2 · Créneau', '3 · Nom'],
  gCat: 'Coach sportif', waMsg: 'Hello ! Une séance découverte mardi ? 💪', res3: ['Réservation en ligne, même en séance', 'réservent'] });
