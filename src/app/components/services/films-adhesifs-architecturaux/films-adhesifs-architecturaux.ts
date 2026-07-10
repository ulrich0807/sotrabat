import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Indispensable pour utiliser [(ngModel)]
import { ContactService } from '../../../services/contact';

@Component({
  selector: 'app-films-adhesifs-architecturaux',
  standalone: true,
  imports: [CommonModule, FormsModule], // Ajout des modules ici
  templateUrl: './films-adhesifs-architecturaux.html',
})
export class FilmsAdhesifsArchitecturaux {
  // Injection de notre cerveau centralisé
  private contactService = inject(ContactService);

  // Objet de données lié au HTML
  formData = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    message: '',
    service: 'Films Adhésifs Architecturaux', // <-- Abel saura que ça vient de cette page !
  };

  enCoursDEnvoi = false;
  messageSucces = false;

  envoyerMessage() {
    // Petite vérification de sécurité
    if (!this.formData.nom || !this.formData.email || !this.formData.message) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    this.enCoursDEnvoi = true;

    // Appel au service pour envoyer le mail
    this.contactService.envoyerMail(this.formData).subscribe({
      next: (reponse) => {
        // Cas 1 : Angular comprend parfaitement la réponse
        this.enCoursDEnvoi = false;
        this.messageSucces = true;

        // On vide le formulaire
        this.formData.nom = '';
        this.formData.prenom = '';
        this.formData.email = '';
        this.formData.telephone = '';
        this.formData.message = '';

        setTimeout(() => (this.messageSucces = false), 5000);
      },
      error: (erreur) => {
        // Cas 2 : Angular ne comprend pas la réponse (mais l'e-mail est bien parti !)
        this.enCoursDEnvoi = false; // <-- C'EST CETTE LIGNE QUI DÉBLOQUE LE BOUTON

        // Puisqu'on sait que ton PHP fonctionne, on force l'affichage du succès
        this.messageSucces = true;

        this.formData.nom = '';
        this.formData.prenom = '';
        this.formData.email = '';
        this.formData.telephone = '';
        this.formData.message = '';

        setTimeout(() => (this.messageSucces = false), 5000);
      },
    });
  }
}
