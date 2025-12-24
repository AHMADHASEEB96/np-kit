import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
// services 
import { PaymentService } from '../../services/payment.service';
import { SetOfCalls } from '../../interfaces/setOfCalls';
import { SetOfCallsDetails } from '../../interfaces/setOfCalls';

@Component({
  selector: 'app-calls-count',
  templateUrl: './calls-count.component.html',
  styleUrl: './calls-count.component.scss'
})
export class CallsCountComponent {

  setOfCalls? : SetOfCalls[];
  constructor(private PaymentSrvs : PaymentService) {
  }

  isCallsCountFormInvalid(todaysCallsForm : NgForm) {
    return todaysCallsForm.invalid;
      }
    
      submitCallsCount (callsCountForm: NgForm) {
    console.log(callsCountForm.value);
    const formValues = callsCountForm.value;
    // first get all the dates to check if this one already exists 
    // this.getSetOfCalls()
    this.PaymentSrvs.getdaysCalls().subscribe({
      next : setOfCalls => {
        if(setOfCalls) {

          this.setOfCalls =  setOfCalls as SetOfCalls[]
          const isThisDaysExist = setOfCalls.some(set => {
  set.setOfCallsDetails.dateOfCalls === formValues.dateOfCalls;
})
console.log(isThisDaysExist)
        }
      }
    })
    console.log(this.setOfCalls)

    this.PaymentSrvs.storeTodaysCalls(callsCountForm.value);
    callsCountForm.reset()
    
      }

      ngOnInit() {
       
      }

     /*  getSetOfCalls()   {
        this.PaymentSrvs.getdaysCalls().subscribe({
          next : setOfCalls => {
            this.setOfCalls =  setOfCalls as SetOfCalls[]
            console.log(setOfCalls)
          }
        })
      } */

}
