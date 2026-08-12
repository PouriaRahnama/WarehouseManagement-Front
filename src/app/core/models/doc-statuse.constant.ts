// unit-of-measure.constant.ts

export interface DocStatusOption {
  id: number;
  label: string;
}

export const DOC_STATUS_OPTION: DocStatusOption[] = [
  { id: 10, label: 'در انتظار ثبت' },
  { id: 20, label: 'ثبت شده' }
];
