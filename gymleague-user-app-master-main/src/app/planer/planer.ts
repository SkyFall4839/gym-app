import { Header } from '../components/header/header';
import { Component, OnInit, signal } from '@angular/core';
import { Planservice } from '../services/planservice';
import { Footer } from "../components/footer/footer";
import { plantype } from '../model/plan.type';
import { CreatePlan } from '../createplan/createplan';
import { Log } from '../components/log/log';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-planer',
  imports: [Header, Footer, CreatePlan, Log, ReactiveFormsModule, RouterLink],
  templateUrl: './planer.html',
  styleUrl: './planer.scss',
})

export class Planer implements OnInit {
  plans = signal<Array<plantype>>([]);
  id = signal<number>(0);
  builder: boolean = false;
  openLogId = signal<string | number | null>(null);
  chosenplan = signal<string>("");
  start: boolean = false;

  constructor(private Planservice: Planservice) {}

  planform = new FormGroup({
    plan: new FormControl()
  });

  ngOnInit(): void {
    this.Planservice.getPlans().subscribe({
      next: (data) => {
        this.plans.set(data);
        // Preselect the first plan so "let's go!" always has a plan to start.
        if (data.length > 0 && !this.planform.value.plan) {
          this.planform.patchValue({ plan: data[0].id });
        }
      },
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  openlog(planId: string | number) {
    this.openLogId.update(current => current === planId ? null : planId);
  }

  show() {
    this.builder = !this.builder;
  }

  train() {
    if (this.planform.valid) {
      const formData = this.planform.getRawValue();
      this.chosenplan.set(formData.plan);
      this.start = true;
    }
  }

  onTrainingStop() {
    this.start = false;
  }
}
