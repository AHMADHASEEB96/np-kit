import { Component } from '@angular/core';

@Component({
  selector: 'app-callback-card',
  templateUrl: './callback-card.component.html',
  styleUrl: './callback-card.component.scss'
})
export class CallbackCardComponent {
  callbackDate: Date = new Date()

}
