# Calendrier éditorial V2 — 12 semaines (24/12/2026 → 17/03/2027) — 2 publications par jour
# python3 content-v2/editorial-calendar/build_calendar.py → calendrier_v2.json / .csv / .md
import json, csv, datetime as dt, collections, os
HERE = os.path.dirname(os.path.abspath(__file__))
START = dt.date(2026, 12, 24)  # jeudi, lendemain de la fin de la phase 1 (phase 1 passée à 2/jour le 14/12)

PIL = {'A': 'WebApps, IA & automatisation', 'S': 'Sites, UX & conversion', 'M': 'Marketing & contenu', 'R': 'SEO & visibilité', 'E': 'E-commerce & marques'}
# (semaine, format, série, pilier, secteur, titre, objectif pédagogique)
FEED = [
 # MOIS 1 — prise de conscience
 (1,'R','PROBLEM','A','Restauration',"Les réservations perdues pendant le coup de feu","Voir le coût caché d'une prise de réservation uniquement par téléphone"),
 (1,'C','INSIGHT','S',None,"Pourquoi un beau site peut ne rapporter aucun client","Distinguer esthétique et conversion"),
 (1,'R','PROBLEM','A','BTP',"Le chantier qui dérape faute d'information partagée","Comprendre ce que coûte une info dispersée entre bureau et chantier"),
 (1,'M','TIPS','M',None,"Un post = une idée","Appliquer la règle du message unique"),
 (2,'R','PROBLEM','S','Immobilier',"Le site d'agence où l'on ne trouve pas les biens","Repérer les freins de navigation d'un site d'annonces"),
 (2,'C','INSIGHT','A',None,"4 signes que ton entreprise a dépassé ses outils","Savoir quand changer d'outils"),
 (2,'R','PROBLEM','S','Beauté',"Réserver en ligne : le parcours qui décourage","Repérer les étapes qui font abandonner une réservation"),
 (2,'M','TIPS','R',None,"Tape ton nom sur Google : le test en 30 secondes","Faire un premier diagnostic de visibilité"),
 (3,'R','PROBLEM','A','Nettoyage',"Le planning d'équipe refait chaque semaine sur WhatsApp","Mesurer le temps perdu à replanifier à la main"),
 (3,'C','INSIGHT','M',None,"Pourquoi tes publications ne touchent que tes proches","Comprendre la portée et le rôle de l'audience cible"),
 (3,'R','PROBLEM','S','Conseil',"L'expertise invisible : le consultant qu'on ne trouve pas","Comprendre pourquoi l'expertise ne suffit pas sans preuve en ligne"),
 (3,'M','TIPS','R',None,"Le titre de ta page, ta première vitrine sur Google","Écrire un titre de page clair"),
 (4,'R','PROBLEM','E','E-commerce',"Les questions sans réponse qui bloquent l'achat","Identifier les doutes qui font abandonner un achat"),
 (4,'C','INSIGHT','R',None,"Tes clients ne cherchent pas avec tes mots","Comprendre l'écart entre vocabulaire métier et recherche client"),
 (4,'R','PROBLEM','A','Transport',"« Elle arrive quand, ma livraison ? »","Comprendre le coût des appels de suivi"),
 (4,'M','TIPS','S',None,"Le formulaire trop long fait fuir","Réduire un formulaire à l'essentiel"),
 # MOIS 2 — transmission de connaissances
 (5,'R','LEARN','A',None,"C'est quoi une API ? Expliqué avec un serveur de restaurant","Comprendre ce qu'est une API"),
 (5,'C','LEARN','S',None,"UX : 5 mots pour parler de ton site","Maîtriser le vocabulaire de base de l'UX"),
 (5,'R','LEARN','M',None,"IA et contenus : ce qu'elle fait bien, ce qu'elle fait mal","Utiliser l'IA pour ses contenus en connaissant ses limites"),
 (5,'M','TIPS','M',None,"Un seul appel à l'action par contenu","Choisir un seul CTA"),
 (6,'R','LEARN','R',None,"Comment Google lit une page : exploration, indexation, classement","Comprendre les 3 étapes du référencement"),
 (6,'C','TIPS','A','Formation',"Organisme de formation : 4 étapes à automatiser","Automatiser inscriptions, convocations, attestations"),
 (6,'R','LEARN','S',None,"Le tunnel de conversion expliqué simplement","Comprendre le parcours visiteur → client"),
 (6,'M','INSIGHT','E',None,"Le panier moyen, le chiffre qu'on oublie","Savoir calculer et suivre le panier moyen"),
 (7,'R','LEARN','A',None,"Automatisation : déclencheur, condition, action","Comprendre la logique d'une automatisation"),
 (7,'C','LEARN','M',None,"Une ligne éditoriale en 4 étapes","Construire sa propre ligne éditoriale"),
 (7,'R','TIPS','E','Retail',"Click & collect : comment ça marche pour un commerce","Comprendre le retrait en magasin d'une commande en ligne"),
 (7,'M','TIPS','R',None,"Une page = une recherche","Associer chaque page à une intention de recherche"),
 (8,'R','LEARN','M',None,"Ce que veulent dire tes statistiques Instagram","Lire portée, interactions et enregistrements"),
 (8,'C','TIPS','S',None,"5 vérifications avant de mettre un site en ligne","Contrôler un site avant sa publication"),
 (8,'R','INSIGHT','A',None,"Logiciel du marché ou outil sur mesure : comment décider","Choisir entre outil standard et sur mesure"),
 (8,'M','TIPS','S',None,"Ce que l'œil lit en premier sur une page","Comprendre la hiérarchie visuelle"),
 # MOIS 3 — démonstrations et transformations (simulations signalées)
 (9,'R','TRANSFORM','A','BTP',"Avant/après : du devis papier au devis signé en ligne","Voir un processus de devis transformé (simulation)"),
 (9,'C','TRANSFORM','S','Conseil',"Avant/après : la page d'accueil d'un cabinet de conseil","Appliquer les règles de clarté (exemple fictif)"),
 (9,'R','LAB','A',None,"Démo : le formulaire qui crée la fiche client tout seul","Voir une automatisation de bout en bout (prototype)"),
 (9,'M','TRANSFORM','M',None,"Avant/après : un post illisible devenu clair","Appliquer hiérarchie et message unique"),
 (10,'R','LAB','A','Immobilier',"Démo : le suivi de dossier en ligne pour un locataire","Voir un espace client simple (prototype)"),
 (10,'C','TRANSFORM','R','Beauté',"Avant/après : la fiche Google d'un institut","Compléter une fiche locale (exemple fictif)"),
 (10,'R','TRANSFORM','E','E-commerce',"Avant/après : la fiche produit qui répond aux questions","Réécrire une fiche produit (exemple fictif)"),
 (10,'M','LAB','E',None,"Démo : 10 fiches produits rédigées avec l'IA, puis relues","Voir l'IA accélérer la rédaction, avec relecture humaine (prototype)"),
 (11,'R','LAB','A','Nettoyage',"Démo : le planning d'équipe qui se met à jour tout seul","Voir un planning partagé (prototype)"),
 (11,'C','TIPS','M',None,"Ton mois de contenus en 1 heure : la méthode","Planifier un mois de publications"),
 (11,'R','TRANSFORM','S','Formation',"Avant/après : la page d'inscription d'une formation","Simplifier un parcours d'inscription (exemple fictif)"),
 (11,'M','LAB','A',None,"Démo : un assistant qui répond aux questions fréquentes","Voir un assistant IA encadré (prototype)"),
 (12,'R','LAB','S',None,"Démo : tester son site sur mobile en 60 secondes","Faire soi-même un test mobile"),
 (12,'C','INSIGHT','M',None,"90 jours, 10 méthodes : le récapitulatif","Retenir les méthodes clés de la série"),
 (12,'R','TRANSFORM','M','Transport',"Avant/après : la présence LinkedIn d'un transporteur","Rendre visible une entreprise B2B (exemple fictif)"),
 (12,'M','INSIGHT','R',None,"SEO : 3 indicateurs à suivre chaque mois","Suivre sa visibilité sans outil complexe"),
]

