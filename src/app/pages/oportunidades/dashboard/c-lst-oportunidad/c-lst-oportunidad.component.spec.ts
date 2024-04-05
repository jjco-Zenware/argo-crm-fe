import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CLstOportunidadComponent } from './c-lst-oportunidad.component';

describe('CLstOportunidadComponent', () => {
  let component: CLstOportunidadComponent;
  let fixture: ComponentFixture<CLstOportunidadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CLstOportunidadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CLstOportunidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
