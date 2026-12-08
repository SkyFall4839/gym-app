import { Injectable, signal } from '@angular/core';
import { plantype } from '../model/plan.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class Planservice {
  private readonly endpoint = `${API_CONFIG.baseurl}/plan`;
  constructor(private http: HttpClient) {}

  getPlans(): Observable<Array<plantype>> {
    return this.http.get<Array<plantype>>(`${this.endpoint}/get`);
  }

  createPlan(data:any): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/create`, data);
  }

  updatePlan(data:Partial<plantype>): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/update`, data);
  }
}
