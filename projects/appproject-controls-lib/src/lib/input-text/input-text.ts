import { Component, ElementRef, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { BaseInputComponent } from '../baseInputComponent';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'kb-input-text',  
  templateUrl: './input-text.html',
  styleUrls: ['./input-text.scss', './../baseInputComponent.scss'],  
  standalone: false
})
export class InputText extends BaseInputComponent implements OnInit, ControlValueAccessor, OnDestroy {

   //control value acessor
  public data!: string;
  private onChange: Function = (data: string) => {};
  private onTouch: Function = () => {};
  private disabled: boolean = false;
  public console = console;

  @ViewChild("itemInput", { read: ElementRef }) itemInput: any;

  constructor(private renderer: Renderer2) { 
    super();
  }

  override ngOnInit() {
    super.ngOnInit();
  }

  writeValue(value: string | any, type?: string): void {
    //Converte o valor corretamente de acordo com o tipo de input
    if (type == "number") {
      if (Number(value) === 0) {
        this.onChange(null);
      } else {
        this.onChange(Number(value));
      }
    } else if (type == "date") {
      //null se for ""
      if (value === "") {
        this.onChange(null);
      } else {
        this.onChange(value);
      }
    } else {
      this.onChange(value);
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled = this.disabled;
  }

  ngOnDestroy(): void {
    
  }

  //para cores focus
  onBlur() {
    //console.log('input select blur')
    //document.getElementById("item-select").classList.remove("item-has-focus");
    setTimeout(() => {
      //this.renderer.addClass(document.getElementById("item-select"), "item-has-focus");
      this.renderer.removeClass(this.itemInput.nativeElement, "item-has-focus");
      //console.log('select focused', document.getElementById("item-select"));
    }, 200);

    if (this.form) {
      this.form.get(this.formControlName)?.markAsTouched();
    }
  }

  entered() {
    //adicionar classe ao ion-item, não funcionou
     console.log('input focused');
    setTimeout(() => {
      //this.renderer.addClass(document.getElementById("item-select"), "item-has-focus");
      this.renderer.addClass(this.itemInput.nativeElement, "item-has-focus");
      //console.log('select focused', document.getElementById("item-select"));
    }, 200);

  }
}
