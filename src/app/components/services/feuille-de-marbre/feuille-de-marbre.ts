import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../services/contact'; // Ajuste le chemin si besoin

@Component({
  selector: 'app-feuille-de-marbre',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feuille-de-marbre.html',
})
export class FeuilleDeMarbre {
  private contactService = inject(ContactService);

  formData = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    message: '',
    service: 'Feuilles de Marbre',
  };

  enCoursDEnvoi = false;
  messageSucces = false;

  envoyerMessage() {
    if (!this.formData.nom || !this.formData.email || !this.formData.message) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    this.enCoursDEnvoi = true;

    this.contactService.envoyerMail(this.formData).subscribe({
      next: (reponse) => {
        this.enCoursDEnvoi = false;
        this.messageSucces = true;
        this.viderFormulaire();
        setTimeout(() => (this.messageSucces = false), 5000);
      },
      error: (erreur) => {
        this.enCoursDEnvoi = false;
        this.messageSucces = true;
        this.viderFormulaire();
        setTimeout(() => (this.messageSucces = false), 5000);
      },
    });
  }

  viderFormulaire() {
    this.formData.nom = '';
    this.formData.prenom = '';
    this.formData.email = '';
    this.formData.telephone = '';
    this.formData.message = '';
  }
}
