"use client";

import { useEffect, useRef, useState } from "react";
import { whenIdle } from "@/lib/when-idle";
import { Camera, Geometry, Mesh, Program, Renderer, Texture, Transform, Vec3 } from "ogl";

// One WebGL scene, 1000 x 600 units, floor at y = 0: a statue mesh with a ring of cards above its face.
// The statue only sways, so the mesh and its pictures leave out the back.
// public/hero/statue.mesh is a gzip of: uint32 vertices n, uint32 indices m, int16 positions (tenths of a unit),
// uint16 triangles, int8 normals. Each is stored axis by axis; positions and triangles as differences.
const HEIGHT = 600, WIDTH = 1000, EYE = 2100, TAU = Math.PI * 2;
const PICTURE = { x: 26, scale: 0.5, w: 1448, h: 1086 }; // the portrait's pixels to scene units
const STATUE = { y: -30, scale: 0.93 };
// seen from below: the near cards pass over the hair, the far ones behind the head, and the face stays clear
const RING = { y: 356, radius: 335, seconds: 56, tilt: [-0.274, 0.049] };
// angle in degrees, height above the ring; same order as the cards in scripts/hero-cards.html
const CARDS = [[-18, 10], [22, -14], [62, 10], [102, -14], [142, 10], [182, -14], [222, 10], [262, -14], [302, 4]];

const STATUE_VERT = /* glsl */ `
attribute vec3 position, normal;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
varying vec3 vRest, vRestNormal, vNormal, vPos;
void main() {
  vRest = position * .1; vRestNormal = normal;
  vNormal = mat3(modelMatrix) * normal;
  vec4 p = modelMatrix * vec4(vRest, 1.);
  vPos = p.xyz;
  gl_Position = projectionMatrix * viewMatrix * p;
}`;

// The front wears the portrait itself. Light is applied as "now divided by at rest", so facing us it is untouched.
const STATUE_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tFront, tSide;
uniform vec3 uKey, uEye;
uniform float uOn;
varying vec3 vRest, vRestNormal, vNormal, vPos;
vec3 lit(vec3 n, vec3 key) {
  return vec3(.2, .19, .2) + vec3(1., .86, .68) * max(dot(n, key) * .8 + .2, 0.) + vec3(.1, .26, .75) * pow(max(dot(n, vec3(-.93, .2, -.3)), 0.), 1.5);
}
void main() {
  vec3 rest = normalize(vRestNormal), n = normalize(vNormal), key = normalize(uKey);
  vec2 uv = vec2((vRest.x + ${PICTURE.x}.) / ${PICTURE.w * PICTURE.scale}. + .5, vRest.y / ${PICTURE.h * PICTURE.scale}.);
  float front = smoothstep(.12, .34, rest.z);
  // the sides share one picture: near side in its left half, far side in its right half
  vec3 stone = texture2D(tSide, vec2(clamp(vRest.z / 640. + .5, .002, .998) * .5 + step(0., rest.x) * .5, uv.y)).rgb;
  vec3 now = lit(n, key), c = pow(stone, vec3(2.2)) * now * 1.25, face = pow(texture2D(tFront, uv).rgb, vec3(2.2));
  c = mix(c, face * clamp(now / lit(rest, normalize(vec3(.62, .5, .6))), .25, 1.9), front);
  vec3 v = normalize(uEye - vPos);
  c += (stone * vec3(1., .85, .62) * pow(max(dot(n, normalize(key + v)), 0.), 24.) * .5 + vec3(.12, .25, .6) * pow(1. - max(dot(n, v), 0.), 3.) * .22) * (1. - front * .75);
  float alpha = smoothstep(16., 95., vPos.y) * smoothstep(400., 300., abs(vPos.x));
  gl_FragColor = vec4(pow(c * uOn, vec3(1. / 2.2)) * alpha, alpha);
}`;

const CARD_VERT = /* glsl */ `
attribute vec3 position, normal;
attribute vec2 uv, cell;
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
varying vec2 vUv, vCell; varying vec3 vNormal;
void main() {
  vUv = uv; vCell = cell; vNormal = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.);
}`;

// The far side of the ring is seen from behind: its picture is flipped so the words still read, and it is dimmed.
const CARD_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tCards;
uniform float uFar, uOn;
varying vec2 vUv, vCell; varying vec3 vNormal;
void main() {
  vec2 local = vec2(mix(vUv.x, 1. - vUv.x, uFar), vUv.y);
  vec4 c = texture2D(tCards, (vCell + mix(vec2(.006), vec2(.994), local)) / 3.);
  float facing = abs(normalize(vNormal).z);
  gl_FragColor = vec4(c.rgb * mix(mix(.62, 1., facing), mix(.2, .42, facing), uFar), c.a) * uOn;
}`;

