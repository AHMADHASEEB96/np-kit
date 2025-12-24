import { Component } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
// services 
import { PaymentService } from '../../services/payment.service';
//interfaces
import { customerType } from '../../interfaces/customerType';
import { paymentType } from '../../interfaces/paymentType';
import { paymentMethod } from '../../interfaces/paymentMethod';
import { PaymentDetails } from '../../interfaces/payment';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import 'moment-timezone';




@Component({
  selector: 'app-save-payment',
  templateUrl: './save-payment.component.html',
  styleUrl: './save-payment.component.scss'
})
export class SavePaymentComponent {
  paymentForm:FormGroup;
  
  cusotmerTypes : customerType[] = [
    {type: 'mobile', icon: 'fa-solid fa-mobile'},
    {type: 'residential', icon: 'fa-solid fa-house-signal'}
  ]
  paymentTypes : paymentType[] = [
    {name: 'full', icon : 'fa-solid fa-battery-full' },
    {name: 'past', icon : 'fa-solid fa-battery-three-quarters' },
    {name: 'partial',icon : 'fa-solid fa-battery-quarter' },
    {name: 'pplan', icon : 'fa-solid fa-layer-group' },
  ]
  paymentMethods : paymentMethod[] = [
    {name : 'card', icon : 'fa-solid fa-credit-card'},
    {name : 'check', icon : 'fa-solid fa-money-check-dollar'}
  ]
  isPPlan: boolean = false;
  isMobileCustomer: boolean = false;
  
  
  constructor (fb:FormBuilder,
    private paymentSrvs : PaymentService
  ) {
    this.paymentForm = fb.group({
      customerType: ["", Validators.required],
      paymentType : ["", Validators.required],
      paymentMethod : ["", ],
      paymentAmount : ["", Validators.required],
    }
  )
}
ngOnInit() {
  // console.log(this.paymentValues)
}

get paymentFormControls() {
  return this.paymentForm.controls;
}
get paymentValues(): PaymentDetails {
  return this.paymentForm.value as PaymentDetails;}

validateControl(controlName: string) {
  const control = this.paymentFormControls[controlName];
  return control.touched && control.invalid;
  
}
isFormInvalid() {
  return this.paymentForm.invalid;
}

isThisCustomerTypeInputChecked(thisCustomerType : string) {
  // console.log(this.paymentValues)
  return this.paymentValues.customerType == thisCustomerType;
}
isThisPaymentTypeInputChecked(thisPaymentType : string){
    // const inputEl =  document.getElementById(id) as HTMLInputElement;
    // console.log(inputEl)
    // return inputEl.checked;
    // For each label check if the value of the this label's input is the curent one chosen into the post value object 
    // console.log(this.paymentValues)
    return this.paymentValues.paymentType == thisPaymentType;
    
  }
  isThisPaymentMethodInputChecked(thisPaymentMethod : string){
    return this.paymentValues.paymentMethod == thisPaymentMethod;
  }
  checkIfPPlan(thisPaymentType: string) {
    this.isPPlan = thisPaymentType == 'pplan' ?  true: false;
    console.log(this.isPPlan)
  }
  checkIfMobileCustomer(customerType: string) {
    this.isMobileCustomer = customerType == 'mobile' ? true : false;

  }
  isItMobileAndCheck() {
    console.log(this.paymentValues)
    return this.paymentValues.customerType == 'mobile' && this.paymentValues.paymentMethod == 'check';
  }

  submitPayment () {
    // console.log(this.paymentValues)
    // get the date 
    // const paymentTime = Date.now();
    // this.convertToNYTimeZone(paymentTime); 
    // console.log(this.convertToNYTimeZone(paymentTime))
    // const submissionTime = Date.now();
    // const newYorkTime = this.convertToNewYorkTime(submissionTime);
    // console.log(newYorkTime)
    // const paymentTime = new Date();
    // const paymentNYTime = moment(paymentTime).tz('America/New_York').format('YYYY-MM-DD HH:mm:ss');
    // const paymentNYTime =
    // Once we click the radio button its value will be added directly to the value object, it changes instantly with each change in the form's inputs.

    // Mobile customers can only pay with card
    if(this.paymentValues.customerType == 'mobile') {
      this.paymentValues.paymentMethod = 'card';
    }
    const timeNow = new Date();
    if (this.paymentValues.paymentType == 'pplan') {
      this.paymentSrvs.storePaymentPlan({applicationDate: timeNow, customerType: this.paymentValues.customerType})
    } else {
      
      this.paymentValues.paymentTime = timeNow;
      this.paymentSrvs.storePayment(this.paymentValues)
    }
    console.log(this.paymentValues)
    this.paymentForm.reset()
    this.isPPlan = false;
  }



 /*  convertToNYTimeZone(timestamp: number) {
const date = new Date(timestamp);
const datePipe = new DatePipe('en-US');
const formattedDate = datePipe.transform(date, 'mm-dd-yyyy HH:mm', 'America/New_York');
return formattedDate;
  } */
/* convertToNewYorkTime(timestamp: number): string | null{
  const date = new Date(timestamp);
  const datePipe = new DatePipe('en-US');
  const formattedDate = datePipe.transform(date, 'MM-dd-yyyy HH:mm:ss', 'America/New_York');
  return formattedDate;
} */


}
