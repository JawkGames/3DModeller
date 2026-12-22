// Oyun dosyaları three'yi CDN adresinden alır; Node'da aynı sürümü yereldeki paketten verir.
export async function resolve(adres, ctx, sonraki) {
  if (/^https:\/\/cdn\.jsdelivr\.net\/npm\/three@[^/]+\/build\/three\.module(\.min)?\.js$/.test(adres)) return sonraki("three", ctx);
  const ek = adres.match(/^https:\/\/cdn\.jsdelivr\.net\/npm\/three@[^/]+\/examples\/jsm\/(.+)$/);
  if (ek) return sonraki("three/examples/jsm/" + ek[1], ctx);
  return sonraki(adres, ctx);
}
