import { Component, signal } from '@angular/core';
import { DOCUMENT } from  '@angular/common';
import { Router,NavigationCancel,NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators'
import { Appservice } from './appservice';
import { Injectable } from '@angular/core';
import { ElementRef, Inject } from '@angular/core';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Motolite');
   sidebarCollapsed = false;
  mobileOpen = false;
    constructor(el:ElementRef,@Inject(DOCUMENT) private document: Document, private router: Router,public appservice:Appservice) {
    //const appRoot = this.document.querySelector('app-root');
    // this.apiLocation = appRoot?.getAttribute('API_Location') || '';
    // this.ntPrinter = appRoot?.getAttribute('NT_Printer') || '';
    // this.ntAddress = appRoot?.getAttribute('NT_Address') || '';
//      this.appservice.ApiUrl = el.nativeElement.getAttribute('API_Location');    
//      var NT_P=el.nativeElement.getAttribute('NT_Printer');
//      var NT_A=el.nativeElement.getAttribute('NT_Address');}
//      sidebarCollapsed = false;

 const appRoot = this.document.querySelector('app-root');

    if (appRoot) {
      this.appservice.ApiUrl =
        appRoot.getAttribute('API_Location') ?? '';

      const NT_P = appRoot.getAttribute('NT_Printer');
      const NT_A = appRoot.getAttribute('NT_Address');

      console.log('API:', this.appservice.ApiUrl);
      console.log('Printer:', NT_P);
      console.log('Address:', NT_A);
    }}
toggleSidebar() {
  if (window.innerWidth <= 768) {
    this.mobileOpen = !this.mobileOpen;
  } else {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
}
