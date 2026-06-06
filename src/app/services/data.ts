import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  getBooks(): Observable<any[]> {
    return of([
      {
        title: 'Angular Basics',
        price: 500,
        publishDate: new Date('2023-01-10'),
        description: 'Learn Angular from scratch with examples and projects.'
      },
      {
        title: 'TypeScript Guide',
        price: 750,
        publishDate: new Date('2022-08-15'),
        description: 'Complete guide to TypeScript for Angular developers.'
      },
      {
        title: 'RxJS Mastery',
        price: 900,
        publishDate: new Date('2024-02-20'),
        description: 'Understand observables and reactive programming.'
      }
    ]);
  }
}