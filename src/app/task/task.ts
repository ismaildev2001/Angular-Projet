import { UpperCasePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ColorPipe } from '../color-pipe';

@Component({
  selector: 'app-task',
  imports: [UpperCasePipe, ColorPipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  protected readonly tasks = signal([
    { id: 1, title: 'Réviser' },
    { id: 2, title: 'Faire les courses' },
    { id: 3, title: 'Sport' },
  ]);
}
