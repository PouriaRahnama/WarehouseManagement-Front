import { Pipe, PipeTransform } from '@angular/core';

export enum StockDocumentType {
  In = 10,
  Out = 20,
  Transfer = 30
}

@Pipe({
  name: 'stockDocumentType',
  standalone: true 
})
export class StockDocumentTypePipe implements PipeTransform {

  // نقشه‌ی نگاشت عدد به متن فارسی
  private readonly typeMap: Record<number, string> = {
    [StockDocumentType.In]: 'سند ورود کالا',
    [StockDocumentType.Out]: 'سند خروج کالا',
    [StockDocumentType.Transfer]: 'سند انتقال بین انبارها',
  };

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) {
      return 'نامشخص';
    }

    // برگرداندن مقدار از نقشه، یا مقدار پیش‌فرض در صورت نبود عدد در نقشه
    return this.typeMap[value] || `نوع نامشخص (${value})`;
  }
}
