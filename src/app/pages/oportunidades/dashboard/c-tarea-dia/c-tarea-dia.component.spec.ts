import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CTareaDiaComponent } from './c-tarea-dia.component';

describe('CTareaDiaComponent', () => {
  let component: CTareaDiaComponent;
  let fixture: ComponentFixture<CTareaDiaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CTareaDiaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CTareaDiaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
