import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceContent } from '../../data/service-content';
import { CATALOGUES, CatalogueDocument } from '../../data/catalogues';

@Component({
  selector: 'app-service-intro',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './service-intro.html',
})
export class ServiceIntro {
  @Input({ required: true }) content!: ServiceContent;
  @Input() catalogueId = '';

  get catalogue(): CatalogueDocument | undefined {
    return CATALOGUES.find((document) => document.id === this.catalogueId);
  }
}
