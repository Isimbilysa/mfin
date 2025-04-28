import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-custom-input-field',
  templateUrl: './custom-input-field.component.html',
  styleUrl: './custom-input-field.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomInputFieldComponent),
      multi: true,
    },
  ],

})
export class CustomInputFieldComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() id = '';
  @Input() type = 'text';
  @Input() icon = '';
  @Input() customClass = '';

  value: any = '';
  disabled = false;

  onChange = (_: any) => { };
  onTouched = () => { };

  onInputChange(value: any) {
    this.value = value;
    this.onChange(value);
  }

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}