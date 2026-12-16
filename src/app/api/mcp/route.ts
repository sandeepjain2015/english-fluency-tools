import { tools } from "@/data/tools";

type RpcRequest = { jsonrpc?: string; id?: string | number | null; method?: string; params?: { name?: string } };
const toolList = [{ name: "list_practice_tools", description: "List the English speaking and vocabulary practice tools available on FluentDay.", inputSchema: { type: "object", properties: {}, additionalProperties: false } }];

function rpc(id: RpcRequest["id"], result: unknown) {
  return Response.json({ jsonrpc: "2.0", id, result }, { headers: { "Access-Control-Allow-Origin": "*", "MCP-Protocol-Version": "2025-06-18" } });
}

export async function POST(request: Request) {
  let message: RpcRequest;
  try { message = await request.json() as RpcRequest; } catch { return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 }); }
  if (message.jsonrpc !== "2.0" || typeof message.method !== "string") return Response.json({ jsonrpc: "2.0", id: message.id ?? null, error: { code: -32600, message: "Invalid request" } }, { status: 400 });
  if (message.method.startsWith("notifications/")) return new Response(null, { status: 202, headers: { "Access-Control-Allow-Origin": "*" } });
  switch (message.method) {
    case "initialize": return rpc(message.id, { protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "english-fluency-tools", version: "1.0.0", title: "FluentDay English Practice" } });
    case "ping": return rpc(message.id, {});
    case "tools/list": return rpc(message.id, { tools: toolList });
    case "tools/call": {
      if (message.params?.name !== "list_practice_tools") return Response.json({ jsonrpc: "2.0", id: message.id ?? null, error: { code: -32602, message: "Unknown tool" } });
      return rpc(message.id, { content: [{ type: "text", text: JSON.stringify(tools.map(({ slug, name, description, difficulty, duration, category }) => ({ name, description, difficulty, duration, category, url: `https://englishfluencytool.in/tools/${slug}` })), null, 2) }] });
    }
    default: return Response.json({ jsonrpc: "2.0", id: message.id ?? null, error: { code: -32601, message: "Method not found" } });
  }
}

export function OPTIONS() { return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, MCP-Protocol-Version" } }); }
