import { db } from "../index.js";
import { chirps, Chirp } from "../schema.js";
import { eq } from "drizzle-orm";

export async function createChirp(chirp: Chirp) {
  const [result] = await db
    .insert(chirps)
    .values(chirp)
    .onConflictDoNothing()
    .returning();
  return result;
}

export async function getAllChirps() {
  const result = await db
    .select()
    .from(chirps)
  return result;
}

export async function getChirpByID(id: string) {
  const [result] = await db
    .select().from(chirps).where(eq(chirps.id, id))
  return result
}
