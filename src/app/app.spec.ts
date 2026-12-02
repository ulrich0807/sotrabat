import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] }).compileComponents();
  });
  it('affiche les six prestations dans le pied de page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const footer = fixture.nativeElement.querySelector('footer') as HTMLElement;
    expect(footer.querySelector('a[href="/feuille-de-marbre"]')).toBeTruthy();
    expect(footer.querySelector('a[href="/etancheite-liquide"]')).toBeTruthy();
    expect(footer.querySelector('a[href="/#services"]')).toBeTruthy();
    expect(footer.querySelector('a[href="#"]')).toBeNull();
  });
});
