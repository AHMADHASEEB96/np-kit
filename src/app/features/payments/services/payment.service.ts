import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Payment } from '../interfaces/payment';
import { PaymentDetails } from '../interfaces/payment';
import { pipe , map} from 'rxjs';
import { PaymentPlan, PaymentPlanDetails } from '../interfaces/paymentPlane';
import { SetOfCalls } from '../interfaces/setOfCalls';
import { SetOfCallsDetails } from '../interfaces/setOfCalls';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor( private afs : AngularFirestore) { }  

  storePayment(payment: PaymentDetails) {
    console.log("send a payment object to store ")
    console.log('This is the payment object from the service' , payment)
    this.afs.collection('payments').add(payment);
  }
  getPayments() {
    return this.afs.collection('payments').snapshotChanges().pipe(
      map(actions => {
       return actions.map( action => {
          const paymentDetails = action.payload.doc.data();
          const paymentID = action.payload.doc.id;
          return {paymentDetails, paymentID} as Payment;
        })
      })
    )
  }

  getPaymentsByDate( date: Date) {
const startDate : Date  = date;
const endDate : Date = new Date(startDate.getTime() + 86400000);
return this.afs.collection('payments', ref => {
return   ref.where('paymentTime' , '>=', startDate).where('paymentTime', '<', endDate)
}).snapshotChanges().pipe(
  map(actions => {
   return actions.map( action => {
      const paymentDetails = action.payload.doc.data();
      const paymentID = action.payload.doc.id;
      console.log(paymentDetails , 'p detials ')
      return {paymentDetails, paymentID} as Payment;
    })
  })
)
  }

  //
  deletePayment(paymentID? : string ) {
this.afs.doc('payments/'+paymentID).delete()
  }

  // Payments plans
  storePaymentPlan(paymentPlan : PaymentPlanDetails) {
this.afs.collection('paymentPlans').add(paymentPlan)
  }

  getPaymentPlans() {
    return this.afs.collection('paymentPlans').snapshotChanges().pipe(
      map(actions => {
        return actions.map( action => {
          const paymentPlanDetails = action.payload.doc.data() as PaymentPlanDetails;
          const paymentPlanID : string = action.payload.doc.id;
          return {paymentPlanDetails,paymentPlanID }
        })
      })
    )
  }

  getPaymentPlansByDate( date: Date) {
    const startDate : Date  = date;
    const endDate : Date = new Date(startDate.getTime() + 86400000);
    return this.afs.collection('paymentPlans', ref => {
    return   ref.where('applicationDate' , '>=', startDate).where('applicationDate', '<', endDate)
    }).snapshotChanges().pipe(
      map(actions => {
        return actions.map( action => {
          const paymentPlanDetails = action.payload.doc.data() as PaymentPlanDetails;
          const paymentPlanID : string = action.payload.doc.id;
          return {paymentPlanDetails,paymentPlanID }
        })
      })
    )
      }

  deletePaymentPlan(ppID : string) {
    this.afs.doc('paymentPlans/'+ ppID).delete();
  }

  storeTodaysCalls(todaysCalls: SetOfCalls) {
    this.afs.collection('todaysCalls').add(todaysCalls)
  }

  getdaysCalls() {
    return this.afs.collection('todaysCalls').snapshotChanges().pipe(
      map(actions => {
        return actions.map( action => {
          const setOfCallsDetails = action.payload.doc.data() as SetOfCallsDetails;
          const  setOfCallsID : string = action.payload.doc.id;
          return {setOfCallsDetails, setOfCallsID} as SetOfCalls
          // Each action is an object of type SetOfCalls, when you subscribe several actions are returend so the result is of type SetOfCalls[]
                })
      })
    )
  }

}
