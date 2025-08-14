import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true, // Optional: if using Angular standalone components
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'] // ✅ plural
})
export class Navbar {

  constructor() {
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
    }
  }

  toggleDarkMode(): void {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem(
      'darkMode',
      document.documentElement.classList.contains('dark') ? 'true' : 'false'
    );
  }

  isDarkMode(): boolean {
    return localStorage.getItem('darkMode') === 'true';
  }
  get modeLabel():string {
    return this.isDarkMode() ? 'Light Mode':'Dark Mode';
  }
}
