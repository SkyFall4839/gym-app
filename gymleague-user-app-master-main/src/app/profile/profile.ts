import { Component, inject, OnInit, signal } from '@angular/core';
import { Profilecontent } from '../components/profilecontent/profilecontent';
import { Backheader } from '../components/backheader/backheader';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProfileService } from '../services/profileservice';
import { profiletype } from '../model/profile.type';
@Component({
  selector: 'app-profile',
  imports: [Profilecontent, Backheader, RouterLink, RouterLinkActive],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit{
  me = signal<profiletype | null>(null);
  responseMessage = ""

  constructor(private ProfileService:ProfileService) {}
  ngOnInit(): void {
    this.ProfileService.getMe().subscribe({
      next: (response) => {
        this.me.set(response); // e.g. "Item created successfully"
        },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
    })
  }

}