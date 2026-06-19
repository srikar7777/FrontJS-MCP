#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// ENTRY POINT — Frontend Craftsmanship MCP Server
// stdio transport — universal, works with every MCP-compatible agent
// ─────────────────────────────────────────────────────────────────────────────
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";
async function main() {
    const server = createServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
    // Log to stderr (not stdout — stdout is reserved for MCP protocol messages)
    process.stderr.write("Frontend Craftsmanship MCP Server running on stdio\n");
}
main().catch((err) => {
    process.stderr.write(`Fatal error: ${String(err)}\n`);
    process.exit(1);
});
//# sourceMappingURL=index.js.map