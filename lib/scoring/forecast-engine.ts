export interface ScoringInputs {
  probability: number; // 0.0 to 1.0
  volume: number;      // USDC
  liquidity: number;   // USDC
  sentiment: number;   // -1.0 (bearish) to 1.0 (bullish)
  agentConfidence: number; // 0 to 100
}

export class ForecastEngine {
  /**
   * Calculates a proprietary Forecast Score from 0 to 100
   * weighting probability momentum, liquidity backing, and sentiment signals.
   */
  public static calculateForecastScore(inputs: ScoringInputs): number {
    const { probability, volume, liquidity, sentiment, agentConfidence } = inputs;

    // 1. Weight odds (35%)
    const oddsScore = probability * 100 * 0.35;

    // 2. Weight volume momentum (20%)
    const logVolume = volume > 0 ? Math.log10(volume) : 0;
    const volumeScore = Math.min(100, (logVolume / 8) * 100) * 0.20; // max volume limit ~100M

    // 3. Weight liquidity backing (15%)
    const logLiquidity = liquidity > 0 ? Math.log10(liquidity) : 0;
    const liquidityScore = Math.min(100, (logLiquidity / 7) * 100) * 0.15; // max limit ~10M

    // 4. Weight news sentiment (15%)
    const sentimentScore = ((sentiment + 1) / 2) * 100 * 0.15;

    // 5. Weight agent confidence conviction (15%)
    const convictionScore = agentConfidence * 0.15;

    const finalScore = Math.round(oddsScore + volumeScore + liquidityScore + sentimentScore + convictionScore);
    return Math.min(100, Math.max(0, finalScore));
  }

  /**
   * Identifies signal anomalies such as volume spikes or fast odds divergence.
   */
  public static detectSignalAnomaly(
    currentProb: number,
    prevProb: number,
    volumeChangePercent: number
  ): 'high_momentum' | 'anomaly_divergence' | 'stable' {
    const oddsDiff = Math.abs(currentProb - prevProb);
    if (oddsDiff > 0.15 && volumeChangePercent > 50) {
      return 'anomaly_divergence';
    }
    if (volumeChangePercent > 100) {
      return 'high_momentum';
    }
    return 'stable';
  }
}
