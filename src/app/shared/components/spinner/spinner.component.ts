import { Component, Input, OnChanges, SimpleChanges, computed, inject } from '@angular/core';
import { LoadingService } from '@app/core/services/loading/loading.service';

@Component({
  selector: 'app-spinner',
  imports: [],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.css',
})
export class SpinnerComponent implements OnChanges {
  private readonly loadingService = inject(LoadingService);

  protected readonly isLoading = this.loadingService.isLoading;

  @Input() loading: boolean = false;
  @Input() progress: number = 0;
  @Input() error: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    this.updateSpinnerState();
  }

  private updateSpinnerState(): void {
  }

  protected readonly spinnerClass = computed(() => {
    return this.isLoading() > 0 ? 'loading' : '';
  });

  getSpinnerClass(): string {
    if (this.error) return 'error';
    return this.spinnerClass();
  }
}
