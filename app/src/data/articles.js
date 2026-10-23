// Articles du site : des pages de fond, écrites pour répondre à ce que les
// étudiants cherchent (sur Google comme sur le site), et qui restent vraies
// d'une année sur l'autre.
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
    corps: {
      fr: `En cas de danger immédiat, appelez le 17 (police) ou le 112. Si vous ne pouvez pas parler, envoyez un SMS au 114.

# De quoi parle-t-on
Les violences sexistes et sexuelles (VSS) regroupent tous les comportements à caractère sexuel ou sexiste imposés à une personne. Elles vont de la remarque ou de la blague répétée jusqu'à l'agression et au viol. Toutes sont interdites, en cours, en soirée comme en ligne.
- Outrage sexiste : propos ou comportement à connotation sexuelle ou sexiste qui humilie ou intimide.
- Harcèlement sexuel : propos ou gestes répétés, ou une seule pression grave pour obtenir un acte sexuel.
- Cyberharcèlement : messages, photos ou montages diffusés sans accord, y compris dans un groupe de promo.
- Agression sexuelle : tout contact sexuel sans consentement.
- Viol : toute pénétration ou acte bucco-génital sans consentement.

# Le consentement
Le consentement doit être libre, clair et donné sur le moment. Il peut être retiré à tout instant. Une personne endormie, ivre ou sous l'effet d'une drogue ne peut pas consentir. Le silence ou l'absence de « non » ne valent pas un « oui ».

# En soirée
- Gardez un œil sur votre verre et sur celui de vos amis. Un malaise soudain, une somnolence ou un trou de mémoire après un verre peuvent signaler une drogue versée à votre insu : appelez le 15 et faites-vous accompagner.
- Repartez à plusieurs et prévenez quelqu'un de votre trajet.
- Si quelqu'un insiste ou s'isole avec une personne qui n'est visiblement pas en état, intervenez ou alertez l'équipe du lieu et les organisateurs.

# Si vous êtes témoin
Vous pouvez agir sans vous mettre en danger :
1. Interrompre la situation : faire diversion, proposer à la personne de venir avec vous, lui demander si tout va bien.
2. Demander de l'aide : amis, personnel du bar, sécurité, organisateurs.
3. Rester avec la personne ensuite et l'orienter vers les contacts ci-dessous.
4. Noter ce que vous avez vu (date, heure, lieu) : votre témoignage pourra compter.

# Signaler à l'université
L'IAE Paris-Sorbonne fait partie de l'université Paris 1 Panthéon-Sorbonne. Son dispositif de signalement est ouvert à tous les étudiants, victimes ou témoins, quel que soit l'auteur des faits.
- Le signalement se fait en ligne via le [formulaire de signalement étudiant](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement/formulaire-signalement-etudiant).
- Chaque personne est reçue par deux membres formés de la cellule d'écoute, qui peuvent proposer un accompagnement (médical, social, psychologique) et des mesures de protection.
- Le signalement est confidentiel, mais pas anonyme : seuls la cellule d'écoute, le comité de suivi et la présidence y ont accès.
- Le détail de la procédure est sur la [page du dispositif de signalement](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement).

# Numéros utiles
- 17 : police secours. 112 : numéro d'urgence européen. 15 : SAMU.
- 114 : urgences par SMS, quand on ne peut pas parler.
- 3919 : Violences Femmes Info, écoute et orientation, anonyme et gratuit.
- 116 006 : France Victimes, aide aux victimes, 7 jours sur 7.
- Signalement en ligne à la police, 24 h/24 : [service-public.fr/cmi](https://www.service-public.fr/cmi).

# Parler au BDE
Si un événement du BDE est concerné, ou si vous ne savez pas par où commencer, écrivez au bureau à [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com). Le BDE vous écoute et vous oriente vers les bons interlocuteurs ; il ne remplace pas la cellule d'écoute de l'université ni une plainte.`,
      en: `If you are in immediate danger, call 17 (police) or 112. If you cannot speak, send a text to 114.

# What it covers
Sexual and gender-based violence covers any sexual or sexist behaviour imposed on someone. It ranges from repeated remarks or jokes to assault and rape. All of it is prohibited, in class, at parties and online.
- Sexist insult: sexual or sexist remarks or behaviour that humiliate or intimidate.
- Sexual harassment: repeated remarks or gestures, or a single serious pressure to obtain a sexual act.
- Cyberbullying: messages, photos or edited images shared without consent, including in a class group chat.
- Sexual assault: any sexual contact without consent.
- Rape: any penetration or oral-genital act without consent.

# Consent
Consent must be freely given, clear and given at the time. It can be withdrawn at any moment. Someone who is asleep, drunk or under the influence of drugs cannot consent. Silence or the absence of a "no" is not a "yes".

# At parties
- Keep an eye on your drink and your friends' drinks. Sudden dizziness, drowsiness or a memory blank after a drink can be a sign of drink spiking: call 15 and have someone stay with you.
- Leave in a group and tell someone your route home.
- If someone keeps insisting, or goes off alone with a person who is clearly not in a fit state, step in or alert the venue staff and the organisers.

# If you are a witness
You can act without putting yourself at risk:
1. Interrupt the situation: create a distraction, ask the person to come with you, check they are OK.
2. Get help: friends, bar staff, security, organisers.
3. Stay with the person afterwards and point them to the contacts below.
4. Write down what you saw (date, time, place): your account may matter.

# Reporting to the university
IAE Paris-Sorbonne is part of Université Paris 1 Panthéon-Sorbonne. Its reporting system is open to all students, victims or witnesses, whoever the perpetrator is.
- Reports are made online through the [student reporting form](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement/formulaire-signalement-etudiant) (in French).
- Each person is met by two trained members of the listening unit, who can offer support (medical, social, psychological) and protective measures.
- Reports are confidential but not anonymous: only the listening unit, the follow-up committee and the university president can see them.
- The full procedure is on the [reporting system page](https://www.pantheonsorbonne.fr/universite/engagements/dispositif-de-signalement) (in French).

# Useful numbers
- 17: police. 112: European emergency number. 15: ambulance (SAMU).
- 114: emergency text line, when you cannot speak.
- 3919: Violences Femmes Info, listening and guidance, free and anonymous.
- 116 006: France Victimes, victim support, 7 days a week.
- Online report to the police, 24/7: [service-public.fr/cmi](https://www.service-public.fr/cmi).

# Talk to the BDE
If a BDE event is involved, or if you are not sure where to start, email the board at [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com). The BDE will listen and point you to the right people; it does not replace the university's listening unit or a police report.`,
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
    corps: {
      fr: `Vous venez d'être admis à l'IAE Paris-Sorbonne ? Voici les étapes, dans l'ordre, pour arriver prêt le jour de la rentrée.

# 1. L'inscription administrative
L'IAE fait partie de l'université Paris 1 Panthéon-Sorbonne : c'est elle qui gère l'inscription, en ligne.
- Les inscriptions ouvrent fin juin. En 2026, elles ont ouvert le 22 juin à 10 h pour les nouveaux étudiants admis via eCandidat, et le 7 juillet pour ceux admis via Parcoursup.
- Une première inscription se fait sur la plateforme [primo.univ-paris1.fr](https://primo.univ-paris1.fr/primo/), une réinscription sur [reins.univ-paris1.fr](http://reins.univ-paris1.fr/reins/).
- La plateforme ferme pendant l'été, de fin juillet à fin août : mieux vaut s'inscrire avant.
- Dates, cas particuliers et pièces à fournir : [page inscription administrative de Paris 1](https://www.pantheonsorbonne.fr/inscription/inscription-administrative).
- Assistance téléphonique : 01 89 68 49 49, du lundi au vendredi de 9 h à 17 h, hors vacances universitaires.

# 2. La CVEC, avant l'inscription
La Contribution vie étudiante et de campus est obligatoire pour s'inscrire : 105 € pour l'année 2026-2027, ou une exonération (boursiers notamment). L'attestation se télécharge sur [cvec.etudiant.gouv.fr](https://cvec.etudiant.gouv.fr) et vous sera demandée pendant l'inscription.

# 3. Les pièces justificatives et le paiement
Le paiement des droits se fait par carte bancaire en ligne, avec un paiement en plusieurs fois possible sous conditions. Les pièces justificatives se déposent ensuite depuis votre espace personnel, sur l'ENT.

# 4. L'ENT et la messagerie
L'ENT (espace numérique de travail) donne accès à la messagerie de l'université, aux emplois du temps et aux cours en ligne. Activez votre compte sur [ent.univ-paris1.fr/activation](https://ent.univ-paris1.fr/activation) dès que vous êtes inscrit : les informations de rentrée de votre master y arrivent.

# 5. La carte étudiante
Pour une inscription en ligne, la carte étudiante est envoyée uniquement par courrier : vérifiez l'adresse postale indiquée. Elle sert à entrer sur le campus, et c'est aussi elle qui donne accès aux réductions des [partenaires du BDE](/partenaires).

# 6. Le campus
Depuis mai 2026, l'IAE Paris-Sorbonne a son propre campus au 11-15 rue Ponscarme, 75013 Paris. Les informations propres à votre master (planning de rentrée, salles, réunion d'accueil) sont envoyées par l'équipe de votre formation : surveillez votre messagerie de l'université.

# 7. La vie étudiante avec le BDE
- Le week-end d'intégration (WEI) a lieu en septembre, suivi des premières soirées de l'année : toutes les dates sont dans l'[agenda du BDE](/evenements).
- Les réductions négociées par le BDE se trouvent sur la [page partenaires](/partenaires) : la carte étudiante suffit.
- Installez le site sur votre téléphone pour recevoir les notifications des nouveaux événements, et suivez [@bde.iaeparissorbonne](https://www.instagram.com/bde.iaeparissorbonne) sur Instagram.

# Une question ?
Pour l'inscription, adressez-vous à Paris 1 (assistance ci-dessus) ou à l'équipe de votre master. Pour la vie étudiante, écrivez au BDE à [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com).`,
      en: `Just been admitted to IAE Paris-Sorbonne? Here are the steps, in order, to be ready on your first day.

# 1. Administrative enrolment
IAE is part of Université Paris 1 Panthéon-Sorbonne, which handles enrolment online.
- Enrolment opens in late June. In 2026 it opened on 22 June at 10am for new students admitted through eCandidat, and on 7 July for those admitted through Parcoursup.
- First-time enrolment is on [primo.univ-paris1.fr](https://primo.univ-paris1.fr/primo/), re-enrolment on [reins.univ-paris1.fr](http://reins.univ-paris1.fr/reins/).
- The platform closes over the summer, from late July to late August: better to enrol before.
- Dates, special cases and documents: [Paris 1 enrolment page](https://www.pantheonsorbonne.fr/inscription/inscription-administrative) (in French).
- Phone support: 01 89 68 49 49, Monday to Friday, 9am to 5pm, outside university holidays.

# 2. The CVEC, before enrolling
The student and campus life contribution (CVEC) is required to enrol: €105 for 2026-2027, unless you are exempt (grant holders, for example). Download the certificate from [cvec.etudiant.gouv.fr](https://cvec.etudiant.gouv.fr); you will be asked for it during enrolment.

# 3. Documents and payment
Tuition fees are paid online by card, with instalments possible under certain conditions. Supporting documents are then uploaded from your personal space on the ENT.

# 4. The ENT and your university email
The ENT (online student portal) gives access to your university email, timetables and online courses. Activate your account at [ent.univ-paris1.fr/activation](https://ent.univ-paris1.fr/activation) as soon as you are enrolled: your programme's start-of-year information is sent there.

# 5. Your student card
For online enrolment, the student card is sent by post only: check the postal address you give. You need it to enter the campus, and it also unlocks the discounts of the [BDE's partners](/partenaires).

# 6. The campus
Since May 2026, IAE Paris-Sorbonne has its own campus at 11-15 rue Ponscarme, 75013 Paris. Information specific to your programme (start-of-year schedule, rooms, welcome meeting) comes from your programme team: keep an eye on your university email.

# 7. Student life with the BDE
- The welcome weekend (WEI) takes place in September, followed by the first parties of the year: all dates are in the [BDE calendar](/evenements).
- Discounts negotiated by the BDE are on the [partners page](/partenaires): your student card is all you need.
- Add the site to your phone's home screen to get notified of new events, and follow [@bde.iaeparissorbonne](https://www.instagram.com/bde.iaeparissorbonne) on Instagram.

# Questions?
For enrolment, contact Paris 1 (support above) or your programme team. For student life, email the BDE at [bde.iaeparis@gmail.com](mailto:bde.iaeparis@gmail.com).`,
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
