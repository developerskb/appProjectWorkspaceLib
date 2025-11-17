import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

/**
 * Classe base para componentes de input
 */
@Component({
    template: ''
})
export abstract class BaseInputComponent implements OnInit {
    /** Label para exibição do campo */
    @Input() label: string = 'Campo';
    @Input() tabindex: number = 0;
    /** Posição do label default, fixed, stacked, floating */
    @Input() labelPosition: 'default'|'fixed'|'stacked'|'floating' = 'stacked';
    /** Nome da classe para usar na validação */
    @Input() validationClass: string = '';
    /** Tempo de resposta do input */
    @Input() debounce: number = 0;    
    //@Input() nome: string = 'Campo';
    /** Texto exibido como placeholder ou ajuda */
    @Input() placeholder: string = '';
    /** Referência ao form que contém o input (reactive forms) */
    @Input() form!: FormGroup;    
    //@Input() campo: string = 'Campo';
    /** Nome do campo do form (reactive forms) */
    @Input('formControlName') formControlName: string = 'Campo';  
    /** Tamanho máximo do input */
    @Input() max: string = '50';
    /** Array com messages de validação para exibir em tela */
    @Input() validation_messages: any[] = [];
    /** Tipo do input: text, date, number  */
    @Input() type: string = "text";
    /** Flag de somente leitura */
    @Input() readonly: boolean = false;
    //@Input() leitura: boolean = false;
    /** Nome da classe do item container: padding, no-padding, no-padding-end, no-padding-start */
    @Input() itemClass: string = "padding";
    /** Evento blur */
    @Output() blur = new EventEmitter();
    /** Flag para exibir o botão de limpar campo */
    @Input() botaoLimpar: boolean = false;
    /** Cor default do label */
    @Input() labelColor: string = 'dark';
    /** Cor default do background */
    @Input() inputBackgroungColor: string = 'auto';
    /** Flag para sinalizar o campo como obrigatório na tela */
    @Input() showObrigatorio: boolean = true;
    /** Tamanho da fonte */
    @Input() fontSize: string = '16px';
    /** Modo do estilo: md, ios */
    @Input() mode: string = 'md';
    /** Flag de campo obrigatório */
    Obrigatorio: boolean = false;
    /** Argumentos para o evento blur */
    @Input() blurArgs: any[] = [];

    constructor() {

    }
    ngOnInit(): void {
        
    }

    /** Determina se o campo tem a regra de validação required */
    getObrigatorio() {
        if (this.validation_messages) {
            this.Obrigatorio = this.validation_messages.find(m => m.type == 'required');
        }
    }
}