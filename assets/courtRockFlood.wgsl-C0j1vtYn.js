import{COURT_FOLDS_WGSL as e}from"./courtRockDrawn.wgsl-3Bc2kJWC.js";import{C as t}from"./lookWorker-DKvpomj6.js";const n=`
${e}
${t(`terHash2`)}
/** The light in the wall, seen along h metres (which = 0: it faces z, 1: x) at height y; eye = towards the eye, in the wall: along it, up, out of it. */
fn crDeep(h: f32, y: f32, eye: vec3f, px: f32, time: f32) -> vec3f {
  // (water bends the look: it goes in steeper than it came)
  let into = max(sqrt(1.0 - 0.56 * (1.0 - eye.z * eye.z)), 0.5); let slip = -eye.xy * 0.75 / into; let sway = vec2f(0.10 * sin(y * 0.5 + time * 0.35), 0.06 * sin(h * 0.4 + time * 0.27));
  return drownedCity(vec2f(h, y) + sway, slip, px);
}
fn courtRock(nat: TerLayer, p: vec2f, y: f32, n0: vec3f, turned: f32, past: f32, gold: f32, crack: f32, px: f32, time: f32) -> TerLayer {
  var o = nat;
  let steep = smoothstep(0.16, 0.46, 1.0 - n0.y); let wx = smoothstep(0.34, 0.66, abs(n0.x) / (abs(n0.x) + abs(n0.z) + 1e-4));
  let broad = terNoise(p + vec2f(y * 0.7, -y * 0.4), 31.0, px); let nl = dot(nat.albedo, vec3f(0.32, 0.48, 0.20)); let V = normalize(terU.eye.xyz - vec3f(p.x, y, p.y));
  var W = vec4f(0.4, 0.0, 0.0, 0.0); var slope = vec2f(0.0); var inside = vec3f(0.0); let wall = smoothstep(0.22, 0.46, 1.0 - n0.y); let sheer = smoothstep(0.40, 0.58, 1.0 - n0.y);
  if (steep > 0.0) {
    let lean = 0.26; let sx = select(-1.0, 1.0, n0.z > 0.0); let sz = select(1.0, -1.0, n0.x > 0.0); let see = sheer * (1.0 - gold) * turned;
    if (wx < 1.0) { let a = crWall(p.x - sx * lean * y, y, px); W = a; slope.x = a.y * (1.0 - wx); if (see > 0.0) { inside += crDeep(p.x, y, vec3f(V.x, V.y, abs(V.z)), px, time) * (1.0 - wx); } }
    if (wx > 0.0) { let b = crWall(p.y - sz * lean * y + 40.0, y, px); W = select(mix(W, b, wx), b, wx >= 1.0); slope.y = b.y * wx; if (see > 0.0) { inside += crDeep(p.y + 40.0, y, vec3f(V.z, V.y, abs(V.x)), px, time) * wx; } }
  }
  let ground = 0.46 + 0.50 * (broad.r - 0.5) + 0.30 * (smoothstep(0.03, 0.34, nl) - 0.5);
  let tone = clamp(mix(ground, W.x + 0.22 * (broad.r - 0.5), steep), 0.0, 1.0); let deep = W.z * steep; let crest = W.w * steep;
  // the ground at its foot is the black stone the lake left, and so are the folds that stand out; water hangs in the hollows, torn along its sides
  let hang = W.x + 0.30 * (broad.g - 0.5) + 0.16 * (terNoise(vec2f(p.x + p.y, y * 0.5), 2.6, px).r - 0.5); let water = wall * smoothstep(0.62, 0.50, hang); let torn = wall * smoothstep(0.70, 0.60, hang) * (1.0 - smoothstep(0.56, 0.48, hang)) * (1.0 - smoothstep(0.10, 0.40, px));
  let stone = mix(vec3f(0.0170, 0.0142, 0.0232), vec3f(0.112, 0.096, 0.142), tone) * mix(1.75, 1.10, terU.mood.x) * (1.0 - 0.55 * deep);
  var c0 = mix(stone, mix(vec3f(0.007, 0.006, 0.014), vec3f(0.030, 0.025, 0.052), tone) * mix(1.5, 1.0, terU.mood.x), water); c0 = mix(c0, vec3f(0.150, 0.135, 0.200), torn * 0.55);
  // (between the wall and the lake the stone never dried: a film of water in all its hollows)
  let film = (1.0 - steep) * smoothstep(0.42, 0.62, broad.g + 0.25 * (0.5 - tone)) * (1.0 - gold); c0 = mix(c0, c0 * vec3f(0.42, 0.40, 0.52), film);
  let gilt = smoothstep(0.86, 1.0, W.w) * steep * (1.0 - smoothstep(0.05, 0.16, px)) * 0.8;
  var pale = mix(vec3f(0.30, 0.265, 0.235), vec3f(0.60, 0.555, 0.475), tone); pale = mix(pale, pale * vec3f(0.50, 0.48, 0.60), deep * 0.85); pale = mix(pale, vec3f(0.72, 0.43, 0.13), gilt);
  o.albedo = mix(nat.albedo, mix(c0, pale, gold), turned);
  o.rough = mix(nat.rough, mix(mix(mix(mix(0.56, 0.30, deep), 0.52, water), 0.16, film), mix(0.66, 0.30, gilt), gold), turned); o.metal = mix(nat.metal, 0.9 * gilt * gold, turned);
  o.dn = mix(nat.dn, nat.dn * (1.0 - 0.97 * steep) - slope * steep * (1.0 - 0.6 * water * (1.0 - gold)), turned); o.dy = mix(nat.dy, nat.dy * (1.0 - steep), turned); o.ao = mix(nat.ao, mix(nat.ao, 1.0, steep) * (1.0 - 0.45 * deep), turned);
  // where a fold stands out the water is thin, and light runs up its edge; in the hollows one sees deepest
  let run = 0.70 + 0.30 * sin(y * 0.45 - time * 0.55 + broad.g * 9.0);
  o.emis = terU.glow * turned * (1.0 - gold) * water * (inside * sheer * (1.0 - 0.55 * crest) * (0.55 + 0.45 * smoothstep(0.75, 0.35, W.x)) + vec3f(0.12, 0.060, 0.42) * run * 0.05);
  return o;
}
`;export{n as COURT_ROCK_FLOOD_WGSL};