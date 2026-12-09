import cors from "cors";
import express from "express";
import helmet from "helmet";
import { isAllowedFrontendOrigin } from "./config/env.js";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

app.set("trust proxy", process.env.NODE_ENV === "production" ? 1 : false);
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      callback(null, !origin || isAllowedFrontendOrigin(origin));
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  }),
);
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/chat", chatRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint not found." });
});

app.use((error, _req, res, _next) => {
  console.error("Unhandled API error:", error.message);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body must be valid JSON." });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: "Request body is too large." });
  }
  res.status(500).json({ error: "An unexpected server error occurred." });
});

export default app;

