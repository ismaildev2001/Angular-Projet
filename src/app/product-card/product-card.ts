import { Component, inject, input } from '@angular/core';
import { PanierService } from '../services/panier';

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
  private panier = inject(PanierService);

  readonly produit = input.required<Produit>();

  protected ajouterAuPanier(): void {
    this.panier.ajouter(this.produit());
  }
}
