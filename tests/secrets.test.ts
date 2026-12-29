import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

async function filesUnder(directory: string): Promise<string[]> {
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    const files = await Promise.all(entries.map(async (entry) => entry.isDirectory() ? filesUnder(path.join(directory, entry.name)) : [path.join(directory, entry.name)]));
    return files.flat();
  } catch {
    return [];
  }
}

describe("private artifact and configuration separation", () => {
  it("does not place zip artifacts in public", async () => {
    const files = await filesUnder(path.resolve("public"));
    expect(files.filter((file) => /\.(zip|tar\.gz|tgz)$/i.test(file))).toEqual([]);
  });

  it("does not reference server-only configuration from client components", async () => {
    const files = (await filesUnder(path.resolve("src"))).filter((file) => file.endsWith(".tsx"));
    for (const file of files) {
      const source = await readFile(file, "utf8");
      if (source.includes('"use client"')) {
        expect(source).not.toContain("PRIVATE_UPDATES_INVITE_URL");
        expect(source).not.toContain("serverConfig");
      }
    }
  });
});
