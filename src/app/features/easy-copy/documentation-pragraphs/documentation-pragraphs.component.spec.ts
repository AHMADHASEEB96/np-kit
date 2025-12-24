import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentationParagraphsComponent } from './documentation-pragraphs.component';

describe('DocumentationParagraphsComponent', () => {
  let component: DocumentationParagraphsComponent;
  let fixture: ComponentFixture<DocumentationParagraphsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DocumentationParagraphsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentationParagraphsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
