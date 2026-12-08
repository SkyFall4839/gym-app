import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';
import { scoretype } from '../model/score.type';

@Injectable({
  providedIn: 'root',
})
export class Scoreservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/score`;
  constructor(private http: HttpClient) {}

  getGBoard(): Observable<Array<scoretype>> {
    return this.http.get<Array<scoretype>>(`${this.endpoint}/board`);
  }

  getFBoard(): Observable<Array<scoretype>> {
    return this.http.get<Array<scoretype>>(`${this.endpoint}/friends`);
  }

  getScore(): Observable<scoretype> {
    return this.http.get<scoretype>(`${this.endpoint}/score`);
  }
}
