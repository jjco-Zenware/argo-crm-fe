import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CReunionComponent } from './c-reunion.component';

describe('CReunionComponent', () => {
  let component: CReunionComponent;
  let fixture: ComponentFixture<CReunionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CReunionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CReunionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
