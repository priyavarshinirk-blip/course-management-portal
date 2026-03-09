import { Injectable } from '@angular/core';
import { Enrollment } from '../models/enrollment';

@Injectable({
  providedIn: 'root',
})
export class EnrollmentService {
  private storageKey = 'enrollments';

  constructor() {}

  getEnrollments(): Enrollment[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  addEnrollment(enrollment: Enrollment): void {
    const list = this.getEnrollments();
    list.push(enrollment);
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  getCoursesForStudent(studentId: number): Enrollment[] {
    return this.getEnrollments().filter((e) => e.studentId === studentId);
  }
}
