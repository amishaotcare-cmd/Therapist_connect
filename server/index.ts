import express, { type ErrorRequestHandler } from "express";
import { existsSync } from "node:fs";
import path from "node:path";
import { registerRoutes } from "./routes";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const server = await registerRoutes(app);

if (process.env.NODE_ENV === "development") {
  const { setupVite } = await import("./vite");
  await setupVite(app, server);
} else {
  const publicDir = path.resolve(import.meta.dirname, "public");
  const index = path.join(publicDir, "index.html");
  if (!existsSync(index)) {
    throw new Error(
      "Missing client build. Run npm run build before npm start.",
    );
  }
  app.use(express.static(publicDir));
  app.get("*", (_req, res) => res.sendFile(index));
}

const handleError: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status ?? err.statusCode;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    res.status(status).json({ message: "Invalid request" });
    return;
  }
  console.error("Request failed:", err.name);
  res.status(500).json({ message: "Internal server error" });
};
app.use(handleError);

const port = Number(process.env.PORT || 5000);
server.listen(port, "0.0.0.0", () => {
  console.log(`Serving on port ${port}`);
});
