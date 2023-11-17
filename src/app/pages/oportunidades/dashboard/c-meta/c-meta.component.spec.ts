import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CMetaComponent } from './c-meta.component';

describe('CMetaComponent', () => {
  let component: CMetaComponent;
  let fixture: ComponentFixture<CMetaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CMetaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CMetaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
