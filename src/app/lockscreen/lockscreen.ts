import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/authservice';
import { Router } from '@angular/router';


@Component({
  selector: 'app-lockscreen',
  imports: [ReactiveFormsModule],
  templateUrl: './lockscreen.html',
  styleUrl: './lockscreen.scss',
})
export class Lockscreen implements OnInit {
  islocked: boolean = true;
  loading = false;
  errorMessage = '';

  constructor(private AuthService: AuthService, private router: Router) {}

  lockscreenForm = new FormGroup({
    username: new FormControl("", { nonNullable: true }),
    password: new FormControl("", { nonNullable: true })
  })

  ngOnInit(): void {
    console.log('Lockscreen component initialized');
    this.islocked = !this.AuthService.isLoggedIn();
  }

  onSubmit() {
    if (this.lockscreenForm.valid) {
      const formData = this.lockscreenForm.getRawValue();
      console.log("Form Data: %o", formData);
      this.errorMessage = '';
      this.loading = true;
      this.AuthService.login({"username": formData.username, "password": formData.password}).subscribe({
        next: (response) => {
          this.loading = false;
          this.islocked = !this.AuthService.isLoggedIn();         
          console.log('Form submitted:', formData);
          this.router.navigate(['/stats']);},
        error: (error) => {
          console.error('Login failed:', error);
          this.loading = false;
          // status 0 = no answer (no internet, server asleep, or blocked)
          this.errorMessage = error.status === 401
            ? 'wrong username or password'
            : error.status === 0
              ? 'server not reachable - check your internet and try again in a minute'
              : 'login failed (' + error.status + ')';
        }
      });
    }
      // Handle form submission logic here
    else {
      console.log('Form is invalid');
    }
  }

}
