/**
 * Image Load Queue Utility
 *
 * Prevents overwhelming mobile devices by throttling image loads.
 * Critical for iOS Safari performance where too many concurrent requests can freeze the browser.
 */

interface QueueItem {
  url: string;
  priority: number;
  resolve: () => void;
  reject: (error: Error) => void;
}

const LOAD_TIMEOUT_MS = 10000;

class ImageLoadQueue {
  private queue: QueueItem[] = [];
  /** One shared promise per URL that is queued or currently loading. */
  private pending = new Map<string, Promise<void>>();
  private loaded = new Set<string>();
  private active = 0;
  private maxConcurrent: number;

  constructor(maxConcurrent = 4) {
    // Reduce concurrent loads on mobile devices
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    this.maxConcurrent = isMobile ? Math.min(maxConcurrent, 3) : maxConcurrent;
  }

  /**
   * Load an image through the queue.
   * @param url - Image URL to load
   * @param priority - Higher priority loads first (default: 0)
   *
   * Failures are not cached, so a later call (e.g. after a flaky connection
   * recovers) gets a fresh attempt.
   */
  load(url: string, priority = 0): Promise<void> {
    if (this.loaded.has(url)) return Promise.resolve();

    const existing = this.pending.get(url);
    if (existing) return existing;

    const promise = new Promise<void>((resolve, reject) => {
      this.queue.push({ url, priority, resolve, reject });
    });
    this.pending.set(url, promise);
    this.processQueue();
    return promise;
  }

  private processQueue() {
    while (this.queue.length > 0 && this.active < this.maxConcurrent) {
      // Highest priority first
      this.queue.sort((a, b) => b.priority - a.priority);
      const item = this.queue.shift()!;

      this.active++;
      this.preloadImage(item.url)
        .then(
          () => {
            this.loaded.add(item.url);
            item.resolve();
          },
          (error: Error) => item.reject(error)
        )
        .finally(() => {
          this.active--;
          this.pending.delete(item.url);
          this.processQueue();
        });
    }
  }

  /**
   * Preload an image using native Image API
   */
  private preloadImage(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';

      // Give up on very slow connections so the queue keeps moving
      const timeout = setTimeout(() => {
        img.onload = img.onerror = null;
        img.src = '';
        reject(new Error('Image load timeout'));
      }, LOAD_TIMEOUT_MS);

      img.onload = () => {
        clearTimeout(timeout);
        resolve();
      };

      img.onerror = () => {
        clearTimeout(timeout);
        reject(new Error('Image failed to load'));
      };

      img.src = url;
    });
  }

  /**
   * Get queue status for debugging
   */
  getStatus() {
    return {
      queueLength: this.queue.length,
      loading: this.active,
      loaded: this.loaded.size,
      maxConcurrent: this.maxConcurrent,
    };
  }
}

// Singleton instance
export const imageLoadQueue = new ImageLoadQueue();
