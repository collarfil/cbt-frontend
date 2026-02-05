import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ExamTypeService, ExamType } from '../../core/services/exam-type.services';
import { ExamTypeDialog } from './exam-type-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';


@Component({
  selector: 'app-exam-types',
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

  templateUrl: './exam-type.html',
  styleUrls: ['./exam-type.scss']
})
export class ExamTypePage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  examTypes: ExamType[] = [];
  dataSource = new MatTableDataSource<ExamType>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private examTypeService: ExamTypeService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadExamTypes();
  }

 loadExamTypes() {
  console.log('Loading exam types...');
  this.examTypeService.getAll().subscribe({
    next: (res: ExamType[]) => {
      console.log('API response:', res);
      this.dataSource.data = res;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    },
    error: (err) => console.error('Load failed:', err)
  });
}


  applyFilter() {
    this.examTypes = this.examTypes.filter(et =>
      et.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openDialog(data?: ExamType) {
  const dialogRef = this.dialog.open(ExamTypeDialog, { data });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      const payload: ExamType = {
        id: data ? data.id : 0, // 0 signals 'New' to your C# logic
        name: result.name
      };

      this.examTypeService.upsert(payload).subscribe({
        next: () => this.loadExamTypes(),
        error: (err) => console.error("Upsert failed", err)
      });
    }
  });
}

  deleteExamType(id: number) {
    this.examTypeService.delete(id).subscribe(() => this.loadExamTypes());
  }
}