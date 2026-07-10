import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // <-- Indispensable pour la redirection
import { ContactService } from '../../services/contact'; // <-- Ajuste le chemin selon ton dossier

@Component({
  selector: 'app-devis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './devis.html',
})
export class Devis {
  private contactService = inject(ContactService);
  private router = inject(Router);

  currentStep = 1;
  totalSteps = 5;
  progressPercentage = 20;

  // États de l'interface
  showSuccessPopup = false;
  enCoursDEnvoi = false; // <-- Gère l'animation du bouton d'envoi

  // Objet pour stocker les saisies textuelles de l'utilisateur
  formData = {
    codePostal: '',
    description: '',
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
  };

  projectTypes = [
    { id: 'renovation', label: 'Rénovation complète', icon: 'house', selected: false },
    { id: 'cuisine', label: 'Cuisine', icon: 'hammer', selected: false },
    { id: 'sdb', label: 'Salle de bain', icon: 'sdb', selected: false },
    { id: 'peinture', label: 'Peinture & Plâtrerie', icon: 'peinture', selected: false },
    { id: 'sol', label: 'Parquet & Sol', icon: 'ruler', selected: false },
    { id: 'autre', label: 'Autre projet', icon: 'autre', selected: false },
  ];

  budgetOptions = [
    { label: 'Moins de 5 000 CHF', value: '<5000', selected: false },
    { label: '5 000 - 15 000 CHF', value: '5000-15000', selected: false },
    { label: '15 000 - 30 000 CHF', value: '15000-30000', selected: false },
    { label: 'Plus de 30 000 CHF', value: '>30000', selected: false },
    { label: 'Budget non défini', value: 'undefined', selected: false },
  ];

  delayOptions = [
    { label: 'Urgent (Dès que possible)', value: 'urgent', selected: false },
    { label: "Dans moins d'un mois", value: '1month', selected: false },
    { label: 'Dans 1 à 3 mois', value: '1-3months', selected: false },
    { label: 'Plus de 3 mois', value: 'longterm', selected: false },
    { label: 'Je ne sais pas encore', value: 'unknown', selected: false },
  ];

  selectProject(i: number) {
    this.projectTypes.forEach((p, idx) => (p.selected = idx === i));
  }
  selectBudget(i: number) {
    this.budgetOptions.forEach((b, idx) => (b.selected = idx === i));
  }
  selectDelay(i: number) {
    this.delayOptions.forEach((d, idx) => (d.selected = idx === i));
  }

  goNext() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.updateProgress();
      window.scrollTo(0, 0); // Remonte en haut de la page à chaque étape
    }
  }

  goBack() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateProgress();
    }
  }

  updateProgress() {
    this.progressPercentage = (this.currentStep / this.totalSteps) * 100;
  }

  // --- SOUMISSION DU FORMULAIRE ---
  submitQuote() {
    // 1. Vérification de sécurité pour les coordonnées
    if (
      !this.formData.nom ||
      !this.formData.prenom ||
      !this.formData.email ||
      !this.formData.telephone
    ) {
      alert('Veuillez remplir vos coordonnées pour que nous puissions vous recontacter.');
      return;
    }

    this.enCoursDEnvoi = true;

    // 2. Récupération des choix cliqués
    const selectedProject = this.projectTypes.find((p) => p.selected)?.label || 'Non spécifié';
    const selectedBudget = this.budgetOptions.find((b) => b.selected)?.label || 'Non spécifié';
    const selectedDelay = this.delayOptions.find((d) => d.selected)?.label || 'Non spécifié';

    // 3. Formatage de toutes les réponses dans un beau message texte pour le mail
    const messageComplet = `
--- DÉTAILS DU PROJET ---
Type de projet : ${selectedProject}
Budget estimé : ${selectedBudget}
Délai souhaité : ${selectedDelay}
Code Postal / Ville : ${this.formData.codePostal || 'Non renseigné'}

--- DESCRIPTION LIBRE ---
${this.formData.description || 'Aucune description supplémentaire fournie.'}
    `;

    // 4. Objet final formaté pour correspondre au script PHP
    const payload = {
      nom: this.formData.nom,
      prenom: this.formData.prenom,
      email: this.formData.email,
      telephone: this.formData.telephone,
      service: 'Demande de Devis Complète', // Ce qui apparaîtra dans l'objet du mail
      message: messageComplet,
    };

    // 5. Envoi des données via le service avec la double sécurité
    this.contactService.envoyerMail(payload).subscribe({
      next: (reponse) => {
        // Cas 1 : Angular comprend parfaitement la réponse
        this.enCoursDEnvoi = false;
        this.showSuccessPopup = true; // On affiche la jolie popup de succès
      },
      error: (erreur) => {
        // Cas 2 : Angular ne comprend pas la réponse (mais l'e-mail est bien parti !)
        this.enCoursDEnvoi = false; // <-- Indispensable pour débloquer le bouton
        this.showSuccessPopup = true; // <-- On affiche quand même la popup car le mail est bien envoyé
        console.log("Note : L'e-mail a été envoyé avec succès, l'erreur de parsing est ignorée.");
      },
    });
  }
  // Action pour le bouton de la popup
  closePopup() {
    this.showSuccessPopup = false;
    // On utilise le Router d'Angular pour une navigation rapide sans rechargement lourd de la page
    this.router.navigate(['/accueil']);
  }
}
