// express stuff 
import express from "express";
// api stuff 
import { handlerReadiness } from "./api/readiness.js";
import middleWareLogging from "./middleware/logging.js";
import middlewareMetrics from "./middleware/metrics.js";
import { handlerMetrics } from "./api/metrics.js";
import { handlerReset } from "./api/reset.js";
import { validateChirp } from "./api/validator.js";
import { errorHandler } from "./middleware/errorHandler.js";
import createNewUser from "./api/createNewUser.js";
import { createNewChirp } from "./api/createNewChirp.js";
import { fetchAllChirps } from "./api/fetchAllChirps.js";
import { fetchChirpByID } from "./api/fetchChirpByID.js";
// db stuff 
import postgres from "postgres";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import config from "./config.js";
const migrationClient = postgres(config.db.dbURL, { max: 1 });
await migrate(drizzle(migrationClient), config.db.migrationConfig);
const app = express();
const PORT = 8080;
app.use(express.json());
app.use("/app", middlewareMetrics, express.static("./src/app"));
app.use(middleWareLogging);
app.get("/admin/healthz", async (req, res, next) => {
    try {
        await handlerReadiness(req, res);
    }
    catch (err) {
        next(err);
    }
});
app.get("/admin/metrics", async (req, res, next) => {
    try {
        await handlerMetrics(req, res);
    }
    catch (err) {
        next(err); // Pass the error to Express
    }
});
app.post("/admin/reset", async (req, res, next) => {
    try {
        await handlerReset(req, res);
    }
    catch (err) {
        next(err); // Pass the error to Express
    }
});
app.post("/api/validate_chirp", async (req, res, next) => {
    try {
        await validateChirp(req, res);
    }
    catch (err) {
        next(err); // Pass the error to Express
    }
});
app.post("/api/users", async (req, res, next) => {
    try {
        await createNewUser(req, res);
    }
    catch (err) {
        next(err); // Pass the error to Express
    }
});
app.post("/api/chirps", async (req, res, next) => {
    try {
        await createNewChirp(req, res);
    }
    catch (err) {
        next(err);
    }
});
app.get("/api/chirps", async (req, res, next) => {
    try {
        await fetchAllChirps(req, res);
    }
    catch (err) {
        next(err);
    }
});
app.get("/api/chirps/:chirpID", async (req, res, next) => {
    try {
        await fetchChirpByID(req, res);
    }
    catch (err) {
        next(err);
    }
});
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
