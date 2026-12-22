// 3DModeller ortak çekirdek: bir kaynak oyunun motoruyla (motor/<kaynak>/) arşivdeki bir modeli kurar ve THREE.Group döndürür.
// Tarayıcıda da Node'da da aynı kod çalışır. Oyunun O nesnesinde olup modele gerekmeyen şeyler (ses, kamera, yazı…) zararsız sahte değer alır.
export function cekirdek({ THREE, MOTOR, O_PARCA, O_ADLARI, hazirla, DOSYALAR, TARIF, KOVALAR }) {
  const erisilen = new Set();
  const sahte = (() => {
    const f = function () { return p; };
    const p = new Proxy(f, {
      get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : k === Symbol.iterator ? function* () {} : k === "length" ? 0 : p),
      apply: () => p, construct: () => p, set: () => true
    });
    return p;
  })();
  let O = null;
  function motorAl() {
    if (O) return O;
    const t = { ...MOTOR, ...O_PARCA, THREE, __ic: {} };
    t.sahne = new THREE.Scene();
    O = new Proxy(t, {
      get(h, k) {
        if (k in h) return h[k];
        if (typeof k === "string" && O_ADLARI.includes(k)) { erisilen.add(k); return sahte; }
        return undefined;
      }
    });
    if (hazirla) hazirla(O);
    return O;
  }
  const yol = (o, y) => y.split(".").reduce((a, k) => (a == null ? a : a[k]), o);

  function modelKur(id, secenek = {}) {
    const tarif = TARIF[id];
    if (!tarif) throw new Error("Bu kaynakta model yok: " + id);
    const O = motorAl();
    let ic = { F: {}, D: {} }, oyun = null;
    if (tarif.dosya) {
      oyun = DOSYALAR[tarif.dosya](O);      // her modelde oyunun yapıcısı baştan çalışır: iç durum (rastgele sıra, listeler) temiz başlar
      ic = O.__ic[tarif.dosya] || ic;
    }
    const grup = new THREE.Group();
    try { if ("grup" in ic.D) ic.D.grup = grup; } catch (e) {}
    const kovalar = KOVALAR[tarif.kovalar] || {};
    const B = Object.fromEntries(Object.keys(kovalar).map(k => [k, []]));
    const sonuc = tarif.kur({ F: ic.F, D: ic.D, B, O, R: O.R, THREE, oyun, grup, PI: Math.PI });
    let kok = sonuc && sonuc.isObject3D ? sonuc : grup;
    for (const [kova, malzemeYolu] of Object.entries(kovalar)) {
      if (!B[kova].length) continue;
      const m = new THREE.Mesh(O.birlestir(B[kova]), yol(O, malzemeYolu));
      m.name = kova; m.castShadow = !/cam|parlak|kaba/.test(kova); m.receiveShadow = true;
      kok.add(m);
    }
    kok.removeFromParent();
    const gizli = []; kok.traverse(n => { if (n !== kok && n.visible === false) gizli.push(n); });
    for (const n of gizli) n.removeFromParent();
    const dis = new THREE.Group(); dis.name = id;
    dis.add(kok);
    if (tarif.ortala !== false) {
      kok.position.set(0, 0, 0); kok.updateMatrixWorld(true);
      const k = new THREE.Box3().setFromObject(kok), m = k.getCenter(new THREE.Vector3());
      kok.position.set(-m.x, -k.min.y, -m.z);
    }
    if (secenek.golge === false) dis.traverse(n => { n.castShadow = n.receiveShadow = false; });
    dis.userData.arsiv = { id, kaynak: tarif.kaynak };
    return dis;
  }
  modelKur.erisilen = erisilen;
  modelKur.motor = motorAl;
  return modelKur;
}
