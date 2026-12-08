import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class Membershipservice {
    private readonly endpoint = `${API_CONFIG.baseurl}/membership`;
  constructor(private http: HttpClient) {}

  getFriends(id:number): Observable<any> {
    return this.http.get<any>(`${this.endpoint}/${id}`);
  }

  authent(data: any): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/coachee`, data);
  } 
}
