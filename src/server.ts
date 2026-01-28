import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { json } from "express";
import usersRouter from "./routes/users";
import productsRouter from "./routes/products";

dotenv.config();

const app = express();
app.use(json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ ok: true, message: "Drizzle ORM POC API" });
});

app.use("/users", usersRouter);
app.use("/products", productsRouter);

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const server = app.listen(port, () => {
  const addr = server.address();
  const actualPort = typeof addr === 'object' && addr ? addr.port : port;
  console.log(`API server listening on http://localhost:${actualPort}`);
});
