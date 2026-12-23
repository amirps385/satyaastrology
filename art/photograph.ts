// Photographs the 3D wheel from straight ahead, for the light version of the page. See README.md in this folder.
//   "disc"  the engraved wheel in even light, so that it can turn without its light turning with it
//   "even"  a plain wheel in the same even light
//   "lit"   a plain wheel under the lamps of the 3D scene. The difference between these two is the light itself.
import {
  ACESFilmicToneMapping,
  BackSide,
  CircleGeometry,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TextureLoader,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { ring } from "@/components/sky/layout";
import { brass, makeRing, makeSurroundings } from "@/components/sky/wheelScene";
import { paintDial } from "./dial";

export const dialPicture = () => (paintDial().image as HTMLCanvasElement).toDataURL("image/png");

export async function photograph(engraving: string, size: number, kind: "disc" | "even" | "lit") {
  const canvas = document.createElement("canvas");
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(size, size, false);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.001, 1.001, 1.001, -1.001, 0.1, 10);
  camera.position.z = 5;

  if (kind === "lit") {
    scene.environment = makeSurroundings(renderer);
    const lamps = [
      [0xffedcf, 5.2, -1.6, 2.2, 3.2],
      [0xa48cff, 3.2, 3, -2.4, 2.2],
      [0xff9fd8, 1.6, -3, -2, 1.6],
    ];
    for (const [colour, strength, x, y, z] of lamps) {
      const lamp = new DirectionalLight(colour, strength);
      lamp.position.set(x, y, z);
      scene.add(lamp);
    }
  } else {
    // the same from every side: bright in front and darker at the edges, so that rounded corners still show
    const room = new Scene();
    room.add(
      new Mesh(
        new SphereGeometry(20, 48, 32),
        new ShaderMaterial({
          side: BackSide,
          vertexShader:
            "varying vec3 v; void main() { v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
          fragmentShader:
            "varying vec3 v; void main() { float f = smoothstep(-0.2, 1.0, normalize(v).z); gl_FragColor = vec4(vec3(1.0, 0.88, 0.68) * (0.10 + 1.25 * f * f), 1.0); }",
        }),
      ),
    );
    scene.environment = new PMREMGenerator(renderer).fromScene(room, 0.02).texture;
  }

  const cut = await new TextureLoader().loadAsync(engraving);
  cut.anisotropy = 8;
  const engraved = brass(cut);
  const plain = brass();
  let face = engraved;
  if (kind !== "disc") {
    face = brass();
    face.anisotropy = engraved.anisotropy;
    face.anisotropyMap = engraved.anisotropyMap;
  }
  scene.add(
    makeRing(ring.outer.from, ring.outer.to, 0.075, face, plain),
    makeRing(ring.inner.from, ring.inner.to, 0.055, face, plain),
  );

  if (kind === "disc") {
    const back = new Mesh(new CircleGeometry(0.965, 160), new MeshBasicMaterial({ color: 0x06041a }));
    back.position.z = -0.05;
    const dial = new Mesh(new CircleGeometry(ring.dial + 0.004, 160), new MeshBasicMaterial({ map: paintDial() }));
    dial.position.z = -0.034;
    const track = new Mesh(new TorusGeometry(ring.track, 0.0024, 8, 260), plain);
    track.position.z = -0.03;
    scene.add(back, dial, track);
  }
  await renderer.compileAsync(scene, camera);
  renderer.render(scene, camera);
  return canvas.toDataURL("image/png");
}
