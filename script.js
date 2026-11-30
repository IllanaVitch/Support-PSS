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
   CATÉGORIES DE MÉDICAMENTS (SÉPARÉES + DÉFINITIONS + MÉTHADONE)
========================================================= */
const MEDICATION_CATEGORIES = [
  {
    id: "antidepresseurs",
    title: "1. Antidépresseurs",
    definition: "Classe thérapeutique agissant progressivement pour apaiser les épisodes dépressifs, certains troubles anxieux, le TOC ou des symptômes associés.",
    items: [
      { name: "Fluoxétine (ex. Prozac)", utility: "Épisodes dépressifs, TOC, boulimie", dosage: "20 mg", posology: "1 prise par jour, généralement le matin" },
      { name: "Sertraline (ex. Zoloft)", utility: "Dépression, TOC, anxiété sociale, stress post-traumatique", dosage: "25 mg, 50 mg", posology: "1 prise par jour (matin ou soir, souvent pendant un repas)" },
      { name: "Escitalopram (ex. Seroplex)", utility: "Épisodes dépressifs majeurs, anxiété généralisée, trouble panique", dosage: "5 mg, 10 mg, 15 mg, 20 mg", posology: "1 prise par jour, à heure fixe (matin ou soir)" },
      { name: "Paroxétine (ex. Deroxat)", utility: "Dépression, trouble panique, anxiété sociale, TOC", dosage: "20 mg", posology: "1 prise par jour, de préférence le matin au petit-déjeuner" },
      { name: "Venlafaxine (ex. Effexor)", utility: "Dépression sévère ou résistante, anxiété généralisée", dosage: "37,5 mg, 75 mg, 150 mg", posology: "1 prise par jour (formes LP) au cours d'un repas, ou répartie selon prescription" },
      { name: "Duloxétine (ex. Cymbalta)", utility: "Dépression, anxiété généralisée, douleurs neuropathiques associées", dosage: "30 mg, 60 mg", posology: "1 prise par jour (avec ou sans repas)" },
      { name: "Mirtazapine (ex. Norset)", utility: "Dépression avec insomnie ou perte d'appétit", dosage: "15 mg", posology: "1 prise par jour, le soir au coucher (effet sédatif marqué)" },
      { name: "Amitriptyline (ex. Laroxyl)", utility: "Dépression, douleurs chroniques, troubles du sommeil associés", dosage: "25 mg, 50 mg", posology: "1 à 2 prises par jour, souvent le soir en prise principale" }
    ]
  },
  {
    id: "anxiolytiques",
    title: "2. Anxiolytiques",
    definition: "Médicaments visant à calmer rapidement ou ponctuellement l'anxiété intense, l'agitation ou les crises d'angoisse, sous contrôle médical strict.",
    items: [
      { name: "Alprazolam (ex. Xanax)", utility: "Anxiété intense, crises d'angoisse / attaques de panique", dosage: "0,25 mg, 0,5 mg, 1 mg", posology: "1 à 3 prises par jour, ou ponctuellement en cas de crise selon ordonnance" },
      { name: "Bromazépam (ex. Lexomil)", utility: "Manifestations anxieuses sévères, agitation", dosage: "6 mg", posology: "1 à 3 prises par jour (souvent fractionnées matin, midi, soir)" },
      { name: "Lorazépam (ex. Temesta)", utility: "Anxiété aiguë, apaisement rapide, prémédication", dosage: "1 mg, 2,5 mg", posology: "1 à 3 prises par jour, réparties selon les symptômes" },
      { name: "Oxazépam (ex. Seresta)", utility: "Anxiété modérée à sévère, sevrage / irritabilité", dosage: "10 mg, 50 mg", posology: "2 à 3 prises par jour, à intervalles réguliers" },
      { name: "Diazépam (ex. Valium)", utility: "Anxiété, contractures musculaires, agitation, sevrage", dosage: "2 mg, 5 mg, 10 mg", posology: "1 à 3 prises par jour, selon la situation clinique" },
      { name: "Hydroxyzine (ex. Atarax)", utility: "Anxiété mineure, agitation, aide ponctuelle au sommeil", dosage: "25 mg, 100 mg", posology: "1 à 3 prises par jour (ou le soir si visée sédative)" },
      { name: "Buspirone", utility: "Anxiété généralisée (effet plus progressif, sans sédation marquée)", dosage: "5 mg, 10 mg", posology: "2 à 3 prises par jour, à heures régulières" }
    ]
  },
  {
    id: "antipsychotiques",
    title: "3. Antipsychotiques (Neuroleptiques)",
    definition: "Traitements indiqués dans les troubles psychotiques, les épisodes maniaques, l'agitation sévère ou certaines stabilisations selon l'avis psychiatrique.",
    items: [
      { name: "Rispéridone (ex. Risperdal)", utility: "Troubles psychotiques, délires, hallucinations, irritabilité sévère", dosage: "0,5 mg, 1 mg, 2 mg, 4 mg", posology: "1 à 2 prises par jour, matin et/ou soir" },
      { name: "Olanzapine (ex. Zyprexa)", utility: "Troubles psychotiques, épisodes maniaques, stabilisation de l'humeur", dosage: "5 mg, 10 mg", posology: "1 prise par jour (souvent le soir en raison de la somnolence)" },
      { name: "Quétiapine (ex. Xeroquel / Seroquel)", utility: "Troubles psychotiques, épisodes dépressifs ou maniaques bipolaires", dosage: "25 mg, 50 mg, 150 mg, 300 mg, 400 mg", posology: "1 prise le soir (forme LP) ou 2 prises par jour (forme LI)" },
      { name: "Aripiprazole (ex. Abilify)", utility: "Schizophrénie, prévention des rechutes maniaques", dosage: "5 mg, 10 mg, 15 mg", posology: "1 prise par jour, à heure fixe (matin ou soir selon tolérance)" },
      { name: "Halopéridol (ex. Haldol)", utility: "Psychoses aiguës, hallucinations, agitation sévère", dosage: "0,5 mg, 1 mg, 5 mg", posology: "1 à 3 prises par jour selon l'intensité des symptômes" },
      { name: "Cyamémazine (ex. Tercian)", utility: "Anxiété sévère, agitation, tensions psychiques importantes", dosage: "25 mg, 100 mg", posology: "1 à 3 prises par jour, souvent renforcées le soir" }
    ]
  },
  {
    id: "regulateurs-hypnotiques",
    title: "4. Régulateurs de l'Humeur & Hypnotiques",
    definition: "Régulateurs de l'humeur visant la prévention des rechutes bipolaires/maniaques ou dépressives, associés ici aux hypnotiques pour les insomnies sévères.",
    items: [
      { name: "Lithium", utility: "Prévention des rechutes bipolaires / épisodes maniaques", dosage: "250 mg, 400 mg", posology: "1 à 2 prises par jour (souvent le soir, suivi régulier)" },
      { name: "Valproate de sodium", utility: "Stabilisation de l'humeur, épisodes maniaques", dosage: "200 mg, 500 mg", posology: "1 à 2 prises par jour au cours des repas" },
      { name: "Lamotrigine", utility: "Prévention des épisodes dépressifs dans les troubles bipolaires", dosage: "25 mg, 50 mg, 100 mg, 200 mg", posology: "1 à 2 prises par jour (augmentation très progressive)" },
      { name: "Zolpidem", utility: "Insomnies sévères occasionnelles ou transitoires", dosage: "10 mg", posology: "1 comprimé le soir juste avant le coucher" },
      { name: "Zopiclone", utility: "Troubles sévères du sommeil / insomnies", dosage: "7,5 mg", posology: "1 comprimé le soir au coucher" }
    ]
  },
  {
    id: "addictologie-tso",
    title: "5. Addictologie / Traitement de Substitution (TSO)",
    definition: "Prise en charge de substitution visant à réduire le manque et accompagner la baisse progressive du compteur d'addiction.",
    hasMethadoneMechanic: true,
    items: [
      {
        name: "Méthadone (TSO à compteur progressif)",
        utility: "Accompagnement du manque / sevrage (drogues hors alcool)",
        dosage: "Seuil par défaut : 3",
        posology: "-1 max par jour sans drogue (pas de cumul plus rapide le même jour)"
      }
    ]
  }
];

function resolveMedLabel(key) {
  for (const cat of MEDICATION_CATEGORIES) {
    const match = cat.items.find((it) => it.name.toLowerCase().includes(key.toLowerCase()));
    if (match) return match.name;
  }
  return key;
}

