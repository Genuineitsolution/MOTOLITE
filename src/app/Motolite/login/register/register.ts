import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterModule } from '@angular/router';
import { Appservice} from '../../../appservice';
import { Router } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})


export class RegisterComponent  {

  model = {
    us_name: '',
    us_phoneno: '',
    us_state: '',
    us_place: '',
    us_company_type: '1'
  
  };

  constructor(
    public appservice: Appservice,
    public toastr: ToastrService
  ) {}

  private createDetails() {
    return this.model;
  }

  public EmployeeDetails:any={};
  
 
   
insert() {

  // 🔹 VALIDATION 1: Empty Check
  if (!this.model.us_phoneno) {
    this.toastr.error("Please enter mobile number");
    return;
  }

  // 🔹 VALIDATION 2: Length Check
  if (this.model.us_phoneno.length !== 10) {
    this.toastr.error("Mobile number must be 10 digits");
    return;
  }

  // 🔹 Step 1: Check if Mobile Exists
  this.appservice.getTable('api/master/check_mobile?mobile=' + this.model.us_phoneno)
    .subscribe((res: any) => {

      if (res === "EXISTS") {
        this.toastr.warning("Mobile number already registered. Please login.");
        return;
      }

      // 🔹 Step 2: If not exists → continue to insert
      const payload = {
        us_name: this.model.us_name,
        us_phoneno: this.model.us_phoneno,
        us_state: this.model.us_state,
        us_place: this.model.us_place,
        us_status: 1,
        us_company_type: this.model.us_company_type
      };

      this.appservice.postTable('api/master/insert_web_login_details', payload)
        .subscribe(() => {
          this.toastr.success("Account Created Successfully!");
        this.clear();
        });
    },
    err => {
      console.error("Error checking mobile", err);
      this.toastr.error("Server error");
    });
}

  

  // CLEAR FORM
 clear() {
  this.model = {
    us_name: '',
    us_phoneno: '',
    us_state: '',
    us_place: '',
    us_company_type: '1'
  };
}

}