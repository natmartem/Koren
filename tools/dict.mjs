// Koren · reads koren-dict.json for the tools, with every form written out (see tools/build-dict.mjs for how it is stored).
// SPDX-License-Identifier: AGPL-3.0-or-later
import { readFileSync } from "node:fs";
export const unform = (head, c) => !c ? "" : c === "=" ? head : head.slice(0, head.length - parseInt(c[0], 36)) + c.slice(1);
export const readDict = () => JSON.parse(readFileSync(new URL("../koren-dict.json", import.meta.url), "utf8")).entries
  .map(e => [e[0], e[1], e[2], (e[3] || "").split("|").map(c => c === "=" ? "=" : unform(e[0], c)).join("|")]);
