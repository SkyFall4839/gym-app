import { Component, inject, OnInit, signal, Input} from '@angular/core';
import { ProfileService } from '../services/profileservice';
import { profiletype } from '../model/profile.type';
import { Profilecontent } from '../components/profilecontent/profilecontent';
import { Footer } from '../components/footer/footer';
import { Personesheader } from "../components/personesheader/personesheader";


@Component({
  selector: 'app-home',
  imports: [Profilecontent, Footer, Personesheader],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  Hprofilearray = signal<Array<profiletype>>([]);

  constructor(private ProfileService:ProfileService) {}

  ngOnInit(): void {
    this.ProfileService.getHome().subscribe({
      next: (data) => {
        console.log('Backend payload received:', data); // Verify data shape in console
        this.Hprofilearray.set(data);},
      error: (err) => console.error('Error connecting to backend', err)
    });
  }
}
