import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';
import { like } from '../model/like.type';

@Injectable({
  providedIn: 'root',
})
export class Likesservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/like`;
  constructor(private http: HttpClient) {}

  like(data:any): Observable<any> {
    return this.http.post<any>(`${this.endpoint}`, data);
  }  
}
