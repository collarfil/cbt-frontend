import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ResponseService, ResponseDto } from '../../core/services/response.services';
import { ResponseDialog } from './response-dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
//import { Subject } from 'rxjs';


@Component({
  selector: 'app-responses',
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

  templateUrl: './response.html',
  styleUrls: ['./response.scss']
})
export class ResponsePage implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'actions'];
  responses: ResponseDto[] = [];
  dataSource = new MatTableDataSource<ResponseDto>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

   
  constructor(private responseService: ResponseService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadResponses();
  }
  
  loadResponses() {
    console.log('Loading responses...');
    this.responseService.getAll().subscribe({
      next: (res: ResponseDto[]) => {
        console.log('API response:', res);
        this.dataSource.data = res;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (err) => console.error('Load failed:', err)
    });
  }
  
  
    applyFilter() {
      this.responses = this.dataSource.data.filter(et =>
        et.content.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  
    openDialog(data?: ResponseDto) {
    const dialogRef = this.dialog.open(ResponseDialog, { data });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const payload: ResponseDto = {
          id: data ? data.id : 0, // 0 signals 'New' to your C# logic
          content: result.content,
          questionId: result.questionId
        };
  
        this.responseService.upsertResponse(payload).subscribe({
          next: () => this.loadResponses(),
          error: (err) => console.error("Upsert failed", err)
        });
      }
    });
  }
  
    deleteResponse(id: number) {
      this.responseService.delete(id).subscribe(() => this.loadResponses());
    }
  }