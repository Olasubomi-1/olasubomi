// Belt of spinning cards, projected with real camera maths onto DOM elements.
//
// This follows the "TwistGallery" idea: a long belt of tall pill cards, each one
// spinning in its own plane with a small phase offset from its neighbour, the
// whole belt tilted and seen through a far, narrow-angle camera. Each card is a
// plain DOM element placed with a CSS matrix3d, so no WebGL or extra library.

export type Mat4 = number[]; // column-major, like CSS matrix3d

const deg = (d: number) => (d * Math.PI) / 180;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const smooth01 = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export const identity = (): Mat4 => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

export function mul(a: Mat4, b: Mat4): Mat4 {
  const o = new Array(16).fill(0);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
  }
  return o;
}

// Multiply a 4x4 by the point (c0, c1, c2, 1): returns [x, y, z, w].
const mulPoint = (m: Mat4, x: number, y: number, z: number) => [
  m[0] * x + m[4] * y + m[8] * z + m[12],
  m[1] * x + m[5] * y + m[9] * z + m[13],
  m[2] * x + m[6] * y + m[10] * z + m[14],
  m[3] * x + m[7] * y + m[11] * z + m[15],
];

const translate = (x: number, y: number, z: number): Mat4 => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];

const rotZ = (a: number): Mat4 => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
};

// Euler XYZ rotation, same composition as three.js.
function eulerXYZ(x: number, y: number, z: number): Mat4 {
  const a = Math.cos(x), b = Math.sin(x);
  const c = Math.cos(y), d = Math.sin(y);
  const e = Math.cos(z), f = Math.sin(z);
  const ae = a * e, af = a * f, be = b * e, bf = b * f;
  return [
    c * e, af + be * d, bf - ae * d, 0,
    -c * f, ae - bf * d, be + af * d, 0,
    d, -b * c, a * c, 0,
    0, 0, 0, 1,
  ];
}

export type BeltConfig = {
  count: number;
  scrollSpeed: number; // slots per second
  spinDeg: number; // degrees per second
  phaseStepDeg: number; // extra spin per slot
  spacing: number;
  cardW: number;
  cardH: number;
  angleDeg: number; // belt angle
  tiltYdeg: number;
  camYawDeg: number;
  camPitchDeg: number;
  camRollDeg: number;
  camDist: number;
  camFovDeg: number;
  camTargetX: number;
  camTargetY: number;
  camTargetZ: number;
};

const BELT_OFFSET_Y = 40;
const FADE_SLOTS = 1.1;

// View-projection for a camera that orbits a target (yaw / pitch / roll).
function cameraMatrices(cfg: BeltConfig, aspect: number) {
  const yaw = deg(cfg.camYawDeg);
  const pitch = deg(cfg.camPitchDeg);
  const d = cfg.camDist;
  const tx = cfg.camTargetX, ty = cfg.camTargetY, tz = cfg.camTargetZ;
  const eye = [
    tx + d * Math.sin(yaw) * Math.cos(pitch),
    ty + d * Math.sin(pitch),
    tz + d * Math.cos(yaw) * Math.cos(pitch),
  ];

  // lookAt (camera looks down -Z), up = +Y
  let zx = eye[0] - tx, zy = eye[1] - ty, zz = eye[2] - tz;
  const zl = Math.hypot(zx, zy, zz) || 1;
  zx /= zl; zy /= zl; zz /= zl;
  let xx = 0 * zz - 1 * zy; // cross(up, z) with up = (0,1,0)
  let xy = 1 * zx - 0 * zz;
  let xz = 0 * zy - 0 * zx;
  const xl = Math.hypot(xx, xy, xz) || 1;
  xx /= xl; xy /= xl; xz /= xl;
  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  // Euler XYZ of that orientation, then override z with the roll (as the original does).
  const m11 = xx, m12 = yx, m13 = zx, m22 = yy, m23 = zy, m32 = yz, m33 = zz;
  let ex: number;
  const ey = Math.asin(clamp(m13, -1, 1));
  if (Math.abs(m13) < 0.9999999) {
    ex = Math.atan2(-m23, m33);
  } else {
    ex = Math.atan2(m32, m22);
  }
  void m11; void m12;
  const R = eulerXYZ(ex, ey, deg(cfg.camRollDeg));

  // View = inverse of rigid transform (R^T, -R^T * eye)
  const Rt: Mat4 = [
    R[0], R[4], R[8], 0,
    R[1], R[5], R[9], 0,
    R[2], R[6], R[10], 0,
    0, 0, 0, 1,
  ];
  const tr = [
    -(Rt[0] * eye[0] + Rt[4] * eye[1] + Rt[8] * eye[2]),
    -(Rt[1] * eye[0] + Rt[5] * eye[1] + Rt[9] * eye[2]),
    -(Rt[2] * eye[0] + Rt[6] * eye[1] + Rt[10] * eye[2]),
  ];
  const view: Mat4 = [...Rt];
  view[12] = tr[0]; view[13] = tr[1]; view[14] = tr[2];

  const near = 0.1, far = 5000;
  const f = 1 / Math.tan(deg(cfg.camFovDeg) / 2);
  const proj: Mat4 = [
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) / (near - far), -1,
    0, 0, (2 * far * near) / (near - far), 0,
  ];
  return { view, proj };
}

