import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class Likesservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/like`;

  constructor(private http: HttpClient) {}

  // Like a post. The backend expects {"post": "<post id>"}.
  like(postId: string): Observable<any> {
    return this.http.post<any>(`${this.endpoint}`, { post: postId });
  }
}
