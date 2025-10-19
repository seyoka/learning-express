import { getAllChirps } from "../db/queries/chirp.js";
export async function fetchAllChirps(_, res) {
    const chirps = await getAllChirps();
    console.log(chirps);
    res.status(200).send(JSON.stringify(chirps));
}
