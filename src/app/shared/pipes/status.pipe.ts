import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'status',
  standalone: true
})
export class StatusPipe implements PipeTransform {

  transform(value: boolean | null | undefined): string {
     
    if (value === true) {
      return 'فعال';
    }
    return 'غیر فعال';
  
  }

}
