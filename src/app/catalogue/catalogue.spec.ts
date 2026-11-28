import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catalogue } from './catalogue';

describe('Catalogue', () => {
  let component: Catalogue;
  let fixture: ComponentFixture<Catalogue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalogue],
    }).compileComponents();

    fixture = TestBed.createComponent(Catalogue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the count and total, then empties the cart', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const addButtons = el.querySelectorAll<HTMLButtonElement>('.carte button');
    addButtons[0].click();
    addButtons[1].click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Panier : 2 produit(s)');
    expect(el.textContent).toContain('Total : 338 Dh');

    el.querySelector<HTMLButtonElement>('.resume button')!.click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Panier : 0 produit(s)');
    expect(el.textContent).toContain('Total : 0 Dh');
  });
});
