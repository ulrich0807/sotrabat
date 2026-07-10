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
  { path: '', component: Home },
  { path: 'renovation', component: Renovation },
  { path: 'parquets', component: Parquets },
  { path: 'films-adhesifs-architecturaux', component: FilmsAdhesifsArchitecturaux },
  { path: 'revetement-de-sol-en-dalle-de-pvc', component: RevetementDallePvc },
  { path: 'etancheite-liquide', component: EtancheiteLiquide },
  { path: 'feuille-de-marbre', component: FeuilleDeMarbre },
  { path: 'realisations', component: Realisations },
  { path: 'contact', component: Contact },
  { path: 'a-propos', component: APropos },
  { path: 'catalogue', component: Catalogue },
  { path: 'devis', component: Devis },

  // La route wildcard doit être TOUJOURS en dernier
  { path: '**', redirectTo: '' },
];
