---
name: todo-app-single-agent-single-thread
description: Build a todo app using one agent and one working thread. Use when the workflow must keep the full request, planning notes, implementation decisions, review pass, fixes, and final response together in singleAgentThread with no handoffs.
---

## Workflow Contract

## Skill Name

`todo-app-single-agent-single-thread`

## Description

Use this workflow to build a todo app from a user request with one agent and one thread. The same agent owns the full process from requirements gathering through implementation, review, fixes, and final response.

## Role

- `Todo App Builder Agent`: receive the todo-app request, plan the implementation, build the app, review the result, apply fixes, and return the final answer.

## Thread Model

This is a single-agent workflow. Use `singleAgentThread` as the only working thread. No other agent thread or handoff thread is created.

## Thread

# singleAgentThread

## Purpose

Use this thread as the only working thread for the `todo-app-single-agent-single-thread` skill. Keep the full request, planning notes, implementation decisions, review pass, and final response together in this thread.

## Owned By

- `Todo App Builder Agent`

## Input

- The user request for a todo app
- Required features and constraints
- Any starter code, framework rules, or acceptance criteria

## Decisions Made In This Thread

- What todo-app features are required
- How the app state and data model should be structured
- What UI states and interactions must be implemented
- What fixes are needed after review
- What assumptions should be included in the final answer

## Output

- A completed todo app implementation
- A short summary of delivered features
- Any assumptions used during the build
- Any remaining limitations or missing items

## Thread Flow

1. Receive the todo-app request and gather all stated requirements.
2. Plan the implementation approach for UI, state, data, and user interactions.
3. Build the requested todo-app functionality in the same thread.
4. Review the app for missing features, bugs, or unclear behavior.
5. Apply fixes and confirm the result matches the request.
6. Return the final response from this thread only.

## Handoff Rule

- No handoff occurs.
- No additional thread is created.
- `singleAgentThread` starts and finishes the full workflow.

## Inputs

The workflow receives:

- A user request for a todo app.
- Required features such as add, edit, complete, delete, filter, or persist tasks.
- Design, framework, starter code, or acceptance criteria provided by the user.
- Constraints such as browser support, local storage, styling rules, or testing expectations.

## Instructions

1. `Todo App Builder Agent` read the full request and identify required todo-app features.
2. `Todo App Builder Agent` inspect any existing code, framework setup, or acceptance criteria.
3. `Todo App Builder Agent` plan the data model, UI states, and user interactions.
4. `Todo App Builder Agent` implement the todo-app functionality in `singleAgentThread`.
5. `Todo App Builder Agent` review the app for missing requirements, bugs, and unclear behavior.
6. `Todo App Builder Agent` apply fixes inside the same thread.
7. `Todo App Builder Agent` verify the result when a reasonable check is available.
8. `Todo App Builder Agent` return one final response from `singleAgentThread`.

## Outputs

The final answer must include:

- A completed todo app implementation.
- A short summary of delivered features.
- Verification steps or checks that were run.
- Any assumptions used during the build.
- Any remaining limitations or missing items.

## Success Criteria

- Exactly one agent is used.
- Exactly one thread is used: `singleAgentThread`.
- No handoff occurs.
- The full request, plan, implementation, review, fixes, and final response stay in the same thread.
- The todo app implements the required features from the user request.
- The final response includes delivered features, verification, assumptions, and limitations.
