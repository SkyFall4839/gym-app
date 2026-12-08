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

  // Groups the logged-in account belongs to.
  getMemberships(): Observable<any> {
    return this.http.get<any>(`${this.endpoint}/get`);
  }

  // Add a user to the caller's group (gym: the gym itself, coach: the coach's gym).
  authentCoachee(userid: string): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/add`, { user: userid, team: [], coaches: [] });
  }
}
