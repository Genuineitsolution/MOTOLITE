import { Component,ElementRef,ViewChild } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule,FormBuilder, FormGroup,ReactiveFormsModule  } from '@angular/forms';
import { Appservice } from '../../../../appservice';
import { ToastrService } from 'ngx-toastr';
import Quagga from '@ericblade/quagga2';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';
@Component({
  selector: 'app-warranty-for-vendor',
  imports: [CommonModule, FormsModule,ReactiveFormsModule , ZXingScannerModule ],
  templateUrl: './warranty-for-vendor.html',
  styleUrl: './warranty-for-vendor.scss',
})
export class WarrantyForVendor {
  barcode: string = "";
  scanData: any = null;
  loading = false;
 @ViewChild('scanner') scanner!: ElementRef;
public displayname:string="Start Scan";
public displaynone:boolean=false;
  //scanForm!: FormGroup;
  scanForm: FormGroup;
  availableDevices: MediaDeviceInfo[] = [];
  selectedDevice?: MediaDeviceInfo;
  constructor(private fb: FormBuilder,public appservice: Appservice, public toastr: ToastrService) {
    this.scanForm = this.fb.group({
      code: ['']
    });
  }
  allowedFormats = [
    BarcodeFormat.CODE_128,
    
    BarcodeFormat.QR_CODE,
  
  ];

   startScanner1() {
    if(this.displayname=="Stop Scan"){
      Quagga.stop();
      this.displayname="Start Scan";
      this.scannerEnabled = false;
      return;
    }else{
      this.scannerEnabled = true;
      this.displayname="Stop Scan";
    }
    
  }

  startScanner() {
    
  
    Quagga.init({
      inputStream: {
        type: 'LiveStream',
        target: this.scanner.nativeElement,
        constraints: {
          facingMode: 'environment',
          width: 200,
          height: 200
        }
      },
      decoder: {
        readers: ['code_128_reader', 'ean_reader']
      },
      locate: true
    }, err => {
      if (err) {
        console.error(err);
        return;
      }
      Quagga.start();
    });
     Quagga.onDetected(result => {
      const code = result.codeResult.code;
      alert(`Barcode detected: ${code}`);
      // ✅ SET VALUE INTO FORM
      this.scanForm.patchValue({
        barcode: code
      });

      // ✅ stop scanner after success
      Quagga.stop();
    });
  }

  onCamerasFound(devices: MediaDeviceInfo[]) {
  console.log('Cameras found:', devices);
}

calculateRemainingDays() {
  const today = new Date();
  const warrantyTill = new Date(this.scanData.warrantydatetill);

  // Normalize time
  today.setHours(0, 0, 0, 0);
  warrantyTill.setHours(0, 0, 0, 0);

  const diffTime = warrantyTill.getTime() - today.getTime();
  this.scanData.remainingdays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  this.scanData.remainingdaysfortest = this.scanData.remainingdays
  if(this.scanData.remainingdays<=0){
    this.scanData.remainingDays="Warranty Period Completed";

  }
  
}
calculatedays() {
  const today = new Date();
  const baseDate = new Date(this.scanData.SD_BillDate);
  const value = Number(this.scanData.PM_Warrantytime);
  const type = this.scanData.PM_WarrantyType;

  if (isNaN(baseDate.getTime()) || isNaN(value)) {
    return;
  }

  switch (type) {
    case 'Days':
      baseDate.setDate(baseDate.getDate() + value);
      break;

    case 'Month':
      baseDate.setMonth(baseDate.getMonth() + value);
      break;

    case 'Years':
      baseDate.setFullYear(baseDate.getFullYear() + value);
      break;

    default:
      console.warn('Invalid type');
      return;
      
  }

  // Save final warranty date
  this.scanData.warrantydatetill = baseDate;
}

onScanFailure() {
  console.log('Scanning... no code detected yet');
}

onScanError(error: any) {
  console.error('Scanner error:', error);
}
ClaimWarranty(){
  if(this.scanData.Reason==""||this.scanData.Reason==undefined){
    this.toastr.warning("The Reason Should Not Be Empty","Notice");
    return;

  }
  if(this.scanData.remainingdaysfortest<=0){
    this.toastr.error("The Warranty Has Expired For this Product","Notice");
    return;
  }
    this.appservice.getTable("api/Master/InsertWarranty?barcode="+this.barcode+"&reason="+this.scanData.Reason+"&phoneno="+this.appservice.PhoneNumber).subscribe((res: any) => {
      this.toastr.success("The Warranty Claimed","Success");
      this.appservice.goback();
    });
}
  public mobile:string="8344031232";
   fetchData() {

    if (!this.barcode.trim()) {
      this.toastr.error("Please enter or scan a barcode");
      return;
    }

    this.loading = true;

    this.appservice.getTable("api/Master/pr_Get_warrantyDetailsfor_Vendor?barcode="+this.barcode+"&Mobile="+this.appservice.PhoneNumber).subscribe((res: any) => {
      this.loading = false;

      if (res && res !== "Zero" && res!=undefined) {
        this.scanData = JSON.parse(res)[0];
      //  console.log("The scandata are",this.scanData)
        this.calculatedays();
        this.calculateRemainingDays();
      } else {
        this.scanData = null;
        //console.log("there is no data");
        this.toastr.warning("No data found for this barcode");
      }
    });
  }
  Save(){
    this.appservice.getTable("api/Transaction/Insert_Vendor_Entry?phoneno="+this.scanData.MobileNo+"&name="+this.scanData.Name+"&id="+this.scanData.SD_ID).subscribe((res: any) => {
      this.toastr.success("The Warranty Period Begins","Success");
      this.appservice.goback();
    });
  }
  ngOnInit() {
    this.scanForm = this.fb.group({
      barcode: ['']
    });
  }
   scannerEnabled = false;
   onScanSuccess(result: string) {
    console.log('Scanned:', result);

    this.scanForm.patchValue({ code: result });
    console
   
    // ✅ stop camera after scan
    this.scannerEnabled = false;
    this.barcode=result;
    this.fetchData() 
  }
}
