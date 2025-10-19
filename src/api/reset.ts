
import { Request, Response } from "express";
import config from "../config.js";
import { dropUsers } from "../db/queries/user.js";
import { Forbidden } from "../models/forbidden.js";

export async function handlerReset(_: Request, res: Response): Promise<void> {
  res.set("Content-Type", "text/plain; charset=utf-8");
  config.api.fileserverHits = 0;

  if (config.api.platform !== "dev") {
    throw new Forbidden("This action is forbidden")
  }


  dropUsers();

  res.send("OK")
}
