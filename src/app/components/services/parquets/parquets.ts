import { Component } from '@angular/core';
import { ContactForm } from '../../contact-form/contact-form';
import { ServiceIntro } from '../../service-intro/service-intro';
import { PhotoGallery } from '../../photo-gallery/photo-gallery';
import { SERVICE_CONTENT } from '../../../data/service-content';
import { GALLERY } from '../../../data/gallery';
@Component({
  selector: 'app-parquets',
  standalone: true,
  imports: [ContactForm, ServiceIntro, PhotoGallery],
  templateUrl: './parquets.html',
})
export class Parquets {
  readonly content = SERVICE_CONTENT.parquets;
  readonly photos = GALLERY.filter(item => item.category === 'Parquets');
}
