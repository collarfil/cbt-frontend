import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";  

export interface ExamSessionDto {
  id: number;
  name:string;
  examId: number;
  sessionToken: string;
  startTime: string; 
  endTime: string;   
}
@Injectable({ providedIn: 'root' })
export class ExamSessionService {
  private baseUrl = 'https://localhost:7195/api/ExamSession';
  constructor(private http: HttpClient) {}
   
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.baseUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.baseUrl}/${id}`); }  
  upsert(data: any): Observable<any> { return this.http.post(this.baseUrl, data); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.baseUrl}/${id}`); } 
}