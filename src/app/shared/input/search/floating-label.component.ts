import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
// import { SharedModule } from "../../../../ifmis/shared/shared.module";
import { SharedModule } from 'src/app/ifmis/shared/shared.module';

@Component({
  selector: 'app-floating-label',
  standalone: true,
  imports: [CommonModule, FormsModule, SharedModule],
  templateUrl: './floating-label.component.html',
  styleUrl: './floating-label.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FloatingLabelComponent),
      multi: true,
    },
  ],
})
export class FloatingLabelComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() id = '';
  @Input() type = 'text';
  @Input() icon = 'magnifier';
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