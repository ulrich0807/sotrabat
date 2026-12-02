import { Component } from '@angular/core';
import { ContactForm } from '../../contact-form/contact-form';
import { ServiceIntro } from '../../service-intro/service-intro';
import { PhotoGallery } from '../../photo-gallery/photo-gallery';
import { SERVICE_CONTENT } from '../../../data/service-content';
import { GALLERY } from '../../../data/gallery';
@Component({
  selector: 'app-films-adhesifs-architecturaux',
  standalone: true,
  imports: [ContactForm, ServiceIntro, PhotoGallery],
  templateUrl: './films-adhesifs-architecturaux.html',
})
export class FilmsAdhesifsArchitecturaux {
  readonly content = SERVICE_CONTENT.films;
  readonly photos = GALLERY.filter(item => item.category === 'Films adhésifs');
}
