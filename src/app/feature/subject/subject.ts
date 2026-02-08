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
  MatButtonModule,
  MatTableModule, 
  MatSortModule
],

  templateUrl: './subject.html',
  styleUrls: ['./subject.scss']
})
// subject.ts
export class SubjectPage implements OnInit {
  // ADD 'grade' HERE so it actually shows up in the table
  displayedColumns: string[] = ['id', 'name', 'grade', 'actions']; 
  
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

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openDialog(data?: SubjectDto) {
    const dialogRef = this.dialog.open(SubjectDialog, { 
      width: '500px',
      data 
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload = {
          id: data ? data.id : 0,
          name: result.name,
          gradeId: Number(result.gradeId)
          // Removed 'grade: null' to keep the payload clean for C#
        };

        this.subjectService.upsert(payload).subscribe({
          next: () => this.loadSubjects(),
          error: (err) => {
            // Check if it's a "False Error" (Status 200 but parsing failed)
            if (err.status === 200) {
              this.loadSubjects();
            } else {
              console.error("Upsert failed", err);
            }
          }
        });
      }
    });
  }

  deleteSubject(id: number) {
    if(confirm('Are you sure you want to delete this subject?')) {
      this.subjectService.delete(id).subscribe(() => this.loadSubjects());
    }
  }
}