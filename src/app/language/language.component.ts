import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-language',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './language.component.html',
  styleUrls: ['./language.component.css']
})
export class LanguageComponent {
  languages: string[] = ['English', 'Hindi', 'French', 'German'];  
  newLanguage: string = '';  

  addLanguage() {
    if (this.newLanguage.trim() !== '') {
      this.languages.push(this.newLanguage.trim());
      this.newLanguage = '';
    }
  }

  deleteLanguage(index: number) {
    this.languages.splice(index, 1);
  }

  editLanguage(index: number) {
    const updated = prompt('Update Language Name:', this.languages[index]);
    if (updated !== null && updated.trim() !== '') {
      this.languages[index] = updated.trim();
    }
  }
   
    resetForm() {
    this.newLanguage = '';
  }
}
