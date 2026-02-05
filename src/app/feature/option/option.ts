import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { OptionService, OptionDto } from '../../core/services/option.services';
import { OptionDialog } from './option-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-options',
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

  templateUrl: './option.html',
  styleUrls: ['./option.scss']
})
export class OptionPage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  options: OptionDto[] = [];
  dataSource = new MatTableDataSource<OptionDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private optionService: OptionService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadOptions();
  }
  
  loadOptions() {
    console.log('Loading options...');
    this.optionService.getAllOptions().subscribe({
      next: (res: OptionDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.options = this.options.filter(et =>
        et.content.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: OptionDto) {
    const dialogRef = this.dialog.open(OptionDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: OptionDto = {
          id: data ? data.id : 0, // 0 signals 'New' to your C# logic
          content: result.name,
          isCorrect: result.isCorrect,
          questionId: result.questionId

        };
  
        this.optionService.upsertOption(payload).subscribe({
          next: () => this.loadOptions(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteOption(id: number) {
      this.optionService.deleteOption(id).subscribe(() => this.loadOptions());
    }
  }