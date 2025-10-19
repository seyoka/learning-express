
import { Request, Response } from "express";
import { BadRequest } from "../models/badRequest.js";

type Chirp = {
  body: string
}

export async function validateChirp(req: Request, res: Response): Promise<void> {
  const body: Chirp = req.body;

  if (body.body.length > 140) {
    throw new BadRequest("Chirp is too long. Max length is 140")
  }
  const cleanedBody = body.body.replaceAll("kerfuffle", "****").replaceAll("sharbert", "****").replaceAll("Fornax", "****")

  res.status(200).send(JSON.stringify({ cleanedBody: cleanedBody }))
}

