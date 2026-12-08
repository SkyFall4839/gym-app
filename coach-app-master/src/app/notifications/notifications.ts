import { Component, OnInit, signal } from '@angular/core';
import { Notificationsservice } from '../services/notificationsservice';
import { Backheader } from '../components/backheader/backheader';

@Component({
  selector: 'app-notifications',
  imports: [Backheader],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class Notifications{
  constructor( private NotificationsServicer:Notificationsservice) {}
  notifications = signal<Array<any>>([]);
  errormessage: string = ""

  ngOnInit(): void {
    this.NotificationsServicer.getNotifications().subscribe({
      next: (data) => {this.notifications.set(data);
        console.log(this.notifications());
      },
      error: (error) => {this.errormessage = error;
}
 })
}
}

