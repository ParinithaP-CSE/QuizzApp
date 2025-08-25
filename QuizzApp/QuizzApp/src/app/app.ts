import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Quiz } from './shared/quiz';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ FormsModule, HttpClientModule,RouterModule],
  providers:[Quiz],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('QuizzApp');
}
