import { Hono } from "hono";
import * as postService from "./post.service.js";

const postRouter = new Hono();

postRouter.post("/", async (c) => {
  const body = await c.req.json();
  const post = await postService.createPost(body);
  return c.json(post);
});

postRouter.get("/user/:id", async (c) => {
  const id = c.req.param("id");
  const posts = await postService.getPostsByUser(id);
  return c.json(posts);
});

export default postRouter;
