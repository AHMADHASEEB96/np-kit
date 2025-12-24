import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentationParagraphsComponent } from './documentation-pragraphs/documentation-pragraphs.component';
import { EasyCopyHomeComponent } from './easy-copy-home/easy-copy-home.component';



@NgModule({
  declarations: [
    DocumentationParagraphsComponent,
    EasyCopyHomeComponent
  ],
  imports: [
    CommonModule
  ]
  ,
  exports : [DocumentationParagraphsComponent]
})
export class EasyCopyModule { }
