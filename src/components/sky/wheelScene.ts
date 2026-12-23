import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DataTexture,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Points,
  PointsMaterial,
  RedFormat,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Texture,
  TorusGeometry,
  WebGLRenderer,
  type Material,
} from "three";
import { grahas, signOf, type Sky } from "@/lib/zodiac";
import { homeAngle, houses, lines, polar, ring, stage, TOKEN, tokensFor } from "./layout";

/*
 * The brass wheel in 3D: an outer ring with the twelve signs, an inner ring with the twenty-seven nakshatras,
 * an enamel dial, and the nine planets standing where they are in the sky.
 *
 * "face" turns it from its leaning place to look straight at you, with the rising sign at the top.
 * "chart" then draws the North Indian chart inside it and moves every planet into its house.
 */

const RAD = Math.PI / 180;
const BRASS = 0xd19a45;
/** Small pictures are painted in ordinary memory. Painted on the graphics card, some arrived there with pieces missing. */
const PAPER: CanvasRenderingContext2DSettings = { willReadFrequently: true };
/** How the wheel leans while it is not facing you, in radians. */
const LEAN = { x: -0.54, y: 0.42, z: -0.04 };

/** The size of the canvas on the page, and how many dots of the screen make one of its points. */
export type Size = { width: number; height: number; ratio: number };

export type WheelOptions = {
  canvas: OffscreenCanvas | HTMLCanvasElement;
  size: Size;
  sky: Sky;
  /** Where the pictures of the engraving and of the enamel dial are. */
  engraving: string;
  dial: string;
  /** Used only to take still pictures: no opening turn, no drifting. */
  still?: boolean;
};

