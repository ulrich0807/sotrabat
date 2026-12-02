import { Component } from '@angular/core';
import { ContactForm } from '../../contact-form/contact-form';
import { ServiceIntro } from '../../service-intro/service-intro';
import { PhotoGallery } from '../../photo-gallery/photo-gallery';
import { SERVICE_CONTENT } from '../../../data/service-content';
import { GALLERY } from '../../../data/gallery';
@Component({
  selector: 'app-revetement-de-sol-en-dalle-de-pvc',
  standalone: true,
  imports: [ContactForm, ServiceIntro, PhotoGallery],
  templateUrl: './revetement-de-sol-en-dalle-de-pvc.html',
})
export class RevetementDallePvc {
  readonly content = SERVICE_CONTENT.pvc;
  readonly photos = GALLERY.filter(item => item.category === 'Sols PVC');
}
