// Kaynak oyunun motorunu arşive taşır: motor/<kaynak>/
//  • __motor.js : oyunun index.html'indeki ana betikten yalnız model kurmak için gereken bildirimler (şekil, malzeme, doku, palet…).
//    Hangi adlar alınacağı kaynaklar.json "motor.adlar"; bağımlılıkları kendiliğinden eklenir. Değiştirilecekler "motor.degistir".
//  • Oyunun ortak dosyaları (sekil.js, yuzey.js, cevre.js…) aynen kopyalanır (import ağacı izlenir).
//  • Model kuran oyun dosyaları (saklambac.js…) kopyalanır, dışa açma kancası eklenir (oyunun davranışı değişmez).
import fs from "node:fs";
import path from "node:path";
import * as acorn from "acorn";
import * as walk from "acorn-walk";

const AYAR = { ecmaVersion: "latest", sourceType: "module", allowHashBang: true };
const THREE_CDN = /^https:\/\/cdn\.jsdelivr\.net\/npm\/three@/;

// Bir düğümün içinde kullanılan (serbest olabilecek) adlar
function kullanilanAdlar(dugum) {
  const adlar = new Set();
  walk.fullAncestor(dugum, (n, _s, ata) => {
    if (n.type !== "Identifier") return;
    const ust = ata[ata.length - 2];
    if (ust) {
      if (ust.type === "MemberExpression" && ust.property === n && !ust.computed) return;
      if ((ust.type === "Property" || ust.type === "PropertyDefinition" || ust.type === "MethodDefinition") && ust.key === n && !ust.computed && !ust.shorthand) return;
      if ((ust.type === "LabeledStatement" || ust.type === "BreakStatement" || ust.type === "ContinueStatement") && ust.label === n) return;
    }
    adlar.add(n.name);
  });
  // İç bildirimler (parametre, yerel değişken, iç fonksiyon) üst düzey ad sayılmaz: yaklaşık kapsam ayrımı
  const yerel = new Set();
  const desen = d => {
    if (!d) return;
    if (d.type === "Identifier") yerel.add(d.name);
    else if (d.type === "ObjectPattern") d.properties.forEach(p => desen(p.type === "RestElement" ? p.argument : p.value));
    else if (d.type === "ArrayPattern") d.elements.forEach(desen);
    else if (d.type === "AssignmentPattern") desen(d.left);
    else if (d.type === "RestElement") desen(d.argument);
  };
  const ust = dugum.type === "VariableDeclaration" || dugum.type === "FunctionDeclaration" || dugum.type === "ClassDeclaration" ? dugum : null;
  walk.full(dugum, n => {
    if (n.type === "VariableDeclarator" && !(ust && ust.type === "VariableDeclaration" && ust.declarations.includes(n))) desen(n.id);
    if ((n.type === "FunctionDeclaration" || n.type === "FunctionExpression" || n.type === "ArrowFunctionExpression")) { n.params.forEach(desen); if (n.id && n !== ust) yerel.add(n.id.name); }
    if (n.type === "CatchClause") desen(n.param);
    if ((n.type === "ClassDeclaration" || n.type === "ClassExpression") && n.id && n !== ust) yerel.add(n.id.name);
  });
  for (const a of yerel) adlar.delete(a);
  return adlar;
}
function bildirilenAdlar(dugum) {
  const adlar = [];
  const desen = d => {
    if (!d) return;
    if (d.type === "Identifier") adlar.push(d.name);
    else if (d.type === "ObjectPattern") d.properties.forEach(p => desen(p.type === "RestElement" ? p.argument : p.value));
    else if (d.type === "ArrayPattern") d.elements.forEach(desen);
    else if (d.type === "AssignmentPattern") desen(d.left);
    else if (d.type === "RestElement") desen(d.argument);
  };
  if (dugum.type === "VariableDeclaration") dugum.declarations.forEach(d => desen(d.id));
  else if ((dugum.type === "FunctionDeclaration" || dugum.type === "ClassDeclaration") && dugum.id) adlar.push(dugum.id.name);
  else if (dugum.type === "ImportDeclaration") dugum.specifiers.forEach(s => adlar.push(s.local.name));
  return adlar;
}

export function anaBetik(html) {
  const m = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];
  if (!m.length) throw new Error("index.html içinde <script type=\"module\"> yok");
  return m.sort((a, b) => b[1].length - a[1].length)[0][1];
}

