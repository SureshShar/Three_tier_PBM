import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import messagesRoutes from "./routes/notes.js";

const app = new Hono();

app.use("/*", cors());
app.get("/health", (c) => c.json({ status: "ok" }));
app.route("/api/messages", messagesRoutes);

const port = Number(process.env.PORT) || 3001;
console.log(`Backend running on port ${port}`);
serve({ fetch: app.fetch, port });
