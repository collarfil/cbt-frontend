import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MessageService, MessageDto } from '../../core/services/message.services';
import { MessageDialog } from './message-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-messages',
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

  templateUrl: './message.html',
  styleUrls: ['./message.scss']
})
export class MessagePage implements OnInit {
  displayedColumns: string[] = ['id', 'content', 'actions'];
  messages: MessageDto[] = [];
  dataSource = new MatTableDataSource<MessageDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private messageService: MessageService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadMessages();
  }
  
  loadMessages() {
    console.log('Loading messages...');
    this.messageService.getAll().subscribe({
      next: (res: MessageDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.messages = this.messages.filter(et =>
        et.content.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: MessageDto) {
    const dialogRef = this.dialog.open(MessageDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: MessageDto = {
          id: data ? data.id : 0, // 0 signals 'New' to your C# logic
          content: result.content,
          sender: result.sender,
          recipient: result.recipient,
          timestamp: new Date().toISOString()
        };
  
        this.messageService.upsert(payload).subscribe({
          next: () => this.loadMessages(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteMessage(id: number) {
      this.messageService.delete(id).subscribe(() => this.loadMessages());
    }
  }