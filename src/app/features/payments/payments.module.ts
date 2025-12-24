// Generic modules
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
//Custom moduels 
//Components
import { PaymentCardComponent } from './components/payment-card/payment-card.component';
import { SavePaymentComponent } from './components/save-payment/save-payment.component';
import { TodaysPaymentsComponent } from './components/todays-payments/todays-payments.component';
import { CallsCountComponent } from './components/calls-count/calls-count.component';
import { PaymentPlanCardComponent } from './components/payment-plan-card/payment-plan-card.component';



@NgModule({
  declarations: [
 
    PaymentCardComponent,SavePaymentComponent, TodaysPaymentsComponent, CallsCountComponent, PaymentPlanCardComponent],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    SharedModule
  ],
  exports : [PaymentCardComponent,SavePaymentComponent,TodaysPaymentsComponent, CallsCountComponent]
})
export class PaymentsModule { }
