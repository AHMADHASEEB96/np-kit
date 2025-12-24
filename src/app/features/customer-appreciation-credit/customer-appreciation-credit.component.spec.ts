import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerAppreciationCreditComponent } from './customer-appreciation-credit.component';

describe('CustomerAppreciationCreditComponent', () => {
  let component: CustomerAppreciationCreditComponent;
  let fixture: ComponentFixture<CustomerAppreciationCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerAppreciationCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerAppreciationCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
