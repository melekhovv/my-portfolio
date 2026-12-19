import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const gsap = require.resolve("gsap/dist/gsap.min.js");
const folder = new URL("./", import.meta.url);
const projects = {
  slotti: ["slotti-mark.svg"],
  rivals: ["logo-medium.webp", "trophy-540.webp", "meme.webp", "fail.webp", "meeting.webp"],
};

for (const [id, images] of Object.entries(projects)) {
  const assets = new URL(id + "/assets/", folder);
  mkdirSync(assets, { recursive: true });
  copyFileSync(gsap, new URL("gsap.min.js", assets));
  copyFileSync(new URL("../public/InterVariable.woff2", folder), new URL("InterVariable.woff2", assets));
  for (const name of images) {
    copyFileSync(new URL("../public/projects/" + name, folder), new URL(name, assets));
  }
}
