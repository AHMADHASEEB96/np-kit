import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// Components
import { CallbackCardComponent } from './components/callback-card/callback-card.component';



@NgModule({
  declarations: [CallbackCardComponent],
  imports: [
    CommonModule
  ],
  exports: [CallbackCardComponent]
})
export class CallbacksModule { }
