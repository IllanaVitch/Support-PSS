/* =========================================================
   ICÔNES SVG FINES (STYLE LUCIDE)
========================================================= */
const SVG_ICONS = {
  layers: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  wind: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
  cloudRain: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`,
  zap: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  masks: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>`,
  refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
  eyeOff: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`,
  link: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  puzzle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/></svg>`,
  heart: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  moon: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
};

/* =========================================================
   CATÉGORIES & BASE DE DONNÉES CLINIQUE (AVEC COMPLICATIONS ÉTOFFÉES)
========================================================= */
const CATEGORIES = [
  { id: "all", label: "Toutes les catégories", icon: SVG_ICONS.layers, badge: "" },
  { id: "anxieux", label: "Troubles Anxieux", icon: SVG_ICONS.wind, badge: "c-anxieux" },
  { id: "humeur", label: "Troubles de l'Humeur", icon: SVG_ICONS.cloudRain, badge: "c-humeur" },
  { id: "trauma", label: "Traumatismes & Stress", icon: SVG_ICONS.zap, badge: "c-trauma" },
  { id: "personnalite", label: "Troubles de la Personnalité", icon: SVG_ICONS.masks, badge: "c-personnalite" },
  { id: "toc", label: "Troubles Obsessionnels (TOC)", icon: SVG_ICONS.refresh, badge: "c-toc" },
  { id: "psychotique", label: "Troubles Psychotiques", icon: SVG_ICONS.eyeOff, badge: "c-psychotique" },
  { id: "addiction", label: "Addictions & Conduites", icon: SVG_ICONS.link, badge: "c-addiction" },
  { id: "neurodev", label: "Neurodéveloppement (TDAH / TSA)", icon: SVG_ICONS.puzzle, badge: "c-neurodev" },
  { id: "alimentaire", label: "Conduites Alimentaires (TCA)", icon: SVG_ICONS.heart, badge: "c-alimentaire" },
  { id: "sommeil", label: "Sommeil & Épuisement", icon: SVG_ICONS.moon, badge: "c-sommeil" }
];

