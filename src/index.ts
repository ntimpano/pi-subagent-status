/**
 * pi-subagent-status — Muestra qué sub-agente está corriendo en el footer.
 *
 * Intercepta las llamadas al tool "subagent" y muestra el nombre del agente
 * activo donde normalmente dice "Working...".
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function subagentStatus(pi: ExtensionAPI) {
  let runningAgents: string[] = [];

  pi.on("tool_call", async (event, ctx) => {
    if (event.toolName !== "subagent") return;

    const args = event.input as Record<string, unknown>;
    const agentNames: string[] = [];

    // Single mode
    if (typeof args.agent === "string") agentNames.push(args.agent);

    // Parallel mode
    if (Array.isArray(args.tasks)) {
      for (const t of args.tasks) {
        if (typeof (t as any).agent === "string") agentNames.push((t as any).agent);
      }
    }

    // Chain mode
    if (Array.isArray(args.chain)) {
      for (const s of args.chain) {
        if (typeof (s as any).agent === "string") agentNames.push((s as any).agent);
      }
    }

    if (agentNames.length > 0) {
      runningAgents = agentNames;
      const status = agentNames.length === 1
        ? `Sub-agent: ${agentNames[0]} working...`
        : `Sub-agents: ${agentNames.join(", ")} working...`;
      ctx.ui.setStatus("subagent-status", status);
    }
  });

  pi.on("tool_result", async (event, ctx) => {
    if (event.toolName === "subagent") {
      runningAgents = [];
      ctx.ui.setStatus("subagent-status", "");
    }
  });

  // Clean up on session change
  pi.on("session_start", async (_event, ctx) => {
    runningAgents = [];
    ctx.ui.setStatus("subagent-status", "");
  });
}