# Sujets ajoutés pour le rythme de 2 publications par jour (validé le 14/12) : (mois, format, série, pilier, secteur, titre)
NEW = {1: [
 ('R','PROBLEM','A','Formation',"Les inscriptions gérées par e-mail : le dossier qui manque toujours"),
 ('R','PROBLEM','A','Conseil',"Les relances clients faites de mémoire"),
 ('R','PROBLEM','S','Restauration',"Le menu en PDF illisible sur téléphone"),
 ('R','PROBLEM','M','BTP',"Le chantier réussi que personne ne voit"),
 ('R','PROBLEM','R','Nettoyage',"Introuvable sur Google Maps"),
 ('R','PROBLEM','E','Retail',"La boutique sans vitrine en ligne"),
 ('R','PROBLEM','A','Transport',"Les bons de livraison papier qui se perdent"),
 ('R','PROBLEM','S','Beauté',"Le site où l'on ne trouve pas les prestations"),
 ('R','INSIGHT','A',None,"Le coût caché des copier-coller"),
 ('R','PROBLEM','M','Immobilier',"Les annonces qui se ressemblent toutes"),
 ('R','PROBLEM','A','Immobilier',"Les relances de loyers faites à la main"),
 ('R','PROBLEM','S','Formation',"La page formation sans programme ni dates"),
 ('R','PROBLEM','R','Conseil',"Le blog abandonné depuis deux ans"),
 ('R','TIPS','M',None,"3 signes que ton compte parle à la mauvaise cible"),
 ('R','PROBLEM','A','E-commerce',"Les commandes recopiées d'un outil à l'autre"),
 ('R','PROBLEM','E','E-commerce',"Les photos produits qui ne montrent pas l'essentiel"),
 ('R','INSIGHT','S',None,"Ton visiteur ne lit pas, il parcourt"),
 ('R','PROBLEM','A','Restauration',"Les stocks comptés sur un carnet"),
 ('R','PROBLEM','M','Transport',"L'entreprise B2B qui ne publie jamais"),
 ('R','PROBLEM','R','Retail',"Les horaires faux sur Google"),
 ('C','INSIGHT','A',None,"Les 5 tâches qui mangent le temps d'un dirigeant"),
 ('C','INSIGHT','S',None,"Pourquoi on quitte une page : 6 causes fréquentes"),
 ('C','TIPS','S',None,"Ta page Contact en 6 points"),
 ('C','INSIGHT','M',None,"Pourquoi personne ne commente tes posts"),
 ('C','TIPS','R',None,"Nom, adresse, téléphone : les infos à rendre identiques partout"),
 ('C','INSIGHT','E',None,"Pourquoi les clients abandonnent leur panier : 6 raisons fréquentes"),
 ('C','INSIGHT','A','Immobilier',"Agence immobilière : où passe le temps administratif"),
 ('C','TIPS','S','Restauration',"Le site de restaurant en 5 blocs"),
 ('C','INSIGHT','M',None,"Avant de lancer ta page, réponds à ces 5 questions"),
 ('C','TIPS','A',None,"Avant d'acheter un logiciel : 6 questions à se poser"),
 ('M','TIPS','A',None,"Note chaque tâche répétée cette semaine"),
 ('M','TIPS','S',None,"Ton numéro de téléphone doit être cliquable"),
 ('M','TIPS','M',None,"Publie quand ta cible est connectée"),
 ('M','TIPS','R',None,"Demande un avis juste après la prestation"),
 ('M','TIPS','E',None,"Une photo produit = un usage"),
 ('M','INSIGHT','A',None,"Ressaisir, c'est risquer l'erreur"),
 ('M','TIPS','S',None,"Un bouton = un verbe d'action"),
 ('M','TIPS','M',None,"Termine ton post par une question"),
 ('M','TIPS','R',None,"Réponds à tous tes avis, même les bons"),
 ('M','TIPS','S',None,"Ton site doit dire où tu interviens"),
], 2: [
 ('R','LEARN','A',None,"Le cloud expliqué avec une clé USB"),
 ('R','LEARN','A',None,"CRM : à quoi ça sert vraiment ?"),
 ('R','LEARN','S',None,"Responsive : ce que ça veut dire"),
 ('R','LEARN','M',None,"Storytelling : la structure en 3 actes pour un post"),
 ('R','LEARN','R',None,"Les mots-clés de longue traîne expliqués simplement"),
 ('R','LEARN','E',None,"Fiche produit : les 6 éléments qui rassurent"),
 ('R','TIPS','A','Nettoyage',"Équipes terrain : partager le planning sans WhatsApp"),
 ('R','LEARN','A',None,"No-code : créer un outil sans coder, c'est quoi ?"),
 ('R','LEARN','S',None,"Comment écrire un bon appel à l'action"),
 ('R','LEARN','M',None,"Le persona en 5 minutes"),
 ('R','LEARN','R',None,"Comment fonctionnent les avis Google"),
 ('R','INSIGHT','A',None,"IA : 5 usages concrets pour une petite entreprise"),
 ('R','TIPS','S','Beauté',"Réservation en ligne : les 4 réglages indispensables"),
 ('R','LEARN','M',None,"Ce qui fait circuler un post sur Instagram"),
 ('R','LEARN','A',None,"Synchroniser ses outils : comment ça marche"),
 ('R','LEARN','E','Retail',"Un seul stock pour la boutique et le site : le principe"),
 ('R','LEARN','S',None,"Le cadenas du navigateur : pourquoi le HTTPS compte"),
 ('R','TIPS','R','Restauration',"Restaurants : 3 réglages Google avant le service du soir"),
 ('R','LEARN','A',None,"Base de données : un tableur qui a grandi"),
 ('R','TIPS','M','BTP',"Artisans : quoi publier quand on n'a pas le temps"),
 ('C','LEARN','A',None,"Le glossaire du digital en 10 mots"),
 ('C','TIPS','A','Transport',"Suivi de livraison : 4 étapes à automatiser"),
 ('C','TIPS','A','Conseil',"Consultants : le circuit devis-facture idéal"),
 ('C','LEARN','S',None,"Les 7 pages indispensables d'un site vitrine"),
 ('C','TIPS','S',None,"Écrire pour le web : 6 règles simples"),
 ('C','TIPS','S','Immobilier',"Agence immobilière : la fiche de bien idéale"),
 ('C','TIPS','M',None,"Une idée, cinq formats : recycler un contenu"),
 ('C','LEARN','M',None,"Les 5 indicateurs à suivre sur tes réseaux"),
 ('C','LEARN','R',None,"Le référencement local en 5 étapes"),
 ('C','TIPS','E',None,"Obtenir des avis sur sa boutique en ligne"),
 ('M','TIPS','A',None,"Un modèle de réponse pour les questions fréquentes"),
 ('M','LEARN','A',None,"API ou webhook : la différence en 15 secondes"),
 ('M','TIPS','S',None,"Ton texte se lit-il en plein soleil ?"),
 ('M','TIPS','S',None,"La taille de texte minimum sur mobile"),
 ('M','TIPS','S',None,"Ton logo doit ramener à l'accueil"),
 ('M','TIPS','M',None,"Les mêmes couleurs sur tous tes posts"),
 ('M','LEARN','M',None,"Portée ou impressions : la différence"),
 ('M','TIPS','R',None,"Un nom de fichier image qui décrit l'image"),
 ('M','TIPS','R',None,"Une page par zone d'intervention ?"),
 ('M','TIPS','E',None,"Montre la taille réelle de ton produit"),
], 3: [
 ('R','LAB','A','Restauration',"Démo : la réservation en ligne, côté restaurateur"),
 ('R','TRANSFORM','A','Formation',"Avant/après : les inscriptions d'un organisme de formation"),
 ('R','LAB','A','Transport',"Démo : le lien de suivi envoyé au client"),
 ('R','LAB','A',None,"Démo : un tableau de bord qui se met à jour seul"),
 ('R','TRANSFORM','S','Restauration',"Avant/après : le menu PDF devenu page web"),
 ('R','TRANSFORM','S','Nettoyage',"Avant/après : le site d'une entreprise de nettoyage"),
 ('R','TRANSFORM','M','Beauté',"Avant/après : le compte Instagram d'un institut"),
 ('R','TRANSFORM','R','Conseil',"Avant/après : un article de blog optimisé"),
 ('R','LAB','E','E-commerce',"Démo : un parcours d'achat en 3 clics"),
 ('R','LAB','A',None,"Démo : l'IA qui résume un e-mail client et propose une réponse"),
 ('R','TRANSFORM','A','Conseil',"Avant/après : le suivi des missions d'un consultant"),
 ('R','LAB','S',None,"Démo : on audite une page d'accueil en direct"),
 ('R','TRANSFORM','M','Retail',"Avant/après : la vitrine Instagram d'une boutique"),
 ('R','LAB','R',None,"Démo : trouver les mots que tapent tes clients"),
 ('R','TRANSFORM','E','Retail',"Avant/après : un commerce qui ajoute le click & collect"),
 ('R','LAB','A','BTP',"Démo : le rapport de chantier photo en 2 minutes"),
 ('R','TRANSFORM','S','Immobilier',"Avant/après : la fiche d'un bien en ligne"),
 ('R','LAB','M',None,"Démo : un Reel devenu carrousel et post LinkedIn"),
 ('R','INSIGHT','A',None,"Ce que l'automatisation ne remplacera pas"),
 ('R','TRANSFORM','S','BTP',"Avant/après : le site d'un artisan"),
 ('C','TRANSFORM','A',None,"Avant/après : la gestion des congés d'une petite équipe"),
 ('C','LAB','A',None,"Pas à pas : construire une automatisation"),
 ('C','TRANSFORM','S',None,"Avant/après : 5 accroches de page d'accueil réécrites"),
 ('C','TRANSFORM','S','Formation',"Avant/après : le catalogue de formations"),
 ('C','INSIGHT','S',None,"Comment savoir si un site fonctionne"),
 ('C','TRANSFORM','M',None,"Avant/après : 5 accroches de posts réécrites"),
 ('C','TRANSFORM','M','BTP',"Avant/après : la page LinkedIn d'une entreprise du BTP"),
 ('C','TRANSFORM','R',None,"Avant/après : les titres de 5 pages"),
 ('C','LAB','R',None,"Pas à pas : suivre sa visibilité avec la Search Console"),
 ('C','TRANSFORM','E',None,"Avant/après : la page À propos d'une marque"),
 ('M','TRANSFORM','A',None,"Avant/après : le tableur devenu application"),
 ('M','LAB','A',None,"Démo : la notification qui prévient l'équipe"),
 ('M','TRANSFORM','S',None,"Avant/après : un bouton de contact"),
 ('M','TRANSFORM','S',None,"Avant/après : un formulaire de 12 à 4 champs"),
 ('M','TRANSFORM','M',None,"Avant/après : une bio Instagram"),
 ('M','TRANSFORM','M',None,"Avant/après : une légende de post"),
 ('M','LAB','M',None,"Démo : programmer ses posts de la semaine"),
 ('M','TRANSFORM','R',None,"Avant/après : la réponse à un avis négatif"),
 ('M','LAB','R',None,"Démo : vérifier qu'une page est bien indexée"),
 ('M','TRANSFORM','E',None,"Avant/après : une photo produit retravaillée"),
]}
OBJ = {'PROBLEM': "Identifier le problème, ses conséquences et son mécanisme", 'LEARN': "Comprendre une notion et savoir l'expliquer",
       'TIPS': "Appliquer le conseil immédiatement", 'INSIGHT': "Comprendre les causes pour mieux décider",
       'TRANSFORM': "Voir la méthode appliquée (exemple fictif)", 'LAB': "Voir la solution fonctionner (prototype, simulation)"}

