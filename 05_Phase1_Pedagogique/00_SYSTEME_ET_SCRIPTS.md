# WELLWISH — SOCIAL MEDIA — PHASE 1 PÉDAGOGIQUE — SYSTÈME ET SCRIPTS

Brief de Filipe du 13/12/2026 : WELLWISH devient un **média éducatif** sur le digital, la technologie et la performance des entreprises.
**Ligne directrice : chaque publication doit permettre à son audience de découvrir, comprendre ou apprendre quelque chose d'utile pour son entreprise.**

Statut : **brouillon à valider par Filipe. Rien n'est publié ni programmé.**

---

## 1. Système graphique

### Socle WELLWISH (inchangé)
- Fonds : Warm White `#FCFAF8`, Lavande `#F2EEFF`, Deep `#272D5D` (sombre).
- Encre : Navy `#071A2B`.
- Marque : Electric `#315CFF`, Violet `#7C3AED`, gradient signature réservé au symbole, au CTA et à un mot clé.
- Typo : Bricolage Grotesque ExtraBold (titres), Geist (texte), Geist Mono (labels).
- Logo : **plus d'intro avec le logo**. Le W n'apparaît qu'en fin de vidéo, petit, avec la conclusion.

### Un accent par pilier

| Pilier | Thème | Accent | Fond doux |
|---|---|---|---|
| 01 | Performance opérationnelle, logiciels, WebApps | Bleu électrique `#2F6BFF` | `#E8EFFF` |
| 02 | Sites internet et conversion | Orange vif `#FF6B1A` | `#FFF0E6` |
| 03 | Référencement et visibilité | Vert dynamique `#12B76A` | `#E6F8EF` |
| 04 | Marketing digital et contenu | Violet électrique `#8B3DFF` | `#F1E9FF` |
| 05 | E-commerce et marques | Jaune intense `#FFC300` (texte en encre navy, jamais en blanc) | `#FFF7D6` |

Règles : l'accent sert aux pastilles, aux graphiques, aux surlignages et au numéro de pilier. Le texte courant reste en navy ou en blanc. Chaque contenu porte une petite étiquette « PILIER 0X · thème » en haut.

### Bibliothèque de composants animés (HTML/SVG, `src/edu/`)
Navigateur web · smartphone · fenêtre de logiciel · tableau Excel · tableau de bord · CRM · notification (email, WhatsApp, Slack) · graphique (barres, courbe) · flux de données (points qui circulent) · moteur de recherche (résultats) · interface de réseau social · personnage illustré (buste vectoriel, expressions) · avant/après en écran partagé · compteur · coche / croix · flèches de processus.

### Production
- Moteur existant conservé (HTML + CSS + SVG animés, rendu image par image avec Playwright, mix ffmpeg). Pas de changement de stack.
- Voix : Léa (ElevenLabs), ton pédagogique, plus posé que les Reels pub.
- Higgsfield : seulement si une scène réaliste est indispensable. **Aucune dans la phase 1.**
- Sous-titres incrustés (lisible sans le son).
- Format 1080×1920, 25 i/s, −11,5 LUFS.

### Structure des Reels (méthode PAS)
1. **Hook (0–3 s)** : une phrase choc, problème identifiable. Jamais de présentation de WELLWISH.
2. **Problème (3–10 s)** : la situation concrète, animée.
3. **Conséquences (10–20 s)** : temps, prospects, chiffre d'affaires, image.
4. **Éducation / solution (20–40 s)** : le mécanisme expliqué, une méthode applicable.
5. **Conclusion (40–50 s)** : l'enseignement en une phrase. WELLWISH seulement si ça a du sens.

### Règles de véracité
- Aucun chiffre présenté comme une statistique sans source. Les exemples chiffrés sont marqués **« Simulation »** à l'écran.
- Aucun faux client, aucune fausse promesse de résultat (pas de « 1re position Google garantie »).
- Pas de prix.
- Tutoiement sur Instagram, vouvoiement sur LinkedIn.

### Répartition cible
40 % éducation et conseils · 30 % problèmes métiers et solutions · 20 % démonstrations et cas pratiques · 10 % promotion WELLWISH.

---

## 2. Les 20 contenus de la phase 1

