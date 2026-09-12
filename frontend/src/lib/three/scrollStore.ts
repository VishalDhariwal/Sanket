/**
 * Centralized lightweight scroll progress store.
 * Allows 60/120fps R3F useFrame access without React re-render overhead.
 */

type ScrollListener = (progress: number) => void;

class ScrollStore {
  private targetProgress = 0;
  private smoothedProgress = 0;
  private listeners: Set<ScrollListener> = new Set();
  public jumpRequested = false;

  public getTarget(): number {
    return this.targetProgress;
  }

  public getSmoothed(): number {
    return this.smoothedProgress;
  }

  public setTarget(p: number): void {
    const clamped = Math.max(0, Math.min(1.72, p));
    if (this.targetProgress !== clamped) {
      this.targetProgress = clamped;
      this.notify(clamped);
    }
  }

  public setSmoothed(p: number): void {
    this.smoothedProgress = p;
  }

  public jumpTo(p: number): void {
    const clamped = Math.max(0, Math.min(1.72, p));
    this.targetProgress = clamped;
    this.smoothedProgress = clamped;
    this.jumpRequested = true;
    this.notify(clamped);
  }


  public subscribe(listener: ScrollListener): () => void {
    this.listeners.add(listener);
    listener(this.targetProgress);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(p: number): void {
    this.listeners.forEach((listener) => listener(p));
  }
}

export const scrollStore = new ScrollStore();

if (typeof window !== "undefined") {
  (window as unknown as { __scrollStore: ScrollStore }).__scrollStore = scrollStore;
}
