import { Component, inject, OnInit, signal } from '@angular/core';
import { Eventsservicer } from '../../services/eventsservice';
import { eventtype } from '../../model/event.type';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invited',
  imports: [ReactiveFormsModule],
  templateUrl: './invited.html',
  styleUrl: './invited.scss',
})
export class Invited implements OnInit{
  events = signal<Array<eventtype>>([]);
  reason = signal<any>({
    "id":"",
    "reason":""
  });
  responseMessage =  ""

  cancleform = new FormGroup({
    reason: new FormControl("", { nonNullable: true})});

  constructor(private EventService: Eventsservicer, private Router: Router) {}


  ngOnInit() {

    this.EventService.getPrivevents().subscribe({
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

  cancle(id: string, reason: string): void {
  console.log("in cancle function");
  if (!reason.trim()) return;

  const formData = {
    id: id,
    reason: reason.trim()
  };
  console.log("formData", formData);

  this.EventService.cancelEvent(formData).subscribe({
    next: (response) => {
      this.responseMessage = response.message;
      this.reloadComponent();
    },
    error: (err) => {
      console.error('Error posting data:', err);
      this.responseMessage = 'Failed to create item.';
    }
  });
}
}
