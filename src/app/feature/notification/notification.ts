import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { NotificationService, NotificationDto } from '../../core/services/notification.services';
import { NotificationDialog } from './notification-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  MatTableModule,
  MatPaginatorModule,
  MatSortModule,
  MatDialogModule,
  MatInputModule,
  MatFormFieldModule,
  MatCardModule,
  MatButtonModule,
  MatIconModule,    
  MatTooltipModule, 
  MatButtonModule
],

  templateUrl: './notification.html',
  styleUrls: ['./notification.scss']
})
export class NotificationPage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  notifications: NotificationDto[] = [];
  dataSource = new MatTableDataSource<NotificationDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private notificationService: NotificationService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadNotifications();
  }
  
  loadNotifications() {
    console.log('Loading notifications...');
    this.notificationService.getAll().subscribe({
      next: (res: NotificationDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.notifications = this.notifications.filter(et =>
        et.content.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: NotificationDto) {
    const dialogRef = this.dialog.open(NotificationDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: NotificationDto = {
          id: data ? data.id : 0, // 0 signals 'New' to your C# logic
          content: result.content,
          recipient: result.recipient,
          isRead: result.isRead,
          timestamp: result.timestamp
        };
  
        this.notificationService.upsert(payload).subscribe({
          next: () => this.loadNotifications(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteNotification(id: number) {
      this.notificationService.delete(id).subscribe(() => this.loadNotifications());
    }
  }