import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-state',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './state.component.html',
  styleUrls: ['./state.component.css']
})
export class StateComponent {
  countries: string[] = ['USA', 'India', 'Canada'];

  selectedCountry: string = '';
  newState: string = '';

  statesList: Array<{ country: string, name: string }> = [
    { country: 'USA', name: 'California' }
  ];

  editingIndex: number | null = null;

  addState() {
    if (!this.selectedCountry || !this.newState.trim()) {
      alert('Please fill all fields.');
      return;
    }

    const stateEntry = {
      country: this.selectedCountry,
      name: this.newState.trim()
    };

    if (this.editingIndex !== null) {
      this.statesList[this.editingIndex] = stateEntry;
      this.editingIndex = null;
    } else {
      this.statesList.push(stateEntry);
    }

    this.resetForm();
  }

  resetForm() {
    this.selectedCountry = '';
    this.newState = '';
    this.editingIndex = null;
  }

  editState(index: number) {
    const state = this.statesList[index];
    this.selectedCountry = state.country;
    this.newState = state.name;
    this.editingIndex = index;
  }

  deleteState(index: number) {
    if (confirm('Are you sure you want to delete this state?')) {
      this.statesList.splice(index, 1);
    }
  }
}
