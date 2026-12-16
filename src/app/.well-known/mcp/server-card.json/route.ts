export const dynamic = "force-static";

export function GET() {
  return Response.json({
    "$schema": "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: "2025-06-18",
    serverInfo: { name: "english-fluency-tools", title: "FluentDay English Practice", version: "1.0.0" },
    description: "Read-only discovery and listing of English fluency practice tools from FluentDay.",
    documentationUrl: "https://englishfluencytool.in/about",
    transport: { type: "streamable-http", endpoint: "https://englishfluencytool.in/api/mcp" },
    capabilities: { tools: {} },
    authentication: { required: false },
    instructions: "Use list_practice_tools to discover locally available English speaking and vocabulary exercises. The server does not evaluate learner answers or offer AI tutoring.",
    tools: "dynamic",
  }, { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } });
}

export function OPTIONS() {
  return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" } });
}