STORY_TYPES = ['Quiz', 'Vrai ou faux', 'Sondage', 'Auto-diagnostic', 'Question métier', 'Mini-démo', 'Conseil rapide', 'Coulisses']
STORIES = [
 (1,'Sondage','Comment prends-tu tes réservations / rendez-vous ?'),(1,'Vrai ou faux','« Un beau site suffit pour avoir des clients. »'),(1,'Coulisses','Comment on prépare un Reel pédagogique'),
 (2,'Auto-diagnostic','Tes outils te font-ils perdre du temps ? 4 questions'),(2,'Quiz','Combien d\'étapes pour réserver chez toi ?'),(2,'Conseil rapide','Afficher ses disponibilités en temps réel'),
 (3,'Question métier','Quel titre a ta page d\'accueil sur Google ?'),(3,'Vrai ou faux','« Plus je publie, plus je touche de monde. »'),(3,'Sondage','Ton site montre-t-il des preuves (avis, réalisations) ?'),
 (4,'Quiz','Quel mot tape vraiment ton client ?'),(4,'Mini-démo','Ajouter une FAQ à une fiche produit'),(4,'Auto-diagnostic','Ton formulaire de contact : trop long ?'),
 (5,'Quiz','API, application, logiciel : qui fait quoi ?'),(5,'Vrai ou faux','« L\'IA sait toujours vrai. »'),(5,'Conseil rapide','Un seul CTA par post'),
 (6,'Quiz','Exploration, indexation, classement : dans quel ordre ?'),(6,'Question métier','Formateurs : quelle tâche administrative vous pèse le plus ?'),(6,'Sondage','Connais-tu ton panier moyen ?'),
 (7,'Mini-démo','Une automatisation en 3 blocs'),(7,'Vrai ou faux','« Le click & collect, c\'est réservé aux grandes enseignes. »'),(7,'Coulisses','Comment on écrit une ligne éditoriale'),
 (8,'Quiz','Portée ou impressions : quelle différence ?'),(8,'Auto-diagnostic','Outil standard ou sur mesure ? 5 questions'),(8,'Conseil rapide','Le titre d\'abord, les détails ensuite'),
 (9,'Sondage','Tes devis : papier, PDF ou en ligne ?'),(9,'Mini-démo','Un formulaire qui remplit une fiche client'),(9,'Vrai ou faux','« Une page d\'accueil doit tout dire. »'),
 (10,'Question métier','Gestion locative : quelle question vos locataires posent le plus ?'),(10,'Quiz','Quelle info manque le plus sur une fiche Google ?'),(10,'Coulisses','Comment on construit un prototype'),
 (11,'Sondage','Ton planning d\'équipe : outil ou messages ?'),(11,'Conseil rapide','Bloquer 1 heure par mois pour ses contenus'),(11,'Mini-démo','Un assistant qui répond à une question fréquente'),
 (12,'Auto-diagnostic','Ton site sur mobile : 5 points à vérifier'),(12,'Sondage','Quelle méthode de la série vas-tu appliquer ?'),(12,'Question métier','Quel sujet veux-tu pour la suite ?'),
]
FMT = {'R': ('Reel', 'reels'), 'C': ('Carrousel', 'carousels'), 'M': ('Motion Post', 'motion-posts')}
STORY_SLOT = [((wd - START.weekday()) % 7, hh) for wd, hh in [(1, '12:00'), (4, '12:00'), (6, '20:00')]]  # mar, ven, dim
MONTH = {1: 'Mois 1 · Prise de conscience', 2: 'Mois 2 · Méthodes', 3: 'Mois 3 · Démonstrations'}
PILOTS = {'V2-S01-R1': 'WELL PROBLEM', 'V2-S01-C1': 'WELL INSIGHT', 'V2-S05-R1': 'WELL LEARN', 'V2-S09-R2': 'WELL LAB', 'V2-S09-M1': 'WELL TRANSFORM', 'V2-S01-M1': 'WELL TIPS'}
# 2 publications par jour : créneau 1 = 12 h 30 en semaine, 10 h le week-end (carrousel ou Motion Post en alternance) ; créneau 2 = 18 h (Reel)
rows = []
newq = {m: {f: [x for x in NEW[m] if x[0] == f] for f in 'RCM'} for m in NEW}
for w in range(1, 13):
    m = (w - 1) // 4 + 1
    old = {f: [x for x in FEED if x[0] == w and x[1] == f] for f in 'RCM'}
    plan = []  # (jour, heure, format)
    for day in range(7):
        a_fmt = 'C' if (day % 2 == 0) == (w % 2 == 1) or (day == 6 and w % 2 == 1) else 'M'
        if day == 6: a_fmt = 'C' if w % 2 == 1 else 'M'
        plan.append((day, '10:00' if (START + dt.timedelta(days=day)).weekday() >= 5 else '12:30', a_fmt)); plan.append((day, '18:00', 'R'))
    cnt = {'R': 0, 'C': 0, 'M': 0}
    for day, hh, f in plan:
        if old[f]:
            _, _, s_, p, sec, title, obj = old[f].pop(0)
        else:
            _, s_, p, sec, title = newq[m][f].pop(0); obj = OBJ[s_]
        cnt[f] += 1
        d = START + dt.timedelta(weeks=w - 1, days=day); cid = f'V2-S{w:02d}-{f}{cnt[f]}'
        rows.append({'id': cid, 'date': f'{d.isoformat()} {hh}', 'semaine': w, 'mois': MONTH[m], 'format': FMT[f][0], 'serie': 'WELL ' + s_,
                     'pilier': PIL[p], 'secteur': sec or '', 'titre': title, 'objectif': obj, 'linkedin': '',
                     'statut': 'pilote produit' if cid in ('V2-S01-C1', 'V2-S01-R1', 'V2-S01-M1') else 'à produire'})