function ringGeometry(gl: Renderer["gl"]) {
  const N = 14, half = 0.285, tall = 44;
  const position: number[] = [], normal: number[] = [], uv: number[] = [], cell: number[] = [], index: number[] = [];
  CARDS.forEach(([degrees, y], c) => {
    for (let i = 0; i <= N; i++) for (const v of [0, 1]) {
      const a = (degrees * Math.PI) / 180 + (i / N * 2 - 1) * half, s = Math.sin(a), z = Math.cos(a);
      position.push(s * RING.radius, y + (1 - v * 2) * tall, z * RING.radius);
      normal.push(s, 0, z);
      uv.push(i / N, v);
      cell.push(c % 3, Math.floor(c / 3));
      if (i < N && v === 0) { const k = c * (N + 1) * 2 + i * 2; index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); }
    }
  });
  const f = (size: number, data: number[]) => ({ size, data: new Float32Array(data) });
  return new Geometry(gl, { position: f(3, position), normal: f(3, normal), uv: f(2, uv), cell: f(2, cell), index: { data: new Uint16Array(index) } });
}

async function statueGeometry(gl: Renderer["gl"], url: string) {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error("no statue");
  const buf = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const [n, m] = new Uint32Array(buf, 0, 2);
  const undo = <T extends Int16Array | Uint16Array>(from: T, to: T, count: number) => {
    for (let axis = 0; axis < 3; axis++) for (let i = 0, sum = 0; i < count; i++) to[i * 3 + axis] = sum += from[axis * count + i];
    return to;
  };
  const direction = new Int8Array(buf, 8 + n * 6 + m * 2, n * 3), normal = new Int8Array(n * 4);
  for (let axis = 0; axis < 3; axis++) for (let i = 0; i < n; i++) normal[i * 4 + axis] = direction[axis * n + i];
  // WebGL wants attributes on 4-byte steps, hence floats for the positions and a spare byte in the normals
  return new Geometry(gl, {
    position: { size: 3, data: Float32Array.from(undo(new Int16Array(buf, 8, n * 3), new Int16Array(n * 3), n)) },
    normal: { size: 3, type: gl.BYTE, stride: 4, normalized: true, data: normal },
    index: { data: undo(new Uint16Array(buf, 8 + n * 6, m), new Uint16Array(m), m / 3) },
  });
}

// decoded away from the main thread, already the right way up for WebGL
const picture = (name: string, options: ImageBitmapOptions) => fetch(`/hero/${name}.webp`).then((r) => r.blob()).then((b) => createImageBitmap(b, options));
const UPRIGHT: ImageBitmapOptions = { imageOrientation: "flipY", premultiplyAlpha: "none" };

