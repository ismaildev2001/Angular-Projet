import { Injectable, computed, signal } from '@angular/core';
import { Produit } from '../product-card/product-card';

@Injectable()
export class PanierService {
  readonly articles = signal<Produit[]>([]);
  readonly nombre = computed(() => this.articles().length);
  readonly total = computed(() => this.articles().reduce((somme, p) => somme + p.prix, 0));

  ajouter(produit: Produit): void {
    this.articles.update((articles) => [...articles, produit]);
  }

  vider(): void {
    this.articles.set([]);
  }
}
