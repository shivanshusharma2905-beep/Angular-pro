import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-district',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './district.component.html',
  styleUrls: ['./district.component.css']
})
export class DistrictComponent {

  countries: string[] = ['India', 'United States', 'Canada'];
  allStates: { country: string; states: string[] }[] = [
    { country: 'India', states: ['Maharashtra', 'Gujarat', 'Karnataka'] },
    { country: 'United States', states: ['California', 'Texas', 'Florida'] },
    { country: 'Canada', states: ['Ontario', 'Quebec', 'Alberta'] }
  ];

  districts: { country: string; state: string; name: string }[] = [
    { country: 'India', state: 'Maharashtra', name: 'Mumbai' },
    { country: 'India', state: 'Gujarat', name: 'Ahmedabad' },
    { country: 'United States', state: 'California', name: 'Los Angeles' }
  ];

  selectedCountry: string = '';
  selectedState: string = '';
  newDistrict: string = '';

  get states(): string[] {
    const item = this.allStates.find(s => s.country === this.selectedCountry);
    return item ? item.states : [];
  }

  addDistrict() {
    if (this.selectedCountry && this.selectedState && this.newDistrict.trim() !== '') {
      this.districts.push({
        country: this.selectedCountry,
        state: this.selectedState,
        name: this.newDistrict.trim()
      });
      this.resetForm();
    }
  }

  deleteDistrict(index: number) {
    this.districts.splice(index, 1);
  }

  editDistrict(index: number) {
    const updated = prompt('Update District Name:', this.districts[index].name);
    if (updated !== null && updated.trim() !== '') {
      this.districts[index].name = updated.trim();
    }
  }

  resetForm() {
    this.selectedCountry = '';
    this.selectedState = '';
    this.newDistrict = '';
  }
}