const DISORDERS = [
  {
    id: "tag",
    category: "anxieux",
    code: "DSM-5 : 300.02",
    title: "Trouble Anxieux Généralisé (TAG)",
    summary: "Inquiétude excessive, persistante et incontrôlable concernant de multiples domaines du quotidien pendant au moins 6 mois.",
    tags: ["angoisse", "inquiétude", "rumination", "tension musculaire"],
    keywords: ["angoisse", "anxiété", "inquiétude", "rumination", "stress", "tension", "sommeil", "insomnie", "fatigue"],
    definition: "Le <strong>Trouble Anxieux Généralisé (TAG)</strong> se caractérise par une <mark class=\"hl-find\">anxiété et des soucis excessifs</mark> (attente avec appréhension) survenant la plupart du temps durant <strong>au moins 6 mois</strong>, concernant plusieurs domaines (travail, santé, finances, sécurité des proches). La personne éprouve de grandes difficultés à contrôler cette préoccupation permanente.",
    causes: [
      "<strong>Vulnérabilité génétique et neurobiologique :</strong> Hyperactivité de l'amygdale et dérégulation des neurotransmetteurs (sérotonine, GABA, noradrénaline).",
      "<strong>Facteurs psychologiques :</strong> <mark class=\"hl-find\">Intolérance à l'incertitude</mark>, perfectionnisme et tendance à surestimer les menaces.",
      "<strong>Environnement et vécu :</strong> Accumulation de facteurs de stress chroniques ou antécédents de traumatismes."
    ],
    signs: [
      "<strong>Ruminations anxieuses incessantes :</strong> Scénarios catastrophes permanents (« Et si... ? »), impossibilité de lâcher prise.",
      "<strong>Tensions physiques chroniques :</strong> Contractures musculaires (nuque, trapèzes, mâchoires), agitation, sensation d'être survolté.",
      "<strong>Troubles neurovégétatifs et du sommeil :</strong> <mark class=\"hl-find\">Insomnie d'endormissement</mark>, fatigue matinale, irritabilité et difficultés de concentration."
    ],
    care: {
      questions: [
        "« Depuis combien de temps ressentez-vous cette inquiétude quasi permanente ? » (Repère des 6 mois).",
        "« Arrivez-vous parfois à mettre vos préoccupations sur pause, ou tournent-elles en boucle ? »",
        "« Quels sont les effets sur votre corps et votre sommeil en ce moment ? »"
      ],
      do: [
        "<strong>Valider la souffrance :</strong> Reconnaître que cette hypervigilance mentale est épuisante.",
        "<strong>Aider à ancrer dans le présent :</strong> Ramener la personne de ses scénarios futurs vers l'ici et maintenant.",
        "<strong>Pratiquer la régulation physiologique :</strong> Proposer 3 minutes de cohérence cardiaque (5s inspiration / 5s expiration)."
      ],
      dont: [
        "<strong>Entrer dans la réassurance sans fin :</strong> répondre à chaque scénario catastrophe nourrit le doute.",
        "<strong>Minimiser les symptômes physiques :</strong> les douleurs et la fatigue sont bien réelles."
      ],
      relay: "Orienter vers un <strong>Psychologue</strong> du pôle formé aux <strong>TCC</strong> (travail sur l'intolérance à l'incertitude) et vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) si le retentissement sur le sommeil est majeur.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC"
    },
    complications: [
      "<strong>Épisode dépressif secondaire :</strong> Usure psychique profonde menant fréquemment à une dépression caractérisée.",
      "<strong>Somatisations & douleurs chroniques :</strong> Céphalées de tension, lombalgies, troubles digestifs fonctionnels (colopathie) et fatigue persistante.",
      "<strong>Insomnie chronique sévère :</strong> Privation durable de sommeil réparateur altérant la vigilance et l'immunité.",
      "<strong>Mésusage de substances (automédication) :</strong> Recours à l'alcool, aux anxiolytiques hors cadre ou au cannabis pour tenter d'apaiser l'hyperéveil.",
      "<strong>Restriction de vie et évitement décisionnel :</strong> Procrastination anxieuse, épuisement professionnel et tensions relationnelles liées au besoin constant de réassurance."
    ]
  },
  {
    id: "panique",
    category: "anxieux",
    code: "DSM-5 : 300.01",
    title: "Trouble Panique & Attaques de Panique",
    summary: "Survenue brutale de montées de peur intense atteignant un pic en quelques minutes, accompagnée de symptômes physiques aigus.",
    tags: ["attaque de panique", "crise d'angoisse", "palpitations", "étouffement"],
    keywords: ["panique", "crise", "palpitations", "étouffement", "vertige", "peur", "angoisse"],
    definition: "Le <strong>Trouble Panique</strong> se caractérise par des <mark class=\"hl-find\">attaques de panique récurrentes et inattendues</mark> suivies d'une crainte persistante d'en avoir d'autres ou d'un évitement des lieux redoutés.",
    causes: [
      "<strong>Sensibilité intéroceptive :</strong> Interprétation catastrophique de sensations corporelles (accélération cardiaque, essoufflement).",
      "<strong>Facteurs déclenchants :</strong> Stress aigu, manque de sommeil ou stimulants."
    ],
    signs: [
      "<strong>Pic rapide d'angoisse :</strong> Montée de peur intense en quelques minutes avec palpitations, sueurs et tremblements.",
      "<strong>Sensation d'étouffement :</strong> Souffle coupé, vertiges, fourmillements ou déréalisation.",
      "<strong>Peur de mourir ou de perdre le contrôle :</strong> Crainte d'un malaise grave."
    ],
    care: {
      questions: [
        "« Quelles sensations physiques apparaissent en premier lorsque la crise démarre ? »",
        "« Avez-vous commencé à éviter certains endroits depuis ces crises ? »"
      ],
      do: [
        "<strong>Rassurer sur le caractère transitoire de la crise :</strong> Le pic redescend naturellement.",
        "<strong>Guider un ancrage sensoriel :</strong> Méthode 5-4-3-2-1 ou respiration ralentie."
      ],
      dont: [
        "<strong>S'agiter autour du patient :</strong> maintenir une voix lente et posée."
      ],
      relay: "Pratique immédiate de l'ancrage sensoriel, puis suivi <strong>TCC</strong> avec un <strong>Psychologue</strong> et avis médical/psychiatrique si besoin.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel"
    },
    complications: [
      "<strong>Agoraphobie sévère :</strong> Peur et évitement progressif des lieux publics, transports, foules ou espaces clos d'où il serait difficile de s'échapper.",
      "<strong>Isolement social et repli au domicile :</strong> Incapacité à sortir seul ou à maintenir une activité professionnelle régulière.",
      "<strong>Anxiété anticipatoire permanente :</strong> Peur continue de déclencher une nouvelle attaque (« peur d'avoir peur ») maintenant le système nerveux en alerte.",
      "<strong>Dépression secondaire & découragement :</strong> Sentiment d'impuissance face à l'imprévisibilité des crises.",
      "<strong>Dépendance médicamenteuse ou alcoolique :</strong> Utilisation répétée de sédatifs ou d'alcool avant toute sortie."
    ]
  },
  {
    id: "phobie-sociale",
    category: "anxieux",
    code: "DSM-5 : 300.23",
    title: "Anxiété Sociale (Phobie Sociale)",
    summary: "Peur intense et persistante des situations sociales ou de performance par crainte d'être jugé, humilié ou rejeté.",
    tags: ["phobie sociale", "timidité extrême", "regard des autres", "rougissement"],
    keywords: ["sociale", "jugement", "regard", "honte", "parler", "isolement", "anxiété"],
    definition: "L'<strong>Anxiété Sociale</strong> est une peur marquée des situations sociales dans lesquelles la personne est exposée à l'observation d'autrui et redoute d'être jugée négativement.",
    causes: [
      "<strong>Expériences relationnelles :</strong> Crainte d'évaluation négative ou critiques répétées.",
      "<strong>Auto-focalisation anxieuse :</strong> Attention excessive portée sur sa propre image."
    ],
    signs: [
      "<strong>Appréhension sociale :</strong> Stress intense avant une prise de parole ou un contact nouveau.",
      "<strong>Évitement :</strong> Refus d'interactions ou repli progressif."
    ],
    care: {
      questions: [
        "« Quelles situations sociales vous demandent le plus d'effort actuellement ? »"
      ],
      do: [
        "<strong>Créer un espace sans jugement :</strong> Accueil doux, possibilité de séance en extérieur (marche côte à côte)."
      ],
      dont: [
        "<strong>Forcer une exposition brutale en groupe.</strong>"
      ],
      relay: "Orientation vers un <strong>Psychologue</strong> du pôle en <strong>TCC</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC"
    },
    complications: [
      "<strong>Isolement affectif et solitude chronique :</strong> Difficulté majeure à nouer des amitiés ou une relation sentimentale.",
      "<strong>Frein scolaire et professionnel :</strong> Refus de postes à responsabilité, abandon d'études ou sous-emploi malgré de réelles compétences.",
      "<strong>Épisode dépressif caractérisé :</strong> Souffrance liée au sentiment d'exclusion et à une faible estime de soi.",
      "<strong>Conduites addictives de désinhibition :</strong> Consommation d'alcool ou de substances avant les interactions sociales pour supporter le regard d'autrui."
    ]
  },
  {
    id: "depression",
    category: "humeur",
    code: "DSM-5 : 296.2x",
    title: "Épisode Dépressif Majeur (Dépression)",
    summary: "Rupture durable de l'humeur marquée par une tristesse profonde, une perte de plaisir (anhédonie) et un ralentissement global.",
    tags: ["tristesse", "dépression", "anhédonie", "perte de plaisir"],
    keywords: ["dépression", "tristesse", "pleurs", "fatigue", "anhédonie", "culpabilité", "suicide", "sommeil"],
    definition: "L'<strong>Épisode Dépressif Majeur</strong> dure au moins <strong>2 semaines</strong> avec une humeur dépressive quasi permanente et/ou une <mark class=\"hl-find\">perte d'intérêt ou de plaisir</mark>, accompagnée d'une altération de l'énergie, du sommeil et du fonctionnement quotidien.",
    causes: [
      "<strong>Facteurs biologiques et psychosociaux :</strong> Perturbations neurobiologiques, deuils, ruptures, épuisement ou isolement."
    ],
    signs: [
      "<strong>Tristesse persistante et anhédonie :</strong> Perte de plaisir, fatigue intense dès le réveil, pleurs fréquents.",
      "<strong>Dévalorisation et idées noires :</strong> Culpabilité excessive, troubles du sommeil/appétit et idées suicidaires à évaluer."
    ],
    care: {
      questions: [
        "« Qu'est-ce qui a changé dans votre quotidien depuis que vous vous sentez comme ça ? »",
        "« Avez-vous des idées noires ou des pensées suicidaires en ce moment ? »"
      ],
      do: [
        "<strong>Protéger le secret médical et écouter avec bienveillance.</strong>",
        "<strong>Évaluer systématiquement le risque suicidaire.</strong>"
      ],
      dont: [
        "<strong>Dire « Il suffit de se forcer » ou laisser seul en cas de crise suicidaire.</strong>"
      ],
      relay: "Suivi par un <strong>Psychologue</strong> du pôle et orientation vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) pour évaluation médicale et traitement.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien"
    },
    complications: [
      "<strong>Risque suicidaire majeur :</strong> Idées noires scénarisées, tentatives de suicide (TS) et danger vital nécessitant une surveillance étroite.",
      "<strong>Désinsertion sociale, familiale et professionnelle :</strong> Arrêts prolongés, perte d'emploi, rupture des liens et incurie (négligence de soi).",
      "<strong>Retentissement somatique grave :</strong> Dénutrition ou prise de poids rapide, baisse immunitaire et aggravation de pathologies physiques.",
      "<strong>Chronicisation et rechutes dépressives :</strong> Risque accru de récidive en l'absence d'accompagnement psychothérapeutique et médical complet.",
      "<strong>Addictions secondaires :</strong> Recours à l'alcool ou aux médicaments pour anesthésier la douleur morale."
    ]
  },
  {
    id: "bipolaire",
    category: "humeur",
    code: "DSM-5 : 296.xx",
    title: "Trouble Bipolaire (Type I et Type II)",
    summary: "Alternance cyclique d'épisodes dépressifs et d'épisodes d'élévation pathologique de l'humeur (manie ou hypomanie).",
    tags: ["bipolaire", "manie", "hypomanie", "euphorie"],
    keywords: ["bipolaire", "manie", "hypomanie", "euphorie", "impulsivité", "insomnie", "irritabilité"],
    definition: "Le <strong>Trouble Bipolaire</strong> associe des épisodes dépressifs majeurs et des phases d'élévation de l'humeur (<strong>manie</strong> en Type I, <strong>hypomanie</strong> en Type II).",
    causes: [
      "<strong>Prédisposition génétique et rythmes :</strong> Sensibilité aux privations de sommeil, au stress aigu et aux toxiques."
    ],
    signs: [
      "<strong>Exaltation ou irritabilité intense :</strong> Accélération du discours, fuite des idées, sommeil très réduit sans fatigue, conduites à risque."
    ],
    care: {
      questions: [
        "« Avez-vous connu des périodes avec très peu de sommeil et une énergie débordante ? »"
      ],
      do: [
        "<strong>Cadre calme et régulation stricte du rythme de sommeil.</strong>"
      ],
      dont: [
        "<strong>Entrer en confrontation directe pendant un épisode maniaque.</strong>"
      ],
      relay: "Relais obligatoire vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) pour traitement régulateur de l'humeur.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Accueil & Cadre"
    },
    complications: [
      "<strong>Conduites à risque en phase maniaque :</strong> Dépenses inconsidérées (endettement), conduite dangereuse, désinhibition ou décisions impulsives irréversibles.",
      "<strong>Risque suicidaire élevé :</strong> Particulièrement critique lors des phases dépressives sévères et des <strong>états mixtes</strong> (agitation + désespoir).",
      "<strong>Décompensation psychotique aiguë :</strong> Idées délirantes de grandeur ou de persécution nécessitant une hospitalisation HP.",
      "<strong>Ruptures familiales et professionnelles :</strong> Conflits violents liés à l'irritabilité maniaque ou à l'instabilité des cycles.",
      "<strong>Comorbidités addictives fréquentes :</strong> Consommation d'alcool ou de stimulants aggravant les cycles rapides."
    ]
  },
  {
    id: "tspt",
    category: "trauma",
    code: "DSM-5 : 309.81",
    title: "Trouble de Stress Post-Traumatique (ESPT / PTSD)",
    summary: "Séquelle psychique durable suite à l'exposition à un événement traumatique (menace de mort, blessure grave, violence).",
    tags: ["traumatisme", "trauma", "flashback", "cauchemars"],
    keywords: ["trauma", "traumatisme", "flashback", "cauchemar", "agression", "hypervigilance", "insomnie"],
    definition: "Le <strong>TSPT</strong> regroupe des réactions durables (plus d'un mois) après un événement traumatique : reviviscences, évitement, altérations cognitives/émotionnelles et hyperactivation.",
    causes: [
      "<strong>Exposition traumatique :</strong> Violence, accident grave, menace vitale, manque de soutien post-événement."
    ],
    signs: [
      "<strong>Flashbacks et cauchemars :</strong> Souvenirs intrusifs, réactions de sursaut, hypervigilance et évitement."
    ],
    care: {
      questions: [
        "« Avez-vous des images ou cauchemars qui surgissent malgré vous ? »"
      ],
      do: [
        "<strong>Stabiliser, ancrer et respecter le rythme du récit sans forcer.</strong>"
      ],
      dont: [
        "<strong>Forcer le récit détaillé du trauma à chaud.</strong>"
      ],
      relay: "Stabilisation au PSS puis orientation vers un <strong>Psychologue</strong> formé au trauma (<strong>EMDR</strong> / TCC trauma-centrée).",
      careId: "care-emdr",
      careLabel: "Aller vers la prise en charge conseillée : Stabilisation Trauma & EMDR"
    },
    complications: [
      "<strong>Dépression sévère et risque suicidaire :</strong> Sentiment d'être brisé, culpabilité du survivant et désespoir chronique.",
      "<strong>Addictions de soulagement :</strong> Mésusage massif d'alcool, de benzodiazépines ou de stupéfiants pour bloquer les cauchemars et l'hypervigilance.",
      "<strong>Épuisement physique par hyperactivation :</strong> Privation chronique de sommeil, hypertension, troubles somatiques et burn-out.",
      "<strong>Isolement et ruptures relationnelles :</strong> Détachement affectif, irritabilité explosive et perte de confiance envers autrui.",
      "<strong>Dissociation chronique :</strong> Épisodes de déréalisation ou d'amnésie lors des déclencheurs sensoriels."
    ]
  },
  {
    id: "adaptation",
    category: "trauma",
    code: "DSM-5 : 309.xx",
    title: "Trouble de l'Adaptation",
    summary: "Réaction émotionnelle ou comportementale disproportionnée survenant dans les 3 mois suivant un facteur de stress identifiable.",
    tags: ["rupture", "licenciement", "déménagement", "deuil"],
    keywords: ["rupture", "changement", "deuil", "stress", "adaptation", "tristesse"],
    definition: "Détresse émotionnelle marquée survenant dans les <strong>3 mois</strong> suivant un bouleversement de vie (rupture, perte d'emploi, conflit, deuil).",
    causes: [
      "<strong>Événement déstabilisant :</strong> Capacités d'adaptation momentanément dépassées."
    ],
    signs: [
      "<strong>Tristesse, anxiété ou repli :</strong> Difficultés de concentration et troubles du sommeil liés à l'événement."
    ],
    care: {
      questions: [
        "« Quel événement récent a bousculé votre équilibre ces dernières semaines ? »"
      ],
      do: [
        "<strong>Écoute active et validation de la douleur face au changement.</strong>"
      ],
      dont: [
        "<strong>Banaleiser ou minimiser l'impact de l'événement.</strong>"
      ],
      relay: "Accompagnement de soutien avec un <strong>Psychologue</strong> du pôle.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active"
    },
    complications: [
      "<strong>Évolution vers un épisode dépressif caractérisé :</strong> Si la détresse persiste au-delà de 6 mois sans soutien adapté.",
      "<strong>Gestes impulsifs ou suicidaires réactionnels :</strong> Passage à l'acte aigu à chaud suite à une rupture ou une annonce brutale.",
      "<strong>Altération durable du sommeil et de la concentration :</strong> Erreurs professionnelles et baisse de performance.",
      "<strong>Isolement et repli émotionnel :</strong> Coupure progressive avec l'entourage."
    ]
  },
  {
    id: "burnout",
    category: "trauma",
    code: "CIM-11 : QD85",
    title: "Épuisement Professionnel (Burn-out)",
    summary: "Syndrome résultant d'un stress chronique au travail associant épuisement émotionnel, cynisme et perte d'efficacité.",
    tags: ["burnout", "burn-out", "épuisement", "travail"],
    keywords: ["épuisement", "burnout", "travail", "fatigue", "stress", "insomnie"],
    definition: "Syndrome d'épuisement physique, émotionnel et mental causé par un stress professionnel chronique non régulé.",
    causes: [
      "<strong>Surcharge chronique :</strong> Pression continue, manque de récupération, exposition répétée aux situations difficiles."
    ],
    signs: [
      "<strong>Fatigue écrasante :</strong> Réveils nocturnes, irritabilité, détachement émotionnel et baisse d'efficacité."
    ],
    care: {
      questions: [
        "« Depuis quand ressentez-vous cet épuisement face à votre rythme de travail ? »"
      ],
      do: [
        "<strong>Déculpabiliser et encourager le repos ainsi que les séances apaisantes en extérieur.</strong>"
      ],
      dont: [
        "<strong>Pousser la personne à continuer au-delà de ses limites.</strong>"
      ],
      relay: "Suivi avec un <strong>Psychologue</strong> et avis <strong>Psychiatre</strong> si arrêt ou traitement nécessaire.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC"
    },
    complications: [
      "<strong>Effondrement dépressif sévère :</strong> Perte totale d'élan vital et idées noires nécessitant un arrêt complet.",
      "<strong>Troubles cognitifs persistants :</strong> Troubles de la mémoire, difficultés d'attention et incapacité à prendre des décisions.",
      "<strong>Épuisement somatique et cardiovasculaire :</strong> Insomnie sévère, baisse immunitaire, douleurs musculo-squelettiques et hypertension.",
      "<strong>Conflits familiaux et isolement :</strong> Irritabilité au foyer et retrait de toute vie sociale en dehors du travail.",
      "<strong>Conduites addictives :</strong> Recours aux excitants (caféine, stimulants) le jour et aux somnifères/alcool le soir."
    ]
  },
  {
    id: "borderline",
    category: "personnalite",
    code: "DSM-5 : 301.83",
    title: "Trouble de la Personnalité Borderline",
    summary: "Instabilité marquée des émotions, de l'image de soi et des relations, associée à une impulsivité fréquente.",
    tags: ["borderline", "impulsivité", "émotions", "abandon"],
    keywords: ["borderline", "impulsivité", "abandon", "émotion", "colère", "vide"],
    definition: "Mode durable d'instabilité émotionnelle et relationnelle avec crainte intense de l'abandon et impulsivité.",
    causes: [
      "<strong>Vulnérabilité émotionnelle et environnements invalidants ou traumatismes précoces.</strong>"
    ],
    signs: [
      "<strong>Tempêtes émotionnelles :</strong> Idéalisation/dévalorisation, sentiment de vide, impulsivité ou automutilations."
    ],
    care: {
      questions: [
        "« Qu'est-ce qui déclenche le plus souvent ces montées d'émotion intenses ? »"
      ],
      do: [
        "<strong>Cadre stable, prévisible, empathique et plan de crise sans stigmatisation.</strong>"
      ],
      dont: [
        "<strong>Juger ou réagir impulsivement face à une crise émotionnelle.</strong>"
      ],
      relay: "Suivi structuré avec un <strong>Psychologue</strong> formé à la <strong>TCD</strong> et relais <strong>Psychiatre</strong> si crise aiguë.",
      careId: "care-tcd",
      careLabel: "Aller vers la prise en charge conseillée : TCD"
    },
    complications: [
      "<strong>Automutilations et gestes suicidaires répétés :</strong> Scarifications, intoxications médicamenteuses volontaires et crises aiguës face à un rejet.",
      "<strong>Instabilité relationnelle et affective majeure :</strong> Ruptures brutales, conflits intenses et sentiment douloureux d'abandon.",
      "<strong>Conduites impulsives à risque :</strong> Polyconsommation de toxiques, conduite dangereuse, dépenses ou sexualité à risque.",
      "<strong>Désinsertion professionnelle et précarité :</strong> Difficulté à maintenir un emploi stable lors des périodes de crise émotionnelle.",
      "<strong>Épisodes dissociatifs transitoires :</strong> Dépersonnalisation ou idées paranoïdes brèves sous stress intense."
    ]
  },
  {
    id: "toc",
    category: "toc",
    code: "DSM-5 : 300.3",
    title: "Trouble Obsessionnel-Compulsif (TOC)",
    summary: "Présence d'obsessions (pensées intrusives récurrentes) et de compulsions (rituels pour apaiser l'anxiété).",
    tags: ["rituels", "obsessions", "compulsions", "vérification"],
    keywords: ["rituels", "toc", "obsession", "compulsion", "vérification", "angoisse"],
    definition: "Association d'obsessions angoissantes et de compulsions répétitives destinées à neutraliser l'anxiété.",
    causes: [
      "<strong>Hyperactivité des circuits d'alerte et besoin de contrôle face au doute.</strong>"
    ],
    signs: [
      "<strong>Rituels de lavage, vérification ou comptage chronophages.</strong>"
    ],
    care: {
      questions: [
        "« Combien de temps ces rituels occupent-ils dans votre journée ? »"
      ],
      do: [
        "<strong>Accueillir l'angoisse derrière le rituel sans y participer.</strong>"
      ],
      dont: [
        "<strong>Entrer dans les vérifications répétitives du patient.</strong>"
      ],
      relay: "Orientation vers un <strong>Psychologue</strong> en <strong>TCC</strong> (exposition et prévention de la réponse).",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC"
    },
    complications: [
      "<strong>Envahissement temporel et paralysie quotidienne :</strong> Rituels occupant plusieurs heures par jour, empêchant de sortir ou de travailler.",
      "<strong>Épuisement psychique et dépression secondaire :</strong> Détresse liée à la conscience de l'absurdité des rituels sans pouvoir les stopper.",
      "<strong>Lésions physiques liées aux compulsions :</strong> Dermatites sévères et crevasses dues aux lavages répétés.",
      "<strong>Isolement social et tensions familiales :</strong> Honte des symptômes et implication forcée des proches dans les rituels."
    ]
  },
  {
    id: "psychose",
    category: "psychotique",
    code: "DSM-5 : 295.90",
    title: "Troubles Psychotiques & Schizophrénie",
    summary: "Altération du contact avec la réalité associant idées délirantes, hallucinations et désorganisation.",
    tags: ["hallucinations", "délire", "psychose", "réalité"],
    keywords: ["hallucinations", "délire", "psychose", "voix", "paranoïa"],
    definition: "Altération du contact avec la réalité caractérisée par des hallucinations, idées délirantes, désorganisation et retrait social.",
    causes: [
      "<strong>Vulnérabilité neurobiologique, stress intense ou consommation de toxiques.</strong>"
    ],
    signs: [
      "<strong>Hallucinations auditives/visuelles, idées de persécution et retrait affectif.</strong>"
    ],
    care: {
      questions: [
        "« Avez-vous l'impression d'entendre ou de percevoir des choses qui vous inquiètent ? »"
      ],
      do: [
        "<strong>Rester calme, valider l'émotion vécue sans valider le contenu du délire.</strong>"
      ],
      dont: [
        "<strong>Ridiculiser ou chercher à gagner un débat frontal.</strong>"
      ],
      relay: "Relais prioritaire vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) pour traitement ou hospitalisation HP si crise aiguë.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Accueil Sécurisant"
    },
    complications: [
      "<strong>Risque suicidaire élevé :</strong> Notamment lors des phases de prise de conscience de la maladie ou sous injonction hallucinatoire.",
      "<strong>Mise en danger personnelle ou d'autrui :</strong> Réactions défensives ou errance liées à un délire de persécution aigu.",
      "<strong>Isolement extrême et désinsertion sociale :</strong> Rupture des liens familiaux, perte de logement et retrait autistique.",
      "<strong>Addictions secondaires fréquentes :</strong> Tabagisme massif, cannabis ou alcool aggravant les rechutes psychotiques.",
      "<strong>Déclin cognitif et fonctionnel :</strong> En cas d'arrêts répétés de traitement et de rechutes non prises en charge."
    ]
  },
  {
    id: "addiction",
    category: "addiction",
    code: "DSM-5 : 303.90",
    title: "Addictions (Substances & Comportements)",
    summary: "Poursuite d'une consommation ou d'un comportement malgré ses conséquences négatives, avec perte de contrôle.",
    tags: ["dépendance", "addiction", "consommation", "craving"],
    keywords: ["dépendance", "addiction", "alcool", "drogue", "jeu", "consommation", "sevrage"],
    definition: "Perte de contrôle sur une consommation ou conduite addictive avec craving, tolérance et syndrome de sevrage.",
    causes: [
      "<strong>Dérégulation du circuit de la récompense et automédication d'une souffrance psychique.</strong>"
    ],
    signs: [
      "<strong>Craving, augmentation des doses, signes de sevrage et retentissement social.</strong>"
    ],
    care: {
      questions: [
        "« Qu'est-ce que cette consommation vous aide à apaiser au quotidien ? »"
      ],
      do: [
        "<strong>Entretien motivationnel sans jugement ni moralisation.</strong>"
      ],
      dont: [
        "<strong>Imposer un sevrage brutal sans supervision médicale.</strong>"
      ],
      relay: "Suivi avec un <strong>Psychologue</strong> (<strong>Entretien Motivationnel</strong>) et relais <strong>Psychiatre</strong>.",
      careId: "care-em",
      careLabel: "Aller vers la prise en charge conseillée : Entretien Motivationnel"
    },
    complications: [
      "<strong>Overdoses et intoxications aiguës :</strong> Risque vital immédiat (dépression respiratoire, coma, troubles cardiaques).",
      "<strong>Syndrome de sevrage sévère :</strong> Delirium tremens, convulsions ou angoisse paroxystique lors d'un arrêt non médicalisé.",
      "<strong>Dégradation physique et neurologique :</strong> Atteintes hépatiques, cardiovasculaires, infections et troubles de la mémoire.",
      "<strong>Précarité, isolement et délits :</strong> Endettement, rupture familiale, perte d'emploi et infractions liées à la recherche du produit.",
      "<strong>Dépression et risque suicidaire accrus :</strong> Désespoir lors des rechutes ou des descentes de consommation."
    ]
  },
  {
    id: "neurodev",
    category: "neurodev",
    code: "DSM-5 : 314.01 / 299.00",
    title: "TDAH & Trouble du Spectre de l'Autisme (TSA)",
    summary: "Particularités neurodéveloppementales affectant l'attention, l'impulsivité, la communication sociale ou la sensorialité.",
    tags: ["tdah", "autisme", "tsa", "attention"],
    keywords: ["tdah", "autisme", "tsa", "attention", "concentration", "sensoriel"],
    definition: "Particularités durables des fonctions exécutives, de l'attention, de l'interaction sociale et du traitement sensoriel.",
    causes: [
      "<strong>Origine neurodéveloppementale précoce.</strong>"
    ],
    signs: [
      "<strong>Inattention, impulsivité, surcharge sensorielle ou besoin de routines.</strong>"
    ],
    care: {
      questions: [
        "« L'environnement de cette pièce est-il confortable pour vous ? »"
      ],
      do: [
        "<strong>Langage clair, structuré et environnement apaisant.</strong>"
      ],
      dont: [
        "<strong>Surcharger d'informations simultanées.</strong>"
      ],
      relay: "Bilan avec un <strong>Psychiatre</strong> du pôle et accompagnement <strong>Psychologue</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC"
    },
    complications: [
      "<strong>Épuisement mental et burn-out par compensation :</strong> Fatigue extrême liée au camouflage social (TSA) ou à l'effort attentionnel constant (TDAH).",
      "<strong>Troubles anxieux et dépressifs secondaires :</strong> Souffrance liée aux incompréhensions sociales et au sentiment de décalage.",
      "<strong>Conduites impulsives et accidents (TDAH) :</strong> Prise de risques, instabilité professionnelle ou difficultés de gestion financière.",
      "<strong>Effondrements sensoriels (meltdown / shutdown) :</strong> Surcharge aiguë face au bruit, à la lumière ou aux imprévus."
    ]
  },
  {
    id: "tca",
    category: "alimentaire",
    code: "DSM-5 : 307.1 / 307.51",
    title: "Troubles des Conduites Alimentaires (Anorexie / Boulimie)",
    summary: "Perturbation persistante du comportement alimentaire et du rapport au corps avec restriction ou crises impulsives.",
    tags: ["anorexie", "boulimie", "alimentation", "corps"],
    keywords: ["anorexie", "boulimie", "alimentation", "poids", "corps"],
    definition: "Troubles graves du rapport à l'alimentation et à l'image corporelle traduisant une souffrance émotionnelle profonde.",
    causes: [
      "<strong>Perfectionnisme, besoin de contrôle émotionnel et vulnérabilité psychologique.</strong>"
    ],
    signs: [
      "<strong>Restriction sévère, crises boulimiques, préoccupation constante du poids et fatigue physique.</strong>"
    ],
    care: {
      questions: [
        "« Avez-vous ressenti récemment des vertiges ou une grande fatigue physique ? »"
      ],
      do: [
        "<strong>Écouter la souffrance émotionnelle et surveiller les signes physiques.</strong>"
      ],
      dont: [
        "<strong>Commenter le poids ou l'apparence physique.</strong>"
      ],
      relay: "Double suivi <strong>Psychologue</strong> (TCD / TCC) et <strong>Psychiatre</strong> (Illana, Lexie ou Rallen).",
      careId: "care-tcd",
      careLabel: "Aller vers la prise en charge conseillée : TCD"
    },
    complications: [
      "<strong>Urgence somatique et vitale :</strong> Dénutrition sévère, bradycardie, hypokaliémie (troubles du rythme cardiaque) et malaises.",
      "<strong>Complications digestives et osseuses :</strong> Ostéoporose précoce, atteintes dentaires et œsophagiennes liées aux vomissements.",
      "<strong>Isolement social et secret autour des repas :</strong> Évitement de toute convivialité et repli sur soi.",
      "<strong>Dépression sévère et risque suicidaire :</strong> L'anorexie présente l'un des taux de mortalité les plus élevés en psychiatrie."
    ]
  },
  {
    id: "sommeil",
    category: "sommeil",
    code: "DSM-5 : 307.42",
    title: "Trouble Insomnie & Perturbations du Sommeil",
    summary: "Difficultés persistantes d'endormissement, réveils nocturnes ou réveil précoce avec fatigue diurne.",
    tags: ["insomnie", "sommeil", "fatigue", "réveil"],
    keywords: ["insomnie", "sommeil", "fatigue", "réveil", "nuit"],
    definition: "Altération durable de la qualité ou quantité du sommeil entraînant un retentissement dans la journée.",
    causes: [
      "<strong>Hyperéveil cognitif, stress, ruminations nocturnes ou horaires irréguliers.</strong>"
    ],
    signs: [
      "<strong>Nuits fragmentées, fatigue diurne, irritabilité et baisse de concentration.</strong>"
    ],
    care: {
      questions: [
        "« Quelles pensées reviennent lorsque vous cherchez à vous endormir ? »"
      ],
      do: [
        "<strong>Travailler l'hygiène du sommeil et la décompression avant le coucher.</strong>"
      ],
      dont: [
        "<strong>Banaleiser la privation de sommeil prolongée.</strong>"
      ],
      relay: "Suivi avec un <strong>Psychologue</strong> en <strong>TCC</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC"
    },
    complications: [
      "<strong>Risque accru d'épisode dépressif et anxieux :</strong> La privation chronique de sommeil dérégule fortement les émotions.",
      "<strong>Accidents et erreurs professionnelles :</strong> Baisse sévère de la vigilance, somnolence au volant et troubles de la mémoire.",
      "<strong>Dépendance aux somnifères ou à l'alcool :</strong> Accoutumance rapide et insomnie de rebond à l'arrêt.",
      "<strong>Fragilisation immunitaire et cardiovasculaire :</strong> Fatigue chronique et irritabilité relationnelle."
    ]
  }
];

