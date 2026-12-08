import { Header } from '../components/header/header';
import { Component, signal } from '@angular/core';
import { Footer } from "../components/footer/footer";
import { Invited } from "../components/invited/invited";
import { Open } from "../components/open/open";

@Component({
  selector: 'app-events',
  imports: [Header, Footer, Invited, Open],
  templateUrl: './events.html',
  styleUrl: './events.scss',
})
export class Events {
  selector = signal<boolean>(true);

  changeopen(): void {
    this.selector.set(false);
  }

  changeclosed(): void {
    this.selector.set(true);
  }
}
