import { Hono } from "hono";
import * as userService from "./user.service.js";

const userRouter = new Hono();
userRouter.get("/", async (c) => {
  return c.json({ message: "Users route works" });
});

userRouter.post("/signup", async (c) => {
  try {
    const body = await c.req.json();
    const user = await userService.createUser(body);
    return c.json(user);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
});

userRouter.post("/signin", async (c) => {
  const { email, password } = await c.req.json();

  const user = await userService.getUserByEmail(email);

  if (!user || user.password !== password) {
    return c.json({ error: "Invalid credentials" }, 401);
  }

  return c.json({ message: "Login successful", user });
});

export default userRouter;
