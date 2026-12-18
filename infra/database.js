import { Pool } from "pg";

function getSslConfig() {
  const sslSetting = process.env.POSTGRES_SSL;

  if (sslSetting === "false") {
    return false;
  }

  const runningOnVercel = ["preview", "production"].includes(
    process.env.VERCEL_ENV,
  );

  if (sslSetting === "true" || runningOnVercel) {
    return { rejectUnauthorized: true };
  }

  return false;
}

function getConnectionConfig() {
  const ssl = getSslConfig();

  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT) || 5432,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl,
  };
}

const pool = new Pool(getConnectionConfig());

export default pool;
