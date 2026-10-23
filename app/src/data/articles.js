// Articles du site : des pages de fond, écrites pour répondre à ce que les
// étudiants cherchent (sur Google comme sur le site), et qui restent vraies
// d'une année sur l'autre.
//
// « essentiel » : trois ou quatre phrases courtes, affichées en tête de
// l'article pour qui ne lira pas tout.
//
// Le corps suit la mise en forme de RichText : « # » pour un intertitre,
// « - » pour une puce, « 1. » pour une étape, et [texte](adresse) pour un
// lien. Chaque fait daté renvoie à sa source officielle : une date
// d'inscription recopiée et périmée ferait plus de mal que pas de date.

export const ARTICLES = [
  {
    slug: 'prevention-violences-sexistes-et-sexuelles',
    publie: '2026-10-23',
    modifie: '2026-10-23',
    titre: {
      fr: 'Violences sexistes et sexuelles : prévenir, réagir, signaler',
      en: 'Sexual and gender-based violence: prevent, react, report',
    },
    chapo: {
      fr: "Ce que recouvrent les violences sexistes et sexuelles, comment réagir en soirée ou en cours, et à qui s'adresser quand on est victime ou témoin à l'IAE Paris-Sorbonne.",
      en: 'What sexual and gender-based violence covers, how to react at a party or in class, and who to contact as a victim or witness at IAE Paris-Sorbonne.',
    },
    essentiel: {
      fr: [
        'Danger immédiat : 17 ou 112. Si vous ne pouvez pas parler, SMS au 114.',
        "Sans consentement libre et clair, c'est non.",
        "Témoin : interrompre, demander de l'aide, rester avec la personne.",
        "Signaler : la cellule VSS de l'IAE, par mail, ou une sentinelle.",
      ],
      en: [
        'Immediate danger: 17 or 112. If you cannot speak, text 114.',
        "Without free and clear consent, it's a no.",
        'Witness: interrupt, get help, stay with the person.',
        "Report: IAE's VSS unit, by email, or a sentinel.",
      ],
    },
    corps: {
      fr: `# De quoi parle-t-on
Les violences sexistes et sexuelles (VSS) sont tous les comportements sexuels ou sexistes imposés à quelqu'un, de la blague répétée jusqu'au viol. Toutes sont interdites, en cours, en soirée comme en ligne.
- Outrage sexiste : propos ou comportement sexiste qui humilie ou intimide.
- Harcèlement sexuel : propos ou gestes répétés, ou une seule pression grave pour obtenir un acte sexuel.
- Cyberharcèlement : messages, photos ou montages diffusés sans accord, y compris dans un groupe de promo.
- Agression sexuelle : tout contact sexuel sans consentement. Viol : toute pénétration ou acte bucco-génital sans consentement.

# Le consentement
Il doit être libre, clair et donné sur le moment, et peut être retiré à tout instant. Une personne endormie, ivre ou droguée ne peut pas consentir. Ne pas dire « non » ne veut pas dire « oui ».

# En soirée
- Surveillez votre verre et celui de vos amis. Malaise, somnolence ou trou de mémoire soudain après un verre : appelez le 15 et ne restez pas seul.
- Repartez à plusieurs et prévenez quelqu'un de votre trajet.
- Quelqu'un insiste, ou s'isole avec une personne qui n'est pas en état : intervenez ou alertez le lieu et les organisateurs.

# Si vous êtes témoin
1. Interrompre : faire diversion, proposer à la personne de venir avec vous.
2. Demander de l'aide : amis, personnel du bar, sécurité, organisateurs.
3. Rester avec la personne et l'orienter vers les contacts ci-dessous.
4. Noter ce que vous avez vu (date, heure, lieu) : votre témoignage pourra compter.

# Signaler à l'IAE
L'IAE Paris-Sorbonne a sa propre cellule de lutte contre les discriminations, les VSS et les harcèlements. Elle accompagne les victimes et traite les situations, pour les étudiants comme pour le personnel.
- Écrire à la cellule : [cellule.discri-harcelement@iae.pantheonsorbonne.fr](mailto:cellule.discri-harcelement@iae.pantheonsorbonne.fr).
- Ou parler à une sentinelle : des étudiants et des membres du personnel formés, qui écoutent, conseillent et orientent vers la cellule si vous êtes d'accord, en toute confidentialité.
- Les noms des sentinelles et des membres de la cellule sont sur la [page de l'IAE](https://www.iae-paris.com/fr/prevenir-les-discriminations-les-vss-et-les-harcelements).
- Autre possibilité : le [dispositif de signalement de l'université Paris 1 Panthéon-Sorbonne](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement), à laquelle l'IAE est associé.

# Numéros utiles
- 17 : police. 112 : urgences. 15 : SAMU. 114 : urgences par SMS.
- 3919 : Violences Femmes Info, anonyme et gratuit.
- 116 006 : France Victimes, 7 jours sur 7.
- Signalement en ligne à la police, 24 h/24 : [service-public.fr/cmi](https://www.service-public.fr/cmi).

# Parler au BDE
Un événement du BDE est concerné, ou vous ne savez pas par où commencer ? Écrivez à [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com). Le BDE vous écoute et vous oriente ; il ne remplace ni la cellule de l'IAE ni une plainte.`,
      en: `# What it covers
Sexual and gender-based violence is any sexual or sexist behaviour imposed on someone, from repeated jokes to rape. All of it is prohibited, in class, at parties and online.
- Sexist insult: sexist remarks or behaviour that humiliate or intimidate.
- Sexual harassment: repeated remarks or gestures, or a single serious pressure to obtain a sexual act.
- Cyberbullying: messages, photos or edited images shared without consent, including in a class group chat.
- Sexual assault: any sexual contact without consent. Rape: any penetration or oral-genital act without consent.

# Consent
It must be free, clear and given at the time, and it can be withdrawn at any moment. Someone who is asleep, drunk or drugged cannot consent. Not saying "no" does not mean "yes".

# At parties
- Watch your drink and your friends' drinks. Sudden dizziness, drowsiness or a memory blank after a drink: call 15 and don't stay alone.
- Leave in a group and tell someone your route home.
- Someone keeps insisting, or goes off alone with a person who is not in a fit state: step in or alert the venue and the organisers.

# If you are a witness
1. Interrupt: create a distraction, ask the person to come with you.
2. Get help: friends, bar staff, security, organisers.
3. Stay with the person and point them to the contacts below.
4. Write down what you saw (date, time, place): your account may matter.

# Reporting to IAE
IAE Paris-Sorbonne has its own unit against discrimination, sexual and gender-based violence and harassment. It supports victims and handles cases, for students and staff alike.
- Email the unit: [cellule.discri-harcelement@iae.pantheonsorbonne.fr](mailto:cellule.discri-harcelement@iae.pantheonsorbonne.fr).
- Or talk to a sentinel: trained students and staff members who listen, advise and, with your consent, refer you to the unit, in strict confidence.
- The names of the sentinels and unit members are on the [IAE page](https://www.iae-paris.com/fr/prevenir-les-discriminations-les-vss-et-les-harcelements) (in French).
- Another option: the [reporting system of Université Paris 1 Panthéon-Sorbonne](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement) (in French), which IAE is associated with.

# Useful numbers
- 17: police. 112: emergency. 15: ambulance (SAMU). 114: emergency by text.
- 3919: Violences Femmes Info, free and anonymous.
- 116 006: France Victimes, 7 days a week.
- Online report to the police, 24/7: [service-public.fr/cmi](https://www.service-public.fr/cmi).

# Talk to the BDE
A BDE event is involved, or you are not sure where to start? Email [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com). The BDE will listen and point you to the right people; it does not replace the IAE unit or a police report.`,
    },
    sources: [
      { nom: 'IAE Paris-Sorbonne : prévenir les discriminations, les VSS et les harcèlements', url: 'https://www.iae-paris.com/fr/prevenir-les-discriminations-les-vss-et-les-harcelements' },
      { nom: 'Université Paris 1 Panthéon-Sorbonne : dispositif de signalement', url: 'https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement' },
    ],
  },
  {
    slug: 'pre-rentree-iae-paris-sorbonne',
    publie: '2026-10-23',
    modifie: '2026-10-23',
    titre: {
      fr: "Pré-rentrée à l'IAE Paris-Sorbonne : le guide des nouveaux étudiants",
      en: 'Starting at IAE Paris-Sorbonne: the new student guide',
    },
    chapo: {
      fr: "CVEC, inscription, alternance, outils de l'IAE, campus Ponscarme, week-end d'intégration : tout ce qu'il faut faire entre l'admission et le premier jour de cours.",
      en: 'CVEC, enrolment, work-study, IAE tools, the Ponscarme campus, the welcome weekend: everything to do between your admission and your first day of class.',
    },
    essentiel: {
      fr: [
        "La CVEC d'abord : 105 €, attestation demandée à l'inscription.",
        "Inscription et scolarité : l'IAE et votre gestionnaire de formation.",
        'Planning sur la Web App de l\'IAE, cours et travaux sur l\'EPI.',
        'Campus : 11-15 rue Ponscarme, Paris 13e (métro Olympiades).',
      ],
      en: [
        'CVEC first: €105, certificate required to enrol.',
        'Enrolment and admin: IAE and your programme coordinator.',
        'Timetable on the IAE web app, courses and coursework on the EPI.',
        'Campus: 11-15 rue Ponscarme, Paris 13th (Olympiades metro).',
      ],
    },
    corps: {
      fr: `# 1. Payer la CVEC
La Contribution vie étudiante et de campus est obligatoire pour s'inscrire : 105 € en 2026-2027, sauf exonération (boursiers notamment). Téléchargez l'attestation sur [cvec.etudiant.gouv.fr](https://cvec.etudiant.gouv.fr) : elle vous sera demandée à l'inscription.

# 2. Finaliser son inscription
Après l'admission, c'est l'IAE Paris-Sorbonne qui vous guide : votre gestionnaire de formation vous envoie la marche à suivre.
- Formation initiale classique : droits universitaires (254 € en 2025-2026) en plus de la CVEC.
- Alternance : la formation est gratuite, seule la CVEC reste à payer. Une fois votre mission validée par le responsable pédagogique, le contrat passe par le CFA Formasup Paris Île-de-France, sur la plateforme Forma'Link.
- Réponses aux questions courantes : [FAQ de l'IAE](https://www.iae-paris.com/fr/faq).

# 3. Prendre en main les outils de l'IAE
- Le planning des cours, filtrable par formation, sur la [Web App Planning](https://planning.iae-paris.com/) : ajoutez-la à l'écran d'accueil de votre téléphone.
- L'Espace pédagogique interactif (EPI) de votre promo : supports de cours, dépôt des travaux, règlement des études.
- Alternants : le calendrier de votre master est sur sa page, onglet « Organisation », sur [iae-paris.com](https://www.iae-paris.com/fr/formation-initiale-et-alternance).

# 4. Connaître les services
- Bibliothèque du Centre Pierre Mendès France, à 10 minutes à pied.
- Restaurants universitaires au tarif Crous : la Halle aux Farines et les Grands Moulins.
- Sport, Relais Handicap, aides sociales et financement de projets étudiants (FSDIE, dossiers en janvier) : tout est sur la [page Vie étudiante de l'IAE](https://www.iae-paris.com/fr/etudiants).

# 5. Trouver le campus
Depuis mai 2026, l'IAE a son campus au 11-15 rue Ponscarme, 75013 Paris : métro 14 Olympiades, RER C Bibliothèque François Mitterrand, tram 3a Porte d'Ivry, bus 62, 64 et 83.

# 6. Rejoindre la vie étudiante
- Le week-end d'intégration (WEI) a lieu en septembre, suivi des premières soirées : tout est dans l'[agenda du BDE](/evenements).
- Installez le site sur votre téléphone pour être notifié des événements, et suivez [@bde.iaeparissorbonne](https://www.instagram.com/bde.iaeparissorbonne) sur Instagram.

# Une question ?
- Inscription et cours : votre gestionnaire de formation, ou l'accueil de l'IAE au 01 89 96 17 60.
- Vie étudiante à l'IAE : [vieetudiante@iae.pantheonsorbonne.fr](mailto:vieetudiante@iae.pantheonsorbonne.fr).
- Soirées, WEI, partenaires : le BDE, [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com).`,
      en: `# 1. Pay the CVEC
The student and campus life contribution (CVEC) is required to enrol: €105 for 2026-2027, unless you are exempt (grant holders, for example). Download the certificate from [cvec.etudiant.gouv.fr](https://cvec.etudiant.gouv.fr): you will be asked for it during enrolment.

# 2. Complete your enrolment
After your admission, IAE Paris-Sorbonne guides you: your programme coordinator sends you the steps to follow.
- Standard programme: university tuition fees (€254 in 2025-2026) plus the CVEC.
- Work-study: the programme is free, you only pay the CVEC. Once your assignment is approved by the academic director, the contract goes through the CFA Formasup Paris Île-de-France, on the Forma'Link platform.
- Answers to common questions: [IAE FAQ](https://www.iae-paris.com/fr/faq) (in French).

# 3. Get started with IAE tools
- The class timetable, filterable by programme, on the [Planning web app](https://planning.iae-paris.com/): add it to your phone's home screen.
- Your class's interactive learning space (EPI): course materials, coursework submission, study regulations.
- Work-study students: your programme's calendar is on its page, "Organisation" tab, at [iae-paris.com](https://www.iae-paris.com/fr/formation-initiale-et-alternance).

# 4. Know the services
- The Centre Pierre Mendès France library, a 10-minute walk away.
- University restaurants at Crous prices: La Halle aux Farines and Les Grands Moulins.
- Sport, disability support (Relais Handicap), financial aid and funding for student projects (FSDIE, applications in January): all on the [IAE student life page](https://www.iae-paris.com/fr/etudiants) (in French).

# 5. Find the campus
Since May 2026, IAE has its campus at 11-15 rue Ponscarme, 75013 Paris: metro 14 Olympiades, RER C Bibliothèque François Mitterrand, tram 3a Porte d'Ivry, buses 62, 64 and 83.

# 6. Join student life
- The welcome weekend (WEI) is in September, followed by the first parties: everything is in the [BDE calendar](/evenements).
- Add the site to your phone's home screen to get notified of events, and follow [@bde.iaeparissorbonne](https://www.instagram.com/bde.iaeparissorbonne) on Instagram.

# Questions?
- Enrolment and classes: your programme coordinator, or IAE reception on 01 89 96 17 60.
- Student life at IAE: [vieetudiante@iae.pantheonsorbonne.fr](mailto:vieetudiante@iae.pantheonsorbonne.fr).
- Parties, WEI, partners: the BDE, [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com).`,
    },
    sources: [
      { nom: 'IAE Paris-Sorbonne : vie étudiante', url: 'https://www.iae-paris.com/fr/etudiants' },
      { nom: 'IAE Paris-Sorbonne : FAQ (coût, alternance)', url: 'https://www.iae-paris.com/fr/faq' },
      { nom: 'IAE Paris-Sorbonne : notre localisation', url: 'https://www.iae-paris.com/fr/liae-paris-sorbonne/notre-localisation' },
      { nom: 'IAE Paris-Sorbonne : notre nouveau campus', url: 'https://www.iae-paris.com/en/our-news-events/our-new-campus' },
    ],
  },
]

export function articleParSlug(slug) {
  return ARTICLES.find((a) => a.slug === slug) ?? null
}
