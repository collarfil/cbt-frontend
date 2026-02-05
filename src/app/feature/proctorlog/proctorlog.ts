import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ProctorLogService, ProctorLogDto } from '../../core/services/proctorlog.services';
import { ProctorlogDialog } from './proctorlog-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-proctorlogs',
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

  templateUrl: './proctorlog.html',
  styleUrls: ['./proctorlog.scss']
})
export class ProctorlogPage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  proctorlogs: ProctorLogDto[] = [];
  dataSource = new MatTableDataSource<ProctorLogDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private proctorlogService: ProctorLogService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadProctorLogs();
  }
  
  loadProctorLogs() {
    console.log('Loading proctor logs...');
    this.proctorlogService.getProctorLogs().subscribe({
      next: (res: ProctorLogDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.dataSource.filter = this.searchTerm.trim().toLowerCase();
      if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
      }
    }
  
    openDialog(data?: ProctorLogDto) {
    const dialogRef = this.dialog.open(ProctorlogDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: ProctorLogDto = {
          id: data ? data.id : 0, 
          userId: result.userId,
          timestamp: result.timestamp,
          action: result.action,
          details: result.details
        }; // <--- Only ONE brace here to close the object

        this.proctorlogService.upsertProctorLog(payload).subscribe({
          next: () => this.loadProctorLogs(),
          error: (err) => console.error("Upsert failed", err)
        });
      } 
    }); 
}
    
  
    deleteProctorLog(id: number) {
      this.proctorlogService.deleteProctorLog(id).subscribe(() => this.loadProctorLogs());
    }
  }