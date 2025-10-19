process.loadEnvFile();
function envOrThrow(key) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
}
const migrationConfig = {
    migrationsFolder: "./src/db/migrations",
};
let config = {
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