/* =========================================================
   DONNÉES DE LA PAGE FORMATION PSS (SECTION 3 SPACIEUSE & QUIZ)
========================================================= */
const FORMATION_DISORDERS = [
  {
    id: "f-psychose",
    cat: "psychose",
    badge: "c-psychotique",
    badgeLabel: "Psychotiques & Schizophrénie",
    title: "A. Troubles psychotiques & Schizophrénie",
    rubrics: [
      {
        label: "Définition",
        color: "",
        text: "Trouble chronique caractérisé par une altération du contact avec la réalité et une désorganisation de la pensée, des perceptions et du comportement (ce n'est pas un dédoublement de la personnalité / TDI)."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Vulnérabilité neurobiologique (déséquilibres dopaminergiques/glutamatergiques, facteurs génétiques sans cause unique), stress intense, consommations de toxiques (cannabis, hallucinogènes), traumatismes précoces."
      },
      {
        label: "Signes cliniques",
        color: "lbl-orange",
        full: true,
        text: "• Symptômes positifs (ajouts à l'expérience habituelle) : hallucinations (auditives, visuelles), idées délirantes (persécution, grandeur), désorganisation du discours ou du comportement.\n• Symptômes négatifs (diminution/perte) : émoussement affectif, anhédonie (perte de plaisir), retrait social sévère, baisse d'initiative.\n• Symptômes cognitifs : troubles de l'attention, de la mémoire de travail et des fonctions exécutives."
      },
      {
        type: "callout",
        text: "Posture face aux croyances : ne pas ridiculiser ni chercher à gagner un débat frontal ; valider l'émotion vécue.\n• Ex. Patient : « Je sais que vous travaillez pour ceux qui me surveillent. » → Réponse adaptée : « Vous avez l'impression d'être surveillé et cela semble vous inquiéter ; j'aimerais comprendre ce qui vous fait ressentir cela. »\n• À éviter : « C'est complètement faux, vous êtes fou. »"
      },
      {
        label: "Évaluation & Examens",
        color: "",
        text: "Entretien clinique approfondi, observation du discours et du cours de la pensée, recherche d'intoxication, de sevrage ou de cause médicale."
      },
      {
        label: "Prise en charge",
        color: "lbl-emerald",
        text: "Traitement antipsychotique, psychothérapie (ex. TCC), hospitalisation HP en cas de crise aiguë ou de dangerosité."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        full: true,
        text: "Risque suicidaire élevé, isolement extrême, désinsertion sociale/professionnelle, mise en danger et addictions secondaires."
      }
    ]
  },
  {
    id: "f-dep",
    cat: "humeur",
    badge: "c-humeur",
    badgeLabel: "Troubles de l'humeur",
    title: "B.1 Dépression caractérisée / sévère (vs déprime passagère)",
    rubrics: [
      {
        label: "Définition",
        color: "",
        text: "Épisode dépressif durable (généralement au moins 2 semaines d'intensité marquée) altérant l'humeur, l'énergie et le fonctionnement quotidien — distinct d'une déprime passagère et réactionnelle de courte durée."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Facteurs biologiques/hormonaux, vulnérabilité familiale, événements de vie éprouvants (deuil, rupture, perte d'emploi), isolement, alcool ou autres substances."
      },
      {
        label: "Signes cliniques",
        color: "lbl-orange",
        full: true,
        text: "Tristesse persistante, irritabilité ou sentiment de vide, anhédonie (perte d'intérêt ou de plaisir), fatigue intense, troubles du sommeil (insomnie ou hypersomnie) ou de l'appétit, ralentissement ou agitation psychomotrice, dévalorisation/culpabilité excessive, difficultés de concentration, idées noires ou suicidaires."
      },
      {
        label: "Évaluation",
        color: "",
        text: "Entretien clinique et échelles d'évaluation (ex. MADRS, Beck) ; question clé : « Qu'est-ce qui a changé dans votre quotidien depuis que vous vous sentez comme ça ? »"
      },
      {
        label: "Prise en charge",
        color: "lbl-emerald",
        text: "Psychothérapie (TCC, thérapie de soutien/analytique) et/ou antidépresseurs selon la sévérité."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        full: true,
        text: "Risque suicidaire majeur, désinsertion sociale/professionnelle, incurie, retentissement somatique et rechutes dépressives."
      }
    ]
  },
  {
    id: "f-bip",
    cat: "humeur",
    badge: "c-humeur",
    badgeLabel: "Troubles de l'humeur",
    title: "B.2 Trouble bipolaire (Type I, Type II, Cyclothymie)",
    rubrics: [
      {
        label: "Définitions",
        color: "",
        full: true,
        text: "🌞 Type I : Épisodes maniaques francs (euphorie ou irritabilité intense, énergie débordante, diminution nette du besoin de sommeil, prise de risques, parfois symptômes psychotiques) alternant avec des épisodes dépressifs lourds.\n🌤️ Type II : Épisodes hypomaniaques (moins intenses et sans rupture psychotique franche) alternant avec des épisodes dépressifs majeurs.\n🌫️ Cyclothymie : Fluctuations chroniques de l'humeur (sur au moins 2 ans) avec symptômes hypomaniaques et dépressifs atténués."
      },
      {
        type: "callout",
        text: "Spécificités cliniques : Cycles rapides (4 épisodes ou plus par an) et états mixtes (mélange simultané de symptômes maniaques et dépressifs, à très fort risque suicidaire)."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Prédisposition familiale et biologique, manque de sommeil, stress aigu, ruptures de traitement, alcool et toxiques."
      },
      {
        label: "Signes cliniques (épisode maniaque/hypomaniaque)",
        color: "lbl-orange",
        text: "Exaltation de l'humeur ou forte irritabilité, accélération du discours / fuite des idées, sommeil très réduit sans fatigue ressentie, sentiment de puissance ou dépenses/conduites à risque (à ne pas confondre avec une personne simplement joyeuse ou énergique ponctuellement)."
      },
      {
        label: "Évaluation & Prise en charge",
        color: "lbl-emerald",
        text: "Entretien clinique approfondi (historique des épisodes), bilan médical/toxicologique pour écarter une cause organique ou toxique. Stabilisation de l'humeur (médication adaptée), psychoéducation, thérapie et hygiène de vie (notamment le sommeil)."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        text: "Conséquences financières ou relationnelles graves, décompensations psychotiques, conduites addictives, risque suicidaire notamment en phase dépressive ou mixte."
      }
    ]
  },
  {
    id: "f-borderline",
    cat: "perso",
    badge: "c-personnalite",
    badgeLabel: "Personnalité",
    title: "C.1 Trouble de la personnalité borderline (état-limite)",
    rubrics: [
      {
        label: "Définition",
        color: "",
        text: "Mode durable d'instabilité des émotions, de l'image de soi, des relations interpersonnelles et d'impulsivité marquée."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Interaction entre vulnérabilité émotionnelle et environnements invalidants, abus, négligences ou abandons précoces."
      },
      {
        label: "Signes cliniques",
        color: "lbl-orange",
        full: true,
        text: "Crainte intense du rejet ou de l'abandon, relations parfois très intenses et conflictuelles (idéalisation / dévalorisation), instabilité émotionnelle vive, sentiment chronique de vide, comportements impulsifs, automutilations ou crises suicidaires."
      },
      {
        type: "callout",
        text: "Point essentiel : Une personne borderline n'est pas forcément manipulatrice, agressive ou suicidaire ; les crises doivent être prises au sérieux sans jugement ni stigmatisation (recommandations HAS/NICE : évaluation du risque, calme, écoute empathique, plan de crise)."
      },
      {
        label: "Évaluation",
        color: "",
        text: "Entretien clinique approfondi et diagnostic différentiel (notamment avec le trouble bipolaire)."
      },
      {
        label: "Prise en charge",
        color: "lbl-emerald",
        text: "Thérapie dialectique comportementale (TDC/DBT), TCC, travail sur la régulation émotionnelle et élaboration d'un plan de crise."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        full: true,
        text: "Automutilations, overdoses ou gestes suicidaires répétés, conduites à risque, instabilité relationnelle et professionnelle."
      }
    ]
  },
  {
    id: "f-tdi",
    cat: "perso",
    badge: "c-dissociatif",
    badgeLabel: "Dissociation",
    title: "C.2 Trouble dissociatif de l'identité (TDI)",
    rubrics: [
      {
        label: "Définition",
        color: "",
        text: "Présence de deux ou plusieurs états d'identité distincts prenant alternativement le contrôle du comportement, accompagnée d'amnésies dépassant l'oubli ordinaire."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Traumatismes graves et répétés dans l'enfance, favorisant des mécanismes dissociatifs durables."
      },
      {
        label: "Signes cliniques",
        color: "lbl-orange",
        text: "Alternance d'états d'identité avec perceptions, attitudes ou souvenirs propres ; amnésies récurrentes ; dépersonnalisation ou déréalisation."
      },
      {
        label: "Évaluation & Prise en charge",
        color: "lbl-emerald",
        text: "Entretiens structurés / outils d'évaluation dissociative (ex. DES, SCID-D). Psychothérapie trauma-informée axée sur la sécurité, la stabilisation émotionnelle et la coordination interne."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        full: true,
        text: "Crises d'angoisse sévères, amnésies perturbantes, dépression comorbide et comportements auto-agressifs."
      }
    ]
  },
  {
    id: "f-narc-anti",
    cat: "perso",
    badge: "c-personnalite",
    badgeLabel: "Personnalité",
    title: "C.3 Troubles de la personnalité narcissique & antisociale",
    rubrics: [
      {
        label: "Personnalité Narcissique",
        color: "lbl-purple",
        text: "Besoin important d'admiration, sentiment de grandeur ou d'importance, sensibilité à la critique ou à l'échec, difficultés d'empathie (à ne pas confondre avec une confiance en soi saine ou un égoïsme ponctuel)."
      },
      {
        label: "Personnalité Antisociale",
        color: "lbl-orange",
        text: "Mépris durable des droits d'autrui et des règles sociales, impulsivité, mensonges répétés, comportements irresponsables, manque de remords (ne signifie pas simplement « être solitaire » ou « ne pas aimer les gens »)."
      },
      {
        label: "Prise en charge & Cadre",
        color: "lbl-emerald",
        full: true,
        text: "Cadre thérapeutique clair et ferme, limites explicites, travail sur la responsabilisation et les conséquences des actes."
      }
    ]
  },
  {
    id: "f-tspt",
    cat: "tspt-add",
    badge: "c-trauma",
    badgeLabel: "Trauma",
    title: "D. Trouble de stress post-traumatique (TSPT)",
    rubrics: [
      {
        label: "Définition",
        color: "",
        text: "Ensemble de réactions psychiques durables (au-delà d'un mois) survenant après une exposition à la mort, à une blessure grave ou à des violences."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Événement traumatique menaçant l'intégrité physique ou la vie, manque de soutien post-événement, antécédents traumatiques."
      },
      {
        label: "Signes cliniques (4 piliers)",
        color: "lbl-orange",
        full: true,
        text: "1. Reviviscences : souvenirs intrusifs, cauchemars, flashbacks, réactivités aux rappels du drame.\n2. Évitement : éviter pensées, lieux, personnes ou discussions liés à l'événement.\n3. Altérations cognitives et émotionnelles : culpabilité, détachement, anhédonie, vision négative de soi ou du monde.\n4. Hyperactivation : hypervigilance, réactions de sursaut exagérées, irritabilité, troubles du sommeil."
      },
      {
        label: "Évaluation & Prise en charge",
        color: "lbl-emerald",
        text: "Entretien clinique et échelles (ex. PCL-5). Psychothérapies centrées sur le traumatisme (TCC trauma-centrée, EMDR) et accompagnement progressif."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        text: "Dépression secondaire, risque suicidaire, isolement social, mésusage d'alcool ou de sédatifs."
      }
    ]
  },
  {
    id: "f-add",
    cat: "tspt-add",
    badge: "c-addiction",
    badgeLabel: "Addictologie",
    title: "E. Addictions (substances & comportements)",
    rubrics: [
      {
        label: "Définition",
        color: "",
        text: "Poursuite d'une consommation ou d'un comportement malgré la connaissance de ses conséquences néfastes, avec perte de contrôle."
      },
      {
        label: "Causes & facteurs de risque",
        color: "",
        text: "Dysfonctionnement du circuit de récompense et de régulation, vulnérabilité génétique/psychologique, troubles anxieux ou dépressifs sous-jacents, disponibilité des produits, stress."
      },
      {
        label: "Signes cliniques",
        color: "lbl-orange",
        full: true,
        text: "Craving (besoin irrépressible), perte de contrôle, tolérance (besoin d'augmenter les doses), syndrome de sevrage à l'arrêt, retentissement social, familial ou professionnel."
      },
      {
        label: "Évaluation & Prise en charge",
        color: "lbl-emerald",
        text: "Entretien clinique/motivationnel, questionnaires (ex. AUDIT, CAGE, CAST) et examens médicaux/toxicologiques si indiqué. Sevrage médicalisé, traitements de substitution si pertinents, psychothérapie, groupes de soutien."
      },
      {
        label: "Complications",
        color: "lbl-rose",
        text: "Overdoses/intoxications, sevrages compliqués, dégradation physique, précarité, conflits ou délits liés à la recherche du produit."
      }
    ]
  }
];

const QUIZ_QUESTIONS = [
  {
    q: "1. Un patient entend des voix et pense être surveillé. Quelle famille de symptômes faut-il explorer en priorité ?",
    options: [
      "Troubles psychotiques",
      "Troubles de la personnalité",
      "Troubles alimentaires"
    ],
    answer: 0
  },
  {
    q: "2. Un patient est triste depuis deux jours après une rupture. Peut-on poser immédiatement un diagnostic de dépression ?",
    options: [
      "Oui, systématiquement",
      "Non, il faut explorer les symptômes, leur durée et leur retentissement",
      "Oui, s'il pleure pendant l'entretien"
    ],
    answer: 1
  },
  {
    q: "3. Un patient veut sauter d'une hauteur. Quelle est la priorité ?",
    options: [
      "Le convaincre qu'il a tort",
      "Sécuriser les lieux et coordonner les secours tout en maintenant le contact",
      "Lui donner immédiatement un médicament"
    ],
    answer: 1
  },
  {
    q: "4. Quelle est la règle du pôle PSS après une TS prise en charge, et quelle est la procédure MDT pour enregistrer un suivi ?",
    options: [
      "Hospitalisation d'au moins une nuit obligatoire + entretien psychiatrique avant la sortie ; dossier MDT dans Mon Bureau au nom du patient, partagé en Lecture avec PSS, avec Nouveau Document (et suffixe HP si hospitalisé).",
      "Renvoi immédiat avec un anxiolytique si le patient dit aller mieux ; compte-rendu en accès public.",
      "Maintien indéfini sans dossier MDT ; message privé uniquement."
    ],
    answer: 0
  },
  {
    q: "5. Une personne qui présente une forte instabilité émotionnelle est-elle forcément borderline ?",
    options: [
      "Oui",
      "Non, il faut une évaluation clinique complète",
      "Oui, si ses relations sont difficiles"
    ],
    answer: 1
  }
];

const SAMPLES = {
  trauma: "Depuis un événement violent il y a deux mois, la personne rapporte des cauchemars fréquents, des flashbacks dès qu'un bruit fort survient et une hypervigilance permanente. Elle évite certains lieux, a des insomnies et se sent en insécurité.",
  humeur: "La personne décrit une tristesse profonde depuis plusieurs semaines, une perte de plaisir pour ses activités habituelles, une grande fatigue et des pleurs fréquents. Elle exprime une dévalorisation importante et des troubles du sommeil.",
  epuisement: "Le citoyen évoque un épuisement intense au travail, des insomnies avec réveils nocturnes, des ruminations et une anxiété diffuse qui pèse sur son quotidien."
};

let activeCategory = "all";
let searchQuery = "";
let lastAnalysis = null;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTabs();
  renderCategoriesBar();
  renderDisorders();
  initSearch();
  initModals();
  initAnalyzer();
  initFormationPage();
});

