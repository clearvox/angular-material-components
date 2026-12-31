import { FocusMonitor } from '@angular/cdk/a11y';
import { AfterViewInit, booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, OnDestroy, ViewEncapsulation } from '@angular/core';

/**
 * Button used inside the picker. It renders the same markup and classes as the legacy Material
 * button that Angular Material 17 removed, so the picker keeps its look. The variant is set with
 * the `mat-button`, `mat-stroked-button` or `mat-icon-button` class.
 * @docs-private
 */
@Component({
  standalone: false,
  selector: 'button[ngxMatButton]',
  templateUrl: 'button.component.html',
  styleUrls: ['button.component.scss'],
  host: {
    'class': 'mat-focus-indicator mat-button-base',
    '[class.mat-button-disabled]': 'disabled',
    '[attr.disabled]': 'disabled || null',
  },
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxMatButton implements AfterViewInit, OnDestroy {
  @Input({ transform: booleanAttribute }) disabled = false;

  /** Whether the ripple is round and starts from the center, as in an icon button. */
  @Input({ transform: booleanAttribute }) round = false;

  constructor(public _elementRef: ElementRef<HTMLElement>, private _focusMonitor: FocusMonitor) { }

  ngAfterViewInit() {
    this._focusMonitor.monitor(this._elementRef, true);
  }

  ngOnDestroy() {
    this._focusMonitor.stopMonitoring(this._elementRef);
  }
}
