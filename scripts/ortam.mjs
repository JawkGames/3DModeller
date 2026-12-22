// Node'da oyun motorunun çalışabilmesi için tarayıcı ortamı (yalnız modelleri kurup GLB'ye dökmek için gerekenler).
// Görüntü yok: tuval (canvas) @napi-rs/canvas ile, WebGL hiç kullanılmaz.
import { createCanvas, Image as NImage, Canvas, ImageData as NImageData, Path2D as NPath2D } from "@napi-rs/canvas";
import { register } from "node:module";

register(new URL("./yukleyici.mjs", import.meta.url));      // CDN'deki three adresini yereldeki three paketine çevirir

const g = globalThis;
const sahteStil = () => new Proxy({}, { get: (t, k) => t[k] ?? "", set: (t, k, v) => (t[k] = v, true) });
function tuval(w = 300, h = 150) {
  const c = createCanvas(w, h);
  c.style = sahteStil();
  c.addEventListener = c.removeEventListener = () => {};
  c.toBlob = (cb, tur = "image/png") => cb(new Blob([c.toBuffer(tur === "image/jpeg" ? "image/jpeg" : "image/png")], { type: tur }));
  return c;
}
const sahteEleman = () => ({ style: sahteStil(), classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, appendChild() {}, remove() {},
  addEventListener() {}, removeEventListener() {}, setAttribute() {}, getAttribute: () => null, querySelector: () => null, querySelectorAll: () => [], children: [], dataset: {} });
g.window = g;
g.self = g;
g.document = {
  createElement: ad => (String(ad).toLowerCase() === "canvas" ? tuval() : sahteEleman()),
  createElementNS: (ns, ad) => (String(ad).toLowerCase() === "canvas" ? tuval() : sahteEleman()),
  getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
  addEventListener() {}, removeEventListener() {}, body: sahteEleman(), documentElement: sahteEleman(), head: sahteEleman(), fonts: { ready: Promise.resolve() }
};
g.location = new URL("http://localhost/index.html");
const depo = new Map();
g.localStorage = { getItem: k => (depo.has(k) ? depo.get(k) : null), setItem: (k, v) => depo.set(k, String(v)), removeItem: k => depo.delete(k), clear: () => depo.clear() };
g.sessionStorage = g.localStorage;
if (!g.navigator || !g.navigator.userAgent) Object.defineProperty(g, "navigator", { value: { userAgent: "Node", language: "tr", hardwareConcurrency: 8, maxTouchPoints: 0 }, configurable: true });
g.devicePixelRatio = 1;
g.innerWidth = 1280; g.innerHeight = 720;
g.addEventListener = g.removeEventListener = () => {};
g.matchMedia = () => ({ matches: false, addEventListener() {} });
g.requestAnimationFrame = () => 0; g.cancelAnimationFrame = () => {};
g.Image = NImage; g.ImageData = NImageData; g.Path2D = NPath2D;
g.HTMLImageElement = NImage; g.HTMLCanvasElement = Canvas; g.OffscreenCanvas = undefined; g.ImageBitmap = class {};
g.FileReader = class {
  readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); this.onload && this.onload(); }); }
  readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = "data:" + (b.type || "application/octet-stream") + ";base64," + Buffer.from(r).toString("base64"); this.onloadend && this.onloadend(); this.onload && this.onload(); }); }
};
export { tuval };
