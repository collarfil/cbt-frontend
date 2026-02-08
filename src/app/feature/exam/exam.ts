import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { forkJoin } from 'rxjs';

import { ExamService } from '../../core/services/exam.services';
import { ExamTypeService } from '../../core/services/exam-type.services';
// Ensure SubjectService exists or mock it
import { ExamDialog } from './exam-dialog';
import { SubjectService } from '../../core/services/subject.services';

@Component({
  selector: 'app-exams',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatTableModule, MatPaginatorModule,
    MatSortModule, MatDialogModule, MatCardModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './exam.html'
})
export class ExamPage implements OnInit {
  displayedColumns: string[] = ['title', 'examTypeName', 'subjectName', 'startTime', 'actions'];
  dataSource = new MatTableDataSource<any>();
  
  // Data for dropdowns
  examTypes: any[] = [];
  subjects: any[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private examService: ExamService,
    private examTypeService: ExamTypeService,
    private subjectService:SubjectService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

 loadInitialData() {
  forkJoin({
    exams: this.examService.getAll(),
    types: this.examTypeService.getAll(),
    subjects: this.subjectService.getAll()
  }).subscribe({
    next: (res) => {
      this.dataSource.data = res.exams;
      this.examTypes = res.types;
      this.subjects = res.subjects; // Ensure this is uncommented
      
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    },
    error: (err) => {
      console.error('One of the APIs returned a 400 error:', err);
      // If one fails, we still want the others to load? Use separate calls if needed.
    }
  });
}

  openExamDialog(exam?: any) {
    const dialogRef = this.dialog.open(ExamDialog, {
      width: '500px',
      data: {
        exam: exam,
        examTypes: this.examTypes,
        subjects: this.subjects
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.examService.upsert(result).subscribe(() => this.loadInitialData());
      }
    });
  }

  deleteExam(id: number) {
    if(confirm('Are you sure?')) {
      this.examService.delete(id).subscribe(() => this.loadInitialData());
    }
  }
}