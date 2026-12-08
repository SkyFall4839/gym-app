import { Injectable } from '@angular/core';
import { eventtype } from '../model/event.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class Eventsservicer {
  private readonly endpoint = `${API_CONFIG.baseurl}/event`;
  constructor(private http: HttpClient) {}

  getPrivevents(): Observable<Array<eventtype>> {
    return this.http.get<Array<eventtype>>(`${this.endpoint}/getPriv`);
  }

  getPubevents(): Observable<Array<eventtype>> {
    return this.http.get<Array<eventtype>>(`${this.endpoint}/getPub`);
  }

  cancelEvent(data:any): Observable<any> {
    return this.http.post(`${this.endpoint}/cancel`, data);
  }

  suscribeEvent(data:any): Observable<any> {
    return this.http.post(`${this.endpoint}/subscribe`, data);
  }

  createEvent(data: Partial<eventtype>): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/create`, data);
  }
}