/** Fetches a picture and unpacks it away from the page's own thread, so that nothing waits for it. */
async function fetchPicture(address: string) {
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`The picture ${address} did not arrive.`);
  const picture = new Texture(await createImageBitmap(await answer.blob(), { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" }));
  picture.flipY = false; // it is already the right way up
  picture.minFilter = LinearMipmapLinearFilter;
  picture.needsUpdate = true;
  return picture;
}

export async function startWheel({ canvas, size, sky, engraving, dial: dialPicture, still = false }: WheelOptions) {
  const [cut, enamelPicture] = await Promise.all([fetchPicture(engraving), fetchPicture(dialPicture)]);
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  // Asking each shader whether it is well would stop the page until the graphics card has answered.
  renderer.debug.checkShaderErrors = false;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 30);
  scene.environment = makeSurroundings(renderer);

  const sharp = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  cut.anisotropy = sharp;
  cut.format = RedFormat; // one number for each point is enough: how deep it is cut
  renderer.initTexture(cut);
  enamelPicture.anisotropy = sharp;
  enamelPicture.colorSpace = SRGBColorSpace;
  renderer.initTexture(enamelPicture);

  const root = new Group(); // leans and turns to face you
  const plate = new Group(); // turns on its own axis, with everything that belongs to the zodiac
  scene.add(root);
  root.add(plate);

  // ---- the two rings
  const engraved = brass(cut);
  const plain = new MeshStandardMaterial({ color: BRASS, metalness: 1, roughness: 0.34, envMapIntensity: 1.25 });
  const outer = makeRing(ring.outer.from, ring.outer.to, 0.075, engraved, plain);
  const inner = makeRing(ring.inner.from, ring.inner.to, 0.055, engraved, plain);
  inner.position.z = -0.012;
  plate.add(outer, inner);

  // ---- the dial, and a dark plate behind it that closes the gaps between the rings
  const back = new Mesh(new CircleGeometry(0.965, 128), new MeshBasicMaterial({ color: 0x06041a }));
  back.position.z = -0.05;
  const dial = new Mesh(
    new CircleGeometry(ring.dial + 0.004, 128),
    // It shines by itself. The lamps would only lay a grey veil over it.
    new MeshBasicMaterial({ map: enamelPicture, dithering: true }),
  );
  dial.position.z = -0.034;
  const enamel = dial.material;
  plate.add(back, dial);

  const track = new Mesh(new TorusGeometry(ring.track, 0.0024, 8, 220), plain);
  track.position.z = -0.03;
  plate.add(track);

  // ---- the planets
  const tokens = tokensFor(sky).map((token) => {
    const look = grahas[token.id];
    const object = makeToken(look.colour, look.short, plain);
    root.add(object);
    // the exact degree, marked at the edge of the dial
    const tick = new Mesh(new PlaneGeometry(0.03, 0.0055), new MeshBasicMaterial({ color: look.colour, transparent: true }));
    const place = polar(token.angle, ring.dial - 0.017);
    tick.position.set(place.x, place.y, -0.028);
    tick.rotation.z = token.angle * RAD;
    plate.add(tick);
    return { ...token, object, tick, weight: 0.86 + look.size * 0.14 };
  });

  // ---- the chart: ten brass rods and the number of the sign in each house
  const chart = new Group();
  chart.position.z = -0.022;
  root.add(chart);
  const rod = new CylinderGeometry(0.0062, 0.0062, 1, 12);
  rod.translate(0, 0.5, 0); // so that it grows from one end
  const rods = lines.map(([a, b], i) => {
    const mesh = new Mesh(rod, plain);
    mesh.position.set(a.x, a.y, 0);
    mesh.rotation.z = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2;
    chart.add(mesh);
    return { mesh, length: Math.hypot(b.x - a.x, b.y - a.y), start: i < 4 ? i * 0.07 : i < 6 ? 0.26 + (i - 4) * 0.05 : 0.36 + (i - 6) * 0.05 };
  });
  const rising = signOf(sky.ascendant);
  const numbers = houses.map(({ number }, i) => {
    const material = new MeshBasicMaterial({ map: writeWord(String(((rising + i) % 12) + 1), "#ffe9bd", 0.66), transparent: true, depthTest: false, depthWrite: false });
    const mesh = new Mesh(new PlaneGeometry(0.082, 0.082), material);
    mesh.renderOrder = 6;
    mesh.position.set(number.x, number.y, 0.004);
    chart.add(mesh);
    return material;
  });

  // ---- the aura in the middle, the light behind the wheel, and a few stars
  const aura = makeAura();
  root.add(aura.group);
  const halo = new Sprite(new SpriteMaterial({ map: paintGlow(), blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85 }));
  halo.scale.setScalar(3.5);
  halo.position.z = -1.1;
  scene.add(halo);
  const stars = makeStars();
  scene.add(stars);

  const key = new DirectionalLight(0xffedcf, 5.2);
  const cool = new DirectionalLight(0xa48cff, 3.2);
  cool.position.set(3, -2.4, 2.2);
  const rose = new DirectionalLight(0xff9fd8, 1.6);
  rose.position.set(-3, -2, 1.6);
  scene.add(key, cool, rose);

  // ---- size: the canvas is larger than its place on the page, so that light and corners are never cut off
  const resize = ({ width, height, ratio }: Size) => {
    renderer.setPixelRatio(Math.min(ratio, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // The wheel takes up 74% of the canvas: 2 units across.
    camera.position.z = 2 / 0.74 / (2 * Math.tan((camera.fov * RAD) / 2)) / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
  };
  resize(size);

  // What the page tells the wheel: how far it has turned to face you, how far the chart has come, and where the pointer is.
  const target = { face: 0, chart: 0 };
  const pointer = { x: 0, y: 0 };

  // ---- one frame
  const home = homeAngle(sky);
  const now = { face: 0, chart: 0, x: 0, y: 0, time: still ? 60 : 0 };
  const draw = (dt: number) => {
    now.time += dt;
    const ease = still ? 1 : 1 - Math.exp(-dt * 9);
    const soft = still ? 1 : 1 - Math.exp(-dt * 4);
    now.face += (target.face - now.face) * ease;
    now.chart += (target.chart - now.chart) * ease;
    now.x += (pointer.x - now.x) * soft;
    now.y += (pointer.y - now.y) * soft;
    const { face, chart: made, time } = now;
    const away = 1 - face;

    // It leans, follows the pointer a little, and breathes.
    root.rotation.set(
      LEAN.x * (0.13 + 0.87 * away) + now.y * (0.07 + 0.09 * away) + Math.sin(time * 0.5) * 0.018,
      LEAN.y * (0.13 + 0.87 * away) + now.x * (0.09 + 0.13 * away) + Math.cos(time * 0.4) * 0.022,
      LEAN.z * away,
    );
    root.scale.setScalar(1 + 0.1 * made);

    // The zodiac swings slowly to and fro, and settles with the rising sign at the top as the wheel faces you.
    const swing = still ? 24 : 24 + Math.sin(time * 0.13) * 16;
    const angle = home + swing * away;
    plate.rotation.z = angle * RAD;

    // The opening: both rings turn once, against each other, and lock.
    const opening = 1 - Math.pow(1 - Math.min(1, time / 2.8), 4);
    outer.rotation.z = (1 - opening) * Math.PI * 1.2;
    inner.rotation.z = (1 - opening) * -Math.PI * 2;

    tokens.forEach((token, i) => {
      const arrive = stage(time, 1.5 + i * 0.09, 2.1 + i * 0.09);
      const move = stage(made, 0.3 + i * 0.03, 0.72 + i * 0.03);
      const from = polar(token.onWheel.angle + angle, token.onWheel.radius);
      const lift = Math.sin(move * Math.PI) * 0.16;
      token.object.position.set(from.x + (token.inChart.x - from.x) * move, from.y + (token.inChart.y - from.y) * move, -0.026 + lift);
      token.object.scale.setScalar(Math.max(0.0001, arrive * (token.weight + (token.size - token.weight) * move)));
      (token.tick.material as MeshBasicMaterial).opacity = arrive * (1 - 0.6 * made);
    });

    chart.visible = made > 0.001;
    for (const { mesh, length, start } of rods) mesh.scale.y = Math.max(0.0001, stage(made, start, start + 0.34) * length);
    numbers.forEach((material, i) => (material.opacity = stage(made, 0.62 + i * 0.018, 0.78 + i * 0.018) ));
    enamel.color.setScalar(1 - 0.45 * made); // the dial grows quiet, so that the chart can be read
    aura.update(time, 1 - stage(made, 0, 0.45));
    (halo.material as SpriteMaterial).opacity = 0.85 - 0.3 * made;
    stars.rotation.z = time * 0.006;

    key.position.set(-1.6 + now.x * 2.4, 2.2 - now.y * 1.8, 3.2);
    renderer.render(scene, camera);
  };

  await renderer.compileAsync(scene, camera);
  let frame = 0;
  let last = 0;
  const loop = (at: number) => {
    frame = requestAnimationFrame(loop);
    draw(Math.min(0.05, (at - (last || at)) / 1000));
    last = at;
  };
  draw(0);

  return {
    turn(face: number, chart: number) {
      target.face = face;
      target.chart = chart;
    },
    point(x: number, y: number) {
      pointer.x = x;
      pointer.y = y;
    },
    resize,
    /** Draws only while the wheel is on screen. */
    setVisible(visible: boolean) {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !still) frame = requestAnimationFrame(loop);
    },
    draw,
    stop() {
      cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (!(object instanceof Mesh || object instanceof Points || object instanceof Sprite)) return;
        object.geometry.dispose();
        for (const material of [object.material].flat()) {
          for (const value of Object.values(material)) if (value instanceof Texture) value.dispose();
          material.dispose();
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}

/* ------------------------------------------------------------------ brass */

/** Turned brass. With an engraving, the cut lines are filled with dark ink and sit a little lower than the surface. */
export function brass(cut?: Texture) {
  const material = new MeshPhysicalMaterial({
    color: BRASS,
    metalness: 1,
    roughness: 0.34,
    envMapIntensity: 1.25,
    // The marks of the lathe run round the wheel, and stretch each highlight across them.
    anisotropy: cut ? 0.6 : 0,
    anisotropyMap: cut ? latheMarks() : null,
    bumpMap: cut ?? null,
    bumpScale: -2.2,
  });
  if (cut)
    material.onBeforeCompile = (shader) => {
      shader.uniforms.engraving = { value: cut };
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform sampler2D engraving;\nfloat inked;")
        .replace("#include <map_fragment>", "inked = smoothstep(0.12, 0.6, texture2D(engraving, vBumpMapUv).r);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.010, 0.005, 0.030), inked);")
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, 0.8, inked);")
        .replace("#include <metalnessmap_fragment>", "float metalnessFactor = mix(metalness, 0.0, inked);");
    };
  return material;
}

/** For each place on the wheel, the direction in which it was turned on the lathe. */
function latheMarks() {
  const n = 128;
  const data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const u = x / (n - 1) - 0.5;
      const v = y / (n - 1) - 0.5;
      const length = Math.hypot(u, v) || 1;
      data.set([(-v / length) * 127.5 + 127.5, (u / length) * 127.5 + 127.5, 255, 255], (y * n + x) * 4);
    }
  const texture = new DataTexture(data, n, n);
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** A flat ring with rounded edges. Its face is engraved, its edges are plain. */
export function makeRing(from: number, to: number, thickness: number, face: Material, edge: Material) {
  const group = new Group();
  const round = 0.009;
  const top = new RingGeometry(from + round, to - round, 220, 1);
  const place = top.getAttribute("position");
  // The engraving is one picture of the whole wheel, laid flat over it.
  top.setAttribute("uv", new Float32BufferAttribute(Array.from({ length: place.count }, (_, i) => [place.getX(i) * 0.4925 + 0.5, place.getY(i) * 0.4925 + 0.5]).flat(), 2));
  group.add(new Mesh(top, face));
  // each edge: a quarter circle, then straight down
  const corner = (at: number, side: 1 | -1) => {
    const steps = Array.from({ length: 6 }, (_, i) => (i / 5) * (Math.PI / 2));
    const profile = steps.map((t) => ({ r: at - side * round + side * Math.sin(t) * round, z: -round + Math.cos(t) * round, nr: side * Math.sin(t), nz: Math.cos(t) }));
    profile.push({ r: at, z: -thickness, nr: side, nz: 0 });
    return revolve(profile, side);
  };
  group.add(new Mesh(corner(to, 1), edge), new Mesh(corner(from, -1), edge));
  return group;
}

function revolve(profile: { r: number; z: number; nr: number; nz: number }[], side: 1 | -1) {
  const around = 220;
  const position: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];
  for (let a = 0; a <= around; a++) {
    const c = Math.cos((a / around) * Math.PI * 2);
    const s = Math.sin((a / around) * Math.PI * 2);
    for (const p of profile) {
      position.push(c * p.r, s * p.r, p.z);
      normal.push(c * p.nr, s * p.nr, p.nz);
    }
  }
  const n = profile.length;
  for (let a = 0; a < around; a++)
    for (let i = 0; i < n - 1; i++) {
      const one = a * n + i;
      const two = one + n;
      if (side > 0) index.push(one, one + 1, two, two, one + 1, two + 1);
      else index.push(one, two, one + 1, two, two + 1, one + 1);
    }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normal, 3));
  geometry.setIndex(index);
  return geometry;
}

/* ------------------------------------------------------------------ planets */

/** A planet: a drop of coloured enamel in a brass rim, with its Hindi short form. */
function makeToken(colour: string, short: string, metal: Material) {
  const group = new Group();
  const rim = new Mesh(new TorusGeometry(TOKEN - 0.007, 0.007, 14, 56), metal);
  const tint = new Color(colour);
  const drop = new SphereGeometry(TOKEN - 0.008, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  drop.rotateX(Math.PI / 2);
  drop.scale(1, 1, 0.34);
  const enamel = new Mesh(
    drop,
    new MeshStandardMaterial({ color: tint.clone().multiplyScalar(0.42), roughness: 0.2, emissive: tint, emissiveIntensity: 0.4, envMapIntensity: 0.4 }),
  );
  const word = new Mesh(
    new PlaneGeometry(TOKEN * 1.56, TOKEN * 1.56),
    new MeshBasicMaterial({ map: writeWord(short, "#160b2e", 0.62), transparent: true, depthWrite: false }),
  );
  word.position.z = (TOKEN - 0.008) * 0.34 + 0.004;
  const shadow = new Mesh(new PlaneGeometry(TOKEN * 3.6, TOKEN * 3.6), new MeshBasicMaterial({ map: softShadow(), transparent: true, opacity: 0.75, depthWrite: false }));
  shadow.position.set(0.012, -0.02, -0.003);
  group.add(shadow, rim, enamel, word);
  return group;
}

let shade: CanvasTexture<OffscreenCanvas> | undefined;
/** A round soft shadow, painted once for all nine. */
function softShadow() {
  if (shade) return shade;
  const canvas = new OffscreenCanvas(64, 64);
  const pen = canvas.getContext("2d", PAPER);
  if (pen) {
    const dark = pen.createRadialGradient(32, 32, 10, 32, 32, 32);
    dark.addColorStop(0, "rgba(2, 0, 14, 1)");
    dark.addColorStop(0.45, "rgba(2, 0, 14, 0.55)");
    dark.addColorStop(1, "rgba(2, 0, 14, 0)");
    pen.fillStyle = dark;
    pen.fillRect(0, 0, 64, 64);
  }
  shade = new CanvasTexture(canvas);
  return shade;
}

/** A short word as a picture. */
function writeWord(text: string, colour: string, size: number) {
  const n = 128;
  const canvas = new OffscreenCanvas(n, n);
  const pen = canvas.getContext("2d", PAPER);
  if (pen) {
    pen.font = `700 ${n * size}px "Nirmala UI", "Kohinoor Devanagari", "Noto Sans Devanagari", "Devanagari Sangam MN", sans-serif`;
    pen.textAlign = "center";
    pen.textBaseline = "alphabetic";
    pen.fillStyle = colour;
    const box = pen.measureText(text);
    pen.fillText(text, n / 2, n / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/* ------------------------------------------------------------------ light */

/** What the brass reflects: a dark room with a few large soft lamps in the colours of the site. */
export function makeSurroundings(renderer: WebGLRenderer) {
  const room = new Scene();
  const lamp = (colour: number, strength: number, w: number, h: number, x: number, y: number, z: number) => {
    const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(colour).multiplyScalar(strength), side: 2 }));
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  room.background = new Color(0x0b0724);
  lamp(0xfff1d8, 9, 4, 2.2, -4, 4.5, 4); // the main lamp, up on the left
  lamp(0xffe2b0, 5, 7, 0.7, 2, 6, -1); // a long strip overhead
  lamp(0x8f7bff, 5, 2.2, 5, 6, 0, 2.5); // violet from the right
  lamp(0xff9be0, 2.6, 5, 1.4, -1, -6, 2); // rose from below
  lamp(0x6ee7f5, 2.2, 1.2, 3, -6.5, -1, 1); // a little cyan on the left
  lamp(0xffe2b4, 0.85, 7, 5, -2.0, 2.2, 8); // a soft one behind the viewer, so that the brass is never too dark to read
  const maker = new PMREMGenerator(renderer);
  const made = maker.fromScene(room, 0.035).texture;
  maker.dispose();
  room.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
    object.material.dispose();
  });
  return made;
}

function paintGlow() {
  const n = 256;
  const canvas = new OffscreenCanvas(n, n);
  const pen = canvas.getContext("2d", PAPER);
  if (pen) {
    const glow = pen.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    glow.addColorStop(0, "rgba(150, 110, 255, 0.75)");
    glow.addColorStop(0.45, "rgba(118, 86, 255, 0.42)");
    glow.addColorStop(0.62, "rgba(190, 96, 220, 0.2)");
    glow.addColorStop(1, "rgba(60, 40, 160, 0)");
    pen.fillStyle = glow;
    pen.fillRect(0, 0, n, n);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** The aura: a small living ball of light in the middle of the wheel. */
function makeAura() {
  const uniforms = { time: { value: 0 }, strength: { value: 1 } };
  const ball = new Mesh(
    new SphereGeometry(0.15, 56, 40),
    new ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: `
        varying vec3 vNormal; varying vec3 vView; varying vec3 vPlace;
        void main() {
          vec4 seen = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal); vView = normalize(-seen.xyz); vPlace = position * 6.6;
          gl_Position = projectionMatrix * seen;
        }`,
      fragmentShader: `
        uniform float time; uniform float strength;
        varying vec3 vNormal; varying vec3 vView; varying vec3 vPlace;
        void main() {
          float facing = max(dot(normalize(vNormal), normalize(vView)), 0.0);
          float a = 0.5 + 0.5 * sin(vPlace.y * 2.6 + time * 0.6 + sin(vPlace.x * 2.1 + time * 0.4) * 1.5);
          float b = 0.5 + 0.5 * sin(vPlace.x * 3.0 - time * 0.45 + sin(vPlace.y * 1.7 - time * 0.3));
          vec3 colour = mix(vec3(0.30, 0.13, 0.78), vec3(1.0, 0.58, 0.90), a * 0.8);
          colour = mix(colour, vec3(0.36, 0.88, 0.97), b * 0.4);
          colour = colour * (0.5 + 0.6 * facing) + vec3(1.0, 0.88, 0.97) * pow(1.0 - facing, 2.2);
          gl_FragColor = vec4(colour, strength);
        }`,
    }),
  );
  ball.position.z = 0.02;
  // It is drawn over everything, so that it never cuts through the leaning dial.
  const light = new Sprite(new SpriteMaterial({ map: paintGlow(), blending: AdditiveBlending, depthTest: false, depthWrite: false, transparent: true }));
  light.scale.setScalar(0.95);
  light.renderOrder = 5;
  const group = new Group();
  group.add(ball, light);
  return {
    group,
    update(time: number, strength: number) {
      uniforms.time.value = time;
      uniforms.strength.value = strength;
      ball.visible = strength > 0.01;
      ball.scale.setScalar(Math.max(0.001, 0.4 + 0.6 * strength) * (1 + Math.sin(time * 0.9) * 0.025));
      (light.material as SpriteMaterial).opacity = 0.08 + 0.8 * strength;
    },
  };
}

function makeStars() {
  let seed = 5;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const places: number[] = [];
  for (let i = 0; i < 110; i++) {
    const a = next() * Math.PI * 2;
    const r = 1.05 + next() * 0.55;
    places.push(Math.cos(a) * r, Math.sin(a) * r, -0.6 + next() * 0.9);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(places, 3));
  return new Points(geometry, new PointsMaterial({ color: 0xfde6ae, size: 0.011, map: paintGlow(), transparent: true, opacity: 0.9, depthWrite: false, blending: AdditiveBlending }));
}

