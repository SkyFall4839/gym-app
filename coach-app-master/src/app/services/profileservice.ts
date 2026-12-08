import { Injectable, model } from '@angular/core';
import { profiletype } from '../model/profile.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly endpoint = `${API_CONFIG.baseurl}/profile`;
  constructor(private http: HttpClient) {}

  getHome(): Observable<Array<profiletype>> {
    return this.http.get<Array<profiletype>>(`${this.endpoint}/home`);
  }

  getProfile(id:string): Observable<profiletype> {
    return this.http.get<profiletype>(`${this.endpoint}/profile/${id}`);
  }

  getMe(): Observable<profiletype> {
    return this.http.get<profiletype>(`${this.endpoint}/me`);
  }

  searchProfile(username: string): Observable<Array<profiletype>> {
    if (!username || username.trim() === '') {
      const empty = "null";
      return this.http.get<Array<profiletype>>(`${this.endpoint}/search/${empty}`);
    }
    else {
      return this.http.get<Array<profiletype>>(`${this.endpoint}/search/${username}`);
    }
  }

  update(data:Partial<profiletype>): Observable<any> {
    return this.http.put<any>(`${this.endpoint}/update`, data);
  }

  changePic(data: any): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/pic`, data);
  }
}
