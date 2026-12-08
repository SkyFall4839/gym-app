import { Injectable } from '@angular/core';
import { plantype } from '../model/plan.type';
import { exercisetype } from '../model/exercise.type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './apiservice';

@Injectable({
  providedIn: 'root',
})
export class Exerciseservice {
    private readonly endpoint = `${API_CONFIG.baseurl}/exercise`;
    constructor(private http: HttpClient) {}
  
    getExercisesPlan(plan:string): Observable<any> {
      return this.http.get(`${this.endpoint}/plan/${plan}`);
    }

    getExercisesTraining(plan:string): Observable<any> {
      return this.http.get(`${this.endpoint}/training/${plan}`);
    }
  
    getExercise(exercise:string): Observable<any> {
      return this.http.get(`${this.endpoint}/exercise/${exercise}`);
    }

    getBlueprints(): Observable<any> {
      return this.http.get(`${this.endpoint}/bp`); //templates!!!!
    }
    updateLog(data: any): Observable<any> {
      return this.http.post(`${this.endpoint}/update`, data)
    }
}

