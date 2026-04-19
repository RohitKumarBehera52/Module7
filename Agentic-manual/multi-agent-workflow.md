# Multi-Agent Workflow

Use a multi-agent workflow when different specialists should own different parts of the work.

In this pattern:

- each agent has a focused responsibility
- each agent has a named thread
- each handoff passes a clear output to the next agent
- one coordinator or final agent publishes the completed result

## Skill Set Name

`multi-agent-manual-workflow`

## Description

A team of specialist agents receives a user request, separates the work into focused stages, reviews the combined result, and produces one final response through a coordinator.

## Roles

- `Intake Agent`: receives the raw request and turns it into clear task data.
- `Analysis Agent`: studies the cleaned request and identifies important decisions.
- `Execution Agent`: completes the main implementation or deliverable.
- `Review Agent`: checks the draft result for missing requirements, bugs, or unclear behavior.
- `Coordinator Agent`: combines all handoffs, applies final adjustments, and publishes the final response.

## Threads

- `intakeThread`: raw request to cleaned task data.
- `analysisThread`: cleaned task data to decisions and implementation plan.
- `executionThread`: plan to completed draft result.
- `reviewThread`: draft result to review notes, warnings, or corrections.
- `coordinatorThread`: all handoffs to final response.

Thread names should be short, specific, and written in lower camel case. Good names describe the work path, such as `intakeThread`, `reviewThread`, or `coordinatorThread`.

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

## Handoff Rules

- Every role has one matching thread.
- Every thread names its input, decision, output, and next handoff.
- Each handoff passes a clear output to the next agent.
- The `Coordinator Agent` is the only agent that publishes the final answer.
- If an agent is added, add a matching thread and handoff.
- If an agent is removed, update any thread or handoff that depended on it.

## Success Criteria

- Each specialist has a visible thread.
- Every thread includes input, decision, output, and next handoff.
- The workflow passes each agent output to the next correct agent.
- The `Coordinator Agent` is the only agent that publishes the final answer.
- The final answer combines the work from all specialist agents.

## Before Saving `SKILL.md`

Check that:

- every role has one clear responsibility
- every role has a matching thread
- each thread names its input, decision, output, and next handoff
- only one final agent publishes the completed answer
- the agent prompt, backend metadata, or workflow configuration uses the same agent names, thread names, handoff fields, and final output format
