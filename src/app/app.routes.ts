import { Routes } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  template: `
    <div class="page-content">
      <h1 class="page-title">Welcome Home</h1>
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">🚀</div>
          <h3>Quick Start</h3>
          <p>Get started with our intuitive platform in minutes.</p>
        </div>
        <div class="card">
          <div class="card-icon">💡</div>
          <h3>Features</h3>
          <p>Discover powerful tools and capabilities.</p>
        </div>
        <div class="card">
          <div class="card-icon">📱</div>
          <h3>Responsive</h3>
          <p>Works seamlessly on all your devices.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .page-title {
      font-size: 2.5rem;
      color: #2c3e50;
      margin-bottom: 2rem;
      border-bottom: 3px solid #3498db;
      padding-bottom: 0.5rem;
    }
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }
    .card {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease;
    }
    .card:hover {
      transform: translateY(-5px);
    }
    .card-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      text-align: center;
    }
    .card h3 {
      color: #2c3e50;
      margin-bottom: 1rem;
    }
    .card p {
      color: #666;
      line-height: 1.6;
    }
  `],
  standalone: true
})
export class HomeComponent {}

@Component({
  template: `
    <div class="page-content">
      <h1 class="page-title">About Us</h1>
      <div class="about-grid">
        <div class="about-section">
          <h2>Our Story</h2>
          <p>We're passionate about creating exceptional web experiences that make a difference in people's lives.</p>
          <div class="stats">
            <div class="stat-item">
              <span class="stat-number">5+</span>
              <span class="stat-label">Years Experience</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">100+</span>
              <span class="stat-label">Projects Completed</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">50+</span>
              <span class="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>
        <div class="team-section">
          <h2>Our Values</h2>
          <div class="values-grid">
            <div class="value-item">
              <span class="value-icon">🎯</span>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do</p>
            </div>
            <div class="value-item">
              <span class="value-icon">🤝</span>
              <h3>Collaboration</h3>
              <p>Working together to achieve great results</p>
            </div>
            <div class="value-item">
              <span class="value-icon">💡</span>
              <h3>Innovation</h3>
              <p>Always pushing boundaries and exploring new ideas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-content {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .page-title {
      font-size: 2.5rem;
      color: #2c3e50;
      margin-bottom: 2rem;
      border-bottom: 3px solid #3498db;
      padding-bottom: 0.5rem;
    }
    .about-grid {
      display: grid;
      gap: 2rem;
    }
    .about-section, .team-section {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    .stat-item {
      text-align: center;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 8px;
    }
    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: bold;
      color: #3498db;
    }
    .stat-label {
      color: #666;
      font-size: 0.9rem;
    }
    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    .value-item {
      text-align: center;
      padding: 1.5rem;
      background: #f8f9fa;
      border-radius: 8px;
      transition: transform 0.3s ease;
    }
    .value-item:hover {
      transform: translateY(-5px);
    }
    .value-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      display: block;
    }
    h2 {
      color: #2c3e50;
      margin-bottom: 1rem;
    }
    h3 {
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }
    p {
      color: #666;
      line-height: 1.6;
    }
  `],
  standalone: true
})
export class AboutComponent {}

@Component({
  template: `
    <div class="page-content">
      <h2>Contact Us</h2>
      <p>Get in touch with us for any inquiries or support.</p>
      <div class="contact-info">
        <h3>Contact Information:</h3>
        <ul>
          <li>Email: contact&#64;company.com</li>
          <li>Phone: (555) 123-4567</li>
          <li>Address: 123 Web Dev Street</li>
        </ul>
        <p class="note">We'll get back to you within 24 hours!</p>
      </div>
    </div>
  `,
  styles: ['.page-content { padding: 20px; } .contact-info { margin-top: 20px; } ul { margin-left: 20px; } .note { margin-top: 15px; color: #666; }'],
  standalone: true
})
export class ContactComponent {}

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: 'home' }
];
