import { Component, OnInit, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { Footer } from '../components/footer/footer';
import { Header } from '../components/header/header';
import { profiletype } from '../model/profile.type';
import { ProfileService } from '../services/profileservice';
import { Membershipservice } from '../services/membershipservice';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

// Search users by name and add them as members of this gym.
@Component({
  selector: 'app-authent',
  imports: [Header, Footer, ReactiveFormsModule],
  templateUrl: './authent.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './authent.scss',
})
export class Authent implements OnInit {
  results = signal<Array<profiletype>>([]);
  // Only normal users (role 1) can become members; coaches and gyms are hidden.
  users = computed(() => this.results().filter((p) => p.role === undefined || p.role === 1));
  // Result per user id: 'added' or 'error', plus the message shown under the button.
  status = signal<Record<string, 'added' | 'error'>>({});
  messages = signal<Record<string, string>>({});

  constructor(private profileService: ProfileService, private membershipService: Membershipservice) {}

  searchForm = new FormGroup({
    searchTerm: new FormControl("", {nonNullable: true, validators: [Validators.required]})
  });

  ngOnInit(): void {
   this.searchForm.controls.searchTerm.valueChanges
      .pipe(
        // Wait 300ms after the user stops typing
        debounceTime(300),
        // Only trigger if the search term actually changed
        distinctUntilChanged(),
        // Switch to the latest search request, canceling previous pending requests
        switchMap((term) => this.profileService.searchProfile(term))
      )
      .subscribe((profiles) => {
        this.results.set(profiles);
      });
    }

  authent(userid: string): void {
    this.membershipService.authentCoachee(userid).subscribe({
      next: () => this.setResult(userid, 'added', 'added as member'),
      error: (err) => this.setResult(userid, 'error', err.error?.error ?? 'could not add this user'),
    });
  }

  private setResult(userid: string, state: 'added' | 'error', message: string): void {
    this.status.update((s) => ({ ...s, [userid]: state }));
    this.messages.update((m) => ({ ...m, [userid]: message }));
  }
}
