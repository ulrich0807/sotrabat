import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GALLERY, GALLERY_CATEGORIES } from '../../data/gallery';
import { PhotoGallery } from '../photo-gallery/photo-gallery';
@Component({
  selector: 'app-realisations',
  standalone: true,
  imports: [PhotoGallery, RouterLink],
  templateUrl: './realisations.html',
})
export class Realisations {
  readonly categories = ['Tout voir', ...GALLERY_CATEGORIES];
  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly selectedCategory = computed(() => {
    const category = this.params()?.get('categorie');
    return category && this.categories.includes(category) ? category : 'Tout voir';
  });
  readonly filteredItems = computed(() =>
    GALLERY.filter(item => this.selectedCategory() === 'Tout voir' || item.category === this.selectedCategory())
  );
}