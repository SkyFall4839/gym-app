import { Component, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';
import { Eventcreator } from '../eventcreator/eventcreator';
import { Eventsservicer } from '../services/eventsservice';
import { owneventtype } from '../model/ownevent.type';

// Overview of the events the producer has created, plus the form to create a new one.
@Component({
  selector: 'app-events',
  imports: [Header, Footer, Eventcreator],
  templateUrl: './events.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './events.scss',
})
export class Events implements OnInit {
  events = signal<Array<owneventtype>>([]);
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');
  creator: boolean = false;
  openId = signal<string>('');   // event whose attendee list is expanded

  constructor(private eventService: Eventsservicer) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.eventService.getOwnEvents().subscribe({
      next: (data) => {
        this.events.set(data);
        this.errorMessage.set('');
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading events', err);
        this.errorMessage.set('Could not load your events.');
        this.loading.set(false);
      },
    });
  }

  changecreator(): void {
    this.creator = !this.creator;
  }

  // Called by the event creator after a successful save.
  onCreated(): void {
    this.creator = false;
    this.load();
  }

  toggleAttendees(id: string): void {
    this.openId.set(this.openId() === id ? '' : id);
  }
}
