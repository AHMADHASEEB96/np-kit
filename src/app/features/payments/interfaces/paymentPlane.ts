export interface PaymentPlan {
    paymentPlanDetails: PaymentPlanDetails,
    paymentplanID : string ,
}
export interface PaymentPlanDetails {
    applicationDate : Date;
    customerType: string,
}
