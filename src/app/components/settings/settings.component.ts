import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
    <div class="settings">
      <h1>Settings</h1>
      <p>Manage your application settings here.</p>
    </div>
  `,
  styles: [`
    .settings {
      padding: 20px;
    }
  `]
})
export class SettingsComponent {}
