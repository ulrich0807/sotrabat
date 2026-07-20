import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// On définit la structure d'un produit pour que TypeScript nous aide
interface Product {
  ref: string;
  name: string;
  description: string;
  category: string;
  image: string;
  tag?: string; // Le '?' signifie que le tag (ex: "Nouveau", "Populaire") est optionnel
}

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalogue.html'
})
export class Catalogue implements OnInit {
  // Nos nouvelles catégories
// On supprime 'Tous' de la liste
  categories = ['Parquets', 'Feuilles de Marbre', 'Films Adhésifs'];
  
  // On définit 'Parquets' comme catégorie sélectionnée par défaut au chargement
  selectedCategory = 'Parquets';

  // Notre base de données de produits
  products: Product[] = [
    // --- PARQUETS ---
    {
      ref: 'PQ-001',
      name: 'Chêne Massif Rustique',
      description: 'Parquet en chêne massif avec nœuds apparents pour un style authentique et chaleureux.',
      category: 'Parquets',
      image: 'assets/parquet-1.jpg', // Pense à mettre les vrais chemins de tes images
      tag: 'Populaire'
    },
    {
      ref: 'PQ-002',
      name: 'Point de Hongrie Noyer',
      description: 'Parquet élégant en noyer, pose classique en chevron pour un intérieur chic.',
      category: 'Parquets',
      image: 'assets/parquet-2.jpg'
    },

    // --- FEUILLES DE MARBRE ---
    {
      ref: 'FM-101',
      name: 'Marbre Calacatta Gold',
      description: 'Feuille de marbre flexible imitation Calacatta avec de sublimes veinures dorées.',
      category: 'Feuilles de Marbre',
      image: 'assets/marbre-1.jpg',
      tag: 'Nouveau'
    },
    {
      ref: 'FM-102',
      name: 'Marbre Noir Marquina',
      description: 'Revêtement mural effet marbre noir intense avec des veines blanches contrastantes.',
      category: 'Feuilles de Marbre',
      image: 'assets/marbre-2.jpg'
    },

    // --- FILMS ADHÉSIFS ---
    {
      ref: 'FA-201',
      name: 'Film Bois Chêne Clair',
      description: 'Film adhésif texturé réaliste pour la rénovation de meubles et portes, aspect bois naturel.',
      category: 'Films Adhésifs',
      image: 'assets/film-1.jpg'
    },
    {
      ref: 'FA-202',
      name: 'Film Béton Ciré',
      description: 'Revêtement adhésif architectural aspect béton industriel pour un design moderne.',
      category: 'Films Adhésifs',
      image: 'assets/film-2.jpg',
      tag: 'Tendance'
    }
  ];

  // Le tableau qui sera réellement affiché sur la page (filtré ou non)
  filteredProducts: Product[] = [];

ngOnInit() {
    // On filtre directement pour n'afficher que les parquets au démarrage
    this.setCategory(this.selectedCategory);
  }

  // Fonction appelée quand on clique sur un bouton de catégorie
  setCategory(cat: string) {
    this.selectedCategory = cat;

    if (cat === 'Tous') {
      this.filteredProducts = this.products; // On remet tout
    } else {
      // On filtre pour ne garder que ceux de la catégorie cliquée
      this.filteredProducts = this.products.filter(p => p.category === cat);
    }
  }
}
