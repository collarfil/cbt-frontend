import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface ResponseDto {
  id: number;
  content: string;
  questionId: number;
}
@Injectable({providedIn: "root"})
export class ResponseService {
  private readonly apiUrl = "https://api.example.com/Response";
  getAll(): Observable<ResponseDto[]> {
    return this.http.get<ResponseDto[]>(this.apiUrl);
  }
    constructor(private http: HttpClient) {}
    getResponsesByQuestionId(questionId: number): Observable<ResponseDto[]> {
        return this.http.get<ResponseDto[]>(`${this.apiUrl}/question/${questionId}`);
    }   
    getResponseById(responseId: number): Observable<ResponseDto> {
        return this.http.get<ResponseDto>(`${this.apiUrl}/${responseId}`);
    }
    upsertResponse(response: ResponseDto): Observable<ResponseDto> {
        return this.http.post<ResponseDto>(this.apiUrl, response);
    }   
    updateResponse(response: ResponseDto): Observable<ResponseDto> {
        return this.http.put<ResponseDto>(this.apiUrl, response);
    }
    delete(responseId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${responseId}`);
    }
}