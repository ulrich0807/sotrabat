import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactForm } from '../../contact-form/contact-form';

@Component({
  selector: 'app-renovation', standalone: true, imports: [ContactForm],
  templateUrl: './renovation.html',
})
export class Renovation {
}
