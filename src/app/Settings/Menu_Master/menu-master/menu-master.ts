import { Component } from '@angular/core';
import { Appservice } from '../../../appservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-menu-master',
  imports: [FormsModule,CommonModule],
  templateUrl: './menu-master.html',
  styleUrl: './menu-master.scss',
})
export class MenuMaster {

  public moduleList: any[] = [];
  selectedModule = '';
  gridData: any[] = [];
  public gridData1: any[] = [];
public fullchecked:boolean=false;
toggleAllCheckboxes(){
  this.gridData.forEach((item:any) => {
    item.isChecked = this.fullchecked;
  });
}
GetRights_list(){
  this.appservice.getTable("api/Transaction/pr_fetch_Rights").subscribe(
    (next: any) => {
      if (next && Array.isArray(next)) {
        this.moduleList = next;
      } else {
        this.moduleList = JSON.parse(next);
        console.error('Unexpected response format:', next);
      }
      
    },
    (error: any) => {
      console.log(error);
    }
  );  
}
loadMenubyModule(){
  if(!this.selectedModule) return;

  this.appservice.getMenuByModule(this.selectedModule)
    .subscribe(res => {
      this.gridData = res.map((x: any) => ({
        ...x,
        isChecked: false
      }));
    });
}
  GetmenuGrid(){
    this.appservice.getTable("api/Transaction/Get_Menu_Details?rights=" + this.appservice.Rights).subscribe(
      (next: any) => {
        this.gridData1 = next;
      },
      (error: any) => {
        console.log(error);
      }
    );
  }

  constructor(public appservice: Appservice) {
    this.GetRights_list();
    // this.GetmenuGrid();
  }
  loadGrid() {
    if (!this.selectedModule) return;
    //this.GetmenuGrid();
    
    this.appservice.getMenuByModule(this.selectedModule)
      .subscribe(res => {
        this.gridData1 =res;
        const a= res
        .map((x: any) => ({
          
          isChecked: x.WEB_MM_ID == x.MenuId?true:false
        }));
this.gridData = res;
this.gridData.forEach((item: any) => {
  item.isChecked = this.gridData1.find((x: any) => x.WEB_MM_ID === item.WEB_MM_ID)?.WEB_MM_ID === item.MenuId?true:false;
});
console.log("The grid data is", this.gridData);
      //console.log("The grid data is",this.gridData1);
      //this.gridData = this.gridData1;
  });}

   saveSelected() {
     const selectedRows = this.gridData.filter((x: any) => x.isChecked);

  if (!selectedRows.length) {
    alert('Please select at least one row');
    return;
  }
  const payload = selectedRows.map((row: any) => ({
    RoleId: this.selectedModule,
    WEB_MM_ID: row.WEB_MM_ID,
    WEB_MM_Module: row.WEB_MM_Module,
    WEB_MM_Menu_Name: row.WEB_MM_Menu_Name,
    WEB_MM_Display_Name: row.WEB_MM_Display_Name,
    WEB_MM_Menu_Order: row.WEB_MM_Menu_Order,
    WEB_MM_MenuLevel: row.WEB_MM_MenuLevel,
    WEB_MM_Icon: row.WEB_MM_Icon,
    WEB_MM_RouterLink: row.WEB_MM_RouterLink,
    isChecked: row.isChecked
  }));

  this.appservice.saveBulk(payload).subscribe(res => {
    if (res === 'True') {
      alert('Saved Successfully');
      this.loadGrid();
    } else {
      alert(res);
    }
  });
  }
}
