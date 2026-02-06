import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { HotToastService } from '@ngneat/hot-toast';
import { SimpleModalService } from 'ngx-simple-modal';
import { Pagination } from 'src/app/@core/intefaces/api/pagination.interface';
import { TableActionEvent } from 'src/app/@core/intefaces/emissions.interface';
import { FileViwerComponent } from 'src/app/@theme/components/file-viwer/file-viwer.component';



@Component({
  selector: 'ge-table050102005',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class Table050102005Component {

  constructor(
    private toast: HotToastService,
    private modalService:SimpleModalService,
    private sanitizer: DomSanitizer,
  ) { }

  messages = {
    delete: 'Esta ação não poderá ser desfeita. O Quadrante será <b class="text-danger">permanentemente excluído</b>. Tem certeza que deseja prosseguir com a exclusão?'
  }

  @Input()icon: boolean = false;
  pagination!: Pagination<any>;
  currentPage: number = 0;
  pageSize: number = 5;
  @Output() onEvent = new EventEmitter<TableActionEvent>();
  @Output() delEvent = new EventEmitter();
  @Input() data: any[] = [];


  removeDoc(item: any): void {
    const index = this.data.indexOf(item);
    if (index !== -1) {
      this.data.splice(index, 1);
      this.delEvent.emit();
    } else {
      this.toast.error('Documento não encontrado.');
    }
  }

  handleTableEvent(event: TableActionEvent): void {
      const { data } = event;
      const url = 'ctadUrl';

      if (!data[url]) {
        console.error('URL inválida ou ausente:', data[url]);
        return;
      }

      const extension = data[url].split('.').pop()?.toLowerCase();
      let fileUrl = data[url].includes('static//')
        ? 'https://www.erpgenesisweb.com.br/files/' + data[url].replace('static//', '')
        : data[url];

      this.modalService.addModal(FileViwerComponent, {
        url: !data[url].includes('static//') && extension !== 'pdf'
          ? this.sanitizer.bypassSecurityTrustUrl(fileUrl)
          : fileUrl,
        extension,
        fromUrl: !data[url].includes('static//')
      });
    }

}
