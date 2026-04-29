import { Hono } from "hono";
import userRouter from "./modules/users/user.routes.js";
import postRouter from "./modules/posts/post.routes.js";
import commentRouter from "./modules/comments/comment.routes.js";

const app = new Hono();
app.get("/", (c) => {
  return c.text("Hello Hono ");
});
app.route("/users", userRouter);
app.route("/posts", postRouter);
app.route("/comments", commentRouter);

export default app;
