import { Pipe, PipeTransform } from '@angular/core';

export enum StockDocumentStatus {
  Wait = 10,
  Posted = 20,
}

@Pipe({
  name: 'stockDocumentStatus',
  standalone: true
})
export class StockDocumentStatusPipe implements PipeTransform {

  private readonly statusMap: Record<number, string> = {
    [StockDocumentStatus.Wait]: 'در انتظار ثبت',
    [StockDocumentStatus.Posted]: 'ثبت شده',
  };

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) {
      return 'نامشخص';
    }

    return this.statusMap[value] || `وضعیت نامشخص (${value})`;
  }
}
