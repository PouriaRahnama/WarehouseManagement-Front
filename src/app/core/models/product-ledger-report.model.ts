export interface ProductLedgerReport {
  dateTime: Date;
  documentNumber: string;
  documentType: number;
  incomingQuantity: number;
  outgoingQuantity: number;
  runningBalance: number;
}