import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './layout/layout.component';
import { RouterModule } from '@angular/router';
import { AvatarDropdownComponent } from './components/avatar-dropdown/avatar-dropdown.component';
import { ClickOutsideDirective } from './directives/click-outside.directive';
import { CardComponent } from './components/card/card.component';
import { InputComponent } from './components/input/input.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchModalComponent } from './components/search-modal/search-modal.component';
import { TableComponent } from './components/table/table.component';
import { CoreModule } from '../@core/core.module';
import { NgxMaskModule } from 'ngx-mask';
import { ButtonComponent } from './components/button/button.component';
import { SelectComponent } from './components/select/select.component';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { FormComponent } from './components/form/form.component';
import { NgAttributesDirective } from './directives/ng-attributes.directive';
import { TextInputComponent } from './components/inputs/text-input/text-input.component';
import { TextAreaInputComponent } from './components/inputs/text-area-input/text-area-input.component';
import { DateInputComponent } from './components/inputs/date-input/date-input.component';
import { MaskInputComponent } from './components/inputs/mask-input/mask-input.component';
import { SelectInputComponent } from './components/inputs/select-input/select-input.component';
import { SearchInputComponent } from './components/inputs/search-input/search-input.component';
import { NumberInputComponent } from './components/inputs/number-input/number-input.component';
import { CheckboxInputComponent } from './components/inputs/checkbox-input/checkbox-input.component';
import { RadioInputComponent } from './components/inputs/radio-input/radio-input.component';
import { FileInputComponent } from './components/inputs/file-input/file-input.component';
import { NavItemComponent } from './components/nav/nav-item/nav-item.component';
import { LabelComponent } from './components/label/label.component';
import { PluralizePipe } from './pipes/pluralize.pipe';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ActionsComponent } from './components/actions/actions.component';
import { ButtonInputComponent } from './components/inputs/button-input/button-input.component';
import { VideoComponent } from './components/video/video.component';
import { ConfirmationComponent } from './components/confirmation/confirmation.component';
import { NavComponent } from './components/nav/nav.component';
import { HammerModule } from '@angular/platform-browser';
import { FileViwerComponent } from './components/file-viwer/file-viwer.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NgxDocViewerModule } from 'ngx-doc-viewer';

import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';



import { ConfirmationRegistroComponent } from './components/confirmation/confirmation-registro/confirmation.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Table050101001Component } from '../tools/fer-050101001/table/table.component';
import { Actions050102001Component } from '../tools/fer-050102001/actions/actions.component';
import { Form050102001Component } from '../tools/fer-050102001/form/form.component';
import { Video050102001Component } from '../tools/fer-050102001/video/video.component';
import { Actions050102002Component } from '../tools/fer-050102002/actions/actions.component';
import { Form050102002Component } from '../tools/fer-050102002/form/form.component';
import { Video050102002Component } from '../tools/fer-050102002/video/video.component';
import { TableRm050102002Component } from '../tools/fer-050102002/table/table.component';
import { TableRe050102002Component } from '../tools/fer-050102002/table-2/table.component';
import { Actions050102003Component } from '../tools/fer-050102003/actions/actions.component';
import { Form050102003Component } from '../tools/fer-050102003/form/form.component';
import { Video050102003Component } from '../tools/fer-050102003/video/video.component';
import { Form050101001Component } from '../tools/fer-050101001/form/form.component';
import { Form050102004Component } from '../tools/fer-050102004/form/form.component';
import { Table050102004Component } from '../tools/fer-050102004/table/table.component';
import { Actions050102004Component } from '../tools/fer-050102004/actions/actions.component';
import { Actions050102005Component } from '../tools/fer-050102005/actions/actions.component';
import { Form050102005Component } from '../tools/fer-050102005/form/form.component';
import { Table050102005Component } from '../tools/fer-050102005/table/table.component';
import { Video050102005Component } from '../tools/fer-050102005/video/video.component';
import { Form050102006Component } from '../tools/fer-050102006/form/form.component';
import { Actions050102006Component } from '../tools/fer-050102006/actions/actions.component';
import { Table050102006Component } from '../tools/fer-050102006/table/table.component';
import { Video050102006Component } from '../tools/fer-050102006/video/video.component';
import { Actions050102007Component } from '../tools/fer-050102007/actions/actions.component';
import { Form050102007Component } from '../tools/fer-050102007/form/form.component';
import { Video050102007Component } from '../tools/fer-050102007/video/video.component';
import { CardAsideComponent } from './components/card-aside/card.component';
import { DocModalComponent } from './components/doc-modal/doc-modal.component';
import { ModalViwerComponent } from './components/modal-viwer/modal-viwer.component';
import { ViwerComponent } from './components/viwer/viwer.component';
import { ModalComponent } from './components/modal/modal.component';

const DIRECIVES = [
  NgAttributesDirective
];

const COMPONENTS = [
  LayoutComponent,
  CardComponent,
  CardAsideComponent,
  InputComponent,
  AvatarDropdownComponent,
  SelectComponent,
  SearchModalComponent,
  TableComponent,

  Table050101001Component,
  Form050101001Component,

  Actions050102001Component,
  Form050102001Component,
  Video050102001Component,

  Actions050102002Component,
  Form050102002Component,
  Video050102002Component,
  TableRm050102002Component,
  TableRe050102002Component,

  Actions050102003Component,
  Form050102003Component,
  Video050102003Component,

  Actions050102004Component,
  Form050102004Component,
  Table050102004Component,

  Actions050102005Component,
  Form050102005Component,
  Table050102005Component,
  Video050102005Component,

  Actions050102006Component,
  Form050102006Component,
  Table050102006Component,
  Video050102006Component,

  Actions050102007Component,
  Form050102007Component,
  Video050102007Component,


  ButtonComponent,
  BreadcrumbComponent,
  SelectComponent,
  FormComponent,
  NavItemComponent,
  TextInputComponent,
  TextAreaInputComponent,
  DateInputComponent,
  MaskInputComponent,
  SelectInputComponent,
  SearchInputComponent,
  NumberInputComponent,
  CheckboxInputComponent,
  RadioInputComponent,
  FileInputComponent,
  LabelComponent,
  ActionsComponent,
  ButtonInputComponent,
  VideoComponent,
  NavComponent,
  FileViwerComponent,
  DocModalComponent,
  ModalViwerComponent,
  ViwerComponent,
];

const PIPES = [
  PluralizePipe
]

@NgModule({
  declarations: [
    ...DIRECIVES,
    ...COMPONENTS,
    ...PIPES,
    ConfirmationComponent,
    ConfirmationRegistroComponent,
    ModalComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ClickOutsideDirective,
    FormsModule,
    ReactiveFormsModule,
    NgxMaskModule,
    NgxSpinnerModule,
    PdfViewerModule,

    CoreModule,
    HammerModule,

    NgxDocViewerModule,
    MatMenuModule,
    MatButtonModule,
    MatToolbarModule,

    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,

  ],
  entryComponents: [
    ...DIRECIVES,
    ...COMPONENTS,
  ],
  exports: [
    ...DIRECIVES,
    ...COMPONENTS,
  ],

})
export class ThemeModule { }
