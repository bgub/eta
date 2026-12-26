import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  Eta,
  EtaError,
  EtaFileResolutionError,
  EtaNameResolutionError,
  EtaParseError,
  EtaRuntimeError,
} from "../src/index";

describe("ParseErr", () => {
  const eta = new Eta();

  it("error while parsing - renderString", () => {
    try {
      eta.renderString("template <%", {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaError);
      expect(ex).toBeInstanceOf(EtaParseError);
      expect((ex as EtaParseError).name).toBe("EtaParser Error");
      expect((ex as EtaParseError).message).toBe(`unclosed tag at line 1 col 10:

  template <%
           ^`);
      expect(ex instanceof Error).toBe(true);
    }
  });

  it("error while parsing - compile", () => {
    try {
      eta.compile("template <%");
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaError);
      expect(ex).toBeInstanceOf(EtaParseError);
      expect((ex as EtaParseError).name).toBe("EtaParser Error");
      expect((ex as EtaParseError).message).toBe(`unclosed tag at line 1 col 10:

  template <%
           ^`);
      expect(ex instanceof Error).toBe(true);
    }
  });
});

describe("RuntimeErr", () => {
  const eta = new Eta({
    debug: true,
    views: path.join(__dirname, "templates"),
  });

  const errorFilepath = path.join(__dirname, "templates/runtime-error.eta");

  it("error throws correctly", () => {
    try {
      eta.render("./runtime-error", {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaError);
      expect(ex).toBeInstanceOf(EtaRuntimeError);
      expect((ex as EtaRuntimeError).name).toBe("ReferenceError");
      expect((ex as EtaRuntimeError).message).toBe(`${errorFilepath}:2
    1| 
 >> 2| <%= undefinedVariable %>
    3| Lorem Ipsum

undefinedVariable is not defined`);
    }
  });

  it("reports runtime errors when compiled function is called without options", async () => {
    const debugEta = new Eta({ debug: true });
    const syncFn = debugEta.compile("<% throw new Error('boom') %>");

    let syncError: unknown;
    try {
      syncFn.call(debugEta, {});
    } catch (ex) {
      syncError = ex;
    }

    expect(syncError).toBeInstanceOf(EtaRuntimeError);
    expect((syncError as EtaRuntimeError).message).toContain("line 1");
    expect((syncError as EtaRuntimeError).message).toContain("boom");

    const asyncFn = debugEta.compile("<% throw new Error('async boom') %>", {
      async: true,
    });

    let asyncError: unknown;
    try {
      await asyncFn.call(debugEta, {});
    } catch (ex) {
      asyncError = ex;
    }

    expect(asyncError).toBeInstanceOf(EtaRuntimeError);
    expect((asyncError as EtaRuntimeError).message).toContain("line 1");
    expect((asyncError as EtaRuntimeError).message).toContain("async boom");
  });
});

describe("EtaFileResolutionError", () => {
  it("error throws correctly when template does not exist", () => {
    const eta = new Eta({
      debug: true,
      views: path.join(__dirname, "templates"),
    });
    const errorFilepath = path.join(
      __dirname,
      "templates/not-existing-template.eta",
    );

    try {
      eta.render("./not-existing-template", {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaError);
      expect(ex).toBeInstanceOf(EtaFileResolutionError);
      expect((ex as EtaFileResolutionError).name).toBe(
        "EtaFileResolution Error",
      );
      expect((ex as EtaFileResolutionError).message).toBe(
        `Could not find template: ${errorFilepath}`,
      );
    }
  });

  it("error throws correctly when views options is missing", async () => {
    const eta = new Eta({ debug: true });
    try {
      eta.render("Hi", {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaFileResolutionError);
      expect((ex as EtaFileResolutionError).name).toBe(
        "EtaFileResolution Error",
      );
      expect((ex as EtaFileResolutionError).message).toBe(
        "Views directory is not defined",
      );
    }

    try {
      await eta.renderAsync("Hi", {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaFileResolutionError);
      expect((ex as EtaFileResolutionError).name).toBe(
        "EtaFileResolution Error",
      );
      expect((ex as EtaFileResolutionError).message).toBe(
        "Views directory is not defined",
      );
    }
  });

  it("error throws correctly when template in not in th view directory", () => {
    const eta = new Eta({
      debug: true,
      views: path.join(__dirname, "templates"),
    });

    const filePath = "../../../simple.eta";
    try {
      eta.render(filePath, {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaFileResolutionError);
      expect((ex as EtaFileResolutionError).name).toBe(
        "EtaFileResolution Error",
      );
      expect((ex as EtaFileResolutionError).message).toBe(
        `Template '${filePath}' is not in the views directory`,
      );
    }
  });
});

describe("EtaNameResolutionError", () => {
  const eta = new Eta({
    debug: true,
    views: path.join(__dirname, "templates"),
  });

  it("error throws correctly", () => {
    const template = "@not-existing-tp";

    try {
      eta.render(template, {});
    } catch (ex) {
      expect(ex).toBeInstanceOf(EtaNameResolutionError);
      expect((ex as EtaNameResolutionError).name).toBe(
        "EtaNameResolution Error",
      );
      expect((ex as EtaNameResolutionError).message).toBe(
        `Failed to get template '${template}'`,
      );
    }
  });
});
