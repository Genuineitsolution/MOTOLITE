import { Component , ViewChild, ElementRef, OnInit, OnDestroy} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,FormBuilder, FormGroup,ReactiveFormsModule  } from '@angular/forms';
import { Appservice } from '../../../appservice';
import { ToastrService } from 'ngx-toastr';
import Quagga from '@ericblade/quagga2';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';

@Component({
  selector: 'app-datashow',
  standalone: true,
  imports: [CommonModule, FormsModule,ReactiveFormsModule , ZXingScannerModule],
  templateUrl: './datashow.html',
  styleUrls: ['./datashow.scss']
})

export class DatashowComponent {

  barcode: string = "";
  scanData: any = null;
  loading = false;
 @ViewChild('scanner') scanner!: ElementRef;

  //scanForm!: FormGroup;
  scanForm: FormGroup;
  availableDevices: MediaDeviceInfo[] = [];
  selectedDevice?: MediaDeviceInfo;
  constructor(private fb: FormBuilder,public appservice: Appservice, public toastr: ToastrService) {
    this.scanForm = this.fb.group({
      code: ['']
    });
  }
 ngOnInit() {
    this.scanForm = this.fb.group({
      barcode: ['']
    });
  }
  fetchData() {

    if (!this.barcode.trim()) {
      this.toastr.error("Please enter or scan a barcode");
      return;
    }

    this.loading = true;

    this.appservice.getScanDetails(this.barcode).subscribe((res: any) => {
      this.loading = false;

      if (res && res !== "") {
        this.scanData = JSON.parse(res)[0];
      } else {
        this.scanData = null;
        this.toastr.warning("No data found for this barcode");
      }
    });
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
  allowedFormats = [
    BarcodeFormat.CODE_128,
    
    BarcodeFormat.QR_CODE,
  
  ];
  // onCamerasFound(devices: MediaDeviceInfo[]) {
  //   this.availableDevices = devices;
  //   // ✅ Pick rear camera automatically
  //   this.selectedDevice = devices.find(d =>
  //     d.label.toLowerCase().includes('back')
  //   ) || devices[devices.length - 1];
  // }
onCamerasFound(devices: MediaDeviceInfo[]) {
  console.log('Cameras found:', devices);
}

onScanFailure() {
  console.log('Scanning... no code detected yet');
}

onScanError(error: any) {
  console.error('Scanner error:', error);
}
  scannerEnabled = false;
    startScanner1() {
    this.scannerEnabled = true;
  }

  onScanSuccess(result: string) {
    console.log('Scanned:', result);

    this.scanForm.patchValue({ code: result });
    console
   
    // ✅ stop camera after scan
    this.scannerEnabled = false;
    this.barcode=result;
    this.fetchData() 
  }
  ngOnDestroy() {
   
  }
}
