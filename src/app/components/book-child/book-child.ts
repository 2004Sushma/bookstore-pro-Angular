import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data';
import { DiscountPipe } from '../../pipes/discount-pipe';

@Component({
  selector: 'app-book-child',
  standalone: true,
  imports: [CommonModule, DiscountPipe],
  templateUrl: './book-child.html',
  styleUrl: './book-child.css'
})
export class BookChildComponent implements OnInit {

  books: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getBooks().subscribe(data => {
      this.books = data;
    });
  }
}