import { MatIconModule } from '@angular/material/icon';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-option-dialog',
  imports: [CommonModule, FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule,MatIconModule,MatButtonModule],
  templateUrl: './option-dialog.html',
  styleUrls: ['./option-dialog.scss']
})
export class OptionDialog {
  name = '';

  constructor(
    private dialogRef: MatDialogRef<OptionDialog>,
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