import { Hono } from "hono";
import { db } from "../db/index.js";
import { messages } from "../db/schema.js";

const app = new Hono();

app.get("/", async (c) => {
  const all = await db.select().from(messages).orderBy(messages.createdAt);
  return c.json(all);
});

app.post("/", async (c) => {
  const { text } = await c.req.json<{ text: string }>();
  const [created] = await db.insert(messages).values({ text }).returning();
  return c.json(created, 201);
});

export default app;
