import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task } from './task';

describe('Task', () => {
  let component: Task;
  let fixture: ComponentFixture<Task>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Task],
    }).compileComponents();

    fixture = TestBed.createComponent(Task);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds alternating tasks, then clears them and restarts ids', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const click = async (label: string) => {
      Array.from(el.querySelectorAll('button'))
        .find((b) => b.textContent === label)!
        .click();
      await fixture.whenStable();
    };
    const items = () => Array.from(el.querySelectorAll('li'));

    await click('Add Task');
    await click('Add Task');
    expect(items()[0].textContent).toContain('0 | COURT |');
    expect(items()[0].style.color).toBe('green');
    expect(items()[1].textContent).toContain('1 | TACHE SUPER LONGUE |');
    expect(items()[1].style.color).toBe('red');
    expect(el.textContent).toContain('2 tâche(s)');

    await click('Delete All Tasks');
    expect(el.textContent).toContain('empty task for now');
    expect(el.textContent).toContain('0 tâche(s)');

    await click('Add Task');
    expect(items()[0].textContent).toContain('0 | COURT |');
  });
});
