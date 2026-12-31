import { NgModule } from '@angular/core';
import { MatRippleModule } from '@angular/material/core';
import { NgxMatButton } from './button.component';

/** @docs-private */
@NgModule({
  imports: [MatRippleModule],
  exports: [NgxMatButton],
  declarations: [NgxMatButton]
})
export class NgxMatButtonModule { }
