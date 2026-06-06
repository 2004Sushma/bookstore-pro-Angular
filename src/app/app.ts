import { Component } from '@angular/core';
import { BookChildComponent } from './components/book-child/book-child';

@Component({
  selector: 'app-root',
  imports: [BookChildComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}