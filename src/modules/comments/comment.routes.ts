import { Hono } from "hono";
import * as commentService from "./comment.service.js";

const commentRouter = new Hono();


commentRouter.post("/", async (c) => {
  const body = await c.req.json();
  const comment = await commentService.createComment(body);
  return c.json(comment);
});


commentRouter.get("/post/:id", async (c) => {
  const id = c.req.param("id");
  const comments = await commentService.getCommentsByPost(id);
  return c.json(comments);
});

export default commentRouter;
