import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5134/api/comments'; // Update port if different

  getByBugId(bugId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${bugId}`);
  }

  create(comment: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, comment);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
