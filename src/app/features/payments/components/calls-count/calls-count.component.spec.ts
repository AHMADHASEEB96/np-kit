import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallsCountComponent } from './calls-count.component';

describe('CallsCountComponent', () => {
  let component: CallsCountComponent;
  let fixture: ComponentFixture<CallsCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CallsCountComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CallsCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
