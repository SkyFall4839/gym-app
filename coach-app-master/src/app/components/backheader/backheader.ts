import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-backheader',
  imports: [RouterLink],
  templateUrl: './backheader.html',
  styleUrl: './backheader.scss',
})
export class Backheader {
  private location = inject(Location);

  goBack(): void {
    this.location.back();
  }
}
