import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly title = signal('TaskFlow');
  protected readonly canDelete = signal(false);

  protected rename(): void {
    this.title.set('Mes taches');
    this.canDelete.set(true);
  }

  protected delete(): void {
    this.title.set('');
    this.canDelete.set(false);
  }
}
