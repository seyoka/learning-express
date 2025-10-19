import { getChirpByID } from "../db/queries/chirp.js";
export async function fetchChirpByID(req, res) {
    const id = req.params.chirpID;
    const chirp = await getChirpByID(id);
    res.status(200).send(JSON.stringify(chirp));
}
