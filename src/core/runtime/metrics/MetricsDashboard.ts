import { MetricsCollector } from "../MetricsCollector";
import { ProviderRegistry } from "../../registry/ProviderRegistry";

export class MetricsDashboard {
  public static getSnapshot() {
    const metrics = MetricsCollector.getMetrics();
    return {
      activeProviders: ProviderRegistry.getSnapshot(),
      averageLatency: {
        wallet: MetricsCollector.getAverageLatency("wallet"),
        payment: MetricsCollector.getAverageLatency("payment"),
        cache: MetricsCollector.getAverageLatency("cache"),
        market: MetricsCollector.getAverageLatency("market"),
        whale: MetricsCollector.getAverageLatency("whale"),
      },
      totalRequests: metrics.length,
      successRate:
        metrics.length === 0
          ? 1.0
          : metrics.filter(m => m.success).length / metrics.length,
    };
  }

  public static getDomain(domain: string) {
    return {
      metrics: MetricsCollector.getMetrics(domain),
      avgLatency: MetricsCollector.getAverageLatency(domain),
      active: ProviderRegistry.getActive(domain as any),
    };
  }
}
