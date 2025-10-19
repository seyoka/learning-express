import { Request, Response } from "express";
import { getChirpByID } from "../db/queries/chirp.js";

export async function fetchChirpByID(req: Request, res: Response) {
  const id = req.params.chirpID;

  const chirp = await getChirpByID(id);

  res.status(200).send(JSON.stringify(chirp));
}
