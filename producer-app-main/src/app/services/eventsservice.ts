import { Injectable } from '@angular/core';
import { eventtype } from '../model/event.type';
import { owneventtype } from '../model/ownevent.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class Eventsservicer {
  private readonly endpoint = `${API_CONFIG.baseurl}/event`;
  constructor(private http: HttpClient) {}





  // Events created by the logged-in producer, soonest first.
  getOwnEvents(): Observable<Array<owneventtype>> {
    return this.http.get<Array<owneventtype>>(`${this.endpoint}/getOwn`);
  }

  createEvent(data: Partial<eventtype>): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/create`, data);
  }
}