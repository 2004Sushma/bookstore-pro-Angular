import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  currentTheme: string = 'light';

  toggleTheme() {
    this.currentTheme =
      this.currentTheme === 'light' ? 'dark' : 'light';
  }
}