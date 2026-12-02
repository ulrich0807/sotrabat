import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Realisations } from './components/realisations/realisations';
import { Contact } from './components/contact/contact';
import { APropos } from './components/apropos/apropos';
import { FilmsAdhesifsArchitecturaux } from './components/services/films-adhesifs-architecturaux/films-adhesifs-architecturaux';
import { Parquets } from './components/services/parquets/parquets';
import { Renovation } from './components/services/renovation/renovation';
// N'oublie pas cet import :
import { RevetementDallePvc } from './components/services/revetement-de-sol-en-dalle-de-pvc/revetement-de-sol-en-dalle-de-pvc';
import { Devis } from './components/devis/devis';
import { EtancheiteLiquide } from './components/etancheite-liquide/etancheite-liquide';
import { Catalogue } from './components/catalogue/catalogue';
import { FeuilleDeMarbre } from './components/services/feuille-de-marbre/feuille-de-marbre';

export const routes: Routes = [
  { path: '', component: Home, title: 'Sotrabat | Rénovation à Genève et Vaud' },
  { path: 'accueil', redirectTo: '', pathMatch: 'full' },
  { path: 'renovation', component: Renovation, title: 'Travaux de rénovation | Sotrabat' },
  { path: 'parquets', component: Parquets, title: 'Pose et rénovation de parquet | Sotrabat' },
  { path: 'films-adhesifs-architecturaux', component: FilmsAdhesifsArchitecturaux, title: 'Films adhésifs architecturaux | Sotrabat' },
  { path: 'revetement-de-sol-en-dalle-de-pvc', component: RevetementDallePvc, title: 'Sols et dalles PVC | Sotrabat' },
  { path: 'etancheite-liquide', component: EtancheiteLiquide, title: 'Étanchéité liquide | Sotrabat' },
  { path: 'feuille-de-marbre', component: FeuilleDeMarbre, title: 'Feuilles de marbre naturel | Sotrabat' },
  { path: 'realisations', component: Realisations, title: 'Nos réalisations | Sotrabat' },
  { path: 'contact', component: Contact, title: 'Contact | Sotrabat' },
  { path: 'a-propos', component: APropos, title: 'À propos | Sotrabat' },
  { path: 'catalogue', component: Catalogue, title: 'Nos catalogues | Sotrabat' },
  { path: 'devis', component: Devis, title: 'Demander un devis | Sotrabat' },

  // La route wildcard doit être TOUJOURS en dernier
  { path: '**', redirectTo: '' },
];
