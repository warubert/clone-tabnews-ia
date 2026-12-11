import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections,
        (SELECT count(*)::int FROM pg_stat_activity) AS opened_connections
    `);
    const [database] = rows;

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          ...database,
          version: "18.0",
        },
      },
    });
  } catch (error) {
    console.error("Falha ao consultar o status do banco de dados.", error);

    return Response.json(
      { error: "Não foi possível consultar o status do banco de dados." },
      { status: 503 },
    );
  }
}
