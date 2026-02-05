import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ExamDto {
  id: number;
  title: string;
  examTypeId: number;
  examTypeName?: string; // Optional: for display in tables
  subjectId: number;
  subjectName?: string;  // Optional: for display in tables
  startTime: string;     // ISO Date string
  durationMinutes: number;
}

@Injectable({ providedIn: 'root' })
export class ExamService {
  private baseUrl = 'https://localhost:7195/api/Exams';
  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> { return this.http.get<any[]>(this.baseUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.baseUrl}/${id}`); }  
  upsert(data: any): Observable<any> { return this.http.post(this.baseUrl, data); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.baseUrl}/${id}`); }
}