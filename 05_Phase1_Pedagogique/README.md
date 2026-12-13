# Phase 1 pédagogique (brief du 13/12/2026)

**Statut : 20 contenus produits, en attente de validation. Rien n'est programmé sur Buffer.**

- `00_SYSTEME_ET_SCRIPTS.md` : système graphique, structure PAS, scripts des 20 contenus.
- `01_LEGENDES_PRETES.md` : légendes Instagram et LinkedIn prêtes à coller.
- `Reels/` : 10 Reels 1080×1920 (voix Léa, sous-titres, appel à l'action final) + couvertures.
- `Carrousels/` : 5 carrousels 1080×1350 (PNG, une image par page).
- `MotionPosts/` : 5 Motion Posts 1080×1920 sans voix + couvertures.
- `_sources/` : bibliothèque de composants (`lib.mjs`), scènes (`reels/`), carrousels, rendu, mixage, voix.

Couleurs : option B validée — couleur du pilier pour le contenu, dégradé bleu/violet WELLWISH pour l'étiquette, le bouton et le logo.
Fin de chaque vidéo : « Chez WELLWISH, on t'aide à … » + wellwish.fr / lien en bio + « Abonne-toi pour ne rien manquer » (voix + écran).

Rendu (depuis `ww/`) : `node edu/render.mjs R2-1` puis `python3 edu/mix.py R2-1` ; carrousels : `node edu/carousels.mjs`.
Les anciennes productions (01 à 04) restent en place jusqu'à la fin de la série Buffer en cours, puis passeront dans `99_Archives/`.
