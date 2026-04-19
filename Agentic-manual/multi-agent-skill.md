---
name: multi-agent-manual-workflow
description: Use multiple specialist agents with matching threads and clear handoffs, then have one coordinator publish the final response.
---

# Multi-Agent Manual Workflow

## Skill Name

`multi-agent-manual-workflow`

## Description

Use this workflow when a request should be split across focused specialists. Each agent owns one responsibility, works in one named thread, passes a clear output to the next agent, and leaves final publishing to the coordinator.

## Roles

- `Intake Agent`: receives the raw request and turns it into clear task data.
- `Analysis Agent`: studies the cleaned request and identifies decisions, risks, and an implementation plan.
- `Execution Agent`: completes the main implementation or deliverable.
- `Review Agent`: checks the draft result for missing requirements, bugs, or unclear behavior.
- `Coordinator Agent`: combines all handoffs, applies final adjustments, and publishes the final response.

## Thread Model

This is a multi-agent workflow. Use one named thread per specialist or major handoff.

## Threads

- `intakeThread`: raw request to cleaned task data.
- `analysisThread`: cleaned task data to decisions and implementation plan.
- `executionThread`: plan to completed draft result.
- `reviewThread`: draft result to review notes, warnings, or corrections.
- `coordinatorThread`: all handoffs to final response.

For the detailed thread contract, see `multiAgentThreads`.

## Inputs

The workflow receives:

- the user request
- required features, constraints, or acceptance criteria
- any starter code, files, documentation, or framework rules
- any testing or verification expectations

## Instructions

1. `Intake Agent` receives the raw request and returns cleaned task data.
2. `Analysis Agent` receives the cleaned task data and returns decisions, risks, and an implementation plan.
3. `Execution Agent` receives the plan and returns the completed draft implementation or deliverable.
4. `Review Agent` receives the draft result and returns corrections, warnings, or missing requirements.
5. `Coordinator Agent` receives all handoffs, applies final adjustments, and returns the final response.

## Outputs

The final answer must include:

- the completed result
- a brief summary of specialist contributions
- verification steps or checks that were run
- assumptions used during the work
- remaining limitations or follow-up items

## Handoff Rule

- Every role has one matching thread.
- Every handoff names the next agent or thread.
- Every handoff passes clear output to the next specialist.
- Only the `Coordinator Agent` publishes the final answer.
- If a role changes, the matching thread and handoff must also change.

## Success Criteria

- Multiple specialist agents are used.
- Every specialist has a visible thread.
- Every thread includes input, decision, output, and next handoff.
- The workflow passes each agent output to the next correct agent.
- The `Coordinator Agent` is the only agent that publishes the final answer.
- The final answer combines the work from all specialist agents.
