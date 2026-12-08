import { Component, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';
import { Scoreservice } from '../services/scoreservice';
import { scoretype } from '../model/score.type';
import { teamranktype } from '../model/teamrank.type';

type league = 'users' | 'coaches' | 'gyms';

// Overview of all three leagues: users, coaches (team score) and gyms (team score).
@Component({
  selector: 'app-ranking',
  imports: [Header, Footer],
  templateUrl: './ranking.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ranking.scss',
})
export class Ranking implements OnInit {
  users = signal<Array<scoretype>>([]);
  coaches = signal<Array<teamranktype>>([]);
  gyms = signal<Array<teamranktype>>([]);
  selected = signal<league>('gyms');
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');

  constructor(private scoreService: Scoreservice) {}

  ngOnInit(): void {
    forkJoin({
      users: this.scoreService.getUserBoard(),
      coaches: this.scoreService.getCoachBoard(),
      gyms: this.scoreService.getGymBoard(),
    }).subscribe({
      next: ({ users, coaches, gyms }) => {
        this.users.set(users);
        this.coaches.set(coaches);
        this.gyms.set(gyms);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading rankings', err);
        this.errorMessage.set('Could not load the rankings.');
        this.loading.set(false);
      },
    });
  }

  select(l: league): void {
    this.selected.set(l);
  }
}
