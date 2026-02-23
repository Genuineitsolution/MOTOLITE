import { Component,OnInit } from '@angular/core';
import {  FormsModule } from '@angular/forms';
import { Appservice } from '../../../../appservice';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-warranty-review',
  imports: [FormsModule],
  templateUrl: './warranty-review.html',
  styleUrl: './warranty-review.scss',
})
export class WarrantyReview {
constructor(public appservice:Appservice,public toastr:ToastrService) { }
public WarrantyReview:any=[];
  Approve(){
    this.appservice.getTable("api/Transaction/ApproveBooking_details?id="+this.WarrantyReview.BD_iid).subscribe((
  res:any)=>{
    
      this.appservice.goback();
          this.toastr.success("The Data Approved Successfully","success");
    
  })}
   imagePreview: any = {
  Attachment: null,
  Attachment1: null,
  Attachment2: null
};
  Reject()
  
  {
this.appservice.getTable("api/Master/Rejectbooking?id="+this.WarrantyReview.BD_iid).subscribe((
  res:any)=>{
    
      this.toastr.success("The Data Rejected Successfully","success");
      this.appservice.goback();
     // this.appservice.FundApproverGrid=[]

    //  this.appservice.Get_FundApproverform();

    
  })
}
goback(){
  //this.appservice.reportreview=false;
  this.appservice.goback()
}
onFileSelect(event: any, field: string) {
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = () => {
      // Show preview
      this.imagePreview[field] = reader.result as string;

      // Store base64 (without prefix)
      const base64String = (reader.result as string).split(',')[1];

      this.WarrantyReview[field] = base64String;
      this.WarrantyReview[`${field}_Filename`] = file.name;
      this.WarrantyReview[`${field}_FileType`] = file.type;
    };

    reader.readAsDataURL(file);
  }
}
save(){
  if(!this.WarrantyReview.BD_Action||this.WarrantyReview.BD_Action==""){
    this.toastr.warning("The Action Should Not Be Empty","Notice");
    return;
  }
  this.appservice.getTable("api/Transaction/Update_statusof_warranty?id="+this.appservice.Warrantyid+"&status="+this.WarrantyReview.BD_Action).subscribe({
    next:(res:any)=>{
      this.toastr.success("The Data Saved Successfully","success");
      this.appservice.goback();
    },
    error:(error)=>{
      this.toastr.error("Something went wrong",error);
    }
  });
}
onformloaded(){
  this.appservice.getTable("api/Report/GetwarantyReviewDetails?id="+this.appservice.Warrantyid).subscribe({
    next: (res: any) => {
      const data = JSON.parse(res);
      this.WarrantyReview = data[0];
      console.log("the warranty review data",this.WarrantyReview);
      //this.onformload();
    },
    error: (error) => {
      this.appservice.toastr.error('Something went wrong', error);
    } 
  });
}
onformload() {
  //console.log("the formload data ", this.appservice.ReportReviewData)
  this.WarrantyReview = this.appservice.Company;
 if (this.WarrantyReview.Attachment_Base64.length > 0 &&
    this.WarrantyReview.Attachment1_Base64.length > 0 &&
    this.WarrantyReview.Attachment2_Base64.length > 0) {

  this.WarrantyReview.BD_Attachment = 3;

} else if (this.WarrantyReview.Attachment_Base64.length > 0 &&
           this.WarrantyReview.Attachment1_Base64.length > 0 || this.WarrantyReview.Attachment_Base64.length > 0 &&
           this.WarrantyReview.Attachment2_Base64.length > 0 || this.WarrantyReview.Attachment1_Base64.length > 0 &&
           this.WarrantyReview.Attachment2_Base64.length > 0 ) {

  this.WarrantyReview.BD_Attachment = 2;

} else if (this.WarrantyReview.Attachment_Base64.length > 0) {

  this.WarrantyReview.BD_Attachment = 1;

} else {

  this.WarrantyReview.BD_Attachment = 0;
}

  // Attachment 1
  if (this.WarrantyReview.Attachment_Base64) {
    this.imagePreview.Attachment =
      'data:image/png;base64,' + this.WarrantyReview.Attachment_Base64;
  }

  // Attachment 2
  if (this.WarrantyReview.Attachment1_Base64) {
    this.imagePreview.Attachment1 =
      'data:image/png;base64,' + this.WarrantyReview.Attachment1_Base64;
  }

  // Attachment 3
  if (this.WarrantyReview.Attachment2_Base64) {
    this.imagePreview.Attachment2 =
      'data:image/png;base64,' + this.WarrantyReview.Attachment2_Base64;
  }
}
fullImage: string | null = null;

openPreview(img: string) {
  this.fullImage = img;
}

closePreview() {
  this.fullImage = null;
}
  ngOnInit(): void {
    this.onformloaded();
  }

}
