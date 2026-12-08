import { Component, ChangeDetectionStrategy, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Eventsservicer } from '../services/eventsservice';

@Component({
  selector: 'app-eventcreator',
  imports: [ReactiveFormsModule],
  templateUrl: './eventcreator.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './eventcreator.scss',
})
export class Eventcreator {

  @Output() created = new EventEmitter<void>();

  constructor(private eventService: Eventsservicer) {}

  eventform = new FormGroup({
    id: new FormControl("", { nonNullable: true }),
    name: new FormControl('', { nonNullable: true }),
    description: new FormControl('', { nonNullable: true }),
    owner: new FormControl(1, { nonNullable: true }), //add from glob variables
    ownername: new FormControl('a', { nonNullable: true }),
    location: new FormControl('', { nonNullable: true }),
    date: new FormControl('', { nonNullable: true }),
    invited: new FormControl(null, { nonNullable: false }),
  });

  upload(): void {
    if (this.eventform.valid) {
      const formData = this.eventform.getRawValue();
      this.eventService.createEvent(formData).subscribe({
        next: (response) => {
          console.log('Event created successfully:', response);
          this.eventform.reset();
          this.created.emit();
        },
        error: (error) => {
          console.error('Error creating event:', error);
        },
      });
    }
  }
}
