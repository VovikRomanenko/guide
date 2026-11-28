import "fake-indexeddb/auto";
import { IDBFactory } from "fake-indexeddb";
import { deleteDB, openDB } from "idb";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Article } from "@/lib/schemas";

// Fresh modules per test: db.ts caches its connection at module level.
let guides: typeof import("./guides");
let dbModule: typeof import("./db");

beforeEach(async () => {
  globalThis.indexedDB = new IDBFactory(); // an empty database for every test
  vi.resetModules();
  guides = await import("./guides");
  dbModule = await import("./db");
  // Only the clock is faked: fake-indexeddb itself runs on real timers.
  vi.useFakeTimers({ toFake: ["Date"] });
});

afterEach(() => {
  vi.useRealTimers();
});

const NEW = { request: "change a tire", locale: "en" as const, answers: [], blocks: [] };
const article = (title: string) => ({ title }) as Article;

/** Creates guides one "second" apart, oldest first. */
async function createMany(n: number) {
  const ids: string[] = [];
  for (let i = 0; i < n; i++) {
    vi.setSystemTime(1_000 * (i + 1));
    ids.push(await guides.createGuide({ ...NEW, request: `guide ${i}` }));
  }
  return ids;
}

describe("createGuide / getGuide", () => {
  it("saves a new, unwritten guide", async () => {
    vi.setSystemTime(5_000);
    const id = await guides.createGuide(NEW);
    expect(await guides.getGuide(id)).toMatchObject({ ...NEW, id, articles: {}, images: {}, createdAt: 5_000 });
  });
});

describe("history limit", () => {
  it(`keeps only the newest ${5} guides`, async () => {
    expect(guides.HISTORY_LIMIT).toBe(5);
    const ids = await createMany(7);

    expect(await guides.getGuide(ids[0])).toBeUndefined();
    expect(await guides.getGuide(ids[1])).toBeUndefined();
    expect(await guides.getGuide(ids[2])).toBeDefined();
    expect((await guides.listRecent()).length).toBe(5);
  });

  it("lists newest first", async () => {
    const ids = await createMany(3);
    expect((await guides.listRecent()).map((g) => g.id)).toEqual([ids[2], ids[1], ids[0]]);
  });
});

describe("updates", () => {
  it("saveArticle stores the language and makes it the one the guide opens in", async () => {
    const id = await guides.createGuide(NEW);
    await guides.saveArticle(id, "en", article("Tire"));
    await guides.saveArticle(id, "uk", article("Колесо"));

    const g = await guides.getGuide(id);
    expect(g!.locale).toBe("uk");
    expect(Object.keys(g!.articles).sort()).toEqual(["en", "uk"]);
  });

  it("parallel picture saves don't overwrite each other", async () => {
    const id = await guides.createGuide(NEW);
    await Promise.all([
      guides.saveImage(id, "b1", "data:1"),
      guides.saveImage(id, "b4", "data:4"),
      guides.saveImage(id, "b7", "data:7"),
    ]);
    expect((await guides.getGuide(id))!.images).toEqual({ b1: "data:1", b4: "data:4", b7: "data:7" });
  });

  it("clearImages removes all pictures", async () => {
    const id = await guides.createGuide(NEW);
    await guides.saveImage(id, "b1", "data:1");
    await guides.clearImages(id);
    expect((await guides.getGuide(id))!.images).toEqual({});
  });

  it("updating a deleted guide does nothing (and doesn't throw)", async () => {
    await expect(guides.saveImage("missing", "b1", "data:1")).resolves.toBeUndefined();
    expect(await guides.getGuide("missing")).toBeUndefined();
  });
});

describe("db()", () => {
  it("retries opening after a failure instead of failing for the whole session", async () => {
    // A newer version already exists → opening version 1 fails with a VersionError.
    (await openDB("just-for-me", 99)).close();
    await expect(dbModule.db()).rejects.toThrow();

    await deleteDB("just-for-me");
    await expect(dbModule.db()).resolves.toBeDefined();
  });
});
