import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { completeTask, createTask, listTasks } from "./tasks.js";

const PORT = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "..", "public");

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function sendText(res, statusCode, text, contentType) {
  res.writeHead(statusCode, { "Content-Type": contentType });
  res.end(text);
}

async function readJsonBody(req) {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");

  if (!rawBody) {
    return {};
  }

  return JSON.parse(rawBody);
}

async function serveStatic(res, fileName, contentType) {
  const filePath = path.join(publicDir, fileName);
  const content = await fs.readFile(filePath, "utf8");
  sendText(res, 200, content, contentType);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/") {
      await serveStatic(res, "index.html", "text/html; charset=utf-8");
      return;
    }

    if (req.method === "GET" && url.pathname === "/style.css") {
      await serveStatic(res, "style.css", "text/css; charset=utf-8");
      return;
    }

    if (req.method === "GET" && url.pathname === "/app.js") {
      await serveStatic(res, "app.js", "text/javascript; charset=utf-8");
      return;
    }

    if (req.method === "GET" && url.pathname === "/health") {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === "GET" && url.pathname === "/tasks") {
      const status = url.searchParams.get("status");
      sendJson(res, 200, { tasks: listTasks({ status }) });
      return;
    }

    if (req.method === "POST" && url.pathname === "/tasks") {
      const body = await readJsonBody(req);
      const task = createTask({
        title: body.title,
        priority: body.priority,
        dueDate: body.dueDate
      });

      sendJson(res, 201, { task });
      return;
    }

    const completeTaskMatch = url.pathname.match(/^\/tasks\/(\d+)\/complete$/);

    if (req.method === "PATCH" && completeTaskMatch) {
      const task = completeTask(completeTaskMatch[1]);

      if (!task) {
        sendJson(res, 404, { error: "task not found" });
        return;
      }

      sendJson(res, 200, { task });
      return;
    }

    sendJson(res, 404, { error: "not found" });
  } catch (error) {
    sendJson(res, 500, { error: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Cosmo Task Console is running on http://localhost:${PORT}`);
});
