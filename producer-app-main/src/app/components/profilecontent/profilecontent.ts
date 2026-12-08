import { Component, input, Input } from '@angular/core';
import { profiletype } from '../../model/profile.type';
import { ConnectionsService } from '../../services/connectionsservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profilecontent',
  imports: [],
  templateUrl: './profilecontent.html',
  styleUrl: './profilecontent.scss',
})

export class Profilecontent {
  profile = input.required<profiletype | null>();
  notcontacted = input<boolean>(false)
  data = {"name":"", "id":""}
  responseMessage = ""
  
  constructor(private ConnectionsService: ConnectionsService, private Router: Router) {}

    reloadComponent() {
    const currentUrl = this.Router.url;
    this.Router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.Router.navigate([currentUrl]);
    });
  }

  contact() {
    const prof = this.profile();

  // 2. Check the local variable for null
  if (prof == null) {
    return;}

    this.data = {"name":prof.username, "id":prof.userid}
    this.ConnectionsService.add(this.data).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        this.reloadComponent();
      },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to contact';
      }
    });
  }

  accept() {
    const prof = this.profile();

  // 2. Check the local variable for null
  if (prof == null) {
    return;}
    this.data = {"name":prof.username, "id":prof.userid}
    this.ConnectionsService.accept(this.data).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        this.reloadComponent();
      },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to contact';
      }
    });
  }

}