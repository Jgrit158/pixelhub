import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadDotenv } from "dotenv";

/**
 * Najde kořen Next projektu (soubor `package.json` + `.env.local`) procházením nahoru
 * od umístění volajícího modulu i od `process.cwd()`. Funguje i po buildu, kdy je
 * kód v `.next/server/...` a pevný počet `..` z `import.meta.url` nestačí.
 */
export function loadProjectEnvLocal(importMetaUrl: string): string | null {
  const startDirs = [path.dirname(fileURLToPath(importMetaUrl)), process.cwd()];

  for (const start of startDirs) {
    let dir = start;
    for (let i = 0; i < 16; i++) {
      const envLocal = path.join(dir, ".env.local");
      const pkg = path.join(dir, "package.json");
      if (fs.existsSync(envLocal) && fs.existsSync(pkg)) {
        loadDotenv({ path: envLocal, override: true });
        return envLocal;
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }

  return null;
}
