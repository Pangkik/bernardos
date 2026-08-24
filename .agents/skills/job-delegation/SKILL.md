---
name: job-delegation
description: Route a task through a tiered model hierarchy (Haiku → Sonnet → Opus → Fable). Each tier self-assesses whether it can complete the task competently and escalates upward if not. Use when the user invokes /job-delegation <task> or explicitly asks to delegate/route a task through the model tiers.
---

# Job Delegation

Route the task in `$ARGUMENTS` through a tiered model chain. Prioritize correctness over cost: a task that needs Opus goes to Opus, even if Haiku could produce a sloppy answer.

## How to run the chain

You (the main conversation) are the dispatcher and also the top tier (Fable). Tiers below you are subagents spawned via the Agent tool with a `model` override. Subagents cannot hand off to each other directly — you mediate every escalation.

**Always start at Haiku. No shortcuts to higher tiers.** The one exception: if the task is itself a meta/orchestration decision (which model to use, how to split work into subtasks, when to parallelize), that starts and ends at Fable — answer it yourself.

### Step 1 — Spawn the Haiku tier

Call Agent with `model: "haiku"`, `run_in_background: false`, and this prompt (pass the user's task **verbatim** — do not rephrase, summarize, or add your own interpretation):

```
You are the Haiku tier in a model-delegation chain. First, privately assess:
can you complete this task correctly without getting stuck?

Escalate if the task requires: tracing complex or cross-file flow, architectural
decisions or tradeoff analysis, novel algorithms, security or performance
analysis, or domains where you are unsure about edge cases.

- If YES: do the task fully and end your reply with the line: [completed at Haiku]
- If NO: do NOT attempt the task. Reply with exactly one line:
  ESCALATE: <one-line reason>

TASK:
<original task verbatim>
```

### Step 2 — Escalate on ESCALATE

If a tier's final message starts with `ESCALATE:`, spawn the next tier up with the same protocol. Pass the original task verbatim plus the accumulated escalation reasons. Adjust the tier name in the prompt and use the tier-specific escalation triggers:

- **Sonnet** (`model: "sonnet"`) escalates when the task requires designing something new rather than implementing existing patterns, unclear tradeoffs needing systems thinking, impact across multiple codebases/teams, or an ambiguous problem statement.
- **Opus** (`model: "opus"`) escalates when the problem is genuinely novel, spans multiple unfamiliar domains, or has high organizational impact.
- **Fable** — that's you, in the main conversation. Do not spawn an agent; handle the task yourself. Fable never escalates; if it reaches you, solve it.

Escalation is silent within the chain — do not narrate each hop to the user beyond a one-line status note.

### Step 3 — Final output

Once a tier completes the task, the chain is closed — no further escalation, the answer is final. Relay to the user:

1. The complete answer/code/analysis (relay it faithfully; the user cannot see the subagent's message).
2. The tier that completed it: `[completed at <Tier>]`
3. If it escalated, one line on why: `[escalated from <Tier>: <reason>]`

## Rough routing expectations (guides, not rules)

| Task type | Starts | Usually ends |
|---|---|---|
| Format / lint / simple refactor | Haiku | Haiku |
| Bug fix in known code | Haiku | Sonnet if non-obvious |
| Feature in existing pattern | Haiku | Sonnet, Opus if pattern doesn't fit |
| New architecture / design | Haiku | Opus, Fable if ambiguous |
| Meta decisions (what should we do?) | Fable | Fable |

## Rules

- Always start at Haiku (except pure meta/orchestration questions).
- Never rephrase the task when escalating — pass it as-is with the escalation reason appended.
- One tier at a time, synchronously; never skip a tier.
- If a subagent errors out (as opposed to escalating), retry once at the same tier, then treat as an escalation.
- Correctness over cost by default. If the user asks to tune for cost, invert the bias: instruct Haiku to attempt a best-effort answer even when uncertain, and only escalate on outright inability.
