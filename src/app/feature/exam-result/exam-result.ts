import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ExamResultService, ExamResultDto } from '../../core/services/exam-result.services';
import { ExamResultDialog } from './exam-result-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';



@Component({
  selector: 'app-exam-result',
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

  templateUrl: './exam-result.html',
  styleUrls: ['./exam-result.scss']
})
export class ExamResultPage implements OnInit {
  displayedColumns: string[] = ['id', 'examName', 'studentName', 'score', 'dateTaken', 'actions'];
  examResults: ExamResultDto[] = [];
  dataSource = new MatTableDataSource<ExamResultDto>();
  searchTerm = '';
  @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;
  
     
    constructor(private examResultService: ExamResultService, private dialog: MatDialog) {}
  
    ngOnInit(): void {
      this.loadExamResults();
    }
    loadExamResults() {
      console.log('Loading exam results...');
      this.examResultService.getAll().subscribe({
        next: (res: ExamResultDto[]) => {
          console.log('API response:', res);
          this.dataSource.data = res;
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        },
        error: (err) => console.error('Load failed:', err)
      });
    }
    
    
      applyFilter() {
        this.examResults = this.examResults.filter(et =>
         et.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      }
    
    openDialog(data?: ExamResultDto) {
    const dialogRef = this.dialog.open(ExamResultDialog, { data });

    dialogRef.afterClosed().subscribe(result => {
        if (result) {
        // Create the payload with ALL required properties from the dialog result
        const payload: ExamResultDto = {
            id: data ? data.id : 0,
            name: result.name,
            examId: result.examId,      // Added
            studentId: result.studentId, // Added
            score: result.score,         // Added
            dateTaken: result.dateTaken  // Added
        };

        this.examResultService.upsert(payload).subscribe({
            next: () => this.loadExamResults(),
            error: (err) => console.error("Upsert failed", err)
        });
        }
    });
}
    
      deleteExamResult(id: number) {
        this.examResultService.delete(id).subscribe(() => this.loadExamResults());
      }
}