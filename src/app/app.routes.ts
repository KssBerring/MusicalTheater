import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { MusicalsComponent } from './components/musicals/musicals.component';
import { MusicalDetailComponent } from './components/musical-detail/musical-detail.component';
import { ActorsComponent } from './components/actors/actors.component';
import { ActorDetailComponent } from './components/actor-detail/actor-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'musicals', component: MusicalsComponent },
  { path: 'musicals/:id', component: MusicalDetailComponent },
  { path: 'actors', component: ActorsComponent },
  { path: 'actors/:id', component: ActorDetailComponent },
  { path: '**', redirectTo: '' }
];