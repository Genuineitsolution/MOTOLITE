import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Appservice } from '../../../appservice';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashbord',
  standalone: true,
  imports: [CommonModule, RouterModule],  // 👈 REQUIRED
  templateUrl: './dashbord.html',
  styleUrls: ['./dashbord.scss'],
})
export class Dashbord implements OnInit {

  menuList: any[] = [];
//  public menuList = [
//   {
//     title: 'Reports',
//     open: false,
//     SubMenu: [
//       { name: 'Data Show', route: '/dashbord/datashow' }
//     ]
//   }
// ];
 profileMenuOpen = false;

toggleProfileMenu() {
  this.profileMenuOpen = !this.profileMenuOpen;
}
logout(){
  this.router.navigate(['/login']);
}
  constructor(public appservice: Appservice, public router: Router) {}

 loadMenus() {
  this.appservice.getMenuList().subscribe(res => {

    this.menuList = res?.record ?? [];

    if (!Array.isArray(this.menuList)) {
      this.menuList = [];
      return;
    }

    this.menuList.forEach(menu => {

      // Parse Children JSON
      menu.children = menu.Children
        ? this.parseSqlJsonString(menu.Children)
        : [];

      this.Menustate[menu.menuKey] = true;
    });

    console.log('Menu List:', this.menuList);
  });
}
toggleMenu1(key: string) {
  this.Menustate[key] = !this.Menustate[key];
}


//menuList: any[] = [];

  public Menustate:any={};
//   parseSqlJsonString(text: string): any[] {
//   try {
//     const fixedJson = text
//       .replace(/([{,])\s*([A-Za-z0-9_]+)\s*:/g, '$1"$2":')   // quote keys
//       .replace(/:\s*([^,"\[\]\{\}]+)/g, ':"$1"');           // quote values

//     return JSON.parse(fixedJson);
//   } catch (e) {
//     console.error('JSON parse error:', e);
//     return [];
//   }
// }


parseSqlJsonString(text: string): any[] {
  if (!text) return [];

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error('Invalid JSON from SQL:', text, error);
    return [];
  }
}

  ngOnInit() {
    this.loadMenus();
  }

  loadMenu() {
    this.appservice.getMenuModules().subscribe((res: any) => {
      this.menuList = JSON.parse(res);
    });
  }

toggleSubmenu(selectedMenu: any) {
  this.menuList.forEach(menu => {
    if (menu === selectedMenu) {
      menu.open = !menu.open;   // toggle clicked menu
    } else {
      menu.open = false;        // close all others
    }
  });
}
  

goTo(route: string) {
  this.router.navigate([route]);
}
   toggleMenu(menu: string) {
    // Close all other menus
    for (const key in this.Menustate) {
      if (key !== menu) {
        this.Menustate[key] = true; // Close other menus
      }
    }

    // Toggle the clicked menu
    this.Menustate[menu] = !this.Menustate[menu];
  }
togglemenupage(){
  this.appservice.iscollap=!this.appservice.iscollap;
}
  openPage(sub: any) {
    console.log("Clicked:", sub);

    if (!sub || !sub.DisplayName) {
      return;
    }

    if (sub.DisplayName === "Data Show") {
      this.router.navigate(['/dashbord/datashow']);
    }
    
    else if (sub.DisplayName === "Employee Master") {
      this.router.navigate(['/dashbord/employee']);
    }

    
    else{
       console.log("No match found for:", sub.DisplayName);
    }
  }
}
