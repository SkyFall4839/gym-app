import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';
import { gymstatstype } from '../model/gymstats.type';

@Injectable({
  providedIn: 'root',
})
export class Statsservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/stats`;

  constructor(private http: HttpClient) {}

  // Key statistics of the logged-in gym.
  getGymStats(): Observable<gymstatstype> {
    return this.http.get<gymstatstype>(`${this.endpoint}/gymstats`);
  }
}
