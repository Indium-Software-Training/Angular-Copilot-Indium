import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <div class="profile">
      <h1>Profile</h1>
      <p>View and edit your profile information.</p>
    </div>
  `,
  styles: [`
    .profile {
      padding: 20px;
    }
  `]
})
export class ProfileComponent {}
