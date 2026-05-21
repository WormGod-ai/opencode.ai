const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4096;
const PUBLIC_DIR = path.join(__dirname, "public");

const AI_URL = process.env.AI_URL || "http://localhost:11434";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".aac": "audio/aac",
  ".webmanifest": "application/manifest+json",
  ".wasm": "application/wasm",
};

const sessions = new Map();
const sseClients = [];

function log(level, msg, data) {
  const ts = new Date().toISOString().slice(11, 19);
  if (data) console.log(`[${ts}] [${level}] ${msg}`, data);
  else console.log(`[${ts}] [${level}] ${msg}`);
}

function json(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function parseUrl(url, port) {
  const u = new URL(url, `http://localhost:${port}`);
  const parts = u.pathname.split("/").filter(Boolean);
  return { pathname: u.pathname, parts, query: Object.fromEntries(u.searchParams) };
}

function matchRoute(parts, pattern) {
  const p = pattern.split("/").filter(Boolean);
  if (parts.length !== p.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith("{")) {
      params[p[i].slice(1, -1)] = parts[i];
    } else if (p[i] !== parts[i]) {
      return null;
    }
  }
  return params;
}

function matchPrefix(parts, pattern) {
  const p = pattern.split("/").filter(Boolean);
  if (parts.length < p.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith("{")) {
      params[p[i].slice(1, -1)] = parts[i];
    } else if (p[i] !== parts[i]) {
      return null;
    }
  }
  return params;
}

// --- Session Store ---

function getSession(id) {
  if (!sessions.has(id)) {
    sessions.set(id, { id, messages: [], status: "idle", createdAt: new Date().toISOString() });
  }
  return sessions.get(id);
}

function makeMessage(text, role, msgId) {
  return {
    id: msgId || "msg-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    role: role || "user",
    parts: text ? [{ type: "text", text }] : [],
    createdAt: new Date().toISOString(),
  };
}

function makeToolPart(tool) {
  return { type: "tool_use", tool, content: "[Tool execution]" };
}

// --- AI Proxy ---

async function proxyChat(messages, model) {
  const ollamaMessages = messages.map((m) => ({
    role: m.role || "user",
    content: m.parts?.map((p) => p.text || p.content || "").join("\n") || "",
  })).filter((m) => m.content);

  const body = {
    model: model || "llama3.2",
    messages: ollamaMessages,
    stream: false,
  };

  const target = AI_URL.replace(/\/+$/, "");
  log("INFO", `AI proxy: POST ${target}/api/chat model=${body.model}`);

  const res = await fetch(`${target}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Ollama error (${res.status}): ${txt}`);
  }

  const data = await res.json();
  return data;
}

// --- SSE ---

function sseHeaders(res) {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });
}

function sseSend(res, event, data) {
  if (event) res.write(`event: ${event}\n`);
  res.write(`data: ${JSON.stringify(data)}\n\n`);
}

