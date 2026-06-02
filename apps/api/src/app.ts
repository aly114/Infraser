import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth";
import { resourcesRouter } from "./routes/resources";
import { subscriptionRouter } from "./routes/subscription";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.use("/api/auth", authRouter);
  app.use("/api/resources", resourcesRouter);
  app.use("/api/subscription", subscriptionRouter);

  // Fallback error handler so unexpected throws return JSON, not HTML.
  app.use(
    (err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
      console.error(err);
      res.status(500).json({ error: "Internal server error." });
    },
  );

  return app;
}
