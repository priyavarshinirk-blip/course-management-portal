import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Course } from '../models/course';
import { Instructor } from '../models/instructor';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private coursesUrl = 'assets/data/courses.json';
  private instructorsUrl = 'assets/data/instructors.json';

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.coursesUrl);
  }

  getCourse(id: number): Observable<Course | undefined> {
    return this.getCourses().pipe(
      map((courses) => courses.find((c) => c.id === id))
    );
  }

  getInstructor(id: number): Observable<Instructor | undefined> {
    return this.http
      .get<Instructor[]>(this.instructorsUrl)
      .pipe(map((list) => list.find((i) => i.id === id)));
  }
}