Codes : `R` = Reel, `C` = carrousel, `M` = Motion Post. Le premier chiffre est le pilier.

### PILIER 01 — Performance opérationnelle (bleu électrique)

#### R1-1 · « Excel n'est pas un logiciel de gestion »
- **Objectif** : comprendre à quel moment Excel devient un frein.
- **Problématique** : l'entreprise grandit, les fichiers se multiplient, plus personne ne sait quelle version est la bonne.
- **Hook (écran + voix)** : « Ton entreprise tourne sur Excel ? Voilà ce que ça te coûte vraiment. »
- **Voix off** :
  « Ton entreprise tourne sur Excel ? Voilà ce que ça te coûte vraiment.
  Au début, un tableau suffit. Puis arrivent les clients, les devis, le planning… et un fichier par sujet.
  Résultat : des versions qui se contredisent, des infos ressaisies trois fois, et une question qui revient : “c'est lequel, le bon fichier ?”
  Le vrai problème, ce n'est pas Excel. C'est qu'un tableur ne relie rien : il ne prévient pas, il ne vérifie pas, il ne partage pas en temps réel.
  Le bon réflexe : repère les trois tâches que tu refais chaque semaine. Si elles passent par plusieurs fichiers, c'est le moment de les réunir dans un seul outil.
  Une application métier, c'est une seule source de vérité, des alertes automatiques, et chacun voit la même info.
  Excel reste un excellent outil d'analyse. Pas un système de gestion. »
- **Storyboard** :
  1. (0–3 s) Fond blanc, titre en grand, l'icône d'un tableur qui tremble.
  2. (3–10 s) Un fichier devient 6 : « clients_v3_FINAL.xlsx », « devis_2026_bis.xlsx »… les fenêtres s'empilent.
  3. (10–20 s) Trois pastilles rouges apparaissent : « versions contradictoires », « ressaisie », « aucune alerte ». Un personnage se gratte la tête.
  4. (20–32 s) Schéma : 3 fichiers isolés → flèches → une application centrale (tableau de bord), des points de données circulent.
  5. (32–42 s) Checklist « Repère tes 3 tâches répétitives » qui se coche.
  6. (42–50 s) Conclusion en grand + W discret : « Chez WELLWISH, on conçoit des applications métier qui s'adaptent à tes process. »
- **Couverture** : « EXCEL N'EST PAS UN LOGICIEL DE GESTION » + icône tableur barrée d'un éclair bleu.
- **Légende Instagram** : « Excel est génial… jusqu'au jour où ton entreprise tourne dessus. 📊 3 signes qu'il est temps de passer à un vrai outil : tu ressaisis les mêmes infos, tu cherches la bonne version, personne n'est prévenu quand ça bloque. 💾 Enregistre pour faire le point. #gestion #entrepreneur #productivite #webapp #WELLWISH »
- **Version LinkedIn** : « Excel est un excellent outil d'analyse. Ce n'est pas un système de gestion. À partir de quand faut-il changer ? Trois signaux : la ressaisie des mêmes informations, la multiplication des versions, l'absence d'alerte quand un dossier bloque. Méthode : listez les trois tâches répétées chaque semaine, puis regardez combien de fichiers elles traversent. #Productivite #TransformationDigitale #WELLWISH »
- **CTA** : « Enregistre et fais le test des 3 tâches. »

#### R1-2 · « Combien de temps perds-tu à ressaisir ? »
- **Objectif** : rendre visible le coût caché de la double saisie.
- **Problématique** : la même information est tapée dans le devis, la facture, le CRM et le planning.
- **Hook** : « Tu tapes le même nom de client combien de fois par semaine ? »
- **Voix off** :
  « Tu tapes le même nom de client combien de fois par semaine ?
  Un devis, puis la facture, puis le CRM, puis le planning. Même info, quatre saisies.
  Faisons le calcul sur une simulation : 5 minutes par dossier, 4 saisies, 20 dossiers par semaine. Ça fait plus de six heures… chaque semaine. Sans compter les fautes de frappe.
  La règle d'or : une donnée ne devrait être saisie qu'une seule fois. Ensuite, elle doit circuler toute seule.
  Comment ? En connectant tes outils, ou en les réunissant dans une seule application.
  Ce que tu gagnes, ce n'est pas que du temps : c'est des données justes partout. »
