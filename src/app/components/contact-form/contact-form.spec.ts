import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NgForm } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  let http: HttpTestingController;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ContactForm], providers: [provideHttpClient(), provideHttpClientTesting()] }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  async function formFixture(email = 'client@example.com') {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const values = { nom: 'Client', prenom: 'Test', email, telephone: '', message: 'Mon projet de rénovation' };
    for (const [name, value] of Object.entries(values)) {
      const input = fixture.nativeElement.querySelector('[name="' + name + '"]') as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    await fixture.whenStable();
    const form = fixture.debugElement.query(By.directive(NgForm)).injector.get(NgForm);
    return { fixture, component: fixture.componentInstance, form };
  }

  it('conserve la saisie et signale un échec HTTP', async () => {
    const { component, form } = await formFixture();
    component.submit(form);
    http.expectOne('/mail.php').flush({}, { status: 500, statusText: 'Server Error' });
    expect(component.status()).toBe('error');
    expect(component.formData.message).toBe('Mon projet de rénovation');
    expect(component.sending()).toBe(false);
  });

  it('ne transforme pas une réponse négative en succès', async () => {
    const { component, form } = await formFixture();
    component.submit(form);
    http.expectOne('/mail.php').flush({ success: false });
    expect(component.status()).toBe('error');
    expect(component.formData.nom).toBe('Client');
  });

  it('empêche le double envoi et vide les champs après confirmation', async () => {
    const { component, form } = await formFixture();
    component.submit(form);
    component.submit(form);
    const requests = http.match('/mail.php');
    expect(requests.length).toBe(1);
    requests[0].flush({ success: true });
    expect(component.status()).toBe('success');
    expect(component.formData.message).toBe('');
  });

  it('bloque un e-mail invalide avant l’envoi', async () => {
    const { component, form } = await formFixture('incorrect');
    component.submit(form);
    http.expectNone('/mail.php');
    expect(component.status()).toBe('error');
  });
});
