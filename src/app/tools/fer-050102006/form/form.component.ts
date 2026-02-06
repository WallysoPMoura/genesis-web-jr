import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subject, take, takeUntil } from 'rxjs';
import { Actions050102006Component } from '../actions/actions.component';
import { ApiService } from 'src/app/@core/services/api.service';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { ASSINATURAS, CONTA } from 'src/app/@core/items/items';
import { HotToastService } from '@ngneat/hot-toast';
import { Router } from '@angular/router';
import { SimpleModalService } from 'ngx-simple-modal';
import { UtilsService } from 'src/app/@core/services/utils.service';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';



@Component({
  selector: 'ge-form050102006',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050102006Component implements OnInit, OnDestroy {

  formHistorico!: FormGroup;
  formContas!: FormGroup;
  options: Items = ASSINATURAS;
  tpConta: Items = CONTA;
  @ViewChild(Actions050102006Component, { static: true }) action!: Actions050102006Component;
  private unsub$ = new Subject<void>();


  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private service: ApiService,
    private toast: HotToastService,
    private route: Router,
    private modalService: SimpleModalService,
    private utils: UtilsService
  ) {
    this.formHistorico = this.fb.group({
      ctaId: [null],
      cadcontasHistorico: this.fb.control([])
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

  formHistoricoForTable = this.fb.group({
    cchId: [null],
    cchData: [null],
    cchHistorico: [null]
  });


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
      ctaId: ctaId
    };

    this.service.post('cadcontasHistoricoGetList', body)
      .subscribe({
        next: (data) => {
          const obj = data?.content[0];
          this.formHistorico.patchValue({
            ...obj,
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

    const endpoint = 'cadcontasHistoricoSaveUpdate'
    this.formHistorico.get('ctaId')?.patchValue(this.formContas.get('ctaId')?.value);
    const body = this.formHistorico.getRawValue();
    this.service.put(endpoint, body).subscribe({
      next: (res) => {
        this.toast.success('Produto salvo com sucesso!')
        this.disableForms();
        this.action.onInicial();
        this.formHistoricoForTable.reset();
        const obj = res;
        this.formHistorico.patchValue({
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
    this.formHistorico.reset();
    this.setup(this.formHistorico.get('ctaId')?.value);
    this.action.onInicial();
  }

  disableForms() {
    this.formHistoricoForTable.disable();
  }
  enableForms() {
    this.formHistoricoForTable.enable();
  }

   editedIndex: number | null = null;
  rowEditEvent(event: any): void {
    this.formHistoricoForTable.patchValue({
      ...event.data
    });
    this.editedIndex = event.index;
  }


  addData() {
    //this.tbChange();
    const newArray = this.formHistoricoForTable.getRawValue();
    const data = this.formHistorico.get('cadcontasHistorico')?.value || [];

    if (this.editedIndex !== null) {
      const updated = [...data];
      updated[this.editedIndex] = newArray;
      this.formHistorico.get('cadcontasHistorico')?.patchValue(updated);
    } else {
      const updated = [...data, newArray];
      this.formHistorico.get('cadcontasHistorico')?.patchValue(updated);
    }

    this.formHistoricoForTable.reset();
    this.editedIndex = null;
  }


}
