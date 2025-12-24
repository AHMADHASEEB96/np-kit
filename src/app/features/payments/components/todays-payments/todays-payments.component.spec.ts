import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodaysPaymentsComponent } from './todays-payments.component';

describe('TodaysPaymentsComponent', () => {
  let component: TodaysPaymentsComponent;
  let fixture: ComponentFixture<TodaysPaymentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TodaysPaymentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodaysPaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
