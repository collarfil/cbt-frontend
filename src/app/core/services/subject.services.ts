import { Injectable } from "@angular/core"; 
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface SubjectDto {
  id: number;
  name: string;
  gradeId: number;
  grade: string;
}

@Injectable({ providedIn: 'root' })
export class SubjectService {
  private baseUrl = 'https://localhost:7195/api/Subject';
  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> { 
    return this.http.get<any[]>(this.baseUrl); 
  }
  upsert(data: any): Observable<any> { 
    return this.http.post(this.baseUrl, data); 
  }
  delete(id: number): Observable<any> { 
    return this.http.delete(`${this.baseUrl}/${id}`); 
  }
  getById(id: number): Observable<any> { 
    return this.http.get<any>(`${this.baseUrl}/${id}`); 
  }
}