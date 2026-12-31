import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { NgxMatButtonModule } from './button.module';
import { NgxMatTimepickerComponent } from './timepicker.component';

@NgModule({
  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatIconModule,
    NgxMatButtonModule,
  ],
  exports: [
    NgxMatTimepickerComponent
  ],
  declarations: [
    NgxMatTimepickerComponent
  ]
})
export class NgxMatTimepickerModule { }