/* =========================================================
   CATÉGORIES & BASE DE DONNÉES CLINIQUE COMPLÈTE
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
  { id: "sommeil", label: "Sommeil & Épuisement", icon: SVG_ICONS.moon, badge: "c-sommeil" },
  { id: "autres-domaines", label: "Dissociation, Somatique, Vie Affective & Prévention", icon: SVG_ICONS.layers, badge: "c-dissociatif" }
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
      "<strong>Vulnérabilité génétique et neurobiologique :</strong> Hyperactivité de l'amygdale et dérégulation des neurotransmetteurs.",
      "<strong>Facteurs psychologiques :</strong> <mark class=\"hl-find\">Intolérance à l'incertitude</mark>, perfectionnisme et tendance à surestimer les menaces.",
      "<strong>Environnement et vécu :</strong> Accumulation de facteurs de stress chroniques ou antécédents de traumatismes."
    ],
    signs: [
      "<strong>Ruminations anxieuses incessantes :</strong> Scénarios catastrophes permanents, impossibilité de lâcher prise.",
      "<strong>Tensions physiques chroniques :</strong> Contractures musculaires, agitation, sensation d'être survolté.",
      "<strong>Troubles neurovégétatifs et du sommeil :</strong> <mark class=\"hl-find\">Insomnie d'endormissement</mark>, fatigue matinale, irritabilité."
    ],
    care: {
      questions: [
        "« Depuis combien de temps ressentez-vous cette inquiétude quasi permanente ? » (Repère des 6 mois).",
        "« Quels sont les effets sur votre corps et votre sommeil en ce moment ? »"
      ],
      do: [
        "<strong>Valider la souffrance :</strong> Reconnaître que cette hypervigilance mentale est épuisante.",
        "<strong>Pratiquer la régulation physiologique :</strong> Proposer 3 minutes de cohérence cardiaque ou d'ancrage."
      ],
      dont: [
        "<strong>Entrer dans la réassurance sans fin.</strong>",
        "<strong>Minimiser les symptômes physiques.</strong>"
      ],
      relay: "Orienter vers un <strong>Psychologue</strong> du pôle formé aux <strong>TCC</strong> et vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) si besoin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["sertraline", "escitalopram", "venlafaxine", "buspirone"]
    },
    complications: [
      "<strong>Épisode dépressif secondaire.</strong>",
      "<strong>Somatisations & douleurs chroniques</strong> et insomnie persistante.",
      "<strong>Mésusage de substances</strong> pour tenter d'apaiser l'hyperéveil."
    ]
  },
  {
    id: "panique",
    category: "anxieux",
    code: "DSM-5 : 300.01",
    title: "Trouble Panique (avec ou sans Agoraphobie)",
    summary: "Survenue brutale de montées de peur intense accompagnées de symptômes physiques aigus et de la crainte de nouvelles crises.",
    tags: ["attaque de panique", "crise d'angoisse", "palpitations", "étouffement"],
    keywords: ["panique", "crise", "palpitations", "étouffement", "vertige", "peur", "angoisse"],
    definition: "Épisodes récurrents et inattendus d'attaques de panique suivis d'une inquiétude durable face à d'autres crises, avec ou sans agoraphobie associée.",
    causes: ["Sensibilité accrue aux sensations corporelles.", "Stress, manque de sommeil ou vulnérabilité anxieuse."],
    signs: ["Palpitations, souffle court, tremblements, sueurs, vertiges.", "Peur de perdre le contrôle ou de mourir."],
    care: {
      questions: ["« Quelles sensations physiques apparaissent en premier lorsque la crise démarre ? »"],
      do: ["<strong>Rassurer sur le caractère transitoire de la crise.</strong>", "<strong>Guider un ancrage sensoriel.</strong>"],
      dont: ["<strong>S'agiter autour du patient.</strong>"],
      relay: "Ancrage sensoriel immédiat, puis suivi <strong>TCC</strong> avec un <strong>Psychologue</strong> et relais <strong>Psychiatre</strong> si besoin.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel",
      meds: ["escitalopram", "paroxétine", "alprazolam", "lorazépam"]
    },
    complications: ["Agoraphobie ou évitement des déplacements.", "Isolement et anxiété anticipatoire."]
  },
  {
    id: "agoraphobie",
    category: "anxieux",
    code: "DSM-5 : 300.22",
    title: "Agoraphobie",
    summary: "Peur ou anxiété marquée dans les transports, lieux ouverts ou fermés, foule ou fait d'être seul hors de chez soi.",
    tags: ["agoraphobie", "foule", "transports", "évitement"],
    keywords: ["agoraphobie", "foule", "transports", "évitement", "sortir", "peur"],
    definition: "Anxiété intense face à au moins deux situations (transports, lieux publics, foule, être seul à l'extérieur) par crainte de difficultés à s'échapper ou à être secouru.",
    causes: ["Craintes liées à des malaises ou crises passées.", "Évitement progressif."],
    signs: ["Appréhension avant de sortir.", "Évitement de certains lieux ou besoin d'être accompagné."],
    care: {
      questions: ["« Quelles situations de sortie vous semblent les plus difficiles ? »"],
      do: ["<strong>Offrir un cadre sécurisant et avancer par petites étapes.</strong>"],
      dont: ["<strong>Imposer une sortie brusque.</strong>"],
      relay: "Travail gradué avec un <strong>Psychologue</strong> (TCC) et relais <strong>Psychiatre</strong> si besoin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["escitalopram", "paroxétine", "oxazépam"]
    },
    complications: ["Isolement social et limitation des activités."]
  },
  {
    id: "phobie-specifique",
    category: "anxieux",
    code: "DSM-5 : 300.29",
    title: "Phobie Spécifique (animaux, hauteurs, sang/piqûres, situations...)",
    summary: "Peur intense et immédiate face à un objet ou une situation précise (animaux, hauteurs, sang/piqûres, situations...).",
    tags: ["phobie", "animaux", "hauteurs", "sang / piqûres"],
    keywords: ["phobie", "animaux", "hauteurs", "sang", "piqûres", "peur"],
    definition: "Peur ou anxiété marquée face à un stimulus spécifique provoquant presque toujours une réaction de peur immédiate et un évitement.",
    causes: ["Événement marquant ou apprentissage anxieux."],
    signs: ["Peur soudaine au contact ou à l'anticipation.", "Évitement de l'élément redouté."],
    care: {
      questions: ["« Quel élément déclenche cette réaction et comment gêne-t-il votre quotidien ? »"],
      do: ["<strong>Respecter le rythme et valider la peur ressentie.</strong>"],
      dont: ["<strong>Forcer la confrontation directe.</strong>"],
      relay: "Accompagnement progressif avec un <strong>Psychologue</strong> (TCC).",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["lorazépam", "hydroxyzine"]
    },
    complications: ["Évitement de certains lieux ou soins."]
  },
  {
    id: "phobie-sociale",
    category: "anxieux",
    code: "DSM-5 : 300.23",
    title: "Anxiété Sociale (Phobie Sociale)",
    summary: "Peur intense et persistante des situations sociales ou de performance par crainte d'être jugé, humilié ou rejeté.",
    tags: ["phobie sociale", "timidité extrême", "regard des autres", "rougissement"],
    keywords: ["sociale", "jugement", "regard", "honte", "parler", "isolement", "anxiété"],
    definition: "Crainte marquée des situations où l'on est exposé à l'observation d'autrui, par peur d'agir d'une manière jugée humiliante ou rejetée.",
    causes: ["Expériences relationnelles.", "Sensibilité au jugement."],
    signs: ["Appréhension sociale.", "Évitement ou repli progressif."],
    care: {
      questions: ["« Quelles situations sociales vous demandent le plus d'effort actuellement ? »"],
      do: ["<strong>Créer un espace sans jugement sous secret médical.</strong>"],
      dont: ["<strong>Forcer une exposition brutale en groupe.</strong>"],
      relay: "Orientation vers un <strong>Psychologue</strong> du pôle en <strong>TCC</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["sertraline", "paroxétine", "escitalopram"]
    },
    complications: ["Isolement affectif et frein professionnel ou scolaire."]
  },
  {
    id: "mutisme-selectif",
    category: "anxieux",
    code: "DSM-5 : 312.23",
    title: "Mutisme Sélectif",
    summary: "Incapacité constante à parler dans certaines situations sociales alors que la parole existe dans d'autres contextes.",
    tags: ["mutisme sélectif", "silence", "parole", "anxiété"],
    keywords: ["mutisme", "silence", "parole", "anxiété", "sociale"],
    definition: "Incapacité persistante à parler dans des situations spécifiques attendues malgré une parole normale dans d'autres contextes familiers.",
    causes: ["Forte inhibition ou anxiété sociale."],
    signs: ["Silence persistant dans certains cadres."],
    care: {
      questions: ["« Souhaitez-vous écrire ou utiliser un geste si parler est difficile ? »"],
      do: ["<strong>Créer un cadre sans pression et respecter le rythme.</strong>"],
      dont: ["<strong>Forcer ou punir le silence.</strong>"],
      relay: "Accompagnement doux avec un <strong>Psychologue</strong> ou <strong>Psychiatre</strong>.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["fluoxétine", "sertraline"]
    },
    complications: ["Difficultés sociales ou relationnelles."]
  },
  {
    id: "anxiete-separation",
    category: "anxieux",
    code: "DSM-5 : 309.21",
    title: "Anxiété de Séparation",
    summary: "Peur ou anxiété excessive lors de la séparation d'avec les figures d'attachement ou les proches importants.",
    tags: ["séparation", "attachement", "abandon", "peur"],
    keywords: ["séparation", "attachement", "abandon", "peur", "angoisse"],
    definition: "Anxiété marquée et persistante à l'égard de la séparation d'avec les personnes d'attachement.",
    causes: ["Vulnérabilité liée à l'attachement ou événements de séparation/perte."],
    signs: ["Détresse lors des séparations ou crainte qu'il arrive malheur aux proches."],
    care: {
      questions: ["« Quelles pensées apparaissent lorsque vous devez vous éloigner de vos proches ? »"],
      do: ["<strong>Rassurer avec un cadre stable et accompagner l'autonomie.</strong>"],
      dont: ["<strong>Minimiser brutalement la détresse.</strong>"],
      relay: "Accompagnement psychologique avec un <strong>Psychologue</strong>.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["sertraline", "escitalopram"]
    },
    complications: ["Détresse lors des absences et isolement."]
  },

  {
    id: "depression",
    category: "humeur",
    code: "DSM-5 : 296.2x",
    title: "Trouble Dépressif Caractérisé (Dépression)",
    summary: "Tristesse profonde durable, perte d'intérêt ou de plaisir et baisse d'énergie pendant au moins 2 semaines.",
    tags: ["tristesse", "dépression", "anhédonie", "perte de plaisir"],
    keywords: ["dépression", "tristesse", "pleurs", "fatigue", "anhédonie", "culpabilité", "suicide", "sommeil"],
    definition: "Présence quasi quotidienne pendant au moins <strong>2 semaines</strong> d'une humeur dépressive et/ou d'une <mark class=\"hl-find\">perte d'intérêt ou de plaisir</mark>, avec retentissement émotionnel, physique ou cognitif.",
    causes: ["Facteurs biologiques et psychosociaux : deuils, ruptures, épuisement ou isolement."],
    signs: ["Humeur triste ou vide, anhédonie, fatigue, troubles du sommeil/appétit, idées noires."],
    care: {
      questions: ["« Qu'est-ce qui a changé dans votre quotidien depuis que vous vous sentez comme ça ? »", "« Avez-vous des idées noires ? »"],
      do: ["<strong>Protéger le secret médical et écouter avec bienveillance.</strong>", "<strong>Évaluer systématiquement le risque suicidaire.</strong>"],
      dont: ["<strong>Dire « Il suffit de se forcer » ou laisser seul en cas de crise suicidaire.</strong>"],
      relay: "Suivi par un <strong>Psychologue</strong> du pôle et orientation vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["fluoxétine", "sertraline", "escitalopram", "venlafaxine", "mirtazapine"]
    },
    complications: ["Risque suicidaire majeur.", "Désinsertion sociale et retentissement somatique."]
  },
  {
    id: "dysthymie",
    category: "humeur",
    code: "DSM-5 : 300.4",
    title: "Trouble Dépressif Persistant (Dysthymie)",
    summary: "Humeur dépressive chronique présente la plupart du temps pendant au moins 2 ans.",
    tags: ["dysthymie", "dépressif persistant", "morosité", "chronique"],
    keywords: ["dysthymie", "morosité", "tristesse", "fatigue", "chronique"],
    definition: "Humeur dépressive présente la majeure partie du temps durant au moins <strong>2 ans</strong>, avec symptômes dépressifs durables.",
    causes: ["Stress prolongé ou vulnérabilité émotionnelle."],
    signs: ["Découragement durable, baisse d'énergie et faible estime de soi sur le long terme."],
    care: {
      questions: ["« Depuis combien de temps ressentez-vous ce fond de tristesse ? »"],
      do: ["<strong>Soutenir dans la durée et reconnaître l'usure chronique.</strong>"],
      dont: ["<strong>Banaliser la durée du trouble.</strong>"],
      relay: "Suivi thérapeutique régulier avec un <strong>Psychologue</strong> et avis <strong>Psychiatre</strong> si indiqué.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["sertraline", "escitalopram", "duloxétine"]
    },
    complications: ["Épisode dépressif caractérisé surajouté."]
  },
  {
    id: "dysregulation-emotionnelle",
    category: "humeur",
    code: "DSM-5 : 296.99",
    title: "Trouble Disruptif avec Dysrégulation Émotionnelle",
    summary: "Accès de colère sévères et récurrents disproportionnés, avec irritabilité persistante entre les crises.",
    tags: ["dysrégulation émotionnelle", "colère", "irritabilité", "impulsivité"],
    keywords: ["colère", "irritabilité", "impulsivité", "dysrégulation", "crise"],
    definition: "Accès de colère sévères et récurrents nettement disproportionnés à la situation, associés à une irritabilité persistante.",
    causes: ["Difficultés de régulation émotionnelle ou stress."],
    signs: ["Explosions de colère fréquentes et irritabilité marquée."],
    care: {
      questions: ["« Qu'est-ce qui déclenche ces montées de colère ? »"],
      do: ["<strong>Garder un cadre calme et sécurisant et travailler la régulation émotionnelle.</strong>"],
      dont: ["<strong>Entrer dans l'escalade.</strong>"],
      relay: "Suivi <strong>TCD</strong> avec un <strong>Psychologue</strong> et évaluation <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-tcd",
      careLabel: "Aller vers la prise en charge conseillée : TCD",
      meds: ["rispéridone", "aripiprazole"]
    },
    complications: ["Tensions relationnelles et difficultés quotidiennes."]
  },
  {
    id: "bipolaire-1",
    category: "humeur",
    code: "DSM-5 : 296.4x",
    title: "Trouble Bipolaire de Type I",
    summary: "Présence d'au moins un épisode maniaque (énergie élevée, baisse du besoin de sommeil), souvent alterné avec des épisodes dépressifs.",
    tags: ["bipolaire i", "manie", "insomnie", "impulsivité"],
    keywords: ["bipolaire", "manie", "euphorie", "impulsivité", "insomnie", "irritabilité"],
    definition: "Présence d'épisodes maniaques (humeur élevée ou irritable et augmentation nette de l'énergie/activité durant au moins une semaine), fréquemment associés à des épisodes dépressifs.",
    causes: ["Vulnérabilité génétique/neurobiologique, perturbation du sommeil ou stress."],
    signs: ["Besoin de sommeil fortement réduit sans fatigue, parole rapide, impulsivité, exaltation."],
    care: {
      questions: ["« Dormez-vous beaucoup moins tout en ayant beaucoup d'énergie ? »"],
      do: ["<strong>Maintenir un cadre calme et sécurisant.</strong>"],
      dont: ["<strong>Alimenter l'excitation ou les projets risqués.</strong>"],
      relay: "Relais obligatoire vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) pour prescription ou internement si nécessaire.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Accueil & Cadre",
      meds: ["lithium", "valproate de sodium", "olanzapine", "quétiapine"]
    },
    complications: ["Conduites à risque et épisodes dépressifs ultérieurs."]
  },
  {
    id: "bipolaire-2",
    category: "humeur",
    code: "DSM-5 : 296.89",
    title: "Trouble Bipolaire de Type II",
    summary: "Alternance d'épisodes dépressifs caractérisés et d'épisodes hypomaniaques.",
    tags: ["bipolaire ii", "hypomanie", "dépression", "humeur"],
    keywords: ["bipolaire", "hypomanie", "dépression", "humeur"],
    definition: "Alternance d'épisodes dépressifs majeurs et d'au moins un épisode hypomaniaque d'au moins 4 jours.",
    causes: ["Vulnérabilité génétique et variations de rythme."],
    signs: ["Phases de baisse morale alternant avec des phases d'entrain ou d'irritabilité."],
    care: {
      questions: ["« Observez-vous des phases où votre énergie remonte nettement après des baisses de moral ? »"],
      do: ["<strong>Favoriser la régularité du sommeil et du suivi.</strong>"],
      dont: ["<strong>Ignorer le risque dépressif après une phase haute.</strong>"],
      relay: "Évaluation <strong>Psychiatre</strong> (Illana, Lexie, Rallen) et suivi <strong>Psychologue</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["lamotrigine", "quétiapine", "lithium"]
    },
    complications: ["Épisodes dépressifs répétés et risque suicidaire."]
  },
  {
    id: "cyclothymie",
    category: "humeur",
    code: "DSM-5 : 301.13",
    title: "Trouble Cyclothymique",
    summary: "Fluctuations chroniques de l'humeur (au moins 2 ans) avec épisodes hypomaniaques et dépressifs légers.",
    tags: ["cyclothymie", "fluctuations", "humeur", "hypomanie"],
    keywords: ["cyclothymie", "fluctuations", "humeur", "hypomanie"],
    definition: "Présence durant au moins <strong>2 ans</strong> de nombreuses périodes hypomaniaques et dépressives légères.",
    causes: ["Sensibilité des variations de l'humeur et du rythme."],
    signs: ["Oscillations fréquentes de l'humeur et de l'énergie."],
    care: {
      questions: ["« Comment évolue votre humeur sur plusieurs semaines ? »"],
      do: ["<strong>Soutenir la régularité du rythme et du suivi.</strong>"],
      dont: ["<strong>Minimiser l'usure des variations répétées.</strong>"],
      relay: "Évaluation <strong>Psychiatre</strong> (Illana, Lexie, Rallen) et accompagnement <strong>Psychologue</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["lamotrigine", "lithium"]
    },
    complications: ["Instabilité relationnelle ou évolution vers un trouble bipolaire."]
  },

  {
    id: "tspt",
    category: "trauma",
    code: "DSM-5 : 309.81",
    title: "Trouble de Stress Post-Traumatique (TSPT)",
    summary: "Reviviscences, évitement, altérations de l'humeur et hypervigilance après un événement traumatique.",
    tags: ["traumatisme", "trauma", "flashback", "cauchemars"],
    keywords: ["trauma", "traumatisme", "flashback", "cauchemar", "agression", "hypervigilance", "insomnie"],
    definition: "Trouble survenant après un événement traumatique (durée supérieure à 1 mois), marqué par des reviviscences, l'évitement, des modifications de l'humeur/pensées et l'hyperactivation.",
    causes: ["Exposition à un événement traumatisant ou menaçant."],
    signs: ["Flashbacks, cauchemars, évitement, sursauts, hypervigilance."],
    care: {
      questions: ["« Avez-vous des images ou cauchemars qui surgissent malgré vous ? »"],
      do: ["<strong>Stabiliser, ancrer et respecter le rythme du récit sans forcer.</strong>"],
      dont: ["<strong>Forcer le récit détaillé du trauma à chaud.</strong>"],
      relay: "Stabilisation au PSS puis orientation vers un <strong>Psychologue</strong> formé au trauma (<strong>EMDR</strong>) et <strong>Psychiatre</strong> si besoin.",
      careId: "care-emdr",
      careLabel: "Aller vers la prise en charge conseillée : Stabilisation Trauma & EMDR",
      meds: ["sertraline", "paroxétine"]
    },
    complications: ["Dépression sévère, addictions de soulagement, épuisement et dissociation."]
  },
  {
    id: "stress-aigu",
    category: "trauma",
    code: "DSM-5 : 308.3",
    title: "Trouble Stress Aigu",
    summary: "Réaction intense de stress (de 3 jours à 1 mois) après un événement traumatique.",
    tags: ["stress aigu", "choc", "dissociation", "cauchemars"],
    keywords: ["stress aigu", "choc", "dissociation", "cauchemars", "trauma"],
    definition: "Symptômes d'intrusion, dissociation, humeur négative, évitement ou hyperéveil durant entre <strong>3 jours et 1 mois</strong> après un traumatisme.",
    causes: ["Choc émotionnel ou événement menaçant récent."],
    signs: ["Sensation de détachement, souvenirs envahissants, anxiété, insomnie."],
    care: {
      questions: ["« Comment vous sentez-vous depuis cet événement ? »"],
      do: ["<strong>Assurer un accueil rassurant et utiliser l'ancrage.</strong>"],
      dont: ["<strong>Banaliser le choc récent.</strong>"],
      relay: "Accueil <strong>Psychologue</strong> et relais <strong>Psychiatre</strong> si besoin.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel",
      meds: ["lorazépam", "hydroxyzine"]
    },
    complications: ["Évolution possible vers un TSPT."]
  },
  {
    id: "adaptation",
    category: "trauma",
    code: "DSM-5 : 309.xx",
    title: "Troubles de l'Adaptation",
    summary: "Réaction émotionnelle ou comportementale marquée dans les 3 mois suivant un facteur de stress identifiable.",
    tags: ["rupture", "licenciement", "deuil", "adaptation"],
    keywords: ["rupture", "changement", "deuil", "stress", "adaptation", "tristesse"],
    definition: "Symptômes émotionnels ou comportementaux en réponse à un facteur de stress identifiable dans les <strong>3 mois</strong> suivant son apparition.",
    causes: ["Rupture, changement de vie, conflit ou difficulté professionnelle/personnelle."],
    signs: ["Souffrance marquée ou gêne dans le quotidien liée à l'événement."],
    care: {
      questions: ["« Quel changement récent pèse le plus sur votre équilibre ? »"],
      do: ["<strong>Écoute active et validation de la douleur face au changement.</strong>"],
      dont: ["<strong>Minimiser l'impact de l'événement.</strong>"],
      relay: "Accompagnement de soutien avec un <strong>Psychologue</strong> du pôle.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["escitalopram", "sertraline", "oxazépam"]
    },
    complications: ["Évolution vers un épisode dépressif caractérisé."]
  },
  {
    id: "attachement-desinhibition",
    category: "trauma",
    code: "DSM-5 : 313.89",
    title: "Trouble Réactionnel avec Désinhibition / Trouble Réactionnel de l'Attachement",
    summary: "Perturbations du lien d'attachement ou familiarité indiscriminée avec des inconnus liées à des carences graves.",
    tags: ["attachement", "désinhibition", "carence", "lien"],
    keywords: ["attachement", "désinhibition", "carence", "lien"],
    definition: "Troubles liés à des carences ou ruptures graves de soins : retrait/absence de réconfort (attachement) ou familiarité excessive avec des inconnus (désinhibition).",
    causes: ["Carences affectives ou négligence grave."],
    signs: ["Difficulté à établir un lien sécurisant ou familiarité sans filtre."],
    care: {
      questions: ["« Quels repères aident à maintenir un cadre sécurisant ? »"],
      do: ["<strong>Privilégier la stabilité, la clarté et un cadre protecteur.</strong>"],
      dont: ["<strong>Multiplier les ruptures de repères.</strong>"],
      relay: "Accompagnement <strong>Psychologue</strong> et <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Difficultés relationnelles et émotionnelles durables."]
  },

  {
    id: "personnalite-groupe-a",
    category: "personnalite",
    code: "DSM-5 : Groupe A",
    title: "Groupe A : Paranoïaque, Schizoïde, Schizotypique",
    summary: "Modes durables marqués par la méfiance (paranoïaque), le retrait affectif (schizoïde) ou les singularités cognitives/relationnelles (schizotypique).",
    tags: ["paranoïaque", "schizoïde", "schizotypique", "méfiance"],
    keywords: ["paranoïaque", "schizoïde", "schizotypique", "méfiance", "isolement"],
    definition: "Troubles de la personnalité du Groupe A : paranoïaque (méfiance persistante), schizoïde (détachement social et émotionnel) et schizotypique (inconfort relationnel, croyances ou perceptions atypiques).",
    causes: ["Vulnérabilité psychologique, facteurs génétiques et vécu relationnel."],
    signs: ["Méfiance, retrait ou singularités relationnelles durables."],
    care: {
      questions: ["« Quelle distance relationnelle vous permet de vous sentir en sécurité ? »"],
      do: ["<strong>Être clair, honnête et non intrusif sous secret médical.</strong>"],
      dont: ["<strong>Forcer la proximité émotionnelle.</strong>"],
      relay: "Suivi <strong>Psychologue</strong> et relais <strong>Psychiatre</strong> (Illana, Lexie, Rallen) si besoin.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["rispéridone", "aripiprazole", "sertraline"]
    },
    complications: ["Isolement social et tensions relationnelles."]
  },
  {
    id: "personnalite-groupe-b",
    category: "personnalite",
    code: "DSM-5 : Groupe B",
    title: "Groupe B : Antisociale, Borderline, Histrionique, Narcissique",
    summary: "Modes durables marqués par l'impulsivité, l'instabilité émotionnelle/relationnelle, la recherche d'attention ou le besoin de grandeur.",
    tags: ["borderline", "impulsivité", "narcissique", "antisociale"],
    keywords: ["borderline", "impulsivité", "abandon", "émotion", "colère", "narcissique", "antisociale", "histrionique"],
    definition: "Troubles de la personnalité du Groupe B : antisociale, borderline (état limite), histrionique et narcissique.",
    causes: ["Sensibilité émotionnelle et facteurs tempéramentaux/relationnels."],
    signs: ["Fluctuations émotionnelles, impulsivité, instabilité relationnelle ou besoin de reconnaissance."],
    care: {
      questions: ["« Qu'est-ce qui déclenche le plus souvent ces montées d'émotion ou réactions vives ? »"],
      do: ["<strong>Cadre stable, prévisible, empathique et régulation émotionnelle (TCD).</strong>"],
      dont: ["<strong>Juger ou entrer dans la confrontation.</strong>"],
      relay: "Suivi structuré avec un <strong>Psychologue</strong> (<strong>TCD</strong>) et relais <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-tcd",
      careLabel: "Aller vers la prise en charge conseillée : TCD",
      meds: ["quétiapine", "lamotrigine", "aripiprazole"]
    },
    complications: ["Automutilations, crises émotionnelles intenses et instabilité relationnelle."]
  },
  {
    id: "personnalite-groupe-c",
    category: "personnalite",
    code: "DSM-5 : Groupe C",
    title: "Groupe C : Évitante, Dépendante, Obsessionnelle-Compulsive (Anankastique)",
    summary: "Modes durables marqués par l'évitement/peur du rejet (évitante), le besoin d'être pris en charge (dépendante) ou le perfectionnisme/contrôle (anankastique).",
    tags: ["évitante", "dépendante", "anankastique", "perfectionnisme"],
    keywords: ["évitante", "dépendante", "anankastique", "perfectionnisme", "contrôle"],
    definition: "Troubles de la personnalité du Groupe C : évitante, dépendante et obsessionnelle-compulsive (anankastique).",
    causes: ["Vulnérabilité anxieuse et schémas relationnels."],
    signs: ["Évitement social, difficulté à décider seul ou rigidité/perfectionnisme."],
    care: {
      questions: ["« Qu'est-ce qui vous pèse le plus entre la peur du rejet, la dépendance ou le besoin de contrôle ? »"],
      do: ["<strong>Soutenir l'estime de soi, l'autonomie progressive ou l'assouplissement.</strong>"],
      dont: ["<strong>Décider de manière rigide à la place de la personne.</strong>"],
      relay: "Accompagnement <strong>Psychologue</strong> (TCC) et relais <strong>Psychiatre</strong> si besoin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["sertraline", "escitalopram"]
    },
    complications: ["Épuisement lié au perfectionnisme ou isolement."]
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
    causes: ["Hyperactivité des circuits d'alerte et besoin de contrôle face au doute."],
    signs: ["Rituels de lavage, vérification ou comptage chronophages."],
    care: {
      questions: ["« Combien de temps ces rituels occupent-ils dans votre journée ? »"],
      do: ["<strong>Accueillir l'angoisse derrière le rituel sans y participer.</strong>"],
      dont: ["<strong>Entrer dans les vérifications répétitives du patient.</strong>"],
      relay: "Orientation vers un <strong>Psychologue</strong> en <strong>TCC</strong> et avis <strong>Psychiatre</strong> si besoin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["fluoxétine", "sertraline", "paroxétine"]
    },
    complications: ["Envahissement temporel, fatigue et gêne sociale."]
  },
  {
    id: "dysmorphophobie",
    category: "toc",
    code: "DSM-5 : 300.7",
    title: "Obsession d'Impulsion Dysmorphique Corporelle (Dysmorphophobie)",
    summary: "Préoccupation envahissante liée à un défaut perçu de l'apparence physique, peu visible ou invisible pour autrui.",
    tags: ["dysmorphophobie", "apparence", "corps", "miroir"],
    keywords: ["dysmorphophobie", "apparence", "corps", "miroir"],
    definition: "Préoccupation persistante concernant un défaut perçu de l'apparence physique avec vérifications ou évitements répétitifs.",
    causes: ["Sensibilité à l'image de soi et facteurs psychologiques."],
    signs: ["Vérifications ou évitements fréquents liés à l'apparence, détresse marquée."],
    care: {
      questions: ["« Combien de temps ces pensées sur l'apparence occupent-elles dans votre journée ? »"],
      do: ["<strong>Écouter la détresse sans jugement et orienter vers un Psychologue (TCC).</strong>"],
      dont: ["<strong>Minimiser ou multiplier les jugements physiques.</strong>"],
      relay: "Suivi <strong>Psychologue</strong> (TCC) et relais <strong>Psychiatre</strong> si besoin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["fluoxétine", "escitalopram"]
    },
    complications: ["Isolement et anxiété."]
  },
  {
    id: "syllogomanie",
    category: "toc",
    code: "DSM-5 : 300.3",
    title: "Thésaurisation Pathologique (Syllogomanie)",
    summary: "Difficulté persistante à jeter ou se séparer d'objets entraînant l'encombrement des espaces de vie.",
    tags: ["thésaurisation", "syllogomanie", "objets", "encombrement"],
    keywords: ["thésaurisation", "syllogomanie", "objets", "encombrement"],
    definition: "Difficulté durable à se séparer d'objets quelle que soit leur valeur, provoquant l'encombrement et une détresse à l'idée de jeter.",
    causes: ["Attachement aux objets et difficultés de décision."],
    signs: ["Accumulation d'objets et gêne dans le logement."],
    care: {
      questions: ["« Qu'est-ce qui rend le tri ou le fait de se séparer d'un objet difficile ? »"],
      do: ["<strong>Adopter une approche bienveillante et progressive avec un Psychologue.</strong>"],
      dont: ["<strong>Vider les lieux de force sans accord.</strong>"],
      relay: "Accompagnement progressif avec un <strong>Psychologue</strong> (TCC).",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Insalubrité ou tensions familiales."]
  },
  {
    id: "trichotillomanie",
    category: "toc",
    code: "DSM-5 : 312.39",
    title: "Trichotillomanie (Arrachage Compulsif des Poils/Cheveux)",
    summary: "Arrachage répété de ses propres cheveux ou poils entraînant une perte visible.",
    tags: ["trichotillomanie", "cheveux", "poils", "arrachage"],
    keywords: ["trichotillomanie", "cheveux", "poils", "arrachage"],
    definition: "Arrachage récurrent de cheveux ou poils avec tentatives d'arrêt et gêne notable.",
    causes: ["Régulation de tension, stress ou habitudes."],
    signs: ["Épisodes d'arrachage et perte pileuse."],
    care: {
      questions: ["« Dans quels moments l'arrachage survient-il le plus ? »"],
      do: ["<strong>Repérer les déclencheurs et proposer des alternatives d'ancrage tactile.</strong>"],
      dont: ["<strong>Gronder ou culpabiliser.</strong>"],
      relay: "Accompagnement comportemental avec un <strong>Psychologue</strong>.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Irritation ou perte visible des cheveux/poils."]
  },
  {
    id: "dermatillomanie",
    category: "toc",
    code: "DSM-5 : 698.4",
    title: "Dermatillomanie (Grattage Compulsif de la Peau)",
    summary: "Grattage ou triturage répété de la peau entraînant des lésions cutanées.",
    tags: ["dermatillomanie", "peau", "grattage", "lésions"],
    keywords: ["dermatillomanie", "peau", "grattage", "lésions"],
    definition: "Grattage ou triturage répété de la peau provoquant des lésions, avec tentatives d'arrêt et gêne.",
    causes: ["Gestion du stress ou tensions."],
    signs: ["Lésions cutanées répétées."],
    care: {
      questions: ["« Quelles émotions précèdent le grattage ? »"],
      do: ["<strong>Identifier les déclencheurs et travailler les alternatives avec un Psychologue.</strong>"],
      dont: ["<strong>Culpabiliser.</strong>"],
      relay: "Accompagnement comportemental avec un <strong>Psychologue</strong> et soins si besoin.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Lésions cutanées ou gêne."]
  },

  {
    id: "psychose",
    category: "psychotique",
    code: "DSM-5 : 295.90",
    title: "Schizophrénie & Troubles Psychotiques",
    summary: "Altération du contact avec la réalité associant idées délirantes, hallucinations, désorganisation ou retrait.",
    tags: ["hallucinations", "délire", "psychose", "schizophrénie"],
    keywords: ["hallucinations", "délire", "psychose", "voix", "paranoïa", "schizophrénie"],
    definition: "Altération du contact avec la réalité caractérisée par des hallucinations, idées délirantes, désorganisation du discours/comportement ou symptômes négatifs.",
    causes: ["Vulnérabilité neurobiologique, stress intense ou consommation de toxiques."],
    signs: ["Hallucinations auditives/visuelles, idées délirantes, désorganisation ou retrait."],
    care: {
      questions: ["« Avez-vous l'impression d'entendre ou de percevoir des choses qui vous inquiètent ? »"],
      do: ["<strong>Rester calme, valider l'émotion vécue sans valider le contenu du délire.</strong>"],
      dont: ["<strong>Ridiculiser ou chercher à gagner un débat frontal.</strong>"],
      relay: "Relais prioritaire vers un <strong>Psychiatre</strong> (Illana, Lexie ou Rallen) pour traitement ou hospitalisation HP.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["rispéridone", "olanzapine", "quétiapine", "aripiprazole", "halopéridol"]
    },
    complications: ["Risque suicidaire élevé, mise en danger et isolement."]
  },
  {
    id: "delirant",
    category: "psychotique",
    code: "DSM-5 : 297.1",
    title: "Trouble Délirant",
    summary: "Présence d'idées délirantes persistantes (au moins 1 mois) sans désorganisation majeure.",
    tags: ["trouble délirant", "délire", "méfiance", "persécution"],
    keywords: ["délire", "méfiance", "persécution", "trouble délirant"],
    definition: "Idées délirantes persistantes durant au moins <strong>1 mois</strong> avec fonctionnement préservé en dehors du thème délirant.",
    causes: ["Vulnérabilité psychologique et stress."],
    signs: ["Convictions fermes non partagées par l'entourage."],
    care: {
      questions: ["« Qu'est-ce qui vous pèse le plus actuellement ? »"],
      do: ["<strong>Écouter avec calme et orienter vers un Psychiatre (Illana, Lexie, Rallen).</strong>"],
      dont: ["<strong>Argumenter longuement pour contredire.</strong>"],
      relay: "Évaluation et suivi <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["rispéridone", "olanzapine", "aripiprazole"]
    },
    complications: ["Tensions relationnelles ou isolement."]
  },
  {
    id: "psychotique-bref",
    category: "psychotique",
    code: "DSM-5 : 298.8",
    title: "Trouble Psychotique Bref",
    summary: "Apparition soudaine de symptômes psychotiques durant de 1 jour à moins d'1 mois.",
    tags: ["psychotique bref", "délire", "hallucinations", "soudain"],
    keywords: ["psychotique bref", "délire", "hallucinations", "soudain"],
    definition: "Symptômes psychotiques soudains durant entre <strong>1 jour et moins d'1 mois</strong>.",
    causes: ["Stress aigu majeur ou choc émotionnel."],
    signs: ["Propos ou comportements inhabituels soudains, anxiété intense."],
    care: {
      questions: ["« Quand ces manifestations ont-elles débuté ? »"],
      do: ["<strong>Sécuriser l'environnement et faire appel à un Psychiatre (Illana, Lexie, Rallen).</strong>"],
      dont: ["<strong>Laisser la personne sans encadrement médical.</strong>"],
      relay: "Évaluation <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["olanzapine", "rispéridone", "cyamémazine", "halopéridol"]
    },
    complications: ["Mise en danger pendant l'épisode aigu."]
  },
  {
    id: "schizophreniforme",
    category: "psychotique",
    code: "DSM-5 : 295.40",
    title: "Trouble Schizophréniforme",
    summary: "Symptômes proches de la schizophrénie durant entre 1 mois et 6 mois.",
    tags: ["schizophréniforme", "psychose", "délire", "hallucinations"],
    keywords: ["schizophréniforme", "psychose", "délire", "hallucinations"],
    definition: "Tableau proche de la schizophrénie d'une durée comprise entre <strong>1 mois et 6 mois</strong>.",
    causes: ["Facteurs neurobiologiques et stress."],
    signs: ["Idées délirantes, hallucinations, désorganisation ou retrait."],
    care: {
      questions: ["« Depuis combien de temps ces changements sont-ils présents ? »"],
      do: ["<strong>Maintenir un cadre sécurisant et orienter vers un Psychiatre.</strong>"],
      dont: ["<strong>Confronter directement les perceptions.</strong>"],
      relay: "Suivi et évaluation <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["rispéridone", "olanzapine", "quétiapine", "aripiprazole"]
    },
    complications: ["Retentissement fonctionnel."]
  },
  {
    id: "schizo-affectif",
    category: "psychotique",
    code: "DSM-5 : 295.70",
    title: "Trouble Schizo-Affectif",
    summary: "Association de symptômes psychotiques et d'un épisode thymique majeur (dépressif ou maniaque).",
    tags: ["schizo-affectif", "psychose", "humeur", "manie"],
    keywords: ["schizo-affectif", "psychose", "humeur", "manie", "dépression"],
    definition: "Symptômes psychotiques associés à un épisode thymique majeur (maniaque ou dépressif).",
    causes: ["Facteurs génétiques, neurobiologiques et stress."],
    signs: ["Symptômes thymiques et psychotiques associés."],
    care: {
      questions: ["« Comment évoluent votre moral/énergie et les pensées ou perceptions qui vous préoccupent ? »"],
      do: ["<strong>Assurer un cadre calme et orienter vers un Psychiatre (Illana, Lexie, Rallen).</strong>"],
      dont: ["<strong>Ignorer les signes de crise.</strong>"],
      relay: "Suivi <strong>Psychiatre</strong> (Illana, Lexie, Rallen) et <strong>Psychologue</strong>.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["olanzapine", "quétiapine", "rispéridone", "lithium"]
    },
    complications: ["Crises thymiques et psychotiques récurrentes."]
  },

  {
    id: "usage-substances",
    category: "addiction",
    code: "DSM-5 : Substances",
    title: "Troubles liés à l'Usage de Substances (alcool, tabac, cannabis, stimulants, opioïdes, sédatifs, hallucinogènes...)",
    summary: "Usage répété d'alcool, tabac/nicotine, cannabis, stimulants, opioïdes, sédatifs, hallucinogènes, etc., malgré des conséquences négatives.",
    tags: ["dépendance", "alcool", "cannabis", "opioïdes"],
    keywords: ["dépendance", "addiction", "alcool", "drogue", "cannabis", "opioïdes", "consommation", "sevrage", "méthadone"],
    definition: "Usage problématique d'une substance (alcool, tabac/nicotine, cannabis, stimulants, opioïdes, sédatifs, hallucinogènes...) avec difficulté de contrôle, envie pressante ou sevrage.",
    causes: ["Dérégulation du circuit de la récompense et automédication d'une souffrance psychique."],
    signs: ["Craving, difficulté à réduire ou arrêter, tolérance, signes de manque/sevrage."],
    care: {
      questions: ["« Quelles substances sont concernées et qu'est-ce qui déclenche l'envie ? »"],
      do: ["<strong>Entretien motivationnel sans jugement et secret médical protecteur.</strong>"],
      dont: ["<strong>Faire la morale ou imposer un sevrage brutal sans supervision médicale.</strong>"],
      relay: "Suivi <strong>Psychologue</strong> (<strong>Entretien Motivationnel</strong>) et relais <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-em",
      careLabel: "Aller vers la prise en charge conseillée : Entretien Motivationnel",
      meds: ["méthadone", "oxazépam", "diazépam"]
    },
    complications: ["Overdoses/intoxications, sevrages compliqués et précarité."]
  },
  {
    id: "jeu-argent",
    category: "addiction",
    code: "DSM-5 : 312.31",
    title: "Trouble du Jeu d'Argent (Jeu Pathologique)",
    summary: "Pratique répétée et problématique des jeux d'argent malgré des pertes et des conséquences négatives.",
    tags: ["jeu d'argent", "jeu pathologique", "paris", "dépendance"],
    keywords: ["jeu", "paris", "dépendance", "addiction"],
    definition: "Comportement de jeu d'argent persistant entraînant une gêne ou souffrance notable.",
    causes: ["Recherche de sensations/évasion ou impulsivité."],
    signs: ["Préoccupation constante pour le jeu, poursuite des pertes, tentatives d'arrêt difficiles."],
    care: {
      questions: ["« Qu'est-ce que le jeu apaise ou procure dans ces moments ? »"],
      do: ["<strong>Utiliser l'entretien motivationnel sans jugement.</strong>"],
      dont: ["<strong>Culpabiliser.</strong>"],
      relay: "Suivi <strong>Psychologue</strong> (Entretien Motivationnel / TCC).",
      careId: "care-em",
      careLabel: "Aller vers la prise en charge conseillée : Entretien Motivationnel",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Difficultés financières et tensions."]
  },
  {
    id: "usages-problematiques",
    category: "addiction",
    code: "Thème Quotidien",
    title: "Usages Problématiques Associés (Cyberdépendance / Jeux Vidéo Excessifs, Achats Compulsifs)",
    summary: "Usages excessifs au quotidien (cyberdépendance, jeux vidéo excessifs, achats compulsifs) perturbant le rythme, les liens ou le budget.",
    tags: ["cyberdépendance", "jeux vidéo", "achats compulsifs", "dépendance"],
    keywords: ["cyberdépendance", "jeux vidéo", "achats compulsifs", "dépendance"],
    definition: "Usages répétés et difficiles à réguler (jeux vidéo excessifs, usages numériques, achats compulsifs) empiétant sur le quotidien.",
    causes: ["Évasion, ennui, stress ou recherche de gratification."],
    signs: ["Manque de sommeil, baisse des activités ou dépenses excessives."],
    care: {
      questions: ["« À quels moments ces usages deviennent-ils difficiles à contrôler ? »"],
      do: ["<strong>Explorer la fonction de l'usage et poser des repères progressifs.</strong>"],
      dont: ["<strong>Juger sans comprendre.</strong>"],
      relay: "Accompagnement progressif avec un <strong>Psychologue</strong>.",
      careId: "care-em",
      careLabel: "Aller vers la prise en charge conseillée : Entretien Motivationnel",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Fatigue, décalage du sommeil ou difficultés financières."]
  },

  {
    id: "tdah",
    category: "neurodev",
    code: "DSM-5 : 314.0x",
    title: "Trouble du Déficit de l'Attention avec ou sans Hyperactivité (TDAH)",
    summary: "Difficultés persistantes d'attention et/ou d'hyperactivité-impulsivité retentissant sur le quotidien.",
    tags: ["tdah", "impulsivité", "attention", "concentration"],
    keywords: ["tdah", "attention", "concentration", "impulsivité", "hyperactivité"],
    definition: "Mode persistant d'inattention et/ou d'hyperactivité-impulsivité gênant le fonctionnement.",
    causes: ["Facteurs neurodéveloppementaux et génétiques."],
    signs: ["Distraction, oublis, difficulté d'organisation, agitation ou impulsivité."],
    care: {
      questions: ["« Qu'est-ce qui demande le plus d'effort : se concentrer, s'organiser ou canaliser l'énergie ? »"],
      do: ["<strong>Structurer étape par étape et utiliser un langage clair.</strong>"],
      dont: ["<strong>Surcharger d'informations simultanées.</strong>"],
      relay: "Bilan avec un <strong>Psychiatre</strong> du pôle et accompagnement <strong>Psychologue</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Découragement, fatigue d'organisation ou conduites impulsives."]
  },
  {
    id: "tsa",
    category: "neurodev",
    code: "DSM-5 : 299.00",
    title: "Trouble du Spectre de l'Autisme (TSA)",
    summary: "Particularités de communication/interaction sociale, intérêts soutenus et sensibilités sensorielles.",
    tags: ["autisme", "tsa", "sensoriel", "routine"],
    keywords: ["autisme", "tsa", "sensoriel", "routine"],
    definition: "Trouble neurodéveloppemental marqué par des particularités d'interaction sociale et des intérêts ou comportements restreints/répétitifs.",
    causes: ["Facteurs neurodéveloppementaux et génétiques."],
    signs: ["Sensibilité sensorielle, besoin de prévisibilité, intérêts approfondis."],
    care: {
      questions: ["« Y a-t-il des stimulations (bruit, lumière) qui vous gênent ici ? »"],
      do: ["<strong>Adapter l'environnement, rester clair et respecter le rythme.</strong>"],
      dont: ["<strong>Imposer des codes sociaux brusques.</strong>"],
      relay: "Accompagnement <strong>Psychologue</strong> et <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["rispéridone", "aripiprazole"]
    },
    complications: ["Surcharge sensorielle ou épuisement par compensation."]
  },
  {
    id: "apprentissages",
    category: "neurodev",
    code: "DSM-5 : 315.xx",
    title: "Troubles Spécifiques des Apprentissages (dyslexie, dyscalculie, dysorthographie)",
    summary: "Difficultés durables touchant la lecture, le calcul ou l'orthographe/expression écrite.",
    tags: ["dyslexie", "dyscalculie", "dysorthographie", "apprentissages"],
    keywords: ["dyslexie", "dyscalculie", "dysorthographie", "apprentissages"],
    definition: "Difficultés persistantes dans la lecture, l'expression écrite ou le calcul.",
    causes: ["Facteurs neurodéveloppementaux."],
    signs: ["Fatigue ou appréhension face à la lecture, l'écriture ou le calcul."],
    care: {
      questions: ["« Quelles tâches vous demandent le plus d'effort ? »"],
      do: ["<strong>Privilégier l'échange oral et valoriser les points forts.</strong>"],
      dont: ["<strong>Juger sur l'écrit.</strong>"],
      relay: "Soutien <strong>Psychologue</strong> et orientation adaptée.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["non médicamenteux en première intention"]
    },
    complications: ["Baisse de confiance en soi."]
  },
  {
    id: "moteurs-developpement",
    category: "neurodev",
    code: "DSM-5 : 315.4",
    title: "Troubles Moteurs du Développement (dont la Dyspraxie / TDC)",
    summary: "Difficultés durables d'acquisition et de coordination des gestes moteurs.",
    tags: ["dyspraxie", "moteurs", "coordination"],
    keywords: ["dyspraxie", "moteurs", "coordination"],
    definition: "Habiletés motrices coordonnées inférieures au niveau attendu gênant le quotidien.",
    causes: ["Facteurs neurodéveloppementaux."],
    signs: ["Maladresse, lenteur gestuelle ou fatigue motrice."],
    care: {
      questions: ["« Quels gestes du quotidien demandent le plus d'anticipation ? »"],
      do: ["<strong>Respecter le rythme et soutenir sans presser.</strong>"],
      dont: ["<strong>Moquer la maladresse.</strong>"],
      relay: "Soutien <strong>Psychologue</strong> et rééducation adaptée.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["non médicamenteux en première intention"]
    },
    complications: ["Fatigue physique ou évitement de certaines activités."]
  },
  {
    id: "communication-dev",
    category: "neurodev",
    code: "DSM-5 : 315.39",
    title: "Troubles de la Communication (langage, parole, communication sociale)",
    summary: "Difficultés persistantes touchant le langage, la parole ou la communication sociale.",
    tags: ["communication", "langage", "parole"],
    keywords: ["communication", "langage", "parole"],
    definition: "Difficultés durables d'usage du langage, de la parole ou de la communication sociale.",
    causes: ["Facteurs neurodéveloppementaux ou auditifs/relationnels."],
    signs: ["Difficultés d'expression ou malentendus sociaux."],
    care: {
      questions: ["« Comment souhaitez-vous qu'on échange pour que ce soit confortable ? »"],
      do: ["<strong>Laisser du temps et éviter d'interrompre.</strong>"],
      dont: ["<strong>Presser la parole.</strong>"],
      relay: "Adaptation de l'échange et orientation adaptée.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["non médicamenteux en première intention"]
    },
    complications: ["Frustration ou retrait."]
  },
  {
    id: "handicap-intellectuel",
    category: "neurodev",
    code: "DSM-5 : 319",
    title: "Handicap Intellectuel (Trouble du Développement Intellectuel)",
    summary: "Limitations significatives du fonctionnement intellectuel et du comportement adaptatif apparues durant le développement.",
    tags: ["handicap intellectuel", "développement intellectuel", "adaptatif"],
    keywords: ["handicap intellectuel", "développement intellectuel", "adaptatif"],
    definition: "Limitations du fonctionnement intellectuel et adaptatif débutant pendant la période du développement.",
    causes: ["Causes génétiques, prénatales, périnatales ou acquises précocement."],
    signs: ["Besoin d'explications simples, concrètes et d'un soutien adapté."],
    care: {
      questions: ["« Souhaitez-vous qu'on reprenne cela calmement étape par étape ? »"],
      do: ["<strong>Utiliser un langage clair, simple et respectueux.</strong>"],
      dont: ["<strong>Utiliser un jargon complexe.</strong>"],
      relay: "Accompagnement <strong>Psychologue</strong> et <strong>Psychiatre</strong> (Illana, Lexie, Rallen).",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Vulnérabilité face aux démarches complexes."]
  },
  {
    id: "tics-tourette",
    category: "neurodev",
    code: "DSM-5 : 307.23",
    title: "Troubles à Tics (dont le Syndrome de Gilles de la Tourette)",
    summary: "Tics moteurs et/ou vocaux soudains et récurrents (incluant le syndrome de Gilles de la Tourette).",
    tags: ["tics", "tourette", "gilles de la tourette"],
    keywords: ["tics", "tourette", "gilles de la tourette"],
    definition: "Tics moteurs et/ou vocaux soudains et récurrents, souvent sensibles au stress ou à la fatigue.",
    causes: ["Facteurs neurobiologiques et génétiques."],
    signs: ["Mouvements ou sons brusques involontaires."],
    care: {
      questions: ["« Remarquez-vous une hausse des tics quand vous êtes fatigué ou stressé ? »"],
      do: ["<strong>Apaiser le cadre et ne pas focaliser l'attention sur les tics.</strong>"],
      dont: ["<strong>Demander de retenir en permanence.</strong>"],
      relay: "Gestion du stress avec un <strong>Psychologue</strong> et évaluation <strong>Psychiatre</strong> si besoin.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel",
      meds: ["rispéridone", "aripiprazole"]
    },
    complications: ["Fatigue ou gêne sociale."]
  },

  {
    id: "tca",
    category: "alimentaire",
    code: "DSM-5 : 307.1 / 307.51",
    title: "Anorexie Mentale & Boulimie",
    summary: "Restriction alimentaire persistante ou crises récurrentes avec perte de contrôle et préoccupation marquée du poids/corps.",
    tags: ["anorexie", "boulimie", "alimentation", "corps"],
    keywords: ["anorexie", "boulimie", "alimentation", "poids", "corps"],
    definition: "Troubles graves du rapport à l'alimentation et à l'image corporelle traduisant une souffrance émotionnelle profonde.",
    causes: ["Perfectionnisme, besoin de contrôle émotionnel et vulnérabilité psychologique."],
    signs: ["Restriction sévère, crises boulimiques, préoccupation constante du poids et fatigue physique."],
    care: {
      questions: ["« Avez-vous ressenti récemment des vertiges ou une grande fatigue physique ? »"],
      do: ["<strong>Écouter la souffrance émotionnelle et surveiller les signes physiques.</strong>"],
      dont: ["<strong>Commenter le poids ou l'apparence physique.</strong>"],
      relay: "Double suivi <strong>Psychologue</strong> (TCD / TCC) et <strong>Psychiatre</strong> (Illana, Lexie ou Rallen).",
      careId: "care-tcd",
      careLabel: "Aller vers la prise en charge conseillée : TCD",
      meds: ["fluoxétine"]
    },
    complications: ["Urgence somatique, isolement et risque dépressif/suicidaire."]
  },
  {
    id: "hyperphagie",
    category: "alimentaire",
    code: "DSM-5 : 307.51",
    title: "Hyperphagie Boulimique (Binge Eating Disorder)",
    summary: "Épisodes répétés de consommation alimentaire excessive avec perte de contrôle, sans comportements compensatoires réguliers.",
    tags: ["hyperphagie", "binge eating", "alimentation"],
    keywords: ["hyperphagie", "binge eating", "alimentation"],
    definition: "Prises alimentaires excessives récurrentes avec perte de contrôle et détresse, sans compensation régulière.",
    causes: ["Apaisement émotionnel face au stress, à l'ennui ou à la tristesse."],
    signs: ["Épisodes alimentaires rapides et abondants avec sentiment de perte de contrôle."],
    care: {
      questions: ["« Que cherchez-vous parfois à apaiser dans ces moments ? »"],
      do: ["<strong>Explorer les déclencheurs émotionnels avec bienveillance.</strong>"],
      dont: ["<strong>Imposer des règles rigides culpabilisantes.</strong>"],
      relay: "Accompagnement progressif avec un <strong>Psychologue</strong> (TCC / Entretien Motivationnel).",
      careId: "care-em",
      careLabel: "Aller vers la prise en charge conseillée : Entretien Motivationnel",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Culpabilité et baisse de moral."]
  },
  {
    id: "arfid",
    category: "alimentaire",
    code: "DSM-5 : 307.59",
    title: "Trouble de l'Alimentation Évitante ou Restrictive (ARFID)",
    summary: "Évitement ou restriction alimentaire lié au manque d'intérêt, au sensoriel ou à la peur des conséquences, sans peur du poids.",
    tags: ["arfid", "évitante", "restrictive", "alimentation"],
    keywords: ["arfid", "évitante", "restrictive", "alimentation", "sensoriel"],
    definition: "Restriction ou évitement alimentaire lié au manque d'intérêt, aux sensibilités sensorielles ou à la peur des conséquences (étouffement, nausées), sans préoccupation de poids.",
    causes: ["Sensibilités sensorielles ou expérience passée."],
    signs: ["Répertoire alimentaire restreint ou évitement de certains aliments."],
    care: {
      questions: ["« Qu'est-ce qui rend certains aliments difficiles pour vous ? »"],
      do: ["<strong>Avancer en douceur sans pression et valider la difficulté réelle.</strong>"],
      dont: ["<strong>Dire que c'est un caprice.</strong>"],
      relay: "Accompagnement progressif avec un <strong>Psychologue</strong> (TCC) et avis médical.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["évaluation médicale et psychiatrique"]
    },
    complications: ["Carences ou gêne lors des repas."]
  },
  {
    id: "pica-merycisme",
    category: "alimentaire",
    code: "DSM-5 : 307.52 / 307.53",
    title: "Pica et Mérycisme",
    summary: "Ingestion répétée de substances non nutritives (pica) ou régurgitation répétée d'aliments (mérycisme).",
    tags: ["pica", "mérycisme", "alimentation"],
    keywords: ["pica", "mérycisme", "alimentation"],
    definition: "Ingestion persistante de substances non nutritives (pica) ou régurgitation répétée d'aliments (mérycisme).",
    causes: ["Facteurs neurodéveloppementaux, carences ou stress."],
    signs: ["Ingestion non alimentaire ou régurgitations répétées."],
    care: {
      questions: ["« Dans quelles situations ces épisodes apparaissent-ils ? »"],
      do: ["<strong>Veiller à la sécurité et orienter vers un suivi médical et psychologique.</strong>"],
      dont: ["<strong>Juger ou brusquer.</strong>"],
      relay: "Évaluation médicale / <strong>Psychiatre</strong> (Illana, Lexie, Rallen) et <strong>Psychologue</strong>.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["évaluation médicale et psychiatrique"]
    },
    complications: ["Troubles digestifs ou risques d'ingestion."]
  },

  {
    id: "sommeil",
    category: "sommeil",
    code: "DSM-5 : 307.42",
    title: "Troubles du Sommeil (insomnie, hypersomnie, narcolepsie, apnée, parasomnies, jambes sans repos)",
    summary: "Insomnie chronique, hypersomnie, narcolepsie, apnée du sommeil, rythme circadien, parasomnies ou jambes sans repos.",
    tags: ["insomnie", "sommeil", "cauchemars", "fatigue"],
    keywords: ["insomnie", "sommeil", "fatigue", "réveil", "nuit", "cauchemars", "hypersomnie", "narcolepsie"],
    definition: "Troubles du sommeil incluant insomnie chronique, hypersomnie, narcolepsie, apnée du sommeil, rythme circadien, parasomnies (somnambulisme, terreurs nocturnes, cauchemars) et syndrome des jambes sans repos.",
    causes: ["Hyperéveil cognitif, stress, décalage de rythme ou causes médicales/neurologiques."],
    signs: ["Difficultés d'endormissement ou réveils, somnolence diurne, cauchemars/terreurs, fatigue."],
    care: {
      questions: ["« Quel aspect du sommeil est le plus perturbé et quelles pensées reviennent la nuit ? »"],
      do: ["<strong>Travailler l'hygiène du sommeil et la décompression avant le coucher.</strong>"],
      dont: ["<strong>Banaliser la privation de sommeil prolongée.</strong>"],
      relay: "Suivi avec un <strong>Psychologue</strong> en <strong>TCC</strong> et avis <strong>Psychiatre</strong> / médecin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["zolpidem", "zopiclone", "mirtazapine"]
    },
    complications: ["Risque accru d'épisode dépressif, fatigue chronique et baisse de vigilance."]
  },
  {
    id: "burnout",
    category: "sommeil",
    code: "CIM-11 : QD85",
    title: "Épuisement (Burn-out Professionnel, Parental ou Émotionnel)",
    summary: "État d'épuisement lié à une surcharge prolongée (professionnelle, parentale ou émotionnelle), souvent associé à des symptômes anxieux, dépressifs ou de sommeil.",
    tags: ["burnout", "burn-out", "épuisement", "travail"],
    keywords: ["épuisement", "burnout", "travail", "fatigue", "stress", "insomnie"],
    definition: "Syndrome d'épuisement lié à une surcharge prolongée (professionnelle, parentale ou émotionnelle), souvent associé à des symptômes anxieux, dépressifs ou de sommeil.",
    causes: ["Surcharge continue, manque de récupération et exposition répétée."],
    signs: ["Fatigue profonde, détachement ou saturation, irritabilité, troubles du sommeil."],
    care: {
      questions: ["« Qu'est-ce qui vous épuise le plus en ce moment ? »"],
      do: ["<strong>Déculpabiliser et encourager le repos ainsi que les séances apaisantes.</strong>"],
      dont: ["<strong>Pousser la personne à continuer au-delà de ses limites.</strong>"],
      relay: "Suivi avec un <strong>Psychologue</strong> et avis <strong>Psychiatre</strong> (Illana, Lexie, Rallen) si besoin.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["sertraline", "escitalopram", "venlafaxine"]
    },
    complications: ["Effondrement dépressif, troubles cognitifs persistants et épuisement somatique."]
  },

  {
    id: "dissociation",
    category: "autres-domaines",
    code: "DSM-5 : 300.1x",
    title: "Troubles Dissociatifs",
    summary: "Perturbation de la conscience, de la mémoire, du sentiment de soi ou de la perception de la réalité.",
    tags: ["dissociation", "détachement", "irréel", "amnésie"],
    keywords: ["dissociation", "détachement", "irréel", "amnésie"],
    definition: "Perturbation dans l'intégration de la conscience, de la mémoire, de l'identité ou de la perception.",
    causes: ["Réponse face à des expériences traumatiques ou à un stress intense."],
    signs: ["Sentiment d'être détaché de soi, impression d'irréalité ou oublis."],
    care: {
      questions: ["« Avez-vous l'impression d'être coupé de vos sensations ou de l'instant présent ? »"],
      do: ["<strong>Rappeler le cadre sécurisant et pratiquer l'ancrage sensoriel.</strong>"],
      dont: ["<strong>Dérouter ou brusquer.</strong>"],
      relay: "Ancrage avec un praticien PSS, puis suivi <strong>Psychologue</strong> / <strong>Psychiatre</strong>.",
      careId: "care-ancrage",
      careLabel: "Aller vers la prise en charge conseillée : Ancrage Sensoriel",
      meds: ["évaluation psychiatrique"]
    },
    complications: ["Sentiment d'étrangeté durable ou difficultés d'ancrage."]
  },
  {
    id: "somatoforme",
    category: "autres-domaines",
    code: "DSM-5 : 300.82",
    title: "Troubles Somatiques (Symptômes Somatiques)",
    summary: "Symptômes physiques éprouvants accompagnés de pensées ou préoccupations excessives liées à ces symptômes.",
    tags: ["somatiques", "douleurs", "corps", "symptômes physiques"],
    keywords: ["somatiques", "douleurs", "corps", "symptômes physiques"],
    definition: "Symptômes somatiques entraînant une gêne quotidienne avec préoccupations ou comportements marqués associés.",
    causes: ["Interaction entre le corps, les émotions et le stress."],
    signs: ["Douleurs ou gênes physiques persistantes avec forte inquiétude."],
    care: {
      questions: ["« Comment ces symptômes pèsent-ils sur votre quotidien ? »"],
      do: ["<strong>Valider le ressenti et orienter vers un suivi psychologique et médical.</strong>"],
      dont: ["<strong>Dire que c'est imaginaire.</strong>"],
      relay: "Accompagnement <strong>Psychologue</strong> (TCC) et coordination médicale / <strong>Psychiatre</strong>.",
      careId: "care-tcc",
      careLabel: "Aller vers la prise en charge conseillée : TCC",
      meds: ["duloxétine", "amitriptyline", "sertraline"]
    },
    complications: ["Fatigue et détresse persistante."]
  },
  {
    id: "sante-sexuelle-relations",
    category: "autres-domaines",
    code: "Vie Affective & Relations",
    title: "Santé Sexuelle & Vie Affective / Relations",
    summary: "Difficultés relationnelles, ruptures, blocages liés à l'intimité ou préoccupations autour de la vie sexuelle.",
    tags: ["relations", "affectif", "rupture", "intimité"],
    keywords: ["relations", "affectif", "rupture", "intimité", "santé sexuelle"],
    definition: "Difficultés dans la vie relationnelle, familiale ou de couple et préoccupations liées à la vie affective et sexuelle.",
    causes: ["Conflits, ruptures, stress, anxiété ou facteurs médicaux/psychologiques."],
    signs: ["Tensions relationnelles, solitude affective ou gêne liée à l'intimité."],
    care: {
      questions: ["« Qu'est-ce qui vous pèse le plus dans votre vie relationnelle ou affective ? »"],
      do: ["<strong>Offrir un espace confidentiel et sécurisant pour clarifier les émotions et limites.</strong>"],
      dont: ["<strong>Imposer des normes.</strong>"],
      relay: "Accompagnement <strong>Psychologue</strong> et avis médical/<strong>Psychiatre</strong> si besoin.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["évaluation médicale ou psychiatrique"]
    },
    complications: ["Isolement affectif ou baisse de moral."]
  },
  {
    id: "neurocognitif-medical",
    category: "autres-domaines",
    code: "DSM-5 : Neurocognitif",
    title: "Troubles liés à une Condition Médicale ou Neurocognitive (Alzheimer, mémoire, exécutifs)",
    summary: "Troubles de la mémoire, des fonctions exécutives ou maladies neurocognitives (ex. maladie d'Alzheimer) et retentissement d'une condition médicale.",
    tags: ["alzheimer", "mémoire", "exécutifs", "neurocognitif"],
    keywords: ["alzheimer", "mémoire", "exécutifs", "neurocognitif", "condition médicale"],
    definition: "Altérations acquises de la mémoire, des fonctions exécutives ou d'autres domaines cognitifs (dont la maladie d'Alzheimer) ou retentissement d'une condition médicale.",
    causes: ["Processus neurocognitifs, atteintes neurologiques ou conditions médicales."],
    signs: ["Troubles de mémoire, difficultés d'organisation/planification ou retentissement émotionnel."],
    care: {
      questions: ["« Quelles difficultés de mémoire ou d'organisation remarquez-vous ? »"],
      do: ["<strong>Utiliser des repères simples et rassurants et orienter vers le suivi médical/psychiatrique.</strong>"],
      dont: ["<strong>Confronter durement aux oublis.</strong>"],
      relay: "Coordination médicale et <strong>Psychiatre</strong> (Illana, Lexie, Rallen) avec soutien <strong>Psychologue</strong>.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["évaluation médicale et psychiatrique"]
    },
    complications: ["Perte progressive d'autonomie et fatigue de l'entourage."]
  },
  {
    id: "prevention-detresse",
    category: "autres-domaines",
    code: "Prévention & Soutien",
    title: "Prévention / Bien-être / Détresse Émotionnelle",
    summary: "Besoin d'écoute, de prévention, de maintien du bien-être ou d'apaisement d'une détresse émotionnelle.",
    tags: ["prévention", "bien-être", "détresse émotionnelle", "écoute"],
    keywords: ["prévention", "bien-être", "détresse émotionnelle", "écoute"],
    definition: "Accompagnement préventif et soutien face à une détresse émotionnelle ou un besoin de préserver son équilibre.",
    causes: ["Surcharge ponctuelle, émotions intenses ou besoin d'un espace d'écoute."],
    signs: ["Besoin d'être écouté ou apaisé dans un cadre confidentiel."],
    care: {
      questions: ["« De quoi auriez-vous besoin aujourd'hui pour vous sentir soutenu ? »"],
      do: ["<strong>Protéger le secret médical pour offrir un espace sécurisant.</strong>"],
      dont: ["<strong>Attendre la crise pour écouter.</strong>"],
      relay: "Accueil <strong>Psychologue</strong> et relais <strong>Psychiatre</strong> si besoin.",
      careId: "care-psp",
      careLabel: "Aller vers la prise en charge conseillée : Écoute Active & Soutien",
      meds: ["non nécessaire en prévention simple"]
    },
    complications: ["Installation d'une souffrance plus marquée si non accompagnée."]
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
      { label: "Définition", color: "", text: "Trouble chronique caractérisé par une altération du contact avec la réalité et une désorganisation de la pensée, des perceptions et du comportement (ce n'est pas un dédoublement de la personnalité / TDI)." },
      { label: "Causes & facteurs de risque", color: "", text: "Vulnérabilité neurobiologique (déséquilibres dopaminergiques/glutamatergiques, facteurs génétiques sans cause unique), stress intense, consommations de toxiques (cannabis, hallucinogènes), traumatismes précoces." },
      { label: "Signes cliniques", color: "lbl-orange", full: true, text: "• Symptômes positifs (ajouts à l'expérience habituelle) : hallucinations (auditives, visuelles), idées délirantes (persécution, grandeur), désorganisation du discours ou du comportement.\n• Symptômes négatifs (diminution/perte) : émoussement affectif, anhédonie (perte de plaisir), retrait social sévère, baisse d'initiative.\n• Symptômes cognitifs : troubles de l'attention, de la mémoire de travail et des fonctions exécutives." },
      { type: "callout", text: "Posture face aux croyances : ne pas ridiculiser ni chercher à gagner un débat frontal ; valider l'émotion vécue.\n• Ex. Patient : « Je sais que vous travaillez pour ceux qui me surveillent. » → Réponse adaptée : « Vous avez l'impression d'être surveillé et cela semble vous inquiéter ; j'aimerais comprendre ce qui vous fait ressentir cela. »\n• À éviter : « C'est complètement faux, vous êtes fou. »" },
      { label: "Évaluation & Examens", color: "", text: "Entretien clinique approfondi, observation du discours et du cours de la pensée, recherche d'intoxication, de sevrage ou de cause médicale." },
      { label: "Prise en charge", color: "lbl-emerald", text: "Traitement antipsychotique, psychothérapie (ex. TCC), hospitalisation HP en cas de crise aiguë ou de dangerosité." },
      { label: "Complications", color: "lbl-rose", full: true, text: "Risque suicidaire élevé, isolement extrême, désinsertion sociale/professionnelle, mise en danger et addictions secondaires." }
    ]
  },
  {
    id: "f-dep",
    cat: "humeur",
    badge: "c-humeur",
    badgeLabel: "Troubles de l'humeur",
    title: "B.1 Dépression caractérisée / sévère (vs déprime passagère)",
    rubrics: [
      { label: "Définition", color: "", text: "Épisode dépressif durable (généralement au moins 2 semaines d'intensité marquée) altérant l'humeur, l'énergie et le fonctionnement quotidien — distinct d'une déprime passagère et réactionnelle de courte durée." },
      { label: "Causes & facteurs de risque", color: "", text: "Facteurs biologiques/hormonaux, vulnérabilité familiale, événements de vie éprouvants (deuil, rupture, perte d'emploi), isolement, alcool ou autres substances." },
      { label: "Signes cliniques", color: "lbl-orange", full: true, text: "Tristesse persistante, irritabilité ou sentiment de vide, anhédonie (perte d'intérêt ou de plaisir), fatigue intense, troubles du sommeil (insomnie ou hypersomnie) ou de l'appétit, ralentissement ou agitation psychomotrice, dévalorisation/culpabilité excessive, difficultés de concentration, idées noires ou suicidaires." },
      { label: "Évaluation", color: "", text: "Entretien clinique et échelles d'évaluation (ex. MADRS, Beck) ; question clé : « Qu'est-ce qui a changé dans votre quotidien depuis que vous vous sentez comme ça ? »" },
      { label: "Prise en charge", color: "lbl-emerald", text: "Psychothérapie (TCC, thérapie de soutien/analytique) et/ou antidépresseurs selon la sévérité." },
      { label: "Complications", color: "lbl-rose", full: true, text: "Risque suicidaire majeur, désinsertion sociale/professionnelle, incurie, retentissement somatique et rechutes dépressives." }
    ]
  },
  {
    id: "f-bip",
    cat: "humeur",
    badge: "c-humeur",
    badgeLabel: "Troubles de l'humeur",
    title: "B.2 Trouble bipolaire (Type I, Type II, Cyclothymie)",
    rubrics: [
      { label: "Définitions", color: "", full: true, text: "🌞 Type I : Épisodes maniaques francs (euphorie ou irritabilité intense, énergie débordante, diminution nette du besoin de sommeil, prise de risques, parfois symptômes psychotiques) alternant avec des épisodes dépressifs lourds.\n🌤️ Type II : Épisodes hypomaniaques (moins intenses et sans rupture psychotique franche) alternant avec des épisodes dépressifs majeurs.\n🌫️ Cyclothymie : Fluctuations chroniques de l'humeur (sur au moins 2 ans) avec symptômes hypomaniaques et dépressifs atténués." },
      { type: "callout", text: "Spécificités cliniques : Cycles rapides (4 épisodes ou plus par an) et états mixtes (mélange simultané de symptômes maniaques et dépressifs, à très fort risque suicidaire)." },
      { label: "Causes & facteurs de risque", color: "", text: "Prédisposition familiale et biologique, manque de sommeil, stress aigu, ruptures de traitement, alcool et toxiques." },
      { label: "Signes cliniques (épisode maniaque/hypomaniaque)", color: "lbl-orange", text: "Exaltation de l'humeur ou forte irritabilité, accélération du discours / fuite des idées, sommeil très réduit sans fatigue ressentie, sentiment de puissance ou dépenses/conduites à risque." },
      { label: "Évaluation & Prise en charge", color: "lbl-emerald", text: "Entretien clinique approfondi, bilan médical/toxicologique pour écarter une cause organique ou toxique. Stabilisation de l'humeur (médication adaptée), psychoéducation, thérapie et hygiène de vie." },
      { label: "Complications", color: "lbl-rose", text: "Conséquences financières ou relationnelles graves, décompensations psychotiques, conduites addictives, risque suicidaire notamment en phase dépressive ou mixte." }
    ]
  },
  {
    id: "f-borderline",
    cat: "perso",
    badge: "c-personnalite",
    badgeLabel: "Personnalité",
    title: "C.1 Trouble de la personnalité borderline (état-limite)",
    rubrics: [
      { label: "Définition", color: "", text: "Mode durable d'instabilité des émotions, de l'image de soi, des relations interpersonnelles et d'impulsivité marquée." },
      { label: "Causes & facteurs de risque", color: "", text: "Interaction entre vulnérabilité émotionnelle et environnements invalidants, abus, négligences ou abandons précoces." },
      { label: "Signes cliniques", color: "lbl-orange", full: true, text: "Crainte intense du rejet ou de l'abandon, relations parfois très intenses et conflictuelles (idéalisation / dévalorisation), instabilité émotionnelle vive, sentiment chronique de vide, comportements impulsifs, automutilations ou crises suicidaires." },
      { type: "callout", text: "Point essentiel : Une personne borderline n'est pas forcément manipulatrice, agressive ou suicidaire ; les crises doivent être prises au sérieux sans jugement ni stigmatisation." },
      { label: "Évaluation", color: "", text: "Entretien clinique approfondi et diagnostic différentiel (notamment avec le trouble bipolaire)." },
      { label: "Prise en charge", color: "lbl-emerald", text: "Thérapie dialectique comportementale (TDC/DBT), TCC, travail sur la régulation émotionnelle et élaboration d'un plan de crise." },
      { label: "Complications", color: "lbl-rose", full: true, text: "Automutilations, overdoses ou gestes suicidaires répétés, conduites à risque, instabilité relationnelle et professionnelle." }
    ]
  },
  {
    id: "f-tdi",
    cat: "perso",
    badge: "c-dissociatif",
    badgeLabel: "Dissociation",
    title: "C.2 Trouble dissociatif de l'identité (TDI)",
    rubrics: [
      { label: "Définition", color: "", text: "Présence de deux ou plusieurs états d'identité distincts prenant alternativement le contrôle du comportement, accompagnée d'amnésies dépassant l'oubli ordinaire." },
      { label: "Causes & facteurs de risque", color: "", text: "Traumatismes graves et répétés dans l'enfance, favorisant des mécanismes dissociatifs durables." },
      { label: "Signes cliniques", color: "lbl-orange", text: "Alternance d'états d'identité avec perceptions, attitudes ou souvenirs propres ; amnésies récurrentes ; dépersonnalisation ou déréalisation." },
      { label: "Évaluation & Prise en charge", color: "lbl-emerald", text: "Entretiens structurés / outils d'évaluation dissociative (ex. DES, SCID-D). Psychothérapie trauma-informée axée sur la sécurité, la stabilisation émotionnelle et la coordination interne." },
      { label: "Complications", color: "lbl-rose", full: true, text: "Crises d'angoisse sévères, amnésies perturbantes, dépression comorbide et comportements auto-agressifs." }
    ]
  },
  {
    id: "f-narc-anti",
    cat: "perso",
    badge: "c-personnalite",
    badgeLabel: "Personnalité",
    title: "C.3 Troubles de la personnalité narcissique & antisociale",
    rubrics: [
      { label: "Personnalité Narcissique", color: "lbl-purple", text: "Besoin important d'admiration, sentiment de grandeur ou d'importance, sensibilité à la critique ou à l'échec, difficultés d'empathie." },
      { label: "Personnalité Antisociale", color: "lbl-orange", text: "Mépris durable des droits d'autrui et des règles sociales, impulsivité, mensonges répétés, comportements irresponsables, manque de remords." },
      { label: "Prise en charge & Cadre", color: "lbl-emerald", full: true, text: "Cadre thérapeutique clair et ferme, limites explicites, travail sur la responsabilisation et les conséquences des actes." }
    ]
  },
  {
    id: "f-tspt",
    cat: "tspt-add",
    badge: "c-trauma",
    badgeLabel: "Trauma",
    title: "D. Trouble de stress post-traumatique (TSPT)",
    rubrics: [
      { label: "Définition", color: "", text: "Ensemble de réactions psychiques durables (au-delà d'un mois) survenant après une exposition à la mort, à une blessure grave ou à des violences." },
      { label: "Causes & facteurs de risque", color: "", text: "Événement traumatique menaçant l'intégrité physique ou la vie, manque de soutien post-événement, antécédents traumatiques." },
      { label: "Signes cliniques (4 piliers)", color: "lbl-orange", full: true, text: "1. Reviviscences : souvenirs intrusifs, cauchemars, flashbacks, réactivités aux rappels du drame.\n2. Évitement : éviter pensées, lieux, personnes ou discussions liés à l'événement.\n3. Altérations cognitives et émotionnelles : culpabilité, détachement, anhédonie, vision négative de soi ou du monde.\n4. Hyperactivation : hypervigilance, réactions de sursaut exagérées, irritabilité, troubles du sommeil." },
      { label: "Évaluation & Prise en charge", color: "lbl-emerald", text: "Entretien clinique et échelles (ex. PCL-5). Psychothérapies centrées sur le traumatisme (TCC trauma-centrée, EMDR) et accompagnement progressif." },
      { label: "Complications", color: "lbl-rose", text: "Dépression secondaire, risque suicidaire, isolement social, mésusage d'alcool ou de sédatifs." }
    ]
  },
  {
    id: "f-add",
    cat: "tspt-add",
    badge: "c-addiction",
    badgeLabel: "Addictologie",
    title: "E. Addictions (substances & comportements)",
    rubrics: [
      { label: "Définition", color: "", text: "Poursuite d'une consommation ou d'un comportement malgré la connaissance de ses conséquences néfastes, avec perte de contrôle." },
      { label: "Causes & facteurs de risque", color: "", text: "Dysfonctionnement du circuit de récompense et de régulation, vulnérabilité génétique/psychologique, troubles anxieux ou dépressifs sous-jacents, disponibilité des produits, stress." },
      { label: "Signes cliniques", color: "lbl-orange", full: true, text: "Craving (besoin irrépressible), perte de contrôle, tolérance (besoin d'augmenter les doses), syndrome de sevrage à l'arrêt, retentissement social, familial ou professionnel." },
      { label: "Évaluation & Prise en charge", color: "lbl-emerald", text: "Entretien clinique/motivationnel, questionnaires (ex. AUDIT, CAGE, CAST) et examens médicaux/toxicologiques si indiqué. Sevrage médicalisé, traitements de substitution si pertinents, psychothérapie, groupes de soutien." },
      { label: "Complications", color: "lbl-rose", text: "Overdoses/intoxications, sevrages compliqués, dégradation physique, précarité, conflits ou délits liés à la recherche du produit." }
    ]
  }
];

const QUIZ_QUESTIONS = [
  {
    q: "1. Un patient entend des voix et pense être surveillé. Quelle famille de symptômes faut-il explorer en priorité ?",
    options: ["Troubles psychotiques", "Troubles de la personnalité", "Troubles alimentaires"],
    answer: 0
  },
  {
    q: "2. Un patient est triste depuis deux jours après une rupture. Peut-on poser immédiatement un diagnostic de dépression ?",
    options: ["Oui, systématiquement", "Non, il faut explorer les symptômes, leur durée et leur retentissement", "Oui, s'il pleure pendant l'entretien"],
    answer: 1
  },
  {
    q: "3. Un patient veut sauter d'une hauteur. Quelle est la priorité ?",
    options: ["Le convaincre qu'il a tort", "Sécuriser les lieux et coordonner les secours tout en maintenant le contact", "Lui donner immédiatement un médicament"],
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
    options: ["Oui", "Non, il faut une évaluation clinique complète", "Oui, si ses relations sont difficiles"],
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
let activeMedCategory = "all";
let medSearchQuery = "";
let lastAnalysis = null;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTabs();
  renderCategoriesBar();
  renderDisorders();
  initSearch();
  renderMedCategoriesBar();
  renderMedications();
  initMedSearch();
  initModals();
  initAnalyzer();
  initFormationPage();
});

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

function renderMedCategoriesBar() {
  const container = document.getElementById("medCategoryPills");
  const pills = [
    { id: "all", label: "Toutes les catégories" },
    ...MEDICATION_CATEGORIES.map((c) => ({ id: c.id, label: c.title }))
  ];

  container.innerHTML = pills
    .map(
      (p) => `
      <button type="button" class="cat-pill-btn ${p.id === activeMedCategory ? "active" : ""}" data-medcat="${p.id}">
        <span>💊</span>
        <span>${p.label}</span>
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".cat-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMedCategory = btn.dataset.medcat;
      container.querySelectorAll(".cat-pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMedications();
    });
  });
}

function initMedSearch() {
  const input = document.getElementById("medSearchInput");
  const clearBtn = document.getElementById("clearMedSearchBtn");

  input.addEventListener("input", (e) => {
    medSearchQuery = e.target.value.trim().toLowerCase();
    clearBtn.classList.toggle("hidden", medSearchQuery.length === 0);
    renderMedications();
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    medSearchQuery = "";
    clearBtn.classList.add("hidden");
    renderMedications();
  });
}

function renderMedications() {
  const container = document.getElementById("medicationsContainer");
  const counter = document.getElementById("medCounter");
  let totalVisible = 0;

  const html = MEDICATION_CATEGORIES.filter((c) => activeMedCategory === "all" || c.id === activeMedCategory)
    .map((cat) => {
      const items = cat.items.filter((it) => {
        if (!medSearchQuery) return true;
        const hay = [cat.title, cat.definition, it.name, it.utility, it.dosage, it.posology].join(" ").toLowerCase();
        return (
          hay.includes(medSearchQuery) ||
          (cat.hasMethadoneMechanic && "méthadone compteur seuil drogue alcool flou chutes étourdissements".includes(medSearchQuery))
        );
      });

      if (items.length === 0) return "";
      totalVisible += items.length;

      const cards = items
        .map(
          (it) => `
          <div class="med-card-item">
            <h4>${it.name}</h4>
            <p><strong>Utilité principale :</strong> ${it.utility}</p>
            <p><strong>Dosages courants :</strong> ${it.dosage}</p>
            <p><strong>Posologie type :</strong> ${it.posology}</p>
          </div>
        `
        )
        .join("");

      const methadoneBlock = cat.hasMethadoneMechanic
        ? `
          <div class="methadone-mechanic-panel">
            <h4>🧪 Mécanique détaillée de la Méthadone (TSO)</h4>
            <p>Suivi du compteur d'addiction, du seuil d'effets et de la baisse progressive :</p>
            <div class="methadone-grid-3">
              <div class="methadone-col-card">
                <strong>📈 Évolution du compteur</strong>
                <ul>
                  <li><strong>+1 par jour de drogue :</strong> chaque jour où le personnage consomme de la drogue, le compteur augmente de 1.</li>
                  <li><strong>-1 par jour de sevrage propre :</strong> sans drogue de la journée avec prise de méthadone, le compteur baisse de 1 (maximum une fois par jour).</li>
                  <li><strong>La drogue est prioritaire :</strong> drogue + méthadone le même jour = journée comptée comme jour de drogue (+1, pas de baisse).</li>
                  <li><strong>L'alcool à part :</strong> aucun impact sur le compteur d'addiction et n'empêche pas la méthadone de faire effet.</li>
                </ul>
              </div>
              <div class="methadone-col-card">
                <strong>⚠️ Seuil &amp; symptômes</strong>
                <ul>
                  <li>Seuil fixé (par défaut <strong>3</strong>).</li>
                  <li>Tant que le compteur est supérieur à ce seuil (au-dessus de 3 par défaut), le personnage subit régulièrement des effets de manque/addiction : <strong>flou, chutes, étourdissements</strong>.</li>
                </ul>
              </div>
              <div class="methadone-col-card">
                <strong>⏳ Baisse progressive &amp; exemple</strong>
                <ul>
                  <li>Ne remet pas le compteur à zéro d'un coup et ne se cumule pas plus vite avec plusieurs doses le même jour (-1 max/jour sans drogue).</li>
                  <li>Il faut autant de jours de traitement valide que de points à redescendre sous le seuil.</li>
                  <li><strong>Exemple (seuil à 3) :</strong> compteur à 10 (7 points au-dessus de 3) → <strong>7 jours</strong> sans drogue avec méthadone pour redescendre à 3, puis encore des jours si l'on descend plus bas (ex. 0).</li>
                </ul>
              </div>
            </div>

            <div class="methadone-calc-box" id="methadoneCalculator">
              <div class="methadone-calc-head">
                <strong>🧮 Calculateur de durée de prise</strong>
                <span>Basé sur -1 max / jour sans drogue avec méthadone</span>
              </div>
              <div class="methadone-calc-inputs">
                <label class="methadone-field">
                  <span>Compteur actuel</span>
                  <input type="number" id="methCurrentInput" min="0" max="999" value="10" />
                </label>
                <label class="methadone-field">
<span>Seuil </span>
                <input type="number" id="methThresholdInput" min="0" max="999" value="3" />
              </label>
              <label class="methadone-field">
                <span>Compteur cible</span>
                <input type="number" id="methTargetInput" min="0" max="999" value="3" />
              </label>
              <div class="methadone-presets">
                <button type="button" class="meth-preset-btn" data-preset="threshold">Cible = Seuil</button>
                <button type="button" class="meth-preset-btn" data-preset="zero">Cible = 0</button>
              </div>
            </div>
            <div class="methadone-calc-result" id="methadoneCalcResult"></div>
          </div>
        `
        : "";

      return `
        <section class="med-category-card">
          <div class="med-category-top">
            <div>
              <h3>${cat.title}</h3>
              <p>${cat.definition}</p>
            </div>
            <span class="cat-count-badge">${items.length}</span>
          </div>
          <div class="med-cards-grid">${cards}</div>
          ${methadoneBlock}
        </section>
      `;
    })
    .filter(Boolean)
    .join("");

  counter.innerHTML = `<strong>${totalVisible}</strong> fiche${totalVisible > 1 ? "s" : ""} médicament${totalVisible > 1 ? "s" : ""}`;
  container.innerHTML =
    html ||
    `<div class="empty-panel"><h3>Aucun médicament trouvé</h3><p>Essayez un autre nom de molécule ou un autre mot-clé.</p></div>`;

  initMethadoneCalculator();
}

function initMethadoneCalculator() {
  const curEl = document.getElementById("methCurrentInput");
  const thrEl = document.getElementById("methThresholdInput");
  const tgtEl = document.getElementById("methTargetInput");
  const resEl = document.getElementById("methadoneCalcResult");
  if (!curEl || !thrEl || !tgtEl || !resEl) return;

  const updateCalc = () => {
    const cur = Math.max(0, parseInt(curEl.value, 10) || 0);
    const thr = Math.max(0, parseInt(thrEl.value, 10) || 0);
    const tgt = Math.max(0, parseInt(tgtEl.value, 10) || 0);

    const daysToTarget = Math.max(0, cur - tgt);
    const daysToThreshold = Math.max(0, cur - thr);
    const sympStatus =
      cur > thr
        ? `Compteur au-dessus du seuil (${cur} > ${thr}) : effets possibles (flou, chutes, étourdissements) pendant encore <strong>${daysToThreshold} jour${daysToThreshold > 1 ? "s" : ""}</strong> de sevrage propre.`
        : `Compteur déjà au ou sous le seuil (${cur} ≤ ${thr}) : plus d'effets de seuil tant qu'il n'y a pas de reprise de drogue (+1/jour).`;

    if (daysToTarget === 0) {
      resEl.innerHTML = `
        <div class="methadone-days-badge">0 jour requis</div>
        <div>
          <p>Le compteur (<strong>${cur}</strong>) est déjà inférieur ou égal à la cible (<strong>${tgt}</strong>).</p>
          <p class="methadone-sub-note">${sympStatus}</p>
        </div>
      `;
    } else {
      resEl.innerHTML = `
        <div class="methadone-days-badge">${daysToTarget} jour${daysToTarget > 1 ? "s" : ""}</div>
        <div>
          <p>Il faut <strong>${daysToTarget} jour${daysToTarget > 1 ? "s" : ""}</strong> sans drogue avec méthadone pour passer de <strong>${cur}</strong> à <strong>${tgt}</strong> (à raison de -1 max/jour ; toute prise de drogue le même jour compte +1 en priorité).</p>
          <p class="methadone-sub-note">${sympStatus}</p>
        </div>
      `;
    }
  };

  [curEl, thrEl, tgtEl].forEach((el) => el.addEventListener("input", updateCalc));

  document.querySelectorAll(".meth-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const thr = Math.max(0, parseInt(thrEl.value, 10) || 0);
      tgtEl.value = btn.dataset.preset === "zero" ? 0 : thr;
      updateCalc();
    });
  });

  updateCalc();
}

function initMethadoneCalculator() {
  const curEl = document.getElementById("methCurrentInput");
  const thrEl = document.getElementById("methThresholdInput");
  const tgtEl = document.getElementById("methTargetInput");
  const resEl = document.getElementById("methadoneCalcResult");
  if (!curEl || !thrEl || !tgtEl || !resEl) return;

  const updateCalc = () => {
    const cur = Math.max(0, parseInt(curEl.value, 10) || 0);
    const thr = Math.max(0, parseInt(thrEl.value, 10) || 0);
    const tgt = Math.max(0, parseInt(tgtEl.value, 10) || 0);

    const daysToTarget = Math.max(0, cur - tgt);
    const daysToThreshold = Math.max(0, cur - thr);
    const sympStatus =
      cur > thr
        ? `Compteur au-dessus du seuil (${cur} > ${thr}) : effets possibles (flou, chutes, étourdissements) pendant encore <strong>${daysToThreshold} jour${daysToThreshold > 1 ? "s" : ""}</strong> de sevrage propre.`
        : `Compteur déjà au ou sous le seuil (${cur} ≤ ${thr}) : plus d'effets de seuil tant qu'il n'y a pas de reprise de drogue (+1/jour).`;

    if (daysToTarget === 0) {
      resEl.innerHTML = `
        <div class="methadone-days-badge">0 jour requis</div>
        <div>
          <p>Le compteur (<strong>${cur}</strong>) est déjà inférieur ou égal à la cible (<strong>${tgt}</strong>).</p>
          <p class="methadone-sub-note">${sympStatus}</p>
        </div>
      `;
    } else {
      resEl.innerHTML = `
        <div class="methadone-days-badge">${daysToTarget} jour${daysToTarget > 1 ? "s" : ""}</div>
        <div>
          <p>Il faut <strong>${daysToTarget} jour${daysToTarget > 1 ? "s" : ""}</strong> sans drogue avec méthadone pour passer de <strong>${cur}</strong> à <strong>${tgt}</strong> (à raison de -1 max/jour ; toute prise de drogue le même jour compte +1 en priorité).</p>
          <p class="methadone-sub-note">${sympStatus}</p>
        </div>
      `;
    }
  };

  [curEl, thrEl, tgtEl].forEach((el) => el.addEventListener("input", updateCalc));

  document.querySelectorAll(".meth-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const thr = Math.max(0, parseInt(thrEl.value, 10) || 0);
      tgtEl.value = btn.dataset.preset === "zero" ? 0 : thr;
      updateCalc();
    });
  });

  updateCalc();
}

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

  const cat = CATEGORIES.find((c) => c.id === d.category) || CATEGORIES[0];
  const modal = document.getElementById("disorderModal");

  document.getElementById("modalBadges").innerHTML = `
    <span class="cat-tag-pill ${cat.badge}"><span class="dot-sm"></span> ${cat.label}</span>
    <span class="dsm-label">${d.code}</span>
  `;
  document.getElementById("modalTitle").textContent = d.title;
  document.getElementById("modalSummary").textContent = d.summary;

  const medTags = (d.care.meds || [])
    .map((m) => `<span class="med-link-chip">💊 ${resolveMedLabel(m)}</span>`)
    .join("");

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

    <div id="sec-6">
      <div class="sec-header-row">
        <div class="sec-title-group">
          <span class="sec-num-badge num-indigo">6</span>
          <h3>Médicaments en Lien Possible (Prescription Psychiatre Uniquement)</h3>
        </div>
      </div>
      <div class="detail-card-box" style="border-color: rgba(129, 140, 248, 0.32);">
        <p style="margin-bottom:0.75rem;">
          Molécules pouvant être envisagées selon l'évaluation d'un <strong>Psychiatre</strong> (<strong>Illana</strong>, <strong>Lexie</strong> ou le chef de l'hôpital <strong>Rallen</strong>) :
        </p>
        <div class="med-chips-wrap">${medTags || `<span class="med-link-chip">💊 Évaluation psychiatrique</span>`}</div>
        <button type="button" class="btn-open-meds-tab" id="btnGoMedsFromModal">
          Ouvrir l'onglet Médicaments &amp; Posologies →
        </button>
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

  document.getElementById("btnGoMedsFromModal").addEventListener("click", () => {
    modal.classList.add("hidden");
    switchTab("medicaments");
  });

  modal.classList.remove("hidden");
}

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
      const cat = CATEGORIES.find((c) => c.id === item.disorder.category) || CATEGORIES[0];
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
