import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from '../../services/enrollment.service';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course';
import { Enrollment } from '../../models/enrollment';

@Component({
  selector: 'app-my-courses',
  templateUrl: './my-courses.component.html',
  styleUrls: ['./my-courses.component.css'],
})
export class MyCoursesComponent implements OnInit {
  enrollments: Enrollment[] = [];
  courses: Course[] = [];

  constructor(
    private enrollmentService: EnrollmentService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.enrollments = this.enrollmentService.getEnrollments();
    this.courseService.getCourses().subscribe((c) => (this.courses = c));
  }

  getCourseTitle(courseId: number): string {
    const course = this.courses.find((c) => c.id === courseId);
    return course ? course.title : 'Unknown';
  }
}
