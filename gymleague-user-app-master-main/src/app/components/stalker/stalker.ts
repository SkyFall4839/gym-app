import { Component, EventEmitter, HostBinding, inject, input, OnInit, Output, signal } from '@angular/core';
import { ProfileService } from '../../services/profileservice';
import { PostService } from '../../services/postservice';
import { profiletype } from '../../model/profile.type';
import { posttype } from '../../model/post.type';
import { Likesservice } from '../../services/likesservice';

@Component({
  selector: 'app-stalker',
  imports: [],
  templateUrl: './stalker.html',
  styleUrl: './stalker.scss',
})
export class Stalker implements OnInit{
  victim = input.required<string>();
  victimdata = signal<Array<profiletype>>([]);
  victimpost = signal<Array<posttype>>([]);
  responseMessage = "";

  @HostBinding('class.fullscreen') isFullscreen = true;
  @Output() stop = new EventEmitter();

  //get em data
  constructor(private ProfileService: ProfileService, private PostService: PostService, private LikeService: Likesservice) {}

  ngOnInit(): void {
    this.ProfileService.getProfile(String(this.victim())).subscribe({
      next: (data) => this.victimdata.set([data]),
      error: (err) => console.error('Error connecting to backend', err)
    });
    this.PostService.getFeed().subscribe({
      next: (data) => this.victimpost.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  //decide which func to include -> follow if not yet(friendsservicer?), like posts, comment...
  //adjust
  like(post: string) {
    this.LikeService.like(post).subscribe({
      next: (response) => this.responseMessage = response,
      error: (err) => this.responseMessage = err
    })
  }

  finish() {
    this.stop.emit();
  }
}
