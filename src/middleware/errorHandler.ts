
import { Request, Response, NextFunction } from "express";
import { BadRequest } from "../models/badRequest.js";
import { Forbidden } from "../models/forbidden.js";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.error(err);
  if (err instanceof BadRequest) {
    res.status(400).send({ error: "Chirp is too long. Max length is 140" });
  } else if (err instanceof Forbidden) {
    res.status(403).send()
  }
  else {
    res.status(500).send("Internal Server Error");
  }
}

