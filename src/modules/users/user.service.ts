import { db } from "../../db/index.js";
import { users } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export const createUser = async (data: any) => {
  const id = randomUUID();

  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, data.email));

  if (existing.length > 0) {
    throw new Error("Email already exists");
  }

  await db.insert(users).values({
    id,
    ...data,
  });

  return { id, ...data };
};

export const getUsers = async () => {
  return db.select().from(users);
};

export const getUserByEmail = async (email: string) => {
  const result = await db.select().from(users).where(eq(users.email, email));
  return result[0];
};
