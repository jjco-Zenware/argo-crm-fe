import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CTareaComponent } from './c-tarea.component';

describe('CTareaComponent', () => {
  let component: CTareaComponent;
  let fixture: ComponentFixture<CTareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CTareaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CTareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
