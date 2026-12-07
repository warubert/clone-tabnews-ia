import { execFileSync } from "node:child_process";
import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const port = 3100 + Math.floor(Math.random() * 1000);
const baseUrl = `http://localhost:${port}`;
const nextBin = path.resolve("node_modules/next/dist/bin/next");

let server;

async function waitForServer() {
  const deadline = Date.now() + 120000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }

    try {
      await fetch(baseUrl);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error("O servidor não respondeu dentro do tempo esperado.");
}

describe("servidor de produção", () => {
  beforeAll(async () => {
    execFileSync("npm", ["run", "build"], {
      stdio: "inherit",
    });

    server = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
      stdio: "inherit",
    });

    await waitForServer();
  });

  afterAll(async () => {
    if (!server || server.exitCode !== null) {
      return;
    }

    server.kill("SIGTERM");
    await once(server, "close");
  });

  it("retorna a home com status 200 e o título de construção", async () => {
    const response = await fetch(baseUrl);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("Em Construção");
  });

  it("retorna 404 para uma rota inexistente", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
