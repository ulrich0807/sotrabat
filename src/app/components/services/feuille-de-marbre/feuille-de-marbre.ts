import { Component } from '@angular/core';
import { ContactForm } from '../../contact-form/contact-form';
import { ServiceIntro } from '../../service-intro/service-intro';
import { PhotoGallery } from '../../photo-gallery/photo-gallery';
import { SERVICE_CONTENT } from '../../../data/service-content';
import { GALLERY } from '../../../data/gallery';
@Component({
  selector: 'app-feuille-de-marbre',
  standalone: true,
  imports: [ContactForm, ServiceIntro, PhotoGallery],
  templateUrl: './feuille-de-marbre.html',
})
export class FeuilleDeMarbre {
  readonly content = SERVICE_CONTENT.marbre;
  readonly photos = GALLERY.filter(item => item.category === 'Feuilles de pierre');
}
