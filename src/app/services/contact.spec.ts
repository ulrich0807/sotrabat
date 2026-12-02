import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ContactService } from './contact';
describe('ContactService', () => {
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  it('envoie un POST JSON au point de contact du même site', () => {
    let success = false;
    TestBed.inject(ContactService).envoyerMail({ nom: 'Test', prenom: 'Client', email: 'client@example.com', telephone: '', message: 'Un projet', service: 'Parquets' }).subscribe(response => success = response.success);
    const request = http.expectOne('/mail.php');
    expect(request.request.method).toBe('POST');
    expect(request.request.body.service).toBe('Parquets');
    request.flush({ success: true });
    expect(success).toBe(true);
  });
});
