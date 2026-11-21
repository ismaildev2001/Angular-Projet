import { Component, computed, effect, signal } from '@angular/core';

interface Article {
  id: number;
  name: string;
  available: boolean;
}

@Component({
  selector: 'app-courses',
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  private nextId = 4;

  protected readonly articles = signal<Article[]>([
    { id: 1, name: 'Pain', available: true },
    { id: 2, name: 'Lait', available: false },
    { id: 3, name: 'Œufs', available: true },
  ]);

  protected readonly availableArticles = computed(() =>
    this.articles().filter((article) => article.available),
  );

  constructor() {
    effect(() => console.log('Articles disponibles :', this.availableArticles()));
  }

  protected ajouter(input: HTMLInputElement): void {
    const name = input.value.trim();
    if (!name) {
      return;
    }
    const article = { id: this.nextId++, name, available: true };
    this.articles.update((articles) => [...articles, article]);
    input.value = '';
  }

  protected vider(): void {
    this.articles.set([]);
  }
}
