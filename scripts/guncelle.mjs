// 3DModeller güncelleme: kaynak oyunları son hâline çeker, motorlarını arşive taşır, her modeli yeniden kurup GLB'ye döker,
// katalog.json ve README listesini yazar, neyin değiştiğini raporlar.
//   node scripts/guncelle.mjs            → hepsi
//   node scripts/guncelle.mjs koy-evi    → yalnız verilen model(ler)
//   --yerel=<ad>:<dizin>                 → bir kaynağı GitHub yerine yereldeki kopyadan al (ör. --yerel=kameraoyunu:/home/user/kameraoyunu)
import "./ortam.mjs";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import * as acorn from "acorn";
import * as walk from "acorn-walk";
import { motorCikar, agacKopyala, kancaEkle } from "./motor.mjs";
import { glbYap, geoOzet } from "./glb.mjs";

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const AYAR = JSON.parse(fs.readFileSync(path.join(KOK, "kaynaklar.json"), "utf8"));
const arg = process.argv.slice(2);
const secili = arg.filter(a => !a.startsWith("--"));
const yerel = Object.fromEntries(arg.filter(a => a.startsWith("--yerel=")).map(a => a.slice(8).split(/:(.*)/s).slice(0, 2)));
const git = (dizin, ...a) => execFileSync("git", a, { cwd: dizin, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const sha = v => crypto.createHash("sha256").update(v).digest("hex").slice(0, 16);
const yaz = (d, v) => { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, v); };
const log = (...a) => console.log(...a);

// Tarif: kaynağa özel kurulum satırı varsa o (ör. iki oyunda farklı renk), yoksa ortak satır
const tarifAl = (m, ad) => (m.kurKaynak && m.kurKaynak[ad]) || m.kur;

// 1) Kaynakları çek
function kaynakCek(ad, k) {
  let dizin = yerel[ad];
  if (!dizin) {
    dizin = path.join(KOK, ".kaynaklar", ad);
    const url = "https://github.com/" + k.repo;
    if (!fs.existsSync(path.join(dizin, ".git"))) { fs.mkdirSync(path.dirname(dizin), { recursive: true }); execFileSync("git", ["clone", "--depth", "1", "-b", k.dal, url, dizin], { stdio: "inherit" }); }
    else { git(dizin, "fetch", "--depth", "1", "origin", k.dal); git(dizin, "reset", "--hard", "FETCH_HEAD"); }
  }
  const commit = git(dizin, "rev-parse", "HEAD"), tarih = git(dizin, "log", "-1", "--format=%cI"), mesaj = git(dizin, "log", "-1", "--format=%s");
  const html = fs.readFileSync(path.join(dizin, k.sayfa), "utf8");
  const surum = (html.match(new RegExp(k.surumDeseni)) || [])[1] || "?";
  return { ad, dizin, commit, kisa: commit.slice(0, 7), tarih, mesaj, surum, html };
}

// Kaynak dosyadaki fonksiyonların satırları ve metin özeti (değişince fark edilsin)
function fonksiyonBul(dizin, dosya, adlar) {
  const kod = fs.readFileSync(path.join(dizin, dosya), "utf8");
  const agac = acorn.parse(kod, { ecmaVersion: "latest", sourceType: "module", locations: true });
  const bulunan = {};
  walk.full(agac, n => {
    let ad = null;
    if (n.type === "FunctionDeclaration" && n.id) ad = n.id.name;
    else if (n.type === "VariableDeclarator" && n.id.type === "Identifier") ad = n.id.name;
    else if (n.type === "Property" && !n.computed && n.key.type === "Identifier") ad = n.key.name;
    if (ad && adlar.includes(ad) && !bulunan[ad]) bulunan[ad] = { satir: [n.loc.start.line, n.loc.end.line], ozet: sha(kod.slice(n.start, n.end)) };
  });
  return bulunan;
}

// 2) Motoru arşive taşı: motor/<kaynak>/
function motorYaz(kay, k, modeller) {
  const hedef = path.join(KOK, "motor", kay.ad);
  fs.rmSync(hedef, { recursive: true, force: true });
  const m = AYAR.motorlar[k.motor];
  const cik = motorCikar(kay.html, { adlar: m.adlar, degistir: m.degistir || {} });
  const threeAdres = (kay.html.match(/import \* as THREE from "([^"]+)"/) || [])[1];
  if (!threeAdres) throw new Error(kay.ad + ": three import adresi bulunamadı");
  yaz(path.join(hedef, "__motor.js"), cik.metin);
  const oyunDosyalari = [...new Set(modeller.map(x => x.dosya).filter(Boolean))];
  const yamalar = {};
  for (const d of oyunDosyalari) yamalar[path.normalize(d)] = kod => kancaEkle(kod, d).kod;
  const ortaklar = Object.values(k.ortak || {});
  const kopya = agacKopyala(kay.dizin, [...cik.iceAktarilan, ...ortaklar, ...oyunDosyalari], hedef, yamalar);
  const ice = [`import * as THREE from ${JSON.stringify(threeAdres)};`, `import { MOTOR, O_PARCA, O_ADLARI } from "./__motor.js";`, `import { cekirdek } from "../cekirdek.js";`];
  const ortakAd = Object.keys(k.ortak || {});
  ortakAd.forEach((a, i) => ice.push(`import ortak${i} from ${JSON.stringify(k.ortak[a])};`));
  oyunDosyalari.forEach((d, i) => ice.push(`import oyun${i} from ${JSON.stringify("./" + d)};`));
  const hazir = ortakAd.map((a, i) => `if (!O.${a}) O.${a} = ortak${i}(O);`).join(" ");
  const tarif = modeller.map(x => `  ${JSON.stringify(x.id)}: { dosya: ${JSON.stringify(x.dosya || null)}, kovalar: ${JSON.stringify(x.kovalar)}, ortala: ${x.ortala !== false}, kaynak: ${JSON.stringify(kay.ad)},\n    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { ${tarifAl(x, kay.ad)} } }`).join(",\n");
  const metin = `// ${k.ad} (${k.repo}) arşiv motoru — kendiliğinden üretildi (scripts/guncelle.mjs), elle düzenleme güncellemede silinir.
// Kaynak: ${kay.surum} @ ${kay.commit} (${kay.tarih})
${ice.join("\n")}

export const KAYNAK = ${JSON.stringify({ ad: kay.ad, repo: k.repo, surum: kay.surum, commit: kay.commit, tarih: kay.tarih, three: threeAdres })};
const KOVALAR = ${JSON.stringify(AYAR.kovalar)};
const DOSYALAR = { ${oyunDosyalari.map((d, i) => `${JSON.stringify(d)}: oyun${i}`).join(", ")} };
const TARIF = {
${tarif}
};
export const modelKur = cekirdek({ THREE, MOTOR, O_PARCA, O_ADLARI, KOVALAR, TARIF, DOSYALAR, hazirla: O => { ${hazir} } });
export default modelKur;
`;
  yaz(path.join(hedef, "arsiv.js"), metin);
  return { threeAdres, kopya, eksik: cik.eksik };
}

const KATEGORI = { cevre: "Çevre", obje: "Obje", karakter: "Karakter", silah: "Silah", arac: "Araç" };

(async () => {
  const eski = fs.existsSync(path.join(KOK, "katalog.json")) ? JSON.parse(fs.readFileSync(path.join(KOK, "katalog.json"), "utf8")) : { modeller: [] };
  const eskiHarita = new Map(eski.modeller.map(m => [m.id, m]));
  const modeller = AYAR.modeller.filter(m => !secili.length || secili.includes(m.id));
  const kaynakAdlari = Object.keys(AYAR.kaynaklar);
  const kaynak = {}, motorBilgi = {}, modul = {};
  for (const ad of kaynakAdlari) {
    const k = AYAR.kaynaklar[ad];
    kaynak[ad] = kaynakCek(ad, k);
    log(`kaynak ${ad}: ${kaynak[ad].surum} @ ${kaynak[ad].kisa}`);
    const buKaynak = AYAR.modeller.filter(m => !m.kaynaklar || m.kaynaklar.includes(ad));
    motorBilgi[ad] = motorYaz(kaynak[ad], k, buKaynak);
    modul[ad] = { ...(await import(path.join(KOK, "motor", ad, "arsiv.js") + "?t=" + Date.now())) };
    const yzDosya = path.join(KOK, "motor", ad, "yuzey.js"), Om = modul[ad].modelKur.motor();
    modul[ad].yuzey = fs.existsSync(yzDosya) && Om.yuzeyDoku ? { doku: Om.yuzeyDoku.image, YUZ: (await import(yzDosya)).YUZ } : null;
  }
  const rapor = { yeni: [], degisen: [], ayni: [], hata: [] };
  const katalog = [];
  for (const m of modeller) {
    const surumler = [];
    for (const ad of (m.kaynaklar || kaynakAdlari)) {
      try {
        const once = new Set(modul[ad].modelKur.erisilen);
        const g = modul[ad].modelKur(m.id);
        const sahteKullanilan = [...modul[ad].modelKur.erisilen].filter(x => !once.has(x));
        const oz = geoOzet(g);
        surumler.push({ ad, g, ozet: oz.ozet, oz, sahteKullanilan });
      } catch (e) { rapor.hata.push(`${m.id} (${ad}): ${e.message}`); log("HATA", m.id, ad, e.stack); }
    }
    if (!surumler.length) continue;
    // Aynı çıkan sürümler birleşir; farklılar ayrı klasör
    const gruplar = [];
    for (const s of surumler) { const g = gruplar.find(x => x.ozet === s.ozet); if (g) g.kaynaklar.push(s); else gruplar.push({ ozet: s.ozet, kaynaklar: [s] }); }
    const klasor = path.join(KOK, "modeller", m.kategori, m.id);
    fs.rmSync(klasor, { recursive: true, force: true });
    const kayit = { id: m.id, ad: m.ad, kategori: m.kategori, aciklama: m.aciklama, klasor: path.relative(KOK, klasor), surumler: [] };
    for (const gr of gruplar) {
      const ana = gr.kaynaklar[0];
      const alt = gruplar.length > 1 ? ana.ad : "";
      const hedef = path.join(klasor, alt);
      const glb = await glbYap(ana.g, modul[ana.ad].yuzey);
      yaz(path.join(hedef, "model.glb"), Buffer.from(glb.veri));
      const kaynaklar = gr.kaynaklar.map(s => {
        const kay = kaynak[s.ad], k = AYAR.kaynaklar[s.ad], dosya = m.dosya || m.kaynakDosya;
        const fn = fonksiyonBul(kay.dizin, dosya, m.fonksiyonlar || []);
        return { oyun: k.ad, repo: k.repo, surum: kay.surum, commit: kay.commit, tarih: kay.tarih, dosya,
          fonksiyonlar: (m.fonksiyonlar || []).map(f => ({ ad: f, satir: fn[f]?.satir || null, ozet: fn[f]?.ozet || null,
            link: fn[f] ? `https://github.com/${k.repo}/blob/${kay.commit}/${dosya}#L${fn[f].satir[0]}-L${fn[f].satir[1]}` : null })),
          tarif: tarifAl(m, s.ad), sahteKullanilan: s.sahteKullanilan };
      });
      const derinlik = path.relative(hedef, KOK).split(path.sep).join("/");
      const yorum = kaynaklar.map(x => `//   ${x.repo} ${x.surum} @ ${x.commit.slice(0, 7)} — ${x.dosya}: ${x.fonksiyonlar.map(f => f.ad + (f.satir ? ` (satır ${f.satir[0]}-${f.satir[1]})` : "")).join(", ")}`).join("\n");
      yaz(path.join(hedef, "model.js"), `// ${m.ad} (${m.kategori}/${m.id}) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
${yorum}
// Kullanım (three.js; oyunlarla aynı three adresi: ${motorBilgi[ana.ad].threeAdres}):
//   import olustur from "./${path.relative(KOK, hedef).split(path.sep).join("/")}/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "${derinlik}/motor/${ana.ad}/arsiv.js";
export const BILGI = ${JSON.stringify({ id: m.id, ad: m.ad, kategori: m.kategori, kaynak: kaynaklar.map(x => ({ repo: x.repo, surum: x.surum, commit: x.commit })), ucgen: ana.oz.ucgen, olcu: ana.oz.olcu })};
export default function olustur(secenek) { return modelKur(${JSON.stringify(m.id)}, secenek); }
`);
      const bilgi = { kaynaklar, olcu: ana.oz.olcu, ucgen: ana.oz.ucgen, parca: ana.oz.parca, glbBoyut: glb.veri.byteLength, geoOzet: gr.ozet, dokular: glb.dokular };
      yaz(path.join(hedef, "kaynak.json"), JSON.stringify(bilgi, null, 2) + "\n");
      kayit.surumler.push({ klasor: path.relative(KOK, hedef).split(path.sep).join("/"), kaynaklar: kaynaklar.map(x => x.repo), surum: kaynaklar.map(x => x.surum), geoOzet: gr.ozet, ucgen: ana.oz.ucgen, olcu: ana.oz.olcu, glbBoyut: glb.veri.byteLength });
    }
    const md = [`# ${m.ad}`, "", m.aciklama, "", `Kategori: ${KATEGORI[m.kategori] || m.kategori}`, ""];
    for (const s of kayit.surumler) {
      const kj = JSON.parse(fs.readFileSync(path.join(KOK, s.klasor, "kaynak.json"), "utf8"));
      md.push(`## ${s.klasor === kayit.klasor ? "Model" : "Sürüm: " + path.basename(s.klasor)}`, "", `- Dosyalar: \`${path.relative(klasor, path.join(KOK, s.klasor)) || "."}/model.glb\` (her motor), \`model.js\` (three.js, oyundaki hâli), \`kaynak.json\``,
        `- Ölçü (m): ${s.olcu.map(v => v.toFixed(2)).join(" x ")} · ${s.ucgen.toLocaleString("tr-TR")} üçgen · GLB ${(s.glbBoyut / 1048576).toFixed(2)} MB`);
      for (const x of kj.kaynaklar) {
        md.push(`- Kaynak: **${x.oyun}** (${x.repo}) ${x.surum}, commit \`${x.commit.slice(0, 7)}\` — \`${x.dosya}\``);
        for (const f of x.fonksiyonlar) md.push(`  - \`${f.ad}\`${f.link ? ` → [satır ${f.satir[0]}-${f.satir[1]}](${f.link})` : " (bulunamadı)"}`);
      }
      md.push("");
    }
    yaz(path.join(klasor, "README.md"), md.join("\n"));
    const o = eskiHarita.get(m.id);
    const eskiOz = o ? o.surumler.map(s => s.geoOzet).sort().join() : null, yeniOz = kayit.surumler.map(s => s.geoOzet).sort().join();
    (!o ? rapor.yeni : eskiOz !== yeniOz ? rapor.degisen : rapor.ayni).push(m.id);
    katalog.push(kayit);
    for (const s of surumler) s.g.traverse(n => n.geometry?.dispose?.());
    log(`model ${m.id}: ${kayit.surumler.length} sürüm`);
  }
  // Seçili güncellemede listede olmayanlar ve sabit (kaynak reposu olmayan) modeller eski kayıttan korunur
  const tum = [...eski.modeller.filter(m => (secili.length || m.sabit) && !katalog.some(k => k.id === m.id)), ...katalog];
  tum.sort((a, b) => (a.kategori + a.id).localeCompare(b.kategori + b.id, "tr"));
  const kaynakOzet = Object.fromEntries(kaynakAdlari.map(a => [a, { repo: AYAR.kaynaklar[a].repo, surum: kaynak[a].surum, commit: kaynak[a].commit, tarih: kaynak[a].tarih }]));
  yaz(path.join(KOK, "katalog.json"), JSON.stringify({ guncelleme: new Date().toISOString(), kaynaklar: kaynakOzet, modeller: tum }, null, 2) + "\n");
  // README'deki model listesi
  const rd = path.join(KOK, "README.md");
  if (fs.existsSync(rd)) {
    const liste = ["<!-- LISTE -->", "| Kategori | Model | Sürümler | Kaynak |", "|---|---|---|---|",
      ...tum.map(m => `| ${KATEGORI[m.kategori] || m.kategori} | [${m.ad}](${m.klasor}/) | ${m.surumler.length} | ${[...new Set(m.surumler.flatMap(s => s.kaynaklar))].join(", ")} |`), "<!-- /LISTE -->"].join("\n");
    fs.writeFileSync(rd, fs.readFileSync(rd, "utf8").replace(/<!-- LISTE -->[\s\S]*<!-- \/LISTE -->/, liste));
  }
  log("\nRAPOR " + JSON.stringify(rapor));
})().catch(e => { console.error(e); process.exit(1); });
