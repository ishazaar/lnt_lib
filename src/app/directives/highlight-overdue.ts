import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlightOverdue]',
  standalone: true
})

export class HighlightOverdueDirective implements OnInit {

  @Input() appHighlightOverdue!: boolean;

  constructor(private el: ElementRef) {}

  ngOnInit() {

    if (!this.appHighlightOverdue) {
      this.el.nativeElement.style.backgroundColor = '#ffcccc';
    }

  }

}