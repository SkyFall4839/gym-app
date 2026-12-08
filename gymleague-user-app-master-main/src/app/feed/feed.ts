import { Header } from '../components/header/header';
import { Component, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../services/postservice';
import { posttype } from '../model/post.type';
import { Footer } from '../components/footer/footer';
import { Posting } from '../posting/posting';
import { Likesservice } from '../services/likesservice';
import { Commentservice } from '../services/commentservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feed',
  imports: [Header, Footer, Posting],
  templateUrl: './feed.html',
  styleUrl: './feed.scss',
})
export class Feed implements OnInit{
  Fpostlist = signal<Array<posttype>>([]);
  builder: boolean = false
  responseMessage = ""

  constructor(private PostService: PostService, private LikeService: Likesservice, private CommentsService: Commentservice, private Router: Router) {}

  ngOnInit(): void {
    this.PostService.getFeed().subscribe({
      next: (data) => this.Fpostlist.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

  show() {
    this.builder = !this.builder
  }
  //adjust
  like(post: string) {
    this.LikeService.like({"post":post}).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        this.reloadComponent();
        },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
    });
  }

  //comment
}
