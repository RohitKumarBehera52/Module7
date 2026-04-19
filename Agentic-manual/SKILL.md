---
name: single-agent-manual-workflow
description: Use one agent and one working thread to complete a user request from intake through final response, with all planning, implementation, review, fixes, and verification kept in singleAgentThread.
---

# Single-Agent Manual Workflow

## Skill Name

`single-agent-manual-workflow`

## Description

Use this workflow when one agent should own the full request from start to finish. The same agent reads the request, plans the work, completes the task, reviews the result, applies fixes, verifies when reasonable, and returns the final answer.

## Role

- `Single Agent`: receives the request, plans the work, completes the task, reviews the result, applies fixes, verifies the outcome, and returns the final answer.

## Thread Model

This is a single-agent workflow. Use `singleAgentThread` as the only working thread.

No specialist thread, review thread, coordinator thread, or handoff thread is created.

## Thread

- `singleAgentThread`: receives the input, plans the work, completes the task, reviews the result, applies fixes, runs reasonable verification, and returns the final answer.

For the detailed thread contract, see `singleAgentThread`.

## Inputs

The workflow receives:

- the user request
- required features, constraints, or acceptance criteria
- any starter code, files, documentation, or framework rules
- any testing or verification expectations

## Instructions

1. `Single Agent` read the full user request and identify the required outcome.
2. `Single Agent` inspect the relevant context, files, documentation, or existing implementation.
3. `Single Agent` plan the work inside `singleAgentThread`.
4. `Single Agent` complete the requested implementation or deliverable.
5. `Single Agent` review the result for missing requirements, bugs, unclear behavior, or incomplete output.
6. `Single Agent` apply fixes inside `singleAgentThread`.
7. `Single Agent` run reasonable verification when a check is available.
8. `Single Agent` return one final response from `singleAgentThread`.

## Outputs

The final answer must include:

- a brief summary of what changed or was delivered
- verification steps or checks that were run
- any assumptions used during the work
- any remaining limitations or follow-up items

## Handoff Rule

- No handoff occurs.
- No additional thread is created.
- `singleAgentThread` starts and finishes the full workflow.
- The same agent keeps the request, plan, implementation, review, fixes, verification, and final response together.

## Success Criteria

- Exactly one agent is used.
- Exactly one thread is used: `singleAgentThread`.
- All decisions happen in `singleAgentThread`.
- The thread has a clear input and output.
- The requested work is completed or any blocker is clearly explained.
- The final answer is returned from `singleAgentThread`.
