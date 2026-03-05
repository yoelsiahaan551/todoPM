import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("todobuy.db", {
  useNewConnection: true,
});


export async function initDB() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS todobuy (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      note TEXT,
      bought INTEGER
    );
  `);
}

export async function getItems() {
  return await db.getAllAsync("SELECT * FROM todobuy ORDER BY id DESC");
}

export async function addItem(name: string, note: string) {
  return await db.runAsync(
    "INSERT INTO todobuy (name, note, bought) VALUES (?, ?, 0)",
    [name, note]
  );
}

export async function updateItem(id: number, name: string, note: string) {
  return await db.runAsync(
    "UPDATE todobuy SET name = ?, note = ? WHERE id = ?",
    [name, note, id]
  );
}

export async function deleteItem(id: number) {
  return await db.runAsync(
    "DELETE FROM todobuy WHERE id = ?",
    [id]
  );
}

export async function toggleItem(id: number, bought: number) {
  return await db.runAsync(
    "UPDATE todobuy SET bought = ? WHERE id = ?",
    [bought ? 0 : 1, id]
  );
}