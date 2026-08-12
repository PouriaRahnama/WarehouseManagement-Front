import { Routes } from '@angular/router';

export const AdminRoutes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/users/user-list/user-list.component').then(m => m.UserListComponent)
  },  
  {
    path: 'products',
    loadComponent: () => import('./pages/products/product-list/product-list.component').then(m => m.ProductListComponent)
  },
  { 
    path: 'products/create',
    loadComponent: () => import('./pages/products/product-form/product-form.component').then(m => m.ProductFormComponent)
  }, 
  { 
    path: 'products/edit/:id',
    loadComponent: () => import('./pages/products/product-form/product-form.component').then(m => m.ProductFormComponent)
  },
  {
    path: 'warehouses',
    loadComponent: () => import('./pages/warehouses/warehouse-list/warehouse-list.component').then(m => m.WarehouseListComponent)
  },
  {
    path: 'warehouses/create',
    loadComponent: () => import('./pages/warehouses/warehouse-form/warehouse-form.component').then(m => m.WarehouseFormComponent)
  },  
    {
    path: 'warehouses/edit/:id',
    loadComponent: () => import('./pages/warehouses/warehouse-form/warehouse-form.component').then(m => m.WarehouseFormComponent)
  },
  {
    path: 'stockDocument',
    loadComponent: () => import('./pages/stockDocument/stock-document-list/stock-document-list.component').then(m => m.StockDocumentListComponent)
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
