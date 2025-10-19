
import { Request, Response } from "express";
import config from "../config.js";

export async function handlerMetrics(_: Request, res: Response): Promise<void> {
  res.set("Content-Type", "text/html; charset=utf-8");
  const num: number = config.api.fileserverHits;
  res.send(`<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${num} times!</p>
  </body>
</html>`)
}
