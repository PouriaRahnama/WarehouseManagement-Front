
export interface CreateStockDocumentItem {
  productId: string; 
  quantity: number;
}


export interface CreateStockDocument {
  toWarehouseId?: string; 
  fromWarehouseId?: string
  items: CreateStockDocumentItem[];
}