# Audit des contenus V1 — 14 décembre 2026

## Inventaire

| Série V1 | Volume | Format | Statut au 14/12 |
|---|---|---|---|
| Reels « Bénéfices » B-01 → B-96 (Instagram + Facebook) | 96 | Reel 9:16, Higgsfield + voix Léa, ton promotionnel « Imagine… / Ce que ça change pour toi » | ~50 publiés ou programmés jusqu'au 13/12 ; B-50 → B-96 **en pause** (remplacés par la phase 1) |
| LinkedIn « Bénéfices » L-01 → L-36 | 36 | Carrousel PDF + texte, vouvoiement | L-24 → L-33 programmés jusqu'au 18/12 ; L-34 → L-36 à créer |
| Phase 1 pédagogique (13/12) | 20 | 10 Reels, 5 carrousels, 5 Motion Posts | programmés du 14 au 20/12 |

## Ce qui est réutilisable

- **Moteur de production** (`05_Phase1_Pedagogique/_sources/`) : rendu image par image, mixage voix/musique/bruitages, couvertures, carrousels, sous-titres incrustés. → base de `motion-components/`.
- **Voix Léa** (ElevenLabs), musiques par service, bruitages.
- **Règles validées par Filipe** : option B (couleur par thème + dégradé WELLWISH sur étiquette, bouton, logo), logo couleur, appel à l'action en fin de vidéo, couverture « hook » dédiée, week-end à 10 h.
- **Reels B-56 → B-96 non publiés** : ton promotionnel. Ils ne rentrent pas dans la ligne V2 (pédagogique). Ils peuvent alimenter la part « promotion directe » (10 %) si Filipe le souhaite, mais leurs visages Higgsfield vont à l'encontre de la consigne V2 (moins de Higgsfield). **Recommandation : les archiver.**

## Sujets déjà traités (à ne pas refaire en V2)

Phase 1 : Excel vs logiciel de gestion · double saisie · test des 5 secondes · freins à la prise de contact · leviers Google / fiche Google Business · SEO vs SEA · publier ≠ stratégie · audience vs clientèle · CA vs marge · dépendance aux marketplaces · site vs WebApp · 5 erreurs de page d'accueil · attirer/rassurer/convertir · vraie rentabilité d'un produit.

Bénéfices (angles promo, à ne pas reprendre tels quels) : être trouvé avant les concurrents, temps gagné, devis rapides, avis clients, fiche Google, vitesse mobile, panier abandonné, bio Instagram, stories, page par service, logo, avant/après du travail, coulisses, outils qui se parlent, données centralisées, IA qui qualifie les prospects.

→ Le calendrier V2 (`editorial-calendar/`) a été construit **sans reprendre ces sujets**. Quand un thème est voisin, l'angle V2 est pédagogique (mécanisme, méthode, démonstration), jamais le même message.

## Points de vigilance relevés

1. **Volume** : la V2 prévoit 84 contenus en 90 jours (≈ 4 publications + 3 stories par semaine). C'est nettement moins que le rythme actuel de 3 publications par jour. À arbitrer par Filipe : on suit le volume du brief, ou on garde 3 par jour (il faudrait alors ~250 contenus).
2. **Remotion** : le brief cite Remotion, mais demande aussi de conserver la stack. La stack actuelle (HTML/CSS/SVG rendus image par image) fait la même chose et tourne déjà. Elle est conservée ; pas de migration.
3. **Stories interactives** : Buffer publie des stories, mais **les stickers sondage / quiz / question ne passent pas par l'API**. Il faudra les ajouter à la main dans l'application Instagram (les visuels laissent la place prévue).