- **Storyboard** :
  1. Le nom « Martin & Fils » tapé lettre par lettre dans 4 fenêtres successives.
  2. Compteur animé, étiquette **« Simulation »** : 5 min × 4 × 20 = 400 min ≈ 6 h 40 / semaine.
  3. Une faute de frappe apparaît dans la facture (« Matrin »), surlignée en rouge.
  4. Schéma : une saisie unique → des flèches vers devis, facture, CRM, planning.
  5. Conclusion « Une donnée, une saisie ».
- **Couverture** : « 6 H PAR SEMAINE À RESSAISIR ? » (petit « simulation »).
- **Légende Instagram** : « Une donnée = une seule saisie. ✍️ Fais le calcul pour ton entreprise : minutes par dossier × nombre de saisies × dossiers par semaine. Le résultat va te surprendre. (Calcul de la vidéo : simulation.) #automatisation #gaindetemps #entrepreneur #WELLWISH »
- **Version LinkedIn** : « La double saisie est l'un des coûts les plus sous-estimés des PME. Une même information traverse souvent devis, facture, CRM et planning. Calculez votre propre chiffre : minutes par dossier × nombre de saisies × volume hebdomadaire. Principe à retenir : une donnée ne devrait être saisie qu'une fois, puis circuler. #Automatisation #Productivite #WELLWISH »
- **CTA** : « Fais ton propre calcul en commentaire. »

#### C1 · Carrousel « Site internet ou WebApp : quelle différence ? » (6 pages)
1. Couverture : « Site internet ou WebApp ? Pas la même mission. »
2. Le site internet : il présente, il attire, il convainc (vitrine, blog, contact).
3. La WebApp : elle fait travailler (comptes utilisateurs, données, actions, automatisations).
4. Tableau comparatif : public visé · objectif · exemples · mise à jour.
5. Comment savoir ce qu'il te faut : 3 questions (Qui l'utilise ? Pour faire quoi ? Avec quelles données ?).
6. Conclusion + « Enregistre ce carrousel » · W discret.
- **Légende LinkedIn** : « Site internet et application web répondent à deux besoins différents : être trouvé et convaincre, ou faire travailler une équipe. Trois questions pour trancher : qui l'utilise, pour faire quoi, avec quelles données ? #WebApp #TransformationDigitale #WELLWISH »

#### M1 · Motion Post « Une donnée, une saisie » (8 s, sans son)
Une information tapée une fois se divise en 4 flèches vers devis, facture, CRM, planning. Texte : « Une donnée. Une saisie. Partout. » Étiquette pilier 01.

### PILIER 02 — Sites internet et conversion (orange vif)

#### R2-1 · « Ton site explique-t-il vraiment ce que tu fais ? »
- **Objectif** : apprendre à tester la clarté de sa page d'accueil.
- **Hook** : « Un visiteur arrive sur ton site. Il a 5 secondes. Qu'est-ce qu'il comprend ? »
- **Voix off** :
  « Un visiteur arrive sur ton site. Il a quelques secondes. Qu'est-ce qu'il comprend ?
  Souvent, il lit : “Solutions innovantes pour votre réussite.” Et il ne sait toujours pas ce que tu vends.
  Conséquence : il repart. Pas parce que ton offre est mauvaise, mais parce qu'elle n'est pas claire.
  Fais le test des 3 questions. En haut de ta page, un inconnu doit comprendre : ce que tu fais, pour qui, et quoi faire ensuite.
  Exemple : “Plombier chauffagiste à Lyon. Dépannage en 24 h. Appelez-nous.” Clair, concret, actionnable.
  Un bon site ne cherche pas à impressionner. Il cherche à être compris. »
- **Storyboard** :
  1. Un navigateur s'ouvre, un chronomètre de 5 s démarre au-dessus.
  2. Page floue avec un slogan vague ; une bulle de pensée du visiteur : « …donc ils font quoi ? ». Le curseur part vers « Retour ».
  3. Trois cases à cocher : Quoi ? Pour qui ? Et ensuite ? Toutes vides.
  4. La même page réécrite, les trois cases se cochent une à une (exemple fictif marqué « exemple »).
  5. Conclusion : « Être compris avant d'impressionner. »
