// Historique de re.boot, affiché sous forme de polaroïds (page /projets).
// Pour retirer une carte de la page sans la perdre : ajouter `masque: true`.

export interface Photo {
  /** Nom du fichier dans public/projets, sans extension (.webp). */
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Projet {
  annee: number;
  /** Mois ou jour, écrit à la main à côté de l'année. */
  date: string;
  titre: string;
  texte: string;
  /** Une photo, deux empilées ou quatre en mosaïque. */
  photos: Photo[];
  liens?: { label: string; href: string }[];
  /** Élargit la carte, pour les photos carrées. */
  large?: boolean;
  masque?: boolean;
}

const tous: Projet[] = [
  {
    annee: 2021,
    date: "2nd semestre",
    titre: "Quatre étudiants lancent re.boot",
    large: true,
    texte: "Héloïse Broncard, Clara Madelin, Etienne Coltat et Melchior Mesnard viennent de quatre écoles de commerce et ne se connaissaient pas.",
    photos: [
      { src: "fondatrice-heloise", alt: "Héloïse Broncard", w: 198, h: 198 },
      { src: "fondatrice-clara", alt: "Clara Madelin", w: 360, h: 360 },
      { src: "fondateur-etienne", alt: "Etienne Coltat", w: 360, h: 360 },
      { src: "fondateur-melchior", alt: "Melchior Mesnard", w: 480, h: 480 },
    ],
  },
  {
    annee: 2022,
    date: "mars – mai",
    titre: "Bootcamp #1",
    large: true,
    texte: "Une première promotion de 25 participants, pour 8 sessions à l'Académie du Climat, à Paris.",
    photos: [{ src: "bootcamp-1", alt: "Participants du premier bootcamp assis en cercle face à un intervenant", w: 900, h: 900 }],
  },
  {
    annee: 2022,
    date: "29 juin",
    titre: "Webinar : VC à impact vs VC classique",
    texte: "Une heure pour comprendre les différences, avec Indigo et Road2Impact.",
    photos: [{ src: "webinar-indigo", alt: "Affiche du webinar avec Thanina, Jovan et Arthur, de Road2Impact", w: 1000, h: 563 }],
    liens: [
      { label: "Indigo", href: "https://indigo.mariaschools.com/" },
      { label: "Road2Impact", href: "https://www.linkedin.com/company/road2impact/" },
    ],
  },
  {
    annee: 2022,
    date: "juillet",
    titre: "Lancement du job board",
    texte: "Une sélection d'offres pour les étudiants qui veulent concilier finance et transition écologique.",
    photos: [{ src: "job-board", alt: "Capture du job board de re.boot, avec la liste des offres ouvertes", w: 986, h: 657 }],
  },
  {
    annee: 2022,
    date: "juillet",
    titre: "Forum 1ers Contacts de Bpifrance",
    texte: "À la Cité des Sciences, Etienne Coltat présente le financement à impact aux lauréats des concours i-PhD, i-Lab et i-Nov.",
    photos: [{ src: "bpifrance", alt: "Salle de conférence pleine devant un écran au logo de re.boot", w: 963, h: 642 }],
  },
  {
    annee: 2022,
    date: "oct. – nov.",
    titre: "Bootcamp #2",
    texte: "Deuxième édition, avec des intervenants de Moonshot, Sweep, La Fresque du Climat ou encore Alter Equity.",
    photos: [{ src: "bootcamp-2", alt: "Portraits de six intervenants du bootcamp 2", w: 895, h: 445 }],
  },
  {
    annee: 2022,
    date: "oct. – nov.",
    titre: "La presse spécialisée en parle",
    texte: "Novethic et L'Info Durable racontent comment des étudiants créent leur propre formation en finance durable.",
    photos: [
      { src: "presse-novethic", alt: "Article de Novethic : « Re.boot : des étudiants créent une formation en finance durable pour combler les failles des écoles »", w: 1000, h: 408 },
      { src: "presse-info-durable", alt: "Article de L'Info Durable : « Finance durable : face à des écoles à la traîne, des étudiants lancent leur propre formation »", w: 1000, h: 337 },
    ],
    liens: [
      { label: "Novethic", href: "https://www.novethic.fr/actualite/economie/economie/isr-rse/reboot-des-etudiants-creent-des-formations-en-finance-durable-pour-combler-les-failles-des-ecoles-151110.html" },
      { label: "L'Info Durable", href: "https://www.linfodurable.fr/investir-durable/en-bref/finance-durable-des-etudiants-lancent-leur-propre-formation-35178" },
    ],
  },
  {
    annee: 2022,
    date: "16 nov.",
    titre: "Conférence de Julien Lefournier",
    texte: "« Le mirage de la finance verte », organisée avec Pour un Réveil Écologique à l'Académie du Climat.",
    photos: [{ src: "conference-lefournier", alt: "Affiche de la conférence de Julien Lefournier, co-auteur de « L'illusion de la finance verte »", w: 1000, h: 563 }],
    liens: [{ label: "Voir la conférence", href: "https://www.youtube.com/watch?v=tlQ2Z9MuKKg" }],
  },
  {
    annee: 2022,
    date: "3 déc.",
    titre: "Hackathon à l'EDHEC",
    texte: "Une journée sur les énergies renouvelables et la finance durable, sur le campus de Nice.",
    photos: [{ src: "hackathon", alt: "Affiche du hackathon énergies renouvelables, finance durable et innovations", w: 992, h: 554 }],
  },
  {
    annee: 2022,
    date: "décembre",
    titre: "ClimatSup Finance",
    texte: "Avec The Shift Project, re.boot travaille à intégrer les enjeux écologiques dans les programmes spécialisés en finance.",
    photos: [{ src: "climatsup", alt: "Couverture du rapport ClimatSup Finance du Shift Project : « Former pour une finance au service de la transition »", w: 1000, h: 594 }],
    liens: [{ label: "Lire le rapport", href: "https://theshiftproject.org/publications/climatsup-finance/" }],
  },
  {
    annee: 2023,
    date: "9 fév.",
    titre: "Conférence de Laurent Babikian",
    texte: "« De la finance durable au capitalisme responsable », par le directeur monde des marchés de capitaux du CDP.",
    photos: [{ src: "conference-babikian", alt: "Miniature de la conférence de Laurent Babikian à l'Académie du Climat", w: 1100, h: 619 }],
    liens: [{ label: "Voir la conférence", href: "https://www.youtube.com/watch?v=v1WDvem3Tvk" }],
  },
  {
    annee: 2023,
    date: "25 fév.",
    titre: "Café-débat",
    texte: "Faut-il donner un prix à la nature ? Un débat en petit comité, croissants inclus.",
    photos: [{ src: "cafe-debat", alt: "Affiche du café-débat : un taureau et un ours en gants de boxe devant l'Académie du Climat", w: 720, h: 900 }],
  },
  {
    annee: 2023,
    date: "11 mars",
    titre: "Climat Libé Tour",
    texte: "« Écologie : la Bourse ou la vie ? » Etienne Coltat débat avec Benoît Hamon et l'économiste Eric Monnet.",
    photos: [{ src: "climat-libe-tour", alt: "Miniature de la conférence « La Bourse ou la vie ? », avec un intervenant au micro", w: 480, h: 270 }],
    liens: [{ label: "Voir le programme", href: "https://www.liberation.fr/forums/le-climat-libe-tour-etape-2-direction-paris-decouvrez-le-programme-20230216_JRFG3RQ64BHOXMSTWW54MJNXWA/" }],
  },
  {
    annee: 2023,
    date: "mars – mai",
    titre: "Bootcamp #3",
    large: true,
    texte: "25 places à l'Académie du Climat, avec notamment Lucie Pinson (Reclaim Finance) et Philippe Zaouati (Mirova).",
    photos: [{ src: "bootcamp-3", alt: "Affiche du bootcamp 3 avec les portraits de sept intervenants", w: 900, h: 900 }],
  },
  {
    annee: 2023,
    date: "oct. – nov.",
    titre: "Bootcamp #4",
    large: true,
    texte: "Avec des intervenants de Carbone 4, Citizen Capital, AXA Climate ou encore 2° Investing Initiative.",
    photos: [{ src: "bootcamp-4", alt: "Affiche du bootcamp 4 avec les portraits de sept intervenants", w: 900, h: 900 }],
  },
  {
    annee: 2023,
    date: "oct. – nov.",
    titre: "Unlock #1",
    texte: "Quatre sessions pour les curieux·ses sans bagage en finance : en comprendre les rouages et savoir comment agir.",
    photos: [{ src: "unlock", alt: "Affiche du programme Unlock : « Une plongée initiatique dans l'univers de la finance durable »", w: 620, h: 390 }],
  },
  {
    annee: 2023,
    date: "30 oct.",
    titre: "Lettre ouverte sur le label ISR",
    texte: "re.boot cosigne un appel à la Première ministre : exclure du label les entreprises qui développent de nouveaux projets fossiles.",
    photos: [{ src: "lettre-label-isr", alt: "Lettre ouverte « Pour un label ISR ambitieux », avec Reclaim Finance", w: 1100, h: 700 }],
    liens: [{ label: "Lire la lettre", href: "https://reclaimfinance.org/site/2023/10/31/lettre-ouverte-a-elisabeth-borne-pour-un-label-isr-qui-ninstitutionnalise-pas-le-greenwashing/" }],
  },
  {
    annee: 2023,
    date: "novembre",
    titre: "L'impact investing à SKEMA",
    texte: "Une présentation sur le VC et le PE à impact pour les étudiants du MSc Sustainable Finance & Fintech.",
    photos: [{ src: "skema", alt: "Diapositive de la présentation sur la genèse de l'impact investing", w: 960, h: 540 }],
  },
  {
    annee: 2023,
    date: "décembre",
    titre: "CEC du monde financier",
    texte: "Perrine Lichou intervient à la Convention des Entreprises pour le Climat dédiée au monde financier.",
    photos: [{ src: "cec", alt: "Deux intervenantes au micro lors de la CEC du monde financier. Photo : Thierry Mesnard", w: 1000, h: 667 }],
  },

  {
    annee: 2024,
    date: "mars – avril",
    titre: "Bootcamp #5",
    texte: "Impact investing, financement public, décroissance : avec des intervenants de Quadia, Bpifrance et AXA Climate.",
    photos: [{ src: "bootcamp-5", alt: "Affiche du bootcamp 5 avec les portraits de quatre intervenants", w: 750, h: 531 }],
  },
  {
    annee: 2024,
    date: "28 mars",
    titre: "Lancer un fonds à impact",
    texte: "Une conférence avec Judith-Laure Mamou-Mani (Mirova) et Laurent Babut (Ring Capital).",
    photos: [{ src: "conference-fonds-impact", alt: "Affiche de la conférence « Lancer un fonds d'investissement à impact : genèse et challenges »", w: 1100, h: 619 }],
    liens: [{ label: "Voir la conférence", href: "https://www.youtube.com/watch?v=064gpeti0fQ" }],
  },
  {
    annee: 2024,
    date: "9 – 30 avril",
    titre: "Unlock #2",
    texte: "Deuxième plongée dans l'univers de la finance durable : mythe ou réalité ?",
    photos: [{ src: "unlock-2", alt: "Affiche du programme Unlock : « Finance durable : mythe ou réalité ? »", w: 620, h: 390 }],
  },
  {
    annee: 2024,
    date: "22 avril",
    titre: "Tribune dans Le Monde",
    texte: "re.boot cosigne un appel au désinvestissement fossile des banques françaises.",
    photos: [{ src: "tribune-banques", alt: "Tribune « Banques : sortir des énergies fossiles », dans Le Monde", w: 1100, h: 700 }],
    liens: [{ label: "Lire la tribune", href: "https://www.lemonde.fr/idees/article/2024/04/22/energie-plus-les-banques-financent-les-energies-fossiles-moins-elles-aident-le-systeme-economique-a-sortir-de-sa-dependance_6229230_3232.html" }],
  },
  {
    annee: 2024,
    date: "juin",
    titre: "Table ronde sur l'éducation financière",
    texte: "Noah Tot porte la voix de re.boot chez Finance Innovation, avec Train4ESG et l'Institut de la finance durable.",
    photos: [{ src: "table-ronde-esg", alt: "Trois intervenants en table ronde sur la scène de Finance Innovation", w: 975, h: 650 }],
  },
  {
    annee: 2024,
    date: "juin",
    titre: "re.boot sur B Smart",
    texte: "Quelles sont les attentes des étudiants et jeunes diplômés en finance concernant la RSE ?",
    photos: [{ src: "bsmart", alt: "Plateau de B Smart, avec le bandeau « Les attentes des jeunes diplômés en finance »", w: 1100, h: 618 }],
  },
  {
    annee: 2024,
    date: "août",
    titre: "Universités d'Été de l'Économie de Demain",
    texte: "Un atelier animé avec l'Observatoire de la Finance Durable : quelles priorités pour le nouveau gouvernement ?",
    photos: [{ src: "ueed", alt: "Atelier « Repenser la finance », avec le Mouvement Impact France", w: 1100, h: 700 }],
    liens: [{ label: "Voir le post", href: "https://www.linkedin.com/posts/rebootfr_ued24-ued-ued-activity-7244258015984386051-FaH8/" }],
  },
  {
    annee: 2024,
    date: "oct. – nov.",
    titre: "Bootcamp #6",
    large: true,
    texte: "25 places à l'Académie du Climat, avec des intervenants du WWF, de Mirova, d'Ecofi ou encore d'Alter Kapitae.",
    photos: [{ src: "bootcamp-6", alt: "Affiche du bootcamp 6 avec les portraits de six intervenants", w: 900, h: 900 }],
  },
  {
    annee: 2025,
    date: "19 fév.",
    titre: "Financer la transition agricole",
    texte: "Une table ronde à l'Académie du Climat, avec notamment Citizen Capital, Feve et un agriculteur.",
    photos: [{ src: "conference-agricole", alt: "Affiche de la table ronde « Quel rôle pour la finance dans la réussite de la transition agricole ? »", w: 1000, h: 707 }],
  },
  {
    annee: 2025,
    date: "mars – avril",
    titre: "Bootcamp #7",
    texte: "Les mercredis soirs à l'Académie du Climat, avec notamment France Nature Environnement, Alter Kapitae et EcoAct.",
    photos: [{ src: "bootcamp-7", alt: "Affiche du bootcamp 7 avec les portraits de sept intervenants", w: 1100, h: 619 }],
  },
  {
    annee: 2025,
    date: "mars – mai",
    titre: "Premier bootcamp à Bruxelles",
    texte: "9 sessions pour les jeunes qui veulent travailler dans l'écosystème européen.",
    photos: [{ src: "bruxelles", alt: "Affiche du premier bootcamp de Bruxelles avec les portraits de huit intervenants", w: 1100, h: 619 }],
  },
  {
    annee: 2025,
    date: "9 – 30 avril",
    titre: "Programme Épargne",
    texte: "Né de la refonte d'Unlock : 4 sessions grand public pour comprendre et mobiliser son épargne.",
    photos: [{ src: "epargne-avril-2025", alt: "Affiche « Épargne ta planète ! » avec Fanny Bénard, secrétaire générale de l'Opération Milliard", w: 940, h: 788 }],
  },
  {
    annee: 2025,
    date: "13 juin",
    titre: "Tribune pour la transition juste",
    texte: "Avec l'Opération Milliard, re.boot demande une garantie publique des investissements, lors de la Conférence de financement de l'ESS.",
    photos: [{ src: "tribune-transition-juste", alt: "Tribune collective « Garantir la transition juste », avec l'Opération Milliard", w: 1100, h: 700 }],
    liens: [{ label: "Lire le communiqué", href: "https://operation-milliard.org/garantir-la-transition-juste-communique-presse-130625/" }],
  },
  {
    annee: 2025,
    date: "25 juin",
    titre: "Mobiliser l'épargne pour la transition",
    texte: "Une conférence pour accélérer les transitions écologiques et sociales, avec l'Opération Milliard, FAIR et Épinard.",
    photos: [{ src: "conference-epargne", alt: "Affiche de la conférence « Mobiliser l'épargne pour accélérer les transitions écologiques et sociales »", w: 1100, h: 778 }],
    liens: [{ label: "Voir la conférence", href: "https://www.youtube.com/watch?v=vgXoS1k2Y1E" }],
  },
  {
    annee: 2025,
    date: "oct. – nov.",
    titre: "Bootcamp #8",
    large: true,
    texte: "À l'Académie du Climat, avec notamment Gael Giraud (CNRS) et Ariel Le Bourdonnec (Reclaim Finance).",
    photos: [{ src: "bootcamp-8", alt: "Affiche du bootcamp 8 avec les portraits de cinq intervenants", w: 900, h: 900 }],
  },
  {
    annee: 2025,
    date: "oct. – déc.",
    titre: "Bootcamp #2 à Bruxelles",
    texte: "9 sessions pour les jeunes qui visent la finance durable, avec notamment ShareAction, Telos Impact et DPAM.",
    photos: [{ src: "bruxelles-2", alt: "Affiche du deuxième bootcamp de Bruxelles avec les portraits de quatre intervenants", w: 1100, h: 619 }],
  },
  {
    annee: 2025,
    date: "1er déc.",
    titre: "Lettre ouverte sur les retraites",
    texte: "re.boot cosigne l'appel de Reclaim Finance à l'Agirc-Arrco, l'ERAFP et au Fonds de réserve pour les retraites : cesser de soutenir les énergies fossiles.",
    photos: [{ src: "lettre-retraites", alt: "Lettre ouverte « Retraites et climat », avec Reclaim Finance", w: 1100, h: 700 }],
    liens: [{ label: "En savoir plus", href: "https://reclaimfinance.org/site/2025/07/08/retraites-et-climat-des-acteurs-cles-investissent-dans-les-energies-fossiles/" }],
  },
  {
    annee: 2026,
    date: "janv. – avril",
    titre: "À nous de compter : la tournée",
    large: true,
    texte: "Noah Tot, bénévole de re.boot et de l'Opération Milliard, organise des ateliers Épargne partout en France.",
    photos: [{ src: "tournee-milliard", alt: "Visuel de la tournée « À nous de compter ! » avec la carte de France des étapes", w: 900, h: 900 }],
    liens: [{ label: "Voir la tournée", href: "https://operation-milliard.org/la-tournee-a-nous-de-compter/" }],
  },
  {
    annee: 2026,
    date: "mars – avril",
    titre: "Bootcamp #9",
    texte: "À l'Académie du Climat, avec notamment l'Observatoire de la Finance Durable, CDC Biodiversité et La Ruche.",
    photos: [{ src: "bootcamp-9", alt: "Affiche du bootcamp 9 avec les portraits de huit intervenants", w: 900, h: 1125 }],
  },
  {
    annee: 2026,
    date: "2 juin",
    titre: "La finance citoyenne, sans intérêt ?",
    texte: "Atelier et conférence autour de Sans Intérêt(s), un documentaire en cours de production sur l'économie citoyenne.",
    photos: [{ src: "sans-interet", alt: "Affiche de la soirée « La finance citoyenne, sans intérêt(s) ? » du 2 juin", w: 1100, h: 880 }],
    liens: [{ label: "Découvrir le film", href: "https://www.sansinteret.com/" }],
  },
  {
    annee: 2026,
    date: "juin",
    titre: "Les ateliers Épargne",
    large: true,
    texte: "2 sessions de 3h pour échanger et démystifier les sujets d'épargne durable auprès du grand public.",
    photos: [{ src: "ateliers-epargne-juin", alt: "Affiche des ateliers Épargne des 17 et 25 juin à l'Académie du Climat", w: 800, h: 800 }],
  },
  {
    annee: 2026,
    date: "22 sept.",
    titre: "La jeunesse est-elle toujours mobilisée ?",
    texte: "Une table ronde du FIR avec Perrine Cornu (re.boot), l'Ifop, Carbone 4 et l'Institut de l'Engagement.",
    photos: [{ src: "table-ronde-fir", alt: "Cinq intervenantes sur scène pendant la table ronde du FIR sur la jeunesse", w: 1100, h: 733 }],
    liens: [{ label: "Voir le sondage", href: "https://www.frenchsif.org/isr_esg/resultats-du-sondage-les-francais-et-la-finance-responsable-2026-jeunesse/" }],
  },
  {
    annee: 2026,
    date: "oct. – nov.",
    titre: "Bootcamp #10",
    large: true,
    texte: "À l'Académie du Climat, avec notamment l'ADEME, LCL et Finetic.",
    photos: [{ src: "bootcamp-10", alt: "Affiche du bootcamp 10 avec les portraits de cinq intervenants", w: 900, h: 900 }],
  },
  {
    annee: 2026,
    date: "décembre",
    titre: "Les ateliers Épargne",
    large: true,
    texte: "Une nouvelle édition pour se former à l'épargne durable, avec la Fresque de la Finance.",
    photos: [{ src: "ateliers-epargne-decembre", alt: "Cartes de la Fresque de la Finance", w: 666, h: 666 }],
  },
];

export const projets = tous.filter((p) => !p.masque);
