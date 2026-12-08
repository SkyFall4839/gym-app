import { Component, computed, input, OnInit, signal } from '@angular/core';
import { Exerciseservice } from '../../services/exerciseservice';
import { plantype } from '../../model/plan.type';

type LogTuple = [number, number]; // [weight, reps]
type ExercisePlanData = Record<string, Record<string, LogTuple[]>>;

@Component({
  selector: 'app-log',
  imports: [],
  templateUrl: './log.html',
  styleUrl: './log.scss',
})
export class Log implements OnInit {
  dates = signal<ExercisePlanData>({});
  plan = input.required<plantype>();

  // Automatically builds headers and aligned rows whenever `dates` updates
  tableMatrix = computed(() => {
    const rawData = this.dates();
    const dateKeys = Object.keys(rawData);

    // 1. Collect all unique exercise names across all dates for the columns
    const exerciseSet = new Set<string>();
    Object.values(rawData).forEach((exercisesForDay) => {
      Object.keys(exercisesForDay).forEach((exerciseName) => {
        exerciseSet.add(exerciseName);
      });
    });
    const headers = Array.from(exerciseSet);

    // 2. Map each date into a row with cells aligned to `headers`
    const rows = dateKeys.map((date) => ({
      date,
      cells: headers.map((exerciseName) => {
        const sets = rawData[date][exerciseName] ?? [];
        return sets.map(([weight, reps]) => `${weight} / ${reps}`);
      }),
    }));

    return { headers, rows };
  });

  constructor(private ExerciseService: Exerciseservice) {}

  ngOnInit(): void {
    this.ExerciseService.getExercisesPlan(this.plan().id).subscribe({
      next: (data) => {
        this.dates.set(data);
        console.log('Loaded exercise plan:', this.dates());
      },
      error: (err) => console.error('Error connecting to backend', err),
    });
  }
}

