import { createChirp } from "../db/queries/chirp.js";
import { BadRequest } from "../models/badRequest.js";
export async function createNewChirp(req, res) {
    const body = req.body;
    if (body.body.length > 140) {
        throw new BadRequest("Chirp is too long. Max length is 140");
    }
    const cleanedBody = body.body.replaceAll("kerfuffle", "****").replaceAll("sharbert", "****").replaceAll("Fornax", "****");
    const chirp = await createChirp({ body: cleanedBody, userId: body.userId });
    res.status(201).send(JSON.stringify(chirp));
}
