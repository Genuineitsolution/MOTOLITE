import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastrService } from 'ngx-toastr';
import { Appservice } from '../../../appservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ButtonModule, InputTextModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class LoginComponent  {
public isloading:boolean=false;
  username = '';
  password = '';
  um_companyid = "1";
  public logindetails: any = {};
  public btndisable: boolean = false;

  constructor(public toastr: ToastrService, public appservice: Appservice, private router: Router) {}

  onLogin() {
    this.btndisable = true;
console.log("the api url is",this.appservice.ApiUrl);
    this.appservice.getTable(
      "api/Master/getlogin?username=" +
      this.username +
      "&password=" +
      this.password +
      "&um_companyid=" +
      this.um_companyid
    ).subscribe((res: any) => {
      this.btndisable = false;

      if (res != "") {
        this.logindetails = JSON.parse(res);
        this.appservice.PhoneNumber = this.logindetails[0].WEB_Mobile_NO;
        this.appservice.Rights = this.logindetails[0].WEB_UM_Rights;
        this.appservice.username = this.logindetails[0].WEB_UM_User_Name;
        this.toastr.success('Login Successful', 'Success');
        this.router.navigate(['/dashbord/dashboard']);
        this
      } else {
        this.toastr.error('Invalid username or password', 'Error');
        this.username = '';
        this.password = '';
      }
    });
  }
}