- **Couverture** : « LE TEST DES 5 SECONDES » + navigateur et chronomètre.
- **Légende Instagram** : « Fais le test sur ton site 👇 Montre ta page d'accueil 5 secondes à un proche. Peut-il dire : 1. ce que tu fais 2. pour qui 3. quoi faire ensuite ? Si non, c'est là que tu perds tes visiteurs. #siteinternet #conversion #entrepreneur #WELLWISH »
- **Version LinkedIn** : « Le test des cinq secondes : montrez votre page d'accueil à une personne extérieure. Elle doit pouvoir dire ce que vous faites, pour qui, et quelle est la prochaine étape. Si elle hésite, votre site n'a pas un problème de design, mais de message. #SiteInternet #Conversion #WELLWISH »
- **CTA** : « Fais le test et dis-moi ton résultat. »

#### R2-2 · « Pourquoi tes visiteurs partent sans te contacter »
- **Objectif** : identifier les freins au passage à l'action.
- **Hook** : « Ton site a des visites… mais aucun message ? Le problème est souvent là. »
- **Voix off** :
  « Ton site a des visites, mais aucun message ? Le problème est souvent là.
  Suivons un visiteur. Il cherche ton numéro… il est caché en bas de page. Il veut un tarif ou un délai… rien. Il hésite… et aucun avis client pour le rassurer.
  Chaque frein, c'est un visiteur qui part chez un concurrent.
  Trois corrections simples : un bouton de contact visible sur chaque écran, les réponses aux questions qu'on te pose au téléphone, et des preuves : avis, réalisations, garanties.
  Un site qui convertit, c'est un site qui enlève les doutes, un par un. »
- **Storyboard** :
  1. Compteur de visites qui monte, compteur de messages bloqué à 0.
  2. Un curseur-personnage parcourt la page : trois obstacles s'allument (numéro introuvable, info manquante, aucune preuve), avec une croix orange.
  3. La silhouette du visiteur sort par la droite vers « Concurrent ».
  4. Les trois corrections s'installent (bouton collant, FAQ, bloc avis) ; le visiteur clique sur « Contact ».
  5. Conclusion.
- **Couverture** : « DES VISITES MAIS AUCUN MESSAGE ? »
- **Légende Instagram** : « 3 freins qui font fuir tes visiteurs : contact introuvable, infos manquantes, aucune preuve. Lequel as-tu sur ton site ? 👇 #siteinternet #conversion #webdesign #WELLWISH »
- **Version LinkedIn** : « Un site visité qui ne génère aucune demande souffre rarement d'un problème de trafic. Les freins les plus fréquents : un contact difficile à trouver, des questions sans réponse, un manque de preuves. Chacun peut se corriger sans refaire le site. #Conversion #SiteInternet #WELLWISH »
- **CTA** : « Dis-moi en commentaire lequel tu as. »

#### C2 · Carrousel « 5 erreurs qui rendent ta page d'accueil inefficace » (7 pages)
1. Couverture. 2. Un slogan vague. 3. Pas d'appel à l'action visible. 4. Trop de texte, pas de hiérarchie. 5. Pas pensé pour le mobile. 6. Aucune preuve (avis, réalisations). 7. Résumé checklist + « Enregistre ».

#### M2 · Motion Post « Le test des 5 secondes » (10 s)
Chronomètre 5 s sur un navigateur, puis 3 cases : Quoi ? Pour qui ? Et ensuite ?

### PILIER 03 — Référencement et visibilité (vert dynamique)

#### R3-1 · « Pourquoi tes concurrents sont sur Google, et pas toi »
- **Objectif** : comprendre les grands leviers de visibilité sans promesse de position.
- **Hook** : « Tes concurrents ne sont pas forcément meilleurs que toi. Ils sont peut-être juste plus visibles. »
- **Voix off** :
  « Tes concurrents ne sont pas forcément meilleurs que toi. Ils sont peut-être juste plus visibles.
  Un client tape “électricien près de chez moi”. Trois noms apparaissent. Le tien n'y est pas. Pour lui, tu n'existes pas.
  Google classe les pages selon plusieurs leviers. Les principaux : un site bien structuré, des contenus qui répondent aux vraies questions, les bons mots-clés, une fiche Google Business complète, et un site rapide.
  Aucun de ces leviers ne garantit la première place. Mais ensemble, ils augmentent nettement tes chances d'être vu.
  Par où commencer ? Ta fiche Google Business : c'est gratuit, et c'est souvent ce qu'un client voit en premier. »
