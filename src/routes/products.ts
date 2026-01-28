import { Router, Request, Response } from "express";
import { z } from "zod";
import { db } from "../db/client";
import { products, users } from "../db/schema";
import { eq } from "drizzle-orm";

const router = Router();

const createProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  ownerId: z.number().int(),
});

router.get("/", async (_req: Request, res: Response) => {
  const rows = await db.select().from(products);
  res.json(rows);
});

// Join example: list products with their owner basic fields
router.get("/with-owner", async (_req: Request, res: Response) => {
  const rows = await db
    .select({
      id: products.id,
      name: products.name,
      price: products.price,
      ownerId: products.ownerId,
      ownerEmail: users.email,
      ownerName: users.name,
    })
    .from(products)
    .innerJoin(users, eq(products.ownerId, users.id));
  res.json(rows);
});

router.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const [row] = await db.select().from(products).where(eq(products.id, id));
  if (!row) return res.status(404).json({ error: "not_found" });
  res.json(row);
});

router.post("/", async (req: Request, res: Response) => {
  const parsed = createProductSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  const ownerExists = await db.select().from(users).where(eq(users.id, parsed.data.ownerId));
  if (ownerExists.length === 0) return res.status(400).json({ error: "invalid_owner" });
  const [row] = await db.insert(products).values(parsed.data).returning();
  res.status(201).json(row);
});

router.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = createProductSchema.partial().parse(req.body);
  const rows = await db.update(products).set(data).where(eq(products.id, id)).returning();
  if (rows.length === 0) return res.status(404).json({ error: "not_found" });
  res.json(rows[0]);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const rows = await db.delete(products).where(eq(products.id, id)).returning();
  if (rows.length === 0) return res.status(404).json({ error: "not_found" });
  res.json({ deleted: rows[0] });
});

export default router;
