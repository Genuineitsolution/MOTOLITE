import { Routes } from '@angular/router';
import { LoginComponent } from './Motolite/login/login/login';
import { RegisterComponent } from './Motolite/login/register/register';
import { Dashbord } from './Motolite/Mainpage/dashbord/dashbord';
import { DatashowComponent } from './Motolite/Master/datashow/datashow';
import { EmployeeComponent } from './Motolite/Master/employee/employee';
import { WarrantyForUser } from './Motolite/Transaction/WarrantyClaim-forUser/warranty-for-user/warranty-for-user';
import { DipatchReport } from './Motolite/Report/Dispatch_Report/dipatch-report/dipatch-report';
import { WarrantyClaimed } from './Motolite/Report/Warranty_claimed_Data/warranty-claimed/warranty-claimed';
import { WarrantyReview } from './Motolite/Report/Warranty-Review-form/warranty-review/warranty-review';
import { WarrantyForVendor } from './Motolite/Transaction/WarrantyClaim-forVendor/warranty-for-vendor/warranty-for-vendor';
import { InventoryReport } from './Motolite/Report/Inventory-Report/inventory-report/inventory-report';
import { UserMaster } from './Settings/User_Master/user-master/user-master';
import { MenuMaster } from './Settings/Menu_Master/menu-master/menu-master';
import { UserMstGrid } from './Settings/UserMaster_Grid/user-mst-grid/user-mst-grid';
import { Dashboard } from './Motolite/Dashboard/dashboard/dashboard';
export const routes: Routes = [
  { path: '', component: LoginComponent },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: 'dashbord',
    component: Dashbord,
    children: [
      { path: 'datashow', component: DatashowComponent },
      { path: 'employee', component: EmployeeComponent },
      { path: 'WarrantyForUser', component: WarrantyForUser},
      {path: 'dipatch-report',component:DipatchReport},
      {path:'warranty-claimed',component:WarrantyClaimed},
      {path:'warranty-review',component:WarrantyReview},
      {path:'warranty-for-vendor',component:WarrantyForVendor},
      {path:'inventory-report',component:InventoryReport},
      {path:'user-master',component:UserMaster},
      {path:'menu-master',component:MenuMaster},
      {path:'user-mst-grid',component:UserMstGrid},
      {path:'dashboard',component:Dashboard}
      
    ]
  },

  { path: '**', redirectTo: '' }
];
