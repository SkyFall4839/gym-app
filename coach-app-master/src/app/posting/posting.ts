import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PostService } from '../services/postservice';

@Component({
  selector: 'app-posting',
  imports: [ ReactiveFormsModule],
  templateUrl: './posting.html',
  styleUrl: './posting.scss',
})
export class Posting {
  responseMessage = ""
  selectedFile: File | null = null;

  constructor(private PostService: PostService) {}

  postform = new FormGroup({
    title: new FormControl("", {nonNullable:true}),
    description: new FormControl("", {nonNullable:true}),
  })

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }


  posting(): void {
    if (this.postform.valid && this.selectedFile) {
      const formData = new FormData();
      formData.append('image', this.selectedFile, this.selectedFile.name);
      formData.append('title', this.postform.value.title || '');
      formData.append('description', this.postform.value.description || '');

      console.log(formData)
      
      this.PostService.createPost(formData).subscribe({
      next: (response) => {
        this.responseMessage = response; // e.g. "Item created successfully"
        // empty anything?
        console.log("succes")
        this.postform.reset();
        this.selectedFile = null;
        },
      error: (err) => {
        console.error('Error posting data:', err);
        this.responseMessage = 'Failed to create item.';
      }
      })

  }}  
}