export type BeltState = { slots: number[]; elapsed: number };

export function createBelt(count: number): BeltState {
  const half = (count - 1) / 2;
  return { slots: Array.from({ length: count }, (_, i) => -half + i), elapsed: 0 };
}

export type CardFrame = { matrix: string; opacity: number; visible: boolean; depth: number };

// Advance by dt seconds and return one frame per card.
export function stepBelt(
  state: BeltState,
  cfg: BeltConfig,
  W: number,
  H: number,
  dt: number
): CardFrame[] {
  state.elapsed += dt;
  const total = state.slots.length;
  const half = (total - 1) / 2;
  const fadeSlots = total <= 3 ? 0 : FADE_SLOTS;
  const wrapMargin = fadeSlots > 0 ? 0.5 * fadeSlots : 0.5;
  const deltaSlots = -cfg.scrollSpeed * dt;
  const spinBase = deg(cfg.spinDeg) * state.elapsed;
  const phaseStep = deg(cfg.phaseStepDeg);
  const tiltY = deg(cfg.tiltYdeg);

  const { view, proj } = cameraMatrices(cfg, W / H);
  const beltM = mul(translate(0, BELT_OFFSET_Y, 0), rotZ(deg(cfg.angleDeg)));
  const screen: Mat4 = [0.5 * W, 0, 0, 0, 0, -0.5 * H, 0, 0, 0, 0, 1, 0, 0.5 * W, 0.5 * H, 0, 1];
  const toClip = mul(proj, mul(view, beltM));
  const full = mul(screen, toClip);
  const viewBelt = mul(view, beltM);
  const L: Mat4 = [1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, -cfg.cardW / 2, cfg.cardH / 2, 0, 1];

  const frames: CardFrame[] = [];
  for (let k = 0; k < total; k++) {
    let slot = state.slots[k] + deltaSlots;
    let opacity = 1;
    if (fadeSlots > 0) {
      const rampL = clamp01((slot + half) / fadeSlots);
      const rampR = clamp01((half - slot) / fadeSlots);
      opacity = smooth01(Math.min(rampL, rampR));
    }
    if (slot < -half - wrapMargin) slot += total;
    else if (slot > half + wrapMargin) slot -= total;
    state.slots[k] = slot;

    const x = slot * cfg.spacing;
    const model = mul(translate(x, 0, 0), eulerXYZ(0, tiltY, spinBase + phaseStep * slot));

    // Card centre on screen (hide cards far off-screen) and depth from camera.
    const c = mulPoint(full, model[12], model[13], model[14]);
    const w = c[3] || 1;
    const sx = c[0] / w, sy = c[1] / w;
    const margin = Math.max(cfg.cardH, cfg.cardW) * 1.4;
    const onScreen = w > 0 && sx > -margin && sx < W + margin && sy > -margin && sy < H + margin;
    const vc = mulPoint(viewBelt, model[12], model[13], model[14]);
    const depth = -vc[2];

    let matrix = "";
    const isVisible = onScreen && opacity > 0.001;
    if (isVisible) {
      const m = mul(full, mul(model, L));
      matrix = `matrix3d(${m.map((n) => Math.round(n * 1e4) / 1e4).join(",")})`;
    }
    frames.push({ matrix, opacity, visible: isVisible, depth });
  }
  return frames;
}
