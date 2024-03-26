import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CKanbanSolicitudComponent } from './c-kanban-solicitud.component';

describe('CKanbanSolicitudComponent', () => {
  let component: CKanbanSolicitudComponent;
  let fixture: ComponentFixture<CKanbanSolicitudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CKanbanSolicitudComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CKanbanSolicitudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
