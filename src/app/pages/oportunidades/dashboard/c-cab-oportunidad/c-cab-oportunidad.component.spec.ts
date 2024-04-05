import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CCabOportunidadComponent } from './c-cab-oportunidad.component';

describe('CCabOportunidadComponent', () => {
  let component: CCabOportunidadComponent;
  let fixture: ComponentFixture<CCabOportunidadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CCabOportunidadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CCabOportunidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
