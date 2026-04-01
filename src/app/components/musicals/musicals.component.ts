import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MusicalService } from '../../services/musical.service';

@Component({
  selector: 'app-musicals',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './musicals.component.html',
  styleUrls: ['./musicals.component.css']
})
export class MusicalsComponent implements OnInit {
  musicals: any[] = [];

  constructor(private musicalService: MusicalService) {}

  ngOnInit() {
    this.musicalService.getMusicals().subscribe(musicals => {
      this.musicals = musicals;
    });
  }
}