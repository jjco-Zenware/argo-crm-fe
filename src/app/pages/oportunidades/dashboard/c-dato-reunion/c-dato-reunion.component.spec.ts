import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CDatoReunionComponent } from './c-dato-reunion.component';

describe('CDatoReunionComponent', () => {
  let component: CDatoReunionComponent;
  let fixture: ComponentFixture<CDatoReunionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CDatoReunionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CDatoReunionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
