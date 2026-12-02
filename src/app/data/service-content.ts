export interface ServiceContent {
  title: string;
  introduction: string;
  listTitle: string;
  services: readonly string[];
  conclusion: string;
  signature: string;
  facts?: readonly { label: string; value: string }[];
}

// Textes de référence : documents fournis dans doc/correctiontexte et doc/feuillesdemarbre.
export const SERVICE_CONTENT = {
  parquets: {
    title: `L'élégance et la chaleur naturelle du parquet`,
    introduction: `Sublimez votre intérieur avec notre expertise en pose et rénovation de parquet. Que vous optiez pour un parquet massif, contrecollé ou stratifié, nous vous garantissons une installation soignée, durable et parfaitement adaptée aux spécificités de votre espace.`,
    listTitle: `Nos prestations`,
    services: [
      `Pose flottante, collée ou clouée`,
      `Ponçage et rénovation de parquets anciens`,
      `Vitrification, huilage et finitions haut de gamme`,
      `Réparation et remplacement de lames`,
    ],
    conclusion: `Forts de notre savoir-faire, nous vous assurons un parquet parfaitement nivelé, résistant à l'épreuve du temps et esthétiquement irréprochable, pour un intérieur alliant confort et raffinement.`,
    signature: `Un sol qui conjugue style, qualité et longévité.`,
  },
  films: {
    title: `Transformez votre espace, sans travaux lourds`,
    introduction: `Donnez une seconde vie à vos surfaces grâce à notre service de pose de films adhésifs. Une solution rapide, économique et esthétique pour rénover, personnaliser ou protéger vos meubles, portes, plans de travail et surfaces vitrées, sans les contraintes d'une rénovation traditionnelle.`,
    listTitle: `Nous réalisons`,
    services: [
      `Habillage de meubles, portes et façades de cuisine`,
      `Rénovation de plans de travail`,
      `Pose de films décoratifs : effet bois, marbre, béton ou uni`,
      `Films de protection et d'occultation pour vitrages`,
      `Habillage de murs et cloisons`,
    ],
    conclusion: `Grâce à notre savoir-faire, nous vous garantissons une pose précise, sans bulles ni faux plis, pour un résultat impeccable et durable, à la hauteur de vos exigences esthétiques.`,
    signature: `Un relooking rapide, pour un intérieur totalement transformé.`,
  },
  pvc: {
    title: `Un sol moderne, pratique et durable`,
    introduction: `Optez pour la dalle PVC, une solution alliant esthétique, confort et praticité pour tous vos espaces de vie ou de travail. Résistante, facile d'entretien et disponible dans une multitude de finitions, elle s'adapte à tous les styles d'intérieur tout en offrant une excellente durabilité.`,
    listTitle: `Nous réalisons`,
    services: [
      `Pose de dalles PVC clipsables ou collées`,
      `Pose sur sols existants : carrelage, béton ou parquet`,
      `Revêtements imitation bois, pierre ou béton`,
      `Solutions adaptées aux pièces humides et à fort passage`,
    ],
    conclusion: `Grâce à notre savoir-faire, nous vous garantissons une pose soignée et parfaitement ajustée, pour un sol résistant, esthétique et facile à vivre au quotidien.`,
    signature: `Un sol qui allie modernité, robustesse et simplicité.`,
  },
  etancheite: {
    title: `Une protection fiable et durable pour vos espaces humides`,
    introduction: `Optez pour l'étanchéité liquide, une solution moderne et performante pour protéger durablement vos surfaces contre les infiltrations d'eau. Idéale pour les salles de bains, terrasses, balcons et toitures, cette technique garantit une protection continue, sans joint ni raccord.`,
    listTitle: `Nous réalisons`,
    services: [
      `Étanchéité de douches à l'italienne et de salles de bains`,
      `Traitement de terrasses et balcons`,
      `Étanchéité de toitures et de toits plats`,
      `Traitement des points singuliers : angles, joints et canalisations`,
      `Rénovation d'étanchéités existantes`,
    ],
    conclusion: `Grâce à notre savoir-faire, nous vous garantissons une application précise et durable, pour une protection efficace contre l'humidité et les infiltrations sur le long terme.`,
    signature: `Une étanchéité invisible, pour une tranquillité durable.`,
  },
  marbre: {
    title: `La feuille de marbre naturel, légère et flexible`,
    introduction: `La feuille de marbre est un revêtement composé d'une fine strate de pierre véritable, solidarisée à un support technique renforcé. Elle associe l'esthétique naturelle du minéral à une grande légèreté et permet d'habiller vos surfaces sans les contraintes d'une dalle traditionnelle.`,
    listTitle: `Des applications sur mesure`,
    services: [
      `Habillage de murs, salons, halls d'accueil et salles de bains`,
      `Rénovation sur ancien carrelage avec une faible surépaisseur`,
      `Placage de meubles, portes de placards et crédences`,
      `Pose sur surfaces courbes, colonnes et murs arrondis`,
      `Finitions mates, satinées ou brillantes selon la collection`,
    ],
    conclusion: `Comme toute pierre naturelle, le marbre nécessite une protection adaptée. Nous appliquons un traitement hydrofuge et oléofuge après la pose pour protéger la surface des taches et de l'humidité, avec une finition choisie selon son usage.`,
    signature: `Une matière authentique, une finition unique pour votre intérieur.`,
    facts: [
      { label: `Composition`, value: `Pierre naturelle sur support composite renforcé` },
      { label: `Épaisseur indicative`, value: `Environ 1,5 à 2 mm selon la gamme` },
      { label: `Poids indicatif`, value: `Environ 1,5 à 2 kg/m² selon la gamme` },
      { label: `Formats`, value: `122 × 61 cm ou grands formats selon la collection` },
    ],
  },
} satisfies Record<string, ServiceContent>;
