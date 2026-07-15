import vike from "@vikejs/hono";
import { Hono } from "hono";
import { waitlistHandler } from "./waitlist";

function getApp() {
  const app = new Hono();

  app.post("/api/waitlist", waitlistHandler);

  vike(app);
  return app;
}

export const app = getApp();
