import { Component, OnInit, signal } from '@angular/core';
import { Backheader } from '../components/backheader/backheader';
import { FormControl, FormGroup, ReactiveFormsModule} from "@angular/forms";
import { profiletype } from '../model/profile.type';
import { ProfileService } from '../services/profileservice';
import { Membershipservice } from '../services/membershipservice';

@Component({
  selector: 'app-profilesettings',
  imports: [Backheader, ReactiveFormsModule],
  templateUrl: './profilesettings.html',
  styleUrl: './profilesettings.scss',
})
export class Profilesettings implements OnInit{
  me = signal<profiletype | null>(null);
  new = signal<profiletype | null>(null);
  responseMessage = "";
  selectedFile: File | null = null;

  constructor(private ProfileService:ProfileService, private MembershipService:Membershipservice) {}

    ngOnInit(): void {
      this.ProfileService.getMe().subscribe({
        next: (response) => {
          this.me.set(response);
          // Show the current values in the form.
          this.updateform.patchValue(response as any);
          },
        error: (err) => {
          console.error('Error posting data:', err);
          this.responseMessage = 'Failed to create item.';
        }
      })
    }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  updateform = new FormGroup({
    niveau: new FormControl("", {nonNullable:true}),
    discipline: new FormControl("", {nonNullable:true}),
    gender: new FormControl("", {nonNullable:true}),
    description: new FormControl("", {nonNullable:true}),
  })

  authentform = new FormGroup({
    authentcode: new FormControl("", {nonNullable:true})
  })

  changeprofilepic() {
    if (this.selectedFile) {
      const formData = new FormData();
      formData.append('image', this.selectedFile, this.selectedFile.name);

      console.log(formData)

      this.ProfileService.changePic(formData).subscribe({
        next: (response) => {
          this.responseMessage = response;
          console.log("success")
          this.selectedFile = null;
        },
        error: (err) => {
          console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
        }
      })
    }
  }
  

  update() {
    console.log("update")
    if (this.updateform.valid) {
      const formData = this.updateform.getRawValue();
      this.ProfileService.update(formData).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
      })
    }
    //send it
  }

  authent() {
    console.log("authent")
    if (this.authentform.valid) {
      const formData = this.authentform.getRawValue();
      this.MembershipService.authent(formData).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
      })
    }}
}