assert all(not v for m in newq for v in newq[m].values()), 'sujets non placés'
for i, (w, t, title) in enumerate(STORIES):
    k = i % 3; day, hh = STORY_SLOT[k]; d = START + dt.timedelta(weeks=w - 1, days=day)
    cid = f'V2-S{w:02d}-ST{k + 1}'
    rows.append({'id': cid, 'date': f'{d.isoformat()} {hh}', 'semaine': w, 'mois': MONTH[(w - 1) // 4 + 1], 'format': 'Story', 'serie': 'WELL TIPS' if t in ('Conseil rapide', 'Mini-démo') else 'Stories interactives',
                 'pilier': '', 'secteur': '', 'titre': f'{t} — {title}', 'objectif': "Interaction et écoute de l'audience", 'linkedin': '',
                 'statut': 'pilote produit' if w == 1 else 'à produire'})
# Déclinaisons LinkedIn : chaque carrousel (PDF, mardi 8 h 30) + un Reel par semaine en post texte + vidéo (jeudi 8 h 30)

# Semaine 1 retravaillée le 18/12 à la demande de Filipe : séries variées, un métier différent par Reel, appel à contacter WELLWISH partout.
# Les pilotes LEARN (API) et TRANSFORM (avant/après) sont avancés en semaine 1 ; leurs créneaux d'origine (S05, S09) reçoivent un nouveau sujet.
W1 = {
 'V2-S01-R2': ('WELL LEARN', 'A', '', "C'est quoi une API ? (pilote V2-S05-R1 avancé)", 'pilote produit'),
 'V2-S01-R3': ('WELL INSIGHT', 'A', 'Beauté', 'Coiffure / institut : pourquoi les clients oublient leur rendez-vous', 'produit — à valider'),
 'V2-S01-R4': ('WELL PROBLEM', 'A', 'Garage', '« Elle est prête, ma voiture ? » : l’info bloquée dans l’atelier', 'produit — à valider'),
 'V2-S01-R5': ('WELL TIPS', 'R', 'Artisans', "Fuite d'eau à 22 h : 3 réflexes pour être trouvé sur Google", 'produit — à valider'),
 'V2-S01-R6': ('WELL LEARN', 'A', 'Auto-école', "L'automatisation expliquée simplement", 'produit — à valider'),
 'V2-S01-R7': ('WELL PROBLEM', 'A', 'Commerce', 'Les commandes des fêtes notées sur des post-it', 'produit — à valider'),
 'V2-S01-C2': ('WELL INSIGHT', 'A', '', "Les 5 tâches qui mangent le temps d'un dirigeant", 'produit — à valider'),
 'V2-S01-C3': ('WELL LEARN', 'S', '', 'Le glossaire du digital en 10 mots', 'produit — à valider'),
 'V2-S01-C4': ('WELL TIPS', 'S', '', 'Ta page Contact en 6 points', 'produit — à valider'),
 'V2-S01-M2': ('WELL TRANSFORM', 'M', '', 'Avant/après : le post illisible (pilote V2-S09-M1 avancé)', 'pilote produit'),
 'V2-S01-M3': ('WELL TIPS', 'S', '', 'Ton numéro de téléphone doit être cliquable', 'produit — à valider'),
 'V2-S05-R1': ('WELL LEARN', 'S', '', "Nom de domaine et hébergement : la différence", 'à produire'),
 'V2-S09-M1': ('WELL TRANSFORM', 'R', 'Retail', 'Avant/après : la fiche Google Maps d’un commerce', 'à produire'),
}
for r in rows:
    if r['id'] in W1:
        se, p, sec, ti, st = W1[r['id']]
        r.update(serie=se, pilier=PIL[p], secteur=sec, titre=ti, statut=st)

for r in rows:  # 2 posts LinkedIn par semaine : le 1er carrousel (PDF) et le 2e Reel de la semaine
    if r['id'].endswith('-C1'): r['linkedin'] = 'Carrousel PDF · mardi suivant 8 h 30'
    if r['id'].endswith('-R2'): r['linkedin'] = 'Post vidéo + texte vouvoyé · jeudi 8 h 30'
rows.sort(key=lambda r: r['date'])

json.dump(rows, open(f'{HERE}/calendrier_v2.json', 'w'), ensure_ascii=False, indent=1)
with open(f'{HERE}/calendrier_v2.csv', 'w', newline='') as fh:
    wr = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); wr.writeheader(); wr.writerows(rows)
