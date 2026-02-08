import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-exam-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './exam-dialog.html',
  styleUrls: ['./exam-dialog.scss']
})
export class ExamDialog {
  // Initialize with the structure expected by your C# Upsert method
  form = {
    id: 0,
    title: '',
    examTypeId: null,
    subjectId: null,
    startTime: '',
    durationMinutes: 60
  };

  constructor(
    private dialogRef: MatDialogRef<ExamDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    // If we are editing, patch the form with existing data
    if (data && data.exam) {
      this.form = { ...data.exam };
      
      // Format date for datetime-local input if it exists
      if (this.form.startTime) {
        this.form.startTime = new Date(this.form.startTime).toISOString().slice(0, 16);
      }
    }
  }

  save() {
  if (!this.form.title || !this.form.examTypeId || !this.form.subjectId) {
    alert('Please fill in all required fields');
    return;
  }

  // Ensure the date is in a format C# likes (ISO String)
  const payload = {
    ...this.form,
    startTime: new Date(this.form.startTime).toISOString(),
    examTypeId: Number(this.form.examTypeId), // Ensure these are numbers
    subjectId: Number(this.form.subjectId)
  };

  //this.dialogRef.close(payload);
}

  close() {
    this.dialogRef.close();
  }
}