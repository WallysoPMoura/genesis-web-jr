import { Component, HostListener, ViewChild } from '@angular/core';
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';
import { Form050102006Component } from './form/form.component';
import { SimpleModalService } from 'ngx-simple-modal';
import { firstValueFrom } from 'rxjs';
import { ConfirmationRegistroComponent } from 'src/app/@theme/components/confirmation/confirmation-registro/confirmation.component';

@Component({
  selector: 'ge-fer050102006',
  templateUrl: './fer-050102006.component.html',
  styleUrls: ['./fer-050102006.component.scss']
})
export class Fer050102006Component {

  public breadcrumb: Array<Crumb> = [
    { title: 'Financeito' },
    { title: 'Pagar / Receber' },
    { title: 'Lançamentos' },
    { title: 'FER - 050102 - 001 - DADOS GERAIS - CONTAS A PAGAR / RECEBER ', route: '/tools/fer-050102006', video: 'https://www.youtube.com/embed/5qap5aO4U2E' }
  ]

  @ViewChild(Form050102006Component) form!: Form050102006Component;

  constructor(private modalService: SimpleModalService) { }

  async canDeactivate(): Promise<boolean> {
    if (this.form.formHistorico?.dirty) {
      const confirm = await firstValueFrom(
        this.modalService.addModal(ConfirmationRegistroComponent, {
        })
      );
      if (confirm === 'yes') {
        await this.form.handleSave();
        return true;
      } else if (confirm === 'no') {
        return true;
      } else {
        return false;
      }
    }
    return true;
  }

  @HostListener('window:beforeunload', ['$event'])
  unloadNotification(event: BeforeUnloadEvent): void {
    if (this.form.formHistorico?.dirty) {
      event.preventDefault();
      event.returnValue = 'Você tem alterações não salvas. Tem certeza que deseja sair?';
    }
  }

}
