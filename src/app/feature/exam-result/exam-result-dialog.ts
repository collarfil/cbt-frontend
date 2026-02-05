import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Component, Inject } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  selector: 'app-exam-result-dialog',
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule,MatIconModule,MatButtonModule],
  templateUrl: './exam-result-dialog.html',
  styleUrls: ['./exam-result-dialog.scss']
})
export class ExamResultDialog {
  name = '';

  constructor(
    private dialogRef: MatDialogRef<ExamResultDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.name = data.name;
    }
  }

  save() {
    this.dialogRef.close({ name: this.name });
  }

  close() {
    this.dialogRef.close();
  }
}