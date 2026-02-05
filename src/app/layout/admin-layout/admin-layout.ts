import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AdminTopbar } from '../admin-topbar/admin-topbar';
import { CommonModule } from '@angular/common'; // Needed for [class.show]
import { MatIconModule } from '@angular/material/icon'; // Needed for arrows and icons

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    AdminTopbar,
    CommonModule,
    MatIconModule
  ],
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.scss']
})
export class AdminLayout {
  // Keeps track of which dropdown is open
  menus: { [key: string]: boolean } = {
    exams: false,
    academic: false,
    messaging: false
  };

  toggleMenu(menuName: string) {
    // Toggle the clicked menu
    this.menus[menuName] = !this.menus[menuName];
    
    // Optional: Close other menus when one opens for an "Accordion" effect
    Object.keys(this.menus).forEach(key => {
      if (key !== menuName) this.menus[key] = false;
    });
  }
}