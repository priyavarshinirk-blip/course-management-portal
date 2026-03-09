import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../models/course';

@Pipe({
  name: 'courseFilter',
})
export class CourseFilterPipe implements PipeTransform {
  transform(
    courses: Course[] | null,
    category?: string,
    duration?: string
  ): Course[] {
    if (!courses) {
      return [];
    }
    let filtered = courses;
    if (category) {
      filtered = filtered.filter((c) =>
        c.category.toLowerCase().includes(category.toLowerCase())
      );
    }
    if (duration) {
      filtered = filtered.filter((c) =>
        c.duration.toLowerCase().includes(duration.toLowerCase())
      );
    }
    return filtered;
  }
}
