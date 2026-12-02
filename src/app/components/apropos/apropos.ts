import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-apropos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './apropos.html',
})
export class APropos {
  readonly values = [
    { title: 'Un savoir-faire artisanal', text: 'Des gestes précis et des finitions soignées pour chaque projet.' },
    { title: 'Le respect de vos choix', text: 'Vos attentes, vos matériaux et votre style guident notre intervention.' },
    { title: 'La réactivité', text: 'Une communication claire et une organisation adaptée à vos besoins.' },
    { title: 'La propreté du chantier', text: 'Un espace de travail protégé et laissé propre à la fin de notre intervention.' },
  ];
  readonly services = [
    { title: 'Rénovation, plâtrerie et peinture', path: '/renovation' },
    { title: 'Pose et rénovation de parquet', path: '/parquets' },
    { title: 'Films adhésifs architecturaux', path: '/films-adhesifs-architecturaux' },
    { title: 'Revêtement de sol en dalles PVC', path: '/revetement-de-sol-en-dalle-de-pvc' },
    { title: 'Feuilles de marbre', path: '/feuille-de-marbre' },
    { title: 'Étanchéité liquide', path: '/etancheite-liquide' },
  ];
}
