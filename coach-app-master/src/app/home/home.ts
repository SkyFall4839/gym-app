import { Component, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { Profilecontent } from '../components/profilecontent/profilecontent';
import { Footer } from '../components/footer/footer';
import { profiletype } from '../model/profile.type';
import { ProfileService } from '../services/profileservice';
import { Personesheader } from '../components/personesheader/personesheader';

@Component({
  selector: 'app-home',
  imports: [Profilecontent, Personesheader, Footer],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  Hprofilearray = signal<Array<profiletype>>([]);

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.profileService.getHome().subscribe({
      next: (data) => this.Hprofilearray.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
  }
}
