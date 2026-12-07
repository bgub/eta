import * as fs from "node:fs";
import * as os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { Eta, EtaFileResolutionError } from "../src/index";

const viewsDir = path.join(__dirname, "templates");

const eta = new Eta({ views: viewsDir, cache: true });

describe("Filepath caching", () => {
  it("Filepath caching works as expected", async () => {
    // This test renders templates/has-include.eta with caching enabled, then checks to make sure
    // `config.filepathCache` contains the expected result afterward

    const templateResult = eta.render("has-include", {});

    expect(templateResult).toEqual(
      `This is the outermost template. Now we'll include a partial

===========================================================
This is a partial.
Hi Test Runner`,
    );

    // The cache is indexed by {filename, path, root, views} (JSON.stringify ignores keys with undefined as their value)

    // Filepath caching is based on the premise that given the same path, includer filename, root directory, and views directory (or directories)
    // the getPath function will always return the same result (assuming that caching is enabled and we're not expecting the templates to change)

    const pathToPartial = `{"filename":${JSON.stringify(path.join(viewsDir, "has-include.eta"))},"path":"./partial","views":${JSON.stringify(viewsDir)}}`;

    const pathToSimple = `{"filename":${JSON.stringify(path.join(viewsDir, "partial.eta"))},"path":"./simple","views":${JSON.stringify(viewsDir)}}`;

    expect(eta.filepathCache).toEqual({
      [pathToPartial]: path.join(viewsDir, "partial.eta"),
      [pathToSimple]: path.join(viewsDir, "simple.eta"),
    });
  });
});

describe("file handling errors", () => {
  const eta = new Eta({ views: viewsDir });

  it("throws if accessing a file outside the views directory", () => {
    expect(() => {
      eta.render("../../sensitive-file.json", {});
    }).toThrow();
  });

  it("throws if accessing a partial outside the views directory", () => {
    expect(() => {
      eta.render("out-of-views-dir", {});
    }).toThrow();
  });

  it("throws if template doesn't exist", () => {
    expect(() => {
      eta.render("nonexistent.eta", {});
    }).toThrow(/Could not find template/);
  });

  it("throws if views directory isn't defined", () => {
    const testEta = new Eta();

    expect(() => {
      testEta.render("simple.eta", {});
    }).toThrow();
  });
});

describe("filepath default extension tests", () => {
  console.log("Templates are in ", viewsDir);

  it("works with defaultExtension", async () => {
    const eta = new Eta({
      views: viewsDir,
      cache: true,
      defaultExtension: ".tmpl",
    });
    const templateResult = await eta.render("template-extn", {
      name: "TMPL Run",
    });

    expect(templateResult).toEqual(`Hi TMPL Run`);
  });

  it("works with no extension", async () => {
    const eta = new Eta({ views: viewsDir, cache: true, defaultExtension: "" });
    const templateResult = await eta.render("template-without-extn", {
      name: "TMPL Run",
    });

    expect(templateResult).toEqual(`Hi TMPL Run`);
  });
});

