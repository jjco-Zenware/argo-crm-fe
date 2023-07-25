import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CNotificacionDatoComponent } from './c-notificacion-dato.component';

describe('CNotificacionDatoComponent', () => {
  let component: CNotificacionDatoComponent;
  let fixture: ComponentFixture<CNotificacionDatoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CNotificacionDatoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CNotificacionDatoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
