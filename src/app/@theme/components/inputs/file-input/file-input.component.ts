import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Field } from 'src/app/@core/intefaces/fomulario';
import { FieldService } from 'src/app/@core/services/field.service';
import { UtilsService } from 'src/app/@core/services/utils.service';

@Component({
  selector: 'ge-file-input',
  templateUrl: './file-input.component.html',
  styleUrls: ['./file-input.component.scss']
})
export class FileInputComponent implements OnInit {

  @Input('field') field!: Field
  @Input('form') form!: FormGroup

  @ViewChild('input') input!: any;

  inputSubscription: any;

  constructor(private fieldService: FieldService, private utils: UtilsService, private domSanitizer: DomSanitizer) {

  }

  ngOnInit(): void {
    this.inputSubscription = this.form.get(this.field.control)?.valueChanges.subscribe(value => {
      if (!value) {
        this.input.nativeElement.value = null;
      }
    })
  }

  ngOnDestroy(): void {
    this.inputSubscription.unsubscribe()
  }

  public get placeholder(): string {
    return this.fieldService.placeholder(this.field)
  }

  get hasFile() {
    return !!this.form.get(this.field.control)?.value;
  }

  get disabled(): boolean {
    return this.form.get(this.field.control)?.disabled || this.form.disabled;
  }

  get url() {
    const file = this.form.get(this.field.control)?.value;
    return this.domSanitizer.bypassSecurityTrustResourceUrl(file)
  }

  selectFile(event: any) {
    if (event.target.files != null) {
      const archive = event.target.files.item(0);
      this.form.get(this.field.control)?.patchValue(archive);
    }
  }

}
