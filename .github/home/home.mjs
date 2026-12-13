// Monta o README (a home do repositório) a partir do modelo (.github/home/modelo.md)
// e dos releases publicados aqui: versão atual, link do MSI e a lista das
// versões anteriores. Sem dependências: Node 20+ (fetch).
//
// Uso: node .github/home/home.mjs <modelo> <saída>
// GITHUB_TOKEN no ambiente evita o limite de consultas anônimas. Para testar
// sem rede, RELEASES_JSON aponta para um arquivo com a resposta da API
// (gh api "repos/dvalls/CatenaPluginRevit/releases?per_page=100").
import fs from "node:fs";

const REPO = process.env.GITHUB_REPOSITORY || "dvalls/CatenaPluginRevit";
const ANTERIORES = 8;

const [modelo, saida] = process.argv.slice(2);
if (!modelo || !saida) {
  console.error("Uso: node .github/home/home.mjs <modelo> <saída>");
  process.exit(1);
}

async function buscarReleases() {
  if (process.env.RELEASES_JSON) return JSON.parse(fs.readFileSync(process.env.RELEASES_JSON, "utf8"));
  const cabecalhos = { accept: "application/vnd.github+json", "user-agent": "catena-plugin-revit-home" };
  if (process.env.GITHUB_TOKEN) cabecalhos.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const resposta = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { headers: cabecalhos });
  if (!resposta.ok) {
    console.error(`GitHub respondeu ${resposta.status}: ${await resposta.text()}`);
    process.exit(1);
  }
  return resposta.json();
}

const msiDe = (r) => r.assets.find((a) => a.name.toLowerCase().endsWith(".msi"));

// Todos os releases são pré-lançamento (betas), então /releases/latest não
// serve: vale o publicado por último que tenha um .msi.
const releases = (await buscarReleases())
  .filter((r) => !r.draft && r.published_at && msiDe(r))
  .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
if (releases.length === 0) {
  console.error("Nenhum release com .msi.");
  process.exit(1);
}

// "v1.0.0-beta.108" vira "1.0 beta.108", como no título dos releases.
const versaoDe = (r) =>
  r.tag_name.replace(/^v/, "").replace(/^(\d+\.\d+)\.0-/, "$1 ").replace(/^(\d+\.\d+\.\d+)-/, "$1 ");
const mb = (a) => `${(a.size / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
const data = (r) =>
  new Date(r.published_at).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });

const atual = releases[0];
const msi = msiDe(atual);

const anteriores = releases.slice(1, 1 + ANTERIORES).map((r) => {
  const m = msiDe(r);
  return `- [**${versaoDe(r)}**](${r.html_url}) · ${data(r)} · [${m.name}](${m.browser_download_url})`;
});
if (releases.length > 1 + ANTERIORES) anteriores.push(`- [Todas as versões](https://github.com/${REPO}/releases)`);

const texto = fs
  .readFileSync(modelo, "utf8")
  // O comentário do topo é só para quem edita o modelo.
  .replace(/^<!--[\s\S]*?-->\n/, "")
  .replaceAll("{{VERSAO}}", versaoDe(atual))
  .replaceAll("{{DATA}}", data(atual))
  .replaceAll("{{MSI_NOME}}", msi.name)
  .replaceAll("{{MSI_URL}}", msi.browser_download_url)
  .replaceAll("{{MSI_TAMANHO}}", mb(msi))
  .replaceAll("{{RELEASE_URL}}", atual.html_url)
  .replaceAll("{{VERSOES_ANTERIORES}}", anteriores.length ? anteriores.join("\n") : "Esta é a primeira versão.");

fs.writeFileSync(saida, texto);
console.log(`README da versão ${versaoDe(atual)} em ${saida}`);
