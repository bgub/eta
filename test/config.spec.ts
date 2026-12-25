import { describe, expect, it } from "vitest";

import { Eta as CoreEta } from "../src/core";
import { Eta } from "../src/index";

describe("Config Tests", () => {
  it("custom tags", () => {
    const eta = new Eta({ tags: ["<<", ">>"] });
    const res = eta.renderString("hi <<= it.name >>", { name: "Ben" });
    expect(res).toEqual("hi Ben");
  });

  it("no autoescape", () => {
    const eta = new Eta({ autoEscape: false });
    const res = eta.renderString("<%= it.html %>", { html: "<p>Hi</p>" });
    expect(res).toEqual("<p>Hi</p>"); // not escaped
  });

  it("default filter function stringifies data", () => {
    const eta = new Eta();

    expect(eta.config.filterFunction({ a: 1 })).toEqual("[object Object]");
  });

  it("filter function", () => {
    const template = "My favorite food is <%= it.fav %>";
    const baseEta = new Eta();

    expect(baseEta.renderString(template, {})).toEqual(
      "My favorite food is undefined",
    );

    const etaWithSimpleFilter = new Eta({
      autoFilter: true,
      // turn every value into "apples"
      filterFunction: (_val) => "apples",
    });

    expect(etaWithSimpleFilter.renderString(template, {})).toEqual(
      "My favorite food is apples",
    );
  });

  it("complex filter function", () => {
    let timesFilterCalled = 0;
    const eta = new Eta({
      autoFilter: true,
      filterFunction: () => {
        timesFilterCalled++;
        if (timesFilterCalled <= 1) {
          return "The first";
        } else {
          return "another";
        }
      },
    });

    expect(
      eta.renderString("<%= it.val1 %>, <%~ it.val2 %>, <%~ it.val3 %>", {}),
    ).toEqual("The first, another, another");
  });

  it("withConfig", () => {
    const eta = new Eta();

    const res = eta
      .withConfig({ tags: ["{{", "}}"] })
      .renderString("{{= it.name }}", { name: "John Appleseed" });

    expect(res).toEqual("John Appleseed");

    // the original tags should remain unchanged
    expect(eta.config.tags).toEqual(["<%", "%>"]);
  });

  it("withConfig preserves Eta prototype, methods, and chaining", () => {
    const eta = new Eta();

    const custom = eta.withConfig({ tags: ["{{", "}}"] });
    expect(custom).toBeInstanceOf(Eta);

    const chained = custom.withConfig({ autoEscape: false });
    expect(chained).toBeInstanceOf(Eta);
    expect(
      chained.renderString("{{= it.html }}", { html: "<b>hi</b>" }),
    ).toEqual("<b>hi</b>");
    expect(eta.config.tags).toEqual(["<%", "%>"]);
    expect(eta.config.autoEscape).toBe(true);
    expect(custom.config.autoEscape).toBe(true);

    chained.loadTemplate("@raw-mustache", "{{= it.html }}");
    expect(chained.render("@raw-mustache", { html: "<b>hi</b>" })).toEqual(
      "<b>hi</b>",
    );

    custom.configure({ varName: "data" });
    expect(custom.renderString("{{= data.name }}", { name: "Ada" })).toEqual(
      "Ada",
    );
    expect(eta.config.varName).toEqual("it");
  });

  it("withConfig preserves subclass and core prototypes", () => {
    class CustomEta extends Eta {
      getVarName() {
        return this.config.varName;
      }
    }

    const eta = new CustomEta();
    const derived = eta.withConfig({ varName: "ctx" });

    expect(derived).toBeInstanceOf(CustomEta);
    expect(derived).toBeInstanceOf(Eta);
    expect(derived.getVarName()).toEqual("ctx");
    expect(eta.getVarName()).toEqual("it");

    const core = new CoreEta();
    const derivedCore = core.withConfig({ autoEscape: false });
    expect(derivedCore).toBeInstanceOf(CoreEta);
    expect(derivedCore.withConfig({ tags: ["{{", "}}"] })).toBeInstanceOf(
      CoreEta,
    );
  });

  it("configure", () => {
    const eta = new Eta();

    eta.configure({ tags: ["{{", "}}"] });

    const res = eta.renderString("{{= it.name }}", { name: "John Appleseed" });

    expect(res).toEqual("John Appleseed");

    // the original tags should have changed
    expect(eta.config.tags).toEqual(["{{", "}}"]);
  });
});

describe("config hardening", () => {
  it("does not read views from Object.prototype", () => {
    const proto = Object.prototype as Record<string, unknown>;
    proto.views = "/tmp";
    try {
      const eta = new Eta();
      expect(eta.config.views).toBeUndefined();
      expect(() => eta.render("./missing", {})).toThrow(
        "Views directory is not defined",
      );
    } finally {
      delete proto.views;
    }
  });
});
