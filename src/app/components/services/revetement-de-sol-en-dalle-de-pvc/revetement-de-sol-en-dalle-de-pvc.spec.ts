import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevetementDallePvc } from './revetement-de-sol-en-dalle-de-pvc';

describe('RevetementDallePvc', () => {
  let component: RevetementDallePvc;
  let fixture: ComponentFixture<RevetementDallePvc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      imports: [RevetementDallePvc],
    }).compileComponents();

    fixture = TestBed.createComponent(RevetementDallePvc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
