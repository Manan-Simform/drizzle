import "dotenv/config";
import { db } from "../src/db/client";
import { users, products } from "../src/db/schema";

async function main() {
  // Clear tables
  await db.delete(products);
  await db.delete(users);

  const insertedUsers = await db.insert(users).values([
    { email: "alice@example.com", name: "Alice" },
    { email: "bob@example.com", name: "Bob" },
  ]).returning();

  const alice = insertedUsers.find((u: { email: string; id?: number }) => u.email === "alice@example.com")!;
  const bob = insertedUsers.find((u: { email: string; id?: number }) => u.email === "bob@example.com")!;

  await db.insert(products).values([
    { name: "Laptop", description: "14-inch ultrabook", price: 1299.99, ownerId: alice.id! },
    { name: "Phone", description: "Flagship", price: 999.5, ownerId: bob.id! },
  ]);

  console.log("Seeded users and products");
}

main();
