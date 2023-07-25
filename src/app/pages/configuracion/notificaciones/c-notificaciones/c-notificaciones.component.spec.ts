import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CNotificacionesComponent } from './c-notificaciones.component';

describe('CNotificacionesComponent', () => {
  let component: CNotificacionesComponent;
  let fixture: ComponentFixture<CNotificacionesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CNotificacionesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CNotificacionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
