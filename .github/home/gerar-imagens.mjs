// Fotografa o desenho da aba Catena (aba.html) para imagens/aba-catena*.png.
// Precisa do Playwright (vem no ambiente da nuvem; não é dependência de nada aqui).
// Uso: node .github/home/gerar-imagens.mjs
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(aqui, "../..");
const navegador = await chromium.launch();

for (const [tema, arquivo] of [["claro", "aba-catena.png"], ["escuro", "aba-catena-escura.png"]]) {
  const pagina = await navegador.newPage({ viewport: { width: 1400, height: 400 }, deviceScaleFactor: 2 });
  await pagina.goto(`${pathToFileURL(path.join(aqui, "aba.html")).href}?tema=${tema}`);
  await pagina.waitForLoadState("networkidle");
  await pagina.locator("body").screenshot({ path: path.join(raiz, "imagens", arquivo), omitBackground: true });
  await pagina.close();
}
await navegador.close();
console.log("Imagens da aba em imagens/");
