import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Location } from '@angular/common';
import { Observable, observable, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { catchError, map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root',
})
export class Appservice {
     public ApiUrl :string= "https://localhost:44308/";
     public ApiUrl1 :string= "https://localhost:44308/";

constructor(public toastr:ToastrService ,public http:HttpClient,public location:Location) {}
public PhoneNumber:string="";
public datewise_to:any='';
public datewise_from:any='';
 public iscollap:boolean=false;
  public tocken = "";
  public token = "";
  public head: any;
  public isload: boolean = false;
  public access_tocken = "";
  public Rights:string="";
  public username:string="";
  public Warrantyid:string="";
public Company:string="com";
File_Name = "Data";
public headers:any

  export_excel() {
    //this.Excel_Data.Company = this.Company;
    this.Excel_Data.User = this.username;
    this.headers = new Headers({ 'Content-Type': 'application/json; charset=utf-8' });

    this.http.post(this.ApiUrl + 'api/master/JsontToExcelNew', this.Excel_Data, { headers: this.headers })
      .subscribe(
        (val: any) => {
          if (val == "True") {
            var parm = "User=" + this.username + "&Company=" + this.Company + "&File_Name=" + this.File_Name + "&File_Type=xls";
            window.open(this.ApiUrl + "Home/JsontToExcelnew?" + parm, "_blank");
            this.toastr.success("Data Exported  Successfully", 'Msg');
          }
          else {
            console.log(val);
            this.toastr.error(val, "Error", { timeOut: 3000 });
          }
        },
        response => {
          console.log(response);
          this.toastr.error('Error ', response, {
            timeOut: 3000
          });
        });
  }
  public date:any;
datetime(){
return this.date=new Date().toISOString().split('T')[0];
}
  public Excel_Data: any = {
    'ID': '',
    "item": '',
    "Header": '',
    "Footer": '',
    "Left_Data": '',
    "Right_Data": '',
    "Report_Name": ''
  };
  getToken(username: string = 'admin', Password: string = 'admin'): Observable<string> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const body = `grant_type=password&UserName=${username}&Password=${Password}`;
    this.isload = true;

    return this.http.post<any>(`${this.ApiUrl}/token`, body, { headers })
      .pipe(
        map(response => {
          this.token = response.access_token;
          this.tocken=response.access_token;
          return this.token;
        }),
        catchError(error => {
          console.error('Token fetch error:', error);
          return throwError(() => new Error('Error fetching token'));
        })
      );
  }
  
 getTable(url:any): Observable<any> { 

      console.log("Final URL = ", this.ApiUrl1 + url);  //  Debug👈
    console.log("ApiUrl = ", this.ApiUrl); 

    this.access_tocken = this.tocken;
    var reqHeader = new HttpHeaders({
      'Content-Type': 'text/plain',
      'Authorization': 'Bearer ' + this.access_tocken
    });
    return this.http.get(this.ApiUrl +url , { headers: reqHeader })
  }
getMenuByModule(module: string) {
    return this.http.get<any[]>(this.ApiUrl+
      `api/Transaction/Get_RoleMenuid?Rights=${module}`
    );
  }

  saveBulk(data: any[]) {
    return this.http.post<any>(this.ApiUrl +
      'api/Transaction/insert_Menu_Master_Bulk',
      data
    );
  }
  postTable(endpoint: string,payload: any): Observable<any> {
  const headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${this.token}`
  });

  const url = `${this.ApiUrl}/${endpoint}`;
  //  const url = "https://localhost:44308/" + endpoint;

  return this.http.post<any>(url, payload,{ headers }).pipe(
    catchError(error => {
      console.error('Data post error:', error);
      return throwError(() => new Error('Error posting table data'));
    })
  );
    }

    
getMenuList() {
  return this.getTable("api/master/Getmenus?Rights=" + this.Rights);
}
getMenuModules(): Observable<any> {
  return this.getTable("api/master/get_menu_with_submenu");
}
getScanDetails(barcode: string) {
  return this.getTable("api/Master/getscandetails?barcode=" + barcode);
}

goback(){
  this.location.back();
}

//     getMenuModules() {
//   return this.getTable("api/master/get_menu_modules");
// }

    
//     baseUrl = this.ApiUrl;

//     insertWebLogin(data: any) {
//   return this.http.post(`${this.baseUrl}/api/master/insert_web_login_details`, data);
// }
}
