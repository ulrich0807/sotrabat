import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root', // Ce service est disponible partout dans l'application
})
export class ContactService {
  private http = inject(HttpClient);

  // L'URL de ton script PHP
  private urlApi = 'https://sotrabat.ch/mail.php';

  // Fonction unique pour envoyer les données
  envoyerMail(formData: any): Observable<any> {
    return this.http.post(this.urlApi, formData);
  }
}
