const cors = require("cors");
const express = require("express");
const fs = require("fs");
const path = require("path");
const {
  runMultiAgentWorkflow,
  runSingleAgentWorkflow
} = require("./workflow");

const app = express();
const port = process.env.PORT || 4010;
const manualRoot = path.resolve(__dirname, "../../../../Agentic-manual");
const manualFiles = {
  single: {
    skill: "SKILL.md",
    thread: "singleAgentThread",
    workflow: "single-agent-workflow.md"
  },
  multi: {
    skill: "multi-agent-skill.md",
    thread: "multiAgentThreads",
    workflow: "multi-agent-workflow.md"
  }
};

app.use(cors());
app.use(express.json({ limit: "256kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "todo-agent-workflow-backend" });
});

app.get("/api/manual", (_req, res) => {
  const mode = _req.query.mode === "multi" ? "multi" : "single";
  const files = manualFiles[mode];

  res.json({
    mode,
    skill: readManualFile(files.skill),
    thread: readManualFile(files.thread),
    workflow: readManualFile(files.workflow)
  });
});

app.post("/api/single-agent/todos", (req, res) => {
  const text = typeof req.body.text === "string" ? req.body.text : "";

  if (!text.trim()) {
    res.status(400).json({ error: "Add a to-do list before running the workflow." });
    return;
  }

  res.json(runSingleAgentWorkflow(text));
});

app.post("/api/multi-agent/todos", (req, res) => {
  const text = typeof req.body.text === "string" ? req.body.text : "";

  if (!text.trim()) {
    res.status(400).json({ error: "Add a to-do list before running the workflow." });
    return;
  }

  res.json(runMultiAgentWorkflow(text));
});

const server = app.listen(port, () => {
  console.log(`To-do agent workflow API listening on http://localhost:${port}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${port} is already in use. The backend may already be running at http://localhost:${port}.`
    );
    console.error(
      `Stop the existing process or start this server on another port with: $env:PORT=4011; npm.cmd run start`
    );
    process.exit(1);
  }

  throw error;
});

function readManualFile(fileName) {
  const filePath = path.join(manualRoot, fileName);

  return {
    fileName,
    content: fs.readFileSync(filePath, "utf8")
  };
}
