import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilmsAdhesifsArchitecturaux } from './films-adhesifs-architecturaux';

describe('FilmsAdhesifsArchitecturaux', () => {
  let component: FilmsAdhesifsArchitecturaux;
  let fixture: ComponentFixture<FilmsAdhesifsArchitecturaux>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmsAdhesifsArchitecturaux],
    }).compileComponents();

    fixture = TestBed.createComponent(FilmsAdhesifsArchitecturaux);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
