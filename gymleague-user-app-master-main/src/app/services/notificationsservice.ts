import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';
import { comments } from '../model/comments.type';

@Injectable({
  providedIn: 'root',
})
export class Notificationsservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/notification`;
  constructor(private http: HttpClient) {}

  getNotifications(): Observable<any> {
    return this.http.get<any>(`${this.endpoint}/get`);
  
  }
}
