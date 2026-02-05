import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface ProctorLogDto {
  id: number;
  userId: number;
  timestamp: string;
  action: string;
  details: string;
}
@Injectable({
  providedIn: "root",
})
export class ProctorLogService {
    private apiUrl = "https://api.example.com/ProctorLog";
    constructor(private http: HttpClient) {}

    getProctorLogs(): Observable<ProctorLogDto[]> {
        return this.http.get<ProctorLogDto[]>(this.apiUrl);    
    }
    getProctorLogById(id: number): Observable<ProctorLogDto> {
        return this.http.get<ProctorLogDto>(`${this.apiUrl}/${id}`);
    }
    upsertProctorLog(log: ProctorLogDto): Observable<ProctorLogDto> {
        if (log.id) {
            return this.http.put<ProctorLogDto>(`${this.apiUrl}/${log.id}`, log);
        } else {
            return this.http.post<ProctorLogDto>(this.apiUrl, log);
        }
    }
    deleteProctorLog(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`); 
    }
}
    