describe("symlink path containment", () => {
  let tmpRoot: string;
  let tmpViews: string;
  let outsideDir: string;
  let linkedViews: string;

  beforeAll(() => {
    tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "eta-symlink-test-"));
    tmpViews = path.join(tmpRoot, "views");
    outsideDir = path.join(tmpRoot, "outside");
    linkedViews = path.join(tmpRoot, "views-link");

    fs.mkdirSync(path.join(tmpViews, "partials"), { recursive: true });
    fs.mkdirSync(outsideDir, { recursive: true });

    fs.writeFileSync(path.join(outsideDir, "secret.eta"), "SECRET_DATA");
    fs.writeFileSync(
      path.join(outsideDir, "secret-layout.eta"),
      "SECRET_LAYOUT:<%~ it.body %>",
    );
    fs.writeFileSync(
      path.join(tmpViews, "partials", "safe.eta"),
      "Hello <%= it.name %>",
    );
    fs.writeFileSync(
      path.join(tmpViews, "include-escape.eta"),
      '<%~ include("./escape-file") %>',
    );
    fs.writeFileSync(
      path.join(tmpViews, "layout-escape.eta"),
      '<% layout("./escape-layout") %>body',
    );
    fs.writeFileSync(
      path.join(tmpViews, "include-safe-link.eta"),
      '<%~ include("./safe-link", it) %>',
    );

    // Symlinks escaping views
    fs.symlinkSync(
      path.join(outsideDir, "secret.eta"),
      path.join(tmpViews, "escape-file.eta"),
    );
    fs.symlinkSync(
      path.join(outsideDir, "secret-layout.eta"),
      path.join(tmpViews, "escape-layout.eta"),
    );
    fs.symlinkSync(outsideDir, path.join(tmpViews, "escape-dir"), "dir");
    fs.symlinkSync(
      path.join(tmpViews, "escape-file.eta"),
      path.join(tmpViews, "chained-escape.eta"),
    );
    fs.symlinkSync(
      path.join(outsideDir, "does-not-exist.eta"),
      path.join(tmpViews, "dangling-escape.eta"),
    );

    // Legitimate symlinks staying inside views
    fs.symlinkSync(
      path.join(tmpViews, "partials", "safe.eta"),
      path.join(tmpViews, "safe-link.eta"),
    );
    fs.symlinkSync(
      path.join(tmpViews, "partials"),
      path.join(tmpViews, "safe-dir-link"),
      "dir",
    );

    // Symlinked views root itself
    fs.symlinkSync(tmpViews, linkedViews, "dir");
  });

  afterAll(() => {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  });

  it("rejects rendering a symlinked template pointing outside views", () => {
    const testEta = new Eta({ views: tmpViews });

    expect(() => testEta.render("escape-file", {})).toThrow(
      EtaFileResolutionError,
    );
    expect(() => testEta.render("escape-file", {})).toThrow(
      /is not in the views directory/,
    );
    expect(() => testEta.renderAsync("escape-file", {})).toThrow(
      /is not in the views directory/,
    );
  });

  it("rejects include() and layout() targeting symlinks outside views", () => {
    const testEta = new Eta({ views: tmpViews });

    expect(() => testEta.render("include-escape", {})).toThrow(
      /is not in the views directory/,
    );
    expect(() => testEta.render("layout-escape", {})).toThrow(
      /is not in the views directory/,
    );
  });

  it("rejects templates inside a symlinked directory pointing outside views", () => {
    const testEta = new Eta({ views: tmpViews });

    expect(() => testEta.render("escape-dir/secret", {})).toThrow(
      /is not in the views directory/,
    );
    expect(() => testEta.render("escape-dir/missing", {})).toThrow(
      /is not in the views directory/,
    );
  });

  it("rejects chained and dangling symlinks pointing outside views", () => {
    const testEta = new Eta({ views: tmpViews });

    expect(() => testEta.render("chained-escape", {})).toThrow(
      /is not in the views directory/,
    );
    expect(() => testEta.render("dangling-escape", {})).toThrow(
      /is not in the views directory/,
    );
  });

  it("allows symlinks that resolve inside the views directory", () => {
    const testEta = new Eta({ views: tmpViews });

    expect(testEta.render("safe-link", { name: "Eta" })).toEqual("Hello Eta");
    expect(testEta.render("safe-dir-link/safe", { name: "Eta" })).toEqual(
      "Hello Eta",
    );
    expect(testEta.render("include-safe-link", { name: "Eta" })).toEqual(
      "Hello Eta",
    );
  });

  it("works when the configured views directory itself is a symlink", () => {
    const testEta = new Eta({ views: linkedViews });

    expect(testEta.render("partials/safe", { name: "World" })).toEqual(
      "Hello World",
    );
    expect(testEta.render("include-safe-link", { name: "World" })).toEqual(
      "Hello World",
    );
    expect(() => testEta.render("escape-file", {})).toThrow(
      /is not in the views directory/,
    );
    expect(() => testEta.render("nonexistent", {})).toThrow(
      /Could not find template/,
    );
  });
});
