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
        'Signaler : formulaire en ligne de Paris 1, confidentiel.',
      ],
      en: [
        'Immediate danger: 17 or 112. If you cannot speak, text 114.',
        "Without free and clear consent, it's a no.",
        'Witness: interrupt, get help, stay with the person.',
        'Report: Paris 1 online form, confidential.',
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

# Signaler à l'université
L'université Paris 1 Panthéon-Sorbonne, dont fait partie l'IAE, a un dispositif ouvert à tous les étudiants, victimes ou témoins.
- Signalement en ligne : [formulaire de signalement étudiant](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement/formulaire-signalement-etudiant).
- Deux membres formés de la cellule d'écoute vous reçoivent et peuvent proposer un accompagnement (médical, social, psychologique) et des mesures de protection.
- C'est confidentiel, mais pas anonyme. Détails sur la [page du dispositif](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement).

# Numéros utiles
- 17 : police. 112 : urgences. 15 : SAMU. 114 : urgences par SMS.
- 3919 : Violences Femmes Info, anonyme et gratuit.
- 116 006 : France Victimes, 7 jours sur 7.
- Signalement en ligne à la police, 24 h/24 : [service-public.fr/cmi](https://www.service-public.fr/cmi).

# Parler au BDE
Un événement du BDE est concerné, ou vous ne savez pas par où commencer ? Écrivez à [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com). Le BDE vous écoute et vous oriente ; il ne remplace ni la cellule d'écoute ni une plainte.`,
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

# Reporting to the university
Université Paris 1 Panthéon-Sorbonne, which IAE is part of, has a reporting system open to all students, victims or witnesses.
- Report online: [student reporting form](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement/formulaire-signalement-etudiant) (in French).
- Two trained members of the listening unit meet you and can offer support (medical, social, psychological) and protective measures.
- It is confidential but not anonymous. Details on the [reporting system page](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement) (in French).

# Useful numbers
- 17: police. 112: emergency. 15: ambulance (SAMU). 114: emergency by text.
- 3919: Violences Femmes Info, free and anonymous.
- 116 006: France Victimes, 7 days a week.
- Online report to the police, 24/7: [service-public.fr/cmi](https://www.service-public.fr/cmi).

# Talk to the BDE
A BDE event is involved, or you are not sure where to start? Email [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com). The BDE will listen and point you to the right people; it does not replace the listening unit or a police report.`,
    },
    sources: [
      { nom: 'Université Paris 1 Panthéon-Sorbonne : dispositif de signalement', url: 'https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement' },
      { nom: 'Université Paris 1 Panthéon-Sorbonne : informations sur la procédure', url: 'https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement/informations' },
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
      fr: "Inscription administrative, CVEC, carte étudiante, ENT, campus Ponscarme, week-end d'intégration : tout ce qu'il faut faire entre l'admission et le premier jour de cours.",
      en: 'Enrolment, CVEC, student card, online student account, the Ponscarme campus, the welcome weekend: everything to do between your admission and your first day of class.',
    },
    essentiel: {
      fr: [
        "La CVEC d'abord : 105 €, attestation demandée à l'inscription.",
        'Inscription en ligne auprès de Paris 1, dès fin juin.',
        "ENT à activer tout de suite : les infos de rentrée y arrivent.",
        'Campus : 11-15 rue Ponscarme, Paris 13e.',
      ],
      en: [
        'CVEC first: €105, certificate required to enrol.',
        'Enrol online with Paris 1, from late June.',
        'Activate the ENT right away: start-of-year info is sent there.',
        'Campus: 11-15 rue Ponscarme, Paris 13th.',
      ],
    },
    corps: {
      fr: `# 1. Payer la CVEC
La Contribution vie étudiante et de campus est obligatoire pour s'inscrire : 105 € en 2026-2027, sauf exonération (boursiers notamment). Téléchargez l'attestation sur [cvec.etudiant.gouv.fr](https://cvec.etudiant.gouv.fr) : elle vous sera demandée à l'inscription.

# 2. S'inscrire à Paris 1
L'IAE fait partie de l'université Paris 1 Panthéon-Sorbonne, qui gère l'inscription en ligne.
- Ouverture fin juin (en 2026 : le 22 juin pour eCandidat, le 7 juillet pour Parcoursup). La plateforme ferme de fin juillet à fin août.
- Première inscription sur [primo.univ-paris1.fr](https://primo.univ-paris1.fr/primo/), réinscription sur [reins.univ-paris1.fr](http://reins.univ-paris1.fr/reins/).
- Paiement par carte en ligne (en plusieurs fois sous conditions), puis dépôt des pièces justificatives sur l'ENT.
- Détails et cas particuliers : [page inscription administrative](https://www.pantheonsorbonne.fr/inscription/inscription-administrative). Assistance : 01 89 68 49 49, en semaine de 9 h à 17 h.

# 3. Activer l'ENT
Activez votre compte sur [ent.univ-paris1.fr/activation](https://ent.univ-paris1.fr/activation) dès l'inscription : messagerie, emplois du temps et informations de rentrée de votre master y arrivent.

# 4. Recevoir la carte étudiante
Elle est envoyée uniquement par courrier : vérifiez votre adresse. Elle ouvre le campus et les réductions des [partenaires du BDE](/partenaires).

# 5. Trouver le campus
Depuis mai 2026, l'IAE a son campus au 11-15 rue Ponscarme, 75013 Paris. Planning, salles et réunion d'accueil sont envoyés par l'équipe de votre master, sur la messagerie de l'université.

# 6. Rejoindre la vie étudiante
- Le week-end d'intégration (WEI) a lieu en septembre, suivi des premières soirées : tout est dans l'[agenda du BDE](/evenements).
- Installez le site sur votre téléphone pour être notifié des événements, et suivez [@bde.iaeparissorbonne](https://www.instagram.com/bde.iaeparissorbonne) sur Instagram.

# Une question ?
Inscription : Paris 1 ou l'équipe de votre master. Vie étudiante : [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com).`,
      en: `# 1. Pay the CVEC
The student and campus life contribution (CVEC) is required to enrol: €105 for 2026-2027, unless you are exempt (grant holders, for example). Download the certificate from [cvec.etudiant.gouv.fr](https://cvec.etudiant.gouv.fr): you will be asked for it during enrolment.

# 2. Enrol with Paris 1
IAE is part of Université Paris 1 Panthéon-Sorbonne, which handles enrolment online.
- Opens in late June (in 2026: 22 June for eCandidat, 7 July for Parcoursup). The platform closes from late July to late August.
- First-time enrolment on [primo.univ-paris1.fr](https://primo.univ-paris1.fr/primo/), re-enrolment on [reins.univ-paris1.fr](http://reins.univ-paris1.fr/reins/).
- Pay online by card (instalments possible under conditions), then upload your documents on the ENT.
- Details and special cases: [Paris 1 enrolment page](https://www.pantheonsorbonne.fr/inscription/inscription-administrative) (in French). Phone support: 01 89 68 49 49, weekdays 9am to 5pm.

# 3. Activate the ENT
Activate your account at [ent.univ-paris1.fr/activation](https://ent.univ-paris1.fr/activation) as soon as you enrol: your email, timetables and your programme's start-of-year information are sent there.

# 4. Get your student card
It is sent by post only: check your address. It opens the campus and unlocks the discounts of the [BDE's partners](/partenaires).

# 5. Find the campus
Since May 2026, IAE has its campus at 11-15 rue Ponscarme, 75013 Paris. Schedule, rooms and welcome meeting come from your programme team, by university email.

# 6. Join student life
- The welcome weekend (WEI) is in September, followed by the first parties: everything is in the [BDE calendar](/evenements).
- Add the site to your phone's home screen to get notified of events, and follow [@bde.iaeparissorbonne](https://www.instagram.com/bde.iaeparissorbonne) on Instagram.

# Questions?
Enrolment: Paris 1 or your programme team. Student life: [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com).`,
    },
    sources: [
      { nom: 'Université Paris 1 Panthéon-Sorbonne : inscription administrative', url: 'https://www.pantheonsorbonne.fr/inscription/inscription-administrative' },
      { nom: 'IAE Paris-Sorbonne : notre nouveau campus', url: 'https://www.iae-paris.com/en/our-news-events/our-new-campus' },
    ],
  },
]

export function articleParSlug(slug) {
  return ARTICLES.find((a) => a.slug === slug) ?? null
}
