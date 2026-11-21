import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ColorPipe } from '../color-pipe';

type TaskItem = { id: number; title: string; date: Date };

@Component({
  selector: 'app-task',
  imports: [DatePipe, UpperCasePipe, ColorPipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  protected i = 0;
  protected title = 'task';
  protected canDelete = false;
  protected list: TaskItem[] = [];
  protected readonly tasks = signal<TaskItem[]>([]);
  protected readonly count = computed(() => this.tasks().length);

  protected add(task: TaskItem): void {
    this.tasks.update((tasks) => [...tasks, task]);
  }

  protected clear(): void {
    this.tasks.set([]);
  }

  protected rename(): void {
    this.title = 'Mes taches';
    this.canDelete = true;
  }

  protected delete(): void {
    this.title = '';
    this.canDelete = false;
  }

  protected addTask(): void {
    const title = this.i % 2 === 0 ? 'Court' : 'Tache super longue';
    const task = { id: this.i++, title, date: new Date() };
    this.list.push(task);
    this.add(task);
  }

  protected deleteAllTask(): void {
    this.list = [];
    this.clear();
    this.i = 0;
  }
}
