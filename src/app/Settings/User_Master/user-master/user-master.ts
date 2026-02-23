import { Component } from '@angular/core';
import { Appservice } from '../../../appservice';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-user-master',
  imports: [FormsModule,CommonModule],
  templateUrl: './user-master.html',
  styleUrl: './user-master.scss',
})
export class UserMaster {
public EmployeeDetails :any=[];
constructor(public appservice: Appservice) {
  this.GetRights_list();
}
 rights: any[] = [];
 public moduleList: any[] = [];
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
  saveEmployee() {

    const jsonData = {
      us_id: this.EmployeeDetails.UM_UserID,   // blank = insert, value = update
      us_name: this.EmployeeDetails.UM_userName,
      us_phoneno: this.EmployeeDetails.UM_Empcode,
      us_state: '',
      us_place: '',
      us_status: 'Active',
      us_company_type: this.EmployeeDetails.UM_RightsId
    };
const a = encodeURIComponent(JSON.stringify(jsonData));
    //this.http.post<any>
    this.appservice.postTable(
      'api/Master/insert_User_Master',
      jsonData
    ).subscribe({
      next: res => {
        if (res === 'True') {
          alert('User saved successfully');
        } else {
          alert(res);
        }
      },
      error: err => {
        console.error(err);
        alert('API Error');
      }
    });
  }
  goback() {
    history.back();
  }
}