- **Storyboard** :
  1. Barre de recherche, la requête se tape. 2. 3 résultats apparaissent, une carte vide « Ton entreprise » grisée en bas. 3. Cinq leviers en icônes vertes s'assemblent comme un moteur (structure, contenu, mots-clés, fiche locale, vitesse). 4. Mention à l'écran : « Aucune position n'est garantie. » 5. Zoom sur une fiche Google Business, cases qui se remplissent.
- **Couverture** : « POURQUOI EUX ET PAS TOI SUR GOOGLE ? »
- **Légende Instagram** : « Être bon ne suffit pas. Il faut être trouvé. 🔍 Les 5 leviers à travailler, et le premier à faire dès aujourd'hui : ta fiche Google Business. #referencement #seo #visibilite #WELLWISH »
- **Version LinkedIn** : « La visibilité sur Google repose sur plusieurs leviers combinés : structure du site, contenus utiles, mots-clés, présence locale, performance technique. Aucun ne garantit une position, mais leur combinaison change la donne. Premier chantier, gratuit : la fiche Google Business Profile. #SEO #Visibilite #WELLWISH »
- **CTA** : « Vérifie ta fiche Google aujourd'hui. »

#### R3-2 · « SEO ou SEA : la différence en 40 secondes »
- **Objectif** : distinguer référencement naturel et publicité.
- **Hook** : « SEO, SEA… Tu mélanges ? Voilà la différence en 40 secondes. »
- **Voix off** :
  « SEO, SEA… Voilà la différence en 40 secondes.
  Le SEA, c'est la publicité sur Google : tu paies, tu apparais tout de suite. Tu arrêtes de payer, tu disparais.
  Le SEO, c'est le référencement naturel : tu travailles ton site et tes contenus, les résultats viennent plus lentement, mais ils restent.
  Image simple : le SEA, c'est louer un panneau publicitaire. Le SEO, c'est construire une boutique dans une rue passante.
  La bonne stratégie ? Souvent les deux : la pub pour démarrer vite, le référencement pour durer. »
- **Storyboard** : écran coupé en deux. À gauche « SEA » : pièce de monnaie → annonce « Sponsorisé » qui apparaît, robinet qui se coupe → elle disparaît. À droite « SEO » : briques qui s'empilent lentement → une boutique qui reste. Métaphore panneau / boutique. Conclusion : les deux ensemble.
- **Couverture** : « SEO VS SEA »
- **Légende Instagram** : « SEA = louer un panneau. SEO = construire ta boutique dans une rue passante. 🧱 Lequel te faut-il ? Souvent… les deux. #seo #sea #googleads #WELLWISH »
- **Version LinkedIn** : « SEA : visibilité immédiate tant que le budget tourne. SEO : construction plus lente, mais durable. La plupart des entreprises gagnent à combiner les deux selon leur horizon. #SEO #SEA #MarketingDigital #WELLWISH »
- **CTA** : « Enregistre pour l'expliquer à ton associé. »

#### C3 · Carrousel « Ta fiche Google Business : 6 points à vérifier » (7 pages)
Catégorie exacte · horaires à jour · photos réelles · description claire · réponses aux avis · publications régulières. Dernière page : checklist.

#### M3 · Motion Post « Être bon ne suffit pas. Il faut être trouvé. » (8 s)
Une carte d'entreprise invisible qui remonte dans une liste de résultats grâce à 5 icônes qui s'allument.

### PILIER 04 — Marketing digital et contenu (violet électrique)

