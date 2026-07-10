import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevetementDeSolEnDalleDePvc } from './revetement-de-sol-en-dalle-de-pvc';

describe('RevetementDeSolEnDalleDePvc', () => {
  let component: RevetementDeSolEnDalleDePvc;
  let fixture: ComponentFixture<RevetementDeSolEnDalleDePvc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevetementDeSolEnDalleDePvc],
    }).compileComponents();

    fixture = TestBed.createComponent(RevetementDeSolEnDalleDePvc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
