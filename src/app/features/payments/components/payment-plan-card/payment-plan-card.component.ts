import { Component, Input , SimpleChanges} from '@angular/core'; // not simpleChange
import { Payment } from '../../interfaces/payment';
import { PaymentDetails } from '../../interfaces/payment';
import { PaymentPlan } from '../../interfaces/paymentPlane';
import { PaymentPlanDetails } from '../../interfaces/paymentPlane';
// services
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-payment-plan-card',
  templateUrl: './payment-plan-card.component.html',
  styleUrls: ['./payment-plan-card.component.scss','../../../../shared/shared-styles.scss']
})
export class PaymentPlanCardComponent {
paymentPlanDetails? : any;
paymentPlanID : any;
@Input() receivedPaymentPlan : any;
constructor(private paymentSrvs : PaymentService) {}

ngOnChanges( changes : SimpleChanges) {
  const paymentPlan  = changes['receivedPaymentPlan'].currentValue;
  if (changes['receivedPaymentPlan'] && paymentPlan) {
    this.paymentPlanDetails = paymentPlan.paymentPlanDetails;
    this.paymentPlanID = paymentPlan.paymentPlanID
  }
}

  getCustomerType() {
    if (!this.paymentPlanDetails || !this.paymentPlanDetails.customerType) {
      return 'R'; // Default value if customerType is not defined
    }
    return this.paymentPlanDetails.customerType == 'mobile' ? 'M' : 'R' ; 
  }


deletePaymentPlan () {
  this.paymentSrvs.deletePaymentPlan(this.paymentPlanID)
}

}
