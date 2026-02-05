import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface GradeDto {
  id: number;
  name: string;
}   

@Injectable({ providedIn: 'root' })
export class GradeService {
  private baseUrl = 'https://localhost:7195/api/Grade';
  
  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> { 
    return this.http.get<any[]>(this.baseUrl); 
  }

  // FIX: Added responseType: 'text' to handle non-JSON successful responses
  upsert(data: any): Observable<any> { 
    return this.http.post(this.baseUrl, data, { responseType: 'text' as 'json' }); 
  }

  delete(id: number): Observable<any> { 
    return this.http.delete(`${this.baseUrl}/${id}`); 
  }

  getById(id: number): Observable<any> { 
    return this.http.get<any>(`${this.baseUrl}/${id}`); 
  }    
}