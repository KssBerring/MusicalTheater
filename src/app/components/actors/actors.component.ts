import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActorService } from '../../services/actor.service';
import { Actor } from '../../models/actor.interface';

@Component({
  selector: 'app-actors',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './actors.component.html',
  styleUrls: ['./actors.component.css']
})
export class ActorsComponent implements OnInit {
  actors: Actor[] = [];

  constructor(private actorService: ActorService) {}

  ngOnInit() {
    this.actorService.getActors().subscribe({
      next: (actors) => {
        this.actors = actors;
      },
      error: (error) => {
        console.error('Error fetching actors:', error);
      }
    });
  }
}