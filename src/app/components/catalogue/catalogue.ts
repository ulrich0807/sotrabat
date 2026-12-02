import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CATALOGUES } from '../../data/catalogues';
@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './catalogue.html',
})
export class Catalogue {
  readonly categories = ['Tout voir', ...CATALOGUES.map(item => item.category)];
  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap);
  readonly selectedCategory = computed(() => {
    const category = this.params()?.get('categorie');
    return category && this.categories.includes(category) ? category : 'Tout voir';
  });
  readonly filteredCatalogues = computed(() =>
    CATALOGUES.filter(item => this.selectedCategory() === 'Tout voir' || item.category === this.selectedCategory())
  );
}