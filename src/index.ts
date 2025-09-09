import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});
app.get("/user", (c) => {
  return c.json({
    message: "User is ved",
  });
});

app.post("/signup", async (c) => {
  const body = await c.req.json();
  console.log("Hello body is", body);
  const userId = c.req.query("userId");
  console.log("userid query is ", userId);
  return c.json({
    message: "User is ved , Post endpint for signup is hitetd",
  });
});

export default app;
