import { sqliteTable, text } from "drizzle-orm/sqlite-core";
export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email").unique(),
  password: text("password"),
});


export const posts = sqliteTable("posts", {
  id: text("id").primaryKey(),
  title: text("title"),
  content: text("content"),
  userId: text("user_id").references(() => users.id),
});


export const comments = sqliteTable("comments", {
  id: text("id").primaryKey(),
  content: text("content"),
  postId: text("post_id").references(() => posts.id),
});
