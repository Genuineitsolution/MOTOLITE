import { Component, ChangeDetectorRef } from '@angular/core';
import { Appservice } from '../../../../appservice';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-inventory-report',
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory-report.html',
  styleUrl: './inventory-report.scss',
})
export class InventoryReport {
constructor(public appservice: Appservice, private cdr: ChangeDetectorRef) {}
  public fullBookingList:any[]=[];
  public paginatedBookingList:any[]=[];
  occasionTypes: any[] = [];
 fromDate!: string;
  toDate!: string;
  searchText = '';
  public filteredlist:any[]=[];
  exportExcel(){

  }
  exportPdf(){}
 Getreport() {
  this.appservice.isload = true;

  this.appservice
    .getTable(`api/Report/Get_Inventory_Report?from=${this.fromDate}&to=${this.toDate}`)
    .subscribe({
      next: (res: any) => {

        let data: any[] = [];

        // ✅ Case 1: API returns JSON string
        if (typeof res === 'string') {
          try {
            data = JSON.parse(res);
          } catch {
            data = [];
          }
        }
        // ✅ Case 2: API returns array
        else if (Array.isArray(res)) {
          data = res;
        }
        // ✅ Case 3: API returns object with record
        else if (res?.record && Array.isArray(res.record)) {
          data = res.record;
        }

        this.fullBookingList = data;
        //this.paginatedBookingList = data;
         //console.log("the fullbookingdata",this.fullBookingList.length);
        this.currentPage = 1;
//this.paginate();
 this.updatePagination();
  this.cdr.detectChanges();

        if (data.length === 0) {
          this.appservice.toastr.warning('No Data Found', 'Warning');
        }

        //console.log('Dispatch Report:', data);
      },
      error: () => {
        this.appservice.toastr.error('Something went wrong', 'Error');
      },
      complete: () => {
        this.appservice.isload = false;
      }
    });
}
 updatePagination(): void {
    this.totalPages = Math.ceil(this.fullBookingList.length / this.itemsPerPage);
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
   this.paginatedBookingList = this.fullBookingList.slice(startIndex, endIndex);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }
 itemsPerPage: number = 10;
  totalPages: number = 0;
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }
public currentPage: number = 0;
//public pageSize: number = 10;
//   paginate() {
//   const start = (this.currentPage - 1) * this.pageSize;
//   const end = start + this.pageSize;
//   this.paginatedBookingList = this.fullBookingList.slice(start, end);
// }
  applyFilteronTextbox() {
  const text = this.searchText.toLowerCase();

  const filtered = this.fullBookingList.filter(item =>
    (item.SD_Barcode + '').toLowerCase().includes(text) ||
    (item.SD_Item_Code + '').toLowerCase().includes(text) ||
    (item.SD_Customer_name + '').toLowerCase().includes(text) ||
    (item.BD_RelationShip + '').toLowerCase().includes(text)
  );

  //this.currentPage = 1;
  this.totalPages = Math.ceil(filtered.length / this.itemsPerPage);
  this.paginatedBookingList = filtered.slice(0, this.itemsPerPage);
}
ngOnInit(): void {
this.fromDate=this.appservice.datetime();
      this.toDate=this.appservice.datetime();
  this.Getreport();
 
 
}
}
