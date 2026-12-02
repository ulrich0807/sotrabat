import { Component } from '@angular/core';
import { GALLERY_CATEGORIES } from '../../data/gallery';
import { CATALOGUES } from '../../data/catalogues';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly sections = [
    { label: 'RÉALISATIONS', path: '/realisations', categories: GALLERY_CATEGORIES },
    { label: 'CATALOGUE', path: '/catalogue', categories: CATALOGUES.map(item => item.category) },
  ];
  expanded = '';

  toggleSection(path: string) {
    this.expanded = this.expanded === path ? '' : path;
  }

  // Gère l'état d'ouverture du menu mobile
  isMobileMenuOpen = false;

  toggleMobileMenu() {
    this.expanded = '';
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.expanded = '';
    this.isMobileMenuOpen = false;
  }
}