function startScene(el: HTMLDivElement, fail: () => void) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer: Renderer;
  try {
    renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: true, dpr: Math.min(2, devicePixelRatio) });
  } catch {
    fail();
    return () => {};
  }
  const gl = renderer.gl, canvas = gl.canvas as HTMLCanvasElement;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  el.appendChild(canvas);

  const camera = new Camera(gl, { fov: (Math.atan(HEIGHT / 2 / EYE) * 360) / Math.PI, aspect: WIDTH / HEIGHT, near: 800, far: 3400 });
  camera.position.set(0, HEIGHT / 2, EYE);
  camera.lookAt(new Vec3(0, HEIGHT / 2, 0));

  const texture = (image: ImageBitmap) => new Texture(gl, { image: image as unknown as HTMLCanvasElement, flipY: false, generateMipmaps: true, minFilter: gl.LINEAR_MIPMAP_LINEAR, anisotropy: 8 });
  const scene = new Transform(), statue = new Transform(), ring = new Transform(), wheel = new Transform();
  statue.position.set(PICTURE.x, STATUE.y, 0);
  statue.scale.set(STATUE.scale);
  statue.setParent(scene);
  ring.position.set(PICTURE.x, RING.y, 0);
  ring.setParent(scene);
  wheel.setParent(ring);
  const key = [0.62, 0.5, 0.6], on = { value: still ? 1 : 0 };

  let raf = 0, last = 0, time = 0, ready = false, visible = true, gone = false;
  let yaw = 0, pitch = 0;
  let pointer: [number, number] | null = null;
  let slow = 0;

  const draw = () => {
    statue.rotation.set(pitch, yaw, 0);
    ring.rotation.set(RING.tilt[0] + pitch * 0.7, 0, RING.tilt[1] - (pointer?.[0] ?? 0) * 0.03);
    wheel.rotation.y = -(time / RING.seconds) * TAU - (1 - on.value) * 1.2;
    renderer.render({ scene, camera, sort: false, frustumCull: false });
  };
  const size = () => {
    renderer.setSize(el.clientWidth, el.clientHeight);
    canvas.style.width = canvas.style.height = "100%";
    if (ready) draw();
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const gap = now - (last || now), dt = Math.min(0.05, gap / 1000);
    last = now;
    time += dt;
    // a device that cannot keep up gets fewer pixels, not fewer frames
    slow = gap > 21 && gap < 200 ? slow + 1 : Math.max(0, slow - 0.25);
    if (slow > 14 && renderer.dpr > 1) { renderer.dpr = Math.max(1, renderer.dpr * 0.75); slow = 0; size(); }

    const ease = (rate: number) => 1 - Math.exp(-dt * rate);
    const [x, y] = pointer ?? [Math.sin(time * 0.45) * 0.6, Math.cos(time * 0.33) * 0.3];
    yaw += (x * 0.1 - yaw) * ease(2.2);
    pitch += (-y * 0.035 - pitch) * ease(2.2);
    key[0] += (0.62 + x * 0.4 - key[0]) * ease(3);
    key[1] += (0.5 + y * 0.35 - key[1]) * ease(3);
    on.value = Math.min(1, time / 1.6);
    draw();
  };
  const play = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (ready && visible && !still) raf = requestAnimationFrame(frame);
  };

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "touch") pointer = [(e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2];
  };
  const leave = () => { pointer = null; };
  const lost = () => { cancelAnimationFrame(raf); if (!gone) fail(); };

  const small = innerWidth < 768 ? "-sm" : "";
  Promise.all([statueGeometry(gl, "/hero/statue.mesh"), picture(`statue-front${small}`, UPRIGHT), picture("statue-side", UPRIGHT), picture("cards", { premultiplyAlpha: "premultiply" })]).then(([geometry, front, side, cards]) => {
    if (gone) return;
    new Mesh(gl, { geometry, program: new Program(gl, {
      vertex: STATUE_VERT, fragment: STATUE_FRAG, transparent: true, cullFace: gl.BACK,
      uniforms: { tFront: { value: texture(front) }, tSide: { value: texture(side) }, uKey: { value: key }, uEye: { value: camera.position }, uOn: on },
    }) }).setParent(statue);
    const around = ringGeometry(gl), atlas = texture(cards);
    for (const far of [1, 0]) {
      const program = new Program(gl, { vertex: CARD_VERT, fragment: CARD_FRAG, transparent: true, cullFace: far ? gl.FRONT : gl.BACK, uniforms: { tCards: { value: atlas }, uFar: { value: far }, uOn: on } });
      program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      new Mesh(gl, { geometry: around, program }).setParent(wheel);
    }
    ready = true;
    size();
    play();
  }).catch(lost);

  const ro = new ResizeObserver(size);
  ro.observe(el);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); });
  io.observe(el);
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  canvas.addEventListener("webglcontextlost", lost);
  return () => {
    gone = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("webglcontextlost", lost);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}

/** The statue and its cards. The head and the light lean a little towards the pointer. */
export default function HeroScene({ className = "", alt }: { className?: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stop = () => {};
    const cancel = whenIdle(() => { stop = startScene(host.current!, () => setFailed(true)); });
    return () => { cancel(); stop(); };
  }, []);

  return (
    <div ref={host} role="img" aria-label={alt} className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element -- plain fallback when WebGL is missing */}
      {failed && <img src="/hero/statue.webp" alt="" className="h-full w-full object-contain object-bottom" />}
    </div>
  );
}
