import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { GradeService, GradeDto } from '../../core/services/grade.services';
import { GradeDialog } from './grade-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-grades',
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

  templateUrl: './grade.html',
  styleUrls: ['./grade.scss']
})
export class GradePage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  grades: GradeDto[] = [];
  dataSource = new MatTableDataSource<GradeDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private gradeService: GradeService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadGrades();
  }
  
  loadGrades() {
    console.log('Loading grades...');
    this.gradeService.getAll().subscribe({
      next: (res: GradeDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.grades = this.grades.filter(et =>
        et.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: GradeDto) {
    const dialogRef = this.dialog.open(GradeDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: GradeDto = {
          id: data ? data.id : 0, // 0 signals 'New' to your C# logic
          name: result.name
        };
  
        this.gradeService.upsert(payload).subscribe({
          next: () => this.loadGrades(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteGrade(id: number) {
      this.gradeService.delete(id).subscribe(() => this.loadGrades());
    }
  }