import { db } from "../../db/index.js";
import { comments } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export const createComment = async (data: any) => {
  const id = randomUUID();

  await db.insert(comments).values({
    id,
    ...data,
  });

  return { id, ...data };
};

export const getCommentsByPost = async (postId: string) => {
  return db.select().from(comments).where(eq(comments.postId, postId));
};
