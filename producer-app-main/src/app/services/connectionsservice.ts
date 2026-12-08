import { Injectable } from '@angular/core';
import { minpers } from '../model/connection.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class ConnectionsService {
  private readonly endpoint = `${API_CONFIG.baseurl}/connection`;
  constructor(private http: HttpClient) {}

  getFriends(): Observable<minpers[]> {
    return this.http.get<minpers[]>(`${this.endpoint}/friends`);
  }
  
  getRequests(): Observable<minpers[]> {
    return this.http.get<minpers[]>(`${this.endpoint}/requests`);
  }

  add(data:minpers): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/add`, data);
  }

  accept(data:minpers): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/accept`, data);
  }

  reject(data:minpers): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/reject`, data);
  }

  follow(data:minpers): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/follow`, data);
  }

  chat(friendid: string): Observable<any> {
    console.log("Fetching chat data for friend: " + friendid);
    return this.http.get<any>(`${this.endpoint}/chat/${friendid}`);
  }

  send(data: any, userid:string): Observable<any> {
    console.log("Sending message from user: " + userid);
    return this.http.post<any>(`${this.endpoint}/send/${userid}`, data)
  };

}