/* =========================================================
   THÈME (BOUTON FIXE EMOJI UNIQUEMENT)
========================================================= */
function initTheme() {
  const saved = localStorage.getItem("pss_theme") || "dark";
  applyTheme(saved);

  document.getElementById("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("pss_theme", next);
  });
}

function applyTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  document.getElementById("themeEmoji").textContent = mode === "dark" ? "☀️" : "🌙";
}

/* =========================================================
   NAVIGATION ONGLETS
========================================================= */
function initTabs() {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(el.dataset.nav);
    });
  });
}

function switchTab(tabId, targetCareId = null) {
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-section").forEach((s) => s.classList.toggle("active", s.id === `tab-${tabId}`));

  if (targetCareId) {
    setTimeout(() => {
      const card = document.getElementById(targetCareId);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        document.querySelectorAll(".approach-card").forEach((c) => c.classList.remove("focused-approach"));
        card.classList.add("focused-approach");
      }
    }, 80);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* =========================================================
   CATÉGORIES COMPACTES & CARTES TROUBLES
========================================================= */
function renderCategoriesBar() {
  const container = document.getElementById("categoryPills");
  container.innerHTML = CATEGORIES.map(
    (c) => `
      <button type="button" class="cat-pill-btn ${c.id === activeCategory ? "active" : ""}" data-cat="${c.id}">
        ${c.icon}
        <span>${c.label}</span>
      </button>
    `
  ).join("");

  container.querySelectorAll(".cat-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      container.querySelectorAll(".cat-pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDisorders();
    });
  });
}

