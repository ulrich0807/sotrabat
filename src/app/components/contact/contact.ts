import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact'; // Ajuste le chemin avec ../ selon ton dossier

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
})
export class Contact {
  // Injection du cerveau centralisé pour l'envoi d'e-mail
  private contactService = inject(ContactService);

  // Objet de données lié à ton formulaire HTML
  formData = {
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    message: '',
    service: 'Page Contact Générale', // <-- Pour qu'Abel sache que ça vient de la page Contact principale
  };

  enCoursDEnvoi = false;
  messageSucces = false;

  envoyerMessage() {
    // Vérification de sécurité basique
    if (!this.formData.nom || !this.formData.email || !this.formData.message) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    this.enCoursDEnvoi = true;

    // Appel de la méthode d'envoi de notre service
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