function broadcastEvent(event, payload) {
  const msg = JSON.stringify({ event, data: payload });
  for (const client of sseClients) {
    try { client.res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`); } catch {}
  }
}

// --- File serving ---

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT" || err.code === "EISDIR") {
        fs.readFile(path.join(PUBLIC_DIR, "index.html"), (e2, d2) => {
          if (e2) { json(res, 404, { error: "Not found" }); return; }
          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(d2);
        });
        return;
      }
      json(res, 500, { error: "Internal server error" });
      return;
    }
    const isNoCache = ext === ".html" || filePath.endsWith("oc-theme-preload.js");
    res.writeHead(200, {
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Cache-Control": isNoCache ? "no-cache" : "max-age=31536000",
    });
    res.end(data);
  });
}

// --- Route handlers ---

const handlers = {
  // Global
  "GET /global/health": () => ({ healthy: true, status: "ok", version: "1.15.6-web" }),
  "GET /global/config": () => ({}),
  "PATCH /global/config": () => ({}),

  "GET /api/status": () => ({ ok: true, version: "1.15.6-web", name: "OpenCode Web", uptime: process.uptime() }),

  // V2 Sessions
  "GET /api/session": () => ({ data: [...sessions.values()].map(s => ({ id: s.id, status: s.status, createdAt: s.createdAt, title: s.title })), cursor: {} }),

  "POST /api/session": async (body) => {
    const id = "web-" + Date.now().toString(36);
    sessions.set(id, { id, messages: [], status: "idle", title: body.title || "", createdAt: new Date().toISOString() });
    log("INFO", `Session created: ${id}`);
    return { id, status: "created" };
  },

  "POST /api/session/{id}/prompt": async (body, params) => {
    const session = getSession(params.id);
    const userMsg = makeMessage(
      typeof body.prompt === "string" ? body.prompt : "",
      "user",
      body.messageID
    );
    session.messages.push(userMsg);
    session.status = "busy";

    log("INFO", `Session ${params.id}: prompt received`);

    try {
      const result = await proxyChat(session.messages, session.model);
      const reply = result.message?.content || "";
      const asstMsg = makeMessage(reply, "assistant");
      session.messages.push(asstMsg);
      session.status = "idle";
      broadcastEvent("session.status", { sessionID: params.id, status: "idle" });
      return { id: asstMsg.id, status: "completed" };
    } catch (e) {
      log("ERROR", `Session ${params.id} prompt failed: ${e.message}`);
      const errMsg = makeMessage(`Error: ${e.message}`, "assistant");
      session.messages.push(errMsg);
      session.status = "error";
      return { error: e.message };
    }
  },

  "POST /api/session/{id}/wait": async (body, params) => {
    const session = getSession(params.id);
    return { status: session.status, idle: session.status === "idle" || session.status === "error" };
  },
  "GET /api/session/{id}/wait": (body, params) => {
    const session = getSession(params.id);
    return { status: session.status, idle: session.status === "idle" || session.status === "error" };
  },

  "POST /api/session/{id}/compact": async (body, params) => {
    const session = getSession(params.id);
    session.compactedAt = new Date().toISOString();
    return { status: "ok" };
  },

  "GET /api/session/{id}/context": (body, params) => {
    const session = getSession(params.id);
    const contextMessages = session.compactedAt
      ? session.messages.filter((m) => m.createdAt > session.compactedAt)
      : session.messages;
    return { data: contextMessages };
  },
  "POST /api/session/{id}/context": (body, params) => {
    const session = getSession(params.id);
    const contextMessages = session.compactedAt
      ? session.messages.filter((m) => m.createdAt > session.compactedAt)
      : session.messages;
    return { data: contextMessages };
  },

  "GET /api/session/{id}/message": (body, params) => {
    const session = getSession(params.id);
    return { data: session.messages, cursor: {} };
  },

  // V2 Models & Providers
  "GET /api/model": () => ({
    data: [
      { id: "llama3.2", name: "Llama 3.2", provider: "ollama", capabilities: ["chat"] },
      { id: "llama3.1", name: "Llama 3.1", provider: "ollama", capabilities: ["chat"] },
      { id: "mistral", name: "Mistral", provider: "ollama", capabilities: ["chat"] },
      { id: "codellama", name: "CodeLlama", provider: "ollama", capabilities: ["chat"] },
    ],
  }),

  "GET /api/provider": () => ({
    data: [
      {
        id: "ollama",
        name: "Ollama",
        url: AI_URL,
        type: "openai",
        models: ["llama3.2", "llama3.1", "mistral", "codellama"],
      },
    ],
  }),

  "POST /api/provider": () => ({ status: "ok" }),
  "GET /api/provider/{id}": (body, params) => ({
    data: {
      id: params.id,
      name: params.id.charAt(0).toUpperCase() + params.id.slice(1),
      url: AI_URL,
      type: "openai",
    },
  }),

  // V1 Session extra routes
  "POST /session/{id}/init": () => ({ status: "ok" }),
  "POST /session/{id}/command": async (body, params) => {
    const session = getSession(params.id);
    const userMsg = makeMessage(body.text || "", "user");
    session.messages.push(userMsg);
    return { id: userMsg.id, status: "queued" };
  },
  "POST /session/{id}/shell": () => ({ status: "ok", ptyID: "stub" }),
  "POST /session/{id}/todo": () => ({ status: "ok" }),
  "POST /session/{id}/fork": () => ({ data: null }),
  "POST /session/{id}/revert": () => ({ status: "ok" }),
  "POST /session/{id}/unrevert": () => ({ status: "ok" }),
  "POST /session/{id}/summarize": () => ({ summary: "Summarized." }),
  "POST /session/{id}/share": () => ({ url: null }),
  "POST /session/{id}/children": () => ({ data: [] }),
  "POST /session/{id}/diff": () => ({ data: null }),
  "POST /session/{id}/prompt_async": async (body, params) => {
    const session = getSession(params.id);
    const userMsg = makeMessage(body.prompt || "", "user");
    session.messages.push(userMsg);
    return { id: userMsg.id, status: "queued" };
  },
  "GET /session/{id}/message/{messageID}": () => ({ data: null }),
  "GET /session/{id}/message/{messageID}/part/{partID}": () => ({ data: null }),
  "GET /session/{id}/permissions/{permissionID}": () => ({ data: null }),

  // V1 Sessions (legacy stubs)
  "GET /session": () => ({ data: [], cursor: null }),
  "POST /session": async (body) => {
    const id = "v1-" + Date.now().toString(36);
    sessions.set(id, { id, messages: [], status: "idle", title: body.title || "", createdAt: new Date().toISOString() });
    return { id, status: "created" };
  },
  "GET /session/status": () => ({ status: "active" }),
  "GET /session/{id}": (body, params) => {
    const session = getSession(params.id);
    return { id: session.id, status: session.status, messages: session.messages };
  },
  "PATCH /session/{id}": async (body, params) => ({ status: "ok" }),
  "DELETE /session/{id}": (body, params) => { sessions.delete(params.id); return { status: "ok" }; },
  "POST /session/{id}/abort": () => ({ status: "ok" }),

  "POST /session/{id}/message": async (body, params) => {
    const session = getSession(params.id);
    const parts = body.parts || [{ type: "text", text: body.message || "" }];
    const text = parts.map((p) => p.text || "").join("\n");
    const userMsg = makeMessage(text, "user", body.messageID);
    session.messages.push(userMsg);
    session.status = "busy";

    try {
      const result = await proxyChat(session.messages, body.model || session.model);
      const reply = result.message?.content || "";
      const asstMsg = makeMessage(reply, "assistant");
      session.messages.push(asstMsg);
      session.status = "idle";
      return { id: asstMsg.id, status: "completed", message: asstMsg };
    } catch (e) {
      session.status = "error";
      return { error: e.message };
    }
  },

  "GET /session/{id}/message": (body, params) => {
    const session = getSession(params.id);
    return { data: session.messages, cursor: null };
  },

  // Config
  "GET /config": () => ({ data: {} }),
  "PATCH /config": async (body) => ({ status: "ok" }),
  "GET /config/providers": () => ({ data: [] }),

  // File & Project stubs
  "GET /project/current": () => null,
  "GET /project": () => ({ data: [] }),
  "GET /project/{id}": () => ({ data: null }),
  "POST /project/git/init": () => ({ status: "ok" }),
  "GET /file": () => ({ data: [] }),
  "GET /file/content": () => ({ data: null }),
  "GET /file/status": () => ({ data: [] }),
  "GET /command": () => ({ data: [] }),
  "GET /vcs": () => ({ data: null }),
  "GET /vcs/status": () => ({ data: null }),
  "GET /vcs/diff": () => ({ data: null }),
  "GET /vcs/diff/raw": () => ({ data: null }),
  "POST /vcs/apply": () => ({ status: "ok" }),
  "GET /lsp": () => ({ data: [] }),
  "GET /formatter": () => ({ data: [] }),
  "GET /mcp": () => ({ data: [] }),
  "POST /mcp/{name}/connect": () => ({ status: "ok" }),
  "POST /mcp/{name}/disconnect": () => ({ status: "ok" }),
  "GET /mcp/{name}/auth": () => ({ data: null }),
  "POST /mcp/{name}/auth/authenticate": () => ({ status: "ok" }),
  "GET /mcp/{name}/auth/callback": () => ({ data: null }),
  "GET /path": () => ({ data: null }),
  "GET /provider": () => ({ data: [] }),
  "GET /provider/auth": () => ({ data: null }),
  "GET /provider/{id}/oauth/authorize": () => ({ data: null }),
  "GET /provider/{id}/oauth/callback": () => ({ data: null }),
  "GET /question": () => ({ data: [] }),
  "POST /question/{id}/reply": () => ({ status: "ok" }),
  "POST /question/{id}/reject": () => ({ status: "ok" }),
  "GET /permission": () => ({ data: [] }),
  "POST /permission/{id}/reply": () => ({ status: "ok" }),
  "GET /agent": () => ({ data: [] }),
  "GET /skill": () => ({ data: [] }),
  "GET /event": () => ({ data: [] }),
  "GET /log": () => ({ data: [] }),

  // Experimental
  "GET /experimental/console": () => ({ data: [] }),
  "GET /experimental/console/orgs": () => ({ data: [] }),
  "POST /experimental/console/switch": () => ({ status: "ok" }),
  "GET /experimental/session": () => ({ data: [] }),
  "GET /experimental/resource": () => ({ data: [] }),
  "GET /experimental/tool": () => ({ data: [] }),
  "GET /experimental/tool/ids": () => ({ data: [] }),
  "GET /experimental/workspace": () => ({ data: null }),
  "GET /experimental/workspace/adapter": () => ({ data: null }),
  "GET /experimental/workspace/status": () => ({ data: null }),
  "POST /experimental/workspace/sync-list": () => ({ data: [] }),
  "POST /experimental/workspace/warp": () => ({ status: "ok" }),
  "GET /experimental/workspace/{id}": () => ({ data: null }),
  "GET /experimental/worktree": () => ({ data: null }),
  "POST /experimental/worktree/reset": () => ({ status: "ok" }),

  // Find
  "GET /find": () => ({ data: [] }),
  "GET /find/file": () => ({ data: [] }),
  "GET /find/symbol": () => ({ data: [] }),

  // Pty
  "GET /pty": () => ({ data: [] }),
  "GET /pty/shells": () => ({ data: [] }),
  "GET /pty/{id}": () => ({ data: null }),
  "POST /pty/{id}/connect": () => ({ status: "ok" }),
  "POST /pty/{id}/connect-token": () => ({ token: "stub" }),

  // Sync
  "POST /sync/start": () => ({ status: "ok" }),
  "POST /sync/steal": () => ({ status: "ok" }),
  "POST /sync/history": () => ({ data: [] }),
  "POST /sync/replay": () => ({ status: "ok" }),

  // TUI
  "GET /tui/append-prompt": () => ({ data: null }),
  "GET /tui/clear-prompt": () => ({ status: "ok" }),
  "GET /tui/control/next": () => ({ status: "ok" }),
  "GET /tui/control/response": () => ({ data: null }),
  "POST /tui/execute-command": () => ({ status: "ok" }),
  "GET /tui/open-help": () => ({ status: "ok" }),
  "GET /tui/open-models": () => ({ status: "ok" }),
  "GET /tui/open-sessions": () => ({ status: "ok" }),
  "GET /tui/open-themes": () => ({ status: "ok" }),
  "GET /tui/publish": () => ({ data: null }),
  "GET /tui/select-session": () => ({ data: null }),
  "GET /tui/show-toast": () => ({ status: "ok" }),
  "POST /tui/submit-prompt": () => ({ status: "ok" }),

  // Instance
  "POST /global/dispose": () => ({ status: "ok" }),
  "POST /global/upgrade": () => ({ status: "ok", message: "Upgrade not available in web mode" }),
  "POST /instance/dispose": () => ({ status: "ok" }),

  // Auth
  "DELETE /auth/{id}": () => ({ status: "ok" }),
  "PUT /auth/{id}": async (body) => ({ status: "ok" }),
  "POST /auth/{id}": async (body) => ({ status: "ok" }),
  "GET /auth/{id}": () => ({ data: null }),
};

// --- Register non-JSON fallback routes ---

function textRoute(res, text) {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Access-Control-Allow-Origin": "*" });
  res.end(text);
}

// --- Request handler ---

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    });
    res.end();
    return;
  }

  const { pathname, parts, query } = parseUrl(req.url, PORT);

  // Static files
  if (pathname === "/" || pathname === "") {
    serveFile(res, path.join(PUBLIC_DIR, "index.html"));
    return;
  }

  // SSE: /global/event
  if (pathname === "/global/event" && req.method === "GET") {
    sseHeaders(res);
    sseSend(res, "connected", { status: "ok" });
    sseClients.push({ id: Date.now(), res });
    const keepAlive = setInterval(() => { try { res.write(":keepalive\n\n"); } catch { clearInterval(keepAlive); } }, 15000);
    req.on("close", () => {
      clearInterval(keepAlive);
      const idx = sseClients.findIndex((c) => c.res === res);
      if (idx >= 0) sseClients.splice(idx, 1);
    });
    return;
  }

  // SSE: /event
  if (pathname === "/event" && req.method === "GET") {
    sseHeaders(res);
    sseSend(res, "connected", { status: "ok" });
    const keepAlive = setInterval(() => { try { res.write(":keepalive\n\n"); } catch { clearInterval(keepAlive); } }, 15000);
    req.on("close", () => clearInterval(keepAlive));
    return;
  }

  // Health (simple)
  if (pathname === "/api/health") {
    textRoute(res, "OK");
    return;
  }

  // Route matching
  const method = req.method;
  const key = `${method} ${pathname}`;

  function respond(handlerResult) {
    if (handlerResult && typeof handlerResult.then === "function") {
      handlerResult.then((result) => {
        json(res, result && result.error ? 502 : 200, result);
      }).catch((e) => json(res, 500, { error: e.message }));
    } else {
      json(res, handlerResult && handlerResult.error ? 502 : 200, handlerResult);
    }
  }

  // Try exact match first
  if (handlers[key]) {
    if (method === "GET" || method === "DELETE") {
      respond(handlers[key]({}, {}));
    } else {
      readBody(req).then((body) => respond(handlers[key](body, {}))).catch((e) => json(res, 400, { error: e.message }));
    }
    return;
  }

  // Try pattern matching
  const handlerKeys = Object.keys(handlers);
  for (const hk of handlerKeys) {
    const [hMethod, hPath] = hk.split(" ");
    if (hMethod !== method) continue;

    const params = matchRoute(parts, hPath);
    if (params) {
      if (method === "GET" || method === "DELETE") {
        respond(handlers[hk]({}, params));
      } else {
        readBody(req).then((body) => respond(handlers[hk](body, params))).catch((e) => json(res, 400, { error: e.message }));
      }
      return;
    }
  }

  // Try prefix match for fallback stubs
  for (const hk of handlerKeys) {
    const [hMethod, hPath] = hk.split(" ");
    if (hMethod !== method) continue;
    const pParams = matchPrefix(parts, hPath);
    if (pParams) {
      respond(handlers[hk]({}, pParams));
      return;
    }
  }

  // Fallback for any unmatched API-like path: return JSON instead of HTML
  const apiPatterns = ["/api/", "/global/", "/session/", "/config", "/provider", "/experimental/", "/find/", "/file", "/command", "/formatter", "/lsp", "/mcp", "/path", "/permission", "/project", "/pty", "/question", "/skill", "/tui/", "/vcs/", "/event", "/agent", "/auth", "/instance/", "/sync/", "/log", "/auth/"];
  const isAPIRoute = apiPatterns.some((p) => pathname === p || pathname.startsWith(p));
  if (isAPIRoute) {
    json(res, 200, { data: null });
    return;
  }

  // Serve static file or SPA fallback
  serveFile(res, path.join(PUBLIC_DIR, pathname));
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    log("ERROR", `Port ${PORT} already in use. Trying port ${PORT + 1}...`);
    server.listen(PORT + 1, "0.0.0.0");
  } else {
    console.error(err);
    process.exit(1);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  const addr = server.address();
  const port = addr.port;
  console.log(`
  \u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557
  \u2551        OpenCode AI Web v1.15.6              \u2551
  \u2551                                              \u2551
  \u2551  Local:   http://localhost:${port}               \u2551
  \u2551  Network: http://0.0.0.0:${port}              \u2551
  \u2551  Sessions: ${sessions.size} active                \u2551
  \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255d
  `);
  log("INFO", `Serving ${PUBLIC_DIR}`);
  log("INFO", `AI proxy: ${AI_URL} (set AI_URL env var to change)`);
});

process.on("SIGINT", () => { log("INFO", "Shutting down..."); server.close(() => process.exit(0)); });
process.on("SIGTERM", () => { log("INFO", "Shutting down..."); server.close(() => process.exit(0)); });
