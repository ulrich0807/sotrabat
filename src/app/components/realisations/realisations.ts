import { Component } from '@angular/core';

@Component({
  selector: 'app-realisations',
  standalone: true,
  templateUrl: './realisations.html',
})
export class Realisations {
  // Tableau contenant toutes les images de tes réalisations
  portfolioImages = [
    { src: 'assets/after.jpg', alt: 'Projet terminé 1' },
    { src: 'assets/before.jpg', alt: 'Projet avant 1' },
    { src: 'assets/after-1.jpg', alt: 'Projet terminé 2' },
    {
      src: 'assets/20240320_163351-1-scaled.jpg',
      alt: 'Chantier 1',
    },
    {
      src: 'assets/20231006_161739.jpg',
      alt: 'Chantier 2',
    },
    {
      src: 'assets/20231006_161714.jpg',
      alt: 'Chantier 3',
    },
    {
      src: 'assets/20240320_163247-scaled.jpg',
      alt: 'Chantier 4',
    },
    {
      src: 'assets/20240320_163234-scaled.jpg',
      alt: 'Chantier 5',
    },
    {
      src: 'assets/Image-de-renovation-dune-piece-de-la-maison-avec-la-peinture-1.jpg',
      alt: 'Rénovation Peinture 1',
    },
    {
      src: 'assets/Image-de-renovation-dune-piece-de-la-maison-avec-la-peinture-3.jpg',
      alt: 'Rénovation Peinture 2',
    },
    {
      src: 'assets/Renovation-dune-au-films-adhesifs-dune-salle-de-bain-avant.jpg',
      alt: 'Salle de bain Avant',
    },
    {
      src: 'assets/Renovation-dune-au-films-adhesifs-dune-salle-de-bain-apres.jpg',
      alt: 'Salle de bain Après',
    },
  ];
}
