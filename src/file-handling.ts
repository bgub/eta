import * as fs from "node:fs";
import * as path from "node:path";

import type { Options } from "./config.ts";
import { EtaFileResolutionError } from "./err.ts";
import type { Eta as EtaCore } from "./internal.ts";

export function readFile(this: EtaCore, path: string): string {
  let res = "";

  try {
    res = fs.readFileSync(path, "utf8");
    // biome-ignore lint/suspicious/noExplicitAny: it's an error
  } catch (err: any) {
    if (err?.code === "ENOENT") {
      throw new EtaFileResolutionError(`Could not find template: ${path}`);
    } else {
      throw err;
    }
  }

  return res;
}

export function resolvePath(
  this: EtaCore,
  templatePath: string,
  options?: Partial<Options>,
): string {
  let resolvedFilePath = "";

  const views = this.config.views;

  if (!views) {
    throw new EtaFileResolutionError("Views directory is not defined");
  }

  const baseFilePath = options?.filepath;
  const defaultExtension =
    this.config.defaultExtension === undefined
      ? ".eta"
      : this.config.defaultExtension;

  // how we index cached template paths
  const cacheIndex = JSON.stringify({
    filename: baseFilePath, // filename of the template which called includeFile()
    path: templatePath,
    views: this.config.views,
  });

  templatePath += path.extname(templatePath) ? "" : defaultExtension;

  // if the file was included from another template
  if (baseFilePath) {
    // check the cache

    if (this.config.cacheFilepaths && this.filepathCache[cacheIndex]) {
      return this.filepathCache[cacheIndex];
    }

    const absolutePathTest = absolutePathRegExp.exec(templatePath);

    if (absolutePathTest?.length) {
      const formattedPath = templatePath.replace(/^\/*|^\\*/, "");
      resolvedFilePath = path.join(views, formattedPath);
    } else {
      resolvedFilePath = path.join(path.dirname(baseFilePath), templatePath);
    }
  } else {
    resolvedFilePath = path.join(views, templatePath);
  }

  if (
    dirIsChild(views, resolvedFilePath) &&
    dirIsChild(resolveRealPath(views), resolveRealPath(resolvedFilePath))
  ) {
    // add resolved path to the cache
    if (baseFilePath && this.config.cacheFilepaths) {
      this.filepathCache[cacheIndex] = resolvedFilePath;
    }

    return resolvedFilePath;
  } else {
    throw new EtaFileResolutionError(
      `Template '${templatePath}' is not in the views directory`,
    );
  }
}

const MAX_SYMLINK_DEPTH = 40;

function resolveRealPath(targetPath: string): string {
  const missingSegments: string[] = [];
  let current = path.resolve(targetPath);
  let symlinkDepth = 0;

  while (true) {
    try {
      const realCurrent = fs.realpathSync(current);
      return missingSegments.length > 0
        ? path.join(realCurrent, ...missingSegments.reverse())
        : realCurrent;
    } catch (err: unknown) {
      const code =
        err && typeof err === "object" && "code" in err
          ? (err as { code?: unknown }).code
          : undefined;

      if (code !== "ENOENT" && code !== "ENOTDIR") {
        throw err;
      }

      if (code === "ENOENT") {
        try {
          if (fs.lstatSync(current).isSymbolicLink()) {
            if (++symlinkDepth > MAX_SYMLINK_DEPTH) {
              throw new EtaFileResolutionError(
                `Too many symbolic links while resolving '${targetPath}'`,
              );
            }
            const linkTarget = fs.readlinkSync(current);
            const linkDir = fs.realpathSync(path.dirname(current));
            current = path.resolve(linkDir, linkTarget);
            continue;
          }
        } catch (lstatErr: unknown) {
          const lstatCode =
            lstatErr && typeof lstatErr === "object" && "code" in lstatErr
              ? (lstatErr as { code?: unknown }).code
              : undefined;
          if (lstatCode !== "ENOENT" && lstatCode !== "ENOTDIR") {
            throw lstatErr;
          }
        }
      }

      const parent = path.dirname(current);
      if (parent === current) {
        return missingSegments.length > 0
          ? path.join(current, ...missingSegments.reverse())
          : current;
      }

      missingSegments.push(path.basename(current));
      current = parent;
    }
  }
}

function dirIsChild(parent: string, dir: string) {
  const relative = path.relative(parent, dir);
  return (
    Boolean(relative) &&
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

const absolutePathRegExp = /^\\|^\//;
