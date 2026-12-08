import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';
import { comments } from '../model/comments.type';

@Injectable({
  providedIn: 'root',
})
export class Commentservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/comment`;
  constructor(private http: HttpClient) {}

  getComments(id:number): Observable<comments> {
    return this.http.get<comments>(`${this.endpoint}/${id}`);
  }

  createComment(data:comments): Observable<comments> {
    return this.http.post<comments>(`${this.endpoint}`, data);
  }
}
