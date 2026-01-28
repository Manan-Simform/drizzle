import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";

dotenv.config();

const url = process.env.DATABASE_URL;
export let dbPath = process.env.DATABASE_FILE ?? "./data/dev.sqlite3";
if (url && url.startsWith("file:")) {
	dbPath = url.replace(/^file:/, "");
}
const dir = path.dirname(dbPath);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
export const sqlite = new Database(dbPath);

export const db = drizzle(sqlite);
