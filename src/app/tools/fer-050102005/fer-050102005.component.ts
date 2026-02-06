import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';
import { Form050102005Component } from './form/form.component';
import { SimpleModalService } from 'ngx-simple-modal';
import { firstValueFrom } from 'rxjs';
import { ConfirmationRegistroComponent } from 'src/app/@theme/components/confirmation/confirmation-registro/confirmation.component';

@Component({
  selector: 'ge-fer050102005',
  templateUrl: './fer-050102005.component.html',
  styleUrls: ['./fer-050102005.component.scss']
})
export class Fer050102005Component {

  public breadcrumb: Array<Crumb> = [
    { title: 'Cadastros' },
    { title: 'Produtos' },
    { title: 'Geral' },
    { title: 'FER - 050102005 - CADASTROS DE DOCUMENTOS / IMAGENS DE PRODUTOS E SERVIÇOS', route: '/tools/fer-050102005', video: 'https://www.youtube.com/embed/5qap5aO4U2E' }
  ]

  @ViewChild(Form050102005Component) form!: Form050102005Component;

  constructor(private modalService: SimpleModalService) { }

  async canDeactivate(): Promise<boolean> {
    if (this.form.tableChange) {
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
    if (this.form.tableChange) {
      event.preventDefault();
      event.returnValue = 'Você tem alterações não salvas. Tem certeza que deseja sair?';
    }
  }
}
