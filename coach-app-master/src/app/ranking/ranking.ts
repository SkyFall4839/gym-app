import { Component, ChangeDetectionStrategy, OnInit, computed, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';
import { Scoreservice } from '../services/scoreservice';
import { ProfileService } from '../services/profileservice';
import { teamranktype } from '../model/teamrank.type';

// Team sport: the coach's own team score and place, plus the coach and gym leagues.
@Component({
  selector: 'app-ranking',
  imports: [Header, Footer],
  templateUrl: './ranking.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ranking.scss',
})
export class Ranking implements OnInit {
  coaches = signal<Array<teamranktype>>([]);
  gyms = signal<Array<teamranktype>>([]);
  myId = signal<string>('');
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');

  // The logged-in coach's own entry in the coach league.
  me = computed(() => this.coaches().find((c) => c.id === this.myId()) ?? null);

  constructor(private scoreService: Scoreservice, private profileService: ProfileService) {}

  ngOnInit(): void {
    forkJoin({
      me: this.profileService.getMe(),
      coaches: this.scoreService.getCoachBoard(),
      gyms: this.scoreService.getGymBoard(),
    }).subscribe({
      next: ({ me, coaches, gyms }) => {
        this.myId.set(me.userid);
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
}
