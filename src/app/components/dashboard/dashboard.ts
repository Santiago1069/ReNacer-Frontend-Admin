import { Component } from '@angular/core';
import { LucideAngularModule, PawPrint, FileText, Eye, TrendingUp } from 'lucide-angular';
import { Sidebar } from '../sidebar/sidebar';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Sidebar, LucideAngularModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly PawPrint = PawPrint;
  readonly FileText = FileText;
  readonly Eye = Eye;
  readonly TrendingUp = TrendingUp;


  sidebarOpen = false;

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
