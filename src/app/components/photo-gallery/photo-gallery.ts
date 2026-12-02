import { Component, ElementRef, Input, ViewChild, signal } from '@angular/core';
import { GalleryItem } from '../../data/gallery';
@Component({
  selector: 'app-photo-gallery',
  standalone: true,
  templateUrl: './photo-gallery.html',
  styleUrl: './photo-gallery.css',
})
export class PhotoGallery {
  @Input() items: readonly GalleryItem[] = [];
  @ViewChild('viewer', { static: true }) private viewer!: ElementRef<HTMLDialogElement>;
  readonly selected = signal<{ src: string; alt: string; caption: string } | null>(null);
  open(item: GalleryItem, before = false): void {
    this.selected.set({
      src: before ? item.before! : item.image,
      alt: before ? item.title + ' — avant transformation' : item.alt,
      caption: item.title + (item.before ? (before ? ' — Avant' : ' — Après') : ''),
    });
    this.viewer.nativeElement.showModal();
  }
  close(): void { this.viewer.nativeElement.close(); }
  closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.viewer.nativeElement) this.close();
  }
}