// index.html → __motor.js metni; dönen: { metin, iceAktarilan (yerel dosyalar), oAdlari (oyunun O nesnesindeki adlar) }
export function motorCikar(html, { adlar = [], degistir = {}, oNesnesi = "O" } = {}) {
  const kod = anaBetik(html);
  const agac = acorn.parse(kod, AYAR);
  const birimler = agac.body.map((d, i) => ({ i, d, adlar: bildirilenAdlar(d), kullan: kullanilanAdlar(d), kod: kod.slice(d.start, d.end) }));
  const sahip = new Map();
  for (const b of birimler) for (const a of b.adlar) sahip.set(a, b);
  // Oyunun O nesnesi: hangi adlar dışa açık (taslak O'da olmayanlar sahte değer alır)
  let oDugum = null;
  for (const b of birimler) if (b.d.type === "VariableDeclaration") for (const v of b.d.declarations) if (v.id.name === oNesnesi && v.init?.type === "ObjectExpression") oDugum = v.init;
  if (!oDugum) throw new Error("index.html içinde const " + oNesnesi + " = { … } bulunamadı");
  const oAdlari = oDugum.properties.filter(p => p.type === "Property" && !p.computed).map(p => p.key.name ?? p.key.value);

  const alinan = new Set(), birimSec = new Set(), kuyruk = [...adlar];
  const eksik = [];
  while (kuyruk.length) {
    const a = kuyruk.shift();
    if (alinan.has(a)) continue;
    alinan.add(a);
    if (a in degistir) continue;
    const b = sahip.get(a);
    if (!b) { if (adlar.includes(a)) eksik.push(a); continue; }
    if (birimSec.has(b)) continue;
    birimSec.add(b);
    if (b.d.type === "ImportDeclaration") continue;
    for (const k of b.kullan) if (sahip.has(k) && !alinan.has(k)) kuyruk.push(k);
  }
  // Seçilen adlara dokunan yan ifadeler (ör. doku.colorSpace = …, malzemeye gölgelendirici ekleme)
  for (const b of birimler) {
    if (!["ExpressionStatement", "ForOfStatement", "ForStatement", "ForInStatement", "BlockStatement", "IfStatement"].includes(b.d.type)) continue;
    const ust = [...b.kullan].filter(k => sahip.has(k));
    if (ust.length && ust.every(k => alinan.has(k) && !(k in degistir))) birimSec.add(b);      // değiştirilen ada dokunan yan ifade alınmaz
  }
  const iceAktarilan = [];
  const parcalar = [];
  for (const b of birimler) {
    if (!birimSec.has(b)) continue;
    if (b.d.type === "ImportDeclaration") {
      const gerek = b.d.specifiers.filter(s => alinan.has(s.local.name) && !(s.local.name in degistir));
      if (!gerek.length) continue;
      const kaynak = b.d.source.value;
      if (!THREE_CDN.test(kaynak) && kaynak.startsWith(".")) iceAktarilan.push(kaynak);
      const ns = gerek.find(s => s.type === "ImportNamespaceSpecifier"), vars = gerek.find(s => s.type === "ImportDefaultSpecifier");
      const adli = gerek.filter(s => s.type === "ImportSpecifier").map(s => (s.imported.name === s.local.name ? s.local.name : s.imported.name + " as " + s.local.name));
      const bas = [vars && vars.local.name, ns && "* as " + ns.local.name, adli.length && "{ " + adli.join(", ") + " }"].filter(Boolean).join(", ");
      parcalar.push(`import ${bas} from ${JSON.stringify(kaynak)};`);
      continue;
    }
    const degisen = b.adlar.filter(a => a in degistir);
    if (degisen.length && degisen.length === b.adlar.length) continue;
    parcalar.push(b.kod);
  }
  const degisimler = Object.entries(degistir).filter(([a]) => alinan.has(a)).map(([a, v]) => `const ${a} = ${v};      // arşiv: oyundaki ${a} yerine`);
  const ilkImport = parcalar.findIndex(s => !s.startsWith("import "));
  parcalar.splice(ilkImport < 0 ? parcalar.length : ilkImport, 0, ...degisimler);
  // O nesnesinin bağımlılıkları alınmış olan özellikleri (kısa yazım veya ifade) aynen
  const oOzellik = [];
  for (const p of oDugum.properties) {
    if (p.type !== "Property" || p.computed || p.kind !== "init") continue;
    const k = kullanilanAdlar(p.value);
    const ust = [...k].filter(a => sahip.has(a) || a in degistir);
    if (ust.length && ust.every(a => alinan.has(a))) oOzellik.push(kod.slice(p.start, p.end));
  }
  const disa = [...alinan].filter(a => sahip.has(a) || a in degistir);
  const metin = "// Arşiv motoru: oyunun index.html ana betiğinden kendiliğinden çıkarıldı (scripts/motor.mjs). Elle düzenleme: güncellemede silinir.\n" +
    parcalar.join("\n") + `\n\nexport const MOTOR = { ${disa.join(", ")} };\nexport const O_PARCA = { ${oOzellik.join(", ")} };\nexport const O_ADLARI = ${JSON.stringify(oAdlari)};\n`;
  return { metin, iceAktarilan, oAdlari, eksik };
}

