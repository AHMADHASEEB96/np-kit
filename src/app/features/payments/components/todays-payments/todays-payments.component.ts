import { Component, OnInit } from '@angular/core';

// services 
import { PaymentService } from '../../services/payment.service';
// INterfaces 
import { PaymentPlan } from '../../interfaces/paymentPlane';
import { PaymentPlanDetails } from '../../interfaces/paymentPlane';
import { Payment } from '../../interfaces/payment';

@Component({
  selector: 'app-todays-payments',
  templateUrl: './todays-payments.component.html',
  styleUrl: './todays-payments.component.scss'
})
export class TodaysPaymentsComponent implements OnInit {
  payments?:Payment[]
  paymentPlans : any;
  totalPaymntsAmount : number = 0;
  paymentsCount : number = 0;
  mobilePmtsCount: number = 0;
  residentialPmtsCount: number = 0;
  paymentPlansCount : number = 0;
  isPaymentsDataReceived : boolean = false;
  isPPDataReceived : boolean = false;
  today = new Date()
  todaysDate = new Date(this.today.getFullYear(),this.today.getMonth(),this.today.getDate()) // new Date() only not working as expected
  filterType : string = 'todays'

  constructor(private paymentSrvs: PaymentService) {

  }

  ngOnInit() {


  this.getTodaysCollections() 


}

getTodaysCollections () {
  this.paymentSrvs.getPaymentsByDate(this.todaysDate).subscribe({
    next : payments => {
      if (payments) { // !1
        console.log(payments, 'todays payment ')
        this.payments = payments;
        this.paymentsCount = payments.length;
        this.mobilePmtsCount = payments.filter(pmt => pmt.paymentDetails.customerType === 'mobile').length;
        this.residentialPmtsCount = payments.filter(pmt => pmt.paymentDetails.customerType === 'residential').length
        // get Total amount
        this.isPaymentsDataReceived = true;
        this.getPaymentsAmount(payments)
      }
    }
  })
  //
  this.paymentSrvs.getPaymentPlansByDate(this.todaysDate).subscribe({
    next : ((paymentPlans) => {
      if(paymentPlans ) {
        
        this.paymentPlans = paymentPlans;
        this.paymentPlansCount = paymentPlans.length;
        this.isPPDataReceived = true;
      }
    }),
  })
}

getAllCollections() {
  this.paymentSrvs.getPayments().subscribe(payments => {
    console.log(payments)
    this.payments = payments;
    this.paymentsCount = payments.length;
    this.getPaymentsAmount(payments)
    this.isPaymentsDataReceived = true;
  }) 
  // get todays payments
   
      
      // get the payment plans 
      this.paymentSrvs.getPaymentPlans().subscribe({
        next : ((paymentPlans) => {
          if(paymentPlans ) {
            this.paymentPlans = paymentPlans;
            this.paymentPlansCount = paymentPlans.length;
            this.isPPDataReceived = true;
        }
      }),
    }
    ) 
}

getPaymentsAmount (payments : Payment[])
{
  let total = 0; 
  payments.forEach(payment => {
    total +=  payment.paymentDetails.paymentAmount;
  })
  this.totalPaymntsAmount = total;
  // Do not directlry add to totalPaymntsAmount cause this way each time you get the payments it will increase the value by the totla, instead each time the getPaymentsAmount method is 
  //callled the amount must be reset
}

}


/* 
!1
will inter the statement's body even if payments is an empty array while payments.length means only if there are payments, which is not the logic , because I want to 
show a message if the array is empty that will require intering the if's body to assign the empy array to the payments array
*/