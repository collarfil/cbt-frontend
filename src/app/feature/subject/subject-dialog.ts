import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select'; // Required for mat-select
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { GradeService } from '../../core/services/grade.services';
import { ChangeDetectorRef } from '@angular/core'; // 1. Add this import

@Component({
  selector: 'app-subject-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule, // Fixes mat-option error
    MatButtonModule,
    MatIconModule,
    FormsModule
  ],
  templateUrl: './subject-dialog.html'
})
export class SubjectDialog implements OnInit {
  // Fixes "Property form does not exist"
  form: any = {
    name: '',
    gradeId: null
  };

  grades: any[] = [];

  constructor(
    public dialogRef: MatDialogRef<SubjectDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private gradeService: GradeService,
    private cdr: ChangeDetectorRef // To load classes for the dropdown
  ) {
    if (data) {
      // If editing, fill the form with existing data
      this.form = { ...data };
    }
  }

  ngOnInit() {
    this.loadGrades();
    
  }

  loadGrades() {
    //this.gradeService.getAll().subscribe(res => this.grades = res);
    this.gradeService.getAll().subscribe(res => {
    this.grades = res;
    this.cdr.detectChanges()
  });
  }

  save() {
    this.dialogRef.close(this.form);
  }

  close() {
    this.dialogRef.close();
  }
}