import { Component, inject, OnInit, signal } from '@angular/core';
import { eventtype } from '../../model/event.type';
import { Eventsservicer } from '../../services/eventsservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-open',
  imports: [],
  templateUrl: './open.html',
  styleUrl: './open.scss',
})
export class Open implements OnInit{
  events = signal<Array<eventtype>>([]);
  responseMessage = ""
  data = {"id":""}

  constructor(private EventService: Eventsservicer, private Router: Router) {}

  ngOnInit(): void {
      this.EventService.getPubevents().subscribe({
      next: (data) => this.events.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
  }
  reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

  suscribe(id: string): void {
    this.data = {"id":id}
    this.EventService.suscribeEvent(this.data).subscribe({
    next: (response) => {
      this.responseMessage = response.message; // e.g. "Item created successfully"
      this.reloadComponent();
    },
    error: (err) => {
      console.error('Error posting data:', err);
      this.responseMessage = 'Failed to create item.';
    }
    } )
  }

  
}
