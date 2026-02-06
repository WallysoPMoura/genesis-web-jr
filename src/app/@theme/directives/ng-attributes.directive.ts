import { Directive, ElementRef, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[ngAttributes]'
})
export class NgAttributesDirective implements OnChanges {
  
  @Input('ngAttributes') ngAttributes!: {[key: string]: any};

  constructor(private el: ElementRef) {
    console.warn('NgAttributesDirective', this.ngAttributes);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.el.nativeElement.setAttribute('ge-input', '');
  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['ngAttributes'] && changes['ngAttributes'].currentValue) {
  //     const ngAttrs = changes['ngAttributes'].currentValue;
  //     for (const key in ngAttrs) {
  //       if (ngAttrs.hasOwnProperty(key)) {
  //         const val = ngAttrs[key];
  //         const attrName = key.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  //         this.el.nativeElement.setAttribute(attrName, val);
  //         //reload the element
  //         this.el.nativeElement = this.el.nativeElement.cloneNode(true);
  //       }
  //     }
  //     this.el.nativeElement.removeAttribute('ngAttributes');
  //   }
  // }
}
