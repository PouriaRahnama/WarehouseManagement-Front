
export interface StockDocumentItem {
  stockDocumentId: string; 
  productId: string;  
  productName:string 
  quantity: number;
}


export interface StockDocument {
  id: string;                      
  number: string;                  
  type: number;                    
  status: number;                  
  fromWarehouseId?: string;      
  toWarehouseId?: string;
  fromWarehouseName?: string;      
  toWarehouseIdName?: string;
  createdDateTime: string;
  stockDocumentItemsDto: StockDocumentItem[]; 
}
