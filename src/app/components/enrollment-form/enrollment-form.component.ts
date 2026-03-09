import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { Course } from '../../models/course';
import { Enrollment } from '../../models/enrollment';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-enrollment-form',
  templateUrl: './enrollment-form.component.html',
  styleUrls: ['./enrollment-form.component.css'],
})
export class EnrollmentFormComponent implements OnInit {
  form!: FormGroup;
  course?: Course;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.courseService.getCourse(id).subscribe((c) => {
      this.course = c;
      this.initForm();
    });
  }

  initForm(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [Validators.required, Validators.pattern(/^\+?[0-9]{7,15}$/)],
      ],
      course: [{ value: this.course?.title || '', disabled: true }],
    });
  }

  submit(): void {
    if (this.form.invalid || !this.course) {
      return;
    }
    const enrollment: Enrollment = {
      id: Date.now(),
      studentId: Date.now(),
      courseId: this.course.id,
      date: new Date().toISOString(),
    };
    this.enrollmentService.addEnrollment(enrollment);
    this.snackBar.open('Enrollment successful!', 'Close', { duration: 3000 });
    this.router.navigate(['/my-courses']);
  }
}
