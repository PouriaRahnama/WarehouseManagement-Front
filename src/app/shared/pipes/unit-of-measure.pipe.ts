import { Pipe, PipeTransform } from '@angular/core';
import { UNIT_OF_MEASURE_OPTIONS } from '../../core/models/unit-of-measure.constant';

@Pipe({
  name: 'unitLabel',
  standalone: true
})
export class UnitOfMeasurePipe implements PipeTransform {

  transform(value:  number | null | undefined): string {
       if (value === null || value === undefined) return 'تعیین نشده';
    
    const unit = UNIT_OF_MEASURE_OPTIONS.find(u => u.id === value);
    return unit ? unit.label : value.toString();
  }

}
