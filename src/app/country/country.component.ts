import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css']
})
export class CountryComponent {
  countries: string[] = ['India', 'United States', 'Canada', 'Australia', 'Germany']; // 🧩 Dummy data
  newCountry: string = '';

  addCountry() {
    if (this.newCountry.trim() !== '') {
      this.countries.push(this.newCountry.trim());
      this.newCountry = '';
    }
  }

  deleteCountry(index: number) {
    this.countries.splice(index, 1);
  }

  editCountry(index: number) {
    const updated = prompt('Update Country Name:', this.countries[index]);
    if (updated !== null && updated.trim() !== '') {
      this.countries[index] = updated.trim();
    }
  }
    resetForm() {
    this.newCountry = '';
  }
}