// Göreli import ağacını izleyip dosyaları hedefe kopyala
export function agacKopyala(kokDizin, baslangic, hedef, yamalar = {}) {
  const gorulen = new Set();
  const kuyruk = baslangic.map(d => path.normalize(d));
  while (kuyruk.length) {
    const goreli = kuyruk.shift();
    if (gorulen.has(goreli)) continue;
    gorulen.add(goreli);
    const kaynak = path.join(kokDizin, goreli);
    let kod = fs.readFileSync(kaynak, "utf8");
    try {
      const agac = acorn.parse(kod, AYAR);
      const ekle = s => { if (typeof s === "string" && s.startsWith(".")) kuyruk.push(path.normalize(path.join(path.dirname(goreli), s))); };
      walk.full(agac, n => {
        if (n.type === "ImportDeclaration" || n.type === "ExportNamedDeclaration" || n.type === "ExportAllDeclaration") ekle(n.source?.value);
        if (n.type === "ImportExpression" && n.source.type === "Literal") ekle(n.source.value);
      });
    } catch (e) { throw new Error(goreli + " okunamadı: " + e.message); }
    if (yamalar[goreli]) kod = yamalar[goreli](kod);
    const yeni = path.join(hedef, goreli);
    fs.mkdirSync(path.dirname(yeni), { recursive: true });
    fs.writeFileSync(yeni, kod);
  }
  return [...gorulen];
}

// Oyun dosyasının "export default function x(O) {…}" gövdesinin başına kanca: iç fonksiyonlar ve değişkenler O.__ic[dosya]'dan erişilir
export function kancaEkle(kod, dosyaAdi) {
  const agac = acorn.parse(kod, AYAR);
  const ed = agac.body.find(d => d.type === "ExportDefaultDeclaration");
  const f = ed && (ed.declaration.type === "FunctionDeclaration" || ed.declaration.type === "FunctionExpression" || ed.declaration.type === "ArrowFunctionExpression") ? ed.declaration : null;
  if (!f || f.body.type !== "BlockStatement") throw new Error(dosyaAdi + ": export default function bulunamadı");
  const oAd = f.params[0]?.type === "Identifier" ? f.params[0].name : null;
  if (!oAd) throw new Error(dosyaAdi + ": fonksiyonun ilk parametresi (O) yok");
  const fonk = [], degisken = [];
  for (const d of f.body.body) {
    if (d.type === "FunctionDeclaration" && d.id) fonk.push(d.id.name);
    else if (d.type === "VariableDeclaration") for (const a of bildirilenAdlar(d)) degisken.push([a, d.kind !== "const"]);
  }
  const D = degisken.map(([a, yaz]) => `get ${a}() { return ${a}; }` + (yaz ? `, set ${a}(v) { ${a} = v; }` : "")).join(", ");
  const kanca = `\n  /* arşiv kancası (3DModeller): iç parçaları modele dökmek için */ if (${oAd} && ${oAd}.__ic) ${oAd}.__ic[${JSON.stringify(dosyaAdi)}] = { F: { ${fonk.join(", ")} }, D: { ${D} } };\n`;
  const yer = f.body.start + 1;
  return { kod: kod.slice(0, yer) + kanca + kod.slice(yer), fonk, degisken: degisken.map(x => x[0]) };
}
