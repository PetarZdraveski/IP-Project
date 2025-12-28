import { Component } from '@angular/core';
import { FitnessService, FitnessEntry } from './fitness.service';

@Component({
  selector: 'app-add-progress',
  templateUrl: './add-progress.component.html',
  styleUrls: ['./index.css']
})
export class AddProgressComponent {
  entry: {
    date: string;
    steps: number | null;
    weight: number | null;
    calories: number | null;
    workoutType: string | null;
    durationHours: number | null;
    durationMinutes: number | null;
  } = {
    date: new Date().toISOString().split('T')[0],
    steps: null,
    weight: null,
    calories: null,
    workoutType: null,
    durationHours: null,
    durationMinutes: null
  };

  constructor(private fitnessService: FitnessService) {}

  submit() {
    if (!this.entry.date) {
      alert('Please select a date');
      return;
    }

    // Calculate total duration in minutes
    const hours = this.entry.durationHours ? Number(this.entry.durationHours) : 0;
    const minutes = this.entry.durationMinutes ? Number(this.entry.durationMinutes) : 0;
    const totalMinutes = (hours * 60) + minutes;
    const duration = totalMinutes > 0 ? totalMinutes : null;

    const entryData: FitnessEntry = {
      date: this.entry.date,
      steps: this.entry.steps ? Number(this.entry.steps) : null,
      weight: this.entry.weight ? Number(this.entry.weight) : null,
      calories: this.entry.calories ? Number(this.entry.calories) : null,
      workoutType: this.entry.workoutType || null,
      duration: duration
    };

    this.fitnessService.addEntry(entryData).subscribe({
      next: () => {
        alert('Progress added successfully!');
        this.entry = {
          date: new Date().toISOString().split('T')[0],
          steps: null,
          weight: null,
          calories: null,
          workoutType: null,
          durationHours: null,
          durationMinutes: null
        };
      },
      error: (err) => {
        console.error('Error adding entry:', err);
        let errorMessage = 'Failed to add progress. ';
        
        if (err.status === 0 || err.message?.includes('Failed to fetch')) {
          errorMessage += 'Please make sure the backend server is running on http://localhost:3000. Run "npm run server" in a separate terminal.';
        } else if (err.status === 404) {
          errorMessage += 'Server endpoint not found.';
        } else if (err.status >= 500) {
          errorMessage += 'Server error occurred.';
        } else {
          errorMessage += 'Please try again.';
        }
        
        alert(errorMessage);
      }
    });
  }
}