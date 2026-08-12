export interface Product {
  productId: string;
  name: string;
  code: string;
  price: number;
  createdDateTime: string; 
  imagePath: string;
  isActive : boolean;
  unitOfMeasure : number;
  minimumStock : number
}

export interface GetProducts {
  productId: string;
  name: string;
}