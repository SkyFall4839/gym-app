import { Component, input, OnInit, signal } from '@angular/core';
import { ConnectionsService } from '../../services/connectionsservice';
import { Backheader } from '../backheader/backheader';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chattemplate',
  imports: [Backheader, ReactiveFormsModule],
  templateUrl: './chattemplate.html',
  styleUrl: './chattemplate.scss',
})
export class Chattemplate implements OnInit {
  subject = input.required<string>();
  messages = signal<Array<any>>([]);
  responsemessage = signal<string>("");
  constructor(private Connectionsservice: ConnectionsService, private Router:Router) {}

  messageform = new FormGroup({
    message: new FormControl("", {nonNullable:true})
  })

  ngOnInit(): void {
    console.log("Chattemplate initialized with subject: " + this.subject());
    this.Connectionsservice.chat(this.subject()).subscribe({
      next: (data) => {
        console.log("Chat data received");
        console.log(data);
        this.messages.set(data.messages);
        console.log("Messages set");
        console.log(this.messages());
      },
      error: (err) => console.error('Error connecting to backend', err)
    });
  }

  reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

  sendMessage() {
    if (this.messageform.valid == true) {
      const formdata = this.messageform.getRawValue();
      this.Connectionsservice.send(formdata, this.subject()).subscribe({
        next: (data) => this.responsemessage.set(data),
        error: (error) => this.responsemessage.set(error)
      })
    }
    this.reloadComponent();
  }
}