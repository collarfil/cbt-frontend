import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

export interface OptionDto {
  id: number;
  content: string;
  isCorrect: boolean;
  questionId: number;
}   

@Injectable({
  providedIn: 'root'
})
export class OptionService {
  private readonly apiUrl = 'https://api.example.com/option';
    constructor(private http: HttpClient) { }
    getOptionsByQuestionId(questionId: number): Observable<OptionDto[]> {
        return this.http.get<OptionDto[]>(`${this.apiUrl}/question/${questionId}`);
    }
    getOptionById(optionId: number): Observable<OptionDto> {
        return this.http.get<OptionDto>(`${this.apiUrl}/${optionId}`);
    }
    getAllOptions(): Observable<OptionDto[]> { return this.http.get<OptionDto[]>(this.apiUrl); }
    upsertOption(option: OptionDto): Observable<OptionDto> {
        return this.http.post<OptionDto>(this.apiUrl, option);
    }   
    deleteOption(optionId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${optionId}`);
    }
}