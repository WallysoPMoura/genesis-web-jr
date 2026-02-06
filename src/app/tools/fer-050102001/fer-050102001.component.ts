import { Component, HostListener, ViewChild } from '@angular/core';
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';
import { Form050102001Component } from './form/form.component';
import { SimpleModalService } from 'ngx-simple-modal';
import { firstValueFrom } from 'rxjs';
import { ConfirmationRegistroComponent } from 'src/app/@theme/components/confirmation/confirmation-registro/confirmation.component';

@Component({
  selector: 'ge-fer050102001',
  templateUrl: './fer-050102001.component.html',
  styleUrls: ['./fer-050102001.component.scss']
})
export class Fer050102001Component {

  public breadcrumb: Array<Crumb> = [
    { title: 'Financeito' },
    { title: 'Pagar / Receber' },
    { title: 'Lançamentos' },
    { title: 'FER - 050102 - 001 - DADOS GERAIS - CONTAS A PAGAR / RECEBER ', route: '/tools/fer-050102001', video: 'https://www.youtube.com/embed/5qap5aO4U2E' }
  ]

  @ViewChild(Form050102001Component) form!: Form050102001Component;

  constructor(private modalService: SimpleModalService) { }

  async canDeactivate(): Promise<boolean> {
    if (this.form.formContasDadosGerais?.dirty) {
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
    if (this.form.formContasDadosGerais?.dirty) {
      event.preventDefault();
      event.returnValue = 'Você tem alterações não salvas. Tem certeza que deseja sair?';
    }
  }

}
