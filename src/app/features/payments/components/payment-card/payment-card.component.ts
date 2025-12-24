import { Component, Input, SimpleChanges } from '@angular/core';
import { Payment } from '../../interfaces/payment';
import { PaymentDetails } from '../../interfaces/payment';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-payment-card',
  templateUrl: './payment-card.component.html',
  styleUrls: [
    './payment-card.component.scss',
    '../../../../shared/shared-styles.scss'
  ]
})
export class PaymentCardComponent {
  paymentDate: Date = new Date()
  paymentDetails:any;
  paymentID?: string;
  @Input() receivedPayment:any;
  constructor(private paymentSrvs : PaymentService) {

    // console.log(this.receivedPayment)
  }
  // ngOnInit(){
    //   this.payment = this.receivedPayment.payment;
    // The data comes from the backend are async, they take time , before that the @input decorator value will be undefnied. so make sure to call or use it's value when just the 
    // data is already received and this by using the ngOnChanges hook which discovers the chagne when it happen
    // }
    ngOnChanges(changes : SimpleChanges) {
      // the received obj is including payment as an obj and paymentID
     const  payment = changes['receivedPayment'].currentValue;
      if(changes['receivedPayment'] && payment) {
        this.paymentDetails = payment.paymentDetails;
        // console.log(new Date(payment.paymentDetails.paymentTime))
        this.paymentID = payment.paymentID;
        // console.log(this.receivedPayment)
}
  }
    getCustomerType() {
    if (!this.paymentDetails || !this.paymentDetails.customerType) {
      return 'R'; // Default value if customerType is not defined
    }
    return this.paymentDetails.customerType == 'mobile' ? 'M' : 'R' ; 
  }

  deletePayment()
 {
  this.paymentSrvs.deletePayment(this.paymentID)
 }

}
