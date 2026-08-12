export interface Warehouse {
  warehouseId: string;
  name: string;
  code: string;
  location: number;
  createdDateTime: string; 
}

export interface GetWarehouses {
  warehouseId: string;
  name: string;
}
