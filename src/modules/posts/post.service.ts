import { db } from "../../db/index.js";
import { posts } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export const createPost = async (data: any) => {
  const id = randomUUID();

  await db.insert(posts).values({
    id,
    ...data,
  });

  return { id, ...data };
};

export const getPostsByUser = async (userId: string) => {
  return db.select().from(posts).where(eq(posts.userId, userId));
};
