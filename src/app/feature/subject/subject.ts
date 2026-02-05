import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { SubjectService, SubjectDto } from '../../core/services/subject.services';
import { SubjectDialog } from './subject-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-subjects',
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

  templateUrl: './subject.html',
  styleUrls: ['./subject.scss']
})
export class SubjectPage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  // Change: Initialize the dataSource immediately
  dataSource = new MatTableDataSource<SubjectDto>([]);
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private subjectService: SubjectService, 
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects() {
    this.subjectService.getAll().subscribe({
      next: (res) => {
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }

  // Use the Material built-in filter - it's much faster!
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  
        // subject.ts snippet
    openDialog(data?: SubjectDto) {
      const dialogRef = this.dialog.open(SubjectDialog, { 
        width: '500px',
        data // This contains the subject if editing
      });

    dialogRef.afterClosed().subscribe(result => {
  if (result) {
    // Explicitly mapping to ensure names match C# exactly
    const payload = {
      id: data ? data.id : 0,
      name: result.name,
      gradeId: Number(result.gradeId), // Ensure this is a number, not a string
      grade: null // Provide the key as null so the C# DTO is satisfied
    };

    console.log('Sending this JSON:', JSON.stringify(payload));

    this.subjectService.upsert(payload).subscribe({
      next: () => this.loadSubjects(),
      error: (err) => {
        // Detailed error logging
        if (err.status === 400 && err.error?.errors) {
           console.error("Validation Errors:", err.error.errors);
        }
        console.error("Upsert failed", err);
      }
    });
  }
});
}
  
    deleteSubject(id: number) {
      this.subjectService.delete(id).subscribe(() => this.loadSubjects());
    }
  }