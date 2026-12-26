import { describe, expect, it } from "vitest";

import { Cacher } from "../src/storage";

const Container = new Cacher<number>({ one: 1, two: 2 });

describe("Config Tests", () => {
  it("Cache.get works", () => {
    expect(Container.get("one")).toEqual(1);
  });

  it("Cache.define works", () => {
    Container.define("three", 3);
    expect(Container.get("three")).toEqual(3);
  });

  it("Cache.remove works", () => {
    Container.remove("one");
    expect(Container.get("one")).toEqual(undefined);
  });

  it("Cache.reset works", () => {
    Container.reset();
    expect(Container.get("two")).toEqual(undefined);
  });

  it("Cache.load works", () => {
    Container.reset();
    Container.load({ seven: 7, eight: 8 });
    expect(Container.get("eight")).toEqual(8);
  });
});

describe("configuration-specific caches", () => {
  it("shares registrations but only removes files from the current cache", () => {
    const first = new Cacher<string>({});
    first.cacheFile("page", "one");
    const second = first.fork();
    expect(second.get("page")).toBeUndefined();
    second.cacheFile("page", "two");
    first.remove("page");
    expect(first.get("page")).toBeUndefined();
    expect(second.get("page")).toBe("two");

    first.load({ "@name": "shared" });
    expect(second.get("@name")).toBe("shared");
    second.reset();
    expect(first.get("@name")).toBeUndefined();
    expect(second.get("page")).toBeUndefined();
  });
});
