export interface Payment {
   paymentDetails : PaymentDetails,
   paymentID : string,
}
export interface PaymentDetails{
    customerType: string,
    paymentAmount: number,
    paymentType: string,
    paymentMethod: string,
    paymentTime : Date;
}
