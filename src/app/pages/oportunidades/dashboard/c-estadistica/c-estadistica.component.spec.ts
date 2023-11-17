import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CEstadisticaComponent } from './c-estadistica.component';

describe('CEstadisticaComponent', () => {
  let component: CEstadisticaComponent;
  let fixture: ComponentFixture<CEstadisticaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CEstadisticaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CEstadisticaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
