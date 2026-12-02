import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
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
  private destroyRef = inject(DestroyRef);
  readonly errorMessage = signal('');

  currentStep = 1;
  totalSteps = 5;
  progressPercentage = 20;

  // États de l'interface
  showSuccessPopup = signal(false);
  enCoursDEnvoi = signal(false);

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
    this.errorMessage.set('');
    const choices = this.currentStep === 1 ? this.projectTypes : this.currentStep === 2 ? this.budgetOptions : this.currentStep === 3 ? this.delayOptions : null;
    if (choices && !choices.some(option => option.selected)) {
      this.errorMessage.set('Veuillez sélectionner une option pour continuer.');
      return;
    }
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.updateProgress();
      window.scrollTo(0, 0); // Remonte en haut de la page à chaque étape
    }
  }

  goBack() {
    this.errorMessage.set('');
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateProgress();
    }
  }

  updateProgress() {
    this.progressPercentage = (this.currentStep / this.totalSteps) * 100;
  }

  submitQuote(): void {
    if (this.enCoursDEnvoi()) return;
    this.errorMessage.set('');
    const email = this.formData.email.trim();
    if (!this.formData.nom.trim() || !this.formData.prenom.trim() || !email || !this.formData.telephone.trim() || Validators.email(new FormControl(email))) {
      this.errorMessage.set('Veuillez compléter vos coordonnées et saisir une adresse e-mail valide.');
      return;
    }
    if (!this.projectTypes.some(item => item.selected) || !this.budgetOptions.some(item => item.selected) || !this.delayOptions.some(item => item.selected)) {
      this.errorMessage.set('Veuillez compléter le type de projet, le budget et le délai souhaité.');
      return;
    }
    const message = [
      '--- DÉTAILS DU PROJET ---',
      'Type de projet : ' + this.projectTypes.find(item => item.selected)!.label,
      'Budget estimé : ' + this.budgetOptions.find(item => item.selected)!.label,
      'Délai souhaité : ' + this.delayOptions.find(item => item.selected)!.label,
      'Code postal / Ville : ' + (this.formData.codePostal.trim() || 'Non renseigné'),
      '',
      '--- DESCRIPTION LIBRE ---',
      this.formData.description.trim() || 'Aucune description supplémentaire fournie.',
    ].join('\n');
    this.enCoursDEnvoi.set(true);
    this.contactService.envoyerMail({
      nom: this.formData.nom.trim(),
      prenom: this.formData.prenom.trim(),
      email,
      telephone: this.formData.telephone.trim(),
      service: 'Demande de devis complète',
      message,
    }).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.enCoursDEnvoi.set(false)),
    ).subscribe({
      next: response => {
        if (response.success === true) this.showSuccessPopup.set(true);
        else this.showSendError();
      },
      error: () => this.showSendError(),
    });
  }

  private showSendError(): void {
    this.errorMessage.set('Votre demande n’a pas pu être envoyée. Vos réponses sont conservées. Réessayez ou appelez-nous au +41 77 947 64 70.');
  }

  closePopup(): void {
    this.showSuccessPopup.set(false);
    this.router.navigate(['/']);
  }
}
