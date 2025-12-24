import { Component } from '@angular/core';
import { customerAppreciationCredit } from './customer-appreciation-credit.interface';
import { CustomerAppreciationCreditService } from './customer-appreciation-credit.service'; 
import { NgForm } from '@angular/forms';
import { Timestamp } from 'firebase/firestore';

@Component({
  selector: 'app-customer-appreciation-credit',
  templateUrl: './customer-appreciation-credit.component.html',
  styleUrl: './customer-appreciation-credit.component.scss'
})
export class CustomerAppreciationCreditComponent {
  summationCustomerAppreciationCredits : number = 0;

constructor( private cusotmerAppreciationCreditSrvs : CustomerAppreciationCreditService) {}

  addCredit(creditForm: NgForm) {
    console.log(creditForm.value);
    creditForm.value.date = new Date(); // Set the current date
    creditForm.value.creditAmount = +creditForm.value.creditAmount;// Type assertion, becase the select element returns string by default;
    const creditFormValue : customerAppreciationCredit = creditForm.value; 
    console.log(creditForm.value);
    this.cusotmerAppreciationCreditSrvs.addCustomerAppreciationCredit(creditFormValue)
    creditForm.resetForm();
  }
  ngOnInit() {  this.getCustomerAppreciationCredits() }

  getCustomerAppreciationCredits() {
    this.cusotmerAppreciationCreditSrvs.getCustomerAppreciationCredits().subscribe({
      next : credits => {
        const now = new Date();
        const currentMonth = now.getMonth(); // 0-indexed (0 = January)
        const currentYear = now.getFullYear();

        // Keep only credits that have a valid date in the current month/year
        const thisMonthCredits = credits.filter(credit => {
          const creditDateRaw = (credit.customerAppreciationCreditDetails as any).date;
          if (!creditDateRaw) return false;
          // At this point the service should have normalized to Date, but be defensive
          const creditDate = (creditDateRaw instanceof Date) ? creditDateRaw : (typeof creditDateRaw.toDate === 'function' ? creditDateRaw.toDate() : new Date(creditDateRaw));
          // If conversion failed or is invalid, skip
          if (!creditDate || isNaN(creditDate.getTime())) return false;
          return (
            creditDate.getMonth() === currentMonth &&
            creditDate.getFullYear() === currentYear
          );
        });

        // Sum amounts for this month (guarding against missing/NaN values)
        this.summationCustomerAppreciationCredits = thisMonthCredits.reduce((sum, credit) => {
          const amt = Number(credit.customerAppreciationCreditDetails.creditAmount) || 0;
          return sum + amt;
        }, 0);
      },
      error: err => {
        console.error('Error fetching customer appreciation credits', err);
      }
    })
  }
}
