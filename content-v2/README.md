# WELLWISH — Content Strategy V2 (90 jours)

Brief du 14/12/2026. **Statut : phases 1 à 6 livrées (audit, système graphique, calendrier, composants, 6 pilotes). En attente de validation de Filipe avant la production en série. Rien n'est publié.**

| Dossier | Contenu |
|---|---|
| `archives/AUDIT_V1.md` | Audit des contenus V1, sujets à ne pas refaire, points à arbitrer |
| `brand-system/` | Système graphique V2 : 6 séries, palette secondaire, règles ; planche `planche_6_series.jpg` |
| `editorial-calendar/` | Calendrier 24/12/2026 → 17/03/2027 : `CALENDRIER_V2.md`, `.csv`, `.json` (204 contenus dont 168 publications feed à 2 par jour, 36 stories, 24 LinkedIn), généré par `build_calendar.py` |
| `motion-components/` | Bibliothèque de composants (`lib.mjs` : séries, badges, fins, sous-titres synchronisés au mot), rendu, mixage, scènes des pilotes, voix |
| `scripts/` | Scripts, storyboards et légendes des pilotes |
| `reels/`, `motion-posts/`, `carousels/`, `stories/` | Exports des pilotes (vidéos avec couverture en dernière image, PNG) |
| `exports/` | Offsets de couverture pour Buffer |
| `linkedin/`, `illustrations/`, `storyboards/`, `analytics/` | Prêts pour la production en série et le suivi |

Rendu : depuis `ww/` — `node edu/render.mjs <ID>` puis `python3 edu/mix.py <ID>` ; visuels fixes : `node edu/v2_static.mjs`.
