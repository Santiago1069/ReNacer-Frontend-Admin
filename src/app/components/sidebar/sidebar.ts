import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LucideAngularModule, LayoutDashboard, PawPrint, FileText, User } from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  imports: [LucideAngularModule],
  standalone: true,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  readonly LayoutDashboard = LayoutDashboard;
  readonly PawPrint = PawPrint;
  readonly FileText = FileText;
  readonly User = User;

  @Input() isOpen = false; 
  @Output() closeSidebar = new EventEmitter<void>();

  close() {
    this.closeSidebar.emit();
  }
}
