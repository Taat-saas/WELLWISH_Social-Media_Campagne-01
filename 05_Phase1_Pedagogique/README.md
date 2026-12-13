# Phase 1 pédagogique (brief du 13/12/2026)

- `00_SYSTEME_ET_SCRIPTS.md` : système graphique (5 piliers, couleurs, structure PAS, règles) et les 20 contenus écrits.
- `_sources/` : bibliothèque de composants animés (`lib.mjs`), moteur de rendu (`render.mjs`), mixage (`mix.py`), scènes par contenu (`reels/`).
- `R1-1_.../` : pilote — Reel, couverture, voix.

**Statut : pilote en attente de validation. Rien n'est programmé sur Buffer.**
Les anciennes productions (01 à 04) restent en place : Buffer y pointe jusqu'à la fin de la série en cours (~29/12), puis elles passeront dans `99_Archives/`.

Rendu (depuis le dossier de travail `ww/`) :
```
node edu/render.mjs R1-1            # vidéo muette + couverture
python3 edu/mix.py R1-1             # voix + musique + bruitages, −11,5 LUFS
```
