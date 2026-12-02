import { Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { ContactService } from '../../services/contact';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  @Input() service = 'Contact général';
  @Input() dark = false;
  private readonly contactService = inject(ContactService);
  private readonly destroyRef = inject(DestroyRef);
  readonly sending = signal(false);
  readonly status = signal<'idle' | 'success' | 'error'>('idle');
  readonly errorMessage = signal('');
  formData = { prenom: '', nom: '', email: '', telephone: '', message: '' };

  submit(form: NgForm): void {
    if (this.sending()) return;
    this.status.set('idle');
    if (form.invalid || !this.formData.nom.trim() || !this.formData.prenom.trim() || !this.formData.message.trim()) {
      form.control.markAllAsTouched();
      this.errorMessage.set('Veuillez compléter les champs obligatoires et saisir une adresse e-mail valide.');
      this.status.set('error');
      return;
    }
    this.sending.set(true);
    const payload = Object.fromEntries(Object.entries(this.formData).map(([key, value]) => [key, value.trim()]));
    this.contactService.envoyerMail({ ...this.formData, ...payload, service: this.service })
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.sending.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success !== true) { this.showError(); return; }
          this.status.set('success');
          form.resetForm({ prenom: '', nom: '', email: '', telephone: '', message: '' });
        },
        error: () => this.showError(),
      });
  }

  private showError(): void {
    this.errorMessage.set('Votre demande n’a pas pu être envoyée. Vos informations sont conservées : réessayez ou appelez-nous au +41 77 947 64 70.');
    this.status.set('error');
  }
}
