import { Component,AfterViewInit,ViewChild, ElementRef  } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Appservice } from '../../../appservice';
Chart.register(...registerables); 
@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements AfterViewInit  {
@ViewChild('lineChart', { static: false }) lineChart!: ElementRef<HTMLCanvasElement>;
  @ViewChild('barChart', { static: false }) barChart!: ElementRef<HTMLCanvasElement>;
  // constructor(private http: HttpClient) {
  //   Chart.register(...registerables);
  // }

  // ngOnInit(): void {
  //   this.createCharts();
  // }

  // private createCharts(): void {
  //   const lineCtx = (document.getElementById('lineChart') as HTMLCanvasElement)?.getContext('2d');
  //   const barCtx = (document.getElementById('barChart') as HTMLCanvasElement)?.getContext('2d');

  //   if (lineCtx && barCtx) {
  //     new Chart(lineCtx, {
  //       type: 'line',
  //       data: {
  //         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  //         datasets: [{
  //           label: 'Stock Levels',
  //           data: [12, 19, 3, 5, 2, 3],
  //           borderColor: '#1976d2',
  //           backgroundColor: '#e3f2fd',
  //         }]
  //       },
  //       options: {
  //         responsive: true,
  //         maintainAspectRatio: false,
  //       }
  //     });

  //     new Chart(barCtx, {
  //       type: 'bar',
  //       data: {
  //         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  //         datasets: [{
  //           label: 'Barcode In/Out',
  //           data: [120, 190, 30, 50, 20, 30],
  //           backgroundColor: ['#4caf50', '#f44336'],
  //         }]
  //       },
  //       options: {
  //         responsive: true,
  //         maintainAspectRatio: false,
  //       }
  //     });
  //   }
  // }

   totalStock = 0;
  barcodeIn = 0;
  barcodeOut = 0;
  lowStock = 0;
public something:any;
public isloading:boolean=false;
  constructor(private http: HttpClient, public appservice:Appservice) {}

  ngAfterViewInit() {
    this.loadSummary();
    this.Get_ReportData(); 
    this.Get_Inward_count();
    this.Get_Outward_count();
   // this.createLineChart();
    this.createBarChart();
  }


  //Get_Today_Total_Inward
Get_Inward_count(){
this.appservice.getTable("api/Report/Get_Today_Total_Inward")
.subscribe(
  async(next: any) => {
    if (next && next.length > 0) {
      this.barcodeIn = next[0].TotalInward;
    }
  },
  (error: any) => {
    console.log(error);
  }
);
}
Get_Outward_count(){
this.appservice.getTable("api/Report/Get_Today_Total_Outward")
.subscribe(
  async(next: any) => {
    if (next && next.length > 0) {
      this.barcodeOut = next[0].TotalOutward;
    }
  },
  (error: any) => {
    console.log(error);
  }
);
}
  
  loadSummary() {
    // Replace with your API
    this.totalStock = 450;
    this.barcodeIn = 32;
    this.barcodeOut = 18;
    this.lowStock = 6;
  }
  Get_ReportData() {
  this.appservice.getTable("api/Report/pr_Fetch_Dashboard_Monthly_Report")
    .subscribe(
      (next: any) => {
        if (next && next.length > 0) {

          // Create array with 12 months initialized to 0
          const monthlyData = new Array(12).fill(0);

          next.forEach((item: any) => {
            const monthIndex = new Date(item.MonthStart).getMonth(); 
            // 0 = Jan, 1 = Feb, ..., 11 = Dec

            monthlyData[monthIndex] = item.TotalCount;
          });

          this.createLineChart(monthlyData);
          console.log("the Data are" ,monthlyData);
        }
      },
      (error: any) => {
        console.log(error);
      }
    );
}
  createLineChart(monthlyValues: number[]) {
   if (!this.lineChart) return;

    new Chart(this.lineChart.nativeElement, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
          label: 'Monthly Sales',
          data: monthlyValues,
          borderColor: '#1976d2',
          backgroundColor: 'rgba(25,118,210,0.2)',
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  createBarChart() {
    new Chart(this.barChart.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [
          {
            label: 'Barcode In',
            data: [12, 19, 7, 14, 22, 10],
            backgroundColor: '#4caf50'
          },
          {
            label: 'Barcode Out',
            data: [8, 11, 5, 9, 15, 6],
            backgroundColor: '#f44336'
          }
        ]
      }
    });
  }

}
