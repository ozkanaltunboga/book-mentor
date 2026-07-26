import "server-only";
import type Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import * as schema from "./schema";

type BookMentorDb = ReturnType<typeof drizzle<typeof schema>>;
const globalDatabase = globalThis as unknown as {
  bookmentorSqlite?: Database.Database;
  bookmentorDb?: BookMentorDb;
};

function getDb(): BookMentorDb {
  if (globalDatabase.bookmentorDb) return globalDatabase.bookmentorDb;
  const databasePath = path.resolve(process.cwd(), process.env.DATABASE_URL ?? "./data/bookmentor.db");
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  const require = createRequire(import.meta.url);
  const DatabaseConstructor = require("better-sqlite3") as typeof Database;
  const nativeBinding = process.env.BOOKMENTOR_SQLITE_NATIVE_BINDING;
  const sqlite = globalDatabase.bookmentorSqlite ?? new DatabaseConstructor(
    databasePath,
    nativeBinding ? { nativeBinding } : undefined,
  );
  sqlite.pragma("foreign_keys = ON");
  sqlite.pragma("journal_mode = WAL");
  const instance = drizzle(sqlite, { schema });
  const migrationsFolder = path.resolve(
    process.env.BOOKMENTOR_MIGRATIONS_DIR ?? path.join(process.cwd(), "drizzle"),
  );
  if (fs.existsSync(migrationsFolder)) migrate(instance, { migrationsFolder });
  globalDatabase.bookmentorSqlite = sqlite;
  globalDatabase.bookmentorDb = instance;
  return instance;
}

export const db = new Proxy({} as BookMentorDb, {
  get(_target, property) {
    const instance = getDb();
    const value = Reflect.get(instance, property);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
