import { Injectable } from "@angular/core";
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { customerAppreciationCreditDocument } from "./customer-appreciation-credit.interface";
import { customerAppreciationCredit } from "./customer-appreciation-credit.interface";
import { map } from "rxjs";

@Injectable({
    providedIn : 'root'
})
export class CustomerAppreciationCreditService {
constructor( private afs : AngularFirestore) {}
addCustomerAppreciationCredit ( credit : customerAppreciationCredit) {
    // this.afs.collection('customerAppreciationCredits').add(credit);
    // Use "add" only if you want to create a new document for each credit with infor like date, amount, ID (auto-generated), Acc# etc.
    // Instead we can use increment() to just update the amount field in a single document
    this.afs.collection('customerAppreciationCredits').add(credit);
}
getCustomerAppreciationCredits() {
    return this.afs.collection('customerAppreciationCredits').snapshotChanges().pipe(
        map(actions => {
    return actions.map(action  => {
        const customerAppreciationCreditDetails = action.payload.doc.data() as customerAppreciationCredit;
            // Normalize date field so consumers always get a JS Date (or null)
            const rawDate = (customerAppreciationCreditDetails as any).date;
            let normalizedDate: Date | null = null;
            if (rawDate) {
                if (typeof rawDate.toDate === 'function') {
                    // Firestore Timestamp
                    normalizedDate = rawDate.toDate();
                } else if (rawDate instanceof Date) {
                    normalizedDate = rawDate;
                } else {
                    // ISO string or other date-like value
                    normalizedDate = new Date(rawDate);
                }
            }
            (customerAppreciationCreditDetails as any).date = normalizedDate;
        const customerAppreciationCreditID = action.payload.doc.id as string;
        return { customerAppreciationCreditDetails,  customerAppreciationCreditID} as customerAppreciationCreditDocument; // properties names here should match the interface.
    })
})
    );
}
}