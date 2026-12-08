import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import { Exerciseservice } from '../services/exerciseservice';
import { Planservice } from '../services/planservice';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-createplan',
  imports: [ReactiveFormsModule, FormsModule,],
  templateUrl: './createplan.html',
  styleUrl: './createplan.scss',
})

export class CreatePlan implements OnInit {
  exerciselist: string[] = [];
  exercisedb: any[] = [];
  responseMessage = "";
  trainingsplan!: FormGroup;
  isLoading = false;
  errorMessage = "";

  constructor(
    private PlanService: Planservice, 
    private ExerciseService: Exerciseservice, 
    private fb: FormBuilder, 
    private cdr: ChangeDetectorRef,
    private Router: Router
  ) {};

  ngOnInit(): void {
    // Initialize the form structure immediately with validators
    this.trainingsplan = this.fb.group({
      name: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.minLength(1)] }),
      coach: new FormControl("", { nonNullable: true, validators: [Validators.required] }),
      day: new FormControl("", { validators: [Validators.required] }),

      // Multi-select with a custom validator ensuring at least one checkbox is checked
      selectedMultiItems: this.fb.array([], this.minSelectedCheckboxes(1))
    });

    this.initializer();
  }

  async initializer(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const data = await firstValueFrom(this.ExerciseService.getBlueprints());
      this.exercisedb = data;
      this.initializeFormOrState();
      
      // Populate checkboxes after data is loaded
      this.addCheckboxes();
    } catch (err) {
      this.errorMessage = 'Could not connect to backend service.';
      console.error('HTTP Error:', err);
    } finally {
      this.isLoading = false;
      this.cdr.markForCheck();
    }
  }

  private initializeFormOrState(): void {
    console.log('Total blueprints loaded:', this.exercisedb.length);
  }

  // Getter for easy access to the FormArray in the template
  get multiItemsFormArray(): FormArray {
    return this.trainingsplan.get('selectedMultiItems') as FormArray;
  }

  private addCheckboxes(): void {
    this.exercisedb.forEach(() => {
      this.multiItemsFormArray.push(new FormControl(false));
    });
  }

  // Custom validator to ensure at least `min` checkboxes are selected
  private minSelectedCheckboxes(min = 1) {
    return (formArray: any) => {
      const totalSelected = formArray.controls
        .map((control: any) => control.value)
        .reduce((prev: number, next: boolean) => prev + (next ? 1 : 0), 0);
      return totalSelected >= min ? null : { required: true };
    };
  }

  reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

  create() {
    // If the form is invalid, mark all controls as touched to display errors and stop submission
    if (this.trainingsplan.invalid) {
      this.trainingsplan.markAllAsTouched();
      this.responseMessage = 'Please fill out all required fields and select at least one exercise.';
      return;
    }

    const formData = this.trainingsplan.getRawValue();
    const exerciselist = formData.selectedMultiItems
      .map((checked: boolean, index: number) => (checked ? this.exercisedb[index] : null))
      .filter((value: any | null) => value !== null);

    const finaldata = {
      "name": formData.name,
      "coach": formData.coach,
      "day": formData.day,
      "exercises": exerciselist
    };

    this.PlanService.createPlan(finaldata).subscribe({
      next: (response) => {
        this.responseMessage = "Item created successfully";
        this.trainingsplan.reset(); 
        this.reloadComponent();},
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
    });
  }
}
