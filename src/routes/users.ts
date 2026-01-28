import { Router, Request, Response } from "express";
import { z } from "zod";
import { db } from "../db/client";
import { users, products } from "../db/schema";
import { eq } from "drizzle-orm";

const router = Router();

const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
});

router.get("/", async (_req: Request, res: Response) => {
  const rows = await db.select().from(users);
  res.json(rows);
});

router.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const [row] = await db.select().from(users).where(eq(users.id, id));
  if (!row) return res.status(404).json({ error: "not_found" });
  res.json(row);
});

router.post("/", async (req: Request, res: Response) => {
  const parsed = createUserSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  try {
    const [row] = await db.insert(users).values(parsed.data).returning();
    res.status(201).json(row);
  } catch (err) {
    res.status(400).json({ error: "duplicate_or_invalid", details: String(err) });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = createUserSchema.partial().parse(req.body);
  const rows = await db.update(users).set(data).where(eq(users.id, id)).returning();
  if (rows.length === 0) return res.status(404).json({ error: "not_found" });
  res.json(rows[0]);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const rows = await db.delete(users).where(eq(users.id, id)).returning();
  if (rows.length === 0) return res.status(404).json({ error: "not_found" });
  res.json({ deleted: rows[0] });
});

// Nested: fetch products for a user
router.get("/:id/products", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const rows = await db.select().from(products).where(eq(products.ownerId, id));
  res.json(rows);
});

export default router;
