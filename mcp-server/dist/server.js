// ─────────────────────────────────────────────────────────────────────────────
// MCP SERVER — Frontend Craftsmanship
// Official @modelcontextprotocol/sdk — works with every MCP-compatible agent:
// Kiro, Claude Code, Cursor, Antigravity, Codex, Windsurf, Continue
// ─────────────────────────────────────────────────────────────────────────────
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerGetDesignQuestions } from "./tools/getDesignQuestions.js";
import { registerAnalyzeContext } from "./tools/analyzeContext.js";
import { registerGenerateComponent } from "./tools/generateComponent.js";
import { registerAuditComponent } from "./tools/auditComponent.js";
import { registerGetAnimationCode } from "./tools/getAnimationCode.js";
import { registerGenerateDesignSystem } from "./tools/generateDesignSystem.js";
import { registerListSkills } from "./tools/listSkills.js";
export function createServer() {
    const server = new McpServer({
        name: "frontend-craftsmanship",
        version: "1.0.0",
    });
    // Register all tools
    registerGetDesignQuestions(server);
    registerAnalyzeContext(server);
    registerGenerateComponent(server);
    registerAuditComponent(server);
    registerGetAnimationCode(server);
    registerGenerateDesignSystem(server);
    registerListSkills(server);
    return server;
}
//# sourceMappingURL=server.js.map