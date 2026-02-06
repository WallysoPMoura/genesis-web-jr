import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subject, take, takeUntil } from 'rxjs';
import { Actions050102003Component } from '../actions/actions.component';
import { ApiService } from 'src/app/@core/services/api.service';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { ASSINATURAS, CONTA } from 'src/app/@core/items/items';
import { HotToastService } from '@ngneat/hot-toast';
import { Router } from '@angular/router';
import { SimpleModalService } from 'ngx-simple-modal';
import { PedidoSharedService } from 'src/app/@core/services/shared/pedido-shared.service';
import { UtilsService } from 'src/app/@core/services/utils.service';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';
import { SearchModalComponent } from 'src/app/@theme/components/search-modal/search-modal.component';



@Component({
  selector: 'ge-form050102003',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050102003Component implements OnInit, OnDestroy {

  formFin!: FormGroup;
  formContas!: FormGroup;
  tpConta: Items = CONTA;
  @ViewChild(Actions050102003Component, { static: true }) action!: Actions050102003Component;
  private unsub$ = new Subject<void>();


  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private service: ApiService,
    private toast: HotToastService,
    private route: Router,
    private utils: UtilsService,
    private modal: SimpleModalService
  ) {
    this.formFin = this.fb.group({
      ctaId: [null],
      ctaDtEmissao: [null],
      ctaValor: [null],
      ctaDtVcto: [null],
      ctaVlrpago: [null],
      ctaDtPag: [null],
      ctaDtConc: [null],
      ctaValorDoc: [null],
      ctaValdesc: [null],
      ctaVlrJuros: [null],
      ctaVlrMulta: [null],
      ctaIdPessoa: [null],
      ctaIdPessoaCadpessoasResumido: this.fb.group({
        cpId: [null],
        cpRazaoSoc: [null],
        cpFantasia: [null],
        cpContatoFone: [null],
        cpCnpjOuCpf: [null],
      }),
      ctaIdBcoCaixaCadcaixaContasResumido: this.fb.group({
        ccAgencia: [null],
        ccId: [null],
        ccNome: [null],
        ccIdBanco: [null],
        ccIdBancoCadbcoResumido: this.fb.group({
          bId: [null],
          bNome: [null],
          bSite: [null],
        }),
      }),
      ctaIdDpto: [null],
      ctaIdDptoCaddptoContasResumido: this.fb.group({
        dcId: [null],
        dcNome: [null],
      }),
      ctaIdCcu: [null],
      ctaIdCcuCadccuContasResumido: this.fb.group({
        ccId: [null],
        ccCodigo: [null],
        ccNome: [null],
        ccNatdc: [null],
      }),
      ctaIdPlanoCtaResCadplanoCtaResResumido: this.fb.group({
        cprId: [null],
        cprNome: [null],
        cprDathorInc: [null],
      }),
      ctaIdPlanoCtaCadplanoContasResumido: this.fb.group({
        cpcId: [null],
        cpcNome: [null],
      }),
      ctaDescMov: [null],
    });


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
      ctaNumParc: [null],
      ctaQtdParc: [null]
    });

    this.disableForms();
    this.formContas.disable();

  }

  ngOnInit(): void {
    this.cobSharedService.cob$
      .pipe(
        takeUntil(this.unsub$)
      )
      .subscribe((cob) => {
        if (cob) {
          this.setup(cob.ctaId);
          this.setupInit(cob);
        } else {
          this.action.disabledEdit = true;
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


  setup(ctaId: number): void {
    const body = {
      ctaId:ctaId
    };

    this.service.post('cadcontasFinanceiroGetList', body)
      .subscribe({
        next: (data) => {
          const obj = data?.content[0];
          this.formFin.patchValue({
            ...obj,
          });

        },
        error: (error) => {
          this.toast.error(error.error.detail);
        }
      });
  }


  handleEdit() {
    this.enableForms();
  }

  handleSave() {

    const endpoint = 'cadcontasFinanceiroSaveUpdate'
    this.formFin.get('ctaId')?.patchValue(this.formFin.get('ctaId')?.value);
    const body = this.formFin.getRawValue();
    this.service.put(endpoint, body).subscribe({
      next: (res) => {
        this.toast.success('Produto salvo com sucesso!')
        this.disableForms();
        this.action.onInicial();
        this.formFin.reset();
        const obj = res;
        this.formFin.patchValue({
          ...obj,
        });
      }, error: (error) => {
        this.toast.error(error.error.error)
        this.action.onEditar();
      }
    })


  }
  handleInclude() {
    this.cobSharedService.resetcob();
    this.route.navigate(['/tools/fer-050102001']);
  }
  handleCancel() {
    this.disableForms();
    this.formFin.reset();
    this.setup(this.formFin.get('ctaId')?.value);
    this.action.onInicial();
  }

  disableForms() {
    this.formFin.disable();
  }
  enableForms() {
    this.formFin.enable();
  }


  openModal(endpoint: string, label: string, nomeDoCampo?: string, value?: number) {
    const field = {
      label: label,
      endpoint: endpoint,
      nomeDoCampo: nomeDoCampo,
      value: value
    };

    this.modal.addModal(SearchModalComponent, { field })
      .pipe(take(1))
      .subscribe((result) => {
        if (result) {
          switch (label.toLowerCase()) {
            case 'pessoa':
              this.formFin.get('ctaIdPessoaCadpessoasResumido')?.patchValue({ ...result });
              break;
            case 'centro de custos':
              this.formFin.get('ctaIdCcuCadccuContasResumido')?.patchValue({ ...result });
              break;
          }

          this.formFin.get('ctaIdBcoCaixaCadcaixaContasResumido')?.patchValue({ ...result });
          this.formFin.get('ctaIdDptoCaddptoContasResumido')?.patchValue({ ...result });
          this.formFin.get('ctaIdPlanoCtaResCadplanoCtaResResumido')?.patchValue({ ...result });
          this.formFin.get('ctaIdPlanoCtaCadplanoContasResumido')?.patchValue({ ...result });
        }
      });
  }



}
