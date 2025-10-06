import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  isCollapsed = false;

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  menuItems = [
    { label: 'Language', icon: '🌐', route: '/language' },
    { label: 'Country', icon: '🏳️', route: '/country' },
    { label: 'State', icon: '📍', route: '/state' },
    { label: 'District', icon: '🏘️', route: '/district' },
  ];
}