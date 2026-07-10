import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-etancheite-liquide',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './etancheite-liquide.html',
})
export class EtancheiteLiquide {
  onSubmit(event: Event) {
    event.preventDefault();
    console.log('Formulaire Étanchéité Liquide soumis');
  }
}
