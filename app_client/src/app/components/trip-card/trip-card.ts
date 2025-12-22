import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-card',
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css']
})
export class TripCardComponent {
  @Input() trip!: Trip;

  @Output() edit = new EventEmitter<Trip>();
  @Output() remove = new EventEmitter<Trip>();

  onEdit(): void {
    this.edit.emit(this.trip);
  }

  onDelete(): void {
    this.remove.emit(this.trip);
  }
}
