import { Component, signal } from '@angular/core';
import { Produit, ProductCard } from '../product-card/product-card';
import { PanierService } from '../services/panier';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCard],
  providers: [PanierService],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  protected readonly produits = signal<Produit[]>([
    { id: 1, nom: 'Casque audio', prix: 249 },
    { id: 2, nom: 'Souris sans fil', prix: 89 },
    { id: 3, nom: 'Clavier mécanique', prix: 399 },
    { id: 4, nom: 'Tapis de souris', prix: 49 },
  ]);

  constructor(public panier: PanierService) {}
}
