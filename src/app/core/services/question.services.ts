import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface QuestionDto {
  id: number;
  content: string;
  examId: number;
}
@Injectable({
  providedIn: "root",
})
export class QuestionService {
  private readonly apiUrl = "https://api.example.com/Question";
  getQuestionsByExamId(examId: number): Observable<QuestionDto[]> {
    return this.http.get<QuestionDto[]>(`${this.apiUrl}/exam/${examId}`);
  }
    constructor(private http: HttpClient) { }
    getQuestionById(questionId: number): Observable<QuestionDto> {
        return this.http.get<QuestionDto>(`${this.apiUrl}/${questionId}`);
    }
    getAllQuestions(): Observable<QuestionDto[]> {
        return this.http.get<QuestionDto[]>(this.apiUrl);
    }
    upsertQuestion(question: QuestionDto): Observable<QuestionDto> {
        return this.http.post<QuestionDto>(this.apiUrl, question);
    }       
    deleteQuestion(questionId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${questionId}`);
    }
}