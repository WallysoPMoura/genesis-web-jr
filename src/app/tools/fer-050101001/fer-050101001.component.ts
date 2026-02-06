import { Component, OnInit } from '@angular/core';
import { SimpleModalService } from 'ngx-simple-modal';
import { Crumb } from 'src/app/@core/intefaces/breadcrumb-interface';
import { VideoComponent } from 'src/app/@theme/components/video/video.component';

@Component({
  selector: 'ge-fer050101001',
  templateUrl: './fer-050101001.component.html',
  styleUrls: ['./fer-050101001.component.scss']
})
export class Fer050101001Component implements OnInit {

  breadcrumb: Array<Crumb> = [
     { title: 'Financeiro' },
     { title: 'Pagar/Receber' },
     { title: 'Consulta' },
     { title: 'FER - 050101 - 001 - CONSULTA CONTAS A PAGAR/RECEBER', route: '/tools/fer-020101001', video: 'https://www.youtube.com/embed/5qap5aO4U2E' }
   ]

   route = this.breadcrumb[this.breadcrumb.length - 1].route

   justify = 'initial'

   title = this.breadcrumb[this.breadcrumb.length - 1].title


   expanded: boolean = false;

   constructor(
     private modalService: SimpleModalService
   ) {
   }

   ngOnInit(): void {
     //this.store.dispatch(fromStore.getPessoas())

    // this.createTable()
   }

   showVideo() {
     const tool = this.breadcrumb[this.breadcrumb.length - 1];

     this.modalService.addModal(VideoComponent, {
       title: tool.title.split(' - ')[1],
       video: tool.video
     })
   }

}
