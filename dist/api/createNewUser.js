import { createUser } from "../db/queries/user.js";
import { BadRequest } from "../models/badRequest.js";
export default async function createNewUser(req, res) {
    const body = req.body;
    const email = body.email;
    if (!email) {
        throw new BadRequest("Missing required fields");
    }
    const params = {
        email: email
    };
    const user = await createUser({ email: params.email });
    if (!user) {
        throw new Error("Failed to create New User");
    }
    res.status(201).send({
        id: user.id,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
        email: user.email
    });
}
