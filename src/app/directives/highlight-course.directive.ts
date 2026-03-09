import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightCourse]'
})
export class HighlightCourseDirective implements OnChanges {
  @Input() appHighlightCourse = false;

  constructor(private el: ElementRef) {}

  ngOnChanges(): void {
    this.el.nativeElement.style.backgroundColor = this.appHighlightCourse
      ? '#fff9c4'
      : 'transparent';
  }
}