#### R4-1 · « Publier tous les jours n'est pas une stratégie »
- **Objectif** : distinguer activité et stratégie.
- **Hook** : « Publier tous les jours ne veut pas dire avoir une stratégie. »
- **Voix off** :
  « Publier tous les jours ne veut pas dire avoir une stratégie.
  Une promo lundi, une citation mardi, une photo d'équipe mercredi… beaucoup d'efforts, et peu de clients.
  Le problème : chaque post doit avoir un rôle. Attirer, rassurer, ou convertir.
  Attirer : des contenus utiles qui répondent aux questions de ton client.
  Rassurer : des preuves, des coulisses, des réalisations.
  Convertir : une offre claire, au bon moment.
  Avant de publier, pose-toi une seule question : à quoi sert ce post dans le parcours de mon client ? »
- **Storyboard** : un fil Instagram se remplit de posts disparates qui s'empilent en désordre, puis tombent. Trois colonnes violettes « Attirer / Rassurer / Convertir » ; les posts se rangent chacun dans sa colonne. Un entonnoir se dessine. Question finale en grand.
- **Couverture** : « PUBLIER ≠ STRATÉGIE »
- **Légende Instagram** : « Chaque post doit avoir un rôle : attirer, rassurer ou convertir. 🎯 Regarde tes 9 derniers posts : tu sais dire à quoi servait chacun ? #strategiedigitale #reseauxsociaux #contenu #WELLWISH »
- **Version LinkedIn** : « La régularité n'est utile que si chaque contenu a une fonction. Trois rôles complémentaires : attirer avec des contenus utiles, rassurer avec des preuves, convertir avec une offre claire. Exercice : classez vos neuf dernières publications dans ces trois colonnes. #StrategieDeContenu #Marketing #WELLWISH »
- **CTA** : « Fais l'exercice sur tes 9 derniers posts. »

#### R4-2 · « Audience ou clientèle : la confusion qui coûte cher »
- **Objectif** : comprendre que les abonnés ne sont pas des clients.
- **Hook** : « 10 000 abonnés et zéro client ? C'est possible. »
- **Voix off** :
  « Des milliers d'abonnés et zéro client ? C'est possible.
  Une audience, ce sont des gens qui te regardent. Une clientèle, ce sont des gens qui t'achètent. Ce n'est pas la même chose.
  Si tes contenus amusent mais ne parlent jamais de leurs problèmes, tu attires du public… pas des acheteurs.
  La méthode : définis ton client idéal, son métier, ses blocages, ses questions. Puis crée des contenus qui y répondent.
  Mieux vaut 500 abonnés qui ont ton problème que 10 000 qui passent. »
- **Storyboard** : un compteur d'abonnés grimpe, un compteur « clients » reste à 0 (étiquette « exemple »). Une foule de pictos, un seul est surligné « client idéal ». Fiche persona qui se remplit (métier, blocages, questions). Les contenus ciblent ce persona. Conclusion.
- **Couverture** : « AUDIENCE ≠ CLIENTÈLE »
- **Légende Instagram** : « Mieux vaut 500 abonnés qui ont ton problème que 10 000 qui passent. 👥 Tu as défini ton client idéal ? #marketingdigital #persona #entrepreneur #WELLWISH »
- **Version LinkedIn** : « Une audience large ne se convertit pas mécaniquement en clientèle. Le point de départ est la définition du client idéal : son métier, ses blocages, ses questions. Les contenus qui y répondent attirent moins de monde, mais les bonnes personnes. #Persona #Marketing #WELLWISH »
- **CTA** : « Écris ton client idéal en une phrase en commentaire. »

#### C4 · Carrousel « Attirer, rassurer, convertir : la méthode en 3 étapes » (6 pages)
Couverture · le problème des posts sans rôle · Attirer (exemples) · Rassurer (exemples) · Convertir (exemples) · grille à recopier.

#### M4 · Motion Post « À quoi sert ce post ? » (8 s)
Un post s'envole et se range dans l'une des 3 colonnes : Attirer · Rassurer · Convertir.

### PILIER 05 — E-commerce et marques (jaune intense)

