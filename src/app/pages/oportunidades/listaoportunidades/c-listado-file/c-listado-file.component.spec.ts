import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CListadoFileComponent } from './c-listado-file.component';

describe('CListadoFileComponent', () => {
  let component: CListadoFileComponent;
  let fixture: ComponentFixture<CListadoFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CListadoFileComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CListadoFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
