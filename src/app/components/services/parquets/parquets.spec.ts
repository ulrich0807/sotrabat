import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Parquets } from './parquets';

describe('Parquets', () => {
  let component: Parquets;
  let fixture: ComponentFixture<Parquets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Parquets],
    }).compileComponents();

    fixture = TestBed.createComponent(Parquets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
