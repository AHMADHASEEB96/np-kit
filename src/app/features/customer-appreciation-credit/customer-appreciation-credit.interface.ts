export interface customerAppreciationCreditDocument {
    customerAppreciationCreditID: string,
    customerAppreciationCreditDetails : customerAppreciationCredit
}
export interface customerAppreciationCredit {
    creditAmount: number
    /**
     * Date may come from different sources (Date, Firestore Timestamp, ISO string).
     * Keep the type permissive so callers can handle conversion safely.
     */
    date: Date | { toDate: () => Date } | string | null
}