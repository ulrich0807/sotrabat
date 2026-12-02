import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Devis } from './devis';
describe('Devis', () => {
  let component: Devis;
  let http: HttpTestingController;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Devis], providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    component = TestBed.createComponent(Devis).componentInstance;
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  function complete(): void {
    component.selectProject(0); component.selectBudget(0); component.selectDelay(0);
    component.formData = { nom: 'Client', prenom: 'Test', email: 'client@example.com', telephone: '+41 77 000 00 00', codePostal: 'Genève', description: 'Mon projet' };
  }
  it('bloque le passage à la suite tant qu’aucun projet n’est sélectionné', () => {
    component.goNext();
    expect(component.currentStep).toBe(1);
    expect(component.errorMessage()).toContain('sélectionner');
  });
  it('conserve les réponses et affiche une erreur si le serveur échoue', () => {
    complete();
    component.submitQuote();
    http.expectOne('/mail.php').flush({}, { status: 500, statusText: 'Server Error' });
    expect(component.showSuccessPopup()).toBe(false);
    expect(component.errorMessage()).toContain('conservées');
    expect(component.formData.description).toBe('Mon projet');
    expect(component.enCoursDEnvoi()).toBe(false);
  });
  it('refuse une adresse e-mail invalide sans envoyer de requête', () => {
    complete(); component.formData.email = 'incorrect';
    component.submitQuote();
    http.expectNone('/mail.php');
    expect(component.errorMessage()).toContain('e-mail valide');
  });
  it('annonce le succès seulement après confirmation du serveur', () => {
    complete(); component.submitQuote();
    expect(component.showSuccessPopup()).toBe(false);
    http.expectOne('/mail.php').flush({ success: true });
    expect(component.showSuccessPopup()).toBe(true);
  });
});
