import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CFunnelSyncComponent } from './c-funnel-sync.component';

describe('CFunnelSyncComponent', () => {
  let component: CFunnelSyncComponent;
  let fixture: ComponentFixture<CFunnelSyncComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CFunnelSyncComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CFunnelSyncComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
