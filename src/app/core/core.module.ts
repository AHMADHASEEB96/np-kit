import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { NavigatorComponent } from './components/navigator/navigator.component';



@NgModule({
  declarations: [
    HeaderComponent,
    NavigatorComponent
  ],
  imports: [
    CommonModule
  ],
  exports : [HeaderComponent, NavigatorComponent]
})
export class CoreModule { }
