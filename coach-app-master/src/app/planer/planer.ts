import { Component, OnInit, signal } from '@angular/core';
import { Planservice } from '../services/planservice';
import { Footer } from "../components/footer/footer";
import { Header } from '../components/header/header';
import { plantype } from '../model/plan.type';
import { CreatePlan } from '../createplan/createplan';
import { Log } from '../components/log/log';

@Component({
  selector: 'app-planer',
  imports: [Header, Footer, CreatePlan, Log],
  templateUrl: './planer.html',
  styleUrl: './planer.scss',
})
export class Planer implements OnInit{
  plans = signal<Array<plantype>>([]);
  id = signal<number>(0);
  builder: boolean = false;
  openLogId = signal<string | null>(null);

  constructor(private Planservice: Planservice) {}

  ngOnInit(): void {
    this.Planservice.getPlans().subscribe({
      next: (data) => this.plans.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });  }

  // Show the training log of one plan at a time.
  openlog(id: string) {
    this.openLogId.update((open) => (open === id ? null : id));
  }

  show() {
    console.log("in show")
    this.builder = !this.builder
    console.log("switched")
  }


}
