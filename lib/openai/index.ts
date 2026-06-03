export interface ForecastAnalysis {
  summary: string;
  bullCase: string;
  bearCase: string;
  consensus: string;
  score: number; // Forecast Score (0-100)
}

const DEFAULT_PROMPTS = {
  marketAnalysis: `Analyze the following prediction market:
  Title: {title}
  Current Probability: {probability}%
  Volume: \${volume}
  Liquidity: \${liquidity}
  Category: {category}
  
  Provide a detailed Bloomberg-style analysis with a clear Bull case, Bear case, and consensus probability rating.`
};

export async function generateMarketAnalysis(
  title: string,
  probability: number,
  volume: number,
  liquidity: number,
  category: string
): Promise<ForecastAnalysis> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return {
      summary: "AI unavailable",
      bullCase: "AI unavailable",
      bearCase: "AI unavailable",
      consensus: "AI unavailable",
      score: 0
    };
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: "You are a senior financial analyst and prediction market specialist at Bloomberg. Your job is to output standard analysis in JSON. Return keys: summary, bullCase, bearCase, consensus, score (which must be a number between 0 and 100)."
          },
          {
            role: "user",
            content: DEFAULT_PROMPTS.marketAnalysis
              .replace("{title}", title)
              .replace("{probability}", Math.round(probability * 100).toString())
              .replace("{volume}", volume.toLocaleString())
              .replace("{liquidity}", liquidity.toLocaleString())
              .replace("{category}", category)
          }
        ]
      })
    });

    const json = await res.json();
    const result = JSON.parse(json.choices[0].message.content);
    return {
      summary: result.summary,
      bullCase: result.bullCase,
      bearCase: result.bearCase,
      consensus: result.consensus,
      score: result.score
    };
  } catch (error) {
    console.error("OpenAI request failed:", error);
    return {
      summary: "AI unavailable",
      bullCase: "AI unavailable",
      bearCase: "AI unavailable",
      consensus: "AI unavailable",
      score: 0
    };
  }
}
