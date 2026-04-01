import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MusicalService } from '../../services/musical.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-musical-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './musical-detail.component.html',
  styleUrls: ['./musical-detail.component.css']
})
export class MusicalDetailComponent implements OnInit {
  musical: any;
  comments: any[] = [];
  commentForm: FormGroup;
  isLoggedIn: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private musicalService: MusicalService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.commentForm = this.fb.group({
      rating: ['', Validators.required],
      comment: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.musicalService.getMusical(id).subscribe(musical => {
        this.musical = musical;
      });
      this.loadComments(id);
    }
  }

  loadComments(musicalId: string) {
    this.musicalService.getComments(musicalId).subscribe(
      comments => {
          this.comments = comments;
      },
      error => {
          console.error('Ошибка загрузки комментариев:', error);
      }
  );
  }

  submitComment() {
    if (this.commentForm.valid && this.musical) {
      const comment = {
          ...this.commentForm.value,
          musicalId: this.musical.id,
          date: new Date()
      };
      this.musicalService.addComment(comment).subscribe(
          () => {
              this.loadComments(this.musical.id);
              this.commentForm.reset();
          },
          error => {
              console.error('Ошибка при добавлении комментария:', error);
          }
      );
    }
  }

  buyTicket(show: any) {
    if (show.availableTickets > 0) {
        console.log('Buying ticket for show:', show);
        show.availableTickets--;
        alert('Билет успешно куплен!');
    } else {
        alert('Извините, билеты закончились.');
    }
}
}