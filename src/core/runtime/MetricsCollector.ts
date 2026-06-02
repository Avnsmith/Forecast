export interface MetricEntry {
  timestamp: string;
  domain: string;
  provider: string;
  latencyMs: number;
  success: boolean;
}

export class MetricsCollector {
  private static metrics: MetricEntry[] = [];
  private static maxEntries = 500; // Cap memory size

  public static record(domain: string, provider: string, latencyMs: number, success: boolean): void {
    this.metrics.push({
      timestamp: new Date().toISOString(),
      domain,
      provider,
      latencyMs,
      success
    });

    if (this.metrics.length > this.maxEntries) {
      this.metrics.shift(); // Evict oldest
    }
  }

  public static getMetrics(domain?: string): MetricEntry[] {
    if (domain) {
      return this.metrics.filter(m => m.domain === domain);
    }
    return [...this.metrics];
  }

  public static getAverageLatency(domain: string): number {
    const subset = this.getMetrics(domain);
    if (subset.length === 0) return 0;
    const sum = subset.reduce((acc, curr) => acc + curr.latencyMs, 0);
    return Math.round(sum / subset.length);
  }
}
