import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  examCount: number;
  questionCount: number;
  studentCount: number;
  resultCount: number;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {

  private baseUrl = 'https://localhost:5001/api/dashboard';

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.baseUrl}/stats`);
  }
}
