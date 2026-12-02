import { Component } from '@angular/core';
import { ContactForm } from '../contact-form/contact-form';
import { ServiceIntro } from '../service-intro/service-intro';
import { PhotoGallery } from '../photo-gallery/photo-gallery';
import { SERVICE_CONTENT } from '../../data/service-content';
import { GALLERY } from '../../data/gallery';
@Component({
  selector: 'app-etancheite-liquide',
  standalone: true,
  imports: [ContactForm, ServiceIntro, PhotoGallery],
  templateUrl: './etancheite-liquide.html',
})
export class EtancheiteLiquide {
  readonly content = SERVICE_CONTENT.etancheite;
  readonly photos = GALLERY.filter(item => item.category === 'Étanchéité');
}
