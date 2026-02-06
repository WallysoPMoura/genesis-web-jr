import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ProdutoSharedService } from 'src/app/@core/services/shared/produto-shared.service';
import { Actions050102007Component } from '../actions/actions.component';
import { ApiService } from 'src/app/@core/services/api.service';
import { HotToastService } from '@ngneat/hot-toast';
import { Router } from '@angular/router';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { CONTA } from 'src/app/@core/items/items';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';
import { UtilsService } from 'src/app/@core/services/utils.service';

@Component({
  selector: 'ge-form050102007',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050102007Component implements OnInit, OnDestroy {

  formContas!: FormGroup;
  formObs!: FormGroup;
  tpConta: Items = CONTA;
  @ViewChild(Actions050102007Component, { static: true }) action!: Actions050102007Component;
  private unsub$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private service: ApiService,
    private toast: HotToastService,
    private router: Router,
    private utils: UtilsService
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
      ctaNumParc: [null],
      ctaQtdParc: [null]
    });

    this.formObs = this.fb.group({
      ctaId: [null],
      ctaObs: [null]
    });
    this.formObs.disable();
    this.formContas.disable();
  }

  ngOnInit(): void {
    this.cobSharedService.cob$
      .pipe(takeUntil(this.unsub$))
      .subscribe((cob) => {
        if (cob) {
          this.setupInit(cob);
          this.setup(cob.ctaId);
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
      ctaDtConc: data.ctaDtConc ? this.utils.formatDatetime(data.ctaDtConc) : null
    })
  }

  setup(ctaId: number): void {
    const body = {
      ctaId:ctaId
    };

    this.service.post('cadcontasObsGetList', body).subscribe(
      (response: any) => {
        const data = response?.content[0];
        this.formObs.patchValue({
          ...data
        });
      },
      () => {
        this.toast.error('Erro ao carregar observações.');
      }
    );
  }

  handleSave(): void {
    this.formObs.get('ctaId')?.patchValue(this.formContas.get('ctaId')?.value)
    const body = this.formObs.getRawValue();
    this.service.put('cadcontasObsSaveUpdate', body).subscribe({
      next: () => {
        this.toast.success('Salvo com sucesso.');
        this.action.onInicial();
        this.formObs.disable();
        this.formObs.markAsPristine();
      },
      error: (err) => {
        this.toast.error(err.error.error)
        this.action.onEditar();
      }
    });
  }

  handleEdit() {
    this.formObs.enable();
  }

  handleInclude(): void {
    this.cobSharedService.resetcob();
    this.router.navigate(['/tools/fer-050102001']);
  }

  handleCancel(): void {
    this.formObs.disable();
    this.formObs.reset();
    this.setup(this.formContas.get('pdId')?.value);
    this.action.onInicial();
  }
}
