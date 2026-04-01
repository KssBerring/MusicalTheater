import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ActorService } from '../../services/actor.service';
import { Actor } from '../../models/actor.interface';

@Component({
  selector: 'app-actor-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './actor-detail.component.html',
  styleUrls: ['./actor-detail.component.css']
})
export class ActorDetailComponent implements OnInit {
  actor: Actor | null = null;

  constructor(
    private route: ActivatedRoute,
    private actorService: ActorService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.actorService.getActor(id).subscribe({
        next: (actor) => {
          this.actor = actor;
        },
        error: (error) => {
          console.error('Error fetching actor:', error);
        }
      });
    }
  }
}