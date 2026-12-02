export const GALLERY_CATEGORIES = ['Chantiers', 'Films adhésifs', 'Parquets', 'Sols PVC', 'Feuilles de pierre', 'Étanchéité'] as const;
export type GalleryCategory = typeof GALLERY_CATEGORIES[number];
export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  image: string;
  alt: string;
  before?: string;
  inspiration?: boolean;
}
const image = (name: string) => `assets/updates/${name}.webp`;
export const GALLERY: readonly GalleryItem[] = [
  { id: 'chantier-accueil', category: 'Chantiers', title: 'Aménagement de bureaux', image: image('accueil-chantier'), alt: 'Salle de réunion rénovée, murs clairs et sol en bois' },
  { id: 'chantier-mur', category: 'Chantiers', title: 'Mur décoratif et finitions', image: image('mur-decoratif'), alt: 'Espace de travail avec mur décoratif bleu et sol en bois' },
  { id: 'chantier-sol', category: 'Chantiers', title: 'Rénovation d’un espace de travail', image: image('chantier-20231006_161514'), alt: 'Bureau et rangements après rénovation du sol' },
  { id: 'chantier-volume', category: 'Chantiers', title: 'Peinture et revêtement de sol', image: image('chantier-20240320_163206'), alt: 'Grand espace rénové avec murs blancs et sol clair' },
  { id: 'chantier-finitions', category: 'Chantiers', title: 'Finitions intérieures', image: image('chantier-20240320_163223'), alt: 'Vue des finitions d’une pièce rénovée' },
  { id: 'chantier-couloir', category: 'Chantiers', title: 'Circulations intérieures', image: image('chantier-20240320_163247'), alt: 'Couloir rénové avec portes et murs clairs' },
  { id: 'chantier-couloir-2', category: 'Chantiers', title: 'Sols et boiseries', image: image('chantier-20240320_163318'), alt: 'Vue d’un passage intérieur après les travaux' },
  { id: 'chantier-appartement', category: 'Chantiers', title: 'Rénovation d’appartement', image: image('renovation-111113'), alt: 'Pièce d’appartement rénovée' },
  { id: 'chantier-appartement-2', category: 'Chantiers', title: 'Peinture et plâtrerie', image: image('renovation-111127'), alt: 'Finitions de peinture dans un appartement' },
  { id: 'films-cuisine', category: 'Films adhésifs', title: 'Habillage d’une cuisine', image: image('films-cuisine-apres'), before: image('films-cuisine-avant'), alt: 'Façades de cuisine habillées d’un décor bois' },
  { id: 'films-sdb', category: 'Films adhésifs', title: 'Transformation d’une salle de bains', image: image('films-salle-de-bain-apres'), before: image('films-salle-de-bain-avant'), alt: 'Salle de bains avec surfaces rénovées en blanc' },
  { id: 'films-portes', category: 'Films adhésifs', title: 'Habillage de portes', image: image('films-portes-apres'), before: image('films-portes-avant'), alt: 'Portes de couloir après habillage décoratif sombre' },
  { id: 'films-lit', category: 'Films adhésifs', title: 'Relooking d’une tête de lit', image: image('films-tete-de-lit-apres'), before: image('films-tete-de-lit-avant'), alt: 'Tête de lit rénovée en teinte sombre' },
  { id: 'films-ascenseur', category: 'Films adhésifs', title: 'Habillage d’un ascenseur', image: image('films-ascenseur-apres'), before: image('films-ascenseur-avant'), alt: 'Cabine d’ascenseur habillée d’un revêtement décoratif' },
  { id: 'parquet-1', category: 'Parquets', title: 'Parquet à motif Versailles', image: image('parquet-motif-1'), alt: 'Exemple de parquet décoratif à motif Versailles', inspiration: true },
  { id: 'parquet-2', category: 'Parquets', title: 'Assemblages décoratifs', image: image('parquet-motif-2'), alt: 'Exemple d’assemblage de lames de bois en panneaux', inspiration: true },
  { id: 'parquet-3', category: 'Parquets', title: 'Chaleur du bois naturel', image: image('parquet-motif-3'), alt: 'Exemple de finition d’un parquet en bois', inspiration: true },
  { id: 'pvc-1', category: 'Sols PVC', title: 'Décor bois pour les espaces de vie', image: image('pvc-ambiance-6'), alt: 'Chambre avec sol PVC décor bois, collection Gerflor Creation', inspiration: true },
  { id: 'pvc-2', category: 'Sols PVC', title: 'Ambiance contemporaine', image: image('pvc-ambiance-24'), alt: 'Exemple d’aménagement de la collection Gerflor Creation', inspiration: true },
  { id: 'pvc-3', category: 'Sols PVC', title: 'Finitions et décors PVC', image: image('pvc-ambiance-35'), alt: 'Exemple de revêtement PVC de la collection Creation', inspiration: true },
  { id: 'pierre-1', category: 'Feuilles de pierre', title: 'Habillage d’un espace de travail', image: image('pierre-ambiance-3'), alt: 'Inspiration de la collection Stoneleaf : alcôve de bureau', inspiration: true },
  { id: 'pierre-2', category: 'Feuilles de pierre', title: 'Revêtement mural minéral', image: image('pierre-ambiance-4'), alt: 'Inspiration Stoneleaf : parois minérales dans une salle de bains', inspiration: true },
  { id: 'pierre-3', category: 'Feuilles de pierre', title: 'Matière et lumière', image: image('pierre-ambiance-6'), alt: 'Inspiration Stoneleaf : mur naturel et robinetterie de salle de bains', inspiration: true },
  { id: 'etancheite-1', category: 'Étanchéité', title: 'Application d’une résine', image: image('etancheite-application-1'), alt: 'Exemple d’application d’un système d’étanchéité au rouleau', inspiration: true },
  { id: 'etancheite-2', category: 'Étanchéité', title: 'Protection d’un balcon', image: image('etancheite-application-2'), alt: 'Exemple d’application de résine sur un balcon', inspiration: true },
];
