import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EasyCopyHomeComponent } from './easy-copy-home.component';

describe('HomeComponent', () => {
  let component: EasyCopyHomeComponent;
  let fixture: ComponentFixture<EasyCopyHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EasyCopyHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EasyCopyHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
