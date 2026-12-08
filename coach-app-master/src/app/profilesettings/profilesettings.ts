import { Component, OnInit, signal } from '@angular/core';
import { Backheader } from '../components/backheader/backheader';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { profiletype } from '../model/profile.type';
import { ProfileService } from '../services/profileservice';

// Edit the own profile: picture and the fields this role may change.
@Component({
  selector: 'app-profilesettings',
  imports: [Backheader, ReactiveFormsModule],
  templateUrl: './profilesettings.html',
  styleUrl: './profilesettings.scss',
})
export class Profilesettings implements OnInit {
  me = signal<profiletype | null>(null);
  responseMessage = '';
  selectedFile: File | null = null;

  updateform = new FormGroup({
    niveau: new FormControl('', { nonNullable: true }),
    discipline: new FormControl('', { nonNullable: true }),
    description: new FormControl('', { nonNullable: true }),
  });

  constructor(private ProfileService: ProfileService) {}

  ngOnInit(): void {
    this.ProfileService.getMe().subscribe({
      next: (response) => {
        this.me.set(response);
        this.updateform.patchValue(response as any);
      },
      error: (err) => {
        console.error('Error loading profile:', err);
        this.responseMessage = 'Could not load your profile.';
      },
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  changeprofilepic() {
    if (this.selectedFile) {
      const formData = new FormData();
      formData.append('image', this.selectedFile, this.selectedFile.name);
      this.ProfileService.changePic(formData).subscribe({
        next: () => {
          this.responseMessage = 'Picture changed.';
          this.selectedFile = null;
          this.ngOnInit();
        },
        error: (err) => {
          console.error('Error uploading picture:', err);
          this.responseMessage = 'Could not change the picture.';
        },
      });
    }
  }

  update() {
    if (this.updateform.valid) {
      this.ProfileService.update(this.updateform.getRawValue() as any).subscribe({
        next: () => (this.responseMessage = 'Profile saved.'),
        error: (err) => {
          console.error('Error saving profile:', err);
          this.responseMessage = 'Could not save your profile.';
        },
      });
    }
  }
}
