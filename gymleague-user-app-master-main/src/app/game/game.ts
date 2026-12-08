import { Component, Inject, inject, OnInit, signal } from '@angular/core';
import { Scoreservice } from '../services/scoreservice';
import { scoretype } from '../model/score.type';
import { teamranktype } from '../model/teamrank.type';
import { Footer } from '../components/footer/footer';
import { Planservice } from '../services/planservice';
import { plantype } from '../model/plan.type';
import { Header } from "../components/header/header";
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-game',
  imports: [Footer, Header, RouterLink],
  templateUrl: './game.html',
  styleUrl: './game.scss',
})
export class Game implements OnInit {
  Board = signal<Array<scoretype>>([]);
  Friends = signal<Array<scoretype>>([]);
  Score = signal<scoretype | null>(null);
  Coaches = signal<Array<teamranktype>>([]);
  Gyms = signal<Array<teamranktype>>([]);

  constructor( private ScoreService: Scoreservice) {}

  ngOnInit(): void {
      this.ScoreService.getGBoard().subscribe({
      next: (data) => this.Board.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
    this.ScoreService.getFBoard().subscribe({
      next: (data) => this.Friends.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
    this.ScoreService.getCoachBoard().subscribe({
      next: (data) => this.Coaches.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
    this.ScoreService.getGymBoard().subscribe({
      next: (data) => this.Gyms.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
    this.ScoreService.getScore().subscribe({
      next: (data) => this.Score.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
  }
}

