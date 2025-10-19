import { Request, Response } from "express";
import { getAllChirps } from "../db/queries/chirp.js";

export async function fetchAllChirps(_: Request, res: Response) {
  const chirps = await getAllChirps();
  console.log(chirps)

  res.status(200).send(JSON.stringify(chirps));
}
