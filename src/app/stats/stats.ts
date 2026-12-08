import { Component, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Footer } from '../components/footer/footer';
import { Personesheader } from '../components/personesheader/personesheader';
import { Statsservice } from '../services/statsservice';
import { gymstatstype } from '../model/gymstats.type';

type bar = { label: string; count: number; percent: number };

// Dashboard with the key numbers of the gym: members, events, posts.
@Component({
  selector: 'app-stats',
  imports: [Personesheader, Footer, DecimalPipe],
  templateUrl: './stats.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './stats.scss',
})
export class Stats implements OnInit {
  stats = signal<gymstatstype | null>(null);
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');

  constructor(private statsService: Statsservice) {}

  ngOnInit(): void {
    this.statsService.getGymStats().subscribe({
      next: (data) => {
        this.stats.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading stats', err);
        this.errorMessage.set('Could not load the statistics.');
        this.loading.set(false);
      },
    });
  }

  // {"male": 3, "female": 1} -> bars sorted by count, with percentages.
  bars(counts: Record<string, number>): bar[] {
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .map(([label, count]) => ({ label, count, percent: total ? Math.round((100 * count) / total) : 0 }))
      .sort((a, b) => b.count - a.count);
  }

  // Most frequent value, e.g. the favourite discipline.
  favourite(counts: Record<string, number>): string {
    return this.bars(counts)[0]?.label ?? '–';
  }
}
