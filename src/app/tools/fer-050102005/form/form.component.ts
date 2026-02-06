import { Component, OnDestroy, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { Subject, take, takeUntil } from 'rxjs';
import { Actions050102005Component } from '../actions/actions.component';
import { ApiService } from 'src/app/@core/services/api.service';
import { HotToastService } from '@ngneat/hot-toast';
import { UtilsService } from 'src/app/@core/services/utils.service';
import { SimpleModalService } from 'ngx-simple-modal';
import { Router } from '@angular/router';
import { TableActionEvent } from 'src/app/@core/intefaces/emissions.interface';
import { Items } from 'src/app/@core/intefaces/dropdown';
import { CONTA } from 'src/app/@core/items/items';
import { CobSharedService } from 'src/app/@core/services/shared/cob-shared.service';

@Component({
  selector: 'ge-form050102005',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class Form050102005Component implements OnInit, OnDestroy {

  formDoc!: FormGroup;
  formContas!: FormGroup;
  disabled:boolean=true;
  tpConta: Items = CONTA;
  documentFiles: File[] = [];
  docRemoved: any[] = [];
  @ViewChild(Actions050102005Component, { static: true }) action!: Actions050102005Component;
  tableChange:boolean = false;


  @ViewChild('nomeObs') nomeObs!: ElementRef<HTMLInputElement>;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private unsub$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cobSharedService: CobSharedService,
    private service: ApiService,
    private toast: HotToastService,
    private router: Router,
    private utils: UtilsService,
  ) {
    this.formDoc = this.fb.group({
      ctaId: ['null'],
      cadcontasDoc: this.fb.array([])
    });
    this.formDoc.disable();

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
      .pipe(takeUntil(this.unsub$))
      .subscribe((cob) => {
        if (cob) {
          this.setupInit(cob);
          this.setup(cob.ctaId)
        } else {
          this.action.disabledEdit = true;
        }
      });
  }

  setup(ctaId: any): void {
    const body = {
      ctaId:ctaId
    };

    this.service.post('cadcontasDocGetList', body)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
           const doc = data?.content[0];
          this.formDoc.patchValue({
            ... doc
          });


          this.cadcontasDoc.clear();

          if (doc.cadcontasDoc?.length) {
            doc.cadcontasDoc.forEach((doc: any) => {
              this.cadcontasDoc.push(this.createDocGroup(doc));
            });
          }
        },
        error: (error) => {
          this.toast.error(error.error?.error || 'Erro ao buscar docuto.');
        }
      });
  }

  ngOnDestroy(): void {
    this.unsub$.next();
    this.unsub$.complete();
  }

  get cadcontasDoc(): FormArray {
    return this.formDoc.get('cadcontasDoc') as FormArray;
  }

  createDocGroup(doc: any): FormGroup {
    return this.fb.group({
      ctadId: [doc.ctadId],
      ctadIdCadcontas: [doc.ctadIdCadcontas],
      ctadTipoDocumento: [doc.ctadTipoDocumento],
      ctadUrl: [doc.ctadUrl],
      ctadDtVcto: [doc.ctadDtVcto],
      ctadFormato: [doc.ctadFormato],
      ctadObs: [doc.ctadObs],
      ctadNome: [doc.ctadNome],
    });
  }

  setupInit(cob: any): void {
    this.formContas.patchValue({
      ...cob,
      ctaDtConc: this.utils.formatDatetime(cob.ctaDtConc)
    })
  }

  handleEdit() {
    this.disabled=false;
  }

  handleInclude() {
    this.cobSharedService.resetcob();
    this.router.navigate(['/tools/fer-050102001']);
  }

  handleCancel() {
    this.nomeObs.nativeElement.value = '';
    this.fileInput.nativeElement.value = '';
    this.action.onInicial();
    this.disabled=true;
    this.setup(this.formContas.get('ctaId')?.value);
    this.tableChange = false;
  }
  handleSave(): void {
    const novosDocs = this.cadcontasDoc.controls
      .map(ctrl => ctrl.value)
      .filter(doc => !doc.ctadId);


    const formData = new FormData();
    formData.append('data', JSON.stringify(novosDocs));
    formData.append('ctadIdCadcontas', this.formContas.get('ctaId')?.value);
    formData.append('dataExcluidos', JSON.stringify(this.docRemoved));
    formData.append('ctadId', this.formContas.get('ctaId')?.value);
    this.documentFiles.forEach(file => {
      formData.append('files', file);
    });



    const endpoint = 'cadcontasDoc/files';
    this.service.post(endpoint, formData).subscribe({
      next: () => {
        this.toast.success('Novos documentos salvos com sucesso!');
        this.formDoc.disable();
        this.action.onInicial();
        this.setup(this.formContas.get('ctaId')?.value);
        this.documentFiles = [];
        this.disabled = true;
        this.tableChange=false;
      },
      error: (error) => {
        this.toast.error(error.error?.error || 'Erro ao salvar.');
        this.action.onEditar();
        this.tableChange=false;
      }
    });
  }
  handleTableEvent(event: TableActionEvent): void {
    if (event.type === 'delete' && event.origin === 'table') {
      this.docRemoved.push(event.data);
    }
  }
  addDocumento(): void {
    const nome = this.nomeObs.nativeElement.value.trim();
    const file = this.fileInput.nativeElement.files?.[0];
    this.tbChange();

    if (!file) {
      this.toast.error('Selecione um arquivo!.');
      return;
    }

    const novoDoc = this.fb.group({
      ctadId: [null],
      ctadIdCadcontas: [this.formContas.get('ctaId')?.value],
      ctadTipoDocumento: [1],
      ctadUrl: [null],
      ctadDtVcto: [null],
      ctadFormato: [file.name.split('.').pop()],
      ctadObs: [nome],
      ctadNome: [file.name]
    });

    this.cadcontasDoc.push(novoDoc);
    this.documentFiles.push(file);

    this.nomeObs.nativeElement.value = '';
    this.fileInput.nativeElement.value = '';
  }

   tbChange(){
    this.tableChange = true;
  }

}
