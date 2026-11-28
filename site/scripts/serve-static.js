#!/usr/bin/env node
// 本機靜態伺服器：HTTP/1.1、keep-alive、較大的連線佇列與 no-store。
// 取代 Python 3.9 `http.server` 的 HTTP/1.0＋backlog 5，避免 Chrome 平行載入時 ERR_CONNECTION_RESET。
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const siteDir = path.resolve(__dirname, "..");

function argValue(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index === -1 || !process.argv[index + 1]) {
    return fallback;
  }
  return process.argv[index + 1];
}

const host = argValue("--host", "127.0.0.1");
const port = Number(argValue("--port", process.env.PORT || "8765"));
const root = path.resolve(argValue("--directory", siteDir));

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

function requestPath(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl, "http://localhost");
    const pathname = decodeURIComponent(parsed.pathname);
    const filePath = path.resolve(root, "." + pathname);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      return null;
    }
    return {
      filePath: filePath,
      pathname: pathname,
      rawPathname: parsed.pathname,
      search: parsed.search
    };
  } catch (error) {
    return null;
  }
}

function sendText(response, status, message) {
  response.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(message);
}

const server = http.createServer(function (request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    sendText(response, 405, "Method not allowed");
    return;
  }

  const resolved = requestPath(request.url);
  if (!resolved) {
    sendText(response, 403, "Forbidden");
    return;
  }

  let target = resolved.filePath;
  try {
    if (fs.statSync(target).isDirectory()) {
      if (!resolved.pathname.endsWith("/")) {
        response.writeHead(301, {
          Location: resolved.rawPathname + "/" + resolved.search,
          "Cache-Control": "no-store"
        });
        response.end();
        return;
      }
      target = path.join(target, "index.html");
    }
  } catch (error) {
    sendText(response, 404, "Not found");
    return;
  }

  let stat;
  try {
    stat = fs.statSync(target);
  } catch (error) {
    sendText(response, 404, "Not found");
    return;
  }
  if (!stat.isFile()) {
    sendText(response, 404, "Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": MIME[path.extname(target).toLowerCase()] || "application/octet-stream",
    "Content-Length": stat.size,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }

  const stream = fs.createReadStream(target);
  stream.on("error", function () {
    response.destroy();
  });
  stream.pipe(response);
});

server.on("error", function (error) {
  if (error && error.code === "EADDRINUSE") {
    console.error("Port " + port + " is already in use. Stop the other server or pass --port <port>.");
  } else {
    console.error(error);
  }
  process.exitCode = 1;
});

server.listen(port, host, function () {
  console.log("Local server: http://" + host + ":" + port + "/");
  console.log("Serving: " + root);
});
