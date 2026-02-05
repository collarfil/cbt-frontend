import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ExamSessionService, ExamSessionDto } from '../../core/services/exam-session.services';
import { ExamSessionDialog } from './exam-session-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-exam-sessions',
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

  templateUrl: './exam-session.html',
  styleUrls: ['./exam-session.scss']
})
export class ExamSessionPage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  examSessions: ExamSessionDto[] = [];
  dataSource = new MatTableDataSource<ExamSessionDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private examSessionService: ExamSessionService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadExamSessions();
  }
  
  loadExamSessions() {
    console.log('Loading exam sessions...');
    this.examSessionService.getAll().subscribe({
      next: (res: ExamSessionDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.examSessions = this.dataSource.data.filter(et =>
        et.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: ExamSessionDto) {
    const dialogRef = this.dialog.open(ExamSessionDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: ExamSessionDto = {
          id: data ? data.id : 0,           // Use existing ID or 0 for new
        name: result.name,
        examId: result.examId,            // Use result.examId, not number.examId
        sessionToken: result.sessionToken, // Assign the value from the form
        startTime: result.startTime,       // Assign the value from the form
        endTime: result.endTime 
        };
  
        this.examSessionService.upsert(payload).subscribe({
          next: () => this.loadExamSessions(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteExamSession(id: number) {
      this.examSessionService.delete(id).subscribe(() => this.loadExamSessions());
    }
  }