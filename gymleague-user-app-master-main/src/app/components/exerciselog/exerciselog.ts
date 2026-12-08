import { Component, input, OnInit, signal } from '@angular/core';
import { exercisetype } from '../../model/exercise.type';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Exerciseservice } from '../../services/exerciseservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-exerciselog',
  imports: [ReactiveFormsModule],
  templateUrl: './exerciselog.html',
  styleUrl: './exerciselog.scss',
})
export class Exerciselog implements OnInit {
  exercise = input.required<any>();
  exerciseform!: FormGroup;
  newexercise = signal<any | null>(null)
  responseMessage = ""
  log = signal({
    weight: 0,
    reps: 0,
    date: ""
  })
  data= signal({"id":"", "log":{}})

  constructor(private ExerciseService: Exerciseservice, private Router: Router) {}



  ngOnInit(): void {
    console.log(this.exercise());
  this.exerciseform = new FormGroup({
    id: new FormControl(this.exercise().id),
    name: new FormControl(this.exercise().name),
    user: new FormControl(this.exercise().user),
    weight: new FormControl(0),
    reps: new FormControl(0),
    date: new FormControl("today"), //adjust to actual date 
  }) //DO I NEED TO ADD A LOCATION?????

}

  reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

save() {
  console.log("in save")
  if (this.exerciseform.valid) {
    const formData = this.exerciseform.getRawValue();
    this.newexercise.set(formData);
    this.log.set({ weight: this.newexercise()?.weight || 0, reps: this.newexercise()?.reps || 0, date: this.newexercise()?.date || "" });
    this.data.set({"id":this.exercise().id, "log": this.log()});
    this.ExerciseService.updateLog(this.data()).subscribe({
      next: (response) => {
        this.responseMessage = response.message; // e.g. "Item created successfully"
        this.newexercise.set(null);
        this.log.set({ weight: 0, reps: 0, date: ""});
        this.data.set({"id":"", "log":{}});
        this.reloadComponent();
      },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
    });
  }
  else {
    console.log("Form is invalid. Please fill in all required fields.");
  }
  }
}
