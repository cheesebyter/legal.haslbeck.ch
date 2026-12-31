import { existsSync } from "node:fs";

export function designFor(designs, projectId) {
  const name = designs.projects?.[projectId] ?? designs.default;
  if (typeof name !== "string" || !/^[a-z][a-z0-9-]*$/.test(name) ||
      (name !== "flow100" && !existsSync(new URL("../public/themes/" + name + ".css", import.meta.url)))) {
    throw new Error("Unbekanntes Design für " + (projectId || "Startseite") + ": " + name);
  }
  return name;
}
