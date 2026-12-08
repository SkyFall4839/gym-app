import { Component } from '@angular/core';
import { Backheader } from '../components/backheader/backheader';

@Component({
  selector: 'app-about',
  imports: [Backheader],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
