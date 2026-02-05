import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ExamResultDto {
  id: number;
  name:string;
  examId: number;
  studentId: number;
  score: number;
  dateTaken: string; // ISO Date string 
}

@Injectable({ providedIn: 'root' })
export class ExamResultService {
  private baseUrl = 'https://localhost:7195/api/ExamResult';
  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> { return this.http.get<any[]>(this.baseUrl); }
  upsert(data: any): Observable<any> { return this.http.post(this.baseUrl, data); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.baseUrl}/${id}`); }
}