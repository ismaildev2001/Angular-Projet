import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Courses } from './courses';

describe('Courses', () => {
  let component: Courses;
  let fixture: ComponentFixture<Courses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Courses],
    }).compileComponents();

    fixture = TestBed.createComponent(Courses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds an article with Enter, then empties the list', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector('input')!;
    input.value = 'Café';
    input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    await fixture.whenStable();
    expect(el.querySelectorAll('li').length).toBe(4);
    expect(input.value).toBe('');

    Array.from(el.querySelectorAll('button'))
      .find((b) => b.textContent === 'Vider (set)')!
      .click();
    await fixture.whenStable();
    expect(el.textContent).toContain('Aucun article.');
  });
});
