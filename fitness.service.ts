import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface FitnessEntry {
  id?: number;
  date: string;
  steps: number | null;
  weight: number | null;
  calories: number | null;
  workoutType: string | null;
  duration: number | null;
}

@Injectable({ providedIn: 'root' })
export class FitnessService {
  private apiUrl = 'http://localhost:3000/entries';

  constructor(private http: HttpClient) {}

  getEntries(): Observable<FitnessEntry[]> {
    return this.http.get<FitnessEntry[]>(this.apiUrl);
  }

  addEntry(entry: FitnessEntry): Observable<FitnessEntry> {
    return this.http.post<FitnessEntry>(this.apiUrl, entry);
  }
}