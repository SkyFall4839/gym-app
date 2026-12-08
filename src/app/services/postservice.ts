import { Injectable } from '@angular/core';
import { posttype } from '../model/post.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class PostService {
private readonly endpoint = `${API_CONFIG.baseurl}/post`;
constructor(private http: HttpClient) {}

  getFeed(): Observable<Array<posttype>> {
    return this.http.get<Array<posttype>>(`${this.endpoint}/getFeed`);
  }

  getPosts(id:number): Observable<Array<posttype>> {
    return this.http.get<Array<posttype>>(`${this.endpoint}/getPost/${id}`);
  }

  createPost(data:any): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/createPost`, data);
  }
}
