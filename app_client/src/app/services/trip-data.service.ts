import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private apiBaseUrl = '/api';

  constructor(private http: HttpClient) { }

  // GET all trips
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.apiBaseUrl}/trips`);
  }

  // GET single trip
  getTrip(id: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiBaseUrl}/trips/${id}`);
  }

  // POST new trip
  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(`${this.apiBaseUrl}/trips`, trip);
  }

  // PUT update trip
  updateTrip(id: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(`${this.apiBaseUrl}/trips/${id}`, trip);
  }

  // DELETE trip
  deleteTrip(id: string): Observable<any> {
    return this.http.delete(`${this.apiBaseUrl}/trips/${id}`);
  }
}
