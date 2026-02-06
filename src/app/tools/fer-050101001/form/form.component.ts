import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subject, take, takeUntil } from 'rxjs';
import { ApiService } from 'src/app/@core/services/api.service';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { ASSINATURAS, CONTA } from 'src/app/@core/items/items';
import { HotToastService } from '@ngneat/hot-toast';
import { Router } from '@angular/router';
import { SimpleModalService } from 'ngx-simple-modal';
import { PedidoSharedService } from 'src/app/@core/services/shared/pedido-shared.service';
import { UtilsService } from 'src/app/@core/services/utils.service';
import { TableActionEvent } from 'src/app/@core/intefaces/emissions.interface';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';



@Component({
  selector: 'ge-form050101001',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050101001Component {

  formConta!: FormGroup;
  options: Items = ASSINATURAS;
  tpConta:Items = CONTA;


  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private utils: UtilsService,
    private router:Router,
  ) {
    this.formConta = this.fb.group({
      ctaId:[null],
      ctaIdPessoa : this.fb.group({
        cpId: [null],
        cpRazaoSoc:[null]
      }),
      ctaTipoConta:[null],
      ctaNumdoc:[null],
      ctaIdPed:[null],
      ctaDtEmissao:[null],
      ctaDtVcto:[null],
      ctaIdDptoCaddptoContasResumido: this.fb.group({
        dcId:[null],
        dcNome:[null]
      }),
      ctaDtPag:[null],
      ctaIdCcuCadccuContasResumido: this.fb.group({
        ccCodigo:[null],
        ccNome: [null]
      }),
      ctaDtBx:[null],
      ctaDtConc:[null],
      ctaIdPlanoCtaCadplanoContasResumido: this.fb.group({
        cpcId:[null],
        cpcNome:[null]
      }),
      ctaIdPlanoCtaResCadplanoCtaResResumido: this.fb.group({
        cprId:[null],
        cprNome:[null]
      })
    });


    this.formConta.disable();

  }

  open() {
    this.formConta.enable();
    this.cobSharedService.enviarcob(this.formConta.getRawValue());
    this.router.navigate(['/tools/fer-050102001']);
    this.formConta.reset();
  }



  formPopulate(event: TableActionEvent){
    this.formConta.patchValue({
      ...event.data,
      ctaDtEmissao: this.utils.formatDatetime(event.data['ctaDtEmissao']),
      ctaDtVcto: this.utils.formatDatetime(event.data['ctaDtVcto']),
      ctaDtBx: this.utils.formatDatetime(event.data['ctaDtBx']),
      ctaDtConc: this.utils.formatDatetime(event.data['ctaDtConc'])
    })
  }

}
