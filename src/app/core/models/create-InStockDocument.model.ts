
export interface CreateInStockDocumentItem {
  productId: string; 
  quantity: number;
}


export interface CreateInStockDocument {
  toWarehouseId?: string; 
  fromWarehouseId?: string
  items: CreateInStockDocumentItem[];
}