function initSearch() {
  const input = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const resetBtn = document.getElementById("resetFiltersBtn");

  input.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    clearBtn.classList.toggle("hidden", searchQuery.length === 0);
    renderDisorders();
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    searchQuery = "";
    clearBtn.classList.add("hidden");
    renderDisorders();
  });

  resetBtn.addEventListener("click", () => {
    input.value = "";
    searchQuery = "";
    activeCategory = "all";
    clearBtn.classList.add("hidden");
    renderCategoriesBar();
    renderDisorders();
  });

  document.querySelectorAll(".kw-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.kw;
      searchQuery = chip.dataset.kw.toLowerCase();
      clearBtn.classList.remove("hidden");
      renderDisorders();
    });
  });
}

function renderDisorders() {
  const container = document.getElementById("disordersContainer");
  const empty = document.getElementById("emptyState");
  const counter = document.getElementById("resultsCounter");

  const filtered = DISORDERS.filter((d) => {
    if (activeCategory !== "all" && d.category !== activeCategory) return false;
    if (!searchQuery) return true;
    const blob = [d.title, d.code, d.summary, ...d.tags, ...d.keywords].join(" ").toLowerCase();
    return blob.includes(searchQuery);
  });

  counter.innerHTML = `<strong>${filtered.length}</strong> fiche${filtered.length > 1 ? "s" : ""} clinique${filtered.length > 1 ? "s" : ""} disponible${filtered.length > 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    container.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");

  const cats = CATEGORIES.filter((c) => c.id !== "all");
  container.innerHTML = cats
    .map((cat) => {
      const items = filtered.filter((d) => d.category === cat.id);
      if (items.length === 0) return "";

      const cardsHtml = items
        .map(
          (d) => `
          <article class="disorder-card" data-id="${d.id}">
            <div>
              <div class="card-meta-top">
                <span class="cat-tag-pill ${cat.badge}">
                  <span class="dot-sm"></span>
                  ${cat.label}
                </span>
                <span class="dsm-label">${d.code}</span>
              </div>
              <h3 class="card-heading">${d.title}</h3>
              <p class="card-excerpt">${d.summary}</p>
            </div>

            <div>
              <div class="card-hash-row">
                ${d.tags.map((t) => `<span class="hash-pill">#${t}</span>`).join("")}
              </div>
              <div class="card-open-link">
                <span>Ouvrir la fiche &amp; prise en charge</span>
                ${SVG_ICONS.arrowRight}
              </div>
            </div>
          </article>
        `
        )
        .join("");

      return `
        <section>
          <div class="cat-group-title-bar">
            <span class="cat-svg-box">${cat.icon}</span>
            <h2>${cat.label}</h2>
            <span class="cat-count-badge">${items.length}</span>
          </div>
          <div class="cards-grid-3">${cardsHtml}</div>
        </section>
      `;
    })
    .join("");

  container.querySelectorAll(".disorder-card").forEach((card) => {
    card.addEventListener("click", () => openDisorderModal(card.dataset.id));
  });
}

/* =========================================================
   MODALE FICHE CLINIQUE
========================================================= */
function initModals() {
  const dModal = document.getElementById("disorderModal");
  document.getElementById("closeModalBtn").addEventListener("click", () => dModal.classList.add("hidden"));
  dModal.addEventListener("click", (e) => {
    if (e.target === dModal) dModal.classList.add("hidden");
  });

  const eModal = document.getElementById("emergencyModal");
  document.getElementById("btnEmergency").addEventListener("click", () => eModal.classList.remove("hidden"));
  document.getElementById("closeEmergencyBtn").addEventListener("click", () => eModal.classList.add("hidden"));
  eModal.addEventListener("click", (e) => {
    if (e.target === eModal) eModal.classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dModal.classList.add("hidden");
      eModal.classList.add("hidden");
    }
  });
}

function openDisorderModal(id) {
  const d = DISORDERS.find((x) => x.id === id);
  if (!d) return;

  const cat = CATEGORIES.find((c) => c.id === d.category);
  const modal = document.getElementById("disorderModal");

  document.getElementById("modalBadges").innerHTML = `
    <span class="cat-tag-pill ${cat.badge}"><span class="dot-sm"></span> ${cat.label}</span>
    <span class="dsm-label">${d.code}</span>
  `;
  document.getElementById("modalTitle").textContent = d.title;
  document.getElementById("modalSummary").textContent = d.summary;

  document.getElementById("modalBody").innerHTML = `
    <div id="sec-1">
      <div class="sec-header-row">
        <div class="sec-title-group">
          <span class="sec-num-badge num-teal">1</span>
          <h3>Définition</h3>
        </div>
      </div>
      <div class="detail-card-box">${d.definition}</div>
    </div>

    <div id="sec-2">
      <div class="sec-header-row">
        <div class="sec-title-group">
          <span class="sec-num-badge num-indigo">2</span>
          <h3>Causes &amp; Facteurs de risque</h3>
        </div>
      </div>
      <div class="detail-card-box">
        <ul class="detail-list">
          ${d.causes.map((c) => `<li><span style="color:var(--indigo); margin-right:0.45rem;">◉</span> ${c}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div id="sec-3">
      <div class="sec-header-row">
        <div class="sec-title-group">
          <span class="sec-num-badge num-orange">3</span>
          <h3>Signes cliniques (À observer en entretien)</h3>
        </div>
      </div>
      <div class="detail-card-box">
        <ul class="detail-list">
          ${d.signs.map((s) => `<li><span style="color:var(--orange); margin-right:0.45rem;">◉</span> ${s}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div id="sec-4">
      <div class="sec-header-row">
        <div class="sec-title-group">
          <span class="sec-num-badge num-emerald">4</span>
          <div>
            <h3>Évaluation &amp; Prise en Charge PSS</h3>
            <span class="sec-sub">Guide pratique d'entretien, posture et orientation</span>
          </div>
        </div>
        <span class="priority-tag">Section Prioritaire</span>
      </div>

      <div class="priority-container">
        <div class="questions-inner">
          <h4>💬 Questions d'exploration utiles en entretien</h4>
          <ul>
            ${d.care.questions.map((q) => `<li>${q}</li>`).join("")}
          </ul>
        </div>

        <div class="do-dont-grid">
          <div class="do-panel">
            <h4>✓ Attitudes &amp; Gestes PSS à adopter</h4>
            <ul>
              ${d.care.do.map((item) => `<li><span class="ok-chk">✓</span> <span>${item}</span></li>`).join("")}
            </ul>
          </div>
          <div class="dont-panel">
            <h4>⊗ Écueils à éviter en entretien</h4>
            <ul>
              ${d.care.dont.map((item) => `<li><span style="color:#fb7185; font-weight:800;">✕</span> <span>${item}</span></li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="relay-footer-card">
          <h4>🧭 Orientation &amp; Relais Thérapeutique</h4>
          <p>${d.care.relay}</p>
          <button type="button" class="btn-relay-therapy" data-care-target="${d.care.careId}">
            <span>${d.care.careLabel} →</span>
          </button>
        </div>
      </div>
    </div>

    <div id="sec-5">
      <div class="sec-header-row">
        <div class="sec-title-group">
          <span class="sec-num-badge num-rose">5</span>
          <h3>Complications &amp; Risques Évolutifs</h3>
        </div>
      </div>
      <div class="detail-card-box" style="border-color: rgba(244, 63, 94, 0.25);">
        <ul class="detail-list">
          ${d.complications.map((comp) => `<li><span style="color:#fb7185; margin-right:0.45rem;">▲</span> ${comp}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  const jumps = document.querySelectorAll(".jump-pill");
  jumps.forEach((jb) => {
    jb.classList.toggle("active", jb.dataset.jump === "sec-1");
    jb.onclick = () => {
      jumps.forEach((b) => b.classList.remove("active"));
      jb.classList.add("active");
      const sec = document.getElementById(jb.dataset.jump);
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  });

  document.querySelector(".btn-relay-therapy").addEventListener("click", (e) => {
    const target = e.currentTarget.dataset.careTarget;
    modal.classList.add("hidden");
    switchTab("prises-en-charge", target);
  });

  modal.classList.remove("hidden");
}

/* =========================================================
   ANALYSE DE DOSSIER
========================================================= */
function initAnalyzer() {
  const ta = document.getElementById("caseNotesInput");
  const counter = document.getElementById("charCounter");

  ta.addEventListener("input", () => {
    const n = ta.value.length;
    counter.textContent = `${n} caractère${n > 1 ? "s" : ""}`;
  });

  document.querySelectorAll(".btn-sample").forEach((btn) => {
    btn.addEventListener("click", () => {
      ta.value = SAMPLES[btn.dataset.sample] || "";
      counter.textContent = `${ta.value.length} caractères`;
      analyzeCase();
    });
  });

  document.getElementById("clearNotesBtn").addEventListener("click", () => {
    ta.value = "";
    counter.textContent = "0 caractère";
    document.getElementById("analysisResults").classList.add("hidden");
  });

  document.getElementById("analyzeNotesBtn").addEventListener("click", analyzeCase);
}

function analyzeCase() {
  const text = document.getElementById("caseNotesInput").value.trim();
  const out = document.getElementById("analysisResults");
  if (!text) return;

  const lower = text.toLowerCase();
  const foundSet = new Set();

  const matches = DISORDERS.map((d) => {
    const hits = [];
    const pool = [...new Set([...d.keywords, ...d.tags])];
    pool.forEach((k) => {
      if (lower.includes(k.toLowerCase())) {
        hits.push(k);
        foundSet.add(k);
      }
    });
    const pct = Math.min(92, Math.max(28, hits.length * 22 + 13));
    return { disorder: d, hits, pct };
  })
    .filter((x) => x.hits.length > 0)
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 3);

  const list = matches.length > 0 ? matches : [{ disorder: DISORDERS[0], hits: ["anxiété"], pct: 35 }];

  let highlighted = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  [...foundSet]
    .sort((a, b) => b.length - a.length)
    .forEach((term) => {
      const esc = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      highlighted = highlighted.replace(new RegExp(`(${esc})`, "gi"), `<mark class="hl-find">$1</mark>`);
    });

  const mainTrack = list[0];
  lastAnalysis = { title: mainTrack.disorder.title, pct: mainTrack.pct, hits: mainTrack.hits };

  const cardsHtml = list
    .map((item, idx) => {
      const cat = CATEGORIES.find((c) => c.id === item.disorder.category);
      const isMain = idx === 0;
      return `
        <article class="track-card ${isMain ? "is-main-track" : ""}">
          <div class="track-top-row">
            <div class="track-badges">
              ${isMain ? `<span class="main-track-pill">PISTE PRINCIPALE</span>` : ""}
              <span class="cat-tag-pill ${cat.badge}"><span class="dot-sm"></span> ${cat.label}</span>
            </div>
            <span class="match-score-txt">Indice de correspondance : ${item.pct}%</span>
          </div>
          <h3>${item.disorder.title}</h3>
          <p>${item.disorder.summary}</p>
          <div class="track-ind-row">
            <span>Indicateurs repérés :</span>
            ${item.hits.map((h) => `<span class="ind-pill">${h}</span>`).join("")}
          </div>
          <div class="track-foot-right">
            <button type="button" class="btn-protocol" data-care-go="${item.disorder.care.careId}">
              Consulter le protocole de prise en charge ↗
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  out.innerHTML = `
    <div class="analysis-split-grid">
      <div class="tracks-panel">
        <div class="tracks-panel-head">
          <h2>📉 Pistes cliniques correspondantes</h2>
          <button type="button" id="copySynthesisBtn" class="btn-copy-synth">📋 Copier la synthèse</button>
        </div>
        <div class="track-cards-stack">${cardsHtml}</div>
      </div>

      <div class="right-analysis-col">
        <div class="keywords-panel">
          <h2>🖊️ Mots-clés repérés dans vos notes</h2>
          <p class="keywords-panel-sub">Les marqueurs sémiologiques identifiés sont <mark class="hl-find">surlignés</mark> ci-dessous :</p>
          <div class="scroll-notes-box">${highlighted}</div>
        </div>

        <div class="pss-reco-box">
          <h2>✅ Recommandations PSS immédiates</h2>
          <ol class="reco-steps">
            <li><span class="reco-num">1.</span> <div><strong>Posture d'accueil :</strong> Pratiquer l'écoute active, protéger le secret médical et valider la détresse exprimée sans poser de diagnostic médical.</div></li>
            <li><span class="reco-num">2.</span> <div><strong>Exploration complémentaire :</strong> Évaluer la durée d'apparition des symptômes et leur impact sur le sommeil, l'alimentation et la vie sociale.</div></li>
            <li><span class="reco-num">3.</span> <div><strong>Geste PSS ciblé (${mainTrack.disorder.title}) :</strong> Accueillir avec calme et proposer un repère d'apaisement adapté.</div></li>
            <li><span class="reco-num">4.</span> <div><strong>Orientation conseillée :</strong> Accompagnement par un <strong>Psychologue</strong> du pôle, ou relais vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) si besoin.</div></li>
          </ol>
        </div>
      </div>
    </div>
  `;

  out.classList.remove("hidden");

  out.querySelectorAll("[data-care-go]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab("prises-en-charge", btn.dataset.careGo));
  });

  document.getElementById("copySynthesisBtn").addEventListener("click", (e) => {
    const txt = `Synthèse PSS — Piste principale : ${lastAnalysis.title} (${lastAnalysis.pct}%) | Indicateurs : ${lastAnalysis.hits.join(", ")}`;
    navigator.clipboard.writeText(txt).then(() => {
      e.currentTarget.textContent = "✓ Synthèse copiée";
      setTimeout(() => {
        e.currentTarget.textContent = "📋 Copier la synthèse";
      }, 1800);
    });
  });

  out.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =========================================================
   PAGE FORMATION PSS (FILTRES SECTION 3 SPACIEUSE, RÉVÉLATIONS & QUIZ)
========================================================= */
function initFormationPage() {
  renderFormationDisorders("all");

  document.querySelectorAll("#formationDisorderFilters .f-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#formationDisorderFilters .f-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFormationDisorders(btn.dataset.fcat);
    });
  });

  document.querySelectorAll(".btn-reveal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.toggle("hidden");
    });
  });

  renderQuiz();
  document.getElementById("validateQuizBtn").addEventListener("click", validateQuiz);
  document.getElementById("resetQuizBtn").addEventListener("click", () => {
    document.getElementById("quizResultBanner").classList.add("hidden");
    renderQuiz();
  });
}

function renderFormationDisorders(filterCat) {
  const list = document.getElementById("formationDisordersList");
  const filtered = filterCat === "all" ? FORMATION_DISORDERS : FORMATION_DISORDERS.filter((x) => x.cat === filterCat);

  list.innerHTML = filtered
    .map(
      (item) => `
      <div class="f-disorder-item">
        <div class="f-disorder-header">
          <h4>${item.title}</h4>
          <span class="cat-tag-pill ${item.badge}"><span class="dot-sm"></span> ${item.badgeLabel}</span>
        </div>

        <div class="f-grille-grid">
          ${item.rubrics
            .map((r) => {
              if (r.type === "callout") {
                return `<div class="f-highlight-callout">${r.text}</div>`;
              }
              return `
                <div class="f-rubric-box ${r.full ? "full-span" : ""}">
                  <span class="f-rubric-label ${r.color || ""}">${r.label}</span>
                  <p>${r.text}</p>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderQuiz() {
  const container = document.getElementById("quizQuestionsContainer");
  container.innerHTML = QUIZ_QUESTIONS.map(
    (item, qIdx) => `
      <div class="quiz-q-card" id="quiz-card-${qIdx}">
        <div class="quiz-q-title">${item.q}</div>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, oIdx) => `
              <label class="quiz-opt-label">
                <input type="radio" name="quiz-q-${qIdx}" value="${oIdx}" />
                <span>${opt}</span>
              </label>
            `
            )
            .join("")}
        </div>
      </div>
    `
  ).join("");
}

function validateQuiz() {
  let score = 0;
  QUIZ_QUESTIONS.forEach((item, qIdx) => {
    const card = document.getElementById(`quiz-card-${qIdx}`);
    const selected = document.querySelector(`input[name="quiz-q-${qIdx}"]:checked`);
    card.classList.remove("q-correct", "q-wrong");

    if (selected && Number(selected.value) === item.answer) {
      score += 1;
      card.classList.add("q-correct");
    } else {
      card.classList.add("q-wrong");
    }
  });

  const banner = document.getElementById("quizResultBanner");
  banner.textContent = `Résultat de validation : ${score} / ${QUIZ_QUESTIONS.length} bonnes réponses.`;
  banner.classList.remove("hidden");
  banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
}