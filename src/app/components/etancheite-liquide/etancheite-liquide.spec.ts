import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtancheiteLiquide } from './etancheite-liquide';

describe('EtancheiteLiquide', () => {
  let component: EtancheiteLiquide;
  let fixture: ComponentFixture<EtancheiteLiquide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      imports: [EtancheiteLiquide],
    }).compileComponents();

    fixture = TestBed.createComponent(EtancheiteLiquide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
