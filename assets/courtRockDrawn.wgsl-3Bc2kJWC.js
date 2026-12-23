const e=`
/** Metres the lake climbs further up a wall than foot.ts says, as soon as it comes near the foot of it: over the shoulders of the mountains, so that no level
 *  beds of the natural rock stand over the city. */
const CR_HIGHER = 64.0;
/** One set of folds across h (metres along the wall) at height y: x how far up a face lies (0 hollow .. 1 crest), y its slope along h, z which
 *  fold it is (0..1). A fold is lopsided: a long face and a short one. */
fn crFold(h: f32, period: f32, salt: f32) -> vec3f {
  let u = h / period; let k = floor(u); let f = u - k; let r = terHash2(vec2i(i32(k), i32(salt)));
  let a = 0.58 + 0.24 * (r.x - 0.5); let up = f < a; let t = select((1.0 - f) / (1.0 - a), f / a, up);
  // (hollow faces: they steepen towards the crest)
  let e = t * t * 0.62 + t * 0.38; let de = t * 1.24 + 0.38;
  return vec3f(e, de * select(-1.0 / (1.0 - a), 1.0 / a, up) / period, r.y);
}
/** A wall at h metres along it and height y: x = how light its stone is (0..1), y = its slope along h, z = how deep in a hollow, w = how near a crest.
 *  Three or four great folds to a screen and lesser ones between them, all long lines: nothing here is cut out of a noise, or it curdles. */
fn crWall(h: f32, y: f32, px: f32) -> vec4f {
  let way = h + 0.75 * sin(y * 0.16 + 1.3) + 0.35 * sin(y * 0.39 + h * 0.06); let way2 = h + 0.55 * sin(y * 0.23 + 2.6 + h * 0.11);
  let A = crFold(way, 10.5, 3.0); let B = crFold(way2 + 2.1, 3.7, 41.0);
  // each fold dies out and comes back at heights of its own; the lesser ones are lost from far away
  let a = smoothstep(-0.75, 0.35, sin(y * 0.10 + A.z * 6.2832)); let b = 0.55 * smoothstep(-0.2, 0.8, sin(y * 0.21 + B.z * 6.2832)) * (1.0 - smoothstep(0.08, 0.30, px));
  let grain = terNoise(vec2f(way, y * 0.06), 3.3, px).r - 0.5;
  // it has broken across, askew, in long pieces, each of its own tone: that says stone, and not cloth
  let bv = y * 0.075 + way * (A.z - 0.42) * 0.26 + A.z * 7.0; let bk = floor(bv); let bh = terHash2(vec2i(i32(bk), i32(A.z * 9000.0))); let edge = min(bv - bk, 1.0 - bv + bk); let brk = (1.0 - smoothstep(0.004, 0.012 + px * 0.10, edge)) * step(0.55, bh.x) * min(1.0, 0.06 / max(px, 1e-3));
  return vec4f(0.40 + 0.34 * A.x * a + 0.16 * B.x * b + 0.20 * grain + 0.13 * (bh.y - 0.5) - 0.22 * brk, A.y * a * 1.8 + B.y * b * 0.7, max((1.0 - smoothstep(0.0, 0.34, A.x)) * a, 0.8 * (1.0 - smoothstep(0.0, 0.30, B.x)) * b), max(smoothstep(0.80, 1.0, A.x) * a, smoothstep(0.78, 1.0, B.x) * b));
}
`,t=`
${e}
/** turned = how far it is the Court's here (0..1), past = metres the change has climbed past this point, gold = 0..1. */
fn courtRock(nat: TerLayer, p: vec2f, y: f32, n0: vec3f, turned: f32, past: f32, gold: f32, crack: f32, px: f32, time: f32) -> TerLayer {
  var o = nat;
  let steep = smoothstep(0.16, 0.46, 1.0 - n0.y); let wx = smoothstep(0.34, 0.66, abs(n0.x) / (abs(n0.x) + abs(n0.z) + 1e-4));
  let broad = terNoise(p + vec2f(y * 0.7, -y * 0.4), 31.0, px); let nl = dot(nat.albedo, vec3f(0.32, 0.48, 0.20));
  // the wall is seen along x or along z, whichever way it faces, and in a bend as something between the two. It leans with the turn
  var W = vec4f(0.4, 0.0, 0.0, 0.0); var slope = vec2f(0.0);
  if (steep > 0.0) {
    let lean = 0.26; let sx = select(-1.0, 1.0, n0.z > 0.0); let sz = select(1.0, -1.0, n0.x > 0.0);
    if (wx < 1.0) { let a = crWall(p.x - sx * lean * y, y, px); W = a; slope.x = a.y * (1.0 - wx); }
    if (wx > 0.0) { let b = crWall(p.y - sz * lean * y + 40.0, y, px); W = select(mix(W, b, wx), b, wx >= 1.0); slope.y = b.y * wx; }
  }
  let ground = 0.46 + 0.50 * (broad.r - 0.5) + 0.30 * (smoothstep(0.03, 0.34, nl) - 0.5);
  let tone = clamp(mix(ground, W.x + 0.22 * (broad.r - 0.5), steep), 0.0, 1.0); let deep = W.z * steep; let crest = W.w * steep;
  // (by day it stands in its own shadow: a shade paler then, or it is a black hole)
  var c = mix(vec3f(0.0170, 0.0142, 0.0232), vec3f(0.112, 0.096, 0.142), tone) * mix(1.75, 1.10, terU.mood.x);
  c *= 1.0 - 0.55 * deep; c = mix(c, vec3f(0.160, 0.140, 0.196), crest * 0.40);
  // golden: white, violet-grey in its hollows, a hair of gold on the great crests
  let gilt = smoothstep(0.86, 1.0, W.w) * steep * (1.0 - smoothstep(0.05, 0.16, px)) * 0.8;
  var pale = mix(vec3f(0.30, 0.265, 0.235), vec3f(0.60, 0.555, 0.475), tone); pale = mix(pale, pale * vec3f(0.50, 0.48, 0.60), deep * 0.85); pale = mix(pale, vec3f(0.72, 0.43, 0.13), gilt);
  o.albedo = mix(nat.albedo, mix(c, pale, gold), turned);
  o.rough = mix(nat.rough, mix(mix(0.56, 0.30, deep), mix(0.66, 0.30, gilt), gold), turned); o.metal = mix(nat.metal, 0.9 * gilt * gold, turned);
  o.dn = mix(nat.dn, nat.dn * (1.0 - 0.97 * steep) - slope * steep, turned); o.dy = mix(nat.dy, nat.dy * (1.0 - steep), turned); o.ao = mix(nat.ao, mix(nat.ao, 1.0, steep) * (1.0 - 0.45 * deep), turned);
  o.emis = vec3f(0.0);
  return o;
}
`;export{e as COURT_FOLDS_WGSL,t as COURT_ROCK_DRAWN_WGSL};