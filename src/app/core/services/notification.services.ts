import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface NotificationDto {
  id: number;
  content: string;
  recipient: string;
  isRead: boolean;
  timestamp: string; // ISO Date string
}
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private baseUrl = 'https://localhost:7195/api/Notification';
  constructor(private http: HttpClient) {} 
    getAll(): Observable<any[]> { return this.http.get<any[]>(this.baseUrl); }
    getById(id: number): Observable<any> { return this.http.get<any>(`${this.baseUrl}/${id}`); }    
    upsert(data: any): Observable<any> { return this.http.post(this.baseUrl, data); }
    delete(id: number): Observable<any> { return this.http.delete(`${this.baseUrl}/${id}`); }
}