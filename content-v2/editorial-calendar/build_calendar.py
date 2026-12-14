# Calendrier éditorial V2 — 12 semaines (21/12/2026 → 14/03/2027)
# python3 content-v2/editorial-calendar/build_calendar.py → calendrier_v2.json / .csv / .md
import json, csv, datetime as dt, collections, os
HERE = os.path.dirname(os.path.abspath(__file__))
START = dt.date(2026, 12, 21)  # lundi, lendemain de la fin de la phase 1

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
SLOT = {'R': [(0, '18:00'), (3, '18:00')], 'C': [(2, '12:30')], 'M': [(5, '10:00')]}  # lun & jeu 18 h, mer 12 h 30, sam 10 h
STORY_SLOT = [(1, '12:00'), (4, '12:00'), (6, '18:00')]  # mar, ven, dim
MONTH = {1: 'Mois 1 · Prise de conscience', 2: 'Mois 2 · Méthodes', 3: 'Mois 3 · Démonstrations'}
PILOTS = {'V2-S01-R1': 'WELL PROBLEM', 'V2-S01-C1': 'WELL INSIGHT', 'V2-S05-R1': 'WELL LEARN', 'V2-S09-R2': 'WELL LAB', 'V2-S09-M1': 'WELL TRANSFORM', 'V2-S01-M1': 'WELL TIPS'}

rows, cnt = [], collections.Counter()
for (w, f, s, p, sec, title, obj) in FEED:
    k = cnt[(w, f)]; cnt[(w, f)] += 1
    day, hh = SLOT[f][k]
    d = START + dt.timedelta(weeks=w - 1, days=day)
    cid = f'V2-S{w:02d}-{f}{k + 1}'
    rows.append({'id': cid, 'date': f'{d.isoformat()} {hh}', 'semaine': w, 'mois': MONTH[(w - 1) // 4 + 1], 'format': FMT[f][0], 'serie': 'WELL ' + s,
                 'pilier': PIL[p], 'secteur': sec or '', 'titre': title, 'objectif': obj, 'linkedin': '',
                 'statut': 'pilote produit' if cid in PILOTS else 'à produire'})
for i, (w, t, title) in enumerate(STORIES):
    k = i % 3; day, hh = STORY_SLOT[k]; d = START + dt.timedelta(weeks=w - 1, days=day)
    cid = f'V2-S{w:02d}-ST{k + 1}'
    rows.append({'id': cid, 'date': f'{d.isoformat()} {hh}', 'semaine': w, 'mois': MONTH[(w - 1) // 4 + 1], 'format': 'Story', 'serie': 'WELL TIPS' if t in ('Conseil rapide', 'Mini-démo') else 'Stories interactives',
                 'pilier': '', 'secteur': '', 'titre': f'{t} — {title}', 'objectif': 'Interaction et écoute de l\'audience', 'linkedin': '',
                 'statut': 'pilote produit' if w == 1 else 'à produire'})
# Déclinaisons LinkedIn : chaque carrousel (PDF, mardi 8 h 30) + un Reel par semaine en post texte + vidéo (jeudi 8 h 30)
for r in rows:
    if r['format'] == 'Carrousel': r['linkedin'] = 'Carrousel PDF · mardi suivant 8 h 30'
    if r['format'] == 'Reel' and r['id'].endswith('R2'): r['linkedin'] = 'Post vidéo + texte vouvoyé · jeudi 8 h 30'
rows.sort(key=lambda r: r['date'])

json.dump(rows, open(f'{HERE}/calendrier_v2.json', 'w'), ensure_ascii=False, indent=1)
with open(f'{HERE}/calendrier_v2.csv', 'w', newline='') as fh:
    wr = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); wr.writeheader(); wr.writerows(rows)
feed = [r for r in rows if r['format'] != 'Story']
pc = collections.Counter(r['pilier'] for r in feed); sc = collections.Counter(r['serie'] for r in feed)
md = ['# Calendrier éditorial V2 — 21/12/2026 → 14/03/2027', '',
      f"**{len(rows)} contenus** : {sum(r['format']=='Reel' for r in rows)} Reels · {sum(r['format']=='Carrousel' for r in rows)} carrousels · "
      f"{sum(r['format']=='Motion Post' for r in rows)} Motion Posts · {sum(r['format']=='Story' for r in rows)} stories · "
      f"{sum(bool(r['linkedin']) for r in rows)} déclinaisons LinkedIn.", '',
      'Rythme hebdomadaire : Reel lundi 18 h · story mardi 12 h · carrousel mercredi 12 h 30 · Reel jeudi 18 h · story vendredi 12 h · Motion Post samedi 10 h · story dimanche 18 h.', '',
      '**Répartition par pilier (hors stories)** : ' + ' · '.join(f'{k} {v} ({round(100*v/len(feed))} %)' for k, v in pc.most_common()), '',
      '**Répartition par série (hors stories)** : ' + ' · '.join(f'{k} {v}' for k, v in sc.most_common()), '',
      '**Secteurs couverts** : ' + ', '.join(sorted({r['secteur'] for r in rows if r['secteur']})), '']
for m in MONTH.values():
    md += [f'## {m}', '', '| ID | Date | Format | Série | Pilier | Secteur | Sujet | Statut |', '|---|---|---|---|---|---|---|---|']
    md += [f"| {r['id']} | {r['date']} | {r['format']} | {r['serie']} | {r['pilier']} | {r['secteur']} | {r['titre']} | {r['statut']} |" for r in rows if r['mois'] == m]
    md.append('')
open(f'{HERE}/CALENDRIER_V2.md', 'w').write('\n'.join(md))
print(len(rows), dict(pc), dict(sc))
