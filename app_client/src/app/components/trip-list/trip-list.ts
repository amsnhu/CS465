import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TripDataService } from '../../services/trip-data.service';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-list.html',
  styleUrls: ['./trip-list.css'],
})
export class TripListComponent implements OnInit {
  trips: Trip[] = [];
  selectedTrip: Trip | null = null;

  newTrip: Trip = this.emptyTrip();

  constructor(private tripService: TripDataService) { }

  ngOnInit(): void {
    this.loadTrips();
  }

  private emptyTrip(): Trip {
    return {
      code: '',
      name: '',
      length: '',
      price: 0,
      description: '',
    };
  }

  private cloneTrip(t: Trip): Trip {
    // Safe clone for editing without mutating list item
    return typeof structuredClone === 'function'
      ? structuredClone(t)
      : JSON.parse(JSON.stringify(t));
  }

  loadTrips(): void {
    console.log('[TripList] Loading trips...');
    this.tripService.getTrips().subscribe({
      next: (data) => {
        console.log('[TripList] Trips loaded:', data);
        this.trips = Array.isArray(data) ? data : [];
      },
      error: (err) => {
        console.error('[TripList] Error loading trips:', err);
      },
    });
  }

  selectTrip(trip: Trip): void {
    this.selectedTrip = this.cloneTrip(trip);
  }

  clearSelection(): void {
    this.selectedTrip = null;
  }

  addTrip(): void {
    // Basic front-end validation (prevents common 400s)
    if (!this.newTrip.code?.trim() || !this.newTrip.name?.trim()) {
      console.warn('[TripList] Missing required fields (code/name)');
      alert('Please enter at least Code and Name.');
      return;
    }

    console.log('[TripList] Adding trip:', this.newTrip);

    this.tripService.addTrip(this.newTrip).subscribe({
      next: (created) => {
        console.log('[TripList] Trip created:', created);
        this.newTrip = this.emptyTrip();
        this.loadTrips();
      },
      error: (err) => {
        console.error('[TripList] Error adding trip:', err);
        alert('Add Trip failed. Check DevTools Console + Network for the POST error.');
      },
    });
  }

  updateTrip(): void {
    if (!this.selectedTrip?._id) {
      console.warn('[TripList] No selectedTrip or missing _id');
      alert('Select a trip to edit first.');
      return;
    }

    console.log('[TripList] Updating trip:', this.selectedTrip);

    this.tripService.updateTrip(this.selectedTrip._id, this.selectedTrip).subscribe({
      next: (updated) => {
        console.log('[TripList] Trip updated:', updated);
        this.clearSelection();
        this.loadTrips();
      },
      error: (err) => {
        console.error('[TripList] Error updating trip:', err);
        alert('Update failed. Check DevTools Console + Network.');
      },
    });
  }

  deleteTrip(trip: Trip): void {
    if (!trip._id) {
      console.warn('[TripList] Cannot delete: missing _id', trip);
      return;
    }

    console.log('[TripList] Deleting trip id:', trip._id);

    this.tripService.deleteTrip(trip._id).subscribe({
      next: () => {
        console.log('[TripList] Trip deleted');
        this.loadTrips();
      },
      error: (err) => {
        console.error('[TripList] Error deleting trip:', err);
        alert('Delete failed. Check DevTools Console + Network.');
      },
    });
  }
}
