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
  selector: 'ge-form050102004',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050102004Component implements OnInit,OnDestroy{

  formContas!: FormGroup;
  options: Items = ASSINATURAS;
  tpConta:Items = CONTA;
  private unsub$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private utils: UtilsService,
    private router:Router,
  ) {

    this.formContas = this.fb.group({
      ctaId: [null],
      ctaTipoConta: [null],
      ctaIdTipoDocCadtipodocResumido: this.fb.group({
        tpdId: [null],
        tpdNome: [null],
        tpdNatureza: [null]
      }),
      ctaNumdoc: [null],
      ctaDtConc: [null],
      ctaValor: [null],
      ctaNumParc:[null],
      ctaQtdParc:[null]
    });

    this.formContas.disable();
  }

    ngOnInit(): void {
    this.cobSharedService.cob$
      .pipe(
        takeUntil(this.unsub$)
      )
      .subscribe((cob) => {
        if (cob) {
          this.setupInit(cob);
        } else {
        }
      });
  }

  ngOnDestroy(): void {
    this.unsub$.next();
    this.unsub$.complete();
  }

 setupInit(data: any): void {
    this.formContas.patchValue({
      ...data,
      ctaDtConc: this.utils.formatDatetime(data.ctaDtConc)
    })
  }

    handleInclude() {
    this.cobSharedService.resetcob();
    this.router.navigate(['/tools/fer-050102001']);
  }



}
