import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallbackCardComponent } from './callback-card.component';

describe('CallbackCardComponent', () => {
  let component: CallbackCardComponent;
  let fixture: ComponentFixture<CallbackCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CallbackCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CallbackCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
