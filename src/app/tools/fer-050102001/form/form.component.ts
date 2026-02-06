import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { firstValueFrom, of, Subject, take, takeUntil, timeInterval } from 'rxjs';
import { Actions050102001Component } from '../actions/actions.component';
import { ApiService } from 'src/app/@core/services/api.service';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { ASSINATURAS, COMPETENCIA, CONTA, SITUACAOCTA, STATUS } from 'src/app/@core/items/items';
import { HotToastService } from '@ngneat/hot-toast';
import { Router } from '@angular/router';
import { UtilsService } from 'src/app/@core/services/utils.service';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';
import { SimpleModalService } from 'ngx-simple-modal';
import { SearchModalComponent } from 'src/app/@theme/components/search-modal/search-modal.component';
import { ConfirmationComponent } from 'src/app/@theme/components/confirmation/confirmation.component';



@Component({
  selector: 'ge-form050102001',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050102001Component implements OnInit, OnDestroy {

  formContasDadosGerais!: FormGroup;
  formMesAno!: FormGroup;
  options: Items = ASSINATURAS;
  tpConta: Items = CONTA;
  status: Items = SITUACAOCTA;
  competencia: Items = COMPETENCIA;
  tpDoc: Items = [];
  @ViewChild(Actions050102001Component, { static: true }) action!: Actions050102001Component;
  private unsub$ = new Subject<void>();


  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private service: ApiService,
    private toast: HotToastService,
    private modal: SimpleModalService,
    private utils: UtilsService,
    private modalService: SimpleModalService,
    private router: Router
  ) {
    this.formContasDadosGerais = this.fb.group({
      ctaId: [null],
      ctaTipoConta: [null],
      ctaIdTipoDoc: [null],
      ctaIdTipoDocCadtipodocResumido: this.fb.group({
        tpdId: [null],
        tpdNome: [null],
        tpdNatureza: [null]
      }),
      ctaNumdoc: [null],
      ctaValor: [null],
      ctaNumParc: [null],
      ctaQtdParc: [null],
      ctaSituacao: [null],
      ctaIdPessoaCadpessoasResumido: this.fb.group({
        cpId: [null],
        cpRazaoSoc: [null],
        cpFantasia: [null],
        cpContatoFone: [null],
        cpCnpjOuCpf: [null],
      }),
      ctaIdVendCadpessoasResumido: this.fb.group({
        cpId: [null],
        cpRazaoSoc: [null],
        cpFantasia: [null],
        cpContatoFone: [null],
        cpCnpjOuCpf: [null],
      }),
      ctaDtEmissao: [null],
      ctaDtVcto: [null],
      ctaIdPed: [null],
      ctaNumDoc: [null],
      ctaValorDoc: [null],
      ctaIdFpgto: [null],
      ctaIdFpgtoCadfpgtoResumido: this.fb.group({
        fpgtId: [null],
        fpgtNome: [null]
      }),
      ctaCompetenciaTipo: [null],
      ctaCompentenciaData: [null],
      ctaIdBcoCaixa: [null],
      ctaIdBcoCaixaCadcaixaContasResumido: this.fb.group({
        ccAgencia: [null],
        ccId: [null],
        ccNome: [null],
        ccIdBanco: [null],
        ccIdBancoCadbcoResumido: this.fb.group({
          bId: [null],
          bNome: [null],
          bSite: [null]
        })
      }),
      ctaIdDpto: [null],
      ctaIdDptoCaddptoContasResumido: this.fb.group({
        dcId: [null],
        dcNome: [null]
      }),
      ctaIdCcu: [null],
      ctaIdCcuCadccuContasResumido: this.fb.group({
        ccId: [null],
        ccCodigo: [null],
        ccNome: [null],
        ccNatdc: [null]
      }),
      ctaIdPlanoCtaResCadplanoCtaResResumido: this.fb.group({
        cprId: [null],
        cprNome: [null],
        cprDathorInc: [null]
      }),
      ctaIdPlanoCta: [null],
      ctaIdPlanoCtaCadplanoContasResumido: this.fb.group({
        cpcId: [null],
        cpcNome: [null]
      }),
      ctaDescMov: [null]
    });

    this.formMesAno = this.fb.group({
      ano: [null],
      mes: [null]
    })

    this.disableForms();
    this.formContasDadosGerais.disable();
    this.formMesAno.disable();

  }

  ngOnInit(): void {
    this.setupSelect();
    this.cobSharedService.cob$
      .pipe(
        takeUntil(this.unsub$)
      )
      .subscribe((cob) => {
        if (cob) {
          this.setup(cob.ctaId);
          this.setupInit(cob);
          this.mesAno();

        } else {
          this.action.disabledEdit = true;
        }
      });
  }

  ngOnDestroy(): void {
    this.unsub$.next();
    this.unsub$.complete();
  }

  setupInit(cob: any): void {
    this.formContasDadosGerais.patchValue({
      ...cob,
      pcDataPv: this.utils.formatDatetime(cob.pcDataPv),
    })
  }


  setup(ctaId: number): void {
    const body = {
      ctaId: ctaId
    };

    this.service.post('cadcontasDadosGeraisGetList', body)
      .subscribe({
        next: (data) => {
          const obj = data.content[0];
          const emissao = obj.ctaDtEmissao ? this.formatDate(obj.ctaDtEmissao) : null;
          const vencimento = obj.ctaDtVcto ? this.formatDate(obj.ctaDtVcto) : null;

          this.formContasDadosGerais.patchValue({
            ...obj,
            ctaDtEmissao: emissao,
            ctaDtVcto: vencimento
          });
        },
        error: (error) => {
          this.toast.error(error.error.error);
        }
      });
  }

  handleEdit() {
    this.enableForms();
  }

  handleSave() {
    const endpoint = 'cadcontasDadosGeraisSaveUpdate'
    this.formContasDadosGerais.get('ctaId')?.patchValue(this.formContasDadosGerais.get('ctaId')?.value);
    const body = this.formContasDadosGerais.getRawValue();
    this.service.put(endpoint, body).subscribe({
      next: (res) => {
        this.toast.success('Produto salvo com sucesso!')
        this.disableForms();
        this.action.onInicial();
        this.formContasDadosGerais.reset();
        this.formContasDadosGerais.patchValue({
          ...res,
        });

        this.cobSharedService.enviarcob(res);
      }, error: (error) => {
        this.toast.error(error.error.detail)
        this.action.onEditar();
      }
    })


  }

  async handleExclude() {
    const endpoint = `cadcontasDelete/${this.formContasDadosGerais.get('ctaId')?.value}`;

    const confirmation = await firstValueFrom(this.modalService.addModal(ConfirmationComponent, {
      title: 'Confirmar exclusão?',
      message: `Deseja realmente excluir
      Esta ação é irreversível.`,
    }))

    if (!confirmation) return;

    this.service.delete(endpoint, null).subscribe({
      next: () => {
        this.toast.success('Produto excluído com sucesso!')
        this.router.navigate(['/tools/fer-050101001']);
        this.cobSharedService.resetcob();
      }, error: (error) => {
        this.toast.error(error.error.detail)
      }
    })
  }
  handleInclude() {
    this.cobSharedService.resetcob();
    this.formContasDadosGerais.reset();
    this.formMesAno.reset();
    this.enableForms();
  }

  handleCancel() {
    this.disableForms();
    this.formContasDadosGerais.reset();
    this.setup(this.formContasDadosGerais.get('pcId')?.value);
    this.action.onInicial();
  }

  disableForms() {
    this.formContasDadosGerais.disable();
    this.formMesAno.disable();
  }
  enableForms() {
    this.formContasDadosGerais.enable();
    this.formMesAno.enable();
  }

  setupSelect() {
    const endpoint = 'cadtipodocGetList';
    const body = {};

    this.service.post(endpoint, body).subscribe({
      next: (resp: any) => {
        const data = resp.content;
        this.tpDoc = data.map((item: any) => ({
          value: item.tpdId,
          label: item.tpdNome
        }));
      },
      error: (err) => {
        this.toast.error(err.error?.detail || 'Erro ao carregar tipos de documento');
      }
    });
  }



  mesAno() {

    const competenciaData = this.formContasDadosGerais.get('ctaCompentenciaData')?.value;

    if (competenciaData) {
      const data = new Date(competenciaData);
      const mes = String(data.getMonth() + 1).padStart(2, '0');
      const ano = data.getFullYear();

      this.formMesAno.get('mes')?.patchValue(mes);
      this.formMesAno.get('ano')?.patchValue(String(ano));
    }
  }
  atualizarCompetencia() {
    const mes = this.formMesAno.get('mes')?.value;
    const ano = this.formMesAno.get('ano')?.value;

    if (!ano) return;

    const mesFinal = mes ? mes.padStart(2, '0') : '01';
    const novaData = new Date(`${ano}-${mesFinal}-01T00:00:00.000Z`);

    this.formContasDadosGerais.get('ctaCompentenciaData')?.setValue(novaData.toISOString());
  }

  private formatDate(dateString: string): string {
    const d = new Date(dateString);
    return d.toISOString().split('T')[0];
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
              this.formContasDadosGerais.get('ctaIdPessoaCadpessoasResumido')?.patchValue({ ...result });
              break;
            case 'vendedor':
              this.formContasDadosGerais.get('ctaIdVendCadpessoasResumido')?.patchValue({ ...result });
              break;
            case 'centro de custos':
              this.formContasDadosGerais.get('ctaIdCcuCadccuContasResumido')?.patchValue({ ...result });
              break;
            case 'bancos':
              this.formContasDadosGerais.get('ctaIdBcoCaixaCadcaixaContasResumido')?.patchValue({ ...result });
              break;
          }

          this.formContasDadosGerais.get('ctaIdFpgtoCadfpgtoResumido')?.patchValue({ ...result });
          this.formContasDadosGerais.get('ctaIdDptoCaddptoContasResumido')?.patchValue({ ...result });
          this.formContasDadosGerais.get('ctaIdPlanoCtaResCadplanoCtaResResumido')?.patchValue({ ...result });
          this.formContasDadosGerais.get('ctaIdPlanoCtaCadplanoContasResumido')?.patchValue({ ...result });
        }
      });
  }

}
