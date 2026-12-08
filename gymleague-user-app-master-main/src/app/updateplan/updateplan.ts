import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { exercisetype } from '../model/exercise.type';
import { plantype } from '../model/plan.type';
import { Exerciseservice } from '../services/exerciseservice';
import { Planservice } from '../services/planservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-updateplan',
  imports: [ReactiveFormsModule],
  templateUrl: './updateplan.html',
  styleUrl: './updateplan.scss',
})
export class UpdatePlan {
  exerciselist = signal<Array<string>>([]);
  exercisedb = signal<Array<exercisetype>>([]);
  responseMessage = ""

  constructor(private ExerciseService: Exerciseservice, private PlanService: Planservice, private Router: Router) {}
  ngOnInit(): void {
    this.ExerciseService.getBlueprints().subscribe({
      next: (data) => this.exercisedb.set(data),
      error: (err) => this.responseMessage = err
    });
  }

  reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

  addexercise(id:string): void {
    this.exerciselist.update(prev => [...prev, id]);}

//add pre values

  trainingsplan = new FormGroup({
    name: new FormControl("", {nonNullable:true}),
    coach: new FormControl(1, {nonNullable:true}),
    day: new FormControl(),
    exercises: new FormControl(this.exerciselist, {nonNullable:true})
  })

  create(): void {
    if (this.trainingsplan.valid) {
      const formData = this.trainingsplan.getRawValue();
      this.PlanService.updatePlan(formData).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        this.exerciselist.set([])
        this.reloadComponent();
      },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
      })
      //post 
  }    
  }
}
