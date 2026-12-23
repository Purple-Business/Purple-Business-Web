import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { FEATURED, GROWING_SLOTS } from "./businessCityData";

const BLOCK = 8.8;
const LOT = 1.6;
const FLOOR = 0.55;
const PLATE_TOP = 0.12;
const PURPLE = "#7A60E2";
const LILAC = "#A78BFA";
const FONT = 'Gilroy, "Segoe UI", system-ui, sans-serif';
const ROAD = "#8F89A8";
const SIDEWALK = "#F3E6D6";
const CURB = "#E1CDB8";
const GRASS = "#9CCB6C";
const SKY = "#EFEAF8";
const CAM_TARGET = [2.2, 0.5, 2.4];
const CAM_START = [17.2, 19.5, 20.6];
const BASE_DIST = Math.hypot(
  CAM_START[0] - CAM_TARGET[0],
  CAM_START[1] - CAM_TARGET[1],
  CAM_START[2] - CAM_TARGET[2]
);
const FACE_ROT = 0.7;
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const ONE = new THREE.Vector3(1, 1, 1);
const IDENT_Q = new THREE.Quaternion();
const _v = new THREE.Vector3();

// Your plot: front corner block, closest to the camera.
const YOUR_PLOT_GRID = [1, 1, -1, -1];
const YOUR_STYLES = {
  shop: { floors: 2, groundH: 1.05, w: 2.2, d: 2.0, awning: true },
  studio: { floors: 3, groundH: 1.0, w: 2.1, d: 2.0, awning: false },
  tower: { floors: 5, groundH: 0.95, w: 2.0, d: 2.0, awning: false },
};
const PHOTO_W = 1.66;
const PHOTO_H = 0.72;
const PHOTO_ASPECT = PHOTO_W / PHOTO_H;
const SIGN_W = 2.5;
const SIGN_H = 0.84;
const MULBERRY = 0x6d2b79f5;

