import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Client } from "pg";

const port = 3100 + Math.floor(Math.random() * 1000);
const baseUrl = `http://localhost:${port}`;
const nextBin = path.resolve("node_modules/next/dist/bin/next");
const developmentEnvironment = existsSync(".env.development")
  ? Object.fromEntries(
      readFileSync(".env.development", "utf8")
        .split("\n")
        .filter((line) => line && !line.startsWith("#"))
        .map((line) => {
          const [key, ...values] = line.split("=");

          return [key, values.join("=")];
        }),
    )
  : {};
const testEnvironment = {
  ...process.env,
  ...developmentEnvironment,
};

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
      env: testEnvironment,
    });

    server = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
      stdio: "inherit",
      env: testEnvironment,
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

  it("retorna o status do servidor e do banco de dados", async () => {
    const database = new Client({
      connectionString: testEnvironment.DATABASE_URL,
    });
    await database.connect();

    const databaseResult = await database.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections
    `);
    await database.end();

    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.updated_at).toEqual(expect.any(String));
    expect(Number.isNaN(Date.parse(body.updated_at))).toBe(false);
    expect(body.dependencies.database).toMatchObject({
      version: databaseResult.rows[0].version,
      max_connections: databaseResult.rows[0].max_connections,
    });
    expect(body.dependencies.database.opened_connections).toEqual(
      expect.any(Number),
    );
    expect(body.dependencies.database.opened_connections).toBeGreaterThan(0);
  });

  it("registra o cenário de verificação do pipeline", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
