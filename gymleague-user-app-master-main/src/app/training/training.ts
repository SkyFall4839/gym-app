import { ChangeDetectorRef, Component, EventEmitter, HostBinding, OnInit, Output, input, effect } from '@angular/core';
import { Exerciseservice } from '../services/exerciseservice';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-training',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './training.html',
  styleUrl: './training.scss',
})
export class Training implements OnInit {
  isLoading: boolean = true;
  planid = input<string>();
  plan!: any;
  currentindex: number = 0;
  responseMessage = '';
  private hasLoadedOnce = false;
  saved = false;

  exerciseform = new FormGroup({
    weight: new FormControl(0, [Validators.required]),
    reps: new FormControl(0, [Validators.required]),
  });

  @HostBinding('class.fullscreen') isFullscreen = true;
  @Output() stop = new EventEmitter();

  constructor(
    private ExerciseService: Exerciseservice,
    private cdr: ChangeDetectorRef
  ) {
    // Safely wait for planid to populate from router/parent component
    effect(() => {
      const id = this.planid();
      if (id && !this.hasLoadedOnce) {
        this.loadPlan(String(id));
      }
    });
  }

  ngOnInit(): void {
    console.log("Initializing training component");
    console.log(this.isLoading);
    const id = this.planid();
    if (id && !this.hasLoadedOnce) {
      this.loadPlan(String(id));
    }
  }

  loadPlan(id: string) {
    console.log(this.isLoading);
    console.log("starting to load");
    this.hasLoadedOnce = true;
    this.isLoading = true;
    
    this.ExerciseService.getExercisesTraining(id).subscribe({
      next: (data) => {
        this.plan = data || [];
        console.log('Loaded exercise plan:', this.plan);
        this.isLoading = false;
        this.updateFormForCurrentExercise();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load exercise plan:', err);
        this.responseMessage = 'Failed to load plan.';
        this.plan = [];
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // The backend sends the whole history: log = [[weight, reps, date], ...].
  // The most recent entry is the last one.
  lastLog(exercise: any): [number, number, string] {
    const log = exercise?.log;
    return log?.length ? log[log.length - 1] : [0, 0, ''];
  }

  updateFormForCurrentExercise() {
    const currentEx = this.plan?.[this.currentindex];
    if (currentEx) {
      const [weight, reps] = this.lastLog(currentEx);
      this.exerciseform.patchValue({
        weight: weight || 0,
        reps: reps || 0,
      });
    }
  }

  next() {
    if (this.plan && this.currentindex < this.plan.length - 1) {
      this.saved = false;
      this.currentindex++;
      this.updateFormForCurrentExercise();
    }
  }

  previous() {
    if (this.currentindex > 0) {
      this.currentindex--;
      this.updateFormForCurrentExercise();
    }
  }

  save() {
    if (this.exerciseform.valid && this.plan?.length > 0) {
      const currentEx = this.plan[this.currentindex];
      const formValues = this.exerciseform.getRawValue();
      this.saved = true;

      const payload = {
        id: currentEx.id,
        log: {
          weight: formValues.weight || 0,
          reps: formValues.reps || 0,
          date: new Date().toISOString() 
        }
      };

      this.ExerciseService.updateLog(payload).subscribe({
        next: (response: any) => {
          this.responseMessage = response?.message || 'Saved successfully!';
          // Keep the local history in sync so "previous" shows the new values.
          currentEx.log = [...(currentEx.log || []), [payload.log.weight, payload.log.reps, payload.log.date.split('T')[0]]];
        },
        error: (err) => {
          console.error('Error posting data:', err);
          this.responseMessage = 'Failed to save log.';
        }
      });
    } else {
      console.warn('Form is invalid or plan is empty.');
    }
  }
}