const worldPos = (gx, gz, lx, lz) => [gx * BLOCK + lx * LOT, gz * BLOCK + lz * LOT];
const yourPlotPos = () => worldPos(...YOUR_PLOT_GRID);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + MULBERRY) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeTexture(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function instanced(group, geom, mat, matrices) {
  if (!matrices.length) return null;
  const mesh = new THREE.InstancedMesh(geom, mat, matrices.length);
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  group.add(mesh);
  return mesh;
}

function instancedColored(group, geom, mat, items) {
  if (!items.length) return null;
  const mesh = new THREE.InstancedMesh(geom, mat, items.length);
  items.forEach((it, i) => {
    mesh.setMatrixAt(i, it.m);
    mesh.setColorAt(i, it.c);
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.frustumCulled = false;
  group.add(mesh);
  return mesh;
}

const FACADES = [
  { base: "#F6E4CF", win: "#FFD98E" },
  { base: "#F4C8D2", win: "#FFDFA0" },
  { base: "#CFE8D8", win: "#FFE2A6" },
  { base: "#CDDFF5", win: "#FFE9B5" },
  { base: "#E1D4F7", win: "#FFDD9C" },
];
const ROOFS = ["#F6EBDD", "#F3E0E4", "#DDEFE5", "#DEE9F8", "#EAE3FA"];
const AWNING_COLORS = ["#4E8A63", "#4F6FCB", "#E07E9E", "#7A60E2", "#D9973F", "#3F8FA6"];
const GOODS = [
  ["#F29BB0", "#F7CF6E", "#A9CDEE", "#B79CF5", "#8FD0A8"],
  ["#F7CF6E", "#B79CF5", "#F29BB0", "#8FD0A8", "#A9CDEE"],
  ["#A9CDEE", "#F29BB0", "#8FD0A8", "#F7CF6E", "#B79CF5"],
];
const FLOWER_COLORS = ["#F29BBF", "#C3AEF7", "#F7D56B", "#FFF3DC"];

function drawWindow(ctx, x, y, w, h, fill) {
  roundRect(ctx, x, y, w, h, 9);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  roundRect(ctx, x + 4, y + 4, w - 8, h - 8, 5);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(x + w / 2 - 1.5, y + 4, 3, h - 8);
  ctx.fillRect(x + 4, y + h * 0.44, w - 8, 3);
  ctx.fillRect(x - 3, y + h - 1, w + 6, 5);
}

function makeSignTexture(biz) {
  return makeTexture(960, 320, (ctx, W, H) => {
    roundRect(ctx, 14, 22, W - 28, H - 44, 58);
    ctx.fillStyle = "#FFFDF8";
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#E9DCCB";
    ctx.stroke();

    roundRect(ctx, W / 2 - 44, 46, 88, 12, 6);
    ctx.fillStyle = PURPLE;
    ctx.fill();

    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    let size = 100;
    ctx.font = `700 ${size}px ${FONT}`;
    while (ctx.measureText(biz.name).width > W - 150 && size > 46) {
      size -= 4;
      ctx.font = `700 ${size}px ${FONT}`;
    }
    ctx.fillStyle = "#2B2440";
    ctx.fillText(biz.name, W / 2, 170);

    let sub = `${biz.city.toUpperCase()} · ${biz.category.toUpperCase()}`;
    let subSize = 32;
    ctx.font = `700 ${subSize}px ${FONT}`;
    while (ctx.measureText(sub).width > W - 160 && subSize > 20) {
      subSize -= 2;
      ctx.font = `700 ${subSize}px ${FONT}`;
    }
    ctx.fillStyle = "#8B7FA6";
    ctx.fillText(sub, W / 2, 224);

    ctx.textAlign = "left";
    ctx.fillStyle = PURPLE;
    ctx.font = `700 28px ${FONT}`;
    ctx.fillText(`purple.in/${biz.handle}`, 70, 278);

    ctx.textAlign = "right";
    ctx.fillStyle = "#D98A2B";
    ctx.font = `700 28px ${FONT}`;
    const rating = typeof biz.rating === "number" ? `★ ${biz.rating.toFixed(1)}` : `★ ${biz.rating}`;
    ctx.fillText(rating, W - 70, 278);
  });
}

function makeStorefrontTexture(variant, label) {
  return makeTexture(512, 224, (ctx, W, H) => {
    ctx.fillStyle = "#FFE8BA";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.fillRect(0, 0, W, 44);

    const goods = GOODS[variant % GOODS.length];
    [86, 130].forEach((sy, k) => {
      ctx.fillStyle = "#E3BF8F";
      ctx.fillRect(18, sy, 356, 6);
      for (let i = 0; i < 9; i++) {
        const gx = 26 + i * 39;
        const gh = 18 + ((i * 7 + variant * 5 + k * 3) % 14);
        ctx.fillStyle = goods[(i + k) % goods.length];
        roundRect(ctx, gx, sy - gh, 24, gh, 4);
        ctx.fill();
      }
    });

    ctx.fillStyle = "#EBCB9B";
    ctx.fillRect(12, 166, 366, 44);
    ctx.fillStyle = "#DDB783";
    ctx.fillRect(12, 166, 366, 8);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = goods[(i + 2) % goods.length];
      roundRect(ctx, 34 + i * 66, 148, 30, 20, 5);
      ctx.fill();
    }

    ctx.fillStyle = "#C08C5C";
    roundRect(ctx, 404, 30, 88, 182, 10);
    ctx.fill();
    ctx.fillStyle = "#FFE2A6";
    roundRect(ctx, 416, 46, 64, 84, 8);
    ctx.fill();
    ctx.fillStyle = "#8E5F3D";
    ctx.fillRect(448, 142, 5, 28);

    ctx.strokeStyle = "#FFFBF2";
    ctx.lineWidth = 14;
    roundRect(ctx, 7, 7, W - 14, H - 14, 16);
    ctx.stroke();

    if (label) {
      roundRect(ctx, W / 2 - 196, 14, 392, 46, 23);
      ctx.fillStyle = "rgba(255, 253, 248, 0.95)";
      ctx.fill();
      ctx.fillStyle = PURPLE;
      ctx.font = `700 24px ${FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, W / 2, 38);
    }
  });
}

let cachedAssets = null;

function getAssets() {
  if (cachedAssets) return cachedAssets;

  const facades = FACADES.map(({ base, win }) =>
    makeTexture(128, 64, (ctx) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, 128, 64);
      drawWindow(ctx, 18, 9, 38, 46, win);
      drawWindow(ctx, 72, 9, 38, 46, win);
    })
  );
  facades.forEach((tex) => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  });

  const tint = makeTexture(128, 64, (ctx) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, 128, 64);
    drawWindow(ctx, 18, 9, 38, 46, "#7C7494");
    drawWindow(ctx, 72, 9, 38, 46, "#FFF0CC");
  });
  tint.wrapS = tint.wrapT = THREE.RepeatWrapping;

  const awnings = AWNING_COLORS.map((color) =>
    makeTexture(128, 64, (ctx, W, H) => {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? color : "#FFF7EC";
        ctx.fillRect((i * W) / 8, 0, W / 8 + 1, H);
      }
    })
  );

  const tile = (size, rx, ry, draw) => {
    const tex = makeTexture(size, size, draw);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.anisotropy = 8;
    return tex;
  };
  const bricks = (rx, ry) =>
    tile(256, rx, ry, (ctx, W, H) => {
      ctx.fillStyle = SIDEWALK;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(196,158,128,0.45)";
      ctx.lineWidth = 2;
      const rows = 8;
      const bh = H / rows;
      const bw = W / 4;
      for (let r = 0; r < rows; r++) {
        const y = r * bh;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
        const off = r % 2 ? bw / 2 : 0;
        for (let x = off; x <= W + 1; x += bw) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + bh);
          ctx.stroke();
        }
      }
    });
  const grass = (rx, ry) =>
    tile(256, rx, ry, (ctx, W, H) => {
      ctx.fillStyle = GRASS;
      ctx.fillRect(0, 0, W, H);
      const r = mulberry32(7711);
      for (let i = 0; i < 280; i++) {
        const s = 2 + r() * 4;
        ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.10)" : "rgba(72,120,54,0.16)";
        roundRect(ctx, r() * W, r() * H, s, s, s / 2);
        ctx.fill();
      }
    });
  const road = tile(256, 22, 22, (ctx, W, H) => {
    ctx.fillStyle = ROAD;
    ctx.fillRect(0, 0, W, H);
    const r = mulberry32(5151);
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(43,36,64,0.09)";
      ctx.fillRect(r() * W, r() * H, 2 + r() * 3, 2 + r() * 3);
    }
  });
  const shadow = makeTexture(128, 128, (ctx, W, H) => {
    const g = ctx.createRadialGradient(W / 2, H / 2, 6, W / 2, H / 2, W / 2);
    g.addColorStop(0, "rgba(43,36,64,0.38)");
    g.addColorStop(0.6, "rgba(43,36,64,0.17)");
    g.addColorStop(1, "rgba(43,36,64,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  });
  shadow.wrapS = shadow.wrapT = THREE.ClampToEdgeWrapping;

  const shopfronts = [0, 1, 2].map((v) => makeStorefrontTexture(v));
  const blankPhoto = makeStorefrontTexture(0, "YOUR STOREFRONT · ADD PHOTO");
  const plotTex = makeTexture(512, 512, (ctx, W, H) => {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = PURPLE;
    ctx.lineWidth = 16;
    ctx.setLineDash([46, 30]);
    ctx.lineCap = "round";
    roundRect(ctx, 26, 26, W - 52, H - 52, 34);
    ctx.stroke();
  });
  plotTex.wrapS = plotTex.wrapT = THREE.ClampToEdgeWrapping;

  cachedAssets = {
    facades,
    tint,
    awnings,
    shopfronts,
    blankPhoto,
    plotTex,
    textures: { bricks, grass, road, shadow },
    signs: new Map(),
    zones: new Map(),
  };
  return cachedAssets;
}

function getSign(biz) {
  const assets = getAssets();
  let tex = assets.signs.get(biz.id);
  if (!tex) {
    tex = makeSignTexture(biz);
    assets.signs.set(biz.id, tex);
  }
  return tex;
}

function getZoneTexture(zone) {
  const assets = getAssets();
  let tex = assets.zones.get(zone);
  if (tex) return tex;
  tex = makeTexture(640, 200, (ctx, W, H) => {
    roundRect(ctx, 8, 8, W - 16, H - 16, 34);
    ctx.fillStyle = "#FFFDF8";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#E9DCCB";
    ctx.stroke();
    ctx.save();
    ctx.translate(74, H / 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = PURPLE;
    ctx.fillRect(-20, -20, 40, 40);
    ctx.restore();
    ctx.fillStyle = "#2B2440";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const text = zone.toUpperCase();
    let size = 64;
    ctx.font = `700 ${size}px ${FONT}`;
    while (ctx.measureText(text).width > 480 && size > 34) {
      size -= 4;
      ctx.font = `700 ${size}px ${FONT}`;
    }
    ctx.fillText(text, 122, H / 2 + 4);
  });
  assets.zones.set(zone, tex);
  return tex;
}

// One window tile is 1 unit wide and one floor (0.55) tall on the side faces.
// Roof and bottom faces sample a plain pixel so they show the base colour.
function makeBuildingBox(w, h, d) {
  const geom = new THREE.BoxGeometry(w, h, d);
  const uv = geom.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const face = Math.floor(i / 4);
    if (face === 0 || face === 1) uv.setXY(i, uv.getX(i) * d, uv.getY(i) * (h / FLOOR));
    else if (face === 4 || face === 5) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * (h / FLOOR));
    else uv.setXY(i, 6 / 128, 1 - 6 / 64);
  }
  uv.needsUpdate = true;
  return geom;
}

function usePhotoTexture(url) {
  const [tex, setTex] = useState(null);
  useEffect(() => {
    if (!url) {
      setTex(null);
      return undefined;
    }
    let alive = true;
    let loaded = null;
    new THREE.TextureLoader().load(
      url,
      (t) => {
        if (!alive) {
          t.dispose();
          return;
        }
        t.colorSpace = THREE.SRGBColorSpace;
        t.wrapS = THREE.ClampToEdgeWrapping;
        t.wrapT = THREE.ClampToEdgeWrapping;
        loaded = t;
        setTex(t);
      },
      undefined,
      () => {
        if (alive) setTex(null);
      }
    );
    return () => {
      alive = false;
      if (loaded) loaded.dispose();
    };
  }, [url]);
  return tex;
}

// Cover-fit the photo into a face of the given aspect, without reloading it.
function fitPhoto(tex, targetAspect) {
  if (!tex) return null;
  const img = tex.image;
  const aspect = img && img.width && img.height ? img.width / img.height : targetAspect;
  if (aspect > targetAspect) {
    const r = targetAspect / aspect;
    tex.repeat.set(r, 1);
    tex.offset.set((1 - r) / 2, 0);
  } else {
    const r = aspect / targetAspect;
    tex.repeat.set(1, r);
    tex.offset.set(0, (1 - r) / 2);
  }
  return tex;
}

function useGround() {
  return useMemo(() => {
    const g = new THREE.Group();
    const tex = getAssets().textures;

    const terrain = new THREE.Mesh(
      new THREE.BoxGeometry(64, 0.5, 64),
      new THREE.MeshStandardMaterial({ map: tex.road, roughness: 1 })
    );
    terrain.position.y = -0.25;
    g.add(terrain);

    const plateGeo = new THREE.BoxGeometry(6.4, 0.12, 6.4);
    const plateMat = new THREE.MeshStandardMaterial({ map: tex.bricks(5, 5), roughness: 0.95 });
    const curbGeo = new THREE.BoxGeometry(6.8, 0.08, 6.8);
    const curbMat = new THREE.MeshStandardMaterial({ color: CURB, roughness: 0.95 });
    const lawnGeo = new THREE.BoxGeometry(5.5, 0.04, 5.5);
    const lawnMat = new THREE.MeshStandardMaterial({ map: tex.grass(4, 4), roughness: 1 });

    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        if (gx === 0 && gz === 0) continue;
        const cx = gx * BLOCK;
        const cz = gz * BLOCK;
        const curb = new THREE.Mesh(curbGeo, curbMat);
        curb.position.set(cx, 0.04, cz);
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.set(cx, 0.06, cz);
        const lawn = new THREE.Mesh(lawnGeo, lawnMat);
        lawn.position.set(cx, 0.13, cz);
        g.add(curb, plate, lawn);
      }
    }

    // Centre park
    const parkBase = new THREE.Mesh(
      new THREE.CylinderGeometry(4.15, 4.15, 0.12, 56),
      new THREE.MeshStandardMaterial({ map: tex.bricks(7, 7), roughness: 0.95 })
    );
    parkBase.position.y = 0.06;
    const parkCurb = new THREE.Mesh(
      new THREE.CylinderGeometry(4.35, 4.35, 0.08, 56),
      new THREE.MeshStandardMaterial({ color: CURB, roughness: 0.95 })
    );
    parkCurb.position.y = 0.04;
    const parkLawn = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8, 3.8, 0.05, 56),
      new THREE.MeshStandardMaterial({ map: tex.grass(5, 5), roughness: 1 })
    );
    parkLawn.position.y = 0.135;
    g.add(parkCurb, parkBase, parkLawn);

    const pathMat = new THREE.MeshStandardMaterial({ color: SIDEWALK, roughness: 0.95 });
    const pathA = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.02, 0.6), pathMat);
    pathA.position.y = 0.167;
    const pathB = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 7.5), pathMat);
    pathB.position.y = 0.167;
    g.add(pathA, pathB);

    const fountainMat = new THREE.MeshStandardMaterial({ color: "#F6EBDD", roughness: 0.85 });
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.3, 32), fountainMat);
    basin.position.y = 0.31;
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.82, 0.05, 32),
      new THREE.MeshStandardMaterial({ color: "#A6D9EF", roughness: 0.3 })
    );
    water.position.y = 0.47;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.55, 16), fountainMat);
    pillar.position.y = 0.78;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.22, 0.1, 20), fountainMat);
    bowl.position.y = 1.03;
    const spray = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 14, 10),
      new THREE.MeshBasicMaterial({ color: "#D6EEF9", toneMapped: false })
    );
    spray.position.y = 1.2;
    g.add(basin, water, pillar, bowl, spray);

    // Road dashes
    const dashMatrices = [];
    const lines = [-13.2, -4.4, 4.4, 13.2];
    for (const l of lines) {
      for (let p = -22; p <= 22; p += 1.7) {
        let nearCross = false;
        for (const m of lines) {
          if (Math.abs(p - m) < 2.2) nearCross = true;
        }
        if (nearCross) continue;
        dashMatrices.push(new THREE.Matrix4().makeTranslation(l, 0.012, p));
        dashMatrices.push(
          new THREE.Matrix4().compose(new THREE.Vector3(p, 0.012, l), new THREE.Quaternion().setFromAxisAngle(Y_AXIS, Math.PI / 2), ONE)
        );
      }
    }
    instanced(
      g,
      new THREE.BoxGeometry(0.09, 0.01, 0.66),
      new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false }),
      dashMatrices
    );

    // Zebra crossings around each intersection
    const zebraLong = [];
    const zebraShort = [];
    for (const l of lines) {
      for (const m of lines) {
        for (const s of [-2.3, 2.3]) {
          for (let k = -2; k <= 2; k++) {
            zebraLong.push(new THREE.Matrix4().makeTranslation(l, 0.014, m + s + k * 0.3));
            zebraShort.push(
              new THREE.Matrix4().compose(
                new THREE.Vector3(l + s + k * 0.3, 0.014, m),
                new THREE.Quaternion().setFromAxisAngle(Y_AXIS, Math.PI / 2),
                ONE
              )
            );
          }
        }
      }
    }
    const zebraMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.9, toneMapped: false });
    instanced(g, new THREE.BoxGeometry(0.13, 0.01, 1.7), zebraMat, zebraLong);
    instanced(g, new THREE.BoxGeometry(0.13, 0.01, 1.7), zebraMat, zebraShort);

    return g;
  }, []);
}

function useProps() {
  return useMemo(() => {
    const g = new THREE.Group();
    const rng = mulberry32(24681357);
    const qy = (a) => new THREE.Quaternion().setFromAxisAngle(Y_AXIS, a);

    const trunks = [];
    const canopies = [];
    const canopiesDark = [];
    const treeShadows = [];
    const peopleBodies = [];
    const peopleHeads = [];
    const lampPosts = [];
    const lampHeads = [];
    const flowerBuckets = FLOWER_COLORS.map(() => []);

    const addTree = (x, z, scale = 1) => {
      const s = scale * (0.85 + rng() * 0.3);
      trunks.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.12 + 0.25 * s, z), IDENT_Q, new THREE.Vector3(s, s, s)));
      const dark = rng() < 0.45;
      const main = dark ? canopiesDark : canopies;
      const other = dark ? canopies : canopiesDark;
      main.push(
        new THREE.Matrix4().compose(new THREE.Vector3(x, 0.12 + 0.66 * s, z), qy(rng() * 3), new THREE.Vector3(s, s * 1.05, s))
      );
      other.push(
        new THREE.Matrix4().compose(
          new THREE.Vector3(x + 0.19 * s, 0.12 + 0.5 * s, z + 0.14 * s),
          IDENT_Q,
          new THREE.Vector3(s * 0.62, s * 0.62, s * 0.62)
        )
      );
      main.push(
        new THREE.Matrix4().compose(
          new THREE.Vector3(x - 0.17 * s, 0.12 + 0.5 * s, z - 0.13 * s),
          IDENT_Q,
          new THREE.Vector3(s * 0.56, s * 0.56, s * 0.56)
        )
      );
      treeShadows.push(
        new THREE.Matrix4().compose(
          new THREE.Vector3(x + 0.16 * s, 0.162, z + 0.12 * s),
          IDENT_Q,
          new THREE.Vector3(s * 1.25, 1, s * 1.25)
        )
      );
    };
    const addLamp = (x, z) => {
      lampPosts.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.12 + 0.7, z), IDENT_Q, ONE));
      lampHeads.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.12 + 1.46, z), IDENT_Q, ONE));
    };
    const addFlower = (x, z, y) => {
      const s = 0.85 + rng() * 0.45;
      const bucket = Math.floor(rng() * flowerBuckets.length) % flowerBuckets.length;
      flowerBuckets[bucket].push(
        new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), IDENT_Q, new THREE.Vector3(s, s, s))
      );
    };

    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        if (gx === 0 && gz === 0) continue;
        const cx = gx * BLOCK;
        const cz = gz * BLOCK;
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) addTree(cx + sx * 3.02, cz + sz * 3.02);
        }
        if ((gx + gz) % 2 === 0) {
          addLamp(cx + 3.02, cz);
          addLamp(cx, cz + 3.02);
        } else {
          addLamp(cx - 3.02, cz);
          addLamp(cx, cz - 3.02);
        }
        for (const [fx, fz] of [[2.5, -2.5], [-2.5, 2.5]]) {
          for (let i = 0; i < 4; i++) {
            addFlower(cx + fx + (rng() - 0.5) * 0.55, cz + fz + (rng() - 0.5) * 0.55, 0.19);
          }
        }
      }
    }

    // Park trees and flowers
    [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].forEach((a) => {
      addTree(Math.sin(a) * 2.95, Math.cos(a) * 2.95, 1.05);
    });
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      addFlower(Math.sin(a) * 3.45, Math.cos(a) * 3.45, 0.19);
    }

    instanced(
      g,
      new THREE.CylinderGeometry(0.07, 0.1, 0.5, 7),
      new THREE.MeshStandardMaterial({ color: "#9A6644", roughness: 0.9 }),
      trunks
    );
    instanced(
      g,
      new THREE.IcosahedronGeometry(0.38, 1),
      new THREE.MeshStandardMaterial({ color: "#86C468", roughness: 0.95 }),
      canopies
    );
    instanced(
      g,
      new THREE.IcosahedronGeometry(0.38, 1),
      new THREE.MeshStandardMaterial({ color: "#6DAE5A", roughness: 0.95 }),
      canopiesDark
    );
    const shadowGeoProps = new THREE.PlaneGeometry(1, 1);
    shadowGeoProps.rotateX(-Math.PI / 2);
    instanced(
      g,
      shadowGeoProps,
      new THREE.MeshBasicMaterial({
        map: getAssets().textures.shadow,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
      treeShadows
    );
    instanced(
      g,
      new THREE.CylinderGeometry(0.028, 0.036, 1.4, 6),
      new THREE.MeshStandardMaterial({ color: "#5E5878", roughness: 0.8 }),
      lampPosts
    );
    instanced(
      g,
      new THREE.SphereGeometry(0.1, 10, 8),
      new THREE.MeshBasicMaterial({ color: "#FFE39A", toneMapped: false }),
      lampHeads
    );
    flowerBuckets.forEach((matrices, i) => {
      instanced(
        g,
        new THREE.SphereGeometry(0.07, 8, 6),
        new THREE.MeshStandardMaterial({ color: FLOWER_COLORS[i], roughness: 0.85 }),
        matrices
      );
    });

    // Benches around the park
    const woodMat = new THREE.MeshStandardMaterial({ color: "#D29B63", roughness: 0.9 });
    const metalMat = new THREE.MeshStandardMaterial({ color: "#5E5878", roughness: 0.8 });
    const seatGeo = new THREE.BoxGeometry(0.9, 0.07, 0.3);
    const backGeo = new THREE.BoxGeometry(0.9, 0.24, 0.06);
    const legGeo = new THREE.BoxGeometry(0.07, 0.32, 0.28);
    [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].forEach((a) => {
      const b = new THREE.Group();
      const seat = new THREE.Mesh(seatGeo, woodMat);
      seat.position.y = 0.33;
      const back = new THREE.Mesh(backGeo, woodMat);
      back.position.set(0, 0.5, -0.13);
      const l1 = new THREE.Mesh(legGeo, metalMat);
      l1.position.set(-0.34, 0.16, 0);
      const l2 = new THREE.Mesh(legGeo, metalMat);
      l2.position.set(0.34, 0.16, 0);
      b.add(seat, back, l1, l2);
      b.position.set(Math.sin(a) * 2.55, 0.16, Math.cos(a) * 2.55);
      b.rotation.y = a + Math.PI;
      g.add(b);
    });

    // Parked cars
    const tyreMat = new THREE.MeshStandardMaterial({ color: "#3F3952", roughness: 0.9 });
    const glassMat = new THREE.MeshStandardMaterial({ color: "#FFF6E6", roughness: 0.4 });
    const wheelGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.06, 12);
    const addCar = (x, z, rotY, color) => {
      const c = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.2, 0.38), bodyMat);
      body.position.y = 0.18;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.17, 0.33), glassMat);
      cabin.position.set(-0.03, 0.35, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.05, 0.35), bodyMat);
      roof.position.set(-0.03, 0.44, 0);
      c.add(body, cabin, roof);
      [[-0.24, 0.19], [0.24, 0.19], [-0.24, -0.19], [0.24, -0.19]].forEach(([wx, wz]) => {
        const w = new THREE.Mesh(wheelGeo, tyreMat);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.075, wz);
        c.add(w);
      });
      c.position.set(x, 0.03, z);
      c.rotation.y = rotY;
      g.add(c);
    };
    addCar(4.4, -0.2, 0, "#B9A2EE");
    addCar(4.4, 9.9, 0, "#F5E8D8");
    addCar(-4.4, -8.6, 0, "#F2B8C6");
    addCar(0.2, 4.4, Math.PI / 2, "#A9C6EE");
    addCar(-8.6, -4.4, Math.PI / 2, "#F5E8D8");
    addCar(13.2, 0.4, 0, "#B9A2EE");

    // Small people walking on the park paths and block sidewalks
    const SHIRTS = ["#7A60E2", "#F2B8C6", "#F7CF6E", "#A9CDEE", "#8FD0A8", "#F5E8D8", "#E07E9E"];
    const SKINS = ["#F2C9A5", "#D9A27A", "#8E5F3D", "#F7DCC4"];
    const addPerson = (x, z, y) => {
      const h = 0.88 + rng() * 0.2;
      const shirt = SHIRTS[Math.floor(rng() * SHIRTS.length) % SHIRTS.length];
      const skin = SKINS[Math.floor(rng() * SKINS.length) % SKINS.length];
      peopleBodies.push({
        m: new THREE.Matrix4().compose(new THREE.Vector3(x, y + 0.13 * h, z), IDENT_Q, new THREE.Vector3(h, h, h)),
        c: new THREE.Color(shirt),
      });
      peopleHeads.push({
        m: new THREE.Matrix4().compose(new THREE.Vector3(x, y + 0.31 * h, z), IDENT_Q, new THREE.Vector3(h, h, h)),
        c: new THREE.Color(skin),
      });
    };
    for (let i = 0; i < 14; i++) {
      if (i % 2 === 0) {
        // On the two park paths that cross at the fountain
        const t = (rng() - 0.5) * 6.2;
        const lane = (rng() < 0.5 ? 1 : -1) * (0.12 + rng() * 0.12);
        if (rng() < 0.5) addPerson(t, lane, 0.18);
        else addPerson(lane, t, 0.18);
      } else {
        // On the round sidewalk around the park
        const a = (i / 14) * Math.PI * 2 + rng() * 0.3;
        addPerson(Math.cos(a) * 3.98, Math.sin(a) * 3.98, 0.125);
      }
    }
    for (let gx = -1; gx <= 1; gx += 2) {
      for (let gz = -1; gz <= 1; gz += 2) {
        const cx = gx * BLOCK;
        const cz = gz * BLOCK;
        for (let i = 0; i < 4; i++) {
          const side = i % 2 === 0 ? 1 : -1;
          const t = (rng() - 0.5) * 4.2;
          addPerson(cx + side * 3.15, cz + t, 0.125);
          addPerson(cx + t, cz + side * 3.15, 0.125);
        }
      }
    }
    instancedColored(
      g,
      new THREE.CylinderGeometry(0.055, 0.09, 0.26, 8),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.85 }),
      peopleBodies
    );
    instancedColored(
      g,
      new THREE.SphereGeometry(0.065, 10, 8),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.85 }),
      peopleHeads
    );

    return g;
  }, []);
}

function useBackground() {
  return useMemo(() => {
    const facades = getAssets().facades;
    const rng = mulberry32(987654321);
    const reserved = new Set([
      ...FEATURED.map((b) => `${b.gx},${b.gz},${b.lx},${b.lz}`),
      ...GROWING_SLOTS.map((b) => `${b.gx},${b.gz},${b.lx},${b.lz}`),
      YOUR_PLOT_GRID.join(","),
    ]);
    const buckets = { small: [], mid: [], tall: [] };
    const shadowMats = [];

    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        if (gx === 0 && gz === 0) continue;
        const outer = Math.abs(gx) === 2 || Math.abs(gz) === 2;
        for (const lx of [-1, 1]) {
          for (const lz of [-1, 1]) {
            if (reserved.has(`${gx},${gz},${lx},${lz}`)) continue;
            const [cx, cz] = worldPos(gx, gz, lx, lz);
            const stacks = outer ? 2 : 1 + Math.floor(rng() * 2);
            for (let n = 0; n < stacks; n++) {
              const r = rng();
              const cls = r < 0.6 ? "small" : r < 0.93 ? "mid" : "tall";
              const h = cls === "small" ? 0.85 : cls === "mid" ? 1.4 : 2.0;
              const w = 0.9 + rng() * 0.5;
              const d = 0.9 + rng() * 0.5;
              const hs = 0.82 + rng() * 0.3;
              const ox = (rng() - 0.5) * 1.0;
              const oz = (rng() - 0.5) * 1.0;
              const rotY = rng() * Math.PI * 2;
              const mat = new THREE.Matrix4().compose(
                new THREE.Vector3(cx + ox, PLATE_TOP + (h * hs) / 2, cz + oz),
                new THREE.Quaternion().setFromAxisAngle(Y_AXIS, rotY),
                new THREE.Vector3(w, hs, d)
              );
              buckets[cls].push(mat);
              shadowMats.push(
                new THREE.Matrix4().compose(
                  new THREE.Vector3(cx + ox + 0.14 * w, 0.158, cz + oz + 0.1 * d),
                  IDENT_Q,
                  new THREE.Vector3(w * 2.1, 1, d * 2.1)
                )
              );
            }
          }
        }
      }
    }

    const group = new THREE.Group();
    const heights = { small: 0.85, mid: 1.4, tall: 2.0 };
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    shadowGeo.rotateX(-Math.PI / 2);
    instanced(
      group,
      shadowGeo,
      new THREE.MeshBasicMaterial({
        map: getAssets().textures.shadow,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
      shadowMats
    );
    ["small", "mid", "tall"].forEach((cls, i) => {
      if (!buckets[cls].length) return;
      const geom = makeBuildingBox(1, heights[cls], 1);
      const mat = new THREE.MeshStandardMaterial({ map: facades[i % facades.length], roughness: 0.92 });
      const mesh = new THREE.InstancedMesh(geom, mat, buckets[cls].length);
      buckets[cls].forEach((m, idx) => mesh.setMatrixAt(idx, m));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.frustumCulled = false;
      group.add(mesh);
    });

    return group;
  }, []);
}

// A sign or plaque that turns on its vertical axis to face the camera.
// x / z are world positions; y is relative to the parent group.
function YawBillboard({ x, z, y, width, height, map, transparent = false, alphaTest = 0, postHeight = 0 }) {
  const ref = useRef(null);
  useFrame(({ camera }) => {
    if (ref.current) ref.current.rotation.y = Math.atan2(camera.position.x - x, camera.position.z - z);
  });
  return (
    <group ref={ref} position={[0, y, 0]}>
      {postHeight > 0 && (
        <mesh position={[0, -(height / 2 + postHeight / 2), 0]}>
          <cylinderGeometry args={[0.032, 0.032, postHeight, 6]} />
          <meshStandardMaterial color="#8B7FA6" roughness={0.7} />
        </mesh>
      )}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          map={map}
          transparent={transparent}
          alphaTest={alphaTest}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function ZoneSigns() {
  const signs = useMemo(() => {
    const seen = new Map();
    FEATURED.forEach((b) => {
      const key = `${b.gx},${b.gz}`;
      if (!seen.has(key)) seen.set(key, { gx: b.gx, gz: b.gz, zone: b.zone });
    });
    return [...seen.values()];
  }, []);
  return signs.map((s) => {
    const cx = s.gx * BLOCK + Math.sign(s.gx) * 3.02;
    const cz = s.gz * BLOCK + Math.sign(s.gz) * 3.02;
    return (
      <group key={`${s.gx}-${s.gz}`} position={[cx, PLATE_TOP, cz]}>
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.24, 8]} />
          <meshStandardMaterial color="#6B6585" roughness={0.7} />
        </mesh>
        <YawBillboard x={cx} z={cz} y={1.46} width={1.8} height={0.56} map={getZoneTexture(s.zone)} transparent alphaTest={0.05} />
      </group>
    );
  });
}

function GrowingBuilding({ slot, facades, reducedMotion, awnings }) {
  const [x, z] = worldPos(slot.gx, slot.gz, slot.lx, slot.lz);
  const geom = useMemo(() => makeBuildingBox(1.3, FLOOR, 1.3), []);
  const floorRefs = useRef([]);
  const beaconRef = useRef(null);
  const accent = AWNING_COLORS[slot.variant % AWNING_COLORS.length];

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const raw = (clock.elapsedTime * 0.12 + slot.phase) % 1;
    const prog = raw < 0.72 ? raw / 0.72 : 1 - (raw - 0.72) / 0.28;
    const count = Math.max(1, Math.min(slot.maxFloors, Math.ceil(prog * slot.maxFloors)));
    floorRefs.current.forEach((m, i) => {
      if (m) m.visible = i < count;
    });
    if (beaconRef.current) beaconRef.current.position.y = 0.1 + count * FLOOR + 0.3;
  });

  return (
    <group position={[x, PLATE_TOP, z]}>
      <mesh position={[0.08, 0.074, 0.06]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.7, 2.7]} />
        <meshBasicMaterial map={getAssets().textures.shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[1.95, 0.07, 1.95]} />
        <meshStandardMaterial color="#FBF4E8" roughness={0.9} />
      </mesh>
      <group rotation={[0, FACE_ROT, 0]}>
        {Array.from({ length: slot.maxFloors }).map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              floorRefs.current[i] = el;
            }}
            geometry={geom}
            position={[0, 0.08 + FLOOR / 2 + i * FLOOR, 0]}
          >
            <meshStandardMaterial map={facades[slot.variant % facades.length]} roughness={0.92} />
          </mesh>
        ))}
        <mesh position={[0, 1.02, 0.66]}>
          <boxGeometry args={[1.1, 0.07, 0.3]} />
          <meshStandardMaterial map={awnings[slot.variant % awnings.length]} roughness={0.85} />
        </mesh>
      </group>
      <mesh ref={beaconRef} position={[0, 0.1 + slot.maxFloors * FLOOR + 0.3, 0]}>
        <coneGeometry args={[0.16, 0.36, 4]} />
        <meshBasicMaterial color={PURPLE} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Planter({ x, z, accent }) {
  return (
    <group position={[x, 0.1, z]}>
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[0.36, 0.14, 0.18]} />
        <meshStandardMaterial color={accent} roughness={0.8} />
      </mesh>
      {[
        [-0.1, 0.17, 0.01, "#F59BBF"],
        [0.02, 0.2, -0.01, "#C6B0F7"],
        [0.11, 0.17, 0.02, "#FFF3D6"],
      ].map(([px, py, pz, c], i) => (
        <mesh key={i} position={[px, py, pz]}>
          <sphereGeometry args={[0.07, 8, 6]} />
          <meshStandardMaterial color={c} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function FeaturedBuilding({ biz, active, onSelect, facades, shopfronts, roof, awning, shopfront }) {
  const [x, z] = worldPos(biz.gx, biz.gz, biz.lx, biz.lz);
  const bodyW = 2.25;
  const bodyD = 1.9;
  const bodyH = 0.95 + biz.floors * FLOOR;
  const geom = useMemo(() => makeBuildingBox(bodyW, bodyH, bodyD), [bodyH]);
  const signTex = useMemo(() => getSign(biz), [biz]);
  const roofY = 0.1 + bodyH;
  const signY = roofY + 0.12 + SIGN_H / 2;

  return (
    <group position={[x, PLATE_TOP, z]}>
      <mesh position={[0.1, 0.074, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 3.35]} />
        <meshBasicMaterial map={getAssets().textures.shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[2.95, 0.07, 2.7]} />
        <meshStandardMaterial color="#FBF4E8" roughness={0.9} />
      </mesh>
      {active && (
        <mesh position={[0, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.78, 1.94, 48]} />
          <meshBasicMaterial color={PURPLE} transparent opacity={0.95} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      )}
      <group
        rotation={[0, FACE_ROT, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        <mesh geometry={geom} position={[0, 0.08 + bodyH / 2, 0]}>
          <meshStandardMaterial map={facades[biz.variant % facades.length]} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.56, bodyD / 2 + 0.012]}>
          <planeGeometry args={[1.7, 0.74]} />
          <meshBasicMaterial map={shopfront} toneMapped={false} />
        </mesh>
        <group position={[0, 1.03, bodyD / 2 + 0.17]} rotation={[0.42, 0, 0]}>
          <mesh>
            <boxGeometry args={[bodyW - 0.14, 0.07, 0.6]} />
            <meshStandardMaterial map={awning} roughness={0.85} />
          </mesh>
        </group>
        <mesh position={[0, roofY + 0.05, 0]}>
          <boxGeometry args={[bodyW + 0.16, 0.11, bodyD + 0.16]} />
          <meshStandardMaterial color={roof} roughness={0.9} />
        </mesh>
        <mesh position={[0, roofY - 0.005, 0]}>
          <boxGeometry args={[bodyW + 0.22, 0.05, bodyD + 0.22]} />
          <meshStandardMaterial color={AWNING_COLORS[biz.variant % AWNING_COLORS.length]} roughness={0.85} />
        </mesh>
        <mesh position={[bodyW / 2 - 0.42, roofY + 0.19, -bodyD / 2 + 0.4]}>
          <boxGeometry args={[0.36, 0.18, 0.28]} />
          <meshStandardMaterial color="#EFEAF4" roughness={0.8} />
        </mesh>
        <Planter x={-(bodyW / 2 - 0.24)} z={bodyD / 2 + 0.14} accent={AWNING_COLORS[biz.variant % AWNING_COLORS.length]} />
        <Planter x={bodyW / 2 - 0.24} z={bodyD / 2 + 0.14} accent={AWNING_COLORS[biz.variant % AWNING_COLORS.length]} />
      </group>
      <YawBillboard
        x={x}
        z={z}
        y={signY}
        width={SIGN_W}
        height={SIGN_H}
        map={signTex}
        transparent
        alphaTest={0.05}
        postHeight={0.14}
      />
    </group>
  );
}

const PLINTH_H = 0.12;

function YourBuilding({ style, color, imageUrl, name }) {
  const [x, z] = yourPlotPos();
  const rawPhoto = usePhotoTexture(imageUrl);
  const imgAspect =
    rawPhoto && rawPhoto.image && rawPhoto.image.width && rawPhoto.image.height
      ? rawPhoto.image.width / rawPhoto.image.height
      : null;

  // With a real photo, shape the building to match the photo (wide shop or
  // tall building) so the whole storefront shows without cropping.
  const spec = useMemo(() => {
    const base = YOUR_STYLES[style] || YOUR_STYLES.shop;
    const h0 = base.groundH + base.floors * FLOOR;
    if (!imgAspect) return { ...base, bodyH: h0, photoMode: false };
    const wMin = 1.85;
    const wMax = 2.6;
    const hMin = 1.55;
    const hMax = 4.2;
    let h = Math.min(hMax, Math.max(hMin, h0));
    let w = Math.min(wMax, Math.max(wMin, h * imgAspect));
    h = Math.min(hMax, Math.max(hMin, w / imgAspect));
    w = Math.min(wMax, Math.max(wMin, h * imgAspect));
    return { ...base, w, d: 2.1, bodyH: h, photoMode: true };
  }, [style, imgAspect]);

  const bodyH = spec.bodyH;
  const geom = useMemo(() => makeBuildingBox(spec.w, bodyH, spec.d), [spec.w, bodyH, spec.d]);
  const assets = getAssets();
  const panelH = Math.max(0.6, bodyH - PLINTH_H);
  const frontW = spec.photoMode ? spec.w - 0.12 : spec.w - 0.06;
  const frontAspect = frontW / (spec.photoMode ? panelH : bodyH);
  const photo = useMemo(() => fitPhoto(rawPhoto, frontAspect), [rawPhoto, frontAspect]);
  const signTex = useMemo(() => {
    const displayName = (name || "Your Business").trim().slice(0, 34);
    const handle =
      displayName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 36) || "your-business";
    return makeSignTexture({
      name: displayName,
      city: "Your city",
      category: "Small business",
      handle,
      rating: "New",
    });
  }, [name]);
  const roofY = 0.1 + bodyH;
  const signY = roofY + 0.12 + SIGN_H / 2;

  return (
    <group position={[x, PLATE_TOP, z]}>
      <mesh position={[0, 0.015, 0]}>
        <boxGeometry args={[3.4, 0.06, 3.4]} />
        <meshStandardMaterial color="#A6D478" roughness={1} />
      </mesh>
      <mesh position={[0.1, 0.094, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.25, 3.05]} />
        <meshBasicMaterial map={assets.textures.shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.052, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.56, 3.56]} />
        <meshBasicMaterial map={assets.plotTex} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[2.7, 0.06, 2.5]} />
        <meshStandardMaterial color="#FBF4E8" roughness={0.9} />
      </mesh>
      <group rotation={[0, FACE_ROT, 0]}>
        <mesh geometry={geom} position={[0, 0.09 + bodyH / 2, 0]}>
          <meshStandardMaterial map={assets.tint} color={color} roughness={0.88} />
        </mesh>
        {photo ? (
          // Real photo: front facade plus 3D parts that give the building depth
          // (plinth, corner pillars, entrance step). The side walls keep the
          // city's window tiles in your chosen colour.
          <group position={[0, 0.1, 0]}>
            <mesh position={[0, PLINTH_H / 2, 0]}>
              <boxGeometry args={[spec.w + 0.1, PLINTH_H, spec.d + 0.1]} />
              <meshStandardMaterial color="#F6EBDD" roughness={0.9} />
            </mesh>
            <mesh position={[0, PLINTH_H + panelH / 2, spec.d / 2 + 0.014]}>
              <planeGeometry args={[frontW, panelH]} />
              <meshStandardMaterial map={photo} roughness={0.88} />
            </mesh>
            {[-1, 1].map((sx) => (
              <mesh key={sx} position={[sx * (spec.w / 2 - 0.005), bodyH / 2, spec.d / 2 + 0.005]}>
                <boxGeometry args={[0.09, bodyH, 0.09]} />
                <meshStandardMaterial color="#F6EBDD" roughness={0.9} />
              </mesh>
            ))}
            <mesh position={[0, 0.032, spec.d / 2 + 0.2]}>
              <boxGeometry args={[Math.min(1.0, spec.w * 0.46), 0.064, 0.32]} />
              <meshStandardMaterial color="#F6EBDD" roughness={0.9} />
            </mesh>
          </group>
        ) : (
          <>
            <mesh position={[0, 0.56, spec.d / 2 + 0.012]}>
              <planeGeometry args={[PHOTO_W, PHOTO_H]} />
              <meshBasicMaterial map={assets.blankPhoto} toneMapped={false} />
            </mesh>
            {spec.awning && (
              <group position={[0, 1.05, spec.d / 2 + 0.17]} rotation={[0.42, 0, 0]}>
                <mesh>
                  <boxGeometry args={[spec.w - 0.14, 0.07, 0.58]} />
                  <meshStandardMaterial color={color} roughness={0.85} />
                </mesh>
              </group>
            )}
          </>
        )}
        <mesh position={[0, roofY + 0.05, 0]}>
          <boxGeometry args={[spec.w + 0.16, 0.11, spec.d + 0.16]} />
          <meshStandardMaterial color="#F6EBDD" roughness={0.9} />
        </mesh>
        <mesh position={[0, roofY - 0.005, 0]}>
          <boxGeometry args={[spec.w + 0.22, 0.05, spec.d + 0.22]} />
          <meshStandardMaterial color={color} roughness={0.85} />
        </mesh>
        {spec.photoMode && (
          <group>
            {[-1, 1].map((s) => (
              <mesh key={`pz${s}`} position={[0, roofY + 0.165, s * (spec.d / 2 + 0.028)]}>
                <boxGeometry args={[spec.w + 0.16, 0.12, 0.05]} />
                <meshStandardMaterial color="#F6EBDD" roughness={0.9} />
              </mesh>
            ))}
            {[-1, 1].map((s) => (
              <mesh key={`px${s}`} position={[s * (spec.w / 2 + 0.028), roofY + 0.165, 0]}>
                <boxGeometry args={[0.05, 0.12, spec.d + 0.06]} />
                <meshStandardMaterial color="#F6EBDD" roughness={0.9} />
              </mesh>
            ))}
          </group>
        )}
        <mesh position={[spec.w / 2 - 0.42, roofY + 0.19, -spec.d / 2 + 0.4]}>
          <boxGeometry args={[0.36, 0.18, 0.28]} />
          <meshStandardMaterial color="#EFEAF4" roughness={0.8} />
        </mesh>
        <Planter x={-(spec.w / 2 - 0.24)} z={spec.d / 2 + 0.14} accent={color} />
        <Planter x={spec.w / 2 - 0.24} z={spec.d / 2 + 0.14} accent={color} />
      </group>
      <YawBillboard
        x={x}
        z={z}
        y={signY}
        width={SIGN_W}
        height={SIGN_H}
        map={signTex}
        transparent
        alphaTest={0.05}
        postHeight={0.14}
      />
    </group>
  );
}

function ActiveMarker({ target, reducedMotion }) {
  const ring = useRef(null);
  const cur = useRef(new THREE.Vector3(...target));
  const targetV = useMemo(() => new THREE.Vector3(...target), [target]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    cur.current.lerp(targetV, Math.min(1, delta * 5));
    if (ring.current) {
      ring.current.position.set(cur.current.x, PLATE_TOP + 0.1, cur.current.z);
      const s = reducedMotion ? 1 : 1 + Math.sin(t * 2.4) * 0.05;
      ring.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[target[0], PLATE_TOP + 0.1, target[2]]}>
      <mesh>
        <ringGeometry args={[2.15, 2.33, 48]} />
        <meshBasicMaterial color={PURPLE} transparent opacity={0.85} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function PlotLabel({ plotLabelRef, point }) {
  useFrame(({ camera, size }) => {
    const el = plotLabelRef && plotLabelRef.current;
    if (!el) return;
    _v.set(point[0], point[1], point[2]).project(camera);
    const x = (_v.x * 0.5 + 0.5) * size.width;
    const y = (-_v.y * 0.5 + 0.5) * size.height;
    const visible = _v.z < 1 && x > 60 && x < size.width - 60 && y > 90 && y < size.height - 30;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.opacity = visible ? "1" : "0";
    el.style.pointerEvents = visible ? "auto" : "none";
  });
  return null;
}

function ZoomRig({ zoom }) {
  const { camera, invalidate } = useThree();
  const target = useMemo(() => new THREE.Vector3(...CAM_TARGET), []);
  useEffect(() => {
    const dir = camera.position.clone().sub(target);
    if (dir.lengthSq() < 0.0001) return;
    camera.position.copy(target).add(dir.normalize().multiplyScalar(BASE_DIST / zoom));
    if (invalidate) invalidate();
  }, [zoom, camera, target, invalidate]);
  return null;
}

function SceneContent({ active, onSelect, reducedMotion, yourBuilding, plotLabelRef }) {
  const ground = useGround();
  const props = useProps();
  const background = useBackground();
  const assets = getAssets();
  const activeBiz = FEATURED[active] || FEATURED[0];
  const activeIndex = FEATURED.indexOf(activeBiz);

  const activePos = useMemo(() => {
    const [x, z] = worldPos(activeBiz.gx, activeBiz.gz, activeBiz.lx, activeBiz.lz);
    return [x, PLATE_TOP, z];
  }, [activeBiz]);

  const spec = YOUR_STYLES[yourBuilding.style] || YOUR_STYLES.shop;
  const plotLabelPoint = useMemo(() => {
    const [px, pz] = yourPlotPos();
    return [px, PLATE_TOP + 0.1 + spec.groundH + spec.floors * FLOOR + 1.6, pz];
  }, [spec]);

  return (
    <>
      <ambientLight intensity={0.62} />
      <hemisphereLight args={["#FFFFFF", "#F1E4D4", 0.55]} />
      <directionalLight position={[16, 26, 12]} intensity={1.85} color="#FFF6E8" />
      <directionalLight position={[-14, 10, -12]} intensity={0.32} color="#E9E2FF" />

      <primitive object={ground} />
      <primitive object={props} />
      <primitive object={background} />
      <ZoneSigns />

      {GROWING_SLOTS.map((slot) => (
        <GrowingBuilding
          key={`${slot.gx}-${slot.gz}`}
          slot={slot}
          facades={assets.facades}
          awnings={assets.awnings}
          reducedMotion={reducedMotion}
        />
      ))}

      {FEATURED.map((biz, i) => (
        <FeaturedBuilding
          key={biz.id}
          biz={biz}
          active={i === activeIndex}
          onSelect={() => onSelect(i)}
          facades={assets.facades}
          shopfronts={assets.shopfronts}
          roof={ROOFS[biz.variant % ROOFS.length]}
          awning={assets.awnings[biz.variant % assets.awnings.length]}
          shopfront={assets.shopfronts[biz.variant % assets.shopfronts.length]}
        />
      ))}

      <YourBuilding
        style={yourBuilding.style}
        color={yourBuilding.color}
        imageUrl={yourBuilding.imageUrl}
        name={yourBuilding.name}
      />
      <ActiveMarker target={activePos} reducedMotion={reducedMotion} />
      <PlotLabel plotLabelRef={plotLabelRef} point={plotLabelPoint} />
    </>
  );
}

export default function BusinessCityScene({
  active,
  onSelect,
  reducedMotion,
  touch,
  yourBuilding,
  zoom = 1,
  plotLabelRef,
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: CAM_START, fov: 30, near: 0.5, far: 160 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={reducedMotion ? "demand" : "always"}
    >
      <color attach="background" args={[SKY]} />
      <fog attach="fog" args={[SKY, 56, 110]} />
      <SceneContent
        active={active}
        onSelect={onSelect}
        reducedMotion={reducedMotion}
        yourBuilding={yourBuilding}
        plotLabelRef={plotLabelRef}
      />
      <ZoomRig zoom={zoom} />
      <OrbitControls
        makeDefault
        target={CAM_TARGET}
        enablePan={false}
        enableZoom={false}
        enableRotate={!touch}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.35}
        minPolarAngle={0.45}
        maxPolarAngle={1.15}
      />
    </Canvas>
  );
}
