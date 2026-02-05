import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ExamType {
  id: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class ExamTypeService {
  private baseUrl = 'https://localhost:7195/api/ExamType';

  constructor(private http: HttpClient) {}

  getAll(): Observable<ExamType[]> {
    return this.http.get<ExamType[]>(this.baseUrl);
  }

  // Your backend uses one 'Upsert' method for both Create and Update
  // It expects the ID to be inside the body, not the URL
  upsert(data: ExamType): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}

 