import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactPayload {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  message: string;
  service: string;
}

export interface ContactResponse { success: boolean; }

@Injectable({
  providedIn: 'root', // Ce service est disponible partout dans l'application
})
export class ContactService {
  private http = inject(HttpClient);

  // L'URL de ton script PHP
  private urlApi = '/mail.php';

  // Fonction unique pour envoyer les données
  envoyerMail(formData: ContactPayload): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(this.urlApi, formData);
  }
}
