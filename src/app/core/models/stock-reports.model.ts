export interface stockReports {
  warehouseId: string;
  warehouseName: string;
  createdDateTime: string;
  products: Products[];
}

export interface Products {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  unitOfMeasure: number;
  minimumStock: number;
  isBelowMinimum: boolean;
}