feed = [r for r in rows if r['format'] != 'Story']
pc = collections.Counter(r['pilier'] for r in feed); sc = collections.Counter(r['serie'] for r in feed)
md = ['# Calendrier éditorial V2 — 24/12/2026 → 17/03/2027', '',
      f"**{len(rows)} contenus** : {sum(r['format']=='Reel' for r in rows)} Reels · {sum(r['format']=='Carrousel' for r in rows)} carrousels · "
      f"{sum(r['format']=='Motion Post' for r in rows)} Motion Posts · {sum(r['format']=='Story' for r in rows)} stories · "
      f"{sum(bool(r['linkedin']) for r in rows)} déclinaisons LinkedIn.", '',
      'Rythme validé le 14/12 : **2 publications par jour** — 12 h 30 en semaine / 10 h le week-end (carrousel ou Motion Post en alternance) et 18 h (Reel) — + 3 stories par semaine (mar 12 h, ven 12 h, dim 20 h) + 2 posts LinkedIn par semaine.', '',
      '**Répartition par pilier (hors stories)** : ' + ' · '.join(f'{k} {v} ({round(100*v/len(feed))} %)' for k, v in pc.most_common()), '',
      '**Répartition par série (hors stories)** : ' + ' · '.join(f'{k} {v}' for k, v in sc.most_common()), '',
      '**Secteurs couverts** : ' + ', '.join(sorted({r['secteur'] for r in rows if r['secteur']})), '']
for m in MONTH.values():
    md += [f'## {m}', '', '| ID | Date | Format | Série | Pilier | Secteur | Sujet | Statut |', '|---|---|---|---|---|---|---|---|']
    md += [f"| {r['id']} | {r['date']} | {r['format']} | {r['serie']} | {r['pilier']} | {r['secteur']} | {r['titre']} | {r['statut']} |" for r in rows if r['mois'] == m]
    md.append('')
open(f'{HERE}/CALENDRIER_V2.md', 'w').write('\n'.join(md))
print(len(rows), dict(pc), dict(sc))
