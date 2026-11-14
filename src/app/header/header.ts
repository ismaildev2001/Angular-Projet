import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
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
}
