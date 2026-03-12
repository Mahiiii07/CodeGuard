import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BugService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5134/api/bugs'; // Update port if different

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getByProject(projectId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/project/${projectId}`);
  }

  create(bug: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, bug);
  }

  update(id: number, bug: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, bug);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
