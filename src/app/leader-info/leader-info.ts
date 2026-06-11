import { Component, Input } from '@angular/core';
import { GymLeader } from '../models/gym-leader.model';

@Component({
  selector: 'app-leader-info',
  standalone: true,
  templateUrl: './leader-info.html'
})
export class LeaderInfo {
  @Input({ required: true }) leader!: GymLeader;

  showMonologue: boolean = false;
  toggleMonologue() {
    this.showMonologue = !this.showMonologue;
}
}