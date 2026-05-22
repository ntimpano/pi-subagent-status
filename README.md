# pi-subagent-status

Shows which sub-agent is running in Pi's footer while delegation is in progress.

## Features

- Detects `subagent` tool calls in real-time
- Shows agent name(s) in the status bar
- Supports single, parallel, and chain modes
- Auto-clears when the sub-agent finishes

## Usage

Just install and reload Pi. The extension works automatically when your agent delegates to sub-agents.

### What you'll see

**Single agent:**
```
Sub-agent: scout working...
```

**Parallel agents:**
```
Sub-agents: scout, planner working...
```

**When done:**
```
(status clears automatically)
```

## Installation

```bash
git clone https://github.com/ntimpano/pi-subagent-status.git ~/.pi/agent/extensions/pi-subagent-status
```

Then reload Pi with `/reload`.

## How it works

Listens to `tool_call` and `tool_result` events for the `subagent` tool. When detected, extracts the agent name(s) from the tool arguments and displays them via `ctx.ui.setStatus()`.

## Requirements

- Pi coding agent
- The `subagent` tool (comes with `@ntimpano/pi-subagent` package)

## License

MIT
