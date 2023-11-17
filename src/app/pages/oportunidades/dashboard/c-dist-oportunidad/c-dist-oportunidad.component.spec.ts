import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CDistOportunidadComponent } from './c-dist-oportunidad.component';

describe('CDistOportunidadComponent', () => {
  let component: CDistOportunidadComponent;
  let fixture: ComponentFixture<CDistOportunidadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CDistOportunidadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CDistOportunidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
