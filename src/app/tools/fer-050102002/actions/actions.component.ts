import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, ElementRef, EventEmitter, OnInit, Output } from '@angular/core';


@Component({
  selector: 'ge-actions050102002',
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.scss'],
  animations: [
    trigger('fade', [
      state('void', style({ opacity: 0 })),
      state('*', style({ opacity: 1 })),
      transition(':enter', [animate('300ms ease-in')]),
      transition(':leave', [animate('300ms ease-out')])
    ])
  ]
})
export class Actions050102002Component implements OnInit {
  @Output() incluir = new EventEmitter<void>();
  @Output() salvar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();
  @Output() excluir = new EventEmitter<void>();
  @Output() editar = new EventEmitter<void>();
  disabledSave:boolean=true;
  disabledEdit:boolean=false;
  disabledInclude:boolean=false;
  disabledExclude:boolean=false;
  isFixed: boolean = false;


  constructor(
    private elementRef: ElementRef,
  ) {
  }
private scrollParent!: HTMLElement;
  private scrollHandler!: (event: any) => void;

  ngOnInit(): void {
    const ref = this.elementRef.nativeElement;
    const parent = ref.parentElement.parentElement.parentElement.parentElement;

    this.scrollParent = parent;
    this.scrollHandler = (event: any) => {
      ref.classList.toggle('fixed', event.target.scrollTop > 100);
    };

    parent.addEventListener('scroll', this.scrollHandler);
  }

  ngOnDestroy(): void {
    if (this.scrollParent && this.scrollHandler) {
      this.scrollParent.removeEventListener('scroll', this.scrollHandler);
    }
  }

  get fixed(): boolean {
    return this.elementRef.nativeElement.classList.contains('fixed');
  }

  onIncluir() {
    this.disabledSave=false;
    this.disabledEdit=true;
    this.disabledInclude=true;
    this.disabledExclude=true;
    this.incluir.emit();
  }

  onEditar() {
    this.disabledSave=false;
    this.disabledEdit=true;
    this.disabledInclude=true;
    this.disabledExclude=true;
    this.editar.emit();
  }

  onSalvar() {
    this.disabledSave=true;
    this.disabledEdit=false;
    this.disabledInclude=false;
    this.disabledExclude=false;
    this.salvar.emit();
  }

  onCancelar() {
    this.cancelar.emit();
  }
  onExcluir(){
    this.excluir.emit();
  }
  onInicial() {
    this.disabledSave = true;
    this.disabledEdit = false;
    this.disabledInclude = false;
    this.disabledExclude = false;
  }
}
