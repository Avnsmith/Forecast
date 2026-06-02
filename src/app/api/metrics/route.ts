import { MetricsDashboard } from "@/src/core/runtime/metrics/MetricsDashboard";

export async function GET() {
  return Response.json(MetricsDashboard.getSnapshot());
}

export async function POST(req: Request) {
  try {
    const { domain } = await req.json();
    return Response.json(MetricsDashboard.getDomain(domain));
  } catch (err: any) {
    return Response.json({ error: 'Invalid payload: ' + err.message }, { status: 400 });
  }
}
