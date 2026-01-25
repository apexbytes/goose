import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  /**
   * Tracks the number of active, outgoing HTTP requests.
   */
  private readonly activeRequests: WritableSignal<number> = signal(0);

  /**
   * Public read-only signal indicating if the main application loader should be visible.
   */
  readonly isLoading = this.activeRequests.asReadonly();

  /**
   * Called by the interceptor when a request starts.
   */
  startLoading(): void {
    this.activeRequests.update(count => count + 1);
  }

  /**
   * Called by the interceptor when a request completes or fails.
   */
  stopLoading(): void {
    this.activeRequests.update(count => Math.max(0, count - 1));
  }
}
