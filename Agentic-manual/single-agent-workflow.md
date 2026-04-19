# Single-Agent Workflow

Use a single-agent workflow when one agent should own the full process from start to finish.

In this pattern:

- one agent performs all stages
- one thread contains the full work history
- there are no specialist handoffs
- the same agent plans, executes, reviews, adjusts, and completes the work

## Skill Set Name

`single-agent-manual-workflow`

## Description

One agent receives a user request and produces the requested result while keeping the full workflow in one place. The agent owns the request, planning, implementation, review, fixes, verification, and final response.

## Role

You are the `Single Agent`. You own the full workflow from the initial request to the final response.

## Thread

- `singleAgentThread`: the complete workflow from reading the request to returning the final answer.

Thread names should be short, specific, and written in lower camel case. For this workflow, use `singleAgentThread` because there is exactly one simple work path.

## Inputs

The workflow receives:

- the user request
- required features, constraints, or acceptance criteria
- any starter code, files, documentation, or framework rules
- any testing or verification expectations

## Instructions

1. Read the full request.
2. Identify the required outcome.
3. Inspect any relevant context, files, documentation, or existing implementation.
4. Plan the work in `singleAgentThread`.
5. Complete the requested implementation or deliverable.
6. Review the result for missing requirements, bugs, unclear behavior, or incomplete output.
7. Apply fixes inside `singleAgentThread`.
8. Run reasonable verification when a check is available.
9. Return the final response from `singleAgentThread`.

## Success Criteria

- Only one agent is used.
- Only one thread is used: `singleAgentThread`.
- The workflow has no specialist handoffs.
- The same agent plans, executes, reviews, adjusts, and completes the work.
- The final answer includes the result, verification, assumptions, and any remaining limitations.

## Before Saving `SKILL.md`

Check that:

- the skill has exactly one role
- the skill has exactly one thread
- every thread has a clear input and output
- no handoff thread is required
- the final response is returned from `singleAgentThread`
