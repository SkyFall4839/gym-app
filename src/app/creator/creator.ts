import { Component } from '@angular/core';
import { Eventcreator } from '../eventcreator/eventcreator';
import { Posting } from '../posting/posting';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';

@Component({
  imports: [Header, Eventcreator, Posting, Footer],
  selector: 'app-creator',
  styleUrl: './creator.scss',
  templateUrl: './creator.html',
})
export class Creator {}
