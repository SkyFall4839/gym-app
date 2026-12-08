import { Component, EventEmitter, HostBinding, inject, OnInit, Output, signal } from '@angular/core';
import { minpers } from '../model/connection.type';
import { Backheader } from "../components/backheader/backheader";
import { ConnectionsService } from '../services/connectionsservice';
import { Stalker } from '../components/stalker/stalker';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chatoverview',
  imports: [Backheader, Stalker],
  templateUrl: './chatoverview.html',
  styleUrl: './chatoverview.scss',
})
export class Chatoverview implements OnInit{
  requests = signal<Array<minpers>>([]);
  friends = signal<Array<minpers>>([]);
  victim = signal("");
  switch = signal(false);
  friend = signal("");
  open = signal(false);



  constructor(private Connectionsservice: ConnectionsService, private router: Router) {}

  ngOnInit(): void {
    this.Connectionsservice.getFriends().subscribe({
      next: (data) => this.friends.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
    this.Connectionsservice.getRequests().subscribe({
      next: (data) => this.requests.set(data),
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  accept(id:string, name:string): void {
    const subject: minpers = {id: id, name: name};
    this.Connectionsservice.accept(subject).subscribe({
      next: (data) => {
        console.log("Request accepted");
        console.log(data);
      },
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  reject(id:string, name:string): void {
    const subject: minpers = {id: id, name: name};
    this.Connectionsservice.reject(subject).subscribe({
      next: (data) => {
        console.log("Request accepted");
        console.log(data);
      },
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  openstalker(subject:string): void {
    this.victim.set(subject);
    this.switch.set(true);
  }

  closeStalker(): void {
    this.switch.set(false)
  }

  openchat(subject:string): void {
    console.log("in transition")
    console.log("subject: " + subject)
    this.router.navigate(['/chattemplate', subject]);
  }
}
