import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="sidebar">
      <ul>
        <li>
          <a routerLink="/home" routerLinkActive="active">Home</a>
        </li>
        <li>
          <a routerLink="/about" routerLinkActive="active">About</a>
        </li>
        <li>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
        </li>
      </ul>
    </nav>
  `,
  styles: [`
    .sidebar {
      width: 200px;
      height: 100%;
      background-color: #f8f9fa;
      padding: 1rem;
      border-right: 1px solid #dee2e6;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    li {
      margin-bottom: 0.5rem;
    }

    a {
      display: block;
      padding: 0.75rem 1rem;
      color: #495057;
      text-decoration: none;
      border-radius: 0.25rem;
      transition: all 0.2s ease-in-out;
    }

    a:hover {
      background-color: #e9ecef;
      color: #228be6;
    }

    a.active {
      background-color: #228be6;
      color: white;
      font-weight: 500;
    }

    a.active:hover {
      background-color: #1c7ed6;
      color: white;
    }
  `]
})
export class SidebarComponent {}
