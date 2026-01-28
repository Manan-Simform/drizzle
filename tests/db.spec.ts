import { describe, it, expect, beforeAll } from "vitest";
import { db } from "../src/db/client";
import { users, products } from "../src/db/schema";

describe("Drizzle basic ops", () => {
  beforeAll(async () => {
    await db.delete(products);
    await db.delete(users);
  });

  it("inserts a user and product", async () => {
    const [u] = await db.insert(users).values({ email: "test@example.com", name: "Test" }).returning();
    expect(u.email).toBe("test@example.com");

    const [p] = await db.insert(products).values({ name: "Item", price: 10, ownerId: u.id! }).returning();
    expect(p.name).toBe("Item");
  });
});
