export interface CatalogueDocument {
  id: string;
  category: string;
  title: string;
  description: string;
  cover: string;
  file: string;
  pages: number;
  servicePath: string;
  highlights: readonly string[];
}

export const CATALOGUES: readonly CatalogueDocument[] = [
  {
    id: 'parquets', category: 'Parquets', title: 'Collection de parquets Sotrabat',
    description: `Découvrez nos inspirations de parquets et leurs motifs pour donner du caractère à vos espaces. Nous vous accompagnons dans le choix du matériau, de la finition et de la pose.`,
    cover: 'assets/catalogues/parquets-couverture.webp',
    file: 'catalogues/parquets-sotrabat.pdf', pages: 33, servicePath: '/parquets',
    highlights: ['Bois naturels et motifs décoratifs', 'Sélection des finitions', 'Conseil et pose sur mesure'],
  },
  {
    id: 'marbre', category: 'Feuilles de marbre', title: 'Collection de feuilles de pierre naturelle',
    description: `Ardoise, mica, marbre et rendus translucides : explorez les textures et les applications de la feuille de pierre pour vos murs, salles de bains et meubles.`,
    cover: 'assets/catalogues/marbre-couverture.webp',
    file: 'catalogues/feuilles-de-pierre-sotrabat.pdf', pages: 16, servicePath: '/feuille-de-marbre',
    highlights: ['Pierre naturelle fine et flexible', 'Habillage mural et mobilier', 'Accompagnement pour la pose et la protection'],
  },
  {
    id: 'films', category: 'Films adhésifs', title: 'Collection de films adhésifs architecturaux',
    description: `Une palette de couleurs et de textures pour transformer vos surfaces : bois, pierre, béton, métal ou textile. Consultez les références et choisissez votre ambiance.`,
    cover: 'assets/catalogues/films-couverture.webp',
    file: 'catalogues/films-adhesifs-sotrabat.pdf', pages: 63, servicePath: '/films-adhesifs-architecturaux',
    highlights: ['Effets bois, pierre, béton et métal', 'Rénovation de meubles et cuisines', 'Choix des textures et des teintes'],
  },
  {
    id: 'pvc', category: 'Dalles PVC', title: 'Gerflor Creation 30 / 40 / 55 / 70',
    description: `Découvrez les dalles et lames LVT Gerflor Creation, sélectionnées et posées par Sotrabat pour vos projets résidentiels et professionnels.`,
    cover: 'assets/catalogues/pvc-couverture.webp',
    file: 'catalogues/dalles-pvc-gerflor-creation.pdf', pages: 45, servicePath: '/revetement-de-sol-en-dalle-de-pvc',
    highlights: ['Décors bois, pierre, béton et terrazzo', 'Solutions collées ou clipsables selon la gamme', 'Conseil selon la pièce et son usage'],
  },
];
