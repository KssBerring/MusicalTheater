import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MusicalService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getMusicals(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/musicals`);
  }

  getMusical(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/musicals/${id}`);
  }

  getComments(musicalId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/comments?musicalId=${musicalId}`);
  }

  addComment(comment: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/comments`, comment);
  }

  addRating(rating: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/ratings`, rating);
  }
}