#### R5-1 · « Chiffre d'affaires n'est pas bénéfice »
- **Objectif** : comprendre la marge réelle d'un produit.
- **Hook** : « Tu vends beaucoup… mais tu gagnes combien, vraiment ? »
- **Voix off** :
  « Tu vends beaucoup… mais tu gagnes combien, vraiment ?
  Prenons une simulation : un produit vendu 30 euros.
  On retire le coût d'achat, 10 euros. La commission de la plateforme, 4,50. La livraison, 6. La publicité, 5. Les retours et les emballages, 2.
  Il reste… 2 euros 50. Moins de dix pour cent.
  Le chiffre d'affaires flatte, la marge décide. Calcule-la produit par produit, et coupe ce qui ne rapporte rien. »
- **Storyboard** : un ticket de 30 € (étiquette **« Simulation »**). Chaque coût le rogne comme des parts arrachées, avec le montant en jaune. Il reste une petite part de 2,50 €. Graphique en cascade. Conclusion « Le CA flatte, la marge décide ».
- **Couverture** : « 30 € VENDU, 2,50 € GAGNÉ ? » (« simulation »)
- **Légende Instagram** : « Le chiffre d'affaires flatte, la marge décide. 💸 Ta formule : prix − achat − commission − livraison − pub − retours. Fais-la sur ton best-seller. (Chiffres de la vidéo : simulation.) #ecommerce #rentabilite #ecommercant #WELLWISH »
- **Version LinkedIn** : « Un produit qui se vend bien n'est pas forcément rentable. Une simulation sur un article à 30 € montre qu'après coût d'achat, commission, livraison, publicité et retours, la marge peut tomber sous 10 %. Le pilotage doit se faire produit par produit. #Ecommerce #Rentabilite #WELLWISH »
- **CTA** : « Calcule la marge de ton best-seller. »

#### R5-2 · « Dépendre d'une seule marketplace, c'est risqué »
- **Objectif** : comprendre le risque de dépendance et comment le réduire.
- **Hook** : « Si ta marketplace coupe ton compte demain, il te reste quoi ? »
- **Voix off** :
  « Si ta marketplace suspend ton compte demain, il te reste quoi ?
  Les marketplaces apportent du trafic, c'est vrai. Mais les règles, les commissions et l'accès aux clients… c'est elles qui les fixent.
  Le risque : un changement d'algorithme, une hausse de commission, une suspension. Et tes ventes s'arrêtent d'un coup.
  La solution : répartir. Plusieurs canaux de vente, ta propre boutique, et surtout des données clients à toi : un e-mail, une newsletter.
  Les marketplaces sont un tremplin. Pas des fondations. »
- **Storyboard** : une boutique posée sur un seul pilier ; le pilier se fissure. Trois risques en icônes. Puis la boutique repose sur plusieurs piliers (marketplaces, site, newsletter). Conclusion « Tremplin, pas fondations ».
- **Couverture** : « UNE SEULE MARKETPLACE = UN SEUL PILIER »
- **Légende Instagram** : « Les marketplaces sont un tremplin, pas des fondations. 🏗️ Combien de canaux de vente as-tu aujourd'hui ? #ecommerce #marketplace #amazon #WELLWISH »
- **Version LinkedIn** : « La dépendance à une marketplace unique expose l'activité à des décisions extérieures : règles, commissions, suspension. Diversifier ses canaux et constituer sa propre base clients réduit ce risque. #Ecommerce #Marketplace #WELLWISH »
- **CTA** : « Dis-moi ton nombre de canaux en commentaire. »

#### C5 · Carrousel « Calcule la vraie rentabilité d'un produit » (6 pages)
Couverture · pourquoi le CA trompe · la formule · un exemple chiffré marqué « simulation » · les 3 leviers (prix, coûts, pub) · fiche à remplir.

#### M5 · Motion Post « Le CA flatte, la marge décide » (8 s)
Un billet de 30 € se fait grignoter jusqu'à 2,50 € (« simulation »).

---

## 3. Calendrier proposé (après validation)
- 2 Reels + 1 carrousel + 1 Motion Post par pilier, en alternant les piliers jour après jour.
- Rythme possible en janvier : 1 contenu pédagogique par jour sur Instagram, 1 par jour ouvré sur LinkedIn.
- Organisation GitHub : `05_Phase1_Pedagogique/<code>_<slug>/` avec sources, export Instagram, version LinkedIn, couverture.
- Les anciens contenus restent à leur place jusqu'à la fin de la série en cours (Buffer y pointe encore), puis passent dans `99_Archives/`.
