type Messages = Record<string, unknown>;
export function pickMessages(all: Messages, paths: string[]): Messages {
  const out: Messages = {};
  for (const path of paths) {
    const keys = path.split(".");
    let src: unknown = all;
    for (const k of keys) src = src && typeof src === "object" ? (src as Messages)[k] : undefined;
    if (src === undefined) continue;
    let dst = out;
    keys.slice(0, -1).forEach((k) => {
      dst = (dst[k] ??= {}) as Messages;
    });
    dst[keys[keys.length - 1]] = src;
  }
  return out;
}
