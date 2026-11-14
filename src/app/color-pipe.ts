import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'color',
})
export class ColorPipe implements PipeTransform {
  transform(title: string): 'red' | 'green' {
    return title.length > 10 ? 'red' : 'green';
  }
}
