import { Component, input, output } from '@angular/core';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
}

@Component({
  selector: 'app-produit-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly produit = input.required<Produit>();
  readonly ajoute = output<Produit>();
}
