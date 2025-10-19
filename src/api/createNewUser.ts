
import { Request, Response } from "express";
import { NewUser } from "../db/schema";
import { createUser } from "../db/queries/user.js";
import { BadRequest } from "../models/badRequest.js";

type Email = {
  email: string
}

export default async function createNewUser(req: Request, res: Response) {

  const body: Email = req.body

  const email = body.email

  if (!email) {
    throw new BadRequest("Missing required fields")
  }

  const params = {
    email: email
  }

  const user: NewUser = await createUser({ email: params.email })

  if (!user) {
    throw new Error("Failed to create New User")
  }

  res.status(201).send({
    id: user.id,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    email: user.email
  }
  )
}
