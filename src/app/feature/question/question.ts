import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { QuestionService, QuestionDto } from '../../core/services/question.services';
import { QuestionDialog } from './question-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-questions',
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

  templateUrl: './question.html',
  styleUrls: ['./question.scss']
})
export class QuestionPage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  questions: QuestionDto[] = [];
  dataSource = new MatTableDataSource<QuestionDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private questionService: QuestionService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadQuestions();
  }
  
  loadQuestions() {
    console.log('Loading questions...');
    this.questionService.getAllQuestions().subscribe({
      next: (res: QuestionDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.questions = this.questions.filter(et =>
        et.content.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: QuestionDto) {
    const dialogRef = this.dialog.open(QuestionDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: QuestionDto = {
          id: data ? data.id : 0, // 0 signals 'New' to your C# logic
          content: result.name,
          examId: result.examId
        };
  
        this.questionService.upsertQuestion(payload).subscribe({
          next: () => this.loadQuestions(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteQuestion(id: number) {
      this.questionService.deleteQuestion(id).subscribe(() => this.loadQuestions());
    }
  }