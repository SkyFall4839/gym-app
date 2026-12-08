import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import { Exerciseservice } from '../services/exerciseservice';
import { Planservice } from '../services/planservice';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-createplan',
  imports: [ReactiveFormsModule, FormsModule,],
  templateUrl: './createplan.html',
  styleUrl: './createplan.scss',
})

export class CreatePlan implements OnInit {
  exerciselist: string[] = [];
  exercisedb: any[] = [{}];
  responseMessage = ""
  trainingsplan!: FormGroup;
  isLoading = false;
  errorMessage = "";

  constructor(private PlanService: Planservice, private ExerciseService: Exerciseservice, private fb: FormBuilder, private cdr: ChangeDetectorRef) {};

  ngOnInit(): void {
    this.initializer()
  }

  async initializer(): Promise<void> {
    console.log("in createplan")
    this.isLoading = true;
    this.errorMessage = '';

    try {
      // 1. Pause execution until backend HTTP GET completes
      const data = await firstValueFrom(this.ExerciseService.getBlueprints());
      
      // 2. Assign response data to local property
      this.exercisedb = data;

      // 3. Run any dependent logic safely knowing 'this.exercisedb' is populated
      this.initializeFormOrState();

    } catch (err) {
      this.errorMessage = 'Could not connect to backend service.';
      console.error('HTTP Error:', err);
    } finally {
      // 4. Always runs after success or error
      this.isLoading = false;
    }

    this.trainingsplan = this.fb.group({
      name: new FormControl("", {nonNullable:true}),
      coach: new FormControl("", {nonNullable:true}),
      day: new FormControl(""),

      // Multi-select (Checkboxes using FormArray)
      selectedMultiItems: this.fb.array([])
    });

    this.cdr.markForCheck();


    // Populate boolean controls in FormArray for each item
    this.addCheckboxes();
  }

  private initializeFormOrState(): void {
    console.log('Total blueprints loaded:', this.exercisedb.length);
  }

  // Getter for easy access to the FormArray in the template
  get multiItemsFormArray(): FormArray {
    console.log("in get multiitemsformarray");
    return this.trainingsplan.get('selectedMultiItems') as FormArray;
  }

  private addCheckboxes(): void {
    console.log("in addcheckboxes")
    this.exercisedb.forEach(({}) => {
      this.multiItemsFormArray.push(new FormControl(false));
    },
  console.log(this.multiItemsFormArray));
  }

  create() {
    console.log("in create")
    const exerciselist = this.trainingsplan.value.selectedMultiItems
      .map((checked: boolean, index: number) => (checked ? this.exercisedb[index] : null))
      .filter((value: any | null) => value !== null);
    console.log(this.exerciselist)
    console.log("in create")
    if (this.trainingsplan.valid) {
      const formData = this.trainingsplan.getRawValue();
      //post 
    console.log(formData) 
    const finaldata = {
      "name": formData.name,
      "coach": formData.coach,
      "day": formData.day,
      "exercises": exerciselist
    }
    this.PlanService.createPlan(finaldata).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        this.exerciselist = []
        this.trainingsplan.reset()
      },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
    });
  }    
  }
}
