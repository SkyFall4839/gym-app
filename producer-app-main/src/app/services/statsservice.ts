import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';
import { producerstatstype } from '../model/producerstats.type';

@Injectable({
  providedIn: 'root',
})
export class Statsservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/stats`;

  constructor(private http: HttpClient) {}

  // Key statistics of the logged-in producer.
  getProducerStats(): Observable<producerstatstype> {
    return this.http.get<producerstatstype>(`${this.endpoint}/producerstats`);
  }
}
