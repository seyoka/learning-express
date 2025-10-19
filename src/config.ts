import type { MigrationConfig } from "drizzle-orm/migrator";

type DBConfig = {
  migrationConfig: MigrationConfig,
  dbURL: string
}


type APIConfig = {
  api: {
    platform: string;
    fileserverHits: number;
  }
  db: DBConfig
};

process.loadEnvFile();

function envOrThrow(key: string) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable ${key} is not set`);
  }
  return value;
}

const migrationConfig: MigrationConfig = {
  migrationsFolder: "./src/db/migrations",
};

let config: APIConfig = {
  api: {
    platform: envOrThrow("PLATFORM"),
    fileserverHits: 0
  },

  db: {
    migrationConfig,
    dbURL: envOrThrow("DB_URL")
  }
};

export default config; 
