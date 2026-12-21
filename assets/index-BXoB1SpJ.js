(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e,t,n){let r=e.res-1,i=(t/e.size+.5)*r,a=(n/e.size+.5)*r;i=i<0?0:i>r?r:i,a=a<0?0:a>r?r:a;let o=Math.floor(i),s=Math.floor(a);o>=r&&(o=r-1),s>=r&&(s=r-1);let c=i-o,l=a-s,u=s*e.res+o,d=e.heights[u],f=e.heights[u+1],p=e.heights[u+e.res],m=e.heights[u+e.res+1];return(d+(f-d)*c)*(1-l)+(p+(m-p)*c)*l}var t=1/60,n=[[.02,.5,.44],[.85,.1,.12]],r={create:(e=0,t=0,n=0)=>new Float32Array([e,t,n]),set(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e},copy(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e},add(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e[2]=t[2]+n[2],e},sub(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e},scale(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e},addScaled(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e},dot:(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],cross(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e},len:e=>Math.hypot(e[0],e[1],e[2]),dist:(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),normalize(e,t){let n=Math.hypot(t[0],t[1],t[2]);if(n>1e-12){let r=1/n;e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r}else e[0]=0,e[1]=0,e[2]=0;return e},lerp(e,t,n,r){return e[0]=t[0]+(n[0]-t[0])*r,e[1]=t[1]+(n[1]-t[1])*r,e[2]=t[2]+(n[2]-t[2])*r,e}},i={create:()=>{let e=new Float32Array(16);return e[0]=e[5]=e[10]=e[15]=1,e},identity(e){for(let t=0;t<16;t++)e[t]=0;return e[0]=e[5]=e[10]=e[15]=1,e},copy(e,t){for(let n=0;n<16;n++)e[n]=t[n];return e},mul(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15];for(let t=0;t<4;t++){let y=n[t*4],b=n[t*4+1],x=n[t*4+2],S=n[t*4+3];e[t*4]=r*y+s*b+d*x+h*S,e[t*4+1]=i*y+c*b+f*x+g*S,e[t*4+2]=a*y+l*b+p*x+_*S,e[t*4+3]=o*y+u*b+m*x+v*S}return e},fromRT(e,t,n,r=1){let i=t[0],a=t[1],o=t[2],s=t[3],c=i*i,l=a*a,u=o*o,d=i*a,f=i*o,p=a*o,m=s*i,h=s*a,g=s*o;return e[0]=(1-2*(l+u))*r,e[1]=2*(d+g)*r,e[2]=2*(f-h)*r,e[3]=0,e[4]=2*(d-g)*r,e[5]=(1-2*(c+u))*r,e[6]=2*(p+m)*r,e[7]=0,e[8]=2*(f+h)*r,e[9]=2*(p-m)*r,e[10]=(1-2*(c+l))*r,e[11]=0,e[12]=n[0],e[13]=n[1],e[14]=n[2],e[15]=1,e},perspective(e,t,n,r,i){let a=1/Math.tan(t*.5);for(let t=0;t<16;t++)e[t]=0;return e[0]=a/n,e[5]=a,e[10]=i/(r-i),e[11]=-1,e[14]=r*i/(r-i),e},perspectiveReverseZ(e,t,n,r){let i=1/Math.tan(t*.5);for(let t=0;t<16;t++)e[t]=0;return e[0]=i/n,e[5]=i,e[10]=0,e[11]=-1,e[14]=r,e},ortho(e,t,n,r,i,a,o){for(let t=0;t<16;t++)e[t]=0;return e[0]=2/(n-t),e[5]=2/(i-r),e[10]=1/(a-o),e[12]=(t+n)/(t-n),e[13]=(r+i)/(r-i),e[14]=a/(a-o),e[15]=1,e},lookAt(e,t,n,r){let i=t[0]-n[0],a=t[1]-n[1],o=t[2]-n[2],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=r[1]*o-r[2]*a,l=r[2]*i-r[0]*o,u=r[0]*a-r[1]*i;s=Math.hypot(c,l,u)||1,c/=s,l/=s,u/=s;let d=a*u-o*l,f=o*c-i*u,p=i*l-a*c;return e[0]=c,e[1]=d,e[2]=i,e[3]=0,e[4]=l,e[5]=f,e[6]=a,e[7]=0,e[8]=u,e[9]=p,e[10]=o,e[11]=0,e[12]=-(c*t[0]+l*t[1]+u*t[2]),e[13]=-(d*t[0]+f*t[1]+p*t[2]),e[14]=-(i*t[0]+a*t[1]+o*t[2]),e[15]=1,e},invert(e,t){let n=t[0],r=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n*c-r*s,b=n*l-a*s,x=n*u-o*s,S=r*l-a*c,C=r*u-o*c,w=a*u-o*l,T=d*g-f*h,E=d*_-p*h,D=d*v-m*h,O=f*_-p*g,k=f*v-m*g,A=p*v-m*_,j=y*A-b*k+x*O+S*D-C*E+w*T;return Math.abs(j)<1e-20?i.identity(e):(j=1/j,e[0]=(c*A-l*k+u*O)*j,e[1]=(a*k-r*A-o*O)*j,e[2]=(g*w-_*C+v*S)*j,e[3]=(p*C-f*w-m*S)*j,e[4]=(l*D-s*A-u*E)*j,e[5]=(n*A-a*D+o*E)*j,e[6]=(_*x-h*w-v*b)*j,e[7]=(d*w-p*x+m*b)*j,e[8]=(s*k-c*D+u*T)*j,e[9]=(r*D-n*k-o*T)*j,e[10]=(h*C-g*x+v*y)*j,e[11]=(f*x-d*C-m*y)*j,e[12]=(c*E-s*O-l*T)*j,e[13]=(n*O-r*E+a*T)*j,e[14]=(g*b-h*S-_*y)*j,e[15]=(d*S-f*b+p*y)*j,e)},transformPoint(e,t,n){let r=n[0],i=n[1],a=n[2],o=t[3]*r+t[7]*i+t[11]*a+t[15]||1;return e[0]=(t[0]*r+t[4]*i+t[8]*a+t[12])/o,e[1]=(t[1]*r+t[5]*i+t[9]*a+t[13])/o,e[2]=(t[2]*r+t[6]*i+t[10]*a+t[14])/o,e},transformDir(e,t,n){let r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r+t[4]*i+t[8]*a,e[1]=t[1]*r+t[5]*i+t[9]*a,e[2]=t[2]*r+t[6]*i+t[10]*a,e}},a=(e,t,n)=>e<t?t:e>n?n:e,o=e=>e<0?0:e>1?1:e,s=(e,t,n)=>e+(t-e)*n,c=(e,t,n)=>{let r=o((n-e)/(t-e));return r*r*(3-2*r)};function l(e,t,n,r,i,a,o=1,s=1){return e.createTexture({label:t,size:[Math.max(1,n),Math.max(1,r),s],format:i,usage:a,mipLevelCount:o})}var u=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;function d(e,t,n,r,i=`fs`,a){let o=e.createShaderModule({label:t,code:n});return e.createRenderPipeline({label:t,layout:`auto`,vertex:{module:o,entryPoint:`vsFull`},fragment:{module:o,entryPoint:i,targets:r},primitive:{topology:`triangle-list`},depthStencil:a})}function f(e,t,n,r){return e.createBindGroup({label:r,layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))})}var p=class{enabled;ms={};totalMs=0;serial=0;device;querySet=null;resolveBuf=null;free=[];names=[];used=0;max;descs=[];constructor(e,t=48){if(this.device=e,this.max=t,this.enabled=e.features.has(`timestamp-query`),this.enabled){this.querySet=e.createQuerySet({type:`timestamp`,count:t*2}),this.resolveBuf=e.createBuffer({size:t*16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC});for(let e=0;e<t;e++)this.descs.push({querySet:this.querySet,beginningOfPassWriteIndex:e*2,endOfPassWriteIndex:e*2+1})}}beginFrame(){this.used=0}pass(e){if(!(!this.enabled||this.used>=this.max))return this.names[this.used]=e,this.descs[this.used++]}resolve(e){if(!this.enabled||this.used===0)return null;let t=this.used,n=this.free.pop();if(!n){if(this.pending>=6)return null;n=this.device.createBuffer({size:this.max*16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}e.resolveQuerySet(this.querySet,0,t*2,this.resolveBuf,0),e.copyBufferToBuffer(this.resolveBuf,0,n,0,t*16);let r=this.names.slice(0,t),i=n;return()=>{this.pending++,i.mapAsync(GPUMapMode.READ,0,t*16).then(()=>{let e=new BigInt64Array(i.getMappedRange(0,t*16));for(let e in this.ms)this.ms[e]=0;let n=0;for(let i=0;i<t;i++){let t=Number(e[i*2+1]-e[i*2])*1e-6;t<0||t>1e3||(this.ms[r[i]]=(this.ms[r[i]]??0)+t,n+=t)}this.totalMs=n,this.serial++,i.unmap(),this.free.push(i),this.pending--}).catch(()=>{this.pending--})}}pending=0},m=`
struct Frame {
  viewProj: mat4x4f,             // world -> clip, TAA-jittered (in shadow views: the cascade matrix)
  viewProjNoJitter: mat4x4f,     // world -> clip, no jitter
  prevViewProjNoJitter: mat4x4f, // last frame's world -> clip, no jitter
  invViewProj: mat4x4f,          // inverse of viewProj (jittered)
  view: mat4x4f,                 // world -> view (right-handed, camera looks down -Z)
  cameraPos: vec4f,              // xyz = eye, w = time in seconds
  sunDir: vec4f,                 // xyz = unit vector TOWARDS the sun
  sunColor: vec4f,               // rgb = linear radiance of a white diffuse surface facing the sun
  viewport: vec4f,               // width, height, 1/width, 1/height
  jitter: vec4f,                 // xy = this frame's jitter in NDC, zw = last frame's
  misc: vec4f,                   // x = frame index, y = near plane, z = exposure, w = history valid (0/1)
  proj: vec4f,                   // x = P[0][0], y = P[1][1], z = TAA on (0/1), w = debug view id
  lodCam: vec4f,                 // xyz = main camera eye (also in shadow views), w = pixels per radian
}
`,h=e=>`${m}
@group(${e}) @binding(0) var<uniform> frame: Frame;
`,g=`
const PI = 3.14159265358979;
fn sq(x: f32) -> f32 { return x * x; }
fn pow5(x: f32) -> f32 { let x2 = x * x; return x2 * x2 * x; }
fn luma(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }
fn octEncode(n: vec3f) -> vec2f {
  let p = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  let s = vec2f(select(-1.0, 1.0, p.x >= 0.0), select(-1.0, 1.0, p.y >= 0.0));
  return select(p, (1.0 - abs(p.yx)) * s, n.z < 0.0);
}
fn octDecode(e: vec2f) -> vec3f {
  var n = vec3f(e, 1.0 - abs(e.x) - abs(e.y));
  let t = max(-n.z, 0.0);
  n.x += select(t, -t, n.x >= 0.0);
  n.y += select(t, -t, n.y >= 0.0);
  return normalize(n);
}
fn srgbToLinear(c: vec3f) -> vec3f {
  return select(pow((c + 0.055) / 1.055, vec3f(2.4)), c / 12.92, c <= vec3f(0.04045));
}
fn linearToSrgb(c: vec3f) -> vec3f {
  return select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308));
}
/** Interleaved gradient noise (Jimenez). */
fn ign(p: vec2f) -> f32 { return fract(52.9829189 * fract(dot(p, vec2f(0.06711056, 0.00583715)))); }
fn pcg(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn hashI3(p: vec3i) -> f32 {
  let h = pcg(u32(p.x) + pcg(u32(p.y) + pcg(u32(p.z))));
  return f32(h >> 8u) * (1.0 / 16777216.0);
}
fn hashI2(p: vec2i) -> f32 {
  let h = pcg(u32(p.x) + pcg(u32(p.y)));
  return f32(h >> 8u) * (1.0 / 16777216.0);
}
`,_=`
/** 3D value noise: x = value in [-1,1], yzw = gradient. */
fn noised3(x: vec3f) -> vec4f {
  let p = floor(x); let w = x - p; let ip = vec3i(p);
  let u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
  let du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
  let a = hashI3(ip); let b = hashI3(ip + vec3i(1, 0, 0));
  let c = hashI3(ip + vec3i(0, 1, 0)); let d = hashI3(ip + vec3i(1, 1, 0));
  let e = hashI3(ip + vec3i(0, 0, 1)); let f = hashI3(ip + vec3i(1, 0, 1));
  let g = hashI3(ip + vec3i(0, 1, 1)); let h = hashI3(ip + vec3i(1, 1, 1));
  let k0 = a; let k1 = b - a; let k2 = c - a; let k3 = e - a;
  let k4 = a - b - c + d; let k5 = a - c - e + g; let k6 = a - b - e + f;
  let k7 = -a + b + c - d + e - f - g + h;
  let v = k0 + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z;
  let dv = du * vec3f(
    k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z,
    k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x,
    k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y);
  return vec4f(2.0 * v - 1.0, 2.0 * dv);
}
/** 2D value noise: x = value in [-1,1], yz = gradient. */
fn noised2(x: vec2f) -> vec3f {
  let p = floor(x); let w = x - p; let ip = vec2i(p);
  let u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
  let du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
  let a = hashI2(ip); let b = hashI2(ip + vec2i(1, 0));
  let c = hashI2(ip + vec2i(0, 1)); let d = hashI2(ip + vec2i(1, 1));
  let k1 = b - a; let k2 = c - a; let k4 = a - b - c + d;
  let v = a + k1 * u.x + k2 * u.y + k4 * u.x * u.y;
  let dv = du * vec2f(k1 + k4 * u.y, k2 + k4 * u.x);
  return vec3f(2.0 * v - 1.0, 2.0 * dv);
}
`,v=`
struct GBufferOut {
  @location(0) albedo: vec4f,    // rgba8unorm-srgb: rgb = base colour (linear in, sRGB stored), a = material AO
  @location(1) normal: vec4f,    // rgba16float: xy = octahedral world normal, z = perceptual roughness, w = metallic
  @location(2) material: vec4f,  // rgba8unorm: r = MatId / 255, g = material parameter (sheen / subsurface amount),
                                 //             b = hair tangent angle / pi in the onbT/onbB frame, a = hair shift
  @location(3) emissive: vec4f,  // rgba16float: HDR emissive radiance (lighting is added on top of this target)
  @location(4) motion: vec4f,    // rg16float: uv-space motion, previous uv minus current uv
}
/** curClip / prevClip are UNJITTERED clip positions (frame.viewProjNoJitter / frame.prevViewProjNoJitter). */
fn packGBuffer(albedo: vec3f, n: vec3f, roughness: f32, metallic: f32, emissive: vec3f, ao: f32,
               matId: u32, matParam: f32, curClip: vec4f, prevClip: vec4f) -> GBufferOut {
  var o: GBufferOut;
  o.albedo = vec4f(albedo, ao);
  o.normal = vec4f(octEncode(n), roughness, metallic);
  o.material = vec4f((f32(matId) + 0.5) / 255.0, matParam, 0.0, 0.5);
  o.emissive = vec4f(emissive, 1.0);
  o.motion = vec4f((prevClip.xy / prevClip.w - curClip.xy / curClip.w) * vec2f(0.5, -0.5), 0.0, 0.0);
  return o;
}
`,y=`
struct FsIn { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn vsFull(@builtin(vertex_index) i: u32) -> FsIn {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return FsIn(vec4f(p * 2.0 - 1.0, 0.0, 1.0), vec2f(p.x, 1.0 - p.y));
}
`,b=`
fn worldFromDepth(uv: vec2f, depth: f32) -> vec3f {
  let ndc = vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, depth, 1.0);
  let w = frame.invViewProj * ndc;
  return w.xyz / w.w;
}
`,x=`
const MAT_GENERIC = 0u; const MAT_ARMOR = 1u; const MAT_CLOTH = 2u; const MAT_METAL = 3u; const MAT_EMISSIVE = 4u;
const MAT_GLASS = 5u; const MAT_RUBBER = 6u; const MAT_SKIN = 7u; const MAT_HAIR = 8u; const MAT_TERRAIN = 32u;
const MAT_FOLIAGE = 33u;
`,S=`
struct Surface {
  albedo: vec3f, n: vec3f, roughness: f32, metallic: f32, matId: u32, param: f32,
  diffuse: vec3f, f0: vec3f,
  t: vec3f,      // strand tangent (hair only)
  shift: f32,    // per-strand highlight shift, -1..1 (hair only)
}
/** Branchless orthonormal basis (Duff et al.): the frame the hair tangent angle is stored in. */
fn onbT(n: vec3f) -> vec3f {
  let s = select(-1.0, 1.0, n.z >= 0.0);
  let a = -1.0 / (s + n.z);
  return vec3f(1.0 + s * n.x * n.x * a, s * n.x * n.y * a, -s * n.x);
}
fn onbB(n: vec3f) -> vec3f {
  let s = select(-1.0, 1.0, n.z >= 0.0);
  let a = -1.0 / (s + n.z);
  return vec3f(n.x * n.y * a, s + n.y * n.y * a, -n.y);
}
/** gm = the material G-buffer texel (MatId, parameter, tangent angle, shift). */
fn makeSurface(albedo: vec3f, n: vec3f, roughness: f32, metallic: f32, gm: vec4f) -> Surface {
  var s: Surface;
  var matId = u32(gm.r * 255.0);
  // Ground cover is shaded as cloth (wrapped diffuse, sheen, light carried through); its id only matters to decals.
  if (matId == MAT_FOLIAGE) { matId = MAT_CLOTH; }
  s.albedo = albedo; s.n = n; s.roughness = clamp(roughness, 0.03, 1.0); s.metallic = metallic; s.matId = matId; s.param = gm.g;
  var dielectricF0 = 0.04;
  if (matId == MAT_GLASS) { dielectricF0 = 0.09; }
  if (matId == MAT_SKIN) { dielectricF0 = 0.028; }
  if (matId == MAT_CLOTH) { dielectricF0 = 0.03; }
  if (matId == MAT_HAIR) { dielectricF0 = 0.046; }
  s.diffuse = albedo * (1.0 - metallic);
  s.f0 = mix(vec3f(dielectricF0), albedo, metallic);
  let ang = gm.b * PI;
  s.t = onbT(n) * cos(ang) + onbB(n) * sin(ang);
  s.shift = gm.a * 2.0 - 1.0;
  return s;
}
fn D_GGX(noh: f32, a: f32) -> f32 {
  let a2 = a * a; let d = noh * noh * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d);
}
fn V_SmithGGX(nov: f32, nol: f32, a: f32) -> f32 {
  let a2 = a * a;
  let gv = nol * sqrt(nov * nov * (1.0 - a2) + a2);
  let gl = nov * sqrt(nol * nol * (1.0 - a2) + a2);
  return 0.5 / max(gv + gl, 1e-5);
}
/** Karis' analytic fit of the split-sum DFG terms: x = scale, y = bias. */
fn envBRDF(roughness: f32, nov: f32) -> vec2f {
  let c0 = vec4f(-1.0, -0.0275, -0.572, 0.022);
  let c1 = vec4f(1.0, 0.0425, 1.04, -0.04);
  let r = roughness * c0 + c1;
  let a004 = min(r.x * r.x, exp2(-9.28 * nov)) * r.x + r.y;
  return vec2f(-1.04, 1.04) * a004 + r.zw;
}
fn clothSheenColor(albedo: vec3f) -> vec3f {
  return mix(vec3f(1.0), albedo / max(luma(albedo), 1e-3), 0.55) * 0.45;
}
/** Kajiya-Kay strand lobe. */
fn strandSpec(t: vec3f, h: vec3f, exponent: f32) -> f32 {
  let th = dot(t, h);
  return smoothstep(-1.0, 0.0, th) * pow(sqrt(max(1.0 - th * th, 0.0)), exponent);
}
/** Outgoing radiance for one light. \`radiance\` uses the pi-less convention (white diffuse surface facing the light).
 *  \`vis\` is the light's visibility (shadow), passed separately so skin can tint its penumbra. */
fn shadeDirect(s: Surface, v: vec3f, l: vec3f, radiance: vec3f, vis: f32) -> vec3f {
  let nolRaw = dot(s.n, l);
  let nol = saturate(nolRaw);
  let nov = max(dot(s.n, v), 1e-4);
  let h = normalize(v + l);
  let noh = saturate(dot(s.n, h));
  let voh = saturate(dot(v, h));
  let a = max(s.roughness * s.roughness, 0.0016);
  let f = s.f0 + (1.0 - s.f0) * pow5(1.0 - voh);
  let ab = envBRDF(s.roughness, nov);
  let energy = 1.0 + s.f0 * (1.0 / max(ab.x + ab.y, 0.05) - 1.0);
  var spec = f * (D_GGX(noh, a) * V_SmithGGX(nov, nol, a) * PI) * energy * nol;
  var diff = s.diffuse * nol * (1.0 - f * (1.0 - s.metallic) * 0.5);
  var visCol = vec3f(vis);
  if (s.matId == MAT_SKIN) {
    // Cheap pre-integrated-style subsurface: red wraps further around the terminator than green and blue,
    // and light bleeds red into shadow penumbrae.
    let w = vec3f(0.50, 0.22, 0.13) * s.param;
    let wrapped = saturate((vec3f(nolRaw) + w) / ((1.0 + w) * (1.0 + w)));
    let scatter = s.diffuse * mix(vec3f(1.0), vec3f(1.0, 0.50, 0.38), 0.38 * (1.0 - nol));
    diff = scatter * mix(vec3f(nol), wrapped, 0.9);
    visCol = pow(vec3f(vis), vec3f(1.0, 1.7, 2.3));
    // Oily second lobe: a broader, weaker highlight under the sharp one.
    let a2 = min(a * 2.6, 1.0);
    spec = spec * 0.75 + f * (D_GGX(noh, a2) * V_SmithGGX(nov, nol, a2) * PI) * nol * 0.4;
  } else if (s.matId == MAT_CLOTH) {
    // Fuzz: Charlie-style sheen lobe plus a wrapped diffuse so folds stay soft.
    let sa = 0.45;
    let sin2 = 1.0 - noh * noh;
    let dch = (2.0 + 1.0 / sa) * pow(sin2, 0.5 / sa) / (2.0 * PI);
    let vch = 1.0 / (4.0 * (nol + nov - nol * nov) + 1e-4);
    spec = spec * 0.5 + clothSheenColor(s.albedo) * (dch * vch * PI * nol) * s.param;
    let wrap = saturate((nolRaw + 0.3) / 1.69);
    diff = s.diffuse * mix(nol, wrap, 0.65);
  } else if (s.matId == MAT_HAIR) {
    // Anime-lock hair: a tight pale band and a broader tinted one, both shifted per strand.
    let wrap = saturate((nolRaw + 0.35) / 1.8225);
    diff = s.diffuse * mix(nol, wrap, 0.75);
    let t1 = normalize(s.t + s.n * (0.10 + 0.22 * s.shift));
    let t2 = normalize(s.t + s.n * (-0.22 + 0.30 * s.shift));
    let mask = saturate(nolRaw * 1.6 + 0.45);
    let tint = mix(vec3f(1.0), s.albedo / max(luma(s.albedo), 1e-3), 0.7);
    spec = (vec3f(0.13) * strandSpec(t1, h, 70.0) + tint * 0.07 * strandSpec(t2, h, 12.0)) * mask * s.param
         + spec * (1.0 - s.param);
  }
  return (diff + spec) * radiance * visCol;
}
`,C=`
struct FaceOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) inst: u32 }
@vertex fn vsFace(@builtin(vertex_index) i: u32, @builtin(instance_index) inst: u32) -> FaceOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return FaceOut(vec4f(p * 2.0 - 1.0, 0.0, 1.0), vec2f(p.x, 1.0 - p.y), inst);
}
fn faceDir(face: u32, uv: vec2f) -> vec3f {
  let u = uv.x * 2.0 - 1.0; let v = uv.y * 2.0 - 1.0;
  switch (face) {
    case 0u: { return vec3f(1.0, -v, -u); }
    case 1u: { return vec3f(-1.0, -v, u); }
    case 2u: { return vec3f(u, 1.0, v); }
    case 3u: { return vec3f(u, -1.0, -v); }
    case 4u: { return vec3f(u, -v, 1.0); }
    default: { return vec3f(-u, -v, -1.0); }
  }
}
`,w=`
${g}
${_}
${C}

const ATM_RP = 6360.0;
const ATM_RA = 6460.0;
const ATM_BETA_R = vec3f(5.802e-3, 13.558e-3, 33.1e-3);
const ATM_BETA_MS = 3.996e-3;
const ATM_BETA_ME = 4.44e-3;
const ATM_BETA_O = vec3f(0.650e-3, 1.881e-3, 0.085e-3);
fn atmDensity(h: f32) -> vec3f {
  let hh = max(h, 0.0);
  return vec3f(exp(-hh / 8.0), exp(-hh / 1.2), max(0.0, 1.0 - abs(hh - 25.0) / 15.0));
}
fn atmExit(r: f32, mu: f32, radius: f32) -> f32 {
  return -r * mu + sqrt(max(r * r * (mu * mu - 1.0) + radius * radius, 0.0));
}
fn atmSunTransmittance(p: vec3f, sun: vec3f) -> vec3f {
  let r = length(p); let mu = dot(p, sun) / r;
  let tmax = atmExit(r, mu, ATM_RA);
  var od = vec3f(0.0);
  for (var i = 0; i < 8; i++) {
    let t = tmax * (f32(i) + 0.5) / 8.0;
    od += atmDensity(length(p + sun * t) - ATM_RP);
  }
  od *= tmax / 8.0;
  return exp(-(ATM_BETA_R * od.x + vec3f(ATM_BETA_ME * od.y) + ATM_BETA_O * od.z));
}
/** Sky radiance along rd for top-of-atmosphere irradiance e0. Includes the lit ground below the horizon. */
fn atmSky(rd: vec3f, sun: vec3f, e0: vec3f, groundAlbedo: vec3f) -> vec3f {
  let r0 = ATM_RP + 0.05;
  let p0 = vec3f(0.0, r0, 0.0);
  let mu = rd.y;
  let discG = r0 * r0 * (mu * mu - 1.0) + ATM_RP * ATM_RP;
  let hitGround = mu < 0.0 && discG >= 0.0;
  var tEnd = atmExit(r0, mu, ATM_RA);
  if (hitGround) { tEnd = -r0 * mu - sqrt(discG); }
  let cosT = dot(rd, sun);
  let phaseR = 3.0 / (16.0 * PI) * (1.0 + cosT * cosT);
  let g = 0.8;
  let phaseM = 3.0 / (8.0 * PI) * ((1.0 - g * g) * (1.0 + cosT * cosT)) / ((2.0 + g * g) * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  var od = vec3f(0.0);
  var sum = vec3f(0.0);
  const N = 28;
  for (var i = 0; i < N; i++) {
    let a = f32(i) / f32(N); let b = f32(i + 1) / f32(N);
    let t0 = tEnd * a * a; let t1 = tEnd * b * b;
    let t = 0.5 * (t0 + t1); let dt = t1 - t0;
    let p = p0 + rd * t;
    let d = atmDensity(length(p) - ATM_RP);
    let odMid = od + d * (dt * 0.5);
    od += d * dt;
    let tView = exp(-(ATM_BETA_R * odMid.x + vec3f(ATM_BETA_ME * odMid.y) + ATM_BETA_O * odMid.z));
    let tSun = atmSunTransmittance(p, sun);
    let sR = ATM_BETA_R * d.x; let sM = vec3f(ATM_BETA_MS * d.y);
    // Single scattering plus an isotropic estimate of higher orders (keeps the shadowed sky from going black).
    let single = (sR * phaseR + sM * phaseM) * tSun;
    let multi = (sR + sM) * (tSun + 0.03) * (0.45 / (4.0 * PI));
    sum += tView * (single + multi) * dt;
  }
  var col = sum * e0;
  if (hitGround) {
    let tView = exp(-(ATM_BETA_R * od.x + vec3f(ATM_BETA_ME * od.y) + ATM_BETA_O * od.z));
    let pg = p0 + rd * tEnd;
    let ng = normalize(pg);
    let eGround = e0 * (atmSunTransmittance(pg + ng * 0.01, sun) * saturate(dot(ng, sun)) + 0.07);
    col += tView * groundAlbedo * eGround / PI;
  }
  return col;
}

struct SkyParams {
  sunDir: vec4f,   // xyz towards the sun, w = cloud coverage 0..1
  e0: vec4f,       // rgb = irradiance at the top of the atmosphere
  ground: vec4f,   // rgb = ground albedo
}
@group(0) @binding(0) var<uniform> sky: SkyParams;

fn cloudFbm(p: vec2f) -> f32 {
  var q = p; var a = 0.5; var s = 0.0;
  for (var i = 0; i < 5; i++) {
    s += a * noised2(q).x;
    q = vec2f(q.x * 0.8 - q.y * 0.6, q.x * 0.6 + q.y * 0.8) * 2.07 + 3.1;
    a *= 0.5;
  }
  return s * 0.5 + 0.5;
}
@fragment fn fs(i: FaceOut) -> @location(0) vec4f {
  let rd = normalize(faceDir(i.inst, i.uv));
  let sun = sky.sunDir.xyz;
  var col = atmSky(rd, sun, sky.e0.rgb, sky.ground.rgb);
  let coverage = sky.sunDir.w;
  if (coverage > 0.0 && rd.y > 0.0) {
    // A thin, soft cloud deck at 3 km: gives metals and glass structure to reflect.
    let r0 = ATM_RP + 0.05;
    let tc = atmExit(r0, rd.y, ATM_RP + 3.0);
    let pc = vec3f(0.0, r0, 0.0) + rd * tc;
    let warp = vec2f(cloudFbm(pc.xz * 0.11 + 4.0), cloudFbm(pc.xz * 0.11 + 9.0)) - 0.5;
    let n = cloudFbm(pc.xz * vec2f(0.16, 0.26) + warp * 1.6);
    let dens = smoothstep(1.0 - coverage, 1.0 - coverage + 0.32, n);
    let tSun = atmSunTransmittance(pc, sun);
    let cosT = dot(rd, sun);
    let forward = 0.55 + 1.9 * pow(saturate(cosT), 6.0);
    let lit = sky.e0.rgb * tSun * (0.10 * forward) * mix(1.0, 0.62, dens);
    let amb = sky.e0.rgb * vec3f(0.010, 0.014, 0.022);
    let alpha = dens * exp(-tc * 0.028) * smoothstep(0.0, 0.06, rd.y);
    col = mix(col, lit + amb, alpha * 0.92);
  }
  return vec4f(col, 1.0);
}
`,T=`
${C}
@group(0) @binding(0) var src: texture_cube<f32>;
@group(0) @binding(1) var samp: sampler;
@fragment fn fs(i: FaceOut) -> @location(0) vec4f {
  return textureSampleLevel(src, samp, normalize(faceDir(i.inst, i.uv)), 0.0);
}
`,E=`
${g}
${C}
@group(0) @binding(0) var src: texture_cube<f32>;
@group(0) @binding(1) var samp: sampler;
const SRC_SIZE = 256.0;
const SAMPLES = 96u;
fn radicalInverse(b: u32) -> f32 {
  var bits = (b << 16u) | (b >> 16u);
  bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
  bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
  bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
  bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
  return f32(bits) * 2.3283064365386963e-10;
}
@fragment fn fs(i: FaceOut) -> @location(0) vec4f {
  let face = i.inst & 7u; let mip = i.inst >> 3u;
  let n = normalize(faceDir(face, i.uv));
  if (mip == 0u) { return textureSampleLevel(src, samp, n, 0.0); }
  let roughness = f32(mip) / ${6 .toFixed(1)};
  let a = roughness * roughness;
  let up = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(n.z) < 0.999);
  let tx = normalize(cross(up, n)); let ty = cross(n, tx);
  var sum = vec3f(0.0); var wsum = 0.0;
  let saTexel = 4.0 * PI / (6.0 * SRC_SIZE * SRC_SIZE);
  for (var k = 0u; k < SAMPLES; k++) {
    let xi = vec2f((f32(k) + 0.5) / f32(SAMPLES), radicalInverse(k));
    let phi = 2.0 * PI * xi.x;
    let cosTh = sqrt((1.0 - xi.y) / (1.0 + (a * a - 1.0) * xi.y));
    let sinTh = sqrt(1.0 - cosTh * cosTh);
    let h = tx * (sinTh * cos(phi)) + ty * (sinTh * sin(phi)) + n * cosTh;
    let l = 2.0 * dot(n, h) * h - n;
    let nol = dot(n, l);
    if (nol > 0.0) {
      let a2 = a * a; let dd = cosTh * cosTh * (a2 - 1.0) + 1.0;
      let pdf = a2 / (PI * dd * dd) * 0.25;
      let saSample = 1.0 / (f32(SAMPLES) * pdf + 1e-4);
      let lod = max(0.5 * log2(saSample / saTexel) + 1.0, 0.0);
      sum += textureSampleLevel(src, samp, l, lod).rgb * nol;
      wsum += nol;
    }
  }
  return vec4f(sum / max(wsum, 1e-4), 1.0);
}
`,D=`
@group(0) @binding(0) var src: texture_2d_array<f32>;
@group(0) @binding(1) var<storage, read_write> sh: array<vec4f, 9>;
fn faceDir(face: u32, uv: vec2f) -> vec3f {
  let u = uv.x * 2.0 - 1.0; let v = uv.y * 2.0 - 1.0;
  switch (face) {
    case 0u: { return vec3f(1.0, -v, -u); }
    case 1u: { return vec3f(-1.0, -v, u); }
    case 2u: { return vec3f(u, 1.0, v); }
    case 3u: { return vec3f(u, -1.0, -v); }
    case 4u: { return vec3f(u, -v, 1.0); }
    default: { return vec3f(-u, -v, -1.0); }
  }
}
@compute @workgroup_size(1) fn main() {
  let size = textureDimensions(src).x;
  var c: array<vec3f, 9>;
  for (var k = 0; k < 9; k++) { c[k] = vec3f(0.0); }
  var wsum = 0.0;
  for (var face = 0u; face < 6u; face++) {
    for (var y = 0u; y < size; y++) {
      for (var x = 0u; x < size; x++) {
        let uv = (vec2f(f32(x), f32(y)) + 0.5) / f32(size);
        let raw = faceDir(face, uv);
        let w = 1.0 / pow(dot(raw, raw), 1.5);
        let d = normalize(raw);
        let l = textureLoad(src, vec2u(x, y), face, 0).rgb * w;
        wsum += w;
        c[0] += l * 0.282095;
        c[1] += l * (0.488603 * d.y);
        c[2] += l * (0.488603 * d.z);
        c[3] += l * (0.488603 * d.x);
        c[4] += l * (1.092548 * d.x * d.y);
        c[5] += l * (1.092548 * d.y * d.z);
        c[6] += l * (0.315392 * (3.0 * d.z * d.z - 1.0));
        c[7] += l * (1.092548 * d.x * d.z);
        c[8] += l * (0.546274 * (d.x * d.x - d.y * d.y));
      }
    }
  }
  let norm = 4.0 * 3.14159265 / wsum;
  var band = array<f32, 9>(1.0, 0.666667, 0.666667, 0.666667, 0.25, 0.25, 0.25, 0.25, 0.25);
  for (var k = 0; k < 9; k++) { sh[k] = vec4f(c[k] * norm * band[k], 0.0); }
}
`,O=`
${m}

struct Csm {
  mats: array<mat4x4f, 4>,    // world -> shadow uv (xy in 0..1, y down) and depth (0 = nearest the light)
  spheres: array<vec4f, 4>,   // xyz = cascade bounding sphere centre, w = radius
  info: array<vec4f, 4>,      // x = texel size in metres, y = depth range in metres, z = 1 / (2 * radius), w = map size
  lightRight: vec4f,          // light-space +x in world space, w = cascade count
  lightUp: vec4f,             // light-space +y in world space
}
struct Env {
  skySunDir: vec4f,   // xyz = direction of the sun disc in the sky, w = disc brightness (0 = hidden)
  skySunColor: vec4f, // rgb = colour of the sun disc
  fog: vec4f,         // x = density at base height (1/m), y = height falloff (1/m), z = base height, w = sun in-scatter
  fog2: vec4f,        // x = patchiness, y = start distance, z = max opacity, w = SSR strength
  tune: vec4f,        // x = max penumbra radius (m), y = contact shadow strength, z = AO strength, w = light angular size
}

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var gDepth: texture_depth_2d;
@group(0) @binding(2) var gAlbedo: texture_2d<f32>;
@group(0) @binding(3) var gNormal: texture_2d<f32>;
@group(0) @binding(4) var gMaterial: texture_2d<f32>;
@group(0) @binding(5) var gEmissive: texture_2d<f32>;
@group(0) @binding(6) var aoTex: texture_2d<f32>;
@group(0) @binding(7) var shadowMap: texture_depth_2d_array;
@group(0) @binding(8) var shadowCmp: sampler_comparison;
@group(0) @binding(9) var<uniform> csm: Csm;
@group(0) @binding(10) var envCube: texture_cube<f32>;
@group(0) @binding(11) var linSamp: sampler;
@group(0) @binding(12) var<storage, read> envSH: array<vec4f, 9>;
@group(0) @binding(13) var<uniform> env: Env;
@group(0) @binding(14) var histTex: texture_2d<f32>;     // last frame's resolved HDR colour
@group(0) @binding(15) var pyramidTex: texture_2d<f32>;  // last frame's blurred colour pyramid (mip 0 = half res)
@group(0) @binding(16) var gMotion: texture_2d<f32>;
${g}
${_}
${y}
${b}
${x}
${S}

fn shAmbient(n: vec3f) -> vec3f {
  let r = envSH[0].rgb * 0.282095
    + envSH[1].rgb * (0.488603 * n.y) + envSH[2].rgb * (0.488603 * n.z) + envSH[3].rgb * (0.488603 * n.x)
    + envSH[4].rgb * (1.092548 * n.x * n.y) + envSH[5].rgb * (1.092548 * n.y * n.z)
    + envSH[6].rgb * (0.315392 * (3.0 * n.z * n.z - 1.0)) + envSH[7].rgb * (1.092548 * n.x * n.z)
    + envSH[8].rgb * (0.546274 * (n.x * n.x - n.y * n.y));
  return max(r, vec3f(0.0));
}


fn vogel(k: i32, n: i32, phi: f32) -> vec2f {
  let r = sqrt((f32(k) + 0.5) / f32(n));
  let th = f32(k) * 2.39996323 + phi;
  return r * vec2f(cos(th), sin(th));
}

fn cascadeShadow(c: i32, wp: vec3f, n: vec3f, noise: f32) -> f32 {
  let info = csm.info[c];
  let texel = info.x; let range = info.y; let invDiam = info.z; let mapSize = info.w;
  let l = frame.sunDir.xyz;
  // Receiver-plane depth bias: follow the receiver's own plane across the filter kernel.
  let nl = vec3f(dot(n, csm.lightRight.xyz), dot(n, csm.lightUp.xyz), dot(n, l));
  let grad = clamp(nl.xy / (max(nl.z, 0.12) * range), vec2f(-4.0 / range), vec2f(4.0 / range));
  let p = wp + n * (texel * 1.1) + l * (texel * 0.4);
  let sp = csm.mats[c] * vec4f(p, 1.0);
  let bias = (texel * 0.9 + 0.003) / range;
  let maxPen = max(env.tune.x, texel * 2.5);

  // Blocker search.
  var blockSum = 0.0; var blockN = 0.0;
  for (var k = 0; k < 8; k++) {
    let o = vogel(k, 8, noise) * maxPen;
    let uv = sp.xy + vec2f(o.x, -o.y) * invDiam;
    let zref = sp.z + dot(grad, o) - bias;
    let d = textureLoad(shadowMap, vec2i(uv * mapSize), c, 0);
    if (d < zref) { blockSum += d; blockN += 1.0; }
  }
  if (blockN < 0.5) { return 1.0; }
  let avg = blockSum / blockN;
  let pen = clamp((sp.z - avg) * range * env.tune.w, texel * 1.25, maxPen);

  var sum = 0.0;
  for (var k = 0; k < 12; k++) {
    let o = vogel(k, 12, noise + 1.7) * pen;
    let uv = sp.xy + vec2f(o.x, -o.y) * invDiam;
    let zref = sp.z + dot(grad, o) - bias;
    sum += textureSampleCompareLevel(shadowMap, shadowCmp, uv, c, zref);
  }
  return sum / 12.0;
}

/** x = sun visibility, y = cascade index (debug). */
fn sunShadow(wp: vec3f, n: vec3f, noise: f32) -> vec2f {
  let count = i32(csm.lightRight.w);
  var c = -1; var fade = 0.0;
  for (var i = 0; i < count; i++) {
    let s = csm.spheres[i];
    let d = distance(wp, s.xyz);
    if (d < s.w * 0.95) { c = i; fade = smoothstep(s.w * 0.84, s.w * 0.95, d); break; }
  }
  if (c < 0) { return vec2f(1.0, 4.0); }
  var sh = cascadeShadow(c, wp, n, noise);
  if (fade > 0.0) {
    var next = 1.0;
    if (c + 1 < count) { next = cascadeShadow(c + 1, wp, n, noise); }
    sh = mix(sh, next, fade);
  }
  return vec2f(sh, f32(c));
}

fn viewZOf(depth: f32) -> f32 { return frame.misc.y / max(depth, 1e-7); }

/** Short screen-space ray march towards the sun: fills the gap shadow maps leave at contact points. */
fn contactShadow(wp: vec3f, n: vec3f, viewZ: f32, noise: f32) -> f32 {
  let l = frame.sunDir.xyz;
  let len = clamp(viewZ * 0.010, 0.02, 0.40);
  let start = wp + n * (viewZ * 0.0011 + 0.0015);
  let thickness = len * 0.45 + viewZ * 0.002;
  var occ = 0.0;
  const STEPS = 6;
  for (var s = 0; s < STEPS; s++) {
    let t = (f32(s) + noise) / f32(STEPS);
    let p = start + l * (len * t);
    let clip = frame.viewProj * vec4f(p, 1.0);
    let ndc = clip.xyz / clip.w;
    let uv = ndc.xy * vec2f(0.5, -0.5) + 0.5;
    if (any(uv < vec2f(0.0)) || any(uv > vec2f(1.0))) { break; }
    let sd = textureLoad(gDepth, vec2i(uv * frame.viewport.xy), 0);
    let diff = viewZOf(ndc.z) - viewZOf(sd);
    if (diff > viewZ * 0.0006 && diff < thickness) {
      occ = max(occ, 1.0 - t * t);
      break;
    }
  }
  return 1.0 - occ;
}

fn multiBounceAO(ao: f32, albedo: vec3f) -> vec3f {
  let a = 2.0404 * albedo - 0.3324;
  let b = -4.7951 * albedo + 0.6417;
  let c = 2.7552 * albedo + 0.6903;
  return max(vec3f(ao), ((ao * a + b) * ao + c) * ao);
}

/** Depth-aware upsample of the half-resolution AO. */
fn sampleAO(pos: vec2f, viewZ: f32) -> f32 {
  let dims = vec2i(textureDimensions(aoTex));
  let h = (pos - 0.5) * 0.5;
  let b = vec2i(floor(h));
  let f = h - vec2f(b);
  var sum = 0.0; var wsum = 0.0;
  for (var k = 0; k < 4; k++) {
    let o = vec2i(k & 1, k >> 1);
    let s = textureLoad(aoTex, clamp(b + o, vec2i(0), dims - 1), 0).rg;
    let wb = mix(1.0 - f.x, f.x, f32(o.x)) * mix(1.0 - f.y, f.y, f32(o.y));
    let wd = 1.0 / (1e-3 + abs(s.g - viewZ) / viewZ * 40.0);
    let w = (wb + 0.02) * wd;
    sum += s.r * w; wsum += w;
  }
  return sum / wsum;
}

fn skyColor(dir: vec3f) -> vec3f {
  var col = textureSampleLevel(envCube, linSamp, dir, 0.0).rgb;
  let c = dot(dir, env.skySunDir.xyz);
  col += env.skySunColor.rgb * (smoothstep(0.99985, 0.99996, c) * env.skySunDir.w);
  return col;
}

/** Screen-space reflection against last frame's colour. rgb = radiance, a = confidence. */
fn traceSSR(wp: vec3f, n: vec3f, v: vec3f, viewZ: f32, roughness: f32, noise: f32) -> vec4f {
  let r = reflect(-v, n);
  let size = frame.viewport.xy;
  let p0 = wp + n * (viewZ * 0.002 + 0.004);
  var maxDist = clamp(viewZ * 0.9, 3.0, 70.0);
  let c0 = frame.viewProj * vec4f(p0, 1.0);
  var c1 = frame.viewProj * vec4f(p0 + r * maxDist, 1.0);
  // Keep the far end in front of the camera.
  if (c1.w < 0.05) {
    let k = (c0.w - 0.05) / max(c0.w - c1.w, 1e-5);
    maxDist *= k;
    c1 = frame.viewProj * vec4f(p0 + r * maxDist, 1.0);
  }
  let n0 = c0.xyz / c0.w; let n1 = c1.xyz / c1.w;
  let s0 = (n0.xy * vec2f(0.5, -0.5) + 0.5) * size;
  var s1 = (n1.xy * vec2f(0.5, -0.5) + 0.5) * size;
  var z1 = n1.z;
  var delta = s1 - s0;
  let len = length(delta);
  if (len < 2.0) { return vec4f(0.0); }
  // Limit the march to SSR_STEPS * stride pixels; ndc depth (= near / w) is linear in screen space.
  // Steps grow along the ray: fine near the surface (contact reflections), coarse far away.
  const SSR_STEPS = 22;
  let maxLen = mix(260.0, 420.0, saturate(viewZ / 60.0)) * (size.y / 1440.0);
  let clipT = min(1.0, maxLen / len);
  delta *= clipT; z1 = mix(n0.z, z1, clipT);
  var hitT = -1.0; var prevT = 0.0;
  var prevRayZ = viewZOf(n0.z);
  for (var i = 0; i < SSR_STEPS; i++) {
    let t = pow((f32(i) + 0.55 + noise * 0.9) / f32(SSR_STEPS), 1.5);
    let p = s0 + delta * t;
    if (any(p < vec2f(0.0)) || any(p >= size)) { break; }
    let rayZ = viewZOf(mix(n0.z, z1, t));
    let sceneZ = viewZOf(textureLoad(gDepth, vec2i(p), 0));
    let diff = rayZ - sceneZ;
    let thickness = 0.10 + rayZ * 0.004 + abs(rayZ - prevRayZ) * 1.3;
    if (diff > 0.0 && diff < thickness) { hitT = t; break; }
    prevT = t; prevRayZ = rayZ;
  }
  if (hitT < 0.0) { return vec4f(0.0); }
  // Binary refinement between the last miss and the hit.
  var lo = prevT; var hi = hitT;
  for (var i = 0; i < 4; i++) {
    let mid = 0.5 * (lo + hi);
    let p = s0 + delta * mid;
    let diff = viewZOf(mix(n0.z, z1, mid)) - viewZOf(textureLoad(gDepth, vec2i(p), 0));
    if (diff > 0.0) { hi = mid; } else { lo = mid; }
  }
  let hp = s0 + delta * hi;
  let hitUv = hp / size;
  let mv = textureLoad(gMotion, vec2i(hp), 0).xy;
  let prevUv = hitUv + mv;
  if (any(prevUv < vec2f(0.0)) || any(prevUv > vec2f(1.0))) { return vec4f(0.0); }
  // Reject hits on surfaces facing away from the ray (we would be seeing their back).
  let hn = octDecode(textureLoad(gNormal, vec2i(hp), 0).xy);
  var conf = smoothstep(0.15, -0.1, dot(hn, r));
  let edge = min(min(prevUv.x, prevUv.y), min(1.0 - prevUv.x, 1.0 - prevUv.y));
  conf *= smoothstep(0.0, 0.06, edge);
  conf *= 1.0 - smoothstep(0.75, 1.0, hi);
  conf *= saturate(1.0 - dot(r, v) * 1.4);
  // Roughness-aware blur: cone footprint at the hit distance picks the pyramid level.
  let a = roughness * roughness;
  let cone = max(2.0 * a * len * clipT * hi, 1.0);
  let lod = clamp(log2(cone), 0.0, 5.0);
  var col: vec3f;
  if (lod < 1.0) {
    col = mix(textureSampleLevel(histTex, linSamp, prevUv, 0.0).rgb, textureSampleLevel(pyramidTex, linSamp, prevUv, 0.0).rgb, lod);
  } else {
    col = textureSampleLevel(pyramidTex, linSamp, prevUv, lod - 1.0).rgb;
  }
  return vec4f(min(col, vec3f(64.0)), conf);
}

/** Analytic exponential height fog with sun in-scatter and optional drifting patches. */
fn applyFog(col: vec3f, wp: vec3f, v: vec3f, dist: f32) -> vec3f {
  let d0 = env.fog.x;
  if (d0 <= 0.0) { return col; }
  let k = max(env.fog.y, 1e-4);
  let camH = frame.cameraPos.y - env.fog.z;
  let kdy = k * (-v.y) * dist;
  var f = 1.0;
  if (abs(kdy) > 1e-3) { f = (1.0 - exp(-clamp(kdy, -60.0, 60.0))) / kdy; }
  var od = d0 * exp(-clamp(k * camH, -60.0, 60.0)) * f * max(dist - env.fog2.y, 0.0);
  if (env.fog2.x > 0.0) {
    let t = frame.cameraPos.w;
    // Patches are sampled part-way along the view ray and fade out with distance, so far terrain and the
    // sky get the mean density instead of streaks.
    let pd = min(dist, 140.0);
    let q = (frame.cameraPos.xz - v.xz * pd * 0.7) * 0.045 + vec2f(t * 0.035, t * 0.021);
    let pn = noised2(q).x * 0.6 + noised2(q * 2.3 + 11.0).x * 0.4;
    let pf = 1.0 - smoothstep(90.0, 320.0, dist);
    od *= max(1.0 + env.fog2.x * pf * (pn * 1.8 + 0.25), 0.0);
  }
  let amt = (1.0 - exp(-od)) * env.fog2.z;
  let l = frame.sunDir.xyz;
  let cosT = dot(-v, l);
  let g = 0.62;
  let phase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * cosT, 1.5);   // HG * 4pi: isotropic = 1
  let fogDir = normalize(vec3f(-v.x, max(-v.y, 0.0) * 0.5 + 0.05, -v.z));
  let amb = textureSampleLevel(envCube, linSamp, fogDir, ${5 .toFixed(1)}).rgb;
  let fogCol = amb + frame.sunColor.rgb * (phase * env.fog.w * 0.08);
  return mix(col, fogCol, amt);
}

@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let pix = vec2i(i.pos.xy);
  let uv = i.pos.xy * frame.viewport.zw;
  let depth = textureLoad(gDepth, pix, 0);
  let debug = i32(frame.proj.w);
  if (depth <= 0.0) {
    let far = frame.invViewProj * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.0, 1.0);
    let dir = normalize(far.xyz);
    return vec4f(applyFog(skyColor(dir), frame.cameraPos.xyz + dir * 4000.0, -dir, 4000.0), 1.0);
  }
  let wp = worldFromDepth(uv, depth);
  let viewZ = viewZOf(depth);
  let ga = textureLoad(gAlbedo, pix, 0);
  let gn = textureLoad(gNormal, pix, 0);
  let gm = textureLoad(gMaterial, pix, 0);
  let emissive = textureLoad(gEmissive, pix, 0).rgb;
  let n = octDecode(gn.xy);
  var albedo = ga.rgb;
  if (debug == 8) { albedo = vec3f(0.5); }
  let s = makeSurface(albedo, n, gn.z, select(gn.w, 0.0, debug == 8), gm);
  let toCam = frame.cameraPos.xyz - wp;
  let dist = length(toCam);
  let v = toCam / dist;
  let l = frame.sunDir.xyz;
  let nov = max(dot(n, v), 1e-4);

  // Per-pixel rotation for the stochastic kernels; decorrelated over time when TAA can integrate it.
  let fi = frame.misc.x * frame.proj.z;
  let noise = ign(i.pos.xy + 5.588238 * (fi % 64.0));

  // Ambient occlusion.
  let ssao = mix(1.0, sampleAO(i.pos.xy, viewZ), env.tune.z);
  let ao = ssao * mix(1.0, ga.a, 0.85);
  let aoCol = multiBounceAO(ao, s.diffuse);

  // Sun.
  var shadow = vec2f(1.0, 0.0);
  let nolGeo = dot(n, l);
  let wrapMat = s.matId == MAT_SKIN || s.matId == MAT_CLOTH || s.matId == MAT_HAIR;
  if (nolGeo > select(0.0, -0.4, wrapMat)) {
    shadow = sunShadow(wp, n, noise * 6.2831853);
    if (shadow.x > 0.01 && env.tune.y > 0.0 && nolGeo > 0.0) {
      shadow.x *= mix(1.0, contactShadow(wp, n, viewZ, fract(noise + 0.618)), env.tune.y);
    }
  }
  // Direct light gets a touch of AO in tight creases (micro-shadowing).
  let micro = mix(1.0, saturate(ao * 1.6 + nolGeo * 0.5), 0.5);
  var col = shadeDirect(s, v, l, frame.sunColor.rgb * micro, shadow.x);

  // Thin cloth lets light through: when backlit, look up the shadow on the far side of the shell.
  if (s.matId == MAT_CLOTH && nolGeo < 0.2) {
    let back = sunShadow(wp - n * 0.05 + l * 0.03, -n, noise * 6.2831853).x;
    let through = saturate(0.25 - nolGeo * 0.75) * back * s.param;
    let tint = s.albedo * mix(vec3f(1.0), s.albedo / max(luma(s.albedo), 1e-3), 0.5);
    col += tint * frame.sunColor.rgb * (through * 0.55);
  }

  // Sky ambient: SH9 diffuse.
  let amb = shAmbient(n);
  col += s.diffuse * amb * aoCol;
  if (s.matId == MAT_CLOTH) {
    col += clothSheenColor(s.albedo) * amb * (pow(1.0 - nov, 3.0) * 0.6 * s.param * ao);
  } else if (s.matId == MAT_SKIN) {
    // Subsurface fill: skin never goes fully flat or grey in shade.
    col += s.diffuse * vec3f(1.0, 0.45, 0.32) * shAmbient(-n) * (0.18 * s.param * ao);
  }
  // Sky ambient: prefiltered specular, replaced by screen-space reflections where they hit.
  let r = reflect(-v, n);
  let a = s.roughness * s.roughness;
  let rr = normalize(mix(r, n, a * a));
  var pre = textureSampleLevel(envCube, linSamp, rr, s.roughness * ${6 .toFixed(1)}).rgb;
  var ssr = vec4f(0.0);
  if (env.fog2.w > 0.0 && s.roughness < 0.42 && frame.misc.w > 0.5) {
    ssr = traceSSR(wp, n, v, viewZ, s.roughness, noise - 0.5);
    ssr.a *= env.fog2.w * (1.0 - smoothstep(0.28, 0.42, s.roughness));
    pre = mix(pre, ssr.rgb, ssr.a);
  }
  let ab = envBRDF(s.roughness, nov);
  let energy = 1.0 + s.f0 * (1.0 / max(ab.x + ab.y, 0.05) - 1.0);
  let specOcc = mix(saturate(pow(nov + ao, exp2(-16.0 * s.roughness - 1.0)) - 1.0 + ao), 1.0, ssr.a);
  // Reflections pointing into the ground hemisphere of the surface are faded (horizon occlusion).
  let horizon = saturate(1.0 + 1.2 * dot(r, n));
  var specAmb = pre * (s.f0 * ab.x + ab.y) * energy * (specOcc * horizon * horizon);
  if (s.matId == MAT_CLOTH || s.matId == MAT_HAIR) { specAmb *= 0.5; }
  col += specAmb;

  col += emissive;
  col = applyFog(col, wp, v, dist);

  // Debug views.
  if (debug == 1) { col = ga.rgb; }
  else if (debug == 2) { col = pow(n * 0.5 + 0.5, vec3f(2.2)); }
  else if (debug == 3) { col = vec3f(gn.z, gn.w, 0.0); }
  else if (debug == 4) { col = vec3f(ao * ao); }
  else if (debug == 5) { col = vec3f(shadow.x * shadow.x); }
  else if (debug == 6) {
    var tint = array<vec3f, 5>(vec3f(1.0, 0.3, 0.3), vec3f(0.3, 1.0, 0.3), vec3f(0.3, 0.4, 1.0), vec3f(1.0, 1.0, 0.3), vec3f(1.0));
    col = col * tint[i32(shadow.y)];
  }
  else if (debug == 7) { col = vec3f(abs(textureLoad(gMotion, pix, 0).xy) * 40.0, 0.0); }
  else if (debug == 9) { col = pre; }
  else if (debug == 10) { col = amb; }
  else if (debug == 11) { col = vec3f(ssr.a); }
  return vec4f(col, 1.0);
}
`,k=`
${m}
struct PointLight { posRadius: vec4f, color: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var gDepth: texture_depth_2d;
@group(0) @binding(2) var gAlbedo: texture_2d<f32>;
@group(0) @binding(3) var gNormal: texture_2d<f32>;
@group(0) @binding(4) var gMaterial: texture_2d<f32>;
@group(0) @binding(5) var<storage, read> lights: array<PointLight>;
${g}
${b}
${x}
${S}
struct LOut { @builtin(position) pos: vec4f, @location(0) @interpolate(flat) idx: u32 }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> LOut {
  // Unit cube from the vertex index (36 vertices).
  let face = vi / 6u; let corner = vi % 6u;
  var quad = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let q = quad[corner];
  let axis = face / 2u; let sgn = f32(face % 2u) * 2.0 - 1.0;
  var p: vec3f;
  if (axis == 0u) { p = vec3f(sgn, q.x * sgn, q.y); }
  else if (axis == 1u) { p = vec3f(q.y, sgn, q.x * sgn); }
  else { p = vec3f(q.x * sgn, q.y, sgn); }
  let lt = lights[ii];
  let world = lt.posRadius.xyz + p * lt.posRadius.w;
  return LOut(frame.viewProj * vec4f(world, 1.0), ii);
}
@fragment fn fs(i: LOut) -> @location(0) vec4f {
  let pix = vec2i(i.pos.xy);
  let depth = textureLoad(gDepth, pix, 0);
  if (depth <= 0.0) { discard; }
  let uv = i.pos.xy * frame.viewport.zw;
  let wp = worldFromDepth(uv, depth);
  let lt = lights[i.idx];
  let d = lt.posRadius.xyz - wp;
  let dist2 = dot(d, d);
  let r = lt.posRadius.w;
  if (dist2 > r * r) { discard; }
  let ga = textureLoad(gAlbedo, pix, 0);
  let gn = textureLoad(gNormal, pix, 0);
  let gm = textureLoad(gMaterial, pix, 0);
  let s = makeSurface(ga.rgb, octDecode(gn.xy), max(gn.z, 0.12), gn.w, gm);
  let v = normalize(frame.cameraPos.xyz - wp);
  let dist = sqrt(dist2);
  let x = dist / r;
  let window = sq(saturate(1.0 - x * x * x * x));
  // Inverse-square falloff normalised so the colour is the radiance at 1 m.
  let atten = window / (dist2 + 0.01);
  // lamps and signs are not points: their highlight on a wet street is a soft pool, not a pinprick
  var q = s; q.roughness = max(s.roughness, 0.34);
  return vec4f(shadeDirect(q, v, d / max(dist, 1e-4), lt.color.rgb * atten, mix(1.0, ga.a, 0.5)), 1.0);
}
`,A=`
${m}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var gDepth: texture_depth_2d;
@group(0) @binding(2) var gNormal: texture_2d<f32>;
struct AoParams { radius: f32, falloff: f32, maxPixels: f32, power: f32 }
@group(0) @binding(3) var<uniform> aoParams: AoParams;
${g}
${y}
const SLICES = 3;
const STEPS = 4;
fn viewPosAt(p: vec2i, dims: vec2i) -> vec3f {
  let q = clamp(p, vec2i(0), dims - 1);
  let depth = textureLoad(gDepth, q, 0);
  let z = frame.misc.y / max(depth, 1e-6);
  let ndc = (vec2f(q) + 0.5) * frame.viewport.zw * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0) - frame.jitter.xy;
  return vec3f(ndc.x / frame.proj.x * z, ndc.y / frame.proj.y * z, -z);
}
fn fastAcos(x: f32) -> f32 {
  let ax = abs(x);
  let r = (-0.156583 * ax + 1.570796) * sqrt(1.0 - ax);
  return select(r, PI - r, x < 0.0);
}
@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let dims = vec2i(textureDimensions(gDepth));
  let hp = vec2i(i.pos.xy);
  let fp = hp * 2;
  let depth = textureLoad(gDepth, fp, 0);
  if (depth <= 0.0) { return vec4f(1.0, 1e6, 0.0, 0.0); }
  let vp = viewPosAt(fp, dims);
  let viewZ = -vp.z;
  let nw = octDecode(textureLoad(gNormal, fp, 0).xy);
  let n = normalize((frame.view * vec4f(nw, 0.0)).xyz);
  let v = normalize(-vp);
  // Pull the centre slightly towards the camera to avoid self-occlusion from depth quantisation.
  let c = vp * 0.9992;

  let pxPerMetre = frame.proj.y * 0.5 * frame.viewport.y / viewZ;
  let radiusPx = min(aoParams.radius * pxPerMetre, aoParams.maxPixels);
  if (radiusPx < 1.5) { return vec4f(1.0, viewZ, 0.0, 0.0); }
  // World radius actually covered after the pixel clamp.
  let radius = radiusPx / pxPerMetre;
  let falloffRange = aoParams.falloff * radius;
  let falloffMul = -1.0 / falloffRange;
  let falloffAdd = (radius - falloffRange) / falloffRange + 1.0;

  // 4x4 spatial noise (removed exactly by the 4x4 blur), rotated over time when TAA is on.
  let fi = u32(frame.misc.x * frame.proj.z);
  var rots = array<f32, 6>(60.0, 300.0, 180.0, 240.0, 120.0, 0.0);
  var offs = array<f32, 4>(0.0, 0.5, 0.25, 0.75);
  let nd = (f32((((hp.x + hp.y) & 3) << 2) + (hp.x & 3)) + 0.5) / 16.0 + rots[fi % 6u] / 360.0;
  let no = fract(f32((hp.y - hp.x) & 3) * 0.25 + offs[(fi / 6u) % 4u]);

  var vis = 0.0;
  for (var s = 0; s < SLICES; s++) {
    let phi = (f32(s) + nd) * PI / f32(SLICES);
    let omega = vec2f(cos(phi), -sin(phi));
    let dirV = vec3f(omega.x, -omega.y, 0.0);
    let ortho = dirV - dot(dirV, v) * v;
    let axis = normalize(cross(ortho, v));
    let projN = n - axis * dot(n, axis);
    let projLen = length(projN);
    let sgn = sign(dot(ortho, projN));
    let cosN = saturate(dot(projN, v) / max(projLen, 1e-5));
    let nAng = sgn * fastAcos(cosN);
    let low0 = cos(nAng + PI * 0.5);
    let low1 = cos(-nAng + PI * 0.5);
    var h0 = low0; var h1 = low1;
    for (var k = 0; k < STEPS; k++) {
      var t = (f32(k) + no) / f32(STEPS);
      t = t * t;
      let off = max(t * radiusPx, 1.0) * omega;
      let o = vec2i(round(off));
      let d0 = viewPosAt(fp + o, dims) - c;
      let d1 = viewPosAt(fp - o, dims) - c;
      let l0 = length(d0); let l1 = length(d1);
      let w0 = saturate(l0 * falloffMul + falloffAdd);
      let w1 = saturate(l1 * falloffMul + falloffAdd);
      h0 = max(h0, mix(low0, dot(d0 / l0, v), w0));
      h1 = max(h1, mix(low1, dot(d1 / l1, v), w1));
    }
    let a0 = nAng + clamp(-fastAcos(h1) - nAng, -PI * 0.5, PI * 0.5);
    let a1 = nAng + clamp(fastAcos(h0) - nAng, -PI * 0.5, PI * 0.5);
    let sinN = sin(nAng);
    let arc0 = (cosN + 2.0 * a0 * sinN - cos(2.0 * a0 - nAng)) * 0.25;
    let arc1 = (cosN + 2.0 * a1 * sinN - cos(2.0 * a1 - nAng)) * 0.25;
    vis += projLen * (arc0 + arc1);
  }
  vis = pow(saturate(vis / f32(SLICES)), aoParams.power);
  return vec4f(vis, viewZ, 0.0, 0.0);
}
`,j=`
@group(0) @binding(0) var src: texture_2d<f32>;
${y}
@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let dims = vec2i(textureDimensions(src));
  let p = vec2i(i.pos.xy);
  let c = textureLoad(src, p, 0).rg;
  var sum = 0.0; var wsum = 0.0;
  for (var y = -2; y < 2; y++) {
    for (var x = -2; x < 2; x++) {
      let s = textureLoad(src, clamp(p + vec2i(x, y), vec2i(0), dims - 1), 0).rg;
      let w = 1.0 / (1e-3 + abs(s.g - c.g) / c.g * 30.0) ;
      let ww = min(w, 1000.0);
      sum += s.r * ww; wsum += ww;
    }
  }
  return vec4f(sum / wsum, c.g, 0.0, 0.0);
}
`,M=`
@group(0) @binding(0) var gDepth: texture_depth_2d;
@group(0) @binding(1) var gMaterial: texture_2d<f32>;
@group(0) @binding(2) var gAlbedo: texture_2d<f32>;
${x}
${y}

fn isGroundCover(gm: vec4f) -> bool { return u32(gm.r * 255.0 + 0.5) == MAT_FOLIAGE; }
/** Reversed-Z depth of the ground behind a ground-cover fragment of depth \`depth\`. */
fn groundCoverDepth(gm: vec4f, depth: f32) -> f32 {
  let q = (floor(gm.b * 255.0 + 0.5) * 256.0 + floor(gm.a * 255.0 + 0.5)) / 65535.0;
  return depth * q;
}

struct Out { @builtin(frag_depth) depth: f32, @location(0) material: vec4f, @location(1) albedo: vec4f }
@fragment fn fs(i: FsIn) -> Out {
  let pix = vec2i(i.pos.xy);
  let depth = textureLoad(gDepth, pix, 0);
  let gm = textureLoad(gMaterial, pix, 0);
  let albedo = textureLoad(gAlbedo, pix, 0);
  if (isGroundCover(gm)) {
    return Out(groundCoverDepth(gm, depth), vec4f((f32(MAT_TERRAIN) + 0.25) / 255.0, 0.0, 0.0, 0.0), albedo);
  }
  return Out(depth, vec4f(gm.r, 0.0, 0.0, 0.0), albedo);
}
`,N=`
${m}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var curTex: texture_2d<f32>;
@group(0) @binding(2) var histTex: texture_2d<f32>;
@group(0) @binding(3) var motionTex: texture_2d<f32>;
@group(0) @binding(4) var gDepth: texture_depth_2d;
@group(0) @binding(5) var linSamp: sampler;
@group(0) @binding(6) var gMaterial: texture_2d<f32>;
@group(0) @binding(7) var albedoBefore: texture_2d<f32>;   // albedo before the decal pass (the same texture when no decals)
@group(0) @binding(8) var albedoAfter: texture_2d<f32>;
${g}
${x}
${y}
const FOLIAGE_REST = 0.5;
fn tm(c: vec3f) -> vec3f { return c / (1.0 + max(c.r, max(c.g, c.b))); }
fn itm(c: vec3f) -> vec3f { return c / max(1.0 - max(c.r, max(c.g, c.b)), 1e-4); }
fn toYCoCg(c: vec3f) -> vec3f {
  return vec3f(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b);
}
fn fromYCoCg(c: vec3f) -> vec3f { return vec3f(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }
fn histTap(uv: vec2f) -> vec4f { return textureSampleLevel(histTex, linSamp, uv, 0.0); }
fn historyCatmullRom(uv: vec2f) -> vec4f {
  let size = frame.viewport.xy;
  let sp = uv * size;
  let tp1 = floor(sp - 0.5) + 0.5;
  let f = sp - tp1;
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  let w3 = f * f * (-0.5 + 0.5 * f);
  let w12 = w1 + w2;
  let t0 = (tp1 - 1.0) / size;
  let t3 = (tp1 + 2.0) / size;
  let t12 = (tp1 + w2 / w12) / size;
  var r = histTap(vec2f(t0.x, t0.y)) * (w0.x * w0.y) + histTap(vec2f(t12.x, t0.y)) * (w12.x * w0.y) + histTap(vec2f(t3.x, t0.y)) * (w3.x * w0.y);
  r += histTap(vec2f(t0.x, t12.y)) * (w0.x * w12.y) + histTap(vec2f(t12.x, t12.y)) * (w12.x * w12.y) + histTap(vec2f(t3.x, t12.y)) * (w3.x * w12.y);
  r += histTap(vec2f(t0.x, t3.y)) * (w0.x * w3.y) + histTap(vec2f(t12.x, t3.y)) * (w12.x * w3.y) + histTap(vec2f(t3.x, t3.y)) * (w3.x * w3.y);
  return max(r, vec4f(0.0));
}
@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let dims = vec2i(frame.viewport.xy);
  let p = vec2i(i.pos.xy);
  let uv = i.pos.xy * frame.viewport.zw;
  let jitterPx = frame.jitter.xy * vec2f(0.5, -0.5) * frame.viewport.xy;

  // Neighbourhood statistics and a jitter-aware reconstruction of the current frame.
  var m1 = vec3f(0.0); var m2 = vec3f(0.0);
  var cmin = vec3f(1e9); var cmax = vec3f(-1e9);
  var filtered = vec3f(0.0); var wsum = 0.0;
  var bestDepth = -1.0; var bestOff = vec2i(0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let o = vec2i(x, y);
      let q = clamp(p + o, vec2i(0), dims - 1);
      let c = tm(max(textureLoad(curTex, q, 0).rgb, vec3f(0.0)));
      let yc = toYCoCg(c);
      m1 += yc; m2 += yc * yc;
      cmin = min(cmin, yc); cmax = max(cmax, yc);
      let d = vec2f(o) - jitterPx;
      let w = exp(-2.29 * dot(d, d));
      filtered += c * w; wsum += w;
      let dep = textureLoad(gDepth, q, 0);
      if (dep > bestDepth) { bestDepth = dep; bestOff = o; }
    }
  }
  filtered /= wsum;
  let cur = toYCoCg(filtered);
  let mv = textureLoad(motionTex, clamp(p + bestOff, vec2i(0), dims - 1), 0).xy;
  let histUv = uv + mv;
  // How much of this pixel's albedo the decal pass replaced.
  let dA = abs(textureLoad(albedoAfter, p, 0).rgb - textureLoad(albedoBefore, p, 0).rgb);
  let decal = saturate(max(dA.r, max(dA.g, dA.b)) * 2.0);
  if (frame.misc.w < 0.5 || any(histUv < vec2f(0.0)) || any(histUv > vec2f(1.0))) {
    return vec4f(itm(filtered), decal);
  }
  let mean = m1 / 9.0;
  let sigma = sqrt(max(m2 / 9.0 - mean * mean, vec3f(0.0)));
  let speedPx = length(mv * frame.viewport.xy);
  // Tighter clipping while moving kills ghost trails; looser at rest keeps sub-pixel detail stable.
  let gamma = mix(1.25, 0.85, saturate(speedPx * 0.5));
  let lo = max(mean - gamma * sigma, cmin);
  let hi = min(mean + gamma * sigma, cmax);
  let h4 = historyCatmullRom(histUv);
  var hist = toYCoCg(tm(h4.rgb));
  // Clip the history towards the current colour inside the neighbourhood box.
  let centre = 0.5 * (lo + hi);
  let ext = 0.5 * (hi - lo) + 1e-5;
  let dv = hist - centre;
  let au = abs(dv / ext);
  let ma = max(au.x, max(au.y, au.z));
  if (ma > 1.0) { hist = centre + dv / ma; }
  var alpha = mix(0.09, 0.3, saturate(speedPx / 24.0));
  // Ground cover here or next door (a blade is thinner than the gap to the next, so the pixel centre is often soil).
  let ida = textureGather(0, gMaterial, linSamp, uv - 0.5 * frame.viewport.zw);
  let idb = textureGather(0, gMaterial, linSamp, uv + 0.5 * frame.viewport.zw);
  let fol = f32(MAT_FOLIAGE) / 255.0;
  let cover = dot(step(abs(ida - vec4f(fol)), vec4f(0.5 / 255.0)), vec4f(1.0)) + dot(step(abs(idb - vec4f(fol)), vec4f(0.5 / 255.0)), vec4f(1.0));
  alpha *= mix(1.0, mix(FOLIAGE_REST, 1.0, saturate(speedPx * 4.0)), saturate(cover));
  // The decal the history holds went the way of its colour: clipped away where the decal has left.
  let heldDecal = saturate(h4.a) / max(ma, 1.0);
  alpha = mix(alpha, 0.9, smoothstep(0.6, 0.95, decal - heldDecal));
  let outc = fromYCoCg(mix(hist, cur, alpha));
  return vec4f(itm(max(outc, vec3f(0.0))), mix(heldDecal, decal, alpha));
}
`,P=.82,F=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;
${g}
${y}
fn tap(uv: vec2f) -> vec3f { return textureSampleLevel(src, samp, uv, 0.0).rgb; }
fn down13(uv: vec2f) -> vec3f {
  let t = 1.0 / vec2f(textureDimensions(src));
  let a = tap(uv + t * vec2f(-2.0, -2.0)); let b = tap(uv + t * vec2f(0.0, -2.0)); let c = tap(uv + t * vec2f(2.0, -2.0));
  let d = tap(uv + t * vec2f(-2.0, 0.0)); let e = tap(uv); let f = tap(uv + t * vec2f(2.0, 0.0));
  let g = tap(uv + t * vec2f(-2.0, 2.0)); let h = tap(uv + t * vec2f(0.0, 2.0)); let k = tap(uv + t * vec2f(2.0, 2.0));
  let j = tap(uv + t * vec2f(-1.0, -1.0)); let l = tap(uv + t * vec2f(1.0, -1.0));
  let m = tap(uv + t * vec2f(-1.0, 1.0)); let n = tap(uv + t * vec2f(1.0, 1.0));
  return e * 0.125 + (a + c + g + k) * 0.03125 + (b + d + f + h) * 0.0625 + (j + l + m + n) * 0.125;
}
// The first level clamps extreme values so one hot pixel cannot flicker the whole chain.
@fragment fn fsDownFirst(i: FsIn) -> @location(0) vec4f { return vec4f(min(down13(i.uv), vec3f(64.0)), 1.0); }
@fragment fn fsDown(i: FsIn) -> @location(0) vec4f { return vec4f(down13(i.uv), 1.0); }
`,I=`
@group(0) @binding(0) var src: texture_2d<f32>;   // coarser level of the up chain
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var base: texture_2d<f32>;  // same-resolution level of the down chain
${y}
fn tap(uv: vec2f) -> vec3f { return textureSampleLevel(src, samp, uv, 0.0).rgb; }
@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let t = 1.0 / vec2f(textureDimensions(src));
  var c = tap(i.uv) * 4.0;
  c += (tap(i.uv + t * vec2f(-1.0, 0.0)) + tap(i.uv + t * vec2f(1.0, 0.0)) + tap(i.uv + t * vec2f(0.0, -1.0)) + tap(i.uv + t * vec2f(0.0, 1.0))) * 2.0;
  c += tap(i.uv + t * vec2f(-1.0, -1.0)) + tap(i.uv + t * vec2f(1.0, -1.0)) + tap(i.uv + t * vec2f(-1.0, 1.0)) + tap(i.uv + t * vec2f(1.0, 1.0));
  return vec4f(textureSampleLevel(base, samp, i.uv, 0.0).rgb + c * (${P} / 16.0), 1.0);
}
`,L=`
${m}
struct PostParams {
  sharpen: f32,        // 0..1
  bloom: f32,          // lerp factor towards the bloom chain
  bloomNorm: f32,      // 1 / sum of chain weights
  tonemapper: f32,     // 0 = AgX, 1 = ACES fitted
  vignette: f32,
  saturation: f32,
  contrast: f32,
  pad: f32,
}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var sceneTex: texture_2d<f32>;
@group(0) @binding(2) var bloomTex: texture_2d<f32>;
@group(0) @binding(3) var linSamp: sampler;
@group(0) @binding(4) var<uniform> post: PostParams;
${g}
${y}
fn tm(c: vec3f) -> vec3f { return c / (1.0 + max(c.r, max(c.g, c.b))); }
fn itm(c: vec3f) -> vec3f { return c / max(1.0 - max(c.r, max(c.g, c.b)), 1e-4); }
fn load(p: vec2i, dims: vec2i) -> vec3f { return tm(max(textureLoad(sceneTex, clamp(p, vec2i(0), dims - 1), 0).rgb, vec3f(0.0))); }

fn agxContrast(x: vec3f) -> vec3f {
  let x2 = x * x; let x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
fn agx(c: vec3f) -> vec3f {
  let inMat = mat3x3f(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                      0.0784335999999992, 0.878468636469772, 0.0784336,
                      0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  let outMat = mat3x3f(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                       -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                       -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  let minEv = -12.47393; let maxEv = 4.026069;
  var v = inMat * c;
  v = clamp(log2(max(v, vec3f(1e-10))), vec3f(minEv), vec3f(maxEv));
  v = (v - minEv) / (maxEv - minEv);
  v = agxContrast(v);
  // Look: a little more contrast and saturation than the neutral base, for bold team colours.
  let l = luma(v);
  v = pow(max(v, vec3f(0.0)), vec3f(post.contrast));
  v = l + post.saturation * (v - l);
  v = outMat * v;
  return pow(saturate(v), vec3f(2.2));
}
fn acesFit(c: vec3f) -> vec3f {
  let v = vec3f(dot(vec3f(0.59719, 0.35458, 0.04823), c), dot(vec3f(0.07600, 0.90834, 0.01566), c), dot(vec3f(0.02840, 0.13383, 0.83777), c));
  let a = v * (v + 0.0245786) - 0.000090537;
  let b = v * (0.983729 * v + 0.4329510) + 0.238081;
  let r = a / b;
  let o = vec3f(dot(vec3f(1.60475, -0.53108, -0.07367), r), dot(vec3f(-0.10208, 1.10813, -0.00605), r), dot(vec3f(-0.00327, -0.07276, 1.07602), r));
  return saturate(o);
}
@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let dims = vec2i(textureDimensions(sceneTex));
  let p = vec2i(i.pos.xy);
  let uv = i.pos.xy / vec2f(dims);
  // RCAS (FidelityFX) in a bounded space.
  let c = load(p, dims);
  let n = load(p + vec2i(0, -1), dims); let s = load(p + vec2i(0, 1), dims);
  let w = load(p + vec2i(-1, 0), dims); let e = load(p + vec2i(1, 0), dims);
  let mn = min(min(n, s), min(w, e));
  let mx = max(max(n, s), max(w, e));
  let hitMin = mn / (4.0 * mx + 1e-5);
  let hitMax = (1.0 - mx) / (4.0 * mn - 4.0);
  let lobeRGB = max(-hitMin, hitMax);
  let lobe = max(-0.1875, min(max(lobeRGB.r, max(lobeRGB.g, lobeRGB.b)), 0.0)) * post.sharpen;
  var col = itm(saturate((lobe * (n + s + w + e) + c) / (4.0 * lobe + 1.0)));

  let debug = i32(frame.proj.w);
  if (debug > 0 && debug != 6 && debug != 8) {
    return vec4f(linearToSrgb(saturate(col)), 1.0);
  }
  let bloom = textureSampleLevel(bloomTex, linSamp, uv, 0.0).rgb * post.bloomNorm;
  col = mix(col, bloom, post.bloom);
  col *= frame.misc.z;
  if (post.tonemapper < 0.5) { col = agx(col); } else { col = acesFit(col); }
  let q = uv * 2.0 - 1.0;
  col *= 1.0 - post.vignette * smoothstep(0.5, 1.6, dot(q, q));
  // Triangular-PDF dither, one LSB wide, so smooth gradients never band at 8 bits.
  let tri = hashI2(p) + hashI2(p + vec2i(7919, 104729)) - 1.0;
  return vec4f(linearToSrgb(col) + tri / 255.0, 1.0);
}
`;function R(){return{count:0,splits:new Float32Array(5),viewProj:new Float32Array(64),uvProj:new Float32Array(64),spheres:new Float32Array(16),info:new Float32Array(16),right:new Float32Array(3),up:new Float32Array(3)}}function z(e,t,n,r,i){for(let a=0;a<=r;a++){let o=a/r,s=t*(n/t)**+o,c=t+(n-t)*o;e[a]=i*s+(1-i)*c}return e}function B(e,t,n,r){let i=n*n*(1+r*r);if(i>=(t-e)/(t+e))return[t,t*Math.sqrt(i)];let a=.5*(t+e)*(1+i);return[a,Math.sqrt((t-a)*(t-a)+t*t*i)]}function ee(e,t=4){return 2**(Math.ceil(Math.log2(Math.max(e,1e-6))*t-1e-6)/t)}function te(e,t=4){return 2**(Math.floor(Math.log2(Math.max(e,1e-6))*t+1e-6)/t)}function V(e,t,n){let r=n[0],i=n[1],a=n[2],o,s,c;Math.abs(a)<.95?(o=-i,s=r,c=0):(o=0,s=-a,c=i);let l=Math.hypot(o,s,c)||1;o/=l,s/=l,c/=l,e[0]=o,e[1]=s,e[2]=c,t[0]=i*c-a*s,t[1]=a*o-r*c,t[2]=r*s-i*o}function ne(e,t,n,r,i,a,o,s,c,l,u,d){e.count=l,z(e.splits,a,o,l,u),V(e.right,e.up,s);let f=e.right,p=e.up,m=s;for(let a=0;a<l;a++){let[o,s]=B(e.splits[0],e.splits[a+1],r,i);s=ee(s*1.02,8);let l=t[0]+n[0]*o,u=t[1]+n[1]*o,h=t[2]+n[2]*o,g=2*s/c,_=Math.round((l*f[0]+u*f[1]+h*f[2])/g)*g,v=Math.round((l*p[0]+u*p[1]+h*p[2])/g)*g,y=l*m[0]+u*m[1]+h*m[2],b=y+s+d,x=2*s+d,S=e.viewProj,C=a*16;S[C]=f[0]/s,S[C+4]=f[1]/s,S[C+8]=f[2]/s,S[C+12]=-_/s,S[C+1]=p[0]/s,S[C+5]=p[1]/s,S[C+9]=p[2]/s,S[C+13]=-v/s,S[C+2]=-m[0]/x,S[C+6]=-m[1]/x,S[C+10]=-m[2]/x,S[C+14]=b/x,S[C+3]=0,S[C+7]=0,S[C+11]=0,S[C+15]=1;let w=e.uvProj;for(let e=0;e<4;e++)w[C+e*4]=S[C+e*4]*.5+(e===3?.5:0),w[C+e*4+1]=-S[C+e*4+1]*.5+(e===3?.5:0),w[C+e*4+2]=S[C+e*4+2],w[C+e*4+3]=S[C+e*4+3];e.spheres[a*4]=f[0]*_+p[0]*v+m[0]*y,e.spheres[a*4+1]=f[1]*_+p[1]*v+m[1]*y,e.spheres[a*4+2]=f[2]*_+p[2]*v+m[2]*y,e.spheres[a*4+3]=s,e.info[a*4]=g,e.info[a*4+1]=x,e.info[a*4+2]=1/(2*s),e.info[a*4+3]=c}return e}function re(e,t,n,r,i,a,o,s,c,l,u){let d=1/0,f=0,p=a,m=a*o;for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,h=n[1]+r[1]*m*a+i[1]*p*o,g,_;if(t[1]>c){if(h>=-1e-6)continue;g=(c-t[1])/h,_=(s-t[1])/h}else if(t[1]<s){if(h<=1e-6)continue;g=(s-t[1])/h,_=(c-t[1])/h}else g=l,_=h<-1e-6?(s-t[1])/h:h>1e-6?(c-t[1])/h:u;d=Math.min(d,g),f=Math.max(f,_)}d<1/0||(d=l,f=u);for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,l=n[1]+r[1]*m*a+i[1]*p*o;(t[1]>c&&l>=-1e-6||t[1]<s&&l<=1e-6)&&(f=u)}return e[0]=Math.max(l,Math.min(d,u*.5)),e[1]=Math.max(e[0]*1.5,Math.min(f,u)),e}function H(e,t,n,r){return e*n*.5*r/Math.max(t,1e-4)}function U(e,t,n=-1,r=.12){let i=0;for(let n=1;n<t.length&&e<t[n];n++)i=n;if(n>=0&&n<t.length&&i!==n){if(i>n){if(e>t[n+1]*(1-r))return n}else if(e<t[n]*(1+r))return n}return i}function W(e,t){let n=(t,n,r,i,a)=>{let o=Math.hypot(n,r,i);o<1e-9?(e[t*4]=0,e[t*4+1]=0,e[t*4+2]=0,e[t*4+3]=1):(e[t*4]=n/o,e[t*4+1]=r/o,e[t*4+2]=i/o,e[t*4+3]=a/o)};return n(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),n(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),n(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),n(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),n(4,t[2],t[6],t[10],t[14]),n(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14]),e}function ie(e,t,n,r,i,a,o){for(let s=0;s<n;s++){let n=t+s*4;if(e[n]*r+e[n+1]*i+e[n+2]*a+e[n+3]<-o)return!1}return!0}function ae(e,t,n,r,i,a,o,s,c){for(let l=0;l<n;l++){let n=t+l*4,u=e[n],d=e[n+1],f=e[n+2];if(u*(u>=0?o:r)+d*(d>=0?s:i)+f*(f>=0?c:a)+e[n+3]<0)return!1}return!0}var oe=`
${h(0)}
struct Instance {
  m0: vec4f, m1: vec4f, m2: vec4f,   // rows of the model matrix
  p0: vec4f, p1: vec4f, p2: vec4f,   // rows of last frame's model matrix
  color: vec4f,                      // team colour, linear
  params: vec4f,                     // hit flash, highlight, dissolve, history valid
  info: vec4u,                       // x = bones per instance
}
@group(1) @binding(0) var<storage, read> instances: array<Instance>;
@group(1) @binding(1) var<storage, read> bonesCur: array<vec4f>;
@group(1) @binding(2) var<storage, read> bonesPrev: array<vec4f>;
@group(1) @binding(3) var<storage, read> visible: array<u32>;

struct VIn {
  @location(0) pos: vec3f,
  @location(1) normal: vec3f,
  @location(2) albedo: vec4f,
  @location(3) surface: vec4f,
  @location(4) joints: vec4u,
  @location(5) weights: vec4f,
}
struct Rows { r0: vec4f, r1: vec4f, r2: vec4f }
fn skinCur(base: u32, j: vec4u, w: vec4f) -> Rows {
  var o: Rows;
  let i0 = (base + j.x) * 3u; let i1 = (base + j.y) * 3u; let i2 = (base + j.z) * 3u; let i3 = (base + j.w) * 3u;
  o.r0 = bonesCur[i0] * w.x + bonesCur[i1] * w.y + bonesCur[i2] * w.z + bonesCur[i3] * w.w;
  o.r1 = bonesCur[i0 + 1u] * w.x + bonesCur[i1 + 1u] * w.y + bonesCur[i2 + 1u] * w.z + bonesCur[i3 + 1u] * w.w;
  o.r2 = bonesCur[i0 + 2u] * w.x + bonesCur[i1 + 2u] * w.y + bonesCur[i2 + 2u] * w.z + bonesCur[i3 + 2u] * w.w;
  return o;
}
fn skinPrev(base: u32, j: vec4u, w: vec4f) -> Rows {
  var o: Rows;
  let i0 = (base + j.x) * 3u; let i1 = (base + j.y) * 3u; let i2 = (base + j.z) * 3u; let i3 = (base + j.w) * 3u;
  o.r0 = bonesPrev[i0] * w.x + bonesPrev[i1] * w.y + bonesPrev[i2] * w.z + bonesPrev[i3] * w.w;
  o.r1 = bonesPrev[i0 + 1u] * w.x + bonesPrev[i1 + 1u] * w.y + bonesPrev[i2 + 1u] * w.z + bonesPrev[i3 + 1u] * w.w;
  o.r2 = bonesPrev[i0 + 2u] * w.x + bonesPrev[i1 + 2u] * w.y + bonesPrev[i2 + 2u] * w.z + bonesPrev[i3 + 2u] * w.w;
  return o;
}
fn xf(r0: vec4f, r1: vec4f, r2: vec4f, p: vec3f) -> vec3f {
  let q = vec4f(p, 1.0);
  return vec3f(dot(r0, q), dot(r1, q), dot(r2, q));
}
fn xfDir(r0: vec4f, r1: vec4f, r2: vec4f, d: vec3f) -> vec3f {
  return vec3f(dot(r0.xyz, d), dot(r1.xyz, d), dot(r2.xyz, d));
}
`,se=`
${oe}
@vertex fn vs(v: VIn, @builtin(instance_index) iid: u32) -> @builtin(position) vec4f {
  let slot = visible[iid];
  let inst = instances[slot];
  let w = v.weights / (v.weights.x + v.weights.y + v.weights.z + v.weights.w);
  let s = skinCur(slot * inst.info.x, v.joints, w);
  let world = xf(inst.m0, inst.m1, inst.m2, xf(s.r0, s.r1, s.r2, v.pos));
  return frame.viewProj * vec4f(world, 1.0);
}
`,ce=e=>`
${oe}
${e?`@group(2) @binding(0) var texSampler: sampler;
@group(2) @binding(1) var colorTex: texture_2d<f32>;
@group(2) @binding(2) var detailTex: texture_2d<f32>;`:``}
${g}
${_}
${x}
${v}
const EMISSIVE_SCALE = ${14 .toFixed(1)};

struct V2F {
  @builtin(position) pos: vec4f,
  @location(0) worldPos: vec3f,
  @location(1) worldNormal: vec3f,
  @location(2) bindPos: vec3f,
  @location(3) bindNormal: vec3f,
  @location(4) albedo: vec4f,
  @location(5) surface: vec3f,
  @location(6) curClip: vec4f,
  @location(7) prevClip: vec4f,
  @location(8) @interpolate(flat) matId: u32,
  @location(9) @interpolate(flat) teamColor: vec3f,
  @location(10) @interpolate(flat) params: vec4f,
${e?`  @location(11) uv: vec2f,
  @location(12) worldTangent: vec4f,`:``}
}

@vertex fn vs(v: VIn, @builtin(instance_index) iid: u32${e?`, @location(6) uv: vec2f, @location(7) tangent: vec4f`:``}) -> V2F {
  let slot = visible[iid];
  let inst = instances[slot];
  let w = v.weights / (v.weights.x + v.weights.y + v.weights.z + v.weights.w);
  let base = slot * inst.info.x;
  let s = skinCur(base, v.joints, w);
  let world = xf(inst.m0, inst.m1, inst.m2, xf(s.r0, s.r1, s.r2, v.pos));
  var prevWorld = world;
  if (inst.params.w > 0.5) {
    let sp = skinPrev(base, v.joints, w);
    prevWorld = xf(inst.p0, inst.p1, inst.p2, xf(sp.r0, sp.r1, sp.r2, v.pos));
  }
  var o: V2F;
  o.pos = frame.viewProj * vec4f(world, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(world, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(prevWorld, 1.0);
  o.worldPos = world;
  o.worldNormal = xfDir(inst.m0, inst.m1, inst.m2, xfDir(s.r0, s.r1, s.r2, v.normal));
  o.bindPos = v.pos;
  o.bindNormal = v.normal;
  o.albedo = vec4f(srgbToLinear(v.albedo.rgb), v.albedo.a);
  o.surface = v.surface.rgb;
  o.matId = u32(v.surface.a * 255.0 + 0.5);
  o.teamColor = inst.color.rgb;
  o.params = inst.params;
${e?`  o.uv = uv;
  o.worldTangent = vec4f(xfDir(inst.m0, inst.m1, inst.m2, xfDir(s.r0, s.r1, s.r2, tangent.xyz)), tangent.w);`:``}
  return o;
}

fn onbT(n: vec3f) -> vec3f {
  let s = select(-1.0, 1.0, n.z >= 0.0);
  let a = -1.0 / (s + n.z);
  return vec3f(1.0 + s * n.x * n.x * a, s * n.x * n.y * a, -s * n.x);
}
fn onbB(n: vec3f) -> vec3f {
  let s = select(-1.0, 1.0, n.z >= 0.0);
  let a = -1.0 / (s + n.z);
  return vec3f(n.x * n.y * a, s + n.y * n.y * a, -n.y);
}
fn triW(n: vec3f) -> vec3f {
  var w = abs(n); w = w * w; w = w * w;
  return w / max(w.x + w.y + w.z, 1e-5);
}
/** 1 while a feature of size \`cell\` metres is resolvable at footprint \`fp\` metres per pixel, fading to 0 before it aliases. */
fn detailFade(fp: f32, cell: f32) -> f32 { return 1.0 - smoothstep(0.3, 0.9, fp / cell); }

/** Anisotropic streak noise, triplanar: x = value, yzw = gradient per metre. Streaks run along Y (along Z on top faces). */
fn streaks(p: vec3f, w: vec3f, cellAcross: f32, cellAlong: f32) -> vec4f {
  let fa = 1.0 / cellAcross; let fl = 1.0 / cellAlong;
  let nx = noised2(vec2f(p.z * fa, p.y * fl));
  let nz = noised2(vec2f(p.x * fa + 17.3, p.y * fl + 5.1));
  let ny = noised2(vec2f(p.x * fa + 31.7, p.z * fl + 9.2));
  let v = nx.x * w.x + nz.x * w.z + ny.x * w.y;
  let g = vec3f(0.0, nx.z * fl, nx.y * fa) * w.x + vec3f(nz.y * fa, nz.z * fl, 0.0) * w.z + vec3f(ny.y * fa, 0.0, ny.z * fl) * w.y;
  return vec4f(v, g);
}
/** Woven thread pattern, triplanar: x = value in [-1,1], yzw = gradient per metre. */
fn weave(p: vec3f, w: vec3f, pitch: f32) -> vec4f {
  let k = 2.0 * PI / pitch;
  let ax = p.z * k; let bx = p.y * k;
  let az = p.x * k; let bz = p.y * k;
  let ay = p.x * k; let by = p.z * k;
  // Twill: over-under threads offset along the diagonal.
  let vx = sin(ax + 0.5 * sin(bx)) * sin(bx);
  let vz = sin(az + 0.5 * sin(bz)) * sin(bz);
  let vy = sin(ay + 0.5 * sin(by)) * sin(by);
  let dxa = cos(ax + 0.5 * sin(bx)) * sin(bx) * k;
  let dxb = (cos(ax + 0.5 * sin(bx)) * 0.5 * cos(bx) * sin(bx) + sin(ax + 0.5 * sin(bx)) * cos(bx)) * k;
  let dza = cos(az + 0.5 * sin(bz)) * sin(bz) * k;
  let dzb = (cos(az + 0.5 * sin(bz)) * 0.5 * cos(bz) * sin(bz) + sin(az + 0.5 * sin(bz)) * cos(bz)) * k;
  let dya = cos(ay + 0.5 * sin(by)) * sin(by) * k;
  let dyb = (cos(ay + 0.5 * sin(by)) * 0.5 * cos(by) * sin(by) + sin(ay + 0.5 * sin(by)) * cos(by)) * k;
  let v = vx * w.x + vz * w.z + vy * w.y;
  let g = vec3f(0.0, dxb, dxa) * w.x + vec3f(dza, dzb, 0.0) * w.z + vec3f(dya, 0.0, dyb) * w.y;
  return vec4f(v, g);
}

@fragment fn fs(i: V2F, @builtin(front_facing) front: bool) -> GBufferOut {
  // All screen-space derivatives first (uniform control flow).
  let dPdx = dpdx(i.worldPos); let dPdy = dpdy(i.worldPos);
  let dBdx = dpdx(i.bindPos); let dBdy = dpdy(i.bindPos);
  let dNbdx = dpdx(i.bindNormal); let dNbdy = dpdy(i.bindNormal);
  let dNdx = dpdx(i.worldNormal); let dNdy = dpdy(i.worldNormal);

${e?`  let colorS = textureSample(colorTex, texSampler, i.uv);
  let detailS = textureSample(detailTex, texSampler, i.uv);
  let baseAlbedo = vec4f(colorS.rgb, colorS.a);
  // (no metal on a face: dark orange skin in the creases reads as gold there)
  let metal = detailS.a * (1.0 - smoothstep(0.7, 0.9, i.surface.x));
  let baseSurface = vec3f(mix(0.55, detailS.b, smoothstep(0.0, 0.1, metal + 1.0 - detailS.a)), metal, 0.0);
  let blueness = colorS.b / max(colorS.r, 1e-4);
  var matId = select(MAT_CLOTH, MAT_HAIR, i.surface.x > 0.5);
  if (colorS.r > 0.2) { matId = select(MAT_ARMOR, MAT_SKIN, blueness < 0.3); }
  if (metal > 0.45) { matId = MAT_METAL; }
  if (colorS.a > 0.5) { matId = MAT_CLOTH; }`:`  let baseAlbedo = i.albedo;
  let baseSurface = i.surface;
  let matId = i.matId;`}
  let p = i.bindPos;
  let nb = normalize(i.bindNormal);
  var n = normalize(i.worldNormal);
${e?`  // Normal map: mikktspace-style basis, interpolated and left unnormalised, as the maps are baked for.
  {
    let txy = detailS.rg * 2.0 - 1.0 - 1.0 / 255.0;
    let bt = cross(i.worldNormal, i.worldTangent.xyz) * i.worldTangent.w;
    let m = i.worldTangent.xyz * txy.x + bt * txy.y + i.worldNormal * sqrt(max(1.0 - dot(txy, txy), 0.02));
    n = normalize(m) * select(-1.0, 1.0, front);
    // A baked normal can point away from the viewer at the silhouette, which would light up as a white rim.
    let toEye = normalize(frame.cameraPos.xyz - i.worldPos);
    n = normalize(n + toEye * max(0.0, 0.18 - dot(n, toEye)));
  }`:``}
  let fp = max(length(dBdx), length(dBdy));        // metres of surface per pixel
  let tw = triW(nb);
  let lenB2 = dot(dBdx, dBdx) + dot(dBdy, dBdy);
  let curv = (dot(dNbdx, dBdx) + dot(dNbdy, dBdy)) / max(lenB2, 1e-12); // signed mean curvature, 1/m, convex > 0

  // Dissolve (death / warp-in): noise threshold with a glowing rim.
  let dissolve = i.params.z;
  var rimGlow = 0.0;
  if (dissolve > 0.0) {
    let dn = noised3(p * 26.0).x * 0.35 + noised3(p * 9.0).x * 0.65;
    let d = dn * 0.5 + 0.5 - (dissolve * 1.25 - 0.12);
    if (d < 0.0) { discard; }
    rimGlow = 1.0 - smoothstep(0.0, 0.07, d);
  }

  var albedo = baseAlbedo.rgb;
  var roughness = baseSurface.x;
  var metallic = baseSurface.y;
  var emissive = vec3f(0.0);
  var grad = vec3f(0.0);     // gradient of the micro height field in bind space (slope, unitless)
  var lostVar = 0.0;         // normal variance of detail that was filtered away: folded into roughness
  var ao = 1.0;
  var param = 0.0;
  var hairShift = 0.0;
  let mid = noised3(p * 13.0);                    // ~8 cm mottling shared by several materials
  let midFade = detailFade(fp, 0.077);

  switch (matId) {
    case MAT_ARMOR: {
      // Brushed paint: fine streaks, soft mottling in gloss, chipped paint on tight convex edges.
      let cell = 0.0034;
      let f1 = detailFade(fp, cell);
      let st = streaks(p, tw, cell, 0.085);
      let slope = ${e?`0.02`:`0.085`};
      grad = st.yzw * (slope * cell) * f1;
      lostVar = (1.0 - f1) * slope * slope * 0.25;
      roughness = roughness + st.x * ${e?`0.01`:`0.045`} * f1 + mid.x * 0.05 * midFade;
      albedo = albedo * (1.0 + mid.x * 0.035 * midFade + st.x * ${e?`0.0`:`0.02`} * f1);
      let wearFade = detailFade(fp, 0.012);
      let chips = smoothstep(-0.15, 0.55, noised3(p * 55.0).x * 0.6 + mid.x * 0.4);
      let wear = smoothstep(22.0, 75.0, curv) * chips * wearFade * 0.55;
      albedo = mix(albedo, vec3f(0.16, 0.15, 0.14), wear);
      metallic = mix(metallic, 0.75, wear);
      roughness = mix(roughness, 0.38, wear);
      ao = 1.0 - smoothstep(20.0, 90.0, -curv) * 0.35 * wearFade; // dirt in tight creases
    }
    case MAT_CLOTH: {
      let pitch = 0.0034;
      let f1 = 1.0 - smoothstep(0.14, 0.38, fp / pitch);
      let wv = weave(p, tw, pitch);
      let slope = ${e?`0.10`:`0.13`};
      grad = wv.yzw * (slope * pitch / (2.0 * PI)) * f1;
      lostVar = (1.0 - f1) * slope * slope * 0.12;
      // Soft wrinkles and wear at a few centimetres.
      let wr = noised3(p * vec3f(34.0, 21.0, 34.0));
      let wrFade = detailFade(fp, 0.03);
      grad += wr.yzw * vec3f(34.0, 21.0, 34.0) * 0.0016 * wrFade;
      albedo = albedo * (1.0 + wv.x * 0.10 * f1 + mid.x * 0.07 * midFade + wr.x * 0.04 * wrFade);
      roughness = clamp(roughness + wv.x * 0.04 * f1, 0.55, 1.0);
      ao = 1.0 - (0.5 - 0.5 * wv.x) * 0.25 * f1;
      param = 1.0;
    }
    case MAT_METAL: {
      // Satin metal: very fine directional grain plus slow gloss variation.
      let cell = 0.0026;
      let f1 = detailFade(fp, cell);
      let st = streaks(p, tw, cell, 0.03);
      let slope = 0.07;
      grad = st.yzw * (slope * cell) * f1;
      lostVar = (1.0 - f1) * slope * slope * 0.25;
      roughness = roughness + mid.x * 0.06 * midFade + st.x * 0.03 * f1;
      albedo = albedo * (1.0 + mid.x * 0.04 * midFade);
      let wear = smoothstep(30.0, 90.0, curv) * detailFade(fp, 0.012) * 0.35;
      roughness = mix(roughness, roughness * 0.7, wear);
      ao = 1.0 - smoothstep(20.0, 90.0, -curv) * 0.4 * detailFade(fp, 0.012);
    }
    case MAT_EMISSIVE: {
      roughness = max(roughness, 0.35);
    }
    case MAT_GLASS: {
      roughness = clamp(roughness, 0.03, 0.14);
      metallic = 0.0;
      // Faint coating gradient so the visor is not a flat black.
      albedo = albedo * (0.8 + 0.4 * saturate(nb.y * 0.5 + 0.5));
    }
    case MAT_RUBBER: {
      let cell = 0.0042;
      let f1 = detailFade(fp, cell);
      let nz = noised3(p / cell);
      let slope = 0.16;
      grad = nz.yzw * slope * f1 * 0.5;
      lostVar = (1.0 - f1) * slope * slope * 0.2;
      roughness = clamp(roughness + mid.x * 0.05 * midFade, 0.45, 1.0);
      albedo = albedo * (1.0 + nz.x * 0.06 * f1);
    }
    case MAT_SKIN: {
      let cell = 0.004;
      let f1 = detailFade(fp, cell);
      let nz = noised3(p / cell);
      grad = nz.yzw * 0.035 * f1;
      roughness = clamp(roughness + mid.x * 0.04 * midFade, 0.3, 1.0);
      albedo = albedo * (1.0 + mid.x * 0.03 * midFade);
      param = 1.0;
    }
    case MAT_HAIR: {
      // Chunky locks: broad strand groups carry the highlight shift, fine strands the micro relief.
      let cell = 0.0036;
      let f1 = detailFade(fp, cell);
      let st = streaks(p, tw, cell, 0.11);
      let lock = streaks(p, tw, 0.016, 0.22);
      let lockFade = detailFade(fp, 0.016);
      let slope = ${e?`0.1`:`0.3`};
      grad = st.yzw * (slope * cell) * f1 + lock.yzw * (0.10 * 0.016) * lockFade;
      lostVar = (1.0 - f1) * slope * slope * 0.2;
      albedo = albedo * (1.0 + st.x * ${e?`0.05`:`0.14`} * f1 + lock.x * 0.07 * lockFade + mid.x * 0.06 * midFade);
      roughness = clamp(roughness + st.x * 0.08 * f1, 0.3, 1.0);
      hairShift = lock.x * 0.75 * lockFade + st.x * 0.25 * f1;
      param = 1.0;
    }
    default: {
      roughness = roughness + mid.x * 0.03 * midFade;
    }
  }

  // Team colour replaces the base colour where the mask says so; material shading variation is kept.
${e?`  let teamAlbedo = i.teamColor * clamp(luma(albedo) / 0.13, 0.45, 1.5);`:`  let shade = albedo / max(baseAlbedo.rgb, vec3f(1e-3));
  let teamAlbedo = i.teamColor * clamp(luma(shade), 0.6, 1.4);`}
  albedo = mix(albedo, teamAlbedo, baseAlbedo.a);

  // Emissive: albedo-coloured HDR glow.
  var glow = baseSurface.z * EMISSIVE_SCALE;
  if (matId == MAT_GLASS) {
    // A lit lens: brightest where it is looked into, deep amber where it curves away.
    let facing = saturate(dot(n, normalize(frame.cameraPos.xyz - i.worldPos)));
    glow *= 0.12 + 0.9 * facing * facing * facing * facing;
    // Two slanted glints, as light catches a drawn lens.
    let g = p.x - (p.y - 1.67) * 0.7;
    let aa = max(fp, 0.0006);
    let glint = smoothstep(0.012 + aa, 0.012 - aa, abs(g - 0.038)) + smoothstep(0.0025 + aa, 0.0025 - aa, abs(g - 0.0195));
    glow *= 1.0 + 1.3 * glint;
    albedo = mix(albedo, vec3f(1.0, 0.72, 0.3), glint * 0.6);
  }
  emissive += albedo * glow;
  if (matId == MAT_EMISSIVE) { albedo = albedo * 0.25; }

  // Apply the micro height field (Mikkelsen, unparametrised surfaces) using analytic bind-space gradients.
${e?``:`  if (!front) { n = -n; }`}
  let dhdx = dot(grad, dBdx); let dhdy = dot(grad, dBdy);
  let r1 = cross(dPdy, n); let r2 = cross(n, dPdx);
  let det = dot(dPdx, r1);
  if (abs(det) > 1e-14) {
    let sg = sign(det) * (dhdx * r1 + dhdy * r2);
    n = normalize(abs(det) * n - sg);
  }

  // Specular anti-aliasing: geometric normal variance (and filtered-out detail) widens the lobe.
  let variance = 0.25 * (dot(dNdx, dNdx) + dot(dNdy, dNdy)) / max(dot(i.worldNormal, i.worldNormal), 1e-6);
  let a = roughness * roughness;
  let a2 = saturate(a * a + min(2.0 * variance, 0.18) + lostVar);
  roughness = clamp(sqrt(sqrt(a2)), 0.03, 1.0);

  // Per-instance effects.
  let viewDir = normalize(frame.cameraPos.xyz - i.worldPos);
  // (rims follow the silhouette, not the creases of a normal map)
  let nRim = normalize(i.worldNormal) * select(-1.0, 1.0, front);
  let fres = pow(1.0 - saturate(dot(nRim, viewDir)), 2.5);
  // Hit flash (0..1): a hot, warm-white rim hugging the silhouette, and only the faintest lift inside it, so the
  // unit keeps its colours and its form and never turns into a pale ghost. Set against the exposure, so full
  // strength looks the same in every lighting preset.
  let flash = saturate(i.params.x);
  let rimF = 1.0 - saturate(dot(nRim, viewDir));
  let rim2 = rimF * rimF;
  // Capes and scarves are sheets often seen edge-on, where everything is "rim": hold them back.
  let rimW = rim2 * rim2 * smoothstep(0.25, 0.6, rimF) * select(1.0, 0.3, matId == MAT_CLOTH);
  let heat = flash * (0.022 + 2.1 * rimW) / max(frame.misc.z, 0.05);
  albedo = mix(albedo, vec3f(1.0, 0.93, 0.82), flash * rimW * 0.5);
  emissive += vec3f(1.0, 0.84, 0.58) * heat;
  // Selection highlight: a tight team-tinted rim only, so the unit's own shading stays readable.
  emissive += mix(i.teamColor, vec3f(1.0), 0.3) * (i.params.y * 0.7 * fres * fres);
  emissive += vec3f(1.0, 0.55, 0.12) * (rimGlow * 22.0);

  var o = packGBuffer(saturate(albedo), n, roughness, saturate(metallic), emissive, ao, matId, param, i.curClip, i.prevClip);
  if (matId == MAT_HAIR) {
    // Strand direction: bind-space "down and back" projected onto the surface, carried to world space through
    // the screen-space derivatives of the bind and world positions (no tangent attribute exists).
    let flow = normalize(vec3f(0.0, -1.0, -0.55));
    let tb = flow - nb * dot(flow, nb);
    let e = dot(dBdx, dBdx); let f = dot(dBdx, dBdy); let g = dot(dBdy, dBdy);
    let tx = dot(tb, dBdx); let ty = dot(tb, dBdy);
    let dd = e * g - f * f;
    var tw3 = dPdx * (g * tx - f * ty) + dPdy * (e * ty - f * tx);
    if (abs(dd) < 1e-20 || dot(tw3, tw3) < 1e-24) { tw3 = cross(n, vec3f(1.0, 0.0, 0.0)); }
    tw3 = tw3 * sign(dd + 1e-30);
    tw3 = normalize(tw3 - n * dot(tw3, n));
    var ang = atan2(dot(tw3, onbB(n)), dot(tw3, onbT(n)));
    if (ang < 0.0) { ang += PI; }
    o.material.b = fract(ang / PI);
    o.material.a = saturate(hairShift * 0.5 + 0.5);
  }
  return o;
}
`,le=ce(!1),ue=ce(!0),de=5,fe=6,pe=class{model;capacity;count=0;transforms;teamColors;params;bones;prevRows;prevCount=0;instData;instF32;instU32;lod;lastLod;mask;visible;segOffset=new Uint32Array(30);segCount=new Uint32Array(30);instBuf;boneBufs;visBuf;bindGroups;parity=0;constructor(e,t,n,r){this.model=n,this.capacity=r,this.transforms=new Float32Array(r*16),this.teamColors=new Float32Array(r*4),this.params=new Float32Array(r*4),this.bones=new Float32Array(r*n.boneCount*12);for(let e=0;e<r;e++){let t=e*16;this.transforms[t]=this.transforms[t+5]=this.transforms[t+10]=this.transforms[t+15]=1}for(let e=0;e<r*n.boneCount;e++){let t=e*12;this.bones[t]=this.bones[t+5]=this.bones[t+10]=1}this.prevRows=new Float32Array(r*12),this.instData=new ArrayBuffer(r*144),this.instF32=new Float32Array(this.instData),this.instU32=new Uint32Array(this.instData),this.lod=new Uint8Array(r),this.lastLod=new Int8Array(r).fill(-1),this.mask=new Uint8Array(r),this.visible=new Uint32Array(r*de);let i=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST;this.instBuf=e.createBuffer({label:`unit-instances`,size:this.instData.byteLength,usage:i});let a=this.bones.byteLength;this.boneBufs=[e.createBuffer({label:`unit-bones-a`,size:a,usage:i}),e.createBuffer({label:`unit-bones-b`,size:a,usage:i})],this.visBuf=e.createBuffer({label:`unit-visible`,size:this.visible.byteLength,usage:i});let o=n=>e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.instBuf}},{binding:1,resource:{buffer:this.boneBufs[n]}},{binding:2,resource:{buffer:this.boneBufs[1-n]}},{binding:3,resource:{buffer:this.visBuf}}]});this.bindGroups=[o(0),o(1)]}destroy(){this.instBuf.destroy(),this.boneBufs[0].destroy(),this.boneBufs[1].destroy(),this.visBuf.destroy()}},me=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,he=class{bgl;device;gbufferPipeline;texturedPipeline;shadowPipeline;texBgl;texSampler;drawCalls=0;triangles=0;visibleInstances=0;constructor(e,t,n,r,i){this.device=e;let a={type:`read-only-storage`};this.bgl=e.createBindGroupLayout({label:`unit-batch`,entries:[0,1,2,3].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:a}))});let o=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`unorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`uint8x4`},{shaderLocation:5,offset:36,format:`unorm8x4`}]}],s=e.createPipelineLayout({bindGroupLayouts:[t,this.bgl]}),c=e.createShaderModule({label:`unit-gbuffer`,code:le});this.gbufferPipeline=e.createRenderPipeline({label:`unit-gbuffer`,layout:s,vertex:{module:c,entryPoint:`vs`,buffers:o},fragment:{module:c,entryPoint:`fs`,targets:n},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:r,depthWriteEnabled:!0,depthCompare:`greater`}}),this.texBgl=e.createBindGroupLayout({label:`unit-textures`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),this.texSampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:8,addressModeU:`repeat`,addressModeV:`repeat`});let l=e.createShaderModule({label:`unit-gbuffer-textured`,code:ue});this.texturedPipeline=e.createRenderPipeline({label:`unit-gbuffer-textured`,layout:e.createPipelineLayout({bindGroupLayouts:[t,this.bgl,this.texBgl]}),vertex:{module:l,entryPoint:`vs`,buffers:[...o,{arrayStride:12,attributes:[{shaderLocation:6,offset:0,format:`float32x2`},{shaderLocation:7,offset:8,format:`snorm8x4`}]}]},fragment:{module:l,entryPoint:`fs`,targets:n},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:r,depthWriteEnabled:!0,depthCompare:`greater`}});let u=e.createShaderModule({label:`unit-shadow`,code:se});this.shadowPipeline=e.createRenderPipeline({label:`unit-shadow`,layout:s,vertex:{module:u,entryPoint:`vs`,buffers:o},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:i,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:1.75}})}addModel(e){let t=this.device,n=[],r=[];for(let i of e.lods.slice(0,fe)){let a=i.positions.length/3,o=new ArrayBuffer(a*40),s=new Float32Array(o),c=new Uint8Array(o);for(let e=0;e<a;e++){let t=e*10,n=e*40;s[t]=i.positions[e*3],s[t+1]=i.positions[e*3+1],s[t+2]=i.positions[e*3+2],s[t+3]=i.normals[e*3],s[t+4]=i.normals[e*3+1],s[t+5]=i.normals[e*3+2];for(let t=0;t<4;t++)c[n+24+t]=i.albedo[e*4+t],c[n+28+t]=i.surface[e*4+t],c[n+32+t]=i.skinIndices[e*4+t],c[n+36+t]=i.skinWeights[e*4+t];c[n+36]+c[n+37]+c[n+38]+c[n+39]===0&&(c[n+36]=255)}let l=t.createBuffer({label:`${e.name}-vb`,size:o.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(l,0,o);let u=a<=65535,d=u?new Uint16Array(i.indices.length+(i.indices.length&1)):i.indices;u&&d.set(i.indices);let f=t.createBuffer({label:`${e.name}-ib`,size:d.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(f,0,d);let p=null;if(e.textures){if(!i.uvs||!i.tangents)throw Error(`textured model "${e.name}" has a LOD without UVs or tangents`);let n=new ArrayBuffer(a*12),r=new Float32Array(n),o=new Int8Array(n);for(let e=0;e<a;e++){r[e*3]=i.uvs[e*2],r[e*3+1]=i.uvs[e*2+1];for(let t=0;t<4;t++)o[e*12+8+t]=i.tangents[e*4+t]}p=t.createBuffer({label:`${e.name}-uvb`,size:n.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),t.queue.writeBuffer(p,0,n)}n.push({vb:l,uvb:p,ib:f,indexCount:i.indices.length,format:u?`uint16`:`uint32`}),r.push(i.indices.length/3)}let i=null;if(e.textures){let n=e.textures,r=(e,r,i)=>{let a=t.createTexture({label:e,size:[n.size,n.size],format:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST,mipLevelCount:r.length});return r.forEach((e,r)=>{let i=Math.max(1,n.size>>r);t.queue.writeTexture({texture:a,mipLevel:r},e,{bytesPerRow:i*4},[i,i])}),a.createView()};i=t.createBindGroup({label:`${e.name}-textures`,layout:this.texBgl,entries:[{binding:0,resource:this.texSampler},{binding:1,resource:r(`${e.name}-color`,n.color,`rgba8unorm-srgb`)},{binding:2,resource:r(`${e.name}-detail`,n.detail,`rgba8unorm`)}]})}let a=e.lods[0].boundsMin,o=e.lods[0].boundsMax;return{name:e.name,boneCount:e.skeleton.names.length,lodCount:n.length,triangles:r,lods:n,textures:i,lodPixels:e.lodPixels.slice(0,n.length),cx:(a[0]+o[0])/2,cy:(a[1]+o[1])/2,cz:(a[2]+o[2])/2,radius:.5*Math.hypot(o[0]-a[0],o[1]-a[1],o[2]-a[2])*1.35,height:o[1]-a[1]}}createBatch(e,t){return new pe(this.device,this.bgl,e,t)}beginFrame(){this.drawCalls=0,this.triangles=0,this.visibleInstances=0}prepare(e,t,n,r,i,a,o,s,c){let l=Math.min(e.count,e.capacity),u=e.model,d=e.transforms,f=e.instF32,p=e.instU32,m=e.prevRows,h=e.segCount,g=e.segOffset,_=u.lodCount;h.fill(0);for(let g=0;g<l;g++){let l=g*16,v=g*36,y=g*12;f[v]=d[l],f[v+1]=d[l+4],f[v+2]=d[l+8],f[v+3]=d[l+12],f[v+4]=d[l+1],f[v+5]=d[l+5],f[v+6]=d[l+9],f[v+7]=d[l+13],f[v+8]=d[l+2],f[v+9]=d[l+6],f[v+10]=d[l+10],f[v+11]=d[l+14];let b=!s&&g<e.prevCount&&e.params[g*4+3]<.5;for(let e=0;e<12;e++)f[v+12+e]=b?m[y+e]:f[v+e],m[y+e]=f[v+e];f[v+24]=me(e.teamColors[g*4]),f[v+25]=me(e.teamColors[g*4+1]),f[v+26]=me(e.teamColors[g*4+2]),f[v+27]=1,f[v+28]=e.params[g*4],f[v+29]=e.params[g*4+1],f[v+30]=e.params[g*4+2],f[v+31]=+!!b,p[v+32]=u.boneCount,p[v+33]=0,p[v+34]=0,p[v+35]=0;let x=Math.hypot(d[l],d[l+1],d[l+2]),S=d[l]*u.cx+d[l+4]*u.cy+d[l+8]*u.cz+d[l+12],C=d[l+1]*u.cx+d[l+5]*u.cy+d[l+9]*u.cz+d[l+13],w=d[l+2]*u.cx+d[l+6]*u.cy+d[l+10]*u.cz+d[l+14],T=u.radius*x,E=(S-r[0])*i[0]+(C-r[1])*i[1]+(w-r[2])*i[2],D=U(H(u.height*x,E,a,o),u.lodPixels,e.lastLod[g]);e.lastLod[g]=D,e.lod[g]=D;let O=0;if(ie(t,0,6,S,C,w,T)&&(O|=1,h[D]++),e.params[g*4+2]<.5){let e=Math.min(D+1,_-1),r=S,i=C,a=w;if(c){let e=Math.min((C+T-c.groundY)/Math.max(c.toLight[1],.08),90);r-=c.toLight[0]*e,i-=c.toLight[1]*e,a-=c.toLight[2]*e}for(let o=1;o<n;o++)if(ie(t,o*24,6,S,C,w,T)){if(c&&o>=2){let e=(o-2)*4,t=c.spheres[e+3]*.84-T-.6;if(t>0&&Math.hypot(S-c.spheres[e],C-c.spheres[e+1],w-c.spheres[e+2])<t&&Math.hypot(r-c.spheres[e],i-c.spheres[e+1],a-c.spheres[e+2])<t)continue}O|=1<<o,h[o*fe+e]++}}e.mask[g]=O}let v=0;for(let e=0;e<30;e++)g[e]=v,v+=h[e],h[e]=0;for(let t=0;t<l;t++){let r=e.mask[t];if(r===0)continue;let i=e.lod[t],a=Math.min(i+1,_-1);r&1&&(e.visible[g[i]+h[i]++]=t);for(let i=1;i<n;i++)if(r&1<<i){let n=i*fe+a;e.visible[g[n]+h[n]++]=t}}e.prevCount=l,e.parity^=1;let y=this.device.queue;l>0&&(y.writeBuffer(e.instBuf,0,e.instData,0,l*144),y.writeBuffer(e.boneBufs[e.parity],0,e.bones,0,l*u.boneCount*12),y.writeBuffer(e.visBuf,0,e.visible,0,Math.max(v,1)))}draw(e,t,n){let r=t.model,i=!1;for(let a=0;a<r.lodCount;a++){let o=n*fe+a,s=t.segCount[o];if(s===0)continue;i||=(e.setPipeline(n===0?r.textures?this.texturedPipeline:this.gbufferPipeline:this.shadowPipeline),e.setBindGroup(1,t.bindGroups[t.parity]),n===0&&r.textures&&e.setBindGroup(2,r.textures),!0);let c=r.lods[a];e.setVertexBuffer(0,c.vb),n===0&&c.uvb&&e.setVertexBuffer(1,c.uvb),e.setIndexBuffer(c.ib,c.format),e.drawIndexed(c.indexCount,s,0,0,t.segOffset[o]),this.drawCalls++,this.triangles+=c.indexCount/3*s,n===0&&(this.visibleInstances+=s)}}},ge=`
${h(0)}
struct RtParams {
  size: f32,       // world edge length
  res: f32,        // samples per edge
  r0: f32,         // LOD 0 range in metres
  grid: f32,       // quads per node edge
}
struct RtNode { originSize: vec4f }  // xy = origin xz, z = size, w = level
@group(1) @binding(0) var<uniform> rtParams: RtParams;
@group(1) @binding(1) var rtHeight: texture_2d<f32>;
@group(1) @binding(2) var<storage, read> rtNodes: array<RtNode>;
@group(1) @binding(3) var<storage, read> rtVisible: array<u32>;

fn rtHeightAt(xz: vec2f) -> f32 {
  let n = rtParams.res - 1.0;
  let f = clamp((xz / rtParams.size + 0.5) * n, vec2f(0.0), vec2f(n));
  let i = min(vec2i(floor(f)), vec2i(i32(n) - 1));
  let t = f - vec2f(i);
  let a = textureLoad(rtHeight, i, 0).r;
  let b = textureLoad(rtHeight, i + vec2i(1, 0), 0).r;
  let c = textureLoad(rtHeight, i + vec2i(0, 1), 0).r;
  let d = textureLoad(rtHeight, i + vec2i(1, 1), 0).r;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}
fn rtVertex(vi: u32, ii: u32) -> vec3f {
  let node = rtNodes[rtVisible[ii]].originSize;
  let g1 = u32(rtParams.grid) + 1u;
  let grid = vec2f(f32(vi % g1), f32(vi / g1));
  let step = node.z / rtParams.grid;
  var xz = node.xy + grid * step;
  let y0 = rtHeightAt(xz);
  let range = rtParams.r0 * exp2(node.w);
  let d = distance(vec3f(xz.x, y0, xz.y), frame.lodCam.xyz);
  let morph = saturate((d - range * 0.72) / (range * 0.22));
  xz -= fract(grid * 0.5) * 2.0 * step * morph;
  return vec3f(xz.x, rtHeightAt(xz), xz.y);
}
`,_e=`
${ge}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(rtVertex(vi, ii), 1.0);
}
`,ve=e=>`
${ge}
${g}
${x}
${v}
@group(1) @binding(4) var rtNormalTex: texture_2d<f32>;
@group(1) @binding(5) var rtSampler: sampler;

struct TerrainSurface { albedo: vec3f, normal: vec3f, roughness: f32, metallic: f32, emissive: vec3f, ao: f32 }

// ---- terrain material (user supplied or built-in) ----
${e}
// ---- end terrain material ----

struct RtV2F {
  @builtin(position) pos: vec4f,
  @location(0) worldPos: vec3f,
  @location(1) curClip: vec4f,
  @location(2) prevClip: vec4f,
}
@vertex fn rtVs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> RtV2F {
  let world = rtVertex(vi, ii);
  var o: RtV2F;
  o.pos = frame.viewProj * vec4f(world, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(world, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(world, 1.0);
  o.worldPos = world;
  return o;
}
@fragment fn rtFs(i: RtV2F) -> GBufferOut {
  let uv = (i.worldPos.xz / rtParams.size + 0.5) * ((rtParams.res - 1.0) / rtParams.res) + 0.5 / rtParams.res;
  let gn = normalize(textureSampleLevel(rtNormalTex, rtSampler, uv, 0.0).xyz);
  let viewDist = distance(i.worldPos, frame.cameraPos.xyz);
  let s = terrainSurface(i.worldPos, gn, viewDist, frame.cameraPos.w);
  return packGBuffer(saturate(s.albedo), normalize(s.normal), clamp(s.roughness, 0.03, 1.0), saturate(s.metallic),
    s.emissive, saturate(s.ao), MAT_TERRAIN, 0.0, i.curClip, i.prevClip);
}
`,ye=`
fn dtmHash(p: vec2f) -> f32 {
  var q = fract(p * vec2f(0.1031, 0.1030));
  q += dot(q, q.yx + 33.33);
  return fract((q.x + q.y) * q.x);
}
// Value noise with derivatives: x = value [0,1], yz = d/dxz.
fn dtmNoise(x: vec2f) -> vec3f {
  let p = floor(x); let w = x - p;
  let u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0);
  let du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
  let a = dtmHash(p); let b = dtmHash(p + vec2f(1.0, 0.0));
  let c = dtmHash(p + vec2f(0.0, 1.0)); let d = dtmHash(p + vec2f(1.0, 1.0));
  let k1 = b - a; let k2 = c - a; let k4 = a - b - c + d;
  return vec3f(a + k1 * u.x + k2 * u.y + k4 * u.x * u.y, du * vec2f(k1 + k4 * u.y, k2 + k4 * u.x));
}
// fbm whose octaves fade out before they alias. fw = world metres per pixel.
fn dtmFbm(p: vec2f, freq: f32, octaves: i32, fw: f32) -> vec3f {
  var f = freq; var amp = 0.5; var sum = vec3f(0.0);
  var q = p;
  let rot = mat2x2f(0.8, 0.6, -0.6, 0.8);
  var m = mat2x2f(1.0, 0.0, 0.0, 1.0);
  for (var i = 0; i < octaves; i++) {
    let fade = 1.0 - smoothstep(0.25, 0.7, fw * f);
    if (fade <= 0.0) { break; }     // every further octave is finer still
    let n = dtmNoise(q * f);
    sum += vec3f(n.x - 0.5, (transpose(m) * n.yz) * f) * amp * fade;
    f *= 2.03; amp *= 0.5;
    q = rot * q + 7.31;
    m = rot * m;
  }
  return sum;
}
fn terrainSurface(worldPos: vec3f, geomNormal: vec3f, viewDist: f32, time: f32) -> TerrainSurface {
  let p = worldPos.xz;
  let fw = max(viewDist * 0.00045, 0.0005) / max(geomNormal.y, 0.2);
  let slope = 1.0 - geomNormal.y;

  let big = dtmFbm(p, 0.021, 3, fw);            // meadow-scale colour drift
  let soilPatch = dtmFbm(p + 91.7, 0.11, 4, fw);     // soil patches
  let fine = dtmFbm(p * vec2f(1.0, 1.35) + 13.1, 2.7, 4, fw);   // tufts
  let micro = dtmFbm(p + 5.5, 19.0, 3, fw);      // blades / grit

  // Layer masks.
  let rockMask = smoothstep(0.10, 0.22, slope + soilPatch.x * 0.10);
  let soilMask = smoothstep(0.16, 0.34, soilPatch.x + fine.x * 0.22 + slope * 0.8) * (1.0 - rockMask);

  // Grass: two greens drifting over tens of metres, lighter tips on the tufts.
  let lush = vec3f(0.070, 0.118, 0.030);
  let dry = vec3f(0.205, 0.190, 0.062);
  var grass = mix(lush, dry, smoothstep(-0.18, 0.22, big.x + fine.x * 0.15));
  // Clumps a couple of metres across: darker, cooler tussocks between sun-bleached stretches.
  let clump = dtmFbm(p * vec2f(1.0, 0.8) + 37.0, 0.42, 3, fw);
  grass = mix(grass, grass * vec3f(0.62, 0.74, 0.60), smoothstep(-0.05, 0.28, clump.x));
  grass = mix(grass, grass * vec3f(1.22, 1.14, 0.84), smoothstep(0.08, 0.34, -clump.x - big.x * 0.5));
  grass *= 0.86 + fine.x * 0.36 + micro.x * 0.30;
  let soil = mix(vec3f(0.150, 0.100, 0.060), vec3f(0.225, 0.165, 0.105), saturate(0.5 + fine.x * 1.1 + micro.x * 0.7));
  var rock = vec3f(0.27, 0.25, 0.22);
  if (rockMask > 0.0) {
    let strata = dtmFbm(vec2f(worldPos.y * 1.7 + soilPatch.x * 2.0, dot(p, vec2f(0.05, 0.03))), 1.0, 3, fw).x;
    rock = mix(vec3f(0.20, 0.185, 0.165), vec3f(0.36, 0.33, 0.29), saturate(0.5 + strata * 1.3 + micro.x * 0.8));
  }

  var albedo = mix(grass, soil, soilMask);
  albedo = mix(albedo, rock, rockMask);

  // Detail normal from the height-like noise layers (grass is soft, soil gritty, rock craggy).
  let bumpGrass = fine.yz * 0.030 + micro.yz * 0.0035 + clump.yz * 0.10;
  let bumpSoil = fine.yz * 0.018 + micro.yz * 0.0065;
  let bumpRock = fine.yz * 0.075 + micro.yz * 0.010 + soilPatch.yz * 0.35;
  let bump = mix(mix(bumpGrass, bumpSoil, soilMask), bumpRock, rockMask);
  let n = normalize(geomNormal - vec3f(bump.x, 0.0, bump.y) + geomNormal * dot(vec3f(bump.x, 0.0, bump.y), geomNormal));

  var s: TerrainSurface;
  s.albedo = albedo;
  s.normal = n;
  s.roughness = mix(mix(0.86, 0.93, soilMask), 0.74, rockMask) - micro.x * 0.08;
  s.metallic = 0.0;
  s.emissive = vec3f(0.0);
  s.ao = saturate(0.94 + fine.x * 0.30 + micro.x * 0.16);
  return s;
}
`;function be(){return{wgsl:()=>ye,createBindGroupLayout:e=>e.createBindGroupLayout({label:`terrain-default-material`,entries:[]}),createBindGroup:(e,t)=>e.createBindGroup({layout:t,entries:[]})}}var xe=5,Se=5,Ce=1536,we=class{minY;maxY;size;device;levels;leafSize;minH=[];maxH=[];r0=32;cam=new Float32Array(3);cap=2048;nodeData=new Float32Array(this.cap*4);nodePart=new Uint8Array(this.cap);nodeMinY=new Float32Array(this.cap);nodeMaxY=new Float32Array(this.cap);nodeCount=0;visible=new Uint32Array(this.cap*xe);segOffset=new Uint32Array(25);segCount=new Uint32Array(25);nodeBuf;visBuf;paramBuf;params=new Float32Array(4);heightTex;normalTex;indexBuf;bgl;bindGroup;materialBindGroup;gbufferPipeline;shadowPipeline;sampler;constructor(e,t,n,r,i,a,o){this.device=e,this.size=t.size;let s=t.res;this.levels=Math.max(0,Math.ceil(Math.log2((s-1)/32))),this.leafSize=t.size/(1<<this.levels),this.heightTex=e.createTexture({label:`terrain-height`,size:[s,s],format:`r32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.heightTex},t.heights,{bytesPerRow:s*4},[s,s]);let c=t.size/(s-1),l=new Int8Array(s*s*4),u=t.heights,d=1/0,f=-1/0;for(let e=0;e<s;e++){let t=e>0?e-1:e,n=e<s-1?e+1:e;for(let r=0;r<s;r++){let i=r>0?r-1:r,a=r<s-1?r+1:r,o=u[e*s+r];o<d&&(d=o),o>f&&(f=o);let p=(u[e*s+a]-u[e*s+i])/((a-i)*c),m=(u[n*s+r]-u[t*s+r])/((n-t)*c),h=1/Math.hypot(p,1,m),g=(e*s+r)*4;l[g]=Math.round(-p*h*127),l[g+1]=Math.round(h*127),l[g+2]=Math.round(-m*h*127),l[g+3]=127}}this.minY=d,this.maxY=f,this.normalTex=e.createTexture({label:`terrain-normal`,size:[s,s],format:`rgba8snorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.normalTex},l,{bytesPerRow:s*4},[s,s]);let p=1<<this.levels,m=new Float32Array(p*p),h=new Float32Array(p*p),g=(s-1)/p;for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=Math.max(0,Math.floor(t*g)),r=Math.min(s-1,Math.ceil((t+1)*g)),i=Math.max(0,Math.floor(e*g)),a=Math.min(s-1,Math.ceil((e+1)*g)),o=1/0,c=-1/0;for(let e=i;e<=a;e++)for(let t=n;t<=r;t++){let n=u[e*s+t];n<o&&(o=n),n>c&&(c=n)}m[e*p+t]=o,h[e*p+t]=c}this.minH.push(m),this.maxH.push(h);for(let e=1;e<=this.levels;e++){let t=1<<this.levels-e,n=t*2,r=new Float32Array(t*t),i=new Float32Array(t*t);for(let e=0;e<t;e++)for(let a=0;a<t;a++){let o=e*2*n+a*2;r[e*t+a]=Math.min(m[o],m[o+1],m[o+n],m[o+n+1]),i[e*t+a]=Math.max(h[o],h[o+1],h[o+n],h[o+n+1])}this.minH.push(r),this.maxH.push(i),m=r,h=i}let _=new Uint16Array(6144),v=0;for(let e=0;e<4;e++){let t=(e&1)*16,n=(e>>1)*16;for(let e=n;e<n+16;e++)for(let n=t;n<t+16;n++){let t=e*33+n,r=t+33,i=t+1,a=r+1;_[v++]=t,_[v++]=r,_[v++]=i,_[v++]=i,_[v++]=r,_[v++]=a}}this.indexBuf=e.createBuffer({label:`terrain-index`,size:_.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.indexBuf,0,_),this.paramBuf=e.createBuffer({label:`terrain-params`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.params[0]=t.size,this.params[1]=s,this.params[2]=this.r0,this.params[3]=32,this.sampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});let y=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT;this.bgl=e.createBindGroupLayout({label:`terrain`,entries:[{binding:0,visibility:y,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.VERTEX,texture:{sampleType:`unfilterable-float`}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:3,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),this.allocNodeBuffers();let b=n.createBindGroupLayout(e);this.materialBindGroup=n.createBindGroup(e,b);let x=e.createShaderModule({label:`terrain-gbuffer`,code:ve(n.wgsl(2))});this.gbufferPipeline=e.createRenderPipeline({label:`terrain-gbuffer`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl,b]}),vertex:{module:x,entryPoint:`rtVs`},fragment:{module:x,entryPoint:`rtFs`,targets:i},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:a,depthWriteEnabled:!0,depthCompare:`greater`}});let S=e.createShaderModule({label:`terrain-shadow`,code:_e});this.shadowPipeline=e.createRenderPipeline({label:`terrain-shadow`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl]}),vertex:{module:S,entryPoint:`vs`},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:o,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:2}})}allocNodeBuffers(){let e=this.device;this.nodeBuf?.destroy(),this.visBuf?.destroy(),this.nodeBuf=e.createBuffer({label:`terrain-nodes`,size:this.cap*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.visBuf=e.createBuffer({label:`terrain-visible`,size:this.cap*xe*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bindGroup=e.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.paramBuf}},{binding:1,resource:this.heightTex.createView()},{binding:2,resource:{buffer:this.nodeBuf}},{binding:3,resource:{buffer:this.visBuf}},{binding:4,resource:this.normalTex.createView()},{binding:5,resource:this.sampler}]})}addNode(e,t,n,r,i,a){if(this.nodeCount>=this.cap)return;let o=this.leafSize*(1<<e),s=this.nodeCount*4;this.nodeData[s]=-this.size*.5+t*o,this.nodeData[s+1]=-this.size*.5+n*o,this.nodeData[s+2]=o,this.nodeData[s+3]=e,this.nodePart[this.nodeCount]=r,this.nodeMinY[this.nodeCount]=i,this.nodeMaxY[this.nodeCount]=a,this.nodeCount++}overflow=0;dist2(e,t,n){let r=this.leafSize*(1<<e),i=1<<this.levels-e,a=-this.size*.5+t*r,o=-this.size*.5+n*r,s=this.minH[e][n*i+t],c=this.maxH[e][n*i+t],l=this.cam,u=l[0]<a?a-l[0]:l[0]>a+r?l[0]-a-r:0,d=l[2]<o?o-l[2]:l[2]>o+r?l[2]-o-r:0,f=l[1]<s?s-l[1]:l[1]>c?l[1]-c:0;return u*u+f*f+d*d}selectNode(e,t,n){let r=this.dist2(e,t,n),i=this.r0*(1<<e);if(e<this.levels&&r>i*i)return!1;let a=1<<this.levels-e,o=i*.5;if(e===0||r>o*o)return this.addNode(e,t,n,4,this.minH[e][n*a+t],this.maxH[e][n*a+t]),!0;let s=a*2;for(let r=0;r<4;r++){let i=t*2+(r&1),a=n*2+(r>>1);this.selectNode(e-1,i,a)||this.addNode(e,t,n,r,this.minH[e-1][a*s+i],this.maxH[e-1][a*s+i])}return!0}prepare(e,t,n,r,i=14){let a=this.leafSize/32,o=this.maxY-this.minY;this.r0=Math.max(a*r/i,this.leafSize*3.6+Math.min(o,this.leafSize)*.5),this.params[2]=this.r0,this.device.queue.writeBuffer(this.paramBuf,0,this.params),this.cam[0]=e[0],this.cam[1]=e[1],this.cam[2]=e[2],this.nodeCount=0,this.selectNode(this.levels,0,0),this.nodeCount>=this.cap&&this.overflow++;let s=this.segCount,c=this.segOffset;s.fill(0);let l=e=>this.leafSize*(1<<e)*.5;for(let e=0;e<2;e++){if(e===1){let e=0;for(let t=0;t<25;t++)c[t]=e,e+=s[t],s[t]=0}for(let r=0;r<this.nodeCount;r++){let i=this.nodePart[r],a=r*4,o=this.nodeData[a],u=this.nodeData[a+1],d=this.nodeData[a+2];if(i<4){let e=l(this.nodeData[a+3]);o+=(i&1)*e,u+=(i>>1)*e,d=e}for(let a=0;a<n;a++){if(!ae(t,a*24,6,o,this.nodeMinY[r],u,o+d,this.nodeMaxY[r],u+d))continue;let n=a*Se+i;e===1&&(this.visible[c[n]+s[n]]=r),s[n]++}}}let u=0;for(let e=0;e<25;e++)u+=s[e];this.device.queue.writeBuffer(this.nodeBuf,0,this.nodeData,0,Math.max(this.nodeCount,1)*4),this.device.queue.writeBuffer(this.visBuf,0,this.visible,0,Math.max(u,1)),this.overflow>0&&(this.overflow=0,this.cap*=2,this.nodeData=new Float32Array(this.cap*4),this.nodePart=new Uint8Array(this.cap),this.nodeMinY=new Float32Array(this.cap),this.nodeMaxY=new Float32Array(this.cap),this.visible=new Uint32Array(this.cap*xe),this.allocNodeBuffers())}draw(e,t,n){e.setPipeline(n?this.shadowPipeline:this.gbufferPipeline),e.setBindGroup(1,this.bindGroup),n||e.setBindGroup(2,this.materialBindGroup),e.setIndexBuffer(this.indexBuf,`uint16`);let r=0;for(let n=0;n<Se;n++){let i=t*Se+n,a=this.segCount[i];if(a===0)continue;let o=n===4?Ce*4:Ce;e.drawIndexed(o,a,n===4?0:n*Ce,0,this.segOffset[i]),r+=o/3*a}return r}drawCount(e){let t=0;for(let n=0;n<Se;n++)this.segCount[e*Se+n]>0&&t++;return t}destroy(){this.heightTex.destroy(),this.normalTex.destroy(),this.nodeBuf.destroy(),this.visBuf.destroy(),this.indexBuf.destroy(),this.paramBuf.destroy()}},Te=`rgba16float`;function Ee(e){let t=6460,n=6360.05,r=Math.max(e,-.05),i=-6360.05*r+Math.sqrt(Math.max(n*n*(r*r-1)+t*t,0)),a=0,o=0,s=0;for(let e=0;e<48;e++){let t=i*(e+.5)/48,c=Math.max(Math.sqrt(n*n+t*t+2*n*t*r)-6360,0);a+=Math.exp(-c/8),o+=Math.exp(-c/1.2),s+=Math.max(0,1-Math.abs(c-25)/15)}let c=i/48;return a*=c,o*=c,s*=c,[Math.exp(-(.005802*a+.00444*o+65e-5*s)),Math.exp(-(.013558*a+.00444*o+.001881*s)),Math.exp(-(.0331*a+.00444*o+85e-6*s))]}var et=class{envView;shBuffer;device;skyTex;envTex;params=new Float32Array(12);paramBuf;skyPipeline;downPipeline;prePipeline;shPipeline;skyBG;downBGs=[];preBG;shBG;skyFaceViews=[];envFaceViews=[];skyMips;key=``;constructor(e){this.device=e,this.skyMips=Math.log2(256)+1;let t=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;this.skyTex=e.createTexture({label:`sky-cube`,size:[256,256,6],format:Te,usage:t,mipLevelCount:this.skyMips}),this.envTex=e.createTexture({label:`env-cube`,size:[256,256,6],format:Te,usage:t,mipLevelCount:7}),this.envView=this.envTex.createView({dimension:`cube`}),this.shBuffer=e.createBuffer({label:`env-sh`,size:144,usage:GPUBufferUsage.STORAGE}),this.paramBuf=e.createBuffer({label:`sky-params`,size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let n=(e,t)=>{let n=[];for(let r=0;r<t;r++)n.push([0,1,2,3,4,5].map(t=>e.createView({dimension:`2d`,baseMipLevel:r,mipLevelCount:1,baseArrayLayer:t,arrayLayerCount:1})));return n};this.skyFaceViews=n(this.skyTex,this.skyMips),this.envFaceViews=n(this.envTex,7);let r=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`}),i=(t,n)=>{let r=e.createShaderModule({label:t,code:n});return e.createRenderPipeline({label:t,layout:`auto`,vertex:{module:r,entryPoint:`vsFace`},fragment:{module:r,entryPoint:`fs`,targets:[{format:Te}]}})};this.skyPipeline=i(`sky-face`,w),this.downPipeline=i(`sky-downsample`,T),this.prePipeline=i(`env-prefilter`,E),this.skyBG=e.createBindGroup({layout:this.skyPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.paramBuf}}]});for(let t=1;t<this.skyMips;t++)this.downBGs.push(e.createBindGroup({layout:this.downPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`,baseMipLevel:t-1,mipLevelCount:1})},{binding:1,resource:r}]}));this.preBG=e.createBindGroup({layout:this.prePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`})},{binding:1,resource:r}]}),this.shPipeline=e.createComputePipeline({label:`sh-project`,layout:`auto`,compute:{module:e.createShaderModule({code:D}),entryPoint:`main`}}),this.shBG=e.createBindGroup({layout:this.shPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`2d-array`,baseMipLevel:4,mipLevelCount:1})},{binding:1,resource:{buffer:this.shBuffer}}]})}update(e,t,n,r,i){let a=this.params;a[0]=t[0],a[1]=t[1],a[2]=t[2],a[3]=i,a[4]=n[0],a[5]=n[1],a[6]=n[2],a[7]=0,a[8]=r[0],a[9]=r[1],a[10]=r[2],a[11]=0;let o=``;for(let e=0;e<12;e++)o+=a[e].toFixed(4)+`,`;if(o===this.key)return!1;this.key=o,this.device.queue.writeBuffer(this.paramBuf,0,a);let s=(t,n,r,i)=>{let a=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}]});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3,1,0,i),a.end()};for(let e=0;e<6;e++)s(this.skyFaceViews[0][e],this.skyPipeline,this.skyBG,e);for(let e=1;e<this.skyMips;e++)for(let t=0;t<6;t++)s(this.skyFaceViews[e][t],this.downPipeline,this.downBGs[e-1],t);for(let e=0;e<7;e++)for(let t=0;t<6;t++)s(this.envFaceViews[e][t],this.prePipeline,this.preBG,t+8*e);let c=e.beginComputePass();return c.setPipeline(this.shPipeline),c.setBindGroup(0,this.shBG),c.dispatchWorkgroups(1),c.end(),!0}},tt=(e,t,n)=>{let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]},nt={goldenHour:{sunDirection:tt(.8,.37,.3),sunIntensity:4.6,keyColor:[4.9,3.25,1.75],skyIntensity:1.35,skyTint:[1,.95,.9],groundAlbedo:[.13,.12,.06],cloudCoverage:.42,sunDisc:1,exposure:.56,bloom:.05,fog:{density:9e-4,heightFalloff:.05,baseHeight:0,sunScatter:.55,patchiness:0,startDistance:20,maxOpacity:.7}},dusk:{sunDirection:tt(-.75,-.035,.65),sunIntensity:4.6,keyDirection:tt(.42,.8,-.4),keyColor:[.17,.24,.35],skyIntensity:4,skyTint:[.8,.92,1.1],groundAlbedo:[.05,.06,.05],cloudCoverage:.6,sunDisc:0,exposure:1.35,bloom:.09,fog:{density:.01,heightFalloff:.22,baseHeight:0,sunScatter:.6,patchiness:.8,startDistance:6,maxOpacity:.7}}},rt=`rgba16float`,it=`depth32float`,at=`depth32float`,ot=6,st={taa:!0,sharpen:.7,aoRadius:.7,aoStrength:1,shadowDistance:260,shadowSoftness:.05,shadowMaxPenumbra:.22,contactShadows:.9,ssr:1,tonemapper:`agx`,saturation:1.22,contrast:1.12,vignette:.12,terrainTrianglePx:14,debugView:0},ct=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r};async function lt(e,t={}){if(!navigator.gpu)throw Error(`WebGPU is not available`);let n=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!n)throw Error(`No WebGPU adapter`);let r=[];for(let e of[`timestamp-query`,`rg11b10ufloat-renderable`,`float32-filterable`,`indirect-first-instance`])n.features.has(e)&&r.push(e);let i=await n.requestDevice({requiredFeatures:r,requiredLimits:{maxColorAttachmentBytesPerSample:Math.min(n.limits.maxColorAttachmentBytesPerSample,64)}});return i.addEventListener(`uncapturederror`,e=>console.error(`[webgpu]`,e.error.message)),new ut(e,i,t)}var ut=class{device;canvas;settings;stats={cpuMs:0,gpuMs:{},gpuTotalMs:0,gpuSerial:0,drawCalls:0,triangles:0,visibleInstances:0};formats;layouts;features;context;canvasFormat;timer;units;terrain=null;sky;hooks=[];width=0;height=0;frameIndex=0;historyValid=!1;parity=0;gbufferTargets;frameData=new Float32Array(112);frameBufs=[];frameBGs=[];csmData=new Float32Array(104);csmBuf;envData=new Float32Array(20);envBuf;postData=new Float32Array(8);postBuf;aoData=new Float32Array(4);aoBuf;lightBuf;maxLights;emptyLights;view=i.create();proj=i.create();projJ=i.create();viewProj=i.create();viewProjNJ=i.create();prevViewProjNJ=i.create();invViewProj=i.create();fwd=new Float32Array(3);right=new Float32Array(3);upv=new Float32Array(3);planes=new Float32Array(120);cascades=R();depthRange=[0,0];prevJitter=[0,0];keyDir=new Float32Array(3);keyColor=new Float32Array(3);e0=new Float32Array(3);shadowCull={spheres:this.cascades.spheres,toLight:this.keyDir,groundY:0};linear;linearMip;shadowSampler;shadowMapSize;shadowTex;shadowLayerViews=[];shadowArrayView;gtaoPipe;aoBlurPipe;lightingPipe;lightVolPipe;taaPipe;bloomFirstPipe;bloomDownPipe;bloomUpPipe;finalPipe;tDepth;tAlbedo;tNormal;tMaterial;tEmissive;tMotion;tHdr;tHistory=[];tAoRaw;tAoBlur;tBloomDown;tBloomUp;vDepth;vAlbedo;vNormal;vMaterial;vEmissive;vMotion;vHdr;vHistory=[];vAoRaw;vAoBlur;vBloomDown=[];vBloomUp=[];bgGtao;bgAoBlur;bgLighting=[];bgLightVol;bgTaa=[];bgBloomDown=[];bgBloomUp=[];bgFinal=[];bgDepth;ctx;decalSurfacePipe;tDecalDepth=null;tDecalId=null;vDecalDepth;vDecalId;bgDecalResolve;bgDecalSurface;tAlbedoBefore=null;vAlbedoBefore;bgTaaDecal=[];cascadeInfo;constructor(e,t,n){this.canvas=e,this.device=t,this.settings={...st,...n.settings},this.shadowMapSize=n.shadowMapSize??2048,this.maxLights=n.maxLights??1024,this.context=e.getContext(`webgpu`),this.canvasFormat=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:t,format:this.canvasFormat,alphaMode:`opaque`}),this.timer=new p(t),this.features={timestampQuery:t.features.has(`timestamp-query`),float32Filterable:t.features.has(`float32-filterable`),indirectFirstInstance:t.features.has(`indirect-first-instance`)};let r=t.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:rt;this.formats={gbuffer:[`rgba8unorm-srgb`,`rgba16float`,`rgba8unorm`,r,`rg16float`],depth:it,hdr:rt,emissive:r,shadow:at},this.gbufferTargets=this.formats.gbuffer.map(e=>({format:e}));let i=t.createBindGroupLayout({label:`frame`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,buffer:{type:`uniform`}}]}),a=t.createBindGroupLayout({label:`scene-depth`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`depth`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]});this.layouts={frame:i,depth:a};let o=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST;for(let e=0;e<5;e++){let n=t.createBuffer({label:`frame-${e}`,size:448,usage:o});this.frameBufs.push(n),this.frameBGs.push(t.createBindGroup({layout:i,entries:[{binding:0,resource:{buffer:n}}]}))}this.csmBuf=t.createBuffer({label:`csm`,size:416,usage:o}),this.envBuf=t.createBuffer({label:`env`,size:80,usage:o}),this.postBuf=t.createBuffer({label:`post`,size:32,usage:o}),this.aoBuf=t.createBuffer({label:`ao`,size:16,usage:o}),this.lightBuf=t.createBuffer({label:`lights`,size:this.maxLights*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.emptyLights={count:0,capacity:0,data:new Float32Array(8)},this.linear=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.linearMip=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.shadowSampler=t.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`}),this.shadowTex=t.createTexture({label:`shadow-cascades`,size:[this.shadowMapSize,this.shadowMapSize,4],format:at,usage:u});for(let e=0;e<4;e++)this.shadowLayerViews.push(this.shadowTex.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1}));this.shadowArrayView=this.shadowTex.createView({dimension:`2d-array`}),this.units=new he(t,i,this.gbufferTargets,it,at),this.sky=new et(t),this.gtaoPipe=d(t,`gtao`,A,[{format:`rg16float`}]),this.aoBlurPipe=d(t,`ao-blur`,j,[{format:`rg16float`}]),this.lightingPipe=d(t,`lighting`,O,[{format:rt}]);let s=t.createShaderModule({label:`light-volumes`,code:k});this.lightVolPipe=t.createRenderPipeline({label:`light-volumes`,layout:`auto`,vertex:{module:s,entryPoint:`vs`},fragment:{module:s,entryPoint:`fs`,targets:[{format:rt,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`,cullMode:`front`},depthStencil:{format:it,depthWriteEnabled:!1,depthCompare:`less`}}),this.taaPipe=d(t,`taa`,N,[{format:rt}]),this.bloomFirstPipe=d(t,`bloom-down-first`,F,[{format:rt}],`fsDownFirst`),this.bloomDownPipe=d(t,`bloom-down`,F,[{format:rt}],`fsDown`),this.bloomUpPipe=d(t,`bloom-up`,I,[{format:rt}]),this.finalPipe=d(t,`final`,L,[{format:this.canvasFormat}]),this.decalSurfacePipe=d(t,`decal-surface`,M,[{format:`r8unorm`},{format:`rgba8unorm-srgb`}],`fs`,{format:it,depthWriteEnabled:!0,depthCompare:`always`});let c=this.cascades;this.cascadeInfo={count:0,splits:c.splits,viewProj:c.viewProj,uvProj:c.uvProj,spheres:c.spheres,info:c.info,mapSize:this.shadowMapSize,toLight:this.keyDir,lightRight:c.right,lightUp:c.up,shadowView:this.shadowArrayView,shadowSampler:this.shadowSampler},this.ctx={device:t,frameBindGroup:this.frameBGs[0],depthBindGroup:null,time:0,cascades:this.cascadeInfo,frustumPlanes:this.planes.subarray(0,24)},this.resize(e.width,e.height)}resize(e,t){if(e=Math.max(8,Math.floor(e)),t=Math.max(8,Math.floor(t)),e===this.width&&t===this.height)return;this.width=e,this.height=t,this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t);let n=this.device;for(let e of[this.tDepth,this.tAlbedo,this.tNormal,this.tMaterial,this.tEmissive,this.tMotion,this.tHdr,this.tAoRaw,this.tAoBlur,this.tBloomDown,this.tBloomUp,...this.tHistory])e?.destroy();this.tDecalDepth?.destroy(),this.tDecalId?.destroy(),this.tAlbedoBefore?.destroy(),this.tDecalDepth=null,this.tDecalId=null,this.tAlbedoBefore=null;let r=this.formats.gbuffer;this.tDepth=l(n,`depth`,e,t,it,u),this.tAlbedo=l(n,`g-albedo`,e,t,r[0],u),this.tNormal=l(n,`g-normal`,e,t,r[1],u),this.tMaterial=l(n,`g-material`,e,t,r[2],u),this.tEmissive=l(n,`g-emissive`,e,t,r[3],u),this.tMotion=l(n,`g-motion`,e,t,r[4],u),this.tHdr=l(n,`hdr`,e,t,rt,u|GPUTextureUsage.COPY_SRC),this.tHistory=[0,1].map(r=>l(n,`history-${r}`,e,t,rt,u|GPUTextureUsage.COPY_DST));let i=Math.ceil(e/2),a=Math.ceil(t/2);this.tAoRaw=l(n,`ao-raw`,i,a,`rg16float`,u),this.tAoBlur=l(n,`ao-blur`,i,a,`rg16float`,u),this.tBloomDown=l(n,`bloom-down`,i,a,rt,u,ot),this.tBloomUp=l(n,`bloom-up`,i,a,rt,u,5),this.vDepth=this.tDepth.createView(),this.vAlbedo=this.tAlbedo.createView(),this.vNormal=this.tNormal.createView(),this.vMaterial=this.tMaterial.createView(),this.vEmissive=this.tEmissive.createView(),this.vMotion=this.tMotion.createView(),this.vHdr=this.tHdr.createView(),this.vHistory=this.tHistory.map(e=>e.createView()),this.vAoRaw=this.tAoRaw.createView(),this.vAoBlur=this.tAoBlur.createView();let o=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1});this.vBloomDown=[],this.vBloomUp=[];for(let e=0;e<ot;e++)this.vBloomDown.push(o(this.tBloomDown,e));for(let e=0;e<5;e++)this.vBloomUp.push(o(this.tBloomUp,e));let s={buffer:this.frameBufs[0]};this.bgGtao=f(n,this.gtaoPipe,[s,this.vDepth,this.vNormal,{buffer:this.aoBuf}]),this.bgAoBlur=f(n,this.aoBlurPipe,[this.vAoRaw]);let c=this.tBloomDown.createView();this.bgLighting=[0,1].map(e=>f(n,this.lightingPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,this.vEmissive,this.vAoBlur,this.shadowArrayView,this.shadowSampler,{buffer:this.csmBuf},this.sky.envView,this.linearMip,{buffer:this.sky.shBuffer},{buffer:this.envBuf},this.vHistory[1-e],c,this.vMotion])),this.bgLightVol=f(n,this.lightVolPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,{buffer:this.lightBuf}]),this.bgTaa=[0,1].map(e=>f(n,this.taaPipe,[s,this.vHdr,this.vHistory[1-e],this.vMotion,this.vDepth,this.linear,this.vMaterial,this.vAlbedo,this.vAlbedo])),this.bgBloomDown=[0,1].map(e=>{let t=[f(n,this.bloomFirstPipe,[this.vHistory[e],this.linear])];for(let e=1;e<ot;e++)t.push(f(n,this.bloomDownPipe,[this.vBloomDown[e-1],this.linear]));return t}),this.bgBloomUp=[];for(let e=0;e<5;e++){let t=e===4?this.vBloomDown[5]:this.vBloomUp[e+1];this.bgBloomUp.push(f(n,this.bloomUpPipe,[t,this.linear,this.vBloomDown[e]]))}this.bgFinal=[0,1].map(e=>f(n,this.finalPipe,[s,this.vHistory[e],this.vBloomUp[0],this.linear,{buffer:this.postBuf}])),this.bgDepth=n.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDepth},{binding:1,resource:this.vMaterial}]}),this.ctx.depthBindGroup=this.bgDepth,this.historyValid=!1}ensureDecalSurface(){if(this.tDecalDepth)return;let e=this.device;this.tDecalDepth=l(e,`decal-depth`,this.width,this.height,it,u),this.tDecalId=l(e,`decal-id`,this.width,this.height,`r8unorm`,u),this.vDecalDepth=this.tDecalDepth.createView(),this.vDecalId=this.tDecalId.createView(),this.tAlbedoBefore=l(e,`albedo-before-decals`,this.width,this.height,`rgba8unorm-srgb`,u),this.vAlbedoBefore=this.tAlbedoBefore.createView(),this.bgDecalResolve=f(e,this.decalSurfacePipe,[this.vDepth,this.vMaterial,this.vAlbedo]),this.bgTaaDecal=[0,1].map(t=>f(e,this.taaPipe,[{buffer:this.frameBufs[0]},this.vHdr,this.vHistory[1-t],this.vMotion,this.vDepth,this.linear,this.vMaterial,this.vAlbedoBefore,this.vAlbedo])),this.bgDecalSurface=e.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDecalDepth},{binding:1,resource:this.vDecalId}]})}addModel(e){return this.units.addModel(e)}createBatch(e,t){return this.units.createBatch(e,t)}createPointLights(e){return{count:0,capacity:e,data:new Float32Array(e*8)}}setTerrain(e,t){this.terrain?.destroy(),this.terrain=new we(this.device,e,t??be(),this.layouts.frame,this.gbufferTargets,it,at)}addHooks(e){return this.hooks.push(e),()=>{let t=this.hooks.indexOf(e);t>=0&&this.hooks.splice(t,1)}}writeFrame(e,t){let n=this.frameData;n.set(t,0),this.device.queue.writeBuffer(this.frameBufs[e],0,n)}render(e){let t=performance.now(),n=this.device,r=n.queue,a=this.settings,o=e.lighting,s=e.camera,c=this.width,l=this.height;this.timer.beginFrame(),e.cut&&(this.historyValid=!1),this.parity^=1;let u=this.parity,d=s.up??[0,1,0];i.lookAt(this.view,s.eye,s.target,d),i.perspectiveReverseZ(this.proj,s.fovY,c/l,s.near),i.copy(this.projJ,this.proj);let f=0,p=0;if(a.taa){let e=this.frameIndex%16+1;f=(ct(e,2)-.5)*2/c,p=(ct(e,3)-.5)*2/l,this.projJ[8]=-f,this.projJ[9]=-p}i.mul(this.viewProjNJ,this.proj,this.view),i.mul(this.viewProj,this.projJ,this.view),i.invert(this.invViewProj,this.viewProj),this.historyValid||i.copy(this.prevViewProjNJ,this.viewProjNJ);let m=this.view;this.right[0]=m[0],this.right[1]=m[4],this.right[2]=m[8],this.upv[0]=m[1],this.upv[1]=m[5],this.upv[2]=m[9],this.fwd[0]=-m[2],this.fwd[1]=-m[6],this.fwd[2]=-m[10];let h=Math.tan(s.fovY*.5),g=c/l,_=l/(2*h),v=o.sunDirection,y=o.keyDirection??v,b=Math.hypot(y[0],y[1],y[2])||1;this.keyDir[0]=y[0]/b,this.keyDir[1]=y[1]/b,this.keyDir[2]=y[2]/b;let x=Ee(v[1]);if(o.keyColor)this.keyColor[0]=o.keyColor[0],this.keyColor[1]=o.keyColor[1],this.keyColor[2]=o.keyColor[2];else{let e=o.sunIntensity*Math.min(1,Math.max(0,v[1]*12+.6));this.keyColor[0]=e*x[0],this.keyColor[1]=e*x[1],this.keyColor[2]=e*x[2]}for(let e=0;e<3;e++)this.e0[e]=Math.PI*o.sunIntensity*o.skyIntensity*o.skyTint[e];let S=n.createCommandEncoder();this.sky.update(S,v,this.e0,o.groundAlbedo,o.cloudCoverage);let C=this.terrain?this.terrain.minY-.5:-1,w=this.terrain?this.terrain.maxY+4:6;re(this.depthRange,s.eye,this.fwd,this.right,this.upv,h,g,C,w,s.near,a.shadowDistance);let T=Math.max(s.near,te(this.depthRange[0],4)),E=Math.min(a.shadowDistance,ee(this.depthRange[1],4)),D=Math.max(60,(w-C)/Math.max(this.keyDir[1],.08)+20),O=ne(this.cascades,s.eye,this.fwd,h,g,T,Math.max(E,T*1.5),this.keyDir,this.shadowMapSize,4,.8,D);W(this.planes,this.viewProjNJ);for(let e=0;e<O.count;e++)W(this.planes.subarray((e+1)*24,(e+2)*24),O.viewProj.subarray(e*16,e*16+16));let k=this.frameData;k.set(this.viewProjNJ,16),k.set(this.prevViewProjNJ,32),k.set(this.invViewProj,48),k.set(this.view,64),k[80]=s.eye[0],k[81]=s.eye[1],k[82]=s.eye[2],k[83]=e.time,k[84]=this.keyDir[0],k[85]=this.keyDir[1],k[86]=this.keyDir[2],k[87]=0,k[88]=this.keyColor[0],k[89]=this.keyColor[1],k[90]=this.keyColor[2],k[91]=0,k[92]=c,k[93]=l,k[94]=1/c,k[95]=1/l,k[96]=f,k[97]=p,k[98]=this.prevJitter[0],k[99]=this.prevJitter[1],k[100]=this.frameIndex,k[101]=s.near,k[102]=o.exposure,k[103]=+!!this.historyValid,k[104]=this.proj[0],k[105]=this.proj[5],k[106]=+!!a.taa,k[107]=a.debugView,k[108]=s.eye[0],k[109]=s.eye[1],k[110]=s.eye[2],k[111]=_,this.writeFrame(0,this.viewProj);for(let e=0;e<O.count;e++)this.writeFrame(e+1,O.viewProj.subarray(e*16,e*16+16));let A=this.csmData;A.set(O.uvProj,0),A.set(O.spheres,64),A.set(O.info,80),A[96]=O.right[0],A[97]=O.right[1],A[98]=O.right[2],A[99]=O.count,A[100]=O.up[0],A[101]=O.up[1],A[102]=O.up[2],A[103]=0,r.writeBuffer(this.csmBuf,0,A);let j=this.envData,M=o.fog;j[0]=v[0],j[1]=v[1],j[2]=v[2],j[3]=o.sunDisc,j[4]=o.sunIntensity*x[0]*60,j[5]=o.sunIntensity*x[1]*60,j[6]=o.sunIntensity*x[2]*60,j[7]=0,j[8]=M.density,j[9]=M.heightFalloff,j[10]=M.baseHeight,j[11]=M.sunScatter,j[12]=M.patchiness,j[13]=M.startDistance,j[14]=M.maxOpacity,j[15]=a.ssr,j[16]=a.shadowMaxPenumbra,j[17]=a.contactShadows,j[18]=a.aoStrength,j[19]=a.shadowSoftness,r.writeBuffer(this.envBuf,0,j);let N=this.postData,F=0;for(let e=0,t=1;e<ot;e++,t*=P)F+=t;N[0]=a.taa?a.sharpen:a.sharpen*.4,N[1]=o.bloom,N[2]=1/F,N[3]=+(a.tonemapper===`aces`),N[4]=a.vignette,N[5]=a.saturation,N[6]=a.contrast,N[7]=0,r.writeBuffer(this.postBuf,0,N),this.aoData[0]=a.aoRadius,this.aoData[1]=.615,this.aoData[2]=l/1440*220,this.aoData[3]=1.35,r.writeBuffer(this.aoBuf,0,this.aoData);let I=e.lights??this.emptyLights,L=Math.min(I.count,this.maxLights);L>0&&r.writeBuffer(this.lightBuf,0,I.data,0,L*8);let R=1+O.count;this.units.beginFrame(),this.shadowCull.groundY=this.terrain?this.terrain.minY:-1e3;for(let t of e.batches)this.units.prepare(t,this.planes,R,s.eye,this.fwd,this.proj[5],l,!this.historyValid,this.shadowCull);this.terrain?.prepare(s.eye,this.planes,R,_,a.terrainTrianglePx);let z=0,B=0,V=this.ctx;V.time=e.time,V.frameBindGroup=this.frameBGs[0],V.depthBindGroup=this.bgDepth,this.cascadeInfo.count=O.count;for(let e of this.hooks)e.prepare?.(V);for(let t=0;t<O.count;t++){let n=S.beginRenderPass({label:`shadow-${t}`,colorAttachments:[],depthStencilAttachment:{view:this.shadowLayerViews[t],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`shadows`)});n.setBindGroup(0,this.frameBGs[t+1]);for(let r of e.batches)this.units.draw(n,r,t+1);this.terrain&&(z+=this.terrain.draw(n,t+1,!0),B+=this.terrain.drawCount(t+1)),V.frameBindGroup=this.frameBGs[t+1];for(let e of this.hooks)e.shadow?.(n,V,t);n.end()}V.frameBindGroup=this.frameBGs[0];{let t={r:0,g:0,b:0,a:0},n=e=>({view:e,clearValue:t,loadOp:`clear`,storeOp:`store`}),r=S.beginRenderPass({label:`gbuffer`,colorAttachments:[n(this.vAlbedo),n(this.vNormal),n(this.vMaterial),n(this.vEmissive),n(this.vMotion)],depthStencilAttachment:{view:this.vDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`gbuffer`)});r.setBindGroup(0,this.frameBGs[0]);for(let t of e.batches)this.units.draw(r,t,0);for(let e of this.hooks)e.gbuffer?.(r,V);this.terrain&&(r.setBindGroup(0,this.frameBGs[0]),z+=this.terrain.draw(r,0,!1),B+=this.terrain.drawCount(0)),r.end()}let H=this.hooks.some(e=>e.decals);if(H){{this.ensureDecalSurface();let e=S.beginRenderPass({label:`decal-surface`,colorAttachments:[{view:this.vDecalId,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]},{view:this.vAlbedoBefore,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}],depthStencilAttachment:{view:this.vDecalDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`decals`)});e.setPipeline(this.decalSurfacePipe),e.setBindGroup(0,this.bgDecalResolve),e.draw(3),e.end(),V.depthBindGroup=this.bgDecalSurface}let e=S.beginRenderPass({label:`decals`,colorAttachments:[{view:this.vAlbedo,loadOp:`load`,storeOp:`store`},{view:this.vEmissive,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`decals`)});e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.decals?.(e,V);e.end(),V.depthBindGroup=this.bgDepth}let U=(e,t,n,r,i=e)=>{let a=S.beginRenderPass({label:e,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}],timestampWrites:this.timer.pass(i)});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3),a.end()};if(U(`gtao`,this.vAoRaw,this.gtaoPipe,this.bgGtao,`ao`),U(`ao-blur`,this.vAoBlur,this.aoBlurPipe,this.bgAoBlur,`ao`),U(`lighting`,this.vHdr,this.lightingPipe,this.bgLighting[u]),L>0||this.hooks.some(e=>e.forward)){let e=S.beginRenderPass({label:`forward`,colorAttachments:[{view:this.vHdr,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`lights+forward`)});L>0&&(e.setPipeline(this.lightVolPipe),e.setBindGroup(0,this.bgLightVol),e.draw(36,L)),e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.forward?.(e,V);e.end()}a.taa?U(`taa`,this.vHistory[u],this.taaPipe,H?this.bgTaaDecal[u]:this.bgTaa[u]):S.copyTextureToTexture({texture:this.tHdr},{texture:this.tHistory[u]},[c,l]);for(let e=0;e<ot;e++)U(`bloom-down`,this.vBloomDown[e],e===0?this.bloomFirstPipe:this.bloomDownPipe,this.bgBloomDown[u][e],`bloom`);for(let e=4;e>=0;e--)U(`bloom-up`,this.vBloomUp[e],this.bloomUpPipe,this.bgBloomUp[e],`bloom`);U(`final`,this.context.getCurrentTexture().createView(),this.finalPipe,this.bgFinal[u],`post`);let ie=this.timer.resolve(S);r.submit([S.finish()]),ie?.(),i.copy(this.prevViewProjNJ,this.viewProjNJ),this.prevJitter[0]=f,this.prevJitter[1]=p,this.historyValid=!0,this.frameIndex++;let ae=this.stats;ae.drawCalls=this.units.drawCalls+B+9+12,ae.triangles=this.units.triangles+z,ae.visibleInstances=this.units.visibleInstances,ae.gpuMs=this.timer.ms,ae.gpuTotalMs=this.timer.totalMs,ae.gpuSerial=this.timer.serial,ae.cpuMs=performance.now()-t}},dt={X0:-105,PX:244/6,Z0:-139.5,PZ:30.5,HALF:3.5,CORNER:2.4,KERB:.3},ft=(e,t,n)=>{let r=e-t,i=Math.round(r/n);return Math.abs(r-i*n)-dt.HALF},pt=`
const STR_O = vec2f(${dt.X0}, ${dt.Z0});
const STR_P = vec2f(${dt.PX}, ${dt.PZ});
const STR_H = ${dt.HALF};
const STR_R = ${dt.CORNER};
const STR_KERB = ${dt.KERB};
/** Offsets from the nearest street centrelines: x = across the streets that run along z, y = across those along x. */
fn strOffset(p: vec2f) -> vec2f { let q = p - STR_O; return q - round(q / STR_P) * STR_P; }
fn strLotHalf(r: f32) -> f32 { return clamp(r * 0.39, 5.0, 13.2); }
/** Signed distance to the lot (a rounded square) round a source. */
fn strLotDist(v: vec2f, h: f32) -> f32 { let q = abs(v) - vec2f(h - 3.0); return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - 3.0; }
/** Signed distance to the asphalt: negative on it. */
fn strDist(o: vec2f, lot: f32) -> f32 {
  let ab = abs(o) - STR_H;
  let u = max(vec2f(STR_R) - ab, vec2f(0.0));
  return max(max(STR_R, min(ab.x, ab.y)) - length(u), -lot);
}
`;function mt(e){return e=Math.imul(e^e>>>16,0x7feb352d),((e=Math.imul(e^e>>>15,0x846ca68b))^e>>>16)>>>0}var ht=(e,t)=>mt((Math.imul(e|0,0x9e3779b1)^mt(t|0))>>>0),gt=(e,t,n)=>ht(ht(e,t),n),_t=e=>(e>>>8)/16777216;function vt(e){let t=mt(e>>>0),n=mt(t^0x68bc21eb),r=mt(n^48610963),i=1,a=()=>{let e=(t+n|0)+i|0;return i=i+1|0,t=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+e|0,e>>>0};for(let e=0;e<12;e++)a();let o=()=>(a()>>>8)/16777216;return{u32:a,float:o,range:(e,t)=>e+(t-e)*o(),int:e=>Math.floor(o()*e),fork:()=>vt(a())}}function yt(e,t){let n=vt(e),r=t;if(r<=64){let e=new Float64Array(r*r),t=new Float64Array(r*r);for(let i=0;i<r*r;i++){let r=0,a=0,o=0;do r=n.range(-1,1),a=n.range(-1,1),o=r*r+a*a;while(o>1||o<.01);o=1/Math.sqrt(o),e[i]=r*o,t[i]=a*o}return{P:r,small:!0,tx:e,ty:t,perm:new Uint16Array}}let i=new Uint16Array(r*2+2),a=new Uint16Array(r);for(let e=0;e<r;e++)a[e]=e;for(let e=r-1;e>0;e--){let t=n.int(e+1),r=a[e];a[e]=a[t],a[t]=r}for(let e=0;e<r*2+2;e++)i[e]=a[e%r];let o=new Float64Array(r),s=new Float64Array(r);for(let e=0;e<r;e++){let t=0,r=0,i=0;do t=n.range(-1,1),r=n.range(-1,1),i=t*t+r*r;while(i>1||i<.01);i=1/Math.sqrt(i),o[e]=t*i,s[e]=r*i}return{P:r,small:!1,tx:o,ty:s,perm:i}}function bt(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=yt(e,t);if(r)return(e,t)=>{let r=Math.floor(e),o=Math.floor(t),s=r%n,c=o%n;s<0&&(s+=n),c<0&&(c+=n);let l=s+1===n?0:s+1,u=c+1===n?0:c+1,d=e-r,f=t-o,p=d*d*d*(d*(d*6-15)+10),m=f*f*f*(f*(f*6-15)+10),h=c*n+s,g=c*n+l,_=u*n+s,v=u*n+l,y=i[h]*d+a[h]*f,b=i[g]*(d-1)+a[g]*f,x=i[_]*d+a[_]*(f-1),S=i[v]*(d-1)+a[v]*(f-1),C=y+(b-y)*p;return(C+(x+(S-x)*p-C)*m)*1.5};let s=i,c=a;return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=r%n,l=i%n;a<0&&(a+=n),l<0&&(l+=n);let u=e-r,d=t-i,f=u*u*u*(u*(u*6-15)+10),p=d*d*d*(d*(d*6-15)+10),m=o[a],h=o[a+1],g=o[m+l],_=o[h+l],v=o[m+l+1],y=o[h+l+1],b=s[g]*u+c[g]*d,x=s[_]*(u-1)+c[_]*d,S=s[v]*u+c[v]*(d-1),C=s[y]*(u-1)+c[y]*(d-1),w=b+(x-b)*f;return(w+(S+(C-S)*f-w)*p)*1.5}}var xt=4096,St=new Int32Array(xt),Ct=new Int32Array(xt),wt=new Float64Array(xt),Tt=new Float64Array(xt);function Et(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=yt(e,t);return(e,t,s,c,l,u)=>{for(let e=0;e<t;e++){let t=c[e],i=Math.floor(t),a=i%n;a<0&&(a+=n);let s=t-i;wt[e]=s,Tt[e]=s*s*s*(s*(s*6-15)+10),r?(St[e]=a,Ct[e]=a+1===n?0:a+1):(St[e]=o[a],Ct[e]=o[a+1])}for(let c=0;c<s;c++){let s=l[c],d=Math.floor(s),f=d%n;f<0&&(f+=n);let p=s-d,m=p-1,h=p*p*p*(p*(p*6-15)+10),g=c*t;if(r){let r=f*n,o=(f+1===n?0:f+1)*n;for(let n=0;n<t;n++){let t=wt[n],s=t-1,c=Tt[n],l=r+St[n],d=r+Ct[n],f=o+St[n],_=o+Ct[n],v=i[l]*t+a[l]*p,y=i[d]*s+a[d]*p,b=i[f]*t+a[f]*m,x=i[_]*s+a[_]*m,S=v+(y-v)*c,C=b+(x-b)*c;e[g+n]+=u*((S+(C-S)*h)*1.5)}}else for(let n=0;n<t;n++){let t=wt[n],r=t-1,s=Tt[n],c=St[n],l=Ct[n],d=o[c+f],_=o[l+f],v=o[c+f+1],y=o[l+f+1],b=i[d]*t+a[d]*p,x=i[_]*r+a[_]*p,S=i[v]*t+a[v]*m,C=i[y]*r+a[y]*m,w=b+(x-b)*s,T=S+(C-S)*s;e[g+n]+=u*((w+(T-w)*h)*1.5)}}}}function en(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1;for(let u=0;u<r;u++)s+=o*e(t*l+u*17.31,n*l-u*9.73),c+=o,o*=a,l*=i;return s/c}function tn(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1,u=1;for(let d=0;d<r;d++){let r=e(t*l+d*31.7,n*l+d*12.9);r=1-(r<0?-r:r),r*=r,s+=o*r*u,c+=o,u=r,o*=a,l*=i}return s/c}function nn(e,t){let n=vt(e),r=new Float32Array(t*t),i=new Float32Array(t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)r[e]=n.float(),i[e]=n.float(),a[e]=n.float();return{px:r,py:i,ph:a}}function rn(e,t){let{px:n,py:r,ph:i}=nn(e,t);return(e,a,o)=>{let s=Math.floor(e),c=Math.floor(a),l=s%t,u=c%t;l<0&&(l+=t),u<0&&(u+=t);let d=(l===0?t:l)-1,f=l+1===t?0:l+1,p=1e9,m=1e9,h=0;for(let o=-1;o<=1;o++){let g=u+o;g<0?g+=t:g>=t&&(g-=t);let _=g*t,v=c+o;for(let t=-1;t<=1;t++){let o=_+(t<0?d:t>0?f:l),c=s+t+n[o]-e,u=v+r[o]-a,g=c*c+u*u;g<p?(m=p,p=g,h=i[o]):g<m&&(m=g)}}o[0]=Math.sqrt(p),o[1]=Math.sqrt(m),o[2]=h}}var an=new Int32Array(xt),on=new Int32Array(xt),sn=new Int32Array(xt),cn=new Float64Array(xt);function ln(e,t){let{px:n,py:r,ph:i}=nn(e,t);return(e,a,o,s,c,l,u)=>{for(let e=0;e<s;e++){let n=Math.floor(l[e]),r=n%t;r<0&&(r+=t),cn[e]=n,on[e]=r,an[e]=(r===0?t:r)-1,sn[e]=r+1===t?0:r+1}for(let d=0;d<c;d++){let c=u[d],f=Math.floor(c),p=f%t;p<0&&(p+=t);let m=((p===0?t:p)-1)*t,h=p*t,g=(p+1===t?0:p+1)*t,_=d*s;for(let t=0;t<s;t++){let s=l[t],u=cn[t],d=an[t],p=on[t],v=sn[t],y=1e9,b=1e9,x=0;for(let e=-1;e<=1;e++){let t=e<0?m:e>0?g:h,a=f+e,o=t+d,l=u-1+n[o]-s,_=a+r[o]-c,S=l*l+_*_;S<y?(b=y,y=S,x=i[o]):S<b&&(b=S),o=t+p,l=u+0+n[o]-s,_=a+r[o]-c,(S=l*l+_*_)<y?(b=y,y=S,x=i[o]):S<b&&(b=S),o=t+v,l=u+1+n[o]-s,_=a+r[o]-c,(S=l*l+_*_)<y?(b=y,y=S,x=i[o]):S<b&&(b=S)}e[_+t]=Math.sqrt(y),a[_+t]=Math.sqrt(b),o[_+t]=x}}}}var G=(e,t,n)=>{let r=(n-e)/(t-e);return(r=r<0?0:r>1?1:r)*r*(3-2*r)},un=e=>e<0?0:e>1?1:e,dn=(e,t,n)=>e+(t-e)*n,fn=2.6,pn={Free:0,Growing:1,Settled:2,Receding:3},mn=8,hn=new Int32Array,gn=new Float32Array;function _n(e){return function(e){let t=e*.39;return t<5?5:t>13.2?13.2:t}(e)}function vn(e){let n=e.size,r=e.cell??1,i=Math.round(n/r),a=i*i,o=n*.5,s=(e.growSpeed??2.4)*t,c=(e.recedeSpeed??3.2)*t,l=new Float32Array(a),u=new Float32Array(a);{let t=e.seed??1,n=bt(t*2+101),a=bt(t*2+202),s=e.resistance;for(let e=0;e<i;e++)for(let t=0;t<i;t++){let c=-o+(t+.5)*r,d=-o+(e+.5)*r,f=e*i+t,p=en(n,c/19,d/19,3)*1.25;p=p<-1?-1:p>1?1:p;let m=en(a,c/5.5,d/5.5,2)*1.25;m=m<-1?-1:m>1?1:m;let h=1+.3*p;s&&(h*=1+s[f]),l[f]=h,u[f]=2*m}}let d=new Float32Array(a*2).fill(-8),f=new Uint8Array(a*4).fill(255),p=new Float32Array(a*2).fill(-8),m=new Uint8Array(a*2).fill(255),h=new Float32Array(2048),g=Array(255).fill(null),_=[],v={x0:0,z0:0,x1:-1,z1:-1,empty:!0},y={x0:0,z0:0,x1:-1,z1:-1,empty:!0},b=0,x=new Float32Array,S=(e,t)=>{e.empty?(e.x0=t.x0,e.z0=t.z0,e.x1=t.x1,e.z1=t.z1,e.empty=!1):(t.x0<e.x0&&(e.x0=t.x0),t.z0<e.z0&&(e.z0=t.z0),t.x1>e.x1&&(e.x1=t.x1),t.z1>e.z1&&(e.z1=t.z1))},C=e=>{S(v,e),S(y,e)},w=e.height,T=e.stepHeight??1.6,E=e.heightPenalty??5,D=(e,t,n,i,a,s)=>{let c=-o+(t+.5)*r-i,d=-o+(n+.5)*r-a,f=Math.sqrt(c*c+d*d)*l[e]+u[e];if(w){let t=w[e]-s;t<0&&(t=-t),t>T&&(f+=(t-T)*E)}return f},O=(e,t)=>{if(!w)return 0;let n=Math.floor((e+o)/r),a=Math.floor((t+o)/r);return n=n<0?0:n>i-1?i-1:n,a=a<0?0:a>i-1?i-1:a,w[a*i+n]},k=(e,t)=>{let n=t*mn|0;return t<0?0:(n>=e.bucketEnd.length&&(n=e.bucketEnd.length-1),e.bucketEnd[n])};function A(e){let t=e*8,n=h[t],a=h[t+1],s=_n(h[t+2])*1.42+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);if(c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1),!(l<c||d<u)){for(let t=u;t<=d;t++)for(let u=c;u<=l;u++){let c=-o+(u+.5)*r,l=-o+(t+.5)*r,d=c-n,p=l-a,m=d*d+p*p;if(m>s*s)continue;let g=(t*i+u)*4+2,_=f[g];if(_!==255&&_!==e){let e=_*8,t=c-h[e],n=l-h[e+1];if(t*t+n*n<=m)continue}f[g]=e}C({cells:hn,dist:gn,bucketEnd:hn,x0:c,z0:u,x1:l,z1:d,nPrev:0,minDist:0})}}function j(e){let t=e*8,n=h[t],a=h[t+1],s=_n(h[t+2])*1.42+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1);for(let t=u;t<=d;t++)for(let n=c;n<=l;n++){let r=(t*i+n)*4+2;f[r]===e&&(f[r]=255)}for(let t=0;t<255;t++)t!==e&&g[t]&&A(t)}function M(e){let t=0;for(;t<_.length&&_[t]<e;)t++;_[t]!==e&&_.splice(t,0,e)}let N={team:-1,amount:0};return{size:n,cell:r,res:i,margin:d,owner:f,sources:h,dirty:v,get tick(){return b},get activeCount(){return _.length},addSource:function(e,t,n,a,s=-4){let c=-1;for(let e=0;e<255;e++)if(g[e]===null){c=e;break}if(c<0)return-1;n=+!!n;let l=a+8,u=(l+2)/.7+r,d=Math.floor((e-u+o)/r),f=Math.floor((e+u+o)/r),p=Math.floor((t-u+o)/r),m=Math.floor((t+u+o)/r);d<0&&(d=0),p<0&&(p=0),f>i-1&&(f=i-1),m>i-1&&(m=i-1);let _=(l*mn|0)+2,v=new Int32Array(_),y=0,S=1e9,C=O(e,t),w=f-d+1,T=w*(m-p+1);x.length<T&&(x=new Float32Array(T));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let a=D(n*i+r,r,n,e,t,C);x[(n-p)*w+r-d]=a,a>=l||(v[a<=0?0:a*mn|0]++,y++,a<S&&(S=a))}let E=new Int32Array(_),k=0;for(let e=0;e<_;e++){let t=v[e];v[e]=k,k+=t,E[e]=k}let j=new Int32Array(y),N=new Float32Array(y),P=i,F=i,I=-1,L=-1;for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*i+t,r=x[(e-p)*w+t-d];if(r>=l)continue;let a=v[r<=0?0:r*mn|0]++;j[a]=n,N[a]=r,t<P&&(P=t),t>I&&(I=t),e<F&&(F=e),e>L&&(L=e)}g[c]={cells:j,dist:N,bucketEnd:E,x0:P,z0:F,x1:I,z1:L,nPrev:0,minDist:y?S:0};let R=c*8;return h[R]=e,h[R+1]=t,h[R+2]=a,h[R+3]=s<a?s:a,h[R+4]=n,h[R+5]=pn.Growing,h[R+6]=b,h[R+7]=b,M(c),A(c),c},removeSource:function(e){let t=g[e];if(!t)return;let n=e*8,r=h[n+5];if(r!==pn.Receding){if(r===pn.Settled){let r=h[n+4],a=h[n],o=h[n+1],s=h[n+2]+8,c=[];for(let t=0;t<255;t++){if(t===e||!g[t])continue;let n=t*8;if(h[n+5]!==pn.Settled||h[n+4]!==r)continue;let i=h[n]-a,l=h[n+1]-o,u=(s+h[n+2]+8+4)/.7+2;i*i+l*l<u*u&&c.push(t)}let l=t.cells;for(let e=0;e<l.length;e++){let t=l[e],n=t%i,a=(t-n)/i,o=-8,s=255;for(let e=0;e<c.length;e++){let r=c[e]*8,i=h[r+2]-D(t,n,a,h[r],h[r+1],O(h[r],h[r+1]));i>o&&(o=i,s=c[e])}p[t*2+r]=o,m[t*2+r]=s}t.nPrev=l.length,M(e)}h[n+5]=pn.Receding,h[n+7]=b}},step:function(){b++,v.empty=!0,v.x1=-1,v.z1=-1;let e=_.length;if(e===0)return;for(let t=0;t<e;t++){let e=_[t],n=g[e],r=h[e*8+4],i=n.cells,a=n.nPrev;for(let e=0;e<a;e++){let t=i[e],n=t*2+r;d[n]=p[n],f[t*4+r]=m[n]}C(n)}let t=0;for(let n=0;n<e;n++){let e=_[n],r=g[e],i=e*8,a=h[i+4],o=h[i+3];h[i+5]===pn.Growing?(o+=s)>=h[i+2]&&(o=h[i+2],t++):(o-=c)<=r.minDist-8&&t++,h[i+3]=o;let l=r.cells,u=r.dist,p=k(r,o+8);for(let t=0;t<p;t++){let n=o-u[t],r=l[t],i=r*2+a;n>d[i]&&(d[i]=n,f[r*4+a]=e)}r.nPrev=p}if(t>0)for(let e=_.length-1;e>=0;e--){let t=_[e],n=g[t],r=t*8,i=h[r+4];if(h[r+5]===pn.Growing){if(h[r+3]<h[r+2])continue;let e=h[r+2],a=n.cells,o=n.dist;for(let n=0;n<a.length;n++){let r=e-o[n],s=a[n]*2+i;r>p[s]&&(p[s]=r,m[s]=t)}h[r+5]=pn.Settled,h[r+7]=b,n.nPrev=0}else{if(h[r+3]>n.minDist-8)continue;h[r+5]=pn.Free,h[r+7]=b,g[t]=null,j(t)}_.splice(e,1)}},sample:function(e,t,n=N){let a=(e+o)/r-.5,s=(t+o)/r-.5,c=i-1;a=a<0?0:a>c?c:a,s=s<0?0:s>c?c:s;let l=a|0,u=s|0;l>=c&&(l=c-1),u>=c&&(u=c-1);let f=a-l,p=s-u,m=(u*i+l)*2,h=i*2,g=(1-f)*(1-p),_=f*(1-p),v=(1-f)*p,y=f*p,b=d[m]*g+d[m+2]*_+d[m+h]*v+d[m+h+2]*y,x=d[m+1]*g+d[m+3]*_+d[m+h+1]*v+d[m+h+3]*y,S=x+fn,C=b+fn,w=b-(S>0?S:0),T=x-(C>0?C:0),E=(w>=T?w:T)/1;return n.amount=E<0?0:E>1?1:E,n.team=E>0?w>=T?0:1:-1,n},takeDirty:function(e){return y.empty?(e.empty=!0,!1):(e.x0=y.x0,e.z0=y.z0,e.x1=y.x1,e.z1=y.z1,e.empty=!1,y.empty=!0,!0)},hash:function(){let e=0x811c9dc5,t=new Uint32Array(d.buffer,d.byteOffset,d.length);for(let n=0;n<t.length;n++)e=Math.imul(e^t[n],16777619)>>>0;for(let t=0;t<f.length;t++)e=Math.imul(e^f[t],16777619)>>>0;let n=new Uint32Array(h.buffer,h.byteOffset,h.length);for(let t=0;t<n.length;t++)e=Math.imul(e^n[t],16777619)>>>0;return e}}}var yn={droplets:22e4,maxLife:72,inertia:.08,capacity:.22,minCapacity:.004,erodeSpeed:.3,depositSpeed:.28,evaporate:.018,gravity:5,radius:2.4,maxErode:.12,maxSpeed:7};function bn(e,t,n,r,i,a,o){let s=Math.ceil(o.radius),c=[],l=[],u=0;for(let e=-s;e<=s;e++)for(let n=-s;n<=s;n++){let r=Math.sqrt(n*n+e*e);if(r<o.radius){let i=o.radius-r;c.push(e*t+n),l.push(i),u+=i}}let d=new Int32Array(c),f=new Float32Array(l.map(e=>e/u)),p=d.length,m=s+1,h=t-s-2,g=1/n,{eroded:_,deposited:v,flow:y}=i,b=(n,i)=>{let s=n,c=i,l=0,u=0,b=1,x=1,S=0;for(let n=0;n<o.maxLife;n++){let n=Math.floor(s),i=Math.floor(c),C=s-n,w=c-i,T=i*t+n,E=e[T],D=e[T+1],O=e[T+t],k=e[T+t+1],A=(D-E)*(1-w)+(k-O)*w,j=(O-E)*(1-C)+(k-D)*C,M=(E*(1-C)+D*C)*(1-w)+(O*(1-C)+k*C)*w;l=l*o.inertia-A*(1-o.inertia),u=u*o.inertia-j*(1-o.inertia);let N=l*l+u*u;if(N<1e-14&&(l=a.range(-1,1),u=a.range(-1,1),N=l*l+u*u+1e-9),N=1/Math.sqrt(N),l*=N,u*=N,s+=l,c+=u,s<m||s>=h||c<m||c>=h)break;let P=Math.floor(s),F=Math.floor(c),I=s-P,L=c-F,R=F*t+P,z=(e[R]*(1-I)+e[R+1]*I)*(1-L)+(e[R+t]*(1-I)+e[R+t+1]*I)*L-M,B=-z*g*b*x*o.capacity;if(B<o.minCapacity&&(B=o.minCapacity),S>B||z>0){let n=z>0?z<S?z:S:(S-B)*o.depositSpeed;S-=n,e[T]+=n*(1-C)*(1-w),e[T+1]+=n*C*(1-w),e[T+t]+=n*(1-C)*w,e[T+t+1]+=n*C*w,v[T]+=n}else{let t=(B-S)*o.erodeSpeed;t>-z&&(t=-z),t>o.maxErode&&(t=o.maxErode);let n=0;for(let i=0;i<p;i++){let a=T+d[i],o=t*f[i]*(1-r[a]);e[a]-=o,n+=o}S+=n,_[T]+=n}let ee=b*b-z*o.gravity;(b=ee>0?Math.sqrt(ee):0)>o.maxSpeed&&(b=o.maxSpeed),x*=1-o.evaporate,y[R]+=x}},x=h-m-1,S=o.droplets>>1,C=t-1;for(let r=0;r<S;r++){let r=0,i=0;for(let o=0;o<4;o++){r=m+a.float()*x,i=m+a.float()*x;let o=Math.floor(i)*t+Math.floor(r),s=e[o+1]-e[o-1],c=e[o+t]-e[o-t];if(s*s+c*c>.02*n*n*4||a.float()<.25)break}b(r,i),b(C-r,C-i)}}function xn(e,t,n,r,i,a,o,s=.45){let c=[-1,1,-t,t,-t-1,-t+1,t-1,t+1],l=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2].map(e=>e*n),u=a.talus;for(let n=0;n<o;n++){let a=!(n&1);for(let n=1;n<t-1;n++){let o=a?n:t-1-n;for(let n=1;n<t-1;n++){let d=a?n:t-1-n,f=o*t+d,p=e[f],m=0,h=-1,g=1;for(let t=0;t<8;t++){let n=f+c[t],r=(p-e[n])/l[t];r>m&&(m=r,h=n,g=l[t])}if(h<0)continue;let _=r(f,p);if(m<=_)continue;let v=(m-_)*g*.5*s*(1-i[f]);e[f]=p-v,e[h]+=v,u[h]+=v}}}}var Sn={GrassClump:0,FlowerDrift:1,Shrub:2,Boulder:3,Pine:4,Maple:5},Cn=.7071067811865476,wn=1.25,Tn=.03;function En(e,t,n,r){let i=Math.floor((n+t*.5)/e.cell),a=Math.floor((r+t*.5)/e.cell);return i<0||a<0||i>=e.res||a>=e.res?!1:e.data[a*e.res+i]===1}function er(t,n={}){let r=performance.now(),i={},a=r,o=e=>{let t=performance.now();i[e]=Math.round((t-a)*10)/10,a=t},s=n.size??384,c=n.spacing??.25,l=n.erosion??1,u=n.vegetation??1,d=Math.round(s/c)+1,f=Math.max(1,Math.round(.5/c));for(;f>1&&(d-1)%f!=0;)f--;let p=(d-1)/f+1,m=c*f,h=s/384,g=h<1?h:1,_=s*.5,v=vt(t),y=bt(v.u32()),b=bt(v.u32()),x=bt(v.u32()),S=bt(v.u32()),C=bt(v.u32()),w=bt(v.u32()),T=(e,t,n)=>(e(t,n)+e(-t,-n))*Cn,E=(e,t,n,r)=>(en(e,t,n,r)+en(e,-t,-n,r))*Cn,D={x:-118,z:-118,ox:-.7071067811865476,oz:-.7071067811865476,r:40,h:9,w:3.2,wob:5,und:.3},O={x:-124,z:-36,ox:-1,oz:0,r:35,h:4.5,w:2.4,wob:4,und:.3},k=[O,D,{x:-30,z:-12,ox:0,oz:0,r:15,h:7.5,w:2.6,wob:6,und:1.2},{x:-80,z:24,ox:0,oz:0,r:9,h:5.5,w:2.2,wob:4,und:1},{x:-6,z:-92,ox:0,oz:0,r:10,h:6,w:2.2,wob:4,und:1},{x:72,z:-112,ox:0,oz:0,r:8,h:5,w:2,wob:3.5,und:.9}],A=(e,t)=>{let n=1/Math.sqrt(e*e+t*t);return[e*n,t*n]},[j,M]=A(O.x-D.x,O.z-D.z),[N,P]=A(1,.32),F=[{ax:D.x+j*31,az:D.z+M*31,bx:D.x+j*52,bz:D.z+M*52,ha:D.h,hb:O.h,hw:6.5},{ax:O.x+N*27,az:O.z+P*27,bx:O.x+N*55,bz:O.z+P*55,ha:O.h,hb:.3,hw:9.5}],I=[[`main`,D.x-4,D.z-4,-.7071067811865476,-.7071067811865476],[`natural`,O.x+2,O.z+2,-1,0],[`third`,-36,-130,0,-1],[`pocket`,-126,80,-1,0],[`mid`,34,-56,.35,-.94]],L=I.filter(e=>e[0]!==`main`&&e[0]!==`natural`),R=e=>15*(y(e/75+9.1,3.7)-y(-e/75+9.1,3.7))+5*(b(e/24+2.3,7.9)-b(-e/24+2.3,7.9)),[z,B]=[F[0],F[1]],ee=[[D.x-4,D.z-4,z.ax,z.az,z.bx,z.bz,O.x+4,O.z+2,B.ax,B.az,B.bx+4,B.bz+1,-50,-31,-19,-35,0,0],[B.bx+4,B.bz+1,-57,-60,-45,-100,-36,-126],[B.bx+4,B.bz+1,-97,18,-117,54,-126,78],[-19,-35,10,-53,34,-56]],te=[];for(let e of ee)for(let t=0;t+3<e.length;t+=2)te.push(e[t],e[t+1],e[t+2],e[t+3]);let V=(e,t)=>{let n=1e9;for(let r=0;r<te.length;r+=4){let i=te[r],a=te[r+1],o=te[r+2]-i,s=te[r+3]-a,c=((e-i)*o+(t-a)*s)/(o*o+s*s);c=c<0?0:c>1?1:c;let l=e-i-o*c,u=t-a-s*c,d=l*l+u*u;d<n&&(n=d)}return Math.sqrt(n)},ne=rn(v.u32(),64),re=new Float64Array(3),H=p*p,U=new Float32Array(H),W=new Float32Array(H),ie=new Float32Array(H),ae=new Float32Array(H),oe=new Float32Array(H),se=(e,t)=>1.8*E(y,e/105,t/105,3)+.34*E(b,e/26,t/26,2),ce=e=>{let t=R(e);return se((e+t)*Cn,(t-e)*Cn)-1.3-.5},le=e=>2.7+.8*(b(e/17+3.3,5.1)+b(-e/17+3.3,5.1)),ue=e=>G(.12,.42,(b(e/13+8.8,2.2)+b(-e/13+8.8,2.2))*Cn),de=new Float32Array(H),fe=new Float32Array(H),pe=new Float32Array(H),me=1/h;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*me;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*me,i=e*p+n,a=1.8*E(y,r/105,t/105,3)+.34*E(b,r/26,t/26,2),o=(r-t)*Cn,c=(r+t)*Cn-R(o),l=Math.abs(c);ae[i]=l,a-=1.3*(1-G(3,40,l));let u=0,d=0,f=99;for(let e=0;e<L.length;e++){let n=L[e];for(let e=1;e>=-1;e-=2){let i=r*e-n[1],o=t*e-n[2],s=i*i+o*o;if(s>784)continue;let c=1-G(13,27,Math.sqrt(s));a=dn(a,.35,c*.7),c*.7>u&&(u=c*.7)}}if(l<14){let e=ce(o),n=le(o),s=ue(o),u=l+.55*T(x,r/3.1+7,t/3.1+2);a=dn(a,e+.42+.2*T(x,r/6.5,t/6.5),(1-G(n+1,n+7.5,l))*.85);let d=(c-.45*n*(b(o/21+4.2,1.7)-b(-o/21+4.2,1.7))*1.6)/n,f=.55+.5*(1-(d*d>1?1:d*d)),p=G(.05,.5,T(x,r/5.3+31,t/5.3+13))*G(.25,.9,d*d);f-=.55*p,f=dn(f,.16+.12*T(x,r/1.9,t/1.9),s*.85);let m=1-G(n-.1,n+.75,u);a=dn(a,e-f,m),oe[i]=m}if(l<13){let e=o>=0?1:-1;ne(r*e/4.2+300,t*e/4.2+300,re);let n=.26*(1-G(3,13,l))*(.75+.25*G(.5,3.5,l));if(re[2]<n){let e=re[2]/n,t=.11+.36*e*e,r=re[0]/t;if(r<1){let e=Math.sqrt(1-r*r);a+=(.45+1.9*t)*e,U[i]=G(0,.35,e),u=1}}}for(let e=0;e<k.length;e++){let n=k[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=i-n.x,c=o-n.z,l=s*n.ox+c*n.oz;l=l<0?0:l>70?70:l,s-=n.ox*l,c-=n.oz*l;let d=s*s+c*c,f=n.r+n.wob+n.w+1;if(d>f*f)continue;let p=Math.sqrt(d)-n.r+n.wob*en(S,i/21+n.x,o/21+n.z,2),m=G(n.w,-n.w,p);m=m*(2-m)*.6+m*.4;let h=n.h+n.und*en(b,i/17+7.7,o/17+3.1,2);if(a=dn(a,h,m),n.und<.5){let e=G(2,-6,p)*.55;e>u&&(u=e)}}}for(let e=0;e<F.length;e++){let n=F[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=n.bx-n.ax,c=n.bz-n.az,l=Math.sqrt(s*s+c*c);s/=l,c/=l;let d=(i-n.ax)*s+(o-n.az)*c;if(d<-8||d>l+8)continue;let f=Math.abs((i-n.ax)*-c+(o-n.az)*s),p=1.2*S(i/9+4.4,o/9+1.3);if(f>n.hw+6)continue;let m=(1-G(n.hw-1+p,n.hw+4.5+p,f))*G(-7,-1,d)*(1-G(l+1,l+7,d)),h=un(d/l),g=dn(n.ha,n.hb,dn(h,h*h*(3-2*h),.35));a=dn(a,g,m),m>u&&(u=m)}}{let e=2.3*(b(r/23+5.5,t/23+1.5)-b(-r/23+5.5,-t/23+1.5)),n=2.3*(b(r/23+9.5,t/23+7.5)-b(-r/23+9.5,-t/23+7.5)),i=Math.min(V(r+e,t+n),V(-r-e,-t-n));if(f=i,i<8){let e=.9*x(r/4.1+20,t/4.1)+.5*x(r/1.3,t/1.3+20),n=.55+.45*G(-.1,.35,b(r/6+3,t/6+8)),o=i+.5*e-.95*n;o<0&&(o=-o*(.4+.6*n)),d=(1-G(.3,1.05,o))*(.8+.2*G(-.4,.2,b(r/9,t/9))),a-=.1*(1-G(.5,3,i))}}let m=r*r,h=t*t,_=m*m,v=h*h,w=Math.sqrt(Math.sqrt(Math.sqrt(_*_+v*v)))-161+15*E(S,r/47,t/47,3);if(w>-1){let e=G(4.5,19,l),n=G(-1,15,w),i=un(w/34),o=(tn(C,r/52,t/52,4)+tn(C,-r/52,-t/52,4))*.5;a+=(12.5*n+i*(7+24*o)+n*1.6*E(b,r/13,t/13,2))*e}W[i]=a*g,ie[i]=u,de[i]=d,fe[i]=f,pe[i]=.5*y(r/37+1.1,t/37+8.2)+.12*x(r/6,t/6)}}o(`layout`);let he={eroded:new Float32Array(H),deposited:new Float32Array(H),flow:new Float32Array(H),talus:new Float32Array(H)},ge=(e,t)=>{let n=t*.42+pe[e];return n-=Math.floor(n),.72+1.5*G(.3,.7,n<.5?n*2:2-n*2)},_e=W.slice();if(l>0){let e=vt(t^5352254);xn(W,p,m,ge,ie,he,5);let n={...yn};n.droplets=Math.round(yn.droplets*(H/591361)*l),bn(W,p,m,ie,he,e,n),o(`hydraulic`),xn(W,p,m,ge,ie,he,10),o(`thermal`)}for(let e=0;e<H;e++){let t=U[e]>oe[e]*.9?U[e]:oe[e]*.9;t>0&&(W[e]=dn(W[e],_e[e],t))}let ve=e=>{let t=e.length;for(let n=0,r=t-1;n<r;n++,r--){let t=(e[n]+e[r])*.5;e[n]=t,e[r]=t}};ve(W),ve(U),ve(oe),ve(fe),ve(he.flow),ve(he.deposited),ve(he.talus),ve(he.eroded);{let e=new Float32Array(H);for(let t=0;t<2;t++){e.set(W);for(let t=1;t<p-1;t++)for(let n=1;n<p-1;n++){let r=t*p+n,i=e[r+1]-e[r-1],a=e[r+p]-e[r-p],o=(1-G(.12,.45,Math.sqrt(i*i+a*a)/(2*m)))*.7*(1-oe[r]);if(o<=0)continue;let s=(e[r-1]+e[r+1]+e[r-p]+e[r+p])*.25;W[r]=dn(e[r],s,o)}}}o(`symmetrize`);let ye=new Float32Array(H),be=new Float32Array(H);for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=e*p+t,r=t>0?n-1:n,i=t<p-1?n+1:n,a=e>0?n-p:n,o=e<p-1?n+p:n,s=(W[i]-W[r])/((i-r)*m||m),c=(W[o]-W[a])/((o-a)/p*m||m);ye[n]=Math.sqrt(s*s+c*c);let l=t>=3?n-3:n,u=t<p-3?n+3:n,d=e>=3?n-3*p:n,f=e<p-3?n+3*p:n;be[n]=(W[l]+W[u]+W[d]+W[f])*.25-W[n]}let xe=1e-6;for(let e=0;e<H;e++)he.flow[e]>xe&&(xe=he.flow[e]);let Se={res:p,grass:new Uint8Array(H),soil:new Uint8Array(H),rock:new Uint8Array(H),scree:new Uint8Array(H),wet:new Uint8Array(H),ao:new Uint8Array(H),cavity:new Uint8Array(H),flow:new Uint8Array(H),track:new Uint8Array(H),flower:new Uint8Array(H),grassLong:new Uint8Array(H),dry:new Uint8Array(H),flowerHue:new Uint8Array(H),clover:new Uint8Array(H)},Ce=e=>(e=e*255+.5)<0?0:e>255?255:e|0;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*me;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*me,i=e*p+n,a=ye[i],o=W[i]/g,c=T(x,r/7.3,t/7.3),l=E(b,r/31,t/31,3),u=T(x,r/2.9+40,t/2.9),d=Math.sqrt(he.flow[i]/xe),f=he.talus[i],m=he.deposited[i],h=G(.62,.98,a+.14*c+.06*u);h=Math.max(h,G(19,30,o+5*l)*.85),h=Math.max(h,G(.25,.9,he.eroded[i]*2.2)*G(.3,.6,a)*.8),h=Math.max(h,U[i]);let _=ae[i],v=1-G(7,10,_);h=dn(h,U[i],v);let S=Math.max(G(.36,.6,a+.1*u)*(.35+.65*G(.02,.35,f)),G(.15,.9,f)*.9);S=Math.max(S,G(.25,1,m*2)*G(.12,.3,a)*.7),S*=(1-h)*(1-.85*v);let C=1-G(1.3,5.2,_+1.5*c);C=Math.max(C,G(.3,.75,d)*(1-G(.1,.4,a))*.8),C*=1-G(8,13,o);let D=(1-G(2.4,6,_+2.5*c))*.9,O=un(1-fe[i]/4)*(1-h),k=G(.4,.56,T(x,r/2.6+9,t/2.6+4))*G(.2,.5,l+.3*c);D=Math.max(D,k*.6),D=Math.max(D,G(.22,.4,a)*.6),D=Math.max(D,G(.12,.55,m)*.5),D=Math.max(D,G(14,22,o+4*l)*.7),D*=(1-h)*(1-S)*(1-C);let A=un((1-h)*(1-S)*(1-C)-D);Se.rock[i]=Ce(h),Se.scree[i]=Ce(S),Se.wet[i]=Ce(C),Se.soil[i]=Ce(D),Se.grass[i]=Ce(A),Se.track[i]=Ce(O);{let e=1-G(4,22,_),n=E(y,r/61+17,t/61+5,3),a=un(G(-.12,.3,n+.45*E(b,r/23+41,t/23+9,2))*.85+.5*e+.9*G(128,86,be[i]*300+128)-.7*G(.3,.9,1-fe[i]/6)),o=un(G(.02,.4,E(b,r/39+70,t/39+23,3)-.3*n)*(1-.75*a)*(1-e));Se.grassLong[i]=Ce(a),Se.dry[i]=Ce(o),Se.clover[i]=Ce(G(.3,.5,T(x,r/9.5+3,t/9.5+77))*(1-o)*(1-.6*a)),Se.flowerHue[i]=Ce(.5+.9*E(w,r/44+3.3,t/44+8.1,2))}{let e=G(-.08,.36,en(w,r/21+11,t/21+4,2))*G(-.3,.25,w(r/5.5+60,t/5.5+13));Se.flower[i]=Ce(e*G(.7,.95,A)*(1-G(.02,.2,de[i])))}Se.cavity[i]=Ce(.5-be[i]*1.4),Se.flow[i]=Ce(d)}}o(`masks`);{let e=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],t=[1,2,4,6,9,13,18,25,34,46],n=Se.ao;for(let r=0;r<p;r++)for(let i=0;i<p;i++){let a=r*p+i,o=W[a],s=0;for(let n=0;n<8;n++){let a=e[n][0],c=e[n][1],l=(n<4?1:Math.SQRT2)*m,u=0;for(let e=0;e<t.length;e++){let n=i+a*t[e],s=r+c*t[e];if(n<0||s<0||n>=p||s>=p)break;let d=(W[s*p+n]-o)/(t[e]*l);d>u&&(u=d)}s+=u*u/(1+u*u)}n[a]=Ce(1-s/8)}}o(`ao`);let we=new Float32Array(d*d);{let e=new Int32Array(d),t=new Float32Array(d*4);for(let n=0;n<d;n++){let r=n/f,i=Math.min(p-2,Math.floor(r)),a=r-i;e[n]=i,t[n*4]=((-a+2)*a-1)*a*.5,t[n*4+1]=((3*a-5)*a*a+2)*.5,t[n*4+2]=((-3*a+4)*a+1)*a*.5,t[n*4+3]=(a-1)*a*a*.5}let n=new Float32Array(p*d);for(let r=0;r<p;r++){let i=r*p;for(let a=0;a<d;a++){let o=e[a],s=a*4,c=W[i+(o>0?o-1:0)],l=W[i+o],u=W[i+o+1],f=W[i+(o+2<p?o+2:p-1)];n[r*d+a]=c*t[s]+l*t[s+1]+u*t[s+2]+f*t[s+3]}}for(let r=0;r<d;r++){let i=e[r],a=r*4,o=(i>0?i-1:0)*d,c=i*d,l=(i+1)*d,u=(i+2<p?i+2:p-1)*d,m=t[a],_=t[a+1],v=t[a+2],y=t[a+3],b=(r/(d-1)-.5)*s*me,S=Math.min(p-1,Math.round(r/f))*p;for(let e=0;e<d;e++){let t=(e/(d-1)-.5)*s*me,i=S+Math.min(p-1,Math.round(e/f)),a=Se.rock[i]/255,w=Se.scree[i]/255,T=ie[i],E=(.035+.2*a+.07*w)*(1-.8*T)*(x(t/2.3,b/2.3)*.65+x(t/.9+31,b/.9+17)*.35);a>.02&&(E+=a*(1-T)*.3*(tn(C,t/7.5+3,b/7.5+9,3)-.45));let D=n[o+e]*m+n[c+e]*_+n[l+e]*v+n[u+e]*y+E*g;if(a>.05&&T<.5){let e=Tn*Math.abs(t+b)*Cn*h,n=(D+e)/wn,r=Math.floor(n),i=r%5;i<0&&(i+=5);let o=i===1||i===4?r-1:r,s=i===2?1:2,c=(o+s*G(.38,.62,(n-o)/s+.3*x(t/8.5+13,b/8.5+o*1.7)))*wn-e;D=dn(D,c,a*.6)}we[r*d+e]=D}}ve(we)}let Te={size:s,res:d,heights:we};o(`upsample`);let Ee=Math.round(+s),et=new Uint8Array(Ee*Ee);{let e=1/m;for(let t=0;t<Ee;t++)for(let n=0;n<Ee;n++){let r=(-_+(n+.5)*1)*me,i=(-_+(t+.5)*1)*me,a=r*r,o=i*i,s=a*a,c=o*o;if(Math.sqrt(Math.sqrt(Math.sqrt(s*s+c*c)))>176)continue;let l=Math.floor(n*e),u=Math.floor(t*e),d=Math.min(p-1,Math.ceil((n+1)*e)),f=Math.min(p-1,Math.ceil((t+1)*e)),m=0;for(let e=u;e<=f;e++)for(let t=l;t<=d;t++){let n=e*p+t,r=ae[n]<6.5&&U[n]<.2?ye[n]*.3:ye[n];r>m&&(m=r)}m<.52&&(et[t*Ee+n]=1)}let t=Ee*Ee;for(let e=0,n=t-1;e<n;e++,n--){let t=et[e]&et[n];et[e]=t,et[n]=t}}let tt=new Uint8Array(Ee*Ee);{let e=Math.floor((I[0][1]*h+_)/1),t=Math.floor((I[0][2]*h+_)/1),n=new Int32Array(Ee*Ee),r=0,i=t*Ee+e;for(et[i]&&(n[r++]=i,tt[i]=1);r>0;){let e=n[--r],t=e%Ee,i=(e-t)/Ee;t>0&&et[e-1]&&!tt[e-1]&&(tt[e-1]=1,n[r++]=e-1),t<Ee-1&&et[e+1]&&!tt[e+1]&&(tt[e+1]=1,n[r++]=e+1),i>0&&et[e-Ee]&&!tt[e-Ee]&&(tt[e-Ee]=1,n[r++]=e-Ee),i<Ee-1&&et[e+Ee]&&!tt[e+Ee]&&(tt[e+Ee]=1,n[r++]=e+Ee)}}let nt={res:Ee,cell:1,data:tt};o(`walk`);let rt=[],it=[],at=[],ot=.9702957262759965,st=.24192189559966773;for(let t=1;t>=-1;t-=2){let n=t===1?0:1;for(let r of I){let i=r[1]*h*t,a=r[2]*h*t,o=rt.length;rt.push({kind:r[0],team:n,x:i,y:e(Te,i,a),z:a}),r[0]===`main`&&at.push({team:n,x:i,y:e(Te,i,a),z:a});let s=1/Math.sqrt(r[3]*r[3]+r[4]*r[4]),c=r[3]*s*t,l=r[4]*s*t,u=.992546151641322,d=.12186934340514748,f=c,p=l;for(let e=0;e<7;e++){let e=f*u+p*d,t=-f*d+p*u;f=e,p=t}let m=12.5*h;for(let t=0;t<8;t++){let n=m+(t&1?1.4*h:0),r=i+f*n,s=a+p*n;it.push({kind:`crystal`,base:o,x:r,y:e(Te,r,s),z:s});let c=f*ot-p*st,l=f*st+p*ot;f=c,p=l}let g=r[0]===`main`||r[0]===`mid`?2:1;for(let t=0;t<g;t++){let n=t===0?1:-1,r=i+(-l*n*.92+c*.38)*m*1.08,s=a+(c*n*.92+l*.38)*m*1.08;it.push({kind:`flux`,base:o,x:r,y:e(Te,r,s),z:s})}}}o(`sites`);let ct=function(){let n=vt(t^8298106),r=[],i=[],a=[],o=[],c=(e,t,n)=>{let r=Math.round((t/s+.5)*(p-1)),i=Math.round((n/s+.5)*(p-1));return e[Math.min(p-1,Math.max(0,i))*p+Math.min(p-1,Math.max(0,r))]/255},l=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return ye[Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))]},d=(e,t,n)=>{for(let r of rt){let i=e-r.x,a=t-r.z;if(i*i+a*a<n*n)return!0}for(let n of it){let r=e-n.x,i=t-n.z;if(r*r+i*i<9)return!0}return!1},f=(t,s,c,l)=>{r.push(t,e(Te,t,s),s),i.push(c),a.push(n.float()*6.283185307179586),o.push(l)},m=(e,t)=>{let r=Math.floor(s/e);for(let i=0;i<r;i++)for(let a=0;a<r;a++)t(-_+(a+n.float())*e,-_+(i+n.float())*e)};return m(4.2/Math.sqrt(u),(t,r)=>{let i=n.float(),a=n.float();if(En(nt,s,t,r)||Math.abs(t)>_-3||Math.abs(r)>_-3)return;let o=l(t,r);if(o>.75||c(Se.rock,t,r)>.45||c(Se.wet,t,r)>.3)return;let u=e(Te,t,r)/g,d=en(w,t*me/34,r*me/34,2);if(i>un(.55+d*1.3)*(1-G(20,31,u)))return;let p=u+d*7>12||o>.42;f(t,r,.75+a*.6,p?Sn.Pine:Sn.Maple)}),m(3/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,20*h))return;let a=c(Se.scree,e,t);if(c(Se.rock,e,t)>.4||c(Se.wet,e,t)>.4||l(e,t)>.8||c(Se.track,e,t)>.15)return;let o=Math.round((e/s+.5)*(p-1)),u=Math.round((t/s+.5)*(p-1)),m=Math.min(p-1,Math.max(0,u))*p+Math.min(p-1,Math.max(0,o));if(ie[m]>.3)return;let g=En(nt,s,e,t)?0:.3,_=en(w,e*me/19+50,t*me/19,2);r>un(.05+g+_*.45+a*.25)||f(e,t,.6+i*.8,Sn.Shrub)}),m(3.6/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,17*h)||c(Se.track,e,t)>.1)return;let a=Math.round((e/s+.5)*(p-1)),o=Math.round((t/s+.5)*(p-1)),l=Math.min(p-1,Math.max(0,o))*p+Math.min(p-1,Math.max(0,a));ie[l]>.3&&U[l]<.5||r>un(c(Se.scree,e,t)*.55+U[l]*.9+(c(Se.wet,e,t)>.2?.12:0)+.012)||f(e,t,.35+i*i*1.1,Sn.Boulder)}),m(2.2/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();r>c(Se.flower,e,t)*.9||f(e,t,.6+i*.9,Sn.FlowerDrift)}),m(1.5/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float(),a=c(Se.grass,e,t);if(a<.45)return;let o=en(w,e*me/12+20,t*me/12+70,2);r>un((a-.35)*1.1*(.6+o*.8))||f(e,t,.7+i*.7,Sn.GrassClump)}),pt(r,i,a,o),{count:i.length,positions:new Float32Array(r),scales:new Float32Array(i),rotations:new Float32Array(a),species:new Uint8Array(o)}}();o(`vegetation`),i.total=Math.round((performance.now()-r)*10)/10;let lt=1024,ut=s*Cn+2,dt=2*ut/1023,ft=new Float32Array(lt*4);for(let e=0;e<lt;e++){let t=(-ut+e*dt)*me;ft[e*4]=R(t)*h,ft[e*4+1]=le(t)*h,ft[e*4+2]=ce(t)*g,ft[e*4+3]=ue(t)}return{seed:t,size:s,height:Te,walk:nt,masks:Se,starts:at,bases:rt,resources:it,vegetation:ct,stream:{n:lt,sMin:-ut,step:dt,data:ft},timings:i};function pt(n,r,i,a){let o=vt(t^335591),c=Ee,l=tt,d=l.slice(),f=new Uint8Array(c*c),m=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))},g=[B.bx+4,B.bz+1,-19,-35],v=(e,t)=>{if(e<3||t<3||e>=c-3||t>=c-3)return!1;let n=c-1-e,r=c-1-t;if(Math.abs(n-e)<4&&Math.abs(r-t)<4)return!1;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++){let i=(t+n)*c+e+r;if(f[i]||r>=-2&&r<=2&&n>=-2&&n<=2&&!d[i])return!1}let i=-_+(e+.5)*1,a=-_+(t+.5)*1,o=i*me,s=a*me;if(o*o+s*s<576)return!1;let l=m(i,a);if(fe[l]<7.5||ie[l]>.15||ae[l]<6.5||ye[l]>.3||Se.rock[l]>70||Se.scree[l]>90)return!1;for(let e of rt){let t=i-e.x,n=a-e.z,r=(e.kind===`main`||e.kind===`natural`?46:31)*h;if(t*t+n*n<r*r)return!1}for(let e of it){let t=i-e.x,n=a-e.z;if(t*t+n*n<144*h*h)return!1}return!0},y=(t,s,u,d)=>{for(let p=0;p<2;p++){let m=p?c-1-t:t,h=p?c-1-s:s,g=(o.float()-.5)*.16,v=(o.float()-.5)*.16,y=-_+(m+.5)*1+g,b=-_+(h+.5)*1+v;n.push(y,e(Te,y,b),b),r.push(u*(.94+.12*o.float())),i.push(o.float()*6.283185307179586),a.push(d),f[h*c+m]=1,l[h*c+m]=0}},b=(e,t)=>{let n=99;for(let r=-16;r<=16;r+=2)for(let i=-16;i<=16;i+=2){let a=e+i,o=t+r;if(a<0||o<0||a>=c||o>=c||d[o*c+a])continue;let s=-_+(a+.5)*1,l=-_+(o+.5)*1;if(ae[m(s,l)]<13)continue;let u=Math.sqrt(i*i+r*r);u<n&&(n=u)}return n},x=15*h/Math.sqrt(u),S=Math.floor(s/x);for(let e=0;e<S;e++)for(let t=0;t<S;t++){let n=o.float(),r=o.float(),i=o.float(),a=o.float(),s=o.float(),l=-_+(t+n)*x,u=-_+(e+r)*x,f=l*me,p=u*me;if(f+p>=0)continue;let h=Math.floor((l+_)/1),S=Math.floor((u+_)/1);if(h<3||S<3||h>=c-3||S>=c-3||!d[S*c+h])continue;let C=m(l,u),T=ae[C],E=1e9;for(let e=0;e<g.length;e+=2){let t=f-g[e],n=p-g[e+1],r=Math.sqrt(t*t+n*n);r<E&&(E=r)}let D=en(w,f/40+90,p/40+30,2),O=Sn.Maple,k=0,A=1,j=6;T<24?i<.62&&(k=1+Math.floor(a*2.6),A=.95+.3*s,j=6):E<22?i<.85&&(k=1+Math.floor(a*1.8),A=1.05+.3*s,j=5):b(h,S)<15?i<un(.42+D*.9)&&(O=Sn.Pine,k=2+Math.floor(a*3.4),A=.85+.4*s,j=7):i<.16&&(O=a<.6?Sn.Maple:Sn.Pine,k=1,A=1.3+.25*s);for(let e=0;e<k;e++)for(let t=0;t<4;t++){let n=e===0&&t===0?0:Math.round((o.float()*2-1)*j),r=e===0&&t===0?0:Math.round((o.float()*2-1)*j);if(v(h+n,S+r)){y(h+n,S+r,e===0?A:A*(.7+.25*o.float()),O);break}}}{let e=new Uint8Array(c*c),t=new Int32Array(c*c),n=0,r=Math.floor((I[0][2]*h+_)/1)*c+Math.floor((I[0][1]*h+_)/1);for(l[r]&&(t[n++]=r,e[r]=1);n>0;){let r=t[--n],i=r%c;i>0&&l[r-1]&&!e[r-1]&&(e[r-1]=1,t[n++]=r-1),i<c-1&&l[r+1]&&!e[r+1]&&(e[r+1]=1,t[n++]=r+1),r>=c&&l[r-c]&&!e[r-c]&&(e[r-c]=1,t[n++]=r-c),r<c*(c-1)&&l[r+c]&&!e[r+c]&&(e[r+c]=1,t[n++]=r+c)}for(let t=0;t<c*c;t++)l[t]&&!e[t]&&(l[t]=0)}}}var tr={short:[.082,.118,.026],long:[.036,.074,.021],dry:[.185,.165,.052],clover:[.03,.098,.028],thatch:[.075,.058,.028],flowers:[[.8,.78,.7],[.78,.25,.42],[.38,.22,.7]],heightShort:.09,heightLong:.42},nr=(e,t,n)=>e+(t-e)*n;function rr(e,t=[0,0,0]){let n=tr.flowers,r=e<0?0:e>1?1:e,i=r<.5?n[0]:n[1],a=r<.5?n[1]:n[2],o=(r<.5?r:r-.5)*2;return o=(o-.3)/.4,o=o<0?0:o>1?1:o,t[0]=nr(i[0],a[0],o),t[1]=nr(i[1],a[1],o),t[2]=nr(i[2],a[2],o),t}function ir(e,t,n,r){let i=e.masks,a=i.res,o=(t/e.size+.5)*(a-1),s=(n/e.size+.5)*(a-1);o=o<0?0:o>a-1.001?a-1.001:o,s=s<0?0:s>a-1.001?a-1.001:s;let c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*a+c,p=e=>nr(nr(e[f],e[f+1],u),nr(e[f+a],e[f+a+1],u),d)/255,m=r??{density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0},h=p(i.grassLong),g=p(i.dry)*.75,_=p(i.clover),v=1-p(i.track)*4/1.9;v=v<0?0:v>1?1:v,m.density=p(i.grass)*v,m.height=nr(tr.heightShort,tr.heightLong,h)*(1-.45*g);for(let e=0;e<3;e++)m.tint[e]=nr(nr(nr(tr.short[e],tr.long[e],h),tr.dry[e],g),tr.clover[e],_*.5);return m.flowers=p(i.flower)*v,rr(p(i.flowerHue),m.flowerColor),m.clover=_,m}var ar=[1.7,2.6,4.5,3.2,1.4],or=32;function sr(e,t,n,r=.5){let i=[],a=[],o=t;for(let t=0;t<n;t++)i.push(Et(e+t*7919,Math.min(o,256))),a.push(o),o*=2;let s=0,c=1;for(let e=0;e<n;e++)s+=c,c*=r;return{rasters:i,fr:a,gain:r,norm:s}}var cr=new Float64Array(4096),lr=new Float64Array(4096);function ur(e,t,n,r,i,a){let o=n*r;t.fill(0,0,o);let s=1;for(let o=0;o<e.rasters.length;o++){let c=e.fr[o];for(let e=0;e<n;e++)cr[e]=i[e]*c;for(let e=0;e<r;e++)lr[e]=a[e]*c;e.rasters[o](t,n,r,cr,lr,s),s*=e.gain}let c=e.norm;for(let e=0;e<o;e++)t[e]=t[e]/c}function dr(e,t,n,r,i,a,o,s=0,c=0){if(t.fill(0,0,n*r),s===0&&c===0){for(let e=0;e<n;e++)cr[e]=i[e]*o;for(let e=0;e<r;e++)lr[e]=a[e]*o}else{for(let e=0;e<n;e++)cr[e]=i[e]*o+s;for(let e=0;e<r;e++)lr[e]=a[e]*o+c}e(t,n,r,cr,lr,1)}function fr(e,t,n,r,i,a,o,s,c){for(let e=0;e<i;e++)cr[e]=o[e]*c;for(let e=0;e<a;e++)lr[e]=s[e]*c;e(t,n,r,i,a,cr,lr)}function pr(e,t,n,r){for(let i=0;i<n;i++){let a=(i+n-1)%n*n,o=(i+1)%n*n,s=i*n;for(let i=0;i<n;i++){let c=(i+n-1)%n,l=(t[s+(i+1)%n]-t[s+c])*r,u=(t[o+i]-t[a+i])*r,d=1/Math.sqrt(l*l+u*u+1);l*=-d,u*=-d;let f=(s+i)*4;e[f]=Math.max(0,Math.min(255,Math.round(l*127.5+127.5))),e[f+1]=Math.max(0,Math.min(255,Math.round(u*127.5+127.5)))}}}var mr=e=>e<=0?0:e>=1?255:Math.round(e*255);function hr(e,t=1024){let n=performance.now(),r={},i=n,a=e=>{let t=performance.now();r[e]=Math.round(t-i),i=t},o=t,s=o*o,c=vt(e^0xde7a11),l=[],u=new Float32Array(s),d=new Float32Array(s),f=new Float64Array(3),p=new Float64Array(3),m=[];for(let e=0;e<12;e++)m.push(new Float64Array(o*or));let h=new Float64Array(o),g=new Float64Array(or),_=new Float64Array(o),v=new Float64Array(or);for(let e=0;e<o;e++)h[e]=e/o;let y=(e,t)=>{for(let n=0;n<e;n+=or){let r=Math.min(or,e-n);for(let t=0;t<r;t++)g[t]=(n+t)/e;t(n,r)}};{let e=new Uint8Array(s*4),t=sr(c.u32(),16,4),n=sr(c.u32(),128,2);y(o,(e,r)=>{ur(t,m[0],o,r,h,g),ur(n,m[1],o,r,h,g);for(let t=0,n=e*o;t<r*o;t++,n++)u[n]=.12+.1*m[0][t]+.05*m[1][t],d[n]=0});let r=o/1024,i=o/21,f=(e,t,n,i,a,s,c,l,f)=>{let p=Math.ceil(a/.8);for(let m=0;m<=p;m++){let h=m/p,g=e+n*a*h-i*c*a*h*h,_=t+i*a*h+n*c*a*h*h,v=s*(1-.9*h*h*h)*(.55+.45*Math.min(1,h*6))+.4*r,y=f+(1-f)*(h*(2-h)),b=Math.ceil(v),x=Math.round(g),S=Math.round(_),C=v*v;for(let e=-b;e<=b;e++){let t=S+e-_,n=t*t;if(n/C>=1)continue;let r=((S+e)%o+o)%o*o;for(let e=-b;e<=b;e++){let t=x+e-g,i=(t*t+n)/C;if(i>=1)continue;let a=y*(1-i*.55),s=x+e;(s<0||s>=o)&&(s=(s%o+o)%o);let c=r+s;a>u[c]&&(u[c]=a,d[c]=l)}}}};for(let e=0;e<21;e++)for(let t=0;t<21;t++){let n=(t+c.float())*i,a=(e+c.float())*i,o=c.float(),s=11+c.int(8),l=.3+.5*c.float(),u=0,d=0,p=2;for(;p>1||p<.05;)u=c.range(-1,1),d=c.range(-1,1),p=u*u+d*d;p=1/Math.sqrt(p),u*=p,d*=p;for(let e=0;e<s;e++){let t=u*-.7373688780783197-d*.6754902942615238,i=u*.6754902942615238+d*-.7373688780783197;u=t,d=i;let p=u+c.range(-.3,.3),m=d+c.range(-.3,.3),h=1/Math.sqrt(p*p+m*m+1e-6),g=e<s*.45,_=(g?16+22*c.float():34+46*c.float()*(.6+.7*o))*r,v=Math.min(1,Math.max(.12,l+c.range(-.2,.2)+(g?.12:0)));f(n+c.range(-4,4)*r,a+c.range(-4,4)*r,p*h,m*h,_,(3.6+2.4*c.float())*r,c.range(-.5,.5),v,g?.55:.28+.2*c.float())}}pr(e,u,o,5.5/r);for(let t=0;t<s;t++)e[t*4+2]=mr(u[t]),e[t*4+3]=mr(d[t]);l.push(e),a(`grass`)}{let e=new Uint8Array(s*4),t=sr(c.u32(),6,6,.55),n=sr(c.u32(),96,3,.6),r=ln(c.u32(),22),i=ln(c.u32(),70);y(o,(e,a)=>{ur(t,m[0],o,a,h,g),ur(n,m[1],o,a,h,g),fr(r,m[2],m[3],m[4],o,a,h,g,22),fr(i,m[5],m[6],m[7],o,a,h,g,70);for(let t=0,n=e*o;t<a*o;t++,n++){let e=.42+.3*m[0][t]+.07*m[1][t],r=0,i=m[4][t];if(i<.15){let n=.16+i*1.7,a=m[2][t]/n;if(a<1){let t=Math.sqrt(1-a*a);e=Math.max(e,e*.5+.25+.42*t),r=Math.max(r,G(0,.25,t))}}let a=m[7][t];if(a<.28){let n=.2+a*.9,i=m[5][t]/n;if(i<1){let t=Math.sqrt(1-i*i);e+=.12*t,r=Math.max(r,.6*G(0,.3,t))}}u[n]=e,d[n]=r}}),pr(e,u,o,6*o/1024);for(let t=0;t<s;t++)e[t*4+2]=mr(u[t]),e[t*4+3]=mr(d[t]);l.push(e),a(`soil`)}{let e=new Uint8Array(s*4),t=sr(c.u32(),3,6,.55),n=sr(c.u32(),5,3),r=sr(c.u32(),64,3,.6),i=[],b=[4,8,16,32,64];for(let e of b)i.push(Et(c.u32(),e));let x=rn(c.u32(),5),S=rn(c.u32(),13);for(let e=0;e<o;e++)_[e]=h[e]+.31;let C=new Float64Array(o),w=new Float64Array(or);for(let e=0;e<o;e++)C[e]=h[e]+.11;y(o,(e,a)=>{for(let e=0;e<a;e++)v[e]=g[e]+.67,w[e]=g[e]+.37;ur(t,m[0],o,a,h,g),ur(t,m[1],o,a,_,v),ur(n,m[2],o,a,h,g),ur(n,m[3],a,o,w,C),ur(r,m[4],o,a,h,g);for(let e=0;e<5;e++)dr(i[e],m[5+e],o,a,h,g,b[e]);for(let t=0;t<a;t++){let n=g[t];for(let r=0;r<o;r++){let i=t*o+r,s=(e+t)*o+r,c=h[r],l=0,g=1,_=0,v=1;for(let e=0;e<5;e++){let t=m[5+e][i];t=1-Math.abs(t),t*=t,l+=g*t*v,_+=g,v=t,g*=.5}l/=_;let y=m[2][i]*.05,b=m[3][r*a+t]*.05;x((c+y)*5,(n+b)*5,f),S((c-b)*13,(n+y)*13,p);let C=1-G(0,.05,f[1]-f[0]),w=1-G(0,.06,p[1]-p[0]),T=f[2]*.12*G(0,.14,f[1]-f[0]),E=G(-.05,.25,m[1][i]),D=C*(.25+.75*E),O=w*(1-E)*.6,k=.3+.24*m[0][i]+.4*l+T*1.4+.06*m[4][i]-.16*D-.07*O;u[s]=k,d[s]=Math.max(D,O*.6)}}}),pr(e,u,o,7*o/1024);for(let t=0;t<s;t++)e[t*4+2]=mr(u[t]),e[t*4+3]=mr(d[t]);l.push(e),a(`rock`)}{let e=new Uint8Array(s*4),t=ln(c.u32(),11),n=ln(c.u32(),34),r=ln(c.u32(),90),i=sr(c.u32(),4,4),f=sr(c.u32(),48,3,.6),p=sr(c.u32(),5,3);y(o,(e,a)=>{fr(t,m[0],m[1],m[2],o,a,h,g,11),fr(n,m[3],m[4],m[5],o,a,h,g,34),fr(r,m[6],m[7],m[8],o,a,h,g,90),ur(i,m[9],o,a,h,g),ur(f,m[10],o,a,h,g),ur(p,m[11],o,a,h,g);for(let t=0,n=e*o;t<a*o;t++,n++){let e=G(-.05,.25,m[11][t]),r=G(.02,.3,m[1][t]-m[0][t])*(.55+.45*m[2][t])*e,i=m[2][t],a=G(.03,.34,m[4][t]-m[3][t])*(.28+.3*m[5][t]);a>r&&(r=a,i=m[5][t]);let o=G(.03,.4,m[7][t]-m[6][t])*(.1+.12*m[8][t]);o>r&&(r=o,i=m[8][t]*.6+.2),u[n]=r+.08*m[9][t]+.035*m[10][t]*G(.1,.3,r),d[n]=i}}),pr(e,u,o,7*o/1024);for(let t=0;t<s;t++)e[t*4+2]=mr(u[t]),e[t*4+3]=mr(d[t]);l.push(e),a(`scree`)}{let e=new Uint8Array(s*4),t=[],n=[64,128,256];for(let e of n)t.push(bt(c.u32(),e));let r=Et(c.u32(),4),i=sr(c.u32(),4,6,.55),f=ln(c.u32(),96),p=new Float32Array(s);y(o,(e,a)=>{dr(r,m[0],o,a,h,g,4),dr(r,m[1],o,a,h,g,4,1.7,2.2),ur(i,m[2],o,a,h,g),fr(f,m[3],m[4],m[5],o,a,h,g,96);for(let r=0;r<a;r++){let i=g[r],a=0,s=0;for(let e=0;e<3;e++)a+=t[e](.5+e*3.1,i*n[e])/(1+e),s+=t[e](17.5+e*3.1,i*n[e])/(1+e);for(let t=0;t<o;t++){let n=r*o+t,i=(e+r)*o+t,c=.5+.9*m[0][n],l=c<0?0:c>1?1:c,f=(a*(1-l)+s*l)*(.8+.2*m[1][n]),h=m[5][n]<.1?1-G(.05,.2,m[3][n]):0;u[i]=.5+.16*f-.35*h,p[i]=h,d[i]=.5+.5*m[2][n]}}});for(let e=0;e<o/1024*170*(o/1024);e++){let e=0,t=0,n=2;for(;n>1||n<.05;)e=c.range(-1,1),t=c.range(-1,1),n=e*e+t*t;n=1/Math.sqrt(n),e*=n,t*=n;let r=40+c.float()*c.float()*520,i=.1+.3*c.float(),a=c.float()*o,s=c.float()*o,l=.6+c.float()*.7;for(let n=0;n<r;n+=.5){let c=a+e*n,d=s+t*n,f=Math.min(1,n/12,(r-n)/12),m=Math.floor(c),h=Math.floor(d);for(let e=-1;e<=2;e++)for(let t=-1;t<=2;t++){let n=m+t-c,r=h+e-d,a=Math.sqrt(n*n+r*r)/l;if(a>=1)continue;let s=((m+t)%o+o)%o,g=((h+e)%o+o)%o*o+s,_=i*f*(1-a);_>p[g]&&(u[g]-=_-p[g]>0?(_-p[g])*.5:0,p[g]=_)}}}pr(e,u,o,5*o/1024);for(let t=0;t<s;t++)e[t*4+2]=mr(p[t]),e[t*4+3]=mr(d[t]);l.push(e),a(`metal`)}let b=t>>1,x=new Uint8Array(b*b*4);{let e=sr(c.u32(),4,6,.55),t=sr(c.u32(),6,5,.5),n=sr(c.u32(),6,3),r=rn(c.u32(),10),i=[],a=[3,6,12,24,48];for(let e of a)i.push(Et(c.u32(),e));let o=new Float64Array(b),s=new Float64Array(or);for(let e=0;e<b;e++)o[e]=e/b;y(b,(c,l)=>{for(let e=0;e<l;e++)s[e]=g[e]+.5;ur(e,m[0],b,l,o,g),ur(t,m[1],b,l,o,g),ur(n,m[2],b,l,o,g),ur(n,m[3],l,b,s,o);for(let e=0;e<5;e++)dr(i[e],m[4+e],b,l,o,g,a[e]);for(let e=0;e<l;e++){let t=g[e];for(let n=0;n<b;n++){let i=e*b+n,a=((c+e)*b+n)*4,s=o[n];x[a]=mr(.5+.62*m[0][i]),x[a+1]=mr(.5+.62*m[1][i]),r((s+.04*m[2][i])*10,(t+.04*m[3][n*l+e])*10,f),x[a+2]=mr(G(0,.22,f[1]-f[0]));let u=0,d=1,p=0;for(let e=0;e<5;e++){let t=m[4+e][i];t=1-Math.abs(t),u+=d*t*t,p+=d,d*=.5}x[a+3]=mr(u/p)}}})}return a(`noise`),{size:o,layers:l,noiseSize:b,noise:x,ms:performance.now()-n,timings:r}}function gr(e,t){let n=[e],r=t,i=e;for(;r>1;){let e=r>>1,t=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=(n*2*r+a*2)*4,s=o+4,c=o+r*4,l=c+4,u=(n*e+a)*4;for(let e=0;e<4;e++)t[u+e]=i[o+e]+i[s+e]+i[c+e]+i[l+e]+2>>2}n.push(t),i=t,r=e}return n}var _r=new Float32Array(1),vr=new Uint32Array(_r.buffer);function yr(e){_r[0]=e;let t=vr[0],n=t>>>16&32768,r=(t>>>23&255)-112,i=t&8388607;return r<=0?r<-10?n:(i=(i|8388608)>>1-r,n|i+4096>>13):r>=31?n|31744:(n|r<<10|i>>13)+(i&4096?1:0)}function br(e,t={}){let n=performance.now(),r=hr(t.detailSeed??e.seed,t.detailSize??1024),i=r.layers.map(e=>gr(e,r.size)),a=gr(r.noise,r.noiseSize),o=performance.now()-n,s=e.height,c=s.res,l=s.size/(c-1),u=new Uint16Array(c*c*4),d=s.heights,f=1/(2*l);for(let e=0;e<c;e++){let t=e>0?e-1:e,n=e<c-1?e+1:e,r=n-t===2?f:f*2;for(let i=0;i<c;i++){let a=i>0?i-1:i,o=i<c-1?i+1:i,s=o-a===2?f:f*2,l=(e*c+i)*4;u[l]=yr((d[e*c+o]-d[e*c+a])*s),u[l+1]=yr((d[n*c+i]-d[t*c+i])*r),u[l+2]=yr(d[e*c+i]),u[l+3]=15360}}let p=e.masks,m=p.res,h=new Uint8Array(m*m*4),g=new Uint8Array(m*m*4),_=new Uint8Array(m*m*4);for(let e=0;e<m*m;e++)h[e*4]=p.flower[e],h[e*4+1]=p.soil[e],h[e*4+2]=p.rock[e],h[e*4+3]=p.scree[e],g[e*4]=p.wet[e],g[e*4+1]=p.ao[e],g[e*4+2]=p.cavity[e],g[e*4+3]=p.track[e],_[e*4]=p.grassLong[e],_[e*4+1]=p.dry[e],_[e*4+2]=p.flowerHue[e],_[e*4+3]=p.clover[e];let v=e.stream,y=new Uint16Array(v.n*4);for(let e=0;e<v.n*4;e++)y[e]=yr(v.data[e]);return{detailSize:r.size,detailMips:i,noiseSize:r.noiseSize,noiseMips:a,heightRes:c,heightSlope:u,maskRes:m,maskA:h,maskB:g,maskC:_,streamN:v.n,stream:y,detailMs:o,ms:performance.now()-n}}function xr(e,t){let n=`@group(${e})`,r=e=>Number.isInteger(e)?e.toFixed(1):String(e),i=e=>`vec3f(${e.map(r).join(`, `)})`;return`
struct TerrainU {
  size: f32, invSize: f32, convRes: f32, convCell: f32,
  pixelAngle: f32, wetness: f32, tick: f32, glow: f32,
  team0: vec4f, team1: vec4f,
  eye: vec4f,          // camera position, w = 1 when set
  stream: vec4f,       // stream profile: sMin, 1 / (step * n), step
}
${n} @binding(0) var<uniform> terU: TerrainU;
${n} @binding(1) var terHeightN: texture_2d<f32>;      // rg = dh/dx, dh/dz, b = height, a = unused
${n} @binding(2) var terMaskA: texture_2d<f32>;        // flower, soil, rock, scree
${n} @binding(3) var terMaskB: texture_2d<f32>;        // wet, ao, cavity, track
${n} @binding(4) var terDetailTex: texture_2d_array<f32>;
${n} @binding(5) var terNoiseTex: texture_2d<f32>;
${n} @binding(6) var terConv: texture_2d<f32>;         // rg = margin per team (metres behind the front)
${n} @binding(7) var terConvOwner: texture_2d<u32>;    // r, g = owning source slot per team, b = nearest forecourt
${n} @binding(8) var terConvSrc: texture_2d<f32>;      // 2 texels per source slot
${n} @binding(9) var terSampClamp: sampler;
${n} @binding(10) var terSampRepeat: sampler;
${n} @binding(11) var terMaskC: texture_2d<f32>;       // grass long, dry, flower hue, clover
${n} @binding(12) var terStream: texture_2d<f32>;      // along the stream: centre offset, half-width, water level, riffle

const TER_GRASS_SHORT = ${i(tr.short)};
const TER_GRASS_LONG = ${i(tr.long)};
const TER_GRASS_DRY = ${i(tr.dry)};
const TER_CLOVER = ${i(tr.clover)};
const TER_THATCH = ${i(tr.thatch)};
const TER_FLOWER0 = ${i(tr.flowers[0])};
const TER_FLOWER1 = ${i(tr.flowers[1])};
const TER_FLOWER2 = ${i(tr.flowers[2])};

/** The race's light: ice cyan, linear. */
const TER_LIT = vec3f(0.21, 0.76, 1.0);
${pt}
const TER_GAP = ${r(fn)};

fn terHash2(p: vec2i) -> vec2f {
  let q = bitcast<vec2u>(p) * vec2u(1597334673u, 3812015801u);
  var n = (q.x ^ q.y) * 1597334673u;
  n = (n ^ (n >> 15u)) * 2246822519u;
  let m = (n ^ (n >> 13u)) * 3266489917u;
  return vec2f(f32(n >> 8u), f32(m >> 8u)) / 16777216.0;
}
fn terSat(x: f32) -> f32 { return clamp(x, 0.0, 1.0); }
/** Anti-aliased step: 1 where d > 0, with a one-pixel ramp. */
fn terAA(d: f32, px: f32) -> f32 { return terSat(d / max(px, 1e-5) + 0.5); }
/** Coverage of a line of half-width w at distance d from its centre; fades correctly when thinner than a pixel. */
fn terLine(d: f32, w: f32, px: f32) -> f32 {
  let e = max(px, 1e-5);
  return terSat((w - abs(d)) / e + 0.5) * min(1.0, 2.0 * w / e + 0.35);
}
fn terDetail(layer: i32, p: vec2f, tile: f32, px: f32) -> vec4f {
  let lod = log2(max(px * ${r(t.detailSize)} / tile, 1e-4)) + 0.35;
  return textureSampleLevel(terDetailTex, terSampRepeat, p / tile, layer, lod);
}
fn terNoise(p: vec2f, tile: f32, px: f32) -> vec4f {
  let lod = log2(max(px * ${r(t.noiseSize)} / tile, 1e-4)) + 0.25;
  return textureSampleLevel(terNoiseTex, terSampRepeat, p / tile, lod);
}

// ---------------------------------------------------------------- conversion field
fn terConvMargins(p: vec2f) -> vec2f {
  let mx = terU.convRes - 1.0;
  let fc = clamp((p + 0.5 * terU.size) / terU.convCell - 0.5, vec2f(0.0), vec2f(mx));
  let i0 = min(vec2i(fc), vec2i(i32(mx) - 1));
  let t = fc - vec2f(i0);
  let a = textureLoad(terConv, i0, 0).rg;
  let b = textureLoad(terConv, i0 + vec2i(1, 0), 0).rg;
  let c = textureLoad(terConv, i0 + vec2i(0, 1), 0).rg;
  let d = textureLoad(terConv, i0 + vec2i(1, 1), 0).rg;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}
/** (effective margin, team index). Rival margins push each other back, leaving a TER_GAP wide strip between plazas. */
fn terConvResolve(m: vec2f) -> vec2f {
  let e0 = m.x - max(0.0, m.y + TER_GAP);
  let e1 = m.y - max(0.0, m.x + TER_GAP);
  return vec2f(max(e0, e1), select(1.0, 0.0, e0 >= e1));
}
fn terConvAt(p: vec2f) -> f32 { return terConvResolve(terConvMargins(p)).x; }

// ---------------------------------------------------------------- paving layout
struct TerSlab {
  c: vec2f,      // centre (world xz)
  hs: vec2f,     // half size in the slab's own frame
  l: vec2f,      // position in the slab's own frame
  h: vec2f,      // two random numbers
  en: vec2f,     // world direction towards the nearest edge
  d: f32,        // distance to the nearest edge
  kind: f32,     // 0 pavement slab, 1 kerb stone, 2 asphalt
  sd: f32,       // signed distance to the asphalt (negative on it)
}
fn terRect(p: vec2f, mn: vec2f, mx: vec2f, kind: f32) -> TerSlab {
  var s: TerSlab;
  s.c = 0.5 * (mn + mx); s.hs = 0.5 * (mx - mn); s.l = p - s.c;
  let q = s.hs - abs(s.l);
  if (q.x < q.y) { s.d = q.x; s.en = vec2f(sign(s.l.x), 0.0); } else { s.d = q.y; s.en = vec2f(0.0, sign(s.l.y)); }
  s.h = terHash2(vec2i(floor(mn * 8.0 + 0.5)) + vec2i(i32(kind) * 131, 17));
  s.kind = kind;
  return s;
}
/** Precast pavement slabs: patches of 11.6 m, each laid in staggered rows one way or the other. */
fn terPavement(p: vec2f) -> TerSlab {
  let L = 11.6;
  let bi = floor(p / L); let o = bi * L;
  var q = p - o;
  let bh = terHash2(vec2i(bi) + vec2i(91, 37));
  let rot = bh.x < 0.5;
  if (rot) { q = q.yx; }
  let rows = 6.0; let rh = L / rows;
  let r = min(floor(q.y / rh), rows - 1.0);
  let W = L / 3.0;
  let rr = terHash2(vec2i(i32(r) + 3, i32(bi.x) * 7 + i32(bi.y) * 13));
  let shift = W * (select(0.0, 0.5, (i32(r) & 1) == 1) + 0.16 * (rr.x - 0.5));
  let c = floor((q.x + shift) / W);
  var x0 = c * W - shift; var x1 = x0 + W;
  let ch = terHash2(vec2i(i32(c) + i32(bi.x) * 31 + 5, i32(r) + i32(bi.y) * 57 + 11));
  if (ch.x < 0.4) { let sp = x0 + W * (0.36 + 0.28 * ch.y); if (q.x < sp) { x1 = sp; } else { x0 = sp; } }
  x0 = max(x0, 0.0); x1 = min(x1, L);
  var mn = vec2f(x0, r * rh); var mx = vec2f(x1, (r + 1.0) * rh);
  if (rot) { mn = mn.yx; mx = mx.yx; }
  var s = terRect(p, o + mn, o + mx, 0.0);
  if (rot) { s.l = s.l.yx; s.hs = s.hs.yx; }
  return s;
}
/** The city ground at p: asphalt, the kerb along it, pavement. lot = signed distance to the nearest building's lot. */
fn terCity(p: vec2f, lot: f32) -> TerSlab {
  let o = strOffset(p);
  let sd = strDist(o, lot);
  if (sd < 0.0) {
    // rolled in lengths of 2.4 m (only the laying shows them)
    var s = terRect(p, floor(p / 2.4) * 2.4, floor(p / 2.4) * 2.4 + 2.4, 2.0);
    s.sd = sd;
    return s;
  }
  if (sd < STR_KERB) {
    // kerb stones, 1.2 m long, cut square to the axis they run along
    let e = 0.05;
    let g = normalize(vec2f(strDist(strOffset(p + vec2f(e, 0.0)), lot) - sd, strDist(strOffset(p + vec2f(0.0, e)), lot) - sd) + vec2f(1e-6));
    let along = select(p.x, p.y, abs(g.x) > abs(g.y));
    let k = floor(along / 1.2);
    let u = along - (k + 0.5) * 1.2;
    var s: TerSlab;
    s.c = p - g * (sd - 0.5 * STR_KERB) - select(vec2f(u, 0.0), vec2f(0.0, u), abs(g.x) > abs(g.y));
    s.hs = vec2f(0.6, 0.5 * STR_KERB); s.l = vec2f(u, sd - 0.5 * STR_KERB);
    let da = 0.6 - abs(u); let dc = min(sd, STR_KERB - sd);
    s.d = min(da, dc); s.en = select(g * sign(s.l.y), select(vec2f(sign(u), 0.0), vec2f(0.0, sign(u)), abs(g.x) > abs(g.y)), da < dc);
    s.h = terHash2(vec2i(i32(k), i32(floor(select(p.y, p.x, abs(g.x) > abs(g.y)) / 3.0))));
    s.kind = 1.0; s.sd = sd;
    return s;
  }
  var s = terPavement(p);
  if (sd - STR_KERB < s.d) { s.d = sd - STR_KERB; }
  s.sd = sd;
  return s;
}

struct TerLayer { albedo: vec3f, rough: f32, metal: f32, emis: vec3f, dn: vec2f, ao: f32, dy: f32, flat: f32 }

/** Paint on the asphalt: (coverage, lit). Lane dashes, stop lines and crossings where two streets meet. */
fn terRoadPaint(p: vec2f, px: f32) -> vec2f {
  let o = strOffset(p);
  // the street this point lies on: along runs with it, across is measured from its centreline
  let alongZ = abs(o.x) < abs(o.y);
  let across = select(o.y, o.x, alongZ);
  let toX = select(abs(o.x), abs(o.y), alongZ);            // distance along the street to the crossing's centre
  let along = select(p.x, p.y, alongZ);
  var c = 0.0; var lit = 0.0;
  let j = toX - STR_H;
  if (j > 0.0) {
    // crossing: broad bars
    let zeb = terAA(j - 1.0, px) * terAA(3.5 - j, px);
    let bar = abs(fract(across / 1.0 + 0.5) - 0.5);
    c = zeb * terAA(bar - 0.26, px) * terAA(STR_H - 0.45 - abs(across), px);
    // stop line on the lane that arrives at the crossing
    c = max(c, terLine(j - 4.4, 0.13, px) * terAA(STR_H - 0.45 - abs(across), px) * step(0.12, across * select(sign(o.x), -sign(o.y), alongZ)));
    // lane dashes and the studs between them
    if (j > 5.4) {
      let u = abs(fract(along / 4.8) - 0.5) * 4.8;
      c = max(c, terLine(across, 0.055, px) * terAA(1.1 - u, px));
      let st = length(vec2f(across, 2.4 - u));
      lit = terAA(0.05 - st, px) * min(1.0, 0.05 / max(px, 1e-4) + 0.25);
    }
    // a thin line along the gutter
    c = max(c, 0.7 * terLine(abs(across) - (STR_H - 0.32), 0.035, px) * step(4.4, j));
  }
  return vec2f(c, lit);
}

/** Shade the city ground: pavement slab, kerb or asphalt. wet in 0..1. */
fn terShadeSlab(s: TerSlab, p: vec2f, px: f32, wet: f32, team: vec3f, time: f32, pulse: f32) -> TerLayer {
  var o: TerLayer;
  let lit = TER_LIT * terU.glow;
  let road = s.kind == 2.0;
  let kerb = s.kind == 1.0;
  let grain = terNoise(p + s.h.yx * select(31.0, 0.0, road), 5.3, px);
  let speck = terNoise(p, 0.43, px);
  let fine = terNoise(p, 0.13, px);
  var alb: vec3f; var rough: f32; var metal = 0.0; var ao = 1.0; var emis = vec3f(0.0);
  var dn: vec2f; var joint = 0.0; var bevel = 0.0;
  if (road) {
    // ---- asphalt: aggregate, two worn wheel tracks a lane, sealed patches and hairline cracks
    let so = strOffset(p);
    let across = select(so.y, so.x, abs(so.x) < abs(so.y));
    let agg = terDetail(1, p * 1.7, ${r(ar[1])}, px);
    let broad = terNoise(p + 5.0, 17.0, px);
    let track = exp(-pow((abs(abs(across) - 1.75) - 0.72) * 3.2, 2.0)) * (0.55 + 0.45 * grain.g);
    alb = vec3f(0.0165, 0.0178, 0.0205) * (0.78 + 0.5 * broad.r) * (0.75 + 0.5 * speck.r);
    alb += vec3f(0.030, 0.031, 0.034) * smoothstep(0.62, 0.8, fine.r) * (1.0 - smoothstep(0.004, 0.02, px));
    alb = mix(alb, alb * 1.28, track);
    rough = 0.78 - 0.22 * track + 0.12 * (grain.a - 0.5);
    dn = (agg.rg * 2.0 - 1.0) * 0.30 * (1.0 - 0.5 * track);
    // patches: cut out and filled again, darker, their edges sealed with tar
    let pc = floor(p / 6.4); let ph = terHash2(vec2i(pc) + vec2i(411, 77)); let ph2 = terHash2(vec2i(pc) + vec2i(13, 905));
    if (ph.x < 0.34) {
      let q = vec2f(0.5 + 1.3 * ph2.x, 0.5 + 0.9 * ph2.y) - abs(p - (pc + 0.3 + 0.4 * vec2f(ph.y, ph2.x)) * 6.4);
      let pd = min(q.x, q.y);
      let inP = terAA(pd, px);
      alb = mix(alb, vec3f(0.0105, 0.0112, 0.0128) * (0.8 + 0.4 * speck.r), inP * 0.8);
      let tar = terLine(pd, 0.03, px); alb = mix(alb, vec3f(0.005), tar); rough = mix(rough, 0.32, tar);
    }
    let cr = terNoise(p + 40.0, 11.0, px).a * 0.7 + terNoise(p, 2.9, px).b * 0.3;
    let crack = (1.0 - smoothstep(0.0, 0.006 + px * 0.05, abs(cr - 0.5))) * smoothstep(0.52, 0.7, broad.g) * (1.0 - smoothstep(0.01, 0.05, px));
    alb *= 1.0 - 0.7 * crack; ao *= 1.0 - 0.4 * crack;
    // manhole covers
    let mc = floor(p / 13.0); let mh = terHash2(vec2i(mc) + vec2i(77, 5));
    if (mh.x < 0.5) {
      let mp = (mc + 0.25 + 0.5 * mh) * 13.0; let mo = strOffset(mp);
      if (min(abs(mo.x), abs(mo.y)) < STR_H - 1.0) {
        let v = p - mp; let r = length(v);
        let disc = terAA(0.36 - r, px);
        let tread = max(terLine(abs(fract((v.x + v.y) / 0.09) - 0.5) * 0.09 - 0.022, 0.009, px), terLine(r - 0.29, 0.012, px)) * disc;
        alb = mix(alb, vec3f(0.10, 0.105, 0.11) * (0.6 + 0.6 * speck.g), disc); metal = disc; rough = mix(rough, 0.45, disc);
        dn = mix(dn, vec2f(0.0), disc); alb *= 1.0 - 0.45 * tread; ao *= 1.0 - 0.6 * terLine(r - 0.37, 0.016, px);
        alb = mix(alb, vec3f(0.006), terLine(r - 0.375, 0.014, px));
      }
    }
    // paint, scuffed off where the wheels run
    let pt = terRoadPaint(p, px);
    let worn = smoothstep(0.25, 0.62, 0.55 * speck.b + 0.45 * grain.r + 0.22 - 0.28 * track);
    let cov = pt.x * (0.25 + 0.75 * worn);
    alb = mix(alb, vec3f(0.30, 0.315, 0.33), cov * 0.85); rough = mix(rough, 0.55, cov);
    emis += lit * 7.0 * pt.y;
    alb = mix(alb, vec3f(0.02), pt.y);
    // the gutter: dirt and leaves against the kerb, a channel of standing water
    let gut = exp(s.sd * 3.2);
    alb = mix(alb, vec3f(0.012, 0.011, 0.010), 0.55 * gut * (1.0 - cov)); ao *= 1.0 - 0.45 * exp(s.sd * 14.0);
  } else {
    let jw = select(0.011, 0.006, kerb);
    joint = 1.0 - terAA(s.d - jw, px);
    bevel = (1.0 - smoothstep(jw, jw + 0.04, s.d)) * (1.0 - joint);
    let cleft = terDetail(2, p * 0.55 + s.h * 7.0, ${r(ar[2])}, px);
    let tone = 0.74 + 0.42 * s.h.x * s.h.x + 0.24 * (grain.r - 0.5);
    alb = vec3f(0.040, 0.0425, 0.0475) * tone * (0.84 + 0.32 * speck.g);
    if (kerb) { alb *= 1.55; }
    rough = mix(0.34, 0.56, s.h.x) + 0.16 * (grain.a - 0.5) + 0.1 * (speck.r - 0.5);
    dn = (cleft.rg * 2.0 - 1.0) * 0.06 + (s.h - 0.5) * 0.02;
    if (!kerb && s.h.y < 0.045) {
      // utility covers let into the pavement: gunmetal, some slotted
      let br = terDetail(4, select(p, p.yx, s.h.x < 0.5), ${r(ar[4])}, px);
      let fr = terAA(min(s.hs.x - abs(s.l.x), s.hs.y - abs(s.l.y)) - 0.12, px);
      alb = mix(alb, vec3f(0.115, 0.12, 0.128) * (0.8 + 0.3 * br.a), fr); metal = fr; rough = mix(rough, 0.42 + 0.25 * br.a, fr);
      let pitch = 0.085; let sl = abs(fract(s.l.x / pitch + 0.5) - 0.5) * pitch;
      let slot = terLine(sl, 0.014, px) * fr * step(s.h.x, 0.6) * step(s.hs.x, 1.6);
      alb *= 1.0 - 0.9 * slot; ao *= 1.0 - 0.7 * slot;
    }
    if (kerb) {
      // the lit seam on the pavement side of the kerb: cut in lengths, some dead, light running along it
      let seg = terHash2(vec2i(floor(s.c / 7.3)) + vec2i(5, 61));
      let on = step(0.2, seg.x);
      let line = terLine(s.sd - (STR_KERB - 0.03), 0.014, px);
      emis = lit * (3.4 + 7.0 * pulse) * line * on + lit * (0.16 + 0.3 * pulse) * exp(-(STR_KERB - s.sd) * 14.0) * on;
      alb = mix(alb, vec3f(0.02), line);
      ao *= 1.0 - 0.35 * exp(-s.sd * 30.0);
      dn += s.en * smoothstep(0.09, 0.0, s.sd) * 0.5;
    }
  }
  // ---- water: a film on everything, standing water in the hollows, the wheel tracks and the gutter
  let pudN = terNoise(p, 7.3, px).g * 0.65 + terNoise(p + 11.0, 2.1, px).r * 0.35;   // world-space, so puddles cross joints
  let low = select(0.0, 0.10 + 0.20 * exp(s.sd * 1.6), road);
  let pud = smoothstep(0.56, 0.68, pudN + select(0.07, 0.14, road) * wet + low) * wet * wet * (1.0 - metal * 0.5) * select(1.0, 0.25, kerb);
  rough = mix(rough, rough * 0.36 + 0.02, wet);
  rough = mix(rough, select(0.09, 0.05, road), pud);
  dn *= 1.0 - 0.88 * pud;
  alb *= 1.0 - 0.3 * wet;
  if (!road) {
    // dirt along the joints, tide marks where rain dried
    let grime = exp(-s.d * 9.0) * (0.3 + 0.7 * grain.b) * (1.0 - metal * 0.5);
    alb = mix(alb, vec3f(0.017, 0.016, 0.015), grime * 0.45); rough += grime * 0.2;
    let tide = terNoise(p + s.h * 17.0, 3.7, px);
    let ring = (1.0 - smoothstep(0.0, 0.025, abs(tide.g - 0.55))) * (1.0 - smoothstep(0.004, 0.03, px)) * (1.0 - metal);
    alb *= 1.0 + 0.16 * ring; rough += 0.07 * ring;
    dn += s.en * bevel * 0.55;
    alb = mix(alb, vec3f(0.008, 0.008, 0.009), joint);
    rough = mix(rough, 0.6 - 0.45 * wet, joint);
    metal *= 1.0 - joint;
    ao *= 1.0 - 0.55 * joint - 0.12 * bevel;
    emis *= 1.0 - joint;
  }
  o.albedo = alb; o.rough = clamp(rough, 0.03, 1.0); o.metal = metal; o.emis = emis; o.dn = dn; o.ao = ao;
  return o;
}

// ---------------------------------------------------------------- natural valley
fn terFlowerCol(h: f32) -> vec3f {
  let t = terSat(h);
  if (t < 0.5) { return mix(TER_FLOWER0, TER_FLOWER1, terSat((t * 2.0 - 0.3) / 0.4)); }
  return mix(TER_FLOWER1, TER_FLOWER2, terSat(((t - 0.5) * 2.0 - 0.3) / 0.4));
}
/** Vertical joints in one rock bed along face coordinate u: (metres to the nearest joint, block hash, side). */
fn terJoint(u: f32, bi: f32, bh: vec2f, bth: f32) -> vec3f {
  let w = (1.3 + 2.4 * bh.x) * (0.6 + 0.4 * bth);
  let uu = u / w + bh.y * 7.0;
  let ci = floor(uu); let cf = uu - ci;
  let hh = terHash2(vec2i(i32(ci), i32(bi) * 31 + 5));
  return vec3f(min(cf, 1.0 - cf) * w, hh.x, sign(cf - 0.5));
}

fn terNatural(p: vec2f, y: f32, n0: vec3f, mA: vec4f, mB: vec4f, mC: vec4f, px: f32, time: f32, wetG: f32, par: vec2f) -> TerLayer {
  var o: TerLayer;
  let nL = terNoise(p, 41.0, px);
  let nM = terNoise(vec2f(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6), 9.7, px);
  let nS = terNoise(p + 3.7, 2.3, px);
  let nF = terNoise(p * 1.0 + 9.1, 0.83, px);

  // ---- stream frame: ss runs along the stream, cs is the signed distance from its centreline
  let ss = (p.x - p.y) * 0.70710678; let sc = (p.x + p.y) * 0.70710678;
  let sp = textureSampleLevel(terStream, terSampClamp, vec2f((ss - terU.stream.x) * terU.stream.y + 0.5 * terU.stream.z * terU.stream.y, 0.5), 0.0);
  let cs = sc - sp.r; let wl = sp.b; let rif = sp.a;
  let nearStream = 1.0 - smoothstep(1.2, 2.6, abs(cs) - sp.g);
  let above = y - wl;                                         // metres above the water surface

  // ---- biome weights; fine noise breaks the mask edges, grass spills over the lip of the cliffs
  let lip = smoothstep(0.5, 0.85, n0.y) * 0.35 * (0.3 + nS.b);
  let face = smoothstep(0.42, 0.6, 1.0 - n0.y + (nS.r - 0.5) * 0.08) * (1.0 - smoothstep(0.5, 2.5, 3.0 - abs(cs) + sp.g) );
  let wRock = max(smoothstep(0.36, 0.62, mA.b + (nS.r - 0.5) * 0.3 - lip), face * smoothstep(0.02, 0.12, mA.b + mA.a));
  let wScree = smoothstep(0.3, 0.66, mA.a + (nS.g - 0.5) * 0.45) * (1.0 - wRock);
  // tracks: rebuilt from a distance field so the edge is as sharp as the blades that fringe it
  let tD = (1.0 - mB.a) * ${r(4)};
  let tE = tD + (nS.r - 0.5) * 0.5 + (nM.b - 0.5) * 0.45 + (nF.r - 0.5) * 0.22;
  let tuft = smoothstep(0.52, 0.7, nF.a * 0.55 + nS.b * 0.5);
  var trackW = (1.0 - smoothstep(1.3, 1.62, tE)) * step(0.004, mB.a);
  trackW *= 1.0 - tuft * max((1.0 - smoothstep(0.12, 0.42, tD + (nF.g - 0.5) * 0.2)) * 0.85, smoothstep(0.85, 1.4, tE));   // grass crown and encroaching tufts
  let soilM = smoothstep(0.34, 0.62, mA.g + (nS.a - 0.5) * 0.5 + (nM.g - 0.5) * 0.25);
  let wSoil = max(soilM, trackW) * (1.0 - wRock) * (1.0 - wScree);
  let wGrass = (1.0 - wRock) * (1.0 - wScree) * (1.0 - wSoil);

  var alb = vec3f(0.0); var rough = 0.0; var dn = vec2f(0.0); var ao = 0.0; var dy = 0.0;

  // ---- meadow: long dark grass / short bleached turf / clover / flower drifts, then two layers of blades
  if (wGrass > 0.004) {
    let lng = terSat(mC.r + (nM.r - 0.5) * 0.45 + (nS.g - 0.5) * 0.25);
    let dry = terSat(mC.g * 0.95 + (nM.a - 0.5) * 0.4);
    let clv = smoothstep(0.35, 0.6, mC.a + (nS.a - 0.5) * 0.5);
    var c = mix(TER_GRASS_SHORT, TER_GRASS_LONG, lng);
    c = mix(c, TER_GRASS_DRY, dry * 0.75);
    // long warm streaks: wind-combed, sun-bleached bands running across the meadow
    let sq = vec2f(p.x * 0.94 + p.y * 0.34, (p.y * 0.94 - p.x * 0.34) * 5.5);
    let streak = terNoise(sq, 47.0, px);
    c = mix(c, c * vec3f(1.4, 1.22, 0.78), smoothstep(0.5, 0.78, streak.r * 0.7 + streak.a * 0.4) * 0.5 * (1.0 - lng * 0.6));
    c = mix(c, TER_CLOVER, clv * 0.5);
    c = mix(c, c * vec3f(0.62, 0.74, 0.7), smoothstep(0.03, 0.5, mB.r));          // damp, darker sward by the stream
    c *= 0.82 + 0.36 * nS.r;                                                      // clump-scale mottling
    c *= 0.86 + 0.28 * nL.r;                                                      // broad drifts of tone
    // blades: a low layer of turf and thatch, and a layer of tall blades that slides over it with the view
    let T0 = ${r(ar[0])};
    let lo = terDetail(0, p, T0, px);
    let q = vec2f(p.x * 0.731 - p.y * 0.682, p.x * 0.682 + p.y * 0.731);
    let par2 = vec2f(par.x * 0.731 - par.y * 0.682, par.x * 0.682 + par.y * 0.731);
    let hTop = mix(0.03, 0.12, lng) * (1.0 - 0.4 * dry);
    let T1 = T0 * 1.45;
    let qt = q + 5.3 + par2 * hTop;
    let hi = terDetail(0, qt, T1, px);
    let th = mix(0.62, 0.34, lng);
    let cov = smoothstep(th, th + 0.12, hi.b);
    let sh = terDetail(0, qt + vec2f(0.028, 0.017) * (1.0 + 2.5 * lng), T1, px).b;         // tall blades shade the turf beside them
    let shade = smoothstep(th - 0.04, th + 0.2, sh);
    let lowC = mix(TER_THATCH, c * (0.5 + 0.8 * lo.a), smoothstep(0.03, 0.2, lo.a)) * (0.4 + 0.5 * lo.b) * (1.0 - 0.5 * shade);
    let tip = mix(vec3f(1.0), vec3f(1.25, 1.13, 0.7), smoothstep(0.6, 1.0, hi.b) * (0.35 + 0.45 * dry));
    let topC = c * (0.7 + 0.75 * hi.a) * tip * (0.68 + 0.5 * hi.b);
    var ga = mix(lowC, topC, cov);
    // far away the blades merge into their mean colour: no speckle from command height
    let farG = smoothstep(0.006, 0.03, px);
    ga = mix(ga, c * mix(0.62, 0.9, lng * 0.5 + 0.3), farG * 0.8);
    let n1 = hi.rg * 2.0 - 1.0;
    let gn = mix(lo.rg * 2.0 - 1.0, vec2f(n1.x * 0.731 + n1.y * 0.682, -n1.x * 0.682 + n1.y * 0.731), cov);
    var gao = mix((0.42 + 0.4 * lo.b) * (1.0 - 0.35 * shade), 0.78 + 0.22 * hi.b, cov);
    // clover leaves, close up
    if (clv > 0.01 && px < 0.006) {
      let pc = p - par * hTop * 0.4;
      let cc = 0.042; let ci = floor(pc / cc); let ch = terHash2(vec2i(ci) + vec2i(911, 37));
      let cd = length(pc - (ci + 0.25 + 0.5 * ch) * cc);
      let leaf = terAA(cc * 0.4 - cd, px) * step(ch.x, clv * 0.75) * (1.0 - smoothstep(0.003, 0.006, px));
      ga = mix(ga, TER_CLOVER * (0.9 + 1.5 * ch.y) + vec3f(0.03, 0.05, 0.02) * terLine(cd - cc * 0.2, 0.004, px), leaf);
      gao = mix(gao, 0.9, leaf);
    }
    // wildflowers: single blooms close up, a soft wash of the drift's colour from afar
    let fl = mA.r;
    if (fl > 0.01) {
      let cz = 0.10;
      let pf = p - par * hTop * 1.15;                                                 // blooms sit at blade-top height
      let fc = floor(pf / cz);
      let fh = terHash2(vec2i(fc));
      let fh2 = terHash2(vec2i(fc) + vec2i(57, 113));
      let on = step(fh.x, fl * (0.12 + 0.3 * smoothstep(0.35, 0.65, nS.b)));
      let fr = 0.014 + 0.016 * fh2.x;
      let fv = pf - (fc + 0.22 + 0.56 * fh2) * cz;
      let fd = length(fv);
      let pet = 0.78 + 0.22 * cos(5.0 * atan2(fv.y, fv.x) + fh.y * 6.28);
      let fcol = terFlowerCol(mC.b + (fh.y - 0.5) * 0.55);
      let near = terAA(fr * pet - fd, px) * on;
      let core = terAA(fr * 0.3 - fd, px) * on;
      let lodF = smoothstep(0.004, 0.012, px);
      ga = mix(ga, mix(fcol, vec3f(0.85, 0.6, 0.07), core), near * (1.0 - lodF));
      // from further off, clusters of blooms read as soft dots; from command height, as a faint wash of the drift's colour
      let cz2 = 0.31;
      let pw = p + (nF.rg - 0.5) * 0.12;                                   // break the cell grid
      let gc2 = floor(pw / cz2);
      let gh = terHash2(vec2i(gc2) + vec2i(7, 301));
      let gh2 = terHash2(vec2i(gc2) + vec2i(193, 11));
      let gd = length(pw - (gc2 + 0.15 + 0.7 * gh2) * cz2);
      let gr = 0.032 + 0.07 * gh.y * gh.y;
      let dens = fl * (0.25 + 0.75 * smoothstep(0.35, 0.65, nS.b));        // blooms gather in loose knots
      let clump = (1.0 - smoothstep(gr * 0.4, gr + px * 0.7, gd)) * step(gh.x, dens * 0.6) * min(1.0, 2.2 * gr / max(px, 1e-4));
      let ccol = terFlowerCol(mC.b + (gh.y - 0.5) * 0.7);
      let lodC = lodF * (1.0 - smoothstep(0.035, 0.1, px));
      ga = mix(ga, ccol * 0.8, clump * lodC * 0.85);
      let wash = terFlowerCol(max(mC.b, 0.42));                           // white blooms vanish first; pink and violet carry
      ga = mix(ga, wash * 0.5 + ga * 0.6, fl * 0.2 * smoothstep(0.02, 0.07, px) * (1.0 - 0.6 * smoothstep(0.08, 0.2, px)));
    }
    alb += wGrass * ga; rough += wGrass * 0.84; dn += wGrass * gn * 0.7; ao += wGrass * gao;
  }
  // ---- soil, scuffs and the worn tracks
  if (wSoil > 0.004) {
    let sd = terDetail(1, p, ${r(ar[1])}, px);
    var c = mix(vec3f(0.115, 0.070, 0.040), vec3f(0.225, 0.145, 0.082), smoothstep(0.3, 0.75, nM.r * 0.6 + nL.a * 0.4));
    // track: pale compacted crown and shoulders, two darker ruts, warm reddish tan
    let tk = trackW / max(max(soilM, trackW), 1e-3);
    let tR = tD + (nS.g - 0.5) * 0.2;
    let rut = (1.0 - smoothstep(0.1, 0.3, abs(tR - 0.78))) * tk;
    var tc = vec3f(0.36, 0.225, 0.13) * (0.82 + 0.36 * nM.r);
    tc = mix(tc, tc * vec3f(0.6, 0.57, 0.55), rut);
    tc = mix(tc, c, smoothstep(0.9, 1.5, tE) * 0.6);                   // shoulders grade into ordinary earth
    c = mix(c, tc, tk);
    c *= 0.66 + 0.56 * sd.b;
    c = mix(c, vec3f(0.22, 0.20, 0.18) * (0.6 + 0.6 * sd.b), sd.a * mix(0.6, 0.85, tk * (1.0 - rut)));   // pebbles
    let pud = smoothstep(0.5, 0.75, nS.b + nM.g * 0.4) * rut * wetG;   // puddled ruts when it is wet
    c *= 1.0 - 0.45 * wetG * (0.5 + 0.5 * tk);
    let r = mix(mix(0.9, 0.8, rut), 0.5, wetG * 0.8);
    alb += wSoil * mix(c, c * 0.55, pud); rough += wSoil * mix(r, 0.05, pud);
    dn += wSoil * (sd.rg * 2.0 - 1.0) * mix(0.65, 0.35, rut) * (1.0 - pud); ao += wSoil * (0.7 + 0.3 * sd.b) * (1.0 - 0.25 * rut);
  }
  // ---- rock: bedded, jointed stone. Beds are STRATA_M thick (the heightfield is terraced to match).
  if (wRock > 0.004) {
    let bw0 = pow(abs(n0), vec3f(4.0)); let bw = bw0 / (bw0.x + bw0.y + bw0.z);
    let T = ${r(ar[2]*1.6)};
    let top = terDetail(2, p, T, px);
    var pn = (top.rg * 2.0 - 1.0) * bw.y;
    var rt = top * bw.y;
    if (bw.x > 0.03) { let sx = terDetail(2, vec2f(p.y, y), T, px); rt += sx * bw.x; pn += vec2f(0.0, sx.r * 2.0 - 1.0) * bw.x; }
    if (bw.z > 0.03) { let sz = terDetail(2, vec2f(p.x, y), T, px); rt += sz * bw.z; pn += vec2f(sz.r * 2.0 - 1.0, 0.0) * bw.z; }
    // close up, a finer copy of the stone adds grain and small fractures the big tile cannot resolve
    let fineW = 1.0 - smoothstep(0.004, 0.014, px);
    if (fineW > 0.0) {
      let TF = 1.7;
      let f0 = terDetail(2, p + 3.1, TF, px);
      var fr = f0 * bw.y;
      var fn2 = (f0.rg * 2.0 - 1.0) * bw.y;
      if (bw.x > 0.03) { let fx = terDetail(2, vec2f(p.y, y) + 1.3, TF, px); fr += fx * bw.x; fn2 += vec2f(0.0, fx.r * 2.0 - 1.0) * bw.x; }
      if (bw.z > 0.03) { let fz = terDetail(2, vec2f(p.x, y) + 7.9, TF, px); fr += fz * bw.z; fn2 += vec2f(fz.r * 2.0 - 1.0, 0.0) * bw.z; }
      rt = vec4f(rt.rg, rt.b * mix(1.0, 0.55 + 0.9 * fr.b, fineW), max(rt.a, fr.a * 0.6 * fineW));
      pn += fn2 * 0.95 * fineW;
    }
    // beds and joints: beds 2, 1, 2 units thick in a 5-unit cycle, dipping towards the stream (the heightfield is
    // terraced by the same rule); each bed is broken into blocks by joints, and both are chamfered into the normal
    let steep = smoothstep(0.22, 0.55, 1.0 - n0.y);
    let sy = (y + ${r(Tn)} * abs(sc)) / ${r(wn)} + (nM.r - 0.5) * 0.22 + (nL.g - 0.5) * 0.5;
    let b0 = floor(sy); let bm5 = b0 - 5.0 * floor(b0 / 5.0);
    let bi = select(b0, b0 - 1.0, bm5 == 1.0 || bm5 == 4.0);
    let bth = select(2.0, 1.0, bm5 == 2.0);
    let bt = (sy - bi) / bth;                                             // 0 at the bed's base, 1 at its top
    let bedM = bth * ${r(wn)};
    let bh = terHash2(vec2i(i32(bi), 77));
    let ax = smoothstep(0.35, 0.65, bw.x / (bw.x + bw.z + 1e-4));        // 1: face looks along x, so it runs along z
    let lean = (bt - 0.5) * (bh.y - 0.5) * 0.9 + (nS.a - 0.5) * 0.5 + (nF.a - 0.5) * 0.12;
    let jz = terJoint(p.y + lean, bi, bh, bth);
    let jx = terJoint(p.x + lean, bi, bh.yx, bth);
    let jd = mix(jx.x, jz.x, ax); let jh = mix(jx.y, jz.y, ax);
    let seen = 1.0 - smoothstep(0.1, 0.6, px);                           // the block pattern melts away in the far distance
    let jw = 0.02 + px * 0.7;
    let ragged = 0.45 + 0.55 * smoothstep(0.3, 0.6, nS.b);              // joints and bedding planes open and close along their length
    let jm = (1.0 - smoothstep(jw * 0.5, jw * 1.8, jd)) * steep * seen * ragged;
    let bedD = min(bt, 1.0 - bt) * bedM;
    let bm = (1.0 - smoothstep(jw * 0.5, jw * 2.0, bedD)) * steep * seen * (1.0 - 0.6 * ragged + 0.3);
    let cham = (1.0 - smoothstep(0.0, 0.14 + px, jd)) * steep * seen;
    let tang = mix(vec2f(jx.z, 0.0), vec2f(0.0, jz.z), ax);
    pn = pn * 0.6 + tang * cham * 0.6 + (vec2f(jh, bh.y) - 0.5) * 0.34 * steep * seen;        // chamfers, and each block faces its own way
    let upE = 1.0 - smoothstep(0.0, 0.2 + px, (1.0 - bt) * bedM);        // top edge of the bed catches the sky
    let dnE = 1.0 - smoothstep(0.0, 0.16 + px, bt * bedM);               // its underside falls into shade
    dy = (upE * 0.9 - dnE * 0.9) * steep * seen;
    // cool grey limestone, bed by bed and block by block
    var c = mix(vec3f(0.215, 0.222, 0.228), vec3f(0.335, 0.335, 0.325), bh.x) * (0.84 + 0.32 * mix(0.5, jh, steep * seen));
    c *= 0.7 + 0.55 * rt.b;
    c *= 1.0 - 0.22 * rt.a;
    c *= 1.0 + 0.25 * upE * steep - 0.3 * dnE * steep;
    c *= 1.0 - 0.6 * max(jm, bm);
    let lam = fract(sy * 6.0 + nS.r * 1.5 + nF.g * 0.25);
    c *= 0.9 + 0.2 * smoothstep(0.3, 0.6, lam) * steep;                                  // thin laminae inside each bed
    dy += (smoothstep(0.0, 0.25, lam) - smoothstep(0.75, 1.0, lam) - 0.5 + 0.5) * 0.0 + (1.0 - smoothstep(0.0, 0.12, lam)) * 0.35 * steep * (1.0 - smoothstep(0.004, 0.03, px));
    // rain streaks down the faces
    let drip = terNoise(vec2f(mix(p.x, p.y, ax) * 1.0, y * 0.12), 3.1, px);
    c *= 1.0 - 0.2 * smoothstep(0.5, 0.75, drip.r) * steep;
    // lichen in pale grey-green and ochre; moss on ledges and tops
    let lich = smoothstep(0.5, 0.68, nS.g * 0.7 + nM.a * 0.3 + (nF.b - 0.5) * 0.3) * smoothstep(0.2, 0.75, n0.y + upE * 0.5);
    c = mix(c, vec3f(0.37, 0.39, 0.31) * (0.7 + 0.5 * rt.b), lich * 0.55);
    let ochre = smoothstep(0.76, 0.88, nS.a + (nF.r - 0.5) * 0.2) * smoothstep(0.2, 0.7, n0.y + 0.3);
    c = mix(c, vec3f(0.40, 0.27, 0.07), ochre * 0.45);
    let moss = smoothstep(0.5, 0.9, n0.y + upE * 0.45) * smoothstep(0.45, 0.7, nM.b * 0.5 + rt.a * 0.5 + (1.0 - mB.b) + upE * 0.25);
    c = mix(c, vec3f(0.05, 0.085, 0.024) * (0.7 + 0.6 * nF.a), moss * 0.75);
    c *= 1.0 - 0.3 * wetG;
    alb += wRock * c; rough += wRock * mix(0.82, 0.45, wetG);
    dn += wRock * pn; ao += wRock * (0.6 + 0.4 * rt.b) * (1.0 - 0.3 * rt.a) * (1.0 - 0.5 * max(jm, bm)) * (1.0 - 0.35 * dnE * steep);
    dy *= wRock;
  }
  // ---- scree
  if (wScree > 0.004) {
    let sc = terDetail(3, p, ${r(ar[3])}, px);
    var c = mix(vec3f(0.20, 0.20, 0.19), vec3f(0.29, 0.27, 0.235), sc.a) * (0.3 + 0.95 * sc.b);
    c = mix(c, vec3f(0.11, 0.08, 0.045), (1.0 - smoothstep(0.05, 0.3, sc.b)) * 0.7);   // dirt between stones
    c *= 1.0 - 0.3 * wetG;
    alb += wScree * c; rough += wScree * mix(0.85, 0.5, wetG); dn += wScree * (sc.rg * 2.0 - 1.0) * 0.8; ao += wScree * (0.45 + 0.55 * sc.b);
  }
  // cavities gather dirt and shade
  let cav = mB.b * 2.0 - 1.0;
  alb *= 1.0 + 0.22 * clamp(cav, -1.0, 0.6);
  ao *= mix(0.72, 1.0, terSat(cav + 1.0));

  // ---- stream: gravel bed and bars, damp margins, then clear shallow water running over it
  var flatW = 0.0;
  if (nearStream > 0.0) {
    let bedW = (1.0 - smoothstep(0.03, 0.32, above + (nS.r - 0.5) * 0.18)) * nearStream * (1.0 - wRock);
    if (bedW > 0.0) {
      let gv = terDetail(3, p + 1.9, ${r(ar[3]*.85)}, px);            // cobbles
      let gs = terDetail(1, p + 4.4, ${r(ar[1])}, px);                   // sand and pebbles between them
      var gc = mix(vec3f(0.20, 0.19, 0.17), vec3f(0.33, 0.31, 0.27), gv.a) * (0.35 + 0.9 * gv.b);
      gc = mix(gc, vec3f(0.23, 0.18, 0.12) * (0.6 + 0.6 * gs.b), (1.0 - smoothstep(0.1, 0.4, gv.b)) * 0.8);
      alb = mix(alb, gc, bedW); rough = mix(rough, 0.8, bedW);
      dn = mix(dn, (gv.rg * 2.0 - 1.0) * 0.8, bedW); ao = mix(ao, 0.5 + 0.5 * gv.b, bedW);
    }
    let damp = (1.0 - smoothstep(0.0, 0.5, above)) * nearStream;
    alb *= 1.0 - 0.45 * damp; rough = mix(rough, 0.45, damp * 0.8);
    let d = -above - (1.0 - nearStream) * 3.0;                  // water depth in metres; only the channel floods
    if (d > -0.03) {
      let dd = max(d, 0.0);
      // two layers of ripples drift downstream; streaks are stretched along the channel
      let w1 = terNoise(vec2f(cs, ss * 0.33 + time * 0.42), 2.9, px);
      let w2 = terNoise(vec2f(cs * 1.4 + 4.1, ss * 0.6 + time * 0.95), 1.37, px);
      let w3 = terNoise(vec2f(cs * 1.0 + 1.7, ss * 0.8 + time * 0.6), 0.61, px);
      let shallow = 1.0 - smoothstep(0.04, 0.3, dd);
      // the bed through the water: red goes first, then the deep channel turns teal
      let ext = exp(-dd * vec3f(2.6, 0.85, 0.7));
      let caust = smoothstep(0.52, 0.8, w3.b) * exp(-dd * 2.5) * (1.0 - smoothstep(0.01, 0.05, px));
      var wc = alb * ext * (1.0 + 0.9 * caust) + vec3f(0.008, 0.062, 0.066) * (1.0 - ext.g);
      // white water: on the riffles, around stones, and a lapping line along the shore
      let streak = smoothstep(0.52, 0.8, w1.a * 0.6 + w2.g * 0.5);
      let stones = smoothstep(0.1, 0.45, mA.b);
      let lap = (1.0 - smoothstep(0.0, 0.012, dd)) * smoothstep(0.45, 0.7, w2.b + w1.r * 0.4) * step(0.0, d);
      let foam = terSat(streak * (rif * (0.25 + 0.75 * shallow) + stones * 1.5) + lap * 0.3);
      wc = mix(wc, vec3f(0.78, 0.83, 0.82), foam);
      let wOn = terAA(d, max(px, 0.012));
      alb = mix(alb, wc, wOn);
      rough = mix(rough, mix(0.04, 0.5, foam), wOn);
      let calm = 1.0 / (1.0 + px * 25.0);                       // ripples average out with distance
      let rp = ((w1.rg - 0.5) * 0.16 + (w2.rg - 0.5) * 0.14 * (1.0 + 1.5 * rif * shallow) + (w3.rg - 0.5) * 0.07) * calm * vec2f(1.0, 0.45);
      dn = mix(dn, rp.x * vec2f(0.7071, 0.7071) + rp.y * vec2f(0.7071, -0.7071), wOn);
      ao = mix(ao, 1.0, wOn); dy *= 1.0 - wOn; flatW = wOn;
    }
  }
  o.albedo = alb; o.rough = rough; o.metal = 0.0; o.emis = vec3f(0.0); o.dn = dn; o.ao = ao; o.dy = dy; o.flat = flatW;
  return o;
}

// ---------------------------------------------------------------- entry point
fn terrainSurface(worldPos: vec3f, geomNormal: vec3f, viewDist: f32, time: f32) -> TerrainSurface {
  let p = worldPos.xz;
  let px = max(viewDist * terU.pixelAngle, 1e-4);
  let uv = p * terU.invSize + 0.5;
  let hn = textureSampleLevel(terHeightN, terSampClamp, uv, 0.0);
  let mA = textureSampleLevel(terMaskA, terSampClamp, uv, 0.0);
  let mB = textureSampleLevel(terMaskB, terSampClamp, uv, 0.0);
  let mC = textureSampleLevel(terMaskC, terSampClamp, uv, 0.0);
  // view offset per metre of height above the ground, for parallax between grass layers (zero without a camera)
  let toEye = terU.eye.xyz - worldPos;
  let par = terU.eye.w * toEye.xz / max(toEye.y, 0.35 * length(toEye));
  let n0 = normalize(vec3f(-hn.r, 1.0, -hn.g));
  let wetG = terU.wetness;

  var L: TerLayer;
  var cover = 0.0;                      // how much of the pixel is paving
  var emisExtra = vec3f(0.0);
  var dirt = 0.0;

  let mm = terConvMargins(p);
  let conv = terConvResolve(mm);
  let e = conv.x;
  // paving is only laid on ground a mason could pave: not on cliffs, boulders or in the stream
  let buildable = (1.0 - smoothstep(0.5, 0.75, length(hn.rg))) * (1.0 - smoothstep(0.3, 0.55, mA.b)) * (1.0 - smoothstep(0.42, 0.62, mB.r));
  var pave: TerLayer;
  if (e > -7.0 && buildable > 0.0) {
    let team = mix(terU.team0.rgb, terU.team1.rgb, conv.y);
    // activity of the front that owns this ground: 1 while moving, fading after it settles
    let cell = clamp(vec2i((p + 0.5 * terU.size) / terU.convCell), vec2i(0), vec2i(i32(terU.convRes) - 1));
    let own = textureLoad(terConvOwner, cell, 0);
    let slot = select(own.r, own.g, conv.y > 0.5);
    var act = 0.0; var srcP = p + vec2f(40.0, 0.0);
    if (slot != 255u) {
      srcP = textureLoad(terConvSrc, vec2i(i32(slot) * 2, 0), 0).xy;
      let rec = textureLoad(terConvSrc, vec2i(i32(slot) * 2 + 1, 0), 0);
      act = select(exp(-(terU.tick - rec.w) / 110.0), 1.0, rec.y == 1.0 || rec.y == 3.0);
    }
    // the nearest building's lot among the four surrounding cells (exact per-pixel choice, so its outline is smooth)
    let cf = (p + 0.5 * terU.size) / terU.convCell - 0.5;
    let c0 = vec2i(floor(cf));
    var lot = 1e3;
    for (var i = 0; i < 4; i++) {
      let cc = clamp(c0 + vec2i(i & 1, i >> 1), vec2i(0), vec2i(i32(terU.convRes) - 1));
      let ns = textureLoad(terConvOwner, cc, 0).b;
      if (ns != 255u) {
        let rec = textureLoad(terConvSrc, vec2i(i32(ns) * 2, 0), 0);
        lot = min(lot, strLotDist(p - rec.xy, strLotHalf(rec.z)));
      }
    }
    let slab = terCity(p, lot);
    let eC = terConvAt(slab.c);

    // light pulses travel outwards along the strips: phase from the margin field itself
    let ph = fract(e / 26.0 + time * 0.16);
    let pulse = smoothstep(0.0, 0.06, ph) * (1.0 - smoothstep(0.06, 0.3, ph)) * terSat(e * 0.15);
    let wetP = terSat(wetG + 0.12);

    // 1. the kerb: one course of long dressed stones that follows the front, cut radially about its source.
    //    It rides the moving front white-hot and cools to slate once the front comes to rest.
    let K0 = 0.07; let K1 = 0.62;
    let rv = p - srcP; let rr = max(length(rv), 0.5);
    let rq = exp2(floor(log2(rr) * 3.0) / 3.0);
    let nSt = max(floor(6.2832 * rq / 1.05), 6.0);
    let ua = (atan2(rv.y, rv.x) / 6.2832 + 0.5) * nSt;
    let ki = floor(ua); let kf = ua - ki;
    let kh = terHash2(vec2i(i32(ki), i32(nSt)));
    let arc = min(kf, 1.0 - kf) * 6.2832 * rr / nSt;
    let kEdge = min(e - K0, K1 - e);
    let kd = min(kEdge, arc);
    let inK = terAA(kEdge, px);
    let radial = rv / rr;
    {
      let kj = 1.0 - terAA(min(kd, arc) - 0.011, px);
      let kb = (1.0 - smoothstep(0.011, 0.06, kd)) * (1.0 - kj);
      let kt = terDetail(2, p * 0.9 + kh * 5.0, ${r(ar[2])}, px);
      let kn = terNoise(p + kh * 13.0, 3.1, px);
      // the slabs' slate, a shade lighter and bush-hammered rather than honed
      var ka = mix(vec3f(0.048, 0.051, 0.058), vec3f(0.082, 0.083, 0.083), kh.x) * (0.8 + 0.35 * kn.r) * (0.85 + 0.3 * kt.b);
      ka *= 1.0 - 0.28 * wetP;
      var kn2 = radial * select(1.0, -1.0, (e - K0) < (K1 - e));
      if (arc < kEdge) { kn2 = vec2f(-radial.y, radial.x) * sign(kf - 0.5); }
      pave.albedo = mix(ka, vec3f(0.012, 0.011, 0.010), kj);
      pave.rough = mix(mix(0.56, 0.26, wetP) + 0.14 * (kn.a - 0.5), 0.8, kj);
      pave.metal = 0.0;
      pave.dn = (kt.rg * 2.0 - 1.0) * 0.1 - kn2 * kb * 0.5 + (kh - 0.5) * 0.03;
      pave.ao = 1.0 - 0.6 * kj - 0.12 * kb;
      pave.emis = TER_LIT * terU.glow * act * (0.035 + 2.6 * kj + 0.5 * exp(-(e - K0) * 9.0));
      pave.dy = 0.0; pave.flat = 0.0;
      cover = inK;
    }
    // 2. inside the kerb: a raked bedding course with the slab layout scribed on it, waiting for its slabs
    let interior = terAA(e - K1, px);
    if (interior > 0.0) {
      let bn = terDetail(1, p + 2.2, ${r(ar[1]*.7)}, px);                // raked grit
      pave.albedo = mix(pave.albedo, vec3f(0.050, 0.045, 0.040) * (0.55 + 0.7 * bn.b), interior);
      pave.rough = mix(pave.rough, 0.92, interior); pave.dn = mix(pave.dn, (bn.rg * 2.0 - 1.0) * 0.5, interior);
      pave.ao = mix(pave.ao, 0.7 + 0.3 * bn.b, interior);
      pave.emis = mix(pave.emis, TER_LIT * terU.glow * act * 1.4 * terLine(slab.d, 0.014, px), interior);
      cover = max(cover, interior);
    }
    // 3. slabs are laid on it in a staggered wave; once the front stops, the last ones along the kerb close up
    let T = max(terSat((eC - 0.8 - 2.2 * slab.h.y) / 1.3), terSat((1.0 - act) * 1.8 - 0.7 * slab.h.y)) * step(0.001, interior);
    if (T > 0.0) {
      let dirS = select(-1.0, 1.0, slab.h.x > 0.5);
      let wipePos = clamp((slab.l.x * dirS / max(slab.hs.x, 1e-3)) * 0.5 + 0.5, 0.0, 1.0);   // 0..1 along the slab
      let front = T * 1.25 - wipePos;                                         // > 0 laid
      let laid = terAA(front * slab.hs.x * 2.0, px) * interior;
      if (laid > 0.0) {
        let sl = terShadeSlab(slab, p, px, wetP, team, time, pulse);
        var em = sl.emis * smoothstep(0.75, 1.0, T);
        let hot = (1.0 - T) * act;
        em += TER_LIT * terU.glow * (hot * hot * (0.12 + 2.6 * exp(-slab.d * 7.0)) + 10.0 * exp(-max(front, 0.0) * slab.hs.x * 14.0) * step(T, 0.999) * act);
        pave.albedo = mix(pave.albedo, sl.albedo, laid); pave.rough = mix(pave.rough, sl.rough, laid);
        pave.metal = mix(pave.metal, sl.metal, laid); pave.dn = mix(pave.dn, sl.dn, laid);
        pave.ao = mix(pave.ao, sl.ao, laid); pave.emis = mix(pave.emis, em, laid);
      }
    }
    cover *= buildable;
    // 4. just ahead of a moving front the layout etches itself into the soil a moment before the kerb arrives:
    //    broken scribe lines in a band 1.5 to 2.8 m deep whose reach wanders along the front, nothing beyond it.
    //    Only on open ground: never on rock, scree, steep ground or the stream bed.
    var etch = 0.0;
    let leadOK = buildable * act * (1.0 - smoothstep(0.2, 0.42, length(hn.rg))) * (1.0 - smoothstep(0.08, 0.28, mA.b))
      * (1.0 - smoothstep(0.1, 0.32, mA.a)) * (1.0 - smoothstep(0.12, 0.34, mB.r));
    if (e < 0.0 && e > -6.5 && leadOK > 0.0 && cover < 1.0) {
      // The margin is in warped metres, so measure real metres to the front: probe a 3 m ring and take the
      // nearest crossing. No probe inside the plaza means the front is more than 3 m away and nothing is drawn.
      var ahead = 1e9;
      for (var k = 0; k < 8; k++) {
        let a = f32(k) * 0.7853982 + 0.3;
        let ek = terConvAt(p + vec2f(cos(a), sin(a)) * 3.0);
        if (ek > 0.0) { ahead = min(ahead, 3.0 * -e / (ek - e)); }
      }
      let ln = terNoise(p + 31.7, 7.9, px);
      let u = ahead / (1.5 + 1.3 * ln.g);                                  // 0 at the front, 1 at the end of the band
      if (u < 1.0) {
        let fade = (1.0 - u) * (1.0 - u);
        // each joint is cut in fragments: nearly whole against the front, isolated strokes at the far end
        let brk = 0.6 * terNoise(p + 17.3, 2.3, px).r + 0.4 * terNoise(p.yx + 5.1, 0.71, px).b;
        let on = smoothstep(0.0, 0.14, brk - mix(0.2, 0.62, u));
        etch = on * fade * leadOK * (1.0 - cover);
        let scan = 0.7 + 0.3 * sin(e * 2.6 + time * 5.0);
        emisExtra += TER_LIT * terU.glow * terLine(slab.d, 0.016, px) * etch * scan * 3.0;
        etch *= terLine(slab.d, 0.035, px);                                // the groove itself: scorched bare soil
      }
    }
    let crawl = 0.7 + 0.6 * terNoise(p + vec2f(time * 0.7, -time * 0.4), 3.3, px).r;
    emisExtra += TER_LIT * terU.glow * act * buildable * crawl * (9.0 * terLine(e - 0.03, 0.04, px) + 0.7 * exp(-abs(e) * select(2.2, 9.0, e > 0.0)));
    // territory edge: a thin team-colour line just inside the kerb, burning bright where a rival plaza presses on it
    let rival = select(mm.y, mm.x, conv.y > 0.5);
    let clash = smoothstep(-TER_GAP - 5.0, -TER_GAP - 0.5, rival);
    let edgeD = e - 0.5;
    emisExtra += team * terU.glow * buildable * (terLine(edgeD, 0.03, px) * (1.6 + 8.0 * clash) + clash * 0.7 * exp(-abs(edgeD) * 3.0) * step(0.0, e));
    // trampled bare earth along the kerb
    dirt = max(smoothstep(-0.75, 0.05, e + (terNoise(p, 4.1, px).r - 0.5) * 0.9) * buildable, etch);
  }

  if (cover < 0.999) {
    var mA2 = mA;
    mA2.g = max(mA.g, dirt * 0.95);
    mA2.r = mA.r * (1.0 - dirt);
    let nat = terNatural(p, worldPos.y, n0, mA2, mB, mC, px, time, wetG, par);
    if (cover > 0.0) {
      L.albedo = mix(nat.albedo, pave.albedo, cover); L.rough = mix(nat.rough, pave.rough, cover);
      L.metal = mix(nat.metal, pave.metal, cover); L.dn = mix(nat.dn, pave.dn, cover);
      L.ao = mix(nat.ao, pave.ao, cover); L.emis = pave.emis * cover;
      L.dy = nat.dy * (1.0 - cover); L.flat = nat.flat * (1.0 - cover);
    } else { L = nat; }
  } else { L = pave; }

  var out: TerrainSurface;
  out.albedo = max(L.albedo, vec3f(0.0));
  // paving is laid level: flatten the terrain's small undulation under it a little
  var nb = normalize(mix(n0, normalize(vec3f(n0.x * 0.6, 1.0, n0.z * 0.6)), cover));
  nb = normalize(mix(nb, vec3f(0.0, 1.0, 0.0), L.flat));                 // water lies level over its bed
  out.normal = normalize(nb + vec3f(L.dn.x, L.dy, L.dn.y) * 0.9);
  out.roughness = clamp(L.rough, 0.03, 1.0);
  out.metallic = terSat(L.metal);
  out.emissive = L.emis + emisExtra;
  out.ao = terSat(L.ao) * mix(mB.g, 1.0, 0.25);
  return out;
}
`}var Sr=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function Cr(e,t,r={}){let i=r.data?r.data.detailSize:r.detailSize??1024,a=r.data,o={detailSize:i,noiseSize:i>>1},s={pixelAngle:2*Math.tan(35*Math.PI/360)/1440,wetness:.25,glow:1,teamColors:n.map(e=>[Sr(e[0]),Sr(e[1]),Sr(e[2])]),eye:null},c=t,l=null,u=null,d=null,f=null,p=!0,m=new Float32Array(24),h={x0:0,z0:0,x1:-1,z1:-1,empty:!0},g={params:s,detailMs:0,wgsl:e=>xr(e,o),createBindGroupLayout(e){let t=(e,t=`float`,n=`2d`)=>({binding:e,visibility:GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE,texture:{sampleType:t,viewDimension:n}}),n=GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE;return e.createBindGroupLayout({label:`terrain material`,entries:[{binding:0,visibility:n,buffer:{type:`uniform`}},t(1),t(2),t(3),t(4,`float`,`2d-array`),t(5),t(6,`unfilterable-float`),t(7,`uint`),t(8,`unfilterable-float`),{binding:9,visibility:n,sampler:{type:`filtering`}},{binding:10,visibility:n,sampler:{type:`filtering`}},t(11),t(12)]})},createBindGroup(t,n){let i=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST;l=t.createBuffer({label:`terrain material uniforms`,size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let o=a??br(e,r);a=void 0,g.detailMs=o.detailMs;let s=o.heightRes,m=o.maskRes,h=t.createTexture({label:`terrain height+slope`,size:[s,s],format:`rgba16float`,usage:i});t.queue.writeTexture({texture:h},o.heightSlope,{bytesPerRow:s*8},[s,s]);let _=(e,n)=>{let r=t.createTexture({label:e,size:[m,m],format:`rgba8unorm`,usage:i});return t.queue.writeTexture({texture:r},n,{bytesPerRow:m*4},[m,m]),r},v=_(`terrain masks A`,o.maskA),y=_(`terrain masks B`,o.maskB),b=_(`terrain masks C`,o.maskC),x=t.createTexture({label:`terrain stream profile`,size:[o.streamN,1],format:`rgba16float`,usage:i});t.queue.writeTexture({texture:x},o.stream,{bytesPerRow:o.streamN*8},[o.streamN,1]);let S=t.createTexture({label:`terrain detail`,size:[o.detailSize,o.detailSize,5],format:`rgba8unorm`,mipLevelCount:o.detailMips[0].length,usage:i});o.detailMips.forEach((e,n)=>e.forEach((e,r)=>{let i=o.detailSize>>r;t.queue.writeTexture({texture:S,mipLevel:r,origin:[0,0,n]},e,{bytesPerRow:i*4},[i,i,1])}));let C=t.createTexture({label:`terrain noise`,size:[o.noiseSize,o.noiseSize],format:`rgba8unorm`,mipLevelCount:o.noiseMips.length,usage:i});o.noiseMips.forEach((e,n)=>{let r=o.noiseSize>>n;t.queue.writeTexture({texture:C,mipLevel:n},e,{bytesPerRow:r*4},[r,r])});let w=c.res;u=t.createTexture({label:`conversion margin`,size:[w,w],format:`rg32float`,usage:i}),d=t.createTexture({label:`conversion owner`,size:[w,w],format:`rgba8uint`,usage:i}),f=t.createTexture({label:`conversion sources`,size:[512,1],format:`rgba32float`,usage:i}),p=!0;let T=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),E=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`});return t.createBindGroup({label:`terrain material`,layout:n,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:h.createView()},{binding:2,resource:v.createView()},{binding:3,resource:y.createView()},{binding:4,resource:S.createView({dimension:`2d-array`})},{binding:5,resource:C.createView()},{binding:6,resource:u.createView()},{binding:7,resource:d.createView()},{binding:8,resource:f.createView()},{binding:9,resource:T},{binding:10,resource:E},{binding:11,resource:b.createView()},{binding:12,resource:x.createView()}]})},update(t){if(!l||!u||!d||!f)return;let n=s.teamColors[0],r=s.teamColors[1]??s.teamColors[0];m[0]=e.size,m[1]=1/e.size,m[2]=c.res,m[3]=c.cell,m[4]=s.pixelAngle,m[5]=s.wetness,m[6]=c.tick,m[7]=s.glow,m[8]=n[0],m[9]=n[1],m[10]=n[2],m[11]=1,m[12]=r[0],m[13]=r[1],m[14]=r[2],m[15]=1;let i=s.eye;m[16]=i?i[0]:0,m[17]=i?i[1]:0,m[18]=i?i[2]:0,m[19]=+!!i,m[20]=e.stream.sMin,m[21]=1/(e.stream.step*e.stream.n),m[22]=e.stream.step,m[23]=0,t.queue.writeBuffer(l,0,m);let a=c.res,o=c.takeDirty(h);if(p&&=(h.x0=0,h.z0=0,h.x1=a-1,h.z1=a-1,o=!0,!1),o){let e=h.x1-h.x0+1,n=h.z1-h.z0+1;t.queue.writeTexture({texture:u,origin:[h.x0,h.z0]},c.margin,{offset:(h.z0*a+h.x0)*8,bytesPerRow:a*8},[e,n]),t.queue.writeTexture({texture:d,origin:[h.x0,h.z0]},c.owner,{offset:(h.z0*a+h.x0)*4,bytesPerRow:a*4},[e,n])}t.queue.writeTexture({texture:f},c.sources,{bytesPerRow:8192},[512,1])},setConversion(e){c=e,p=!0}};return g}function wr(e,t={}){let n=t.cell??1,r=Math.round(e.size/n),i=e.masks,a=new Float32Array(r*r),o=new Float32Array(r*r),s=e.height;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=Math.min(i.res-1,Math.round((t+.5)/r*(i.res-1))),c=Math.min(i.res-1,Math.round((e+.5)/r*(i.res-1)))*i.res+n,l=i.rock[c]/255,u=i.scree[c]/255,d=i.wet[c]/255;a[e*r+t]=2.2*l+.9*u+(d>.55?1.6*(d-.55)/.45:0);let f=Math.min(s.res-1,Math.round((t+.5)/r*(s.res-1))),p=Math.min(s.res-1,Math.round((e+.5)/r*(s.res-1)));o[e*r+t]=s.heights[p*s.res+f]}return vn({size:e.size,cell:n,seed:e.seed,resistance:a,height:o,...t})}var Tr={Wild:255,Sun:200,Bloom:215,Petal:150,Bud:230},Er=e=>e&63,ei=e=>64+(e&63);function ti(e,t){let n=Math.round(Math.min(1,Math.max(0,e/t))*126);return{pivot:[0,n/126*t,0],nw:1+n}}var ni={Common:0,WildOnly:1,SunOnly:2,Moss:3,Sheath:4},ri=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ii=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ai=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],oi=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],si=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ci=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],li=e=>Math.hypot(e[0],e[1],e[2]),ui=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},di=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function fi(e){return ui(ci(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e))}function pi(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=si(t,e)*(1-r),o=ci(t,e);return[e[0]*r+o[0]*i+t[0]*a,e[1]*r+o[1]*i+t[1]*a,e[2]*r+o[2]*i+t[2]*a]}var mi=e=>e<0?0:e>1?1:e,hi=class{cap=4096;buf=new ArrayBuffer(this.cap*36);f32=new Float32Array(this.buf);u8=new Uint8Array(this.buf);i8=new Int8Array(this.buf);icap=8192;idx=new Uint32Array(this.icap);vertexCount=0;indexCount=0;minY=1/0;maxY=-1/0;maxR=0;grow(){this.cap*=2;let e=new ArrayBuffer(this.cap*36);new Uint8Array(e).set(this.u8),this.buf=e,this.f32=new Float32Array(e),this.u8=new Uint8Array(e),this.i8=new Int8Array(e)}vertex(e,t,n,r,i,a,o,s=0){return this.vertexRaw(e,t,n,r,i,a,Math.round(mi(o)*255),Math.round(mi(s)*65535))}vertexRaw(e,t,n,r,i,a,o,s,c=0){this.vertexCount>=this.cap&&this.grow();let l=this.vertexCount++,u=l*36,d=u>>2;this.f32[d]=e[0],this.f32[d+1]=e[1],this.f32[d+2]=e[2],this.f32[d+3]=t[0],this.f32[d+4]=t[1],this.f32[d+5]=t[2];let f=Math.hypot(n[0],n[1],n[2])||1;this.i8[u+24]=Math.round(n[0]/f*127),this.i8[u+25]=Math.round(n[1]/f*127),this.i8[u+26]=Math.round(n[2]/f*127),this.i8[u+27]=c,this.u8[u+28]=Math.round(mi(r[0])*255),this.u8[u+29]=Math.round(mi(r[1])*255),this.u8[u+30]=Math.round(mi(r[2])*255),this.u8[u+31]=Math.round(mi(i)*255),this.u8[u+32]=Math.round(mi(a)*255),this.u8[u+33]=o,this.u8[u+34]=s>>8,this.u8[u+35]=s&255,e[1]<this.minY&&(this.minY=e[1]),e[1]>this.maxY&&(this.maxY=e[1]);let p=Math.hypot(e[0],e[2]);return p>this.maxR&&(this.maxR=p),l}tri(e,t,n){if(this.indexCount+3>this.icap){this.icap*=2;let e=new Uint32Array(this.icap);e.set(this.idx),this.idx=e}this.idx[this.indexCount++]=e,this.idx[this.indexCount++]=t,this.idx[this.indexCount++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}finish(e,t,n,r,i=null,a=0,o){let s=Math.min(this.minY,0),c=this.maxY,l=(s+c)*.5,u=(c-s)*.5;return{name:e,vertices:this.buf.slice(0,this.vertexCount*36),vertexCount:this.vertexCount,indices:this.idx.slice(0,this.indexCount),solid:t,foliage:n,foliageSun:i,radius:Math.hypot(this.maxR,u),centerY:l,height:Math.max(o??c,.01),solidKind:r,form:a}}},gi=e=>`
struct VegU {
  wind: vec4f,       // xy = unit direction the wind blows towards (world xz), z = strength (1 = breeze), w = gust travel speed (m/s)
  times: vec4f,      // x = time (s), y = last frame's time, z = world size (m), w = flattener count
  grass: vec4f,      // x = full-density distance (m), y = fade start (m), z = fade end (m), w = density scale
  conv: vec4f,       // x = conversion grid resolution, y = cell size (m), z = sim tick, w = 1 when a conversion field is bound
  cam: vec4f,        // xyz = main camera position, w = pixels per radian
  lod: vec4f,        // x = heightfield resolution, y = field texture resolution, z = fine field resolution, w = unused
  flatteners: array<vec4f, 32>,   // xyz = world position, w = radius (m)
}
@group(${e}) @binding(0) var<uniform> vegU: VegU;
`,_i=`
/** xy = horizontal bend (about 0.25 in a lull to 1.2 in a gust, times the wind strength), z = gust level 0..1. */
fn vegWind(p: vec2f, t: f32) -> vec3f {
  let dir = vegU.wind.xy;
  let adv = dir * (t * vegU.wind.w);
  let a = noised2((p - adv) * vec2f(0.043, 0.043) + vec2f(3.1, 7.7)).x;
  let b = noised2((p - adv * 1.45) * 0.17 + vec2f(31.7, 5.2)).x;
  let c = noised2((p - adv * 0.6) * 0.011 + vec2f(1.7, 9.2)).x;
  var g = saturate(0.5 + 0.62 * a + 0.2 * b + 0.3 * c);
  g = g * g * (3.0 - 2.0 * g);
  let across = vec2f(-dir.y, dir.x);
  return vec3f((dir * (0.22 + 0.98 * g) + across * (b * 0.2)) * vegU.wind.z, g);
}
`,vi={None:0,Maple:1,Pine:2,Shrub:3},yi=[null,{shift:.2,spread:3,climb:1.6,wild:[-1.2,.8],sun:[-.2,1.8],ground:[-.6,1.8]},{shift:.4,spread:3,climb:2,wild:[-.2,1.4],sun:[-.6,1.4],ground:[-.6,1.8]},{shift:-.2,spread:1.6,climb:.4,wild:[0,1],sun:[-.5,.9],ground:[-.6,1.4]}];function bi(e,t,n){let[r,i]=[e.shift-e.spread*.5,e.shift+e.spread*.5+e.climb];return{wild:t-i<e.wild[1],sun:n-r>e.sun[0]}}function xi(e,t,n,r,i){let a=e.res,o=a-1,s=e.margin,c=(n+e.size*.5)/e.cell-.5,l=(r+e.size*.5)/e.cell-.5;c=c<0?0:c>o?o:c,l=l<0?0:l>o?o:l;let u=Math.min(Math.floor(c),o-1),d=Math.min(Math.floor(l),o-1),f=c-u,p=l-d,m=(d*a+u)*2,h=m+2,g=m+a*2,_=g+2,v=(1-f)*(1-p),y=f*(1-p),b=(1-f)*p,x=f*p,S=s[m]*v+s[h]*y+s[g]*b+s[_]*x,C=s[m+1]*v+s[h+1]*y+s[g+1]*b+s[_+1]*x;return i.team=S-Math.max(0,C+t)>=C-Math.max(0,S+t)?0:1,i.cell=Math.round(l)*a+Math.round(c),i.margin=function(e,t,n){return Math.max(e-Math.max(0,t+n),t-Math.max(0,e+n))}(S,C,t),i}var Si=1.5;function Ci(e,t,n,r,i,a){let o=Si,s=xi(e,t,n+o,r,a).margin,c=xi(e,t,n-o,r,a).margin,l=xi(e,t,n,r+o,a).margin,u=xi(e,t,n,r-o,a).margin;return xi(e,t,n,r,a),i[0]=a.margin,i[1]=(s-c)/(2*o),i[2]=(l-u)/(2*o),a}var wi=e=>Number.isInteger(e)?e.toFixed(1):String(e),Ti=`-50.0`,Ei={Wild:0,Sun:1,Bloom:2,Petal:3,Moss:4,Wood:5},ea=`
${h(0)}
${g}
${_}
${gi(1)}
${_i}

struct FormC { thr: vec4f, ranges: vec4f, ground: vec2f }
fn formCurve(form: u32) -> FormC {
${yi.map((e,t)=>e?`  if (form == ${t}u) { return FormC(vec4f(${wi(e.shift)}, ${wi(e.spread)}, ${wi(e.climb)}, 0.0), vec4f(${wi(e.wild[0])}, ${wi(e.wild[1])}, ${wi(e.sun[0])}, ${wi(e.sun[1])}), vec2f(${wi(e.ground[0])}, ${wi(e.ground[1])})); }`:``).filter(Boolean).join(`
`)}
  return FormC(vec4f(1e6, 0.0, 0.0, 0.0), vec4f(0.0, 1.0, 0.0, 1.0), vec2f(1e6, 1e6 + 1.0));
}
/** x = wild scale, y = Sunbreak scale, z = margin past the cluster's own threshold. */
fn clusterScales(form: u32, margin: f32, hash: f32, heightFrac: f32) -> vec3f {
  let c = formCurve(form);
  let thr = c.thr.x + (hash - 0.5) * c.thr.y + saturate(heightFrac) * c.thr.z;
  let x = margin - thr;
  return vec3f(1.0 - smoothstep(c.ranges.x, c.ranges.y, x), smoothstep(c.ranges.z, c.ranges.w, x), x);
}
/** Threshold hash of a grouped cluster (see groupHash in transform.ts). */
fn groupHash(group: u32, own: f32) -> f32 {
  return saturate((f32(group) + 0.5) / ${wi(64)} + (own - 0.5) * 0.16);
}

struct Inst {
  posScale: vec4f,   // xyz = world position of the ground point, w = uniform scale
  rot: vec4f,        // x = cos(yaw), y = sin(yaw), z = foliage keep fraction (LOD), w = dither fade (see vsFade)
  tint: vec4f,       // rgb = colour multiplier, w = seed 0..1
  misc: vec4f,       // x = height of the plant in metres (scaled), y = kind (0 rock; plants: their Form, 1 maple,
                     //     2 pine, 3 shrub, all wood), z = wetness, w = damp (rock by the stream)
  conv: vec4f,       // x = plaza margin at the root (m behind the front; -100 = no plaza near), yz = its gradient per
                     //     metre (world xz), w unused
}
@group(2) @binding(0) var<storage, read> insts: array<Inst>;
/** false: the lean variant of the pipelines, for plants no plaza has reached (no turning maths compiled in). */
override TURNING: bool = true;

struct VIn {
  @location(0) pos: vec3f,
  @location(1) aux: vec3f,
  @location(2) nrm: vec4f,
  @location(3) col: vec4f,
  @location(4) par: vec4f,
}
fn yawRot(v: vec3f, r: vec4f) -> vec3f { return vec3f(v.x * r.x + v.z * r.y, v.y, -v.x * r.y + v.z * r.x); }
/** Rotate v about the unit axis k by angle a. */
fn rotAxis(v: vec3f, k: vec3f, a: f32) -> vec3f { let c = cos(a); let s = sin(a); return v * c + cross(k, v) * s + k * (dot(k, v) * (1.0 - c)); }
/** Stable random 0..1 of a cluster or piece, from its pivot (model space: shared by every vertex of it). */
fn pieceHash(p: vec3f) -> f32 { return hashI3(vec3i(floor(p * 256.0))); }
/** Scale of a pruned bough of turning group \`grp\` (and of the sprigs riding it), on the margin at the stem: it is
 *  drawn in as its sprigs shrink, a little ahead of them, so no bare wood shows. */
fn boughScale(form: u32, m0: f32, grp: u32, hf: f32) -> f32 {
  return clusterScales(form, m0 - (-0.3), groupHash(grp, 0.5), hf).x;
}

/** Threshold hash of an ungrouped cluster: mostly a smooth field over the crown, a little its own, so a crown turns
 *  along a wavy edge that sweeps through it instead of leaf by random leaf. Stays in 0..1 (transform.ts relies on it). */
fn coherentHash(p: vec3f, own: f32) -> f32 {
  return saturate(0.5 + 0.75 * noised3(p * 0.8 + vec3f(3.1, 7.7, 1.3)).x) * 0.75 + own * 0.25;
}
/** Something letting go of a plant and drifting down on a loop: xyz = world offset at time t from a height of fallH
 *  metres, w = 0..1 through the fall (it is let go again from its place when the loop restarts). */
fn driftDown(h: f32, t: f32, fallH: f32) -> vec4f {
  let period = 5.0 + 3.0 * fract(h * 7.31);
  let u = fract(t / period + fract(h * 13.7));
  let wv = vegU.wind.xy * vegU.wind.z;
  let ang = u * 7.0 + h * 6.2831853;
  let d = vec3f(0.0, -fallH * u * (0.6 + 0.4 * u), 0.0) + vec3f(wv.x, 0.0, wv.y) * (u * period * 0.4) + vec3f(cos(ang), 0.0, sin(ang)) * (0.4 * u);
  return vec4f(d, u);
}
/** The garden pine's stance, k 0..1 of the way there: a little shorter, with a gentle bend through the trunk (whole
 *  tree, so trunk, boughs and pads move as one). */
fn pineStance(p: vec3f, k: f32, H: f32, seed: f32) -> vec3f {
  let yn = clamp(p.y / H, 0.0, 1.1);
  let a = seed * 6.2831853;
  let bend = H * k * (0.05 * sin(3.14159 * yn) + 0.045 * yn * yn);
  return vec3f(p.x + cos(a) * bend, p.y * (1.0 - 0.14 * k * step(0.0, p.y)), p.z + sin(a) * bend);
}

/** Wind displacement of a point of a plant. local = rotated, scaled offset from the root; anchor = the point whose
 *  phase the vertex follows (the leaf pivot for leaves, so a leaf moves rigidly). */
fn plantSway(inst: Inst, anchor: vec3f, sway: f32, flutter: f32, leaf: f32, t: f32) -> vec3f {
  let w = vegWind(inst.posScale.xz, t);
  let ph = inst.tint.w * 6.2831853;
  let osc = sin(t * 1.15 + ph) * 0.5 + sin(t * 1.93 + ph * 1.7) * 0.3;
  let h = inst.misc.x;
  // The whole plant leans with the gust and rocks slowly.
  var o = vec3f(w.x, 0.0, w.y) * (sway * h * 0.011 * (1.0 + 0.55 * osc));
  // Limbs bob, more towards their ends.
  let bp = dot(anchor.xz, vec2f(1.3, 1.7)) + anchor.y * 0.9;
  o.y += sin(t * 2.1 + ph + bp) * flutter * 0.016 * (0.3 + w.z) * vegU.wind.z;
  o += vec3f(w.x, 0.0, w.y) * (sin(t * 2.7 + bp * 1.3) * flutter * 0.012);
  // Leaves flutter.
  let lp = dot(anchor, vec3f(12.9898, 78.233, 37.719));
  o += vec3f(sin(t * 5.3 + lp), cos(t * 4.1 + lp * 1.3), sin(t * 4.7 + lp * 0.7)) * (leaf * 0.009 * (0.25 + w.z) * vegU.wind.z);
  return o;
}

struct Placed {
  pos: vec3f,
  nrm: vec3f,        // world shading normal
  turn: vec2f,       // x = how far this piece has turned towards the Sunbreak form (0..1), y = role (ROLE)
}

/** Plaza margin at a point of the plant (offset from the root, world xz). */
fn marginAt(inst: Inst, off: vec2f) -> f32 { return inst.conv.x + dot(inst.conv.yz, off); }

/** World position, normal and turning state of a vertex at time t. */
fn placeVertex(v: VIn, inst: Inst, foliage: bool, t: f32) -> Placed {
  let s = inst.posScale.w;
  let form = u32(inst.misc.y + 0.5);
  let hgt = max(inst.misc.x, 0.01);
  var local = v.pos;
  var anchor = v.pos;
  var nrm = v.nrm.xyz;
  var leaf = 0.0;
  var flutter = v.par.y;
  var role = ${Ei.Wood}.0;
  var prog = 0.0;
  var drop = vec3f(0.0);
  var swayK = 1.0;
  if (foliage) {
    // LOD: clusters past the keep fraction shrink into their pivot while the survivors grow to hold the canopy closed.
    let rank = (v.par.z * 255.0 * 256.0 + v.par.w * 255.0) / 65535.0;
    let f = inst.rot.z;
    let keep = smoothstep(0.0, 1.0, saturate((f - rank) / (0.35 * f)));
    var k = keep * min(inverseSqrt(max(f, 1e-4)), 14.0);
    anchor = v.aux; leaf = 1.0; flutter = 1.0;
    role = ${Ei.Wild}.0;
    local = v.aux + (v.pos - v.aux) * k;
    // A plant no plaza has reached (only its wild set is drawn) skips the turning maths.
    if (TURNING && inst.conv.x > ${Ti}) {
      // Turning: each cluster on its own threshold, from the plaza margin under its pivot.
      let kind = u32(v.par.y * 255.0 + 0.5);
      let pw = yawRot(v.aux, inst.rot) * s;
      let hr = pieceHash(v.aux);
      var h = hr;
      var m = marginAt(inst, pw.xz);
      var hf = pw.y / hgt;
      // Grouped clusters turn with their group (a bough, a pad): on the margin at the stem, each a little off the
      // group's threshold. A sprig riding a pruned bough takes the height of the bough's root.
      let grouped = kind < 128u;
      let ride = i32(round(v.nrm.w * 127.0));
      if (grouped) { h = groupHash(kind % 64u, h); m = inst.conv.x; } else {
        // (the noise is only paid for where the threshold can still matter: clusters mid-turn)
        let fc = formCurve(form);
        let lo = fc.thr.x - 0.5 * fc.thr.y + min(fc.ranges.x, fc.ranges.z);
        let hi = fc.thr.x + 0.5 * fc.thr.y + fc.thr.z + max(fc.ranges.y, fc.ranges.w);
        if (m > lo && m < hi) { h = coherentHash(v.aux, h); }
      }
      if (ride > 0 && grouped) { hf = f32(ride - 1) / 126.0; }
      let cs = clusterScales(form, m, h, hf);
      if (kind == ${Tr.Wild}u || kind < 64u) {
        role = ${Ei.Wild}.0; prog = 1.0 - cs.x;
        var off = v.pos - v.aux;
        var w = cs.x;
        if (form == 1u) {
          // A maple leaf on its way out: it dries to gold and brown (fragment), curls and hangs on its stalk, and only
          // then withers away. One in eight lets go instead and drifts down, again and again while the front stands.
          let curl = smoothstep(0.1, 0.85, 1.0 - w);
          off = off * (1.0 - 0.3 * curl) - vec3f(0.0, length(off) * 0.55 * curl, 0.0);
          let fallK = step(fract(hr * 23.17), 0.125) * smoothstep(0.1, 0.3, w) * (1.0 - smoothstep(0.55, 0.8, w));
          if (fallK > 0.0) {
            let dd = driftDown(hr, t, max(pw.y - 0.05, 0.2));
            drop = dd.xyz * fallK;
            w *= mix(1.0, smoothstep(0.0, 0.05, dd.w) * (1.0 - smoothstep(0.85, 1.0, dd.w)), fallK);
            let ax = normalize(vec3f(sin(hr * 41.0), 0.7, cos(hr * 41.0)));
            off = rotAxis(off, ax, dd.w * 14.0 * fallK);
            swayK = 1.0 - fallK;
          }
          w = smoothstep(0.0, 0.5, w);
        }
        k *= w;
        local = v.aux + off * k;
        if (ride > 0) {
          // ... and is carried in to the stem with it.
          let piv = vec3f(0.0, hf * hgt / s, 0.0);
          anchor = piv + (v.aux - piv) * boughScale(form, m, kind % 64u, hf);
          local = anchor + (v.pos - v.aux) * k;
        }
      } else if (kind == ${Tr.Petal}u) {
        // A loose petal: let go from the turned crown, it tumbles down and drifts with the wind, then a new one falls.
        let dd = driftDown(hr, t, max(pw.y - 0.05, 0.2));
        let u = dd.w;
        k *= cs.y * smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.88, 1.0, u));
        drop = dd.xyz;
        let ax = normalize(vec3f(sin(hr * 41.0), 0.7, cos(hr * 41.0)));
        let a = u * 20.0 + hr * 6.2831853;
        local = v.aux + rotAxis(v.pos - v.aux, ax, a) * k;
        nrm = rotAxis(nrm, ax, a);
        role = ${Ei.Petal}.0; prog = cs.y; swayK = 0.0;
      } else if (kind == ${Tr.Bud}u) {
        // Buds come out first ...
        let kb = smoothstep(0.0, 0.4, cs.y);
        k *= kb; prog = 0.1 * kb; role = ${Ei.Bloom}.0;
        local = v.aux + (v.pos - v.aux) * k;
      } else {
        // ... and the flowers open after them, from deep-coloured buds (fragment) to full size.
        let isBloom = kind == ${Tr.Bloom}u;
        k *= select(cs.y, smoothstep(0.15, 1.0, cs.y), isBloom); prog = cs.y;
        role = select(${Ei.Sun}.0, ${Ei.Bloom}.0, isBloom);
        local = v.aux + (v.pos - v.aux) * k;
      }
    }
  } else if (form != 0u) {
    let piece = u32(v.par.z * 255.0 + 0.5);
    if (!TURNING || inst.conv.x <= ${Ti}) {
      // No plaza near: the wild plant as it grew, its Sunbreak-only wood and its moss cushion folded away.
      if (piece == ${ni.Moss}u || piece == ${ni.SunOnly}u || piece == ${ni.Sheath}u) { local = v.aux; }
    } else if (piece == ${ni.Moss}u) {
      // The moss cushion of a planted tree swells out of the ground as the front passes the trunk.
      let g = formCurve(form).ground;
      let k = smoothstep(g.x, g.y, inst.conv.x);
      local = v.aux + (v.pos - v.aux) * k;
      role = ${Ei.Moss}.0; prog = k;
    } else {
      // Bark takes on its garden look with the crown above it.
      let pw = yawRot(v.pos, inst.rot) * s;
      prog = smoothstep(-1.0, 2.5, marginAt(inst, pw.xz) - formCurve(form).thr.x - 0.5 * formCurve(form).thr.z * saturate(pw.y / hgt));
      if (piece == ${ni.Sheath}u) {
        // The garden form's sturdier trunk swells out of the wild one's axis, ring by ring, with the plant as a whole.
        let g = formCurve(form).ground;
        local = v.aux + (v.pos - v.aux) * smoothstep(g.x, g.y + 1.2, inst.conv.x);
      } else if (piece != ${ni.Common}u) {
        // Wood of one form only. A pruned bough of a turning group is drawn in to the stem on its group's threshold,
        // together with its sprigs (which ride it in). Ungrouped wood turns when every cluster at its height can have:
        // on the latest threshold, at the lowest margin within its reach.
        let pv = yawRot(v.aux, inst.rot) * s;
        let grp = u32(v.par.w * 255.0 + 0.5);
        var k = 1.0;
        if (grp > 0u) {
          k = boughScale(form, inst.conv.x, grp - 1u, pv.y / hgt);
        } else {
          let reach = length(inst.conv.yz) * 3.0 * s;
          let cs = clusterScales(form, marginAt(inst, pv.xz) - reach, 1.0, pv.y / hgt);
          k = select(cs.y, cs.x, piece == ${ni.WildOnly}u);
        }
        local = v.aux + (v.pos - v.aux) * k;
      }
    }
  }
  if (TURNING && form == 2u && inst.conv.x > ${Ti}) {
    let ks = smoothstep(-0.5, 3.0, inst.conv.x);
    local = pineStance(local, ks, hgt / s, inst.tint.w);
    anchor = pineStance(anchor, ks, hgt / s, inst.tint.w);
  }
  let world = inst.posScale.xyz + yawRot(local, inst.rot) * s;
  var o: Placed;
  o.pos = world + plantSway(inst, yawRot(anchor, inst.rot) * s, v.par.x, flutter, leaf, t) * swayK + drop;
  o.nrm = yawRot(nrm, inst.rot);
  o.turn = vec2f(prog, role);
  return o;
}
`,ta=`
${ea}
${x}
${v}

struct V2F {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) colour: vec4f,                    // linear rgb, a = baked AO
  @location(3) pm: vec3f,                        // model position in metres (pattern space)
  @location(4) axis: vec3f,                      // bedding / branch axis, model space
  @location(5) curClip: vec4f,
  @location(6) prevClip: vec4f,
  @location(7) @interpolate(flat) idx: u32,
  @location(8) edge: f32,                        // rock: metres to the nearest edge of the facet
  @location(9) turn: vec2f,                      // Placed.turn
}

fn vsCommon(v: VIn, ii: u32, foliage: bool) -> V2F {
  let inst = insts[ii];
  let p = placeVertex(v, inst, foliage, vegU.times.x);
  let prev = placeVertex(v, inst, foliage, vegU.times.y).pos;
  var o: V2F;
  o.pos = frame.viewProj * vec4f(p.pos, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(p.pos, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(prev, 1.0);
  o.world = p.pos;
  o.normal = p.nrm;
  o.colour = vec4f(srgbToLinear(v.col.rgb), v.col.a);
  o.pm = v.pos * inst.posScale.w;
  // Wood of one form stores its pivot in aux, not its axis: from the pivot out is close to the branch direction.
  let piece = u32(v.par.z * 255.0 + 0.5);
  o.axis = select(v.aux, v.pos - v.aux + vec3f(0.0, 1e-4, 0.0), !foliage && inst.misc.y > 0.5 && piece != 0u);
  if (!foliage && piece == ${ni.Sheath}u) { o.axis = vec3f(0.0, 1.0, 0.0); }
  o.idx = ii;
  o.edge = v.par.y * 0.5 * inst.posScale.w;
  o.turn = p.turn;
  return o;
}
@vertex fn vsSolid(v: VIn, @builtin(instance_index) ii: u32) -> V2F { return vsCommon(v, ii, false); }
@vertex fn vsFoliage(v: VIn, @builtin(instance_index) ii: u32) -> V2F { return vsCommon(v, ii, true); }

/** Screen-door cross-fade between LODs: fade >= 1 keeps everything, 0 < fade < 1 keeps that share of the pixels,
 *  fade < 0 keeps the complementary share (so two LODs drawn with +t and -t tile the screen exactly). */
fn ditherKeep(fade: f32, fragPos: vec2f) -> bool {
  if (fade >= 1.0) { return true; }
  let fi = frame.misc.x * frame.proj.z;
  let n = ign(fragPos + 5.588238 * (fi % 64.0));
  if (fade >= 0.0) { return n < fade; }
  return n >= -fade;
}

/** Perturb n by the slope vector g (model space, rotated into the world here). */
fn bump(n: vec3f, g: vec3f, r: vec4f) -> vec3f {
  let gw = yawRot(g, r);
  return normalize(n - (gw - n * dot(gw, n)));
}

/** 0 in daylight .. 1 after sunset: how much the plaza's own lights matter. */
fn nightK() -> f32 {
  // frame.sunDir is the key light, which after sunset is a dim moon: judge by its strength as well as its height.
  let key = max(frame.sunColor.r, max(frame.sunColor.g, frame.sunColor.b));
  return max(1.0 - smoothstep(-0.02, 0.22, frame.sunDir.y), 1.0 - smoothstep(0.4, 2.0, key));
}
/** Warm light thrown up by the plaza's amber strips and windows onto what stands over it (linear, per unit albedo). */
const PLAZA_GLOW = vec3f(1.0, 0.56, 0.24);
/** Strength of that light on foliage (per unit albedo, facing straight down, at full night). */
const PLAZA_GLOW_K = 0.2;

@fragment fn fsSolid(i: V2F) -> GBufferOut {
  // True facet normal from screen-space derivatives (taken first: derivatives need uniform control flow).
  let faceN = cross(dpdy(i.world), dpdx(i.world));
  let inst = insts[i.idx];
  if (!ditherKeep(inst.rot.w, i.pos.xy)) { discard; }
  let viewDist = distance(i.world, frame.cameraPos.xyz);
  let px = viewDist / frame.lodCam.w;              // metres per pixel
  var n = normalize(i.normal);
  let seed = inst.tint.w;
  let pm = i.pm + vec3f(seed * 37.0, seed * 91.0, seed * 53.0);
  let hAbove = i.world.y - inst.posScale.y;
  var albedo: vec3f; var rough: f32; var ao = i.colour.a;
  let fineW = 1.0 - smoothstep(0.004, 0.022, px);
  let grainW = 1.0 - smoothstep(0.0012, 0.006, px);
  if (TURNING && i.turn.y > ${Ei.Moss-.5} && i.turn.y < ${Ei.Moss+.5}) {
    // ---- moss cushion: dense cushion moss in tufts, brighter on top, with fallen blossom caught in it under a cherry
    let q = pm * 7.0;
    let n1 = noised3(q);
    let n2 = noised3(q * 3.3 + 2.1);
    let n3 = noised3(pm * 1.4 + 5.0);
    let tuft = smoothstep(-0.2, 0.7, n1.x);
    var c = mix(vec3f(0.020, 0.040, 0.012), vec3f(0.060, 0.092, 0.024), tuft) * (0.8 + 0.35 * n3.x);
    c = mix(c, vec3f(0.11, 0.13, 0.035), smoothstep(0.35, 0.9, n2.x) * fineW * 0.45);       // sunlit tips of the fronds
    n = bump(n, n1.yzw * 0.05 + n2.yzw * (0.03 * fineW), inst.rot);
    c *= mix(0.62, 1.05, smoothstep(-0.2, 0.9, n.y));
    ao *= mix(0.55, 1.0, smoothstep(-0.12, 0.1, hAbove)) * (0.82 + 0.18 * tuft);
    if (u32(inst.misc.y + 0.5) == 1u) {
      // Petals lying on the moss: a sparse scatter of pale-pink flecks, densest under the crown's edge.
      let cell = floor(pm.xz * 7.0);
      let hp = hashI2(vec2i(cell) + vec2i(17, 3));
      let ctr = (cell + 0.25 + 0.5 * vec2f(hashI2(vec2i(cell) + vec2i(5, 9)), hashI2(vec2i(cell) + vec2i(13, 1)))) / 7.0;
      let d = length(pm.xz - ctr);
      let fleck = step(0.62, hp) * (1.0 - smoothstep(0.018, 0.026 + px, d)) * smoothstep(0.2, 1.0, i.turn.x) * smoothstep(0.0, 0.5, n.y);
      c = mix(c, vec3f(0.80, 0.52, 0.58), fleck * 0.9);
    }
    c *= 1.0 - 0.2 * inst.misc.z;
    var emis = vec3f(0.0);
    emis = c * PLAZA_GLOW * (0.5 * nightK() * saturate(0.4 - n.y * 0.6 + 0.3));
    return packGBuffer(saturate(c), n, 0.86, 0.0, emis, saturate(ao), MAT_CLOTH, 0.5, i.curClip, i.prevClip);
  }
  if (inst.misc.y < 0.5) {
    // ---- limestone: flat facets carry the form; noise adds tone, bedding laminae, hairline cracks and pitting
    // Flat in the middle of a facet, rolling over into the neighbouring facets within a few centimetres of an edge.
    var fN = normalize(faceN + vec3f(0.0, 1e-9, 0.0));
    if (dot(fN, n) < 0.0) { fN = -fN; }
    let roll = 1.0 - smoothstep(0.0, 0.15, i.edge);
    n = normalize(mix(fN, n, roll * 0.9));
    let big = noised3(pm * 0.8);
    let mid = noised3(pm * 2.7 + 7.1);
    let fine = noised3(pm * 9.5 + 3.3);
    let grain = noised3(pm * 31.0 + 1.9);
    let bed = normalize(i.axis);
    var c = i.colour.rgb * (0.9 + 0.3 * big.x + 0.2 * mid.x);
    c *= 1.0 + 0.12 * fine.x * fineW + 0.09 * grain.x * grainW;
    let s = dot(pm, bed) * 5.2 + big.x * 0.16 + mid.x * 0.05;
    let fr = fract(s);
    let lamLine = (1.0 - smoothstep(0.0, 0.05 + px * 9.0, min(fr, 1.0 - fr))) * fineW * smoothstep(-0.25, 0.3, mid.x + big.x * 0.6) * 0.7;
    // Beds weather at different rates: each has its own tone, and every few a softer one has worn back into shade.
    let bandTone = hashI2(vec2i(i32(floor(s)), i32(seed * 977.0)));
    let soft = step(0.72, hashI2(vec2i(i32(floor(s)), i32(seed * 331.0) + 17))) * smoothstep(0.06, 0.2, min(fr, 1.0 - fr) + mid.x * 0.08);
    c *= (0.84 + 0.28 * bandTone) * (1.0 - 0.22 * soft);
    ao *= 1.0 - 0.2 * soft;
    // Hollows: solution pits and scoops where water sits, darker, and the first place moss takes hold.
    let hollow = smoothstep(0.02, -0.36, mid.x * 0.75 + big.x * 0.45 + fine.x * 0.12 * fineW);
    c *= 1.0 - 0.34 * hollow;
    ao *= 1.0 - 0.3 * hollow;
    let ck = abs(noised3(pm * 1.7 + vec3f(mid.x * 0.6, 0.0, big.x * 0.5)).x);
    let crack = (1.0 - smoothstep(0.0, 0.016 + px * 2.5, ck)) * fineW * smoothstep(0.25, 0.6, big.x) * smoothstep(-0.1, 0.3, mid.x);
    c *= 1.0 - 0.5 * max(lamLine * 0.7, crack);
    ao *= 1.0 - 0.45 * max(lamLine * 0.6, crack);
    // Edges of the facets are chipped and worn pale; the faces between them hold more grime.
    let wear = (1.0 - smoothstep(0.0, 0.03 + px * 1.5, i.edge + fine.x * 0.012 * fineW)) * (1.0 - smoothstep(0.03, 0.12, px));
    c = mix(c * (0.94 + 0.06 * smoothstep(0.0, 0.25, i.edge)), c * 1.26 + 0.012, wear * 0.7);
    var g = big.yzw * 0.05 + mid.yzw * 0.075 + fine.yzw * (0.05 * fineW) + grain.yzw * (0.03 * grainW);
    g += bed * (lamLine * 0.42 * sign(fr - 0.5));
    n = bump(n, g, inst.rot);
    // lichen in pale grey-green and ochre on faces that see the sky; moss on tops, ledges and around the foot
    let up = n.y;
    c *= mix(0.84, 1.14, smoothstep(-0.3, 0.8, up));
    let lich = smoothstep(0.08, 0.34, mid.x * 0.6 + big.x * 0.5 + fine.x * 0.25 * fineW) * smoothstep(-0.1, 0.55, up);
    c = mix(c, vec3f(0.20, 0.215, 0.165) * (0.8 + 0.3 * fine.x), lich * 0.4);
    let och = smoothstep(0.52, 0.74, noised3(pm * 3.9 + 11.0).x + fine.x * 0.3) * smoothstep(0.0, 0.5, up + 0.2);
    c = mix(c, vec3f(0.26, 0.18, 0.07), och * 0.22);
    let damp = inst.misc.w;
    let mossN = big.x * 0.55 + mid.x * 0.4 + fine.x * 0.2 * fineW + damp * 0.25;
    let foot = 1.0 - smoothstep(0.03, 0.42, hAbove + mid.x * 0.08);
    // Moss: on tops and ledges, around the foot, and in the hollows and the joints between blocks (baked AO).
    let joint = 1.0 - smoothstep(0.45, 0.9, i.colour.a);
    let moss = saturate(smoothstep(0.5, 0.88, up) * smoothstep(-0.12, 0.26, mossN)
      + foot * smoothstep(-0.5, 0.2, mossN) * smoothstep(-0.2, 0.4, up) * 0.9
      + max(hollow, joint * 0.8) * smoothstep(-0.15, 0.5, up) * smoothstep(-0.45, 0.15, mossN));
    c = mix(c, vec3f(0.046, 0.082, 0.022) * (0.7 + 0.6 * (0.5 + 0.5 * grain.x)) * (0.8 + 0.4 * (0.5 + 0.5 * fine.x)), moss * 0.86);
    // earth staining where the stone meets the ground
    let dirt = 1.0 - smoothstep(0.0, 0.16, hAbove + fine.x * 0.04);
    c = mix(c, vec3f(0.10, 0.068, 0.04), dirt * 0.6);
    ao *= mix(1.0, 0.62, 1.0 - smoothstep(0.0, 0.3, hAbove));
    let wet = inst.misc.z;
    c *= 1.0 - 0.3 * wet;
    // By the stream the stone stands in water: a dark, glossy band up from the waterline, slimed green at its edge,
    // and the whole rock a shade darker from spray.
    let lineH = mix(0.1, 0.4, damp) + mid.x * 0.07 + fine.x * 0.02 * fineW;
    let soak = damp * (1.0 - smoothstep(lineH - 0.1, lineH + 0.05, hAbove));
    let slime = damp * (1.0 - smoothstep(0.0, 0.14, abs(hAbove - lineH + 0.02)));
    c *= 1.0 - 0.14 * damp;
    c = mix(c, c * vec3f(0.5, 0.52, 0.56), soak);
    c = mix(c, vec3f(0.028, 0.045, 0.02), slime * 0.5);
    albedo = c * inst.tint.rgb;
    rough = mix(mix(mix(0.82, 0.94, moss), 0.45, wet * (1.0 - moss)), 0.3, soak * (1.0 - 0.5 * moss));
  } else {
    // ---- bark: furrows running along the branch, plated on the trunk
    let ax = normalize(i.axis);
    let q = (pm - ax * (dot(pm, ax) * 0.84)) * 21.0;
    let n1 = noised3(q);
    let n2 = noised3(q * 2.6 + 5.3);
    let ridge = 1.0 - abs(n1.x);
    let hgt = ridge * ridge * 0.7 + 0.3 * (0.5 + 0.5 * n2.x) * fineW;
    let tone = 0.85 + 0.3 * noised3(pm * 1.3).x;
    var c = i.colour.rgb * tone * mix(0.32, 1.25, smoothstep(0.25, 0.95, hgt));
    // Green algae bloom on wild bark; a tended tree's bark is clean.
    c = mix(c, c * vec3f(0.80, 0.95, 0.72), smoothstep(0.2, 0.6, noised3(pm * 2.1 + 4.0).x) * 0.5 * (1.0 - i.turn.x));
    ao *= mix(0.6, 1.0, smoothstep(0.2, 0.8, hgt));
    let sl = -sign(n1.x) * 2.0 * ridge * 0.7;
    var g = (n1.yzw - ax * dot(n1.yzw, ax)) * (sl * 0.33 * fineW) + (n2.yzw - ax * dot(n2.yzw, ax)) * (0.16 * grainW);
    if (TURNING && u32(inst.misc.y + 0.5) == 1u) {
      // A garden cherry's bark: darker and redder, with pale horizontal lenticel bands ringing the limbs.
      let lb = fract(dot(pm, ax) * 13.0 + n2.x * 0.15);
      let band = (1.0 - smoothstep(0.0, 0.09 + px * 6.0, abs(lb - 0.5) - 0.38)) * fineW * smoothstep(-0.3, 0.2, n1.x);
      let cherry = mix(c * vec3f(0.82, 0.64, 0.64), vec3f(0.30, 0.24, 0.22) * tone, band * 0.55);
      c = mix(c, cherry, i.turn.x);
      g += ax * (band * 0.25 * i.turn.x);
    }
    n = bump(n, g, inst.rot);
    let foot = 1.0 - smoothstep(0.0, 0.5, hAbove);
    c = mix(c, vec3f(0.050, 0.082, 0.028), foot * smoothstep(-0.3, 0.3, n2.x) * 0.55);              // moss at the root flare
    albedo = c * mix(vec3f(1.0), inst.tint.rgb, 0.3) * (1.0 - 0.3 * inst.misc.z);
    rough = mix(0.88, 0.74, i.turn.x);
  }
  let prev = i.prevClip;
  return packGBuffer(saturate(albedo), n, rough, 0.0, vec3f(0.0), saturate(ao), MAT_GENERIC, 0.0, i.curClip, prev);
}

@fragment fn fsFoliage(i: V2F, @builtin(front_facing) front: bool) -> GBufferOut {
  let inst = insts[i.idx];
  if (!ditherKeep(inst.rot.w, i.pos.xy)) { discard; }
  var n = normalize(i.normal);
  // A leaf seen from behind keeps most of its crown-volume normal, tipped a little away from the viewer's side.
  let v = normalize(frame.cameraPos.xyz - i.world);
  if (!front) { n = normalize(n + v * 0.15); }
  let role = i.turn.y;
  var c = i.colour.rgb * inst.tint.rgb;
  var rough = 0.62; var sheen = 0.62;
  if (TURNING && role > ${Ei.Wild+.5}) {
    // Sunbreak foliage keeps only a hint of the wild plant's per-tree tint (meant for its autumn reds).
    c = i.colour.rgb * mix(vec3f(1.0), inst.tint.rgb, 0.25);
    if (role < ${Ei.Sun+.5}) {
      // clipped foliage and needle tufts: denser, glossier leaves
      rough = 0.52; sheen = 0.55;
    } else {
      // flowers open from deep rose buds; petals are thin, so they carry the light through
      let open = smoothstep(0.2, 0.92, i.turn.x);
      // (held a step below the units' value so a squad beside a crown still wins at command zoom)
      c = mix(vec3f(0.36, 0.045, 0.11), c * 0.82, open);
      // Deep in the crown the blossom goes cooler and greyer (lavender shade), not a darker, redder pink.
      let deep = (1.0 - i.colour.a) * open;
      c = mix(c, vec3f(dot(c, vec3f(0.3, 0.55, 0.15))) * vec3f(0.96, 0.95, 1.06), 0.35 * deep);
      rough = 0.58; sheen = 0.7;
    }
  } else if (TURNING && u32(inst.misc.y + 0.5) == 1u && i.turn.x > 0.0) {
    // A maple leaf on its way out dries from red through gold to brown before it goes.
    let dry = smoothstep(0.05, 0.6, i.turn.x);
    let lum = 0.55 + 0.9 * dot(c, vec3f(0.3, 0.5, 0.2));
    let gold = vec3f(0.5, 0.31, 0.07) * lum;
    let brown = vec3f(0.2, 0.11, 0.045) * lum;
    c = mix(c, mix(gold, brown, smoothstep(0.45, 1.0, dry)), dry);
    sheen = mix(0.62, 0.4, dry);
  }
  c *= 1.0 - 0.25 * inst.misc.z;
  // Seen against the light, leaves carry it through: brighter and warmer.
  let back = saturate(-dot(v, frame.sunDir.xyz) * 1.3 - 0.1);
  if (TURNING && role > ${Ei.Bloom-.5} && role < ${Ei.Petal+.5}) {
    // Petals are thinner still: lit from behind they pale and glow (light through a petal is nearly white).
    c = mix(c, c * 0.35 + vec3f(0.6, 0.52, 0.55), 0.45 * back) * (1.0 + 0.45 * back);
  } else {
    c = c * (1.0 + 0.55 * back) + c * c * vec3f(0.5, 0.35, 0.1) * back;
  }
  // After dark, the plaza's lights catch the crowns that stand over it: most on the undersides, some round the lower
  // half, fading with height above the paving (so it reads from the game camera, which sees crowns from above).
  let turned = select(i.turn.x, 1.0, role > ${Ei.Wild+.5});
  let hf = saturate((i.world.y - inst.posScale.y) / max(inst.misc.x, 0.5));
  let under = saturate(0.5 - n.y * 0.75) + 0.4 * (1.0 - smoothstep(0.25, 0.8, hf));
  var emis = vec3f(0.0);
  if (TURNING) { emis = c * PLAZA_GLOW * (PLAZA_GLOW_K * nightK() * under * turned * smoothstep(-2.0, 2.0, inst.conv.x) * mix(0.4, 1.0, i.colour.a)); }
  // Cloth BRDF: wrapped diffuse, soft sheen, and sunlight carried through the leaf when it is backlit.
  return packGBuffer(saturate(c), n, rough, 0.0, emis, i.colour.a, MAT_CLOTH, sheen, i.curClip, i.prevClip);
}
`,na=`
${ea}
@vertex fn vsSolid(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(placeVertex(v, insts[ii], false, vegU.times.x).pos, 1.0);
}
@vertex fn vsFoliage(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(placeVertex(v, insts[ii], true, vegU.times.x).pos, 1.0);
}
`,ra=(e,t,n)=>e*n/Math.max(t,.5);function ia(e,t,n=18,r=.004){let i=Math.min(n,.2*t);if(i<=e)return 1;let a=e/i,o=a*a;return o<r?r:o}function aa(e){let t=0;for(;t<7&&e<=1/(2<<t);)t++;return t}function oa(e,t,n,r,i=.09){let a=n-1;r.b=-1,r.fadeB=1,r.fadeA=1;for(let n=0;n<t.length;n++){let o=t[n],s=o*(1-i),c=o*(1+i);if(e>=c)return r.a=Math.min(n,a),r;if(e>s){let t=Math.min(n,a),i=Math.min(n+1,a);if(r.a=t,t!==i){let t=(e-s)/(c-s);r.fadeA=t,r.b=i,r.fadeB=-t}return r}}return r.a=Math.min(t.length,a),r}function sa(e,t,n,r,i,a){for(let o=0;o<6;o++){let s=t+o*4;if(e[s]*n+e[s+1]*r+e[s+2]*i+e[s+3]<-a)return!1}return!0}function ca(e,t,n,r,i,a,o,s){for(let c=0;c<6;c++){let l=t+c*4,u=e[l],d=e[l+1],f=e[l+2];if(u*(u>=0?a:n)+d*(d>=0?o:r)+f*(f>=0?s:i)+e[l+3]<0)return!1}return!0}function la(e,t,n,r,i,a,o){let s=i[a]-e,c=i[a+1]-t,l=i[a+2]-n,u=-(s*o[0]+c*o[1]+l*o[2]);u<0&&(u=0);let d=s+o[0]*u,f=c+o[1]*u,p=l+o[2]*u,m=i[a+3]+r;return d*d+f*f+p*p<=m*m}function ua(e,t,n,r,i=1.25){return(e<=t?1:(t/e)**+i)*(e<=n?1:e>=r?0:1-(e-n)/(r-n))}var da=5,fa=4,pa=fa,ma=fa+8,ha=fa+16,ga=ha-pa,_a=ha+8,va=20,ya=32,ba=.4,xa=-100,Sa=class{stats={instances:0,shadowInstances:0,triangles:0,shadowTriangles:0,drawCalls:0,turning:0};device;infos;vb;ib;baseVertex=[];baseIndex=[];instBuf;instData;cap;bgl;bg;pipeSolid;pipeSolidShadow;pipeFoliage;pipeFoliageShadow;n=0;px=new Float32Array;py=new Float32Array;pz=new Float32Array;scale=new Float32Array;cosY=new Float32Array;sinY=new Float32Array;tint=new Float32Array;meshOf=new Uint16Array;damp=new Float32Array;cells=[];mask=new Uint8Array;keepW=new Float32Array;keepS=new Float32Array;scaleK=new Float32Array;lodA=new Int8Array;lodB=new Int8Array;fadeA=new Float32Array;marg=new Float32Array;sets=new Uint8Array;rootM=new Float32Array;rootEpoch=new Int32Array;epoch=0;lastConv=null;wasActive=!1;lastTick=-1;segCount;segOffset;pick={a:0,fadeA:1,b:-1,fadeB:1};ms={margin:0,team:0,cell:0};root=new Float32Array(3);constructor(e,t,n){let r=this.device=e.device;this.infos=n;let i=0,a=0;for(let e of n)this.baseVertex.push(i/36),this.baseIndex.push(a),i+=e.mesh.vertices.byteLength,a+=e.mesh.indices.length;this.vb=r.createBuffer({label:`veg-static-vb`,size:Math.max(i,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.ib=r.createBuffer({label:`veg-static-ib`,size:Math.max(a*4,4),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),n.forEach((e,t)=>{r.queue.writeBuffer(this.vb,this.baseVertex[t]*36,e.mesh.vertices),r.queue.writeBuffer(this.ib,this.baseIndex[t]*4,e.mesh.indices)}),this.cap=4096,this.instData=new Float32Array(this.cap*va),this.instBuf=r.createBuffer({label:`veg-static-instances`,size:this.cap*80,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bgl=r.createBindGroupLayout({label:`veg-static`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),this.makeBindGroup(),this.segCount=new Uint32Array(da*n.length*_a),this.segOffset=new Uint32Array(da*n.length*_a);let o=r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,this.bgl]}),s=[{arrayStride:36,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`snorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`unorm8x4`}]}],c=r.createShaderModule({label:`veg-static-gbuffer`,code:ta}),l=r.createShaderModule({label:`veg-static-shadow`,code:na}),u=e.formats.gbuffer.map(e=>({format:e})),d=(t,n,r,i)=>({label:`veg-${t}${i?`-plain`:``}`,layout:o,vertex:{module:c,entryPoint:t,buffers:s,constants:{TURNING:+!i}},fragment:{module:c,entryPoint:n,targets:u,constants:{TURNING:+!i}},primitive:{cullMode:r},depthStencil:{format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}}),f=(t,n,r,i,a)=>({label:`veg-${t}-shadow${a?`-plain`:``}`,layout:o,vertex:{module:l,entryPoint:t,buffers:s,constants:{TURNING:+!a}},primitive:{cullMode:n},depthStencil:{format:e.formats.shadow,depthWriteEnabled:!0,depthCompare:`less`,depthBias:r,depthBiasSlopeScale:i}});this.pipeSolid=r.createRenderPipeline(d(`vsSolid`,`fsSolid`,`back`,!1)),this.pipeSolidShadow=r.createRenderPipeline(f(`vsSolid`,`back`,1,2,!1));let p=r.createRenderPipeline(d(`vsFoliage`,`fsFoliage`,`none`,!1)),m=r.createRenderPipeline(f(`vsFoliage`,`none`,2,2.5,!1));this.pipeFoliage=[p,p],this.pipeFoliageShadow=[m,m],r.createRenderPipelineAsync(d(`vsFoliage`,`fsFoliage`,`none`,!0)).then(e=>{this.pipeFoliage[1]=e},()=>{}),r.createRenderPipelineAsync(f(`vsFoliage`,`none`,2,2.5,!0)).then(e=>{this.pipeFoliageShadow[1]=e},()=>{})}makeBindGroup(){this.bg=this.device.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.instBuf}}]})}setInstances(e,t,n,r,i,a,o){let s=Math.ceil(a/ya),c=a*.5,l=new Int32Array(e),u=new Uint32Array(e),d=new Int32Array(s*s+1);for(let n=0;n<e;n++){let e=Math.min(s-1,Math.max(0,Math.floor((t[n*4]+c)/ya))),r=Math.min(s-1,Math.max(0,Math.floor((t[n*4+2]+c)/ya)));l[n]=r*s+e,d[l[n]+1]++}for(let e=0;e<s*s;e++)d[e+1]+=d[e];let f=d.slice();for(let t=0;t<e;t++)u[f[l[t]]++]=t;this.n=e,this.px=new Float32Array(e),this.py=new Float32Array(e),this.pz=new Float32Array(e),this.scale=new Float32Array(e),this.cosY=new Float32Array(e),this.sinY=new Float32Array(e),this.tint=new Float32Array(e*4),this.meshOf=new Uint16Array(e),this.damp=new Float32Array(e),this.mask=new Uint8Array(e),this.keepW=new Float32Array(e),this.keepS=new Float32Array(e),this.scaleK=new Float32Array(e),this.lodA=new Int8Array(e),this.lodB=new Int8Array(e),this.fadeA=new Float32Array(e),this.marg=new Float32Array(e*4),this.sets=new Uint8Array(e),this.rootM=new Float32Array(e),this.rootEpoch=new Int32Array(e).fill(-1);for(let a=0;a<e;a++){let e=u[a];this.px[a]=t[e*4],this.py[a]=t[e*4+1],this.pz[a]=t[e*4+2],this.scale[a]=t[e*4+3],this.cosY[a]=Math.cos(n[e]),this.sinY[a]=Math.sin(n[e]),this.tint.set(r.subarray(e*4,e*4+4),a*4),this.meshOf[a]=i[e],this.damp[a]=o?o[e]:0}this.cells=[];for(let e=0;e<s*s;e++){let t=d[e],n=d[e+1];if(n===t)continue;let r=1e9,i=1e9,a=1e9,o=-1e9,s=-1e9,c=-1e9;for(let e=t;e<n;e++){let t=this.infos[this.meshOf[e]].mesh,n=this.scale[e],l=t.radius*n,u=this.py[e]+t.centerY*n;r=Math.min(r,this.px[e]-l),o=Math.max(o,this.px[e]+l),i=Math.min(i,u-l),s=Math.max(s,u+l),a=Math.min(a,this.pz[e]-l),c=Math.max(c,this.pz[e]+l)}this.cells.push({start:t,end:n,x0:r,y0:i,z0:a,x1:o,y1:s,z1:c})}}prepare(e){let t=this.infos,n=t.length,r=this.segCount,i=this.segOffset;r.fill(0);let a=e.eye,o=e.planes,s=this.pick,c=this.mask,l=this.marg,u=this.sets,d=this.stats;d.instances=0,d.shadowInstances=0,d.triangles=0,d.shadowTriangles=0,d.drawCalls=0,d.turning=0;let f=[1,.6,.34,.2],p=e.conversion??null,m=e.conversionGap??2.6;if(p){let e=p.activeCount>0,t=!p.dirty.empty&&p.tick!==this.lastTick;(p!==this.lastConv||e||this.wasActive||t)&&this.epoch++,this.lastConv=p,this.wasActive=e,this.lastTick=p.tick}else this.lastConv=null;let h=this.rootM,g=this.rootEpoch,_=this.epoch,v=(e,t,r)=>(e*n+t)*_a+r;for(let n of this.cells){let i=+!!ca(o,0,n.x0,n.y0,n.z0,n.x1,n.y1,n.z1),y=(n.x0+n.x1)*.5,b=(n.y0+n.y1)*.5,x=(n.z0+n.z1)*.5,S=Math.hypot(n.x1-n.x0,n.y1-n.y0,n.z1-n.z0)*.5;for(let t=0;t<e.cascadeCount;t++)la(y,b,x,S,e.cascadeSpheres,t*4,e.toLight)&&(i|=2<<t);if(i===0)for(let e=n.start;e<n.end;e++)c[e]=0;else for(let y=n.start;y<n.end;y++){let n=t[this.meshOf[y]],b=n.mesh,x=this.scale[y],S=this.px[y],C=this.py[y]+b.centerY*x,w=this.pz[y],T=b.radius*x,E=Math.hypot(S-a[0],C-a[1],w-a[2]),D=ra(b.height*x,E,e.pxPerRad),O=0;if(D>=n.minPx&&(i&1&&sa(o,0,S,C,w,T)&&(O=1),n.shadows&&D>=5))for(let t=0;t<e.cascadeCount;t++)i&2<<t&&la(S,C,w,T,e.cascadeSpheres,t*4,e.toLight)&&(O|=2<<t);if(c[y]=O,O===0)continue;let k=(D-n.minPx)/(n.minPx*1.5),A=k>=1?1:k*k*(3-2*k),j=yi[b.form]??null;if(p&&(j||n.dieback)){if(g[y]!==_){g[y]=_;let e=this.root;Ci(p,m,S,w,e,this.ms);let t=e[0],n=e[1],r=e[2];h[y]=t;let i=1;if(l[y*4]=xa,l[y*4+1]=0,l[y*4+2]=0,l[y*4+3]=0,j){let e=Math.hypot(n,r)*T,a=bi(j,t-e,t+e);i=+!!a.wild|(a.sun?2:0),t+e>=-4&&(l[y*4]=t,l[y*4+1]=n,l[y*4+2]=r)}u[y]=i|(l[y*4]===xa?4:0)}if(n.dieback){let e=h[y];if(e>-2.4){let t=e>=-.6?0:(-.6-e)/1.8;if((A*=t*t*(3-2*t))<=.01){c[y]=0;continue}}}}else u[y]=5,l[y*4]=xa,l[y*4+1]=0,l[y*4+2]=0,l[y*4+3]=0;this.scaleK[y]=A;let M=u[y];(M&3)==3&&d.turning++;let N=this.meshOf[y],P=M&4?ga:0;b.solid.length&&(oa(D,n.thresholds,b.solid.length,s),this.lodA[y]=s.a,this.lodB[y]=s.b,this.fadeA[y]=s.fadeA);let F=b.foliage&&M&1?ia(ra(b.foliage.leafSpan*x,E,e.pxPerRad),D):0,I=b.foliageSun&&M&2?ia(ra(b.foliageSun.leafSpan*x,E,e.pxPerRad),D):0;this.keepW[y]=F,this.keepS[y]=I,O&1&&(d.instances++,b.solid.length&&(r[v(0,N,s.a)]++,s.b>=0&&r[v(0,N,s.b)]++),F>0&&r[v(0,N,P+pa+aa(F))]++,I>0&&r[v(0,N,ma+aa(I))]++);for(let t=0;t<e.cascadeCount;t++)O&2<<t&&(d.shadowInstances++,b.solid.length&&r[v(t+1,N,Math.min(b.solid.length-1,Math.max(s.a,s.b)+ +(t>=2)))]++,F>0&&r[v(t+1,N,P+pa+aa(Math.max(F*f[t],.004)))]++,I>0&&r[v(t+1,N,ma+aa(Math.max(I*f[t]*ba,.004)))]++)}}let y=0;for(let e=0;e<r.length;e++)i[e]=y,y+=r[e],r[e]=0;if(y>this.cap){for(;this.cap<y;)this.cap*=2;this.instData=new Float32Array(this.cap*va),this.instBuf.destroy(),this.instBuf=this.device.createBuffer({label:`veg-static-instances`,size:this.cap*80,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.makeBindGroup()}let b=this.instData,x=(n,a,o,s)=>{let c=t[this.meshOf[a]],u=(i[n]+r[n]++)*va,d=this.scale[a]*this.scaleK[a];b[u]=this.px[a],b[u+1]=this.py[a],b[u+2]=this.pz[a],b[u+3]=d,b[u+4]=this.cosY[a],b[u+5]=this.sinY[a],b[u+6]=o,b[u+7]=s,b[u+8]=this.tint[a*4],b[u+9]=this.tint[a*4+1],b[u+10]=this.tint[a*4+2],b[u+11]=this.tint[a*4+3],b[u+12]=c.mesh.height*d,b[u+13]=c.mesh.form||c.mesh.solidKind,b[u+14]=e.wetness,b[u+15]=this.damp[a],b[u+16]=l[a*4],b[u+17]=l[a*4+1],b[u+18]=l[a*4+2],b[u+19]=l[a*4+3]};for(let n=0;n<this.n;n++){let r=c[n];if(r===0)continue;let i=this.meshOf[n],a=t[i].mesh,o=this.keepW[n],s=this.keepS[n],l=u[n]&4?ga:0;r&1&&(a.solid.length&&(x(v(0,i,this.lodA[n]),n,1,this.fadeA[n]),this.lodB[n]>=0&&x(v(0,i,this.lodB[n]),n,1,-this.fadeA[n])),o>0&&x(v(0,i,l+pa+aa(o)),n,o,1),s>0&&x(v(0,i,ma+aa(s)),n,s,1));for(let t=0;t<e.cascadeCount;t++)if(r&2<<t){if(a.solid.length&&x(v(t+1,i,Math.min(a.solid.length-1,Math.max(this.lodA[n],this.lodB[n])+ +(t>=2))),n,1,1),o>0){let e=Math.max(o*f[t],.004);x(v(t+1,i,l+pa+aa(e)),n,e,1)}if(s>0){let e=Math.max(s*f[t]*ba,.004);x(v(t+1,i,ma+aa(e)),n,e,1)}}}y>0&&this.device.queue.writeBuffer(this.instBuf,0,b,0,y*va)}draw(e,t,n,r){let i=this.infos.length,a=r>0,o=this.stats;e.setBindGroup(0,t),e.setBindGroup(1,n),e.setBindGroup(2,this.bg),e.setVertexBuffer(0,this.vb),e.setIndexBuffer(this.ib,`uint32`);let s=0;for(let t=0;t<3;t++){let n=t===0?0:1,c=+(t===2),l=t===0?0:t===1?pa:ha,u=t===0?fa:t===1?ha:_a,d=n===0?a?this.pipeSolidShadow:this.pipeSolid:(a?this.pipeFoliageShadow:this.pipeFoliage)[c],f=!1;for(let t=0;t<i;t++){let a=this.infos[t].mesh;for(let p=l;p<u;p++){let l=(r*i+t)*_a+p,u=this.segCount[l];if(u===0)continue;let m=p-(c?ga:0),h,g;if(n===0){let e=a.solid[m];if(!e)continue;h=e.first,g=e.count}else{let e=m<ma?a.foliage:a.foliageSun;if(!e)continue;h=e.first,g=e.prefix[m-(m<ma?pa:ma)]}g!==0&&(f||=(e.setPipeline(d),!0),e.drawIndexed(g,u,this.baseIndex[t]+h,this.baseVertex[t],this.segOffset[l]),s+=g/3*u,o.drawCalls++)}}}a?o.shadowTriangles+=s:o.triangles+=s}dispose(){this.vb.destroy(),this.ib.destroy(),this.instBuf.destroy()}};function Ca(e,t,n,r,i,a=.2,o=2){let s=[],c=()=>[e.range(-1,1),e.range(-1,1),e.range(-1,1)],l=e=>ui([r[0][0]*e[0]+r[1][0]*e[1]+r[2][0]*e[2],r[0][1]*e[0]+r[1][1]*e[1]+r[2][1]*e[2],r[0][2]*e[0]+r[1][2]*e[1]+r[2][2]*e[2]]),u=e=>Math.abs(si(e,r[0]))*n[0]+Math.abs(si(e,r[1]))*n[1]+Math.abs(si(e,r[2]))*n[2];for(let t=0;t<3;t++)for(let i=-1;i<=1;i+=2){let o=c(),l=ui([r[t][0]*i+o[0]*a,r[t][1]*i+o[1]*a,r[t][2]*i+o[2]*a]);s.push({n:l,d:n[t]*e.range(.84,1),tone:e.range(.88,1.08),rank:0})}for(let t=0;t<3;t++)for(let r=-1;r<=1;r+=2){let i=1+e.int(2);for(let a=0;a<i;a++){let i=[e.range(-.34,.34)/n[0],e.range(-.34,.34)/n[1],e.range(-.34,.34)/n[2]],a=Math.max(n[0],n[1],n[2]);i[0]*=a,i[1]*=a,i[2]*=a,i[t]=r;let o=l(i);s.push({n:o,d:u(o)*e.range(.86,.95),tone:e.range(.86,1.1),rank:1})}}let d=Math.min(1,.55+a);for(let t=0;t<3;t++)for(let r=-1;r<=1;r+=2)for(let i=-1;i<=1;i+=2){let a=[0,0,0],o=(t+1)%3;a[t]=r*e.range(.6,1),a[o]=i*e.range(.6,1),a[(t+2)%3]=e.range(-.22,.22);let c=l([a[0]/n[0],a[1]/n[1],a[2]/n[2]]);s.push({n:c,d:u(c)*(1-e.range(.09,.24)*d),tone:e.range(.86,1.1),rank:2})}for(let t=0;t<8;t++){let r=l([(t&1?1:-1)*e.range(.6,1)/n[0],(t&2?1:-1)*e.range(.6,1)/n[1],(t&4?1:-1)*e.range(.6,1)/n[2]]);s.push({n:r,d:u(r)*(1-e.range(.14,.3)*d),tone:e.range(.86,1.1),rank:2})}for(let t=0;t<o;t++){let t=l([e.range(.35,1)*(e.float()<.5?-1:1),e.range(.25,1)*(e.float()<.22?-1:1),e.range(.35,1)*(e.float()<.5?-1:1)]);s.push({n:t,d:u(t)*e.range(.52,.7),tone:e.range(.84,1.1),rank:1})}let f=(t,n,r)=>{let i=[e.range(.3,1),e.range(.3,1),e.range(.3,1)];e.float()<.6&&(i[e.int(3)]=e.range(0,.1)),i[0]*=e.float()<.5?-1:1,i[1]*=e.float()<.3?-1:1,i[2]*=e.float()<.5?-1:1;let a=l(i);s.push({n:a,d:u(a)*e.range(t,n),tone:e.range(.82,1.14),rank:r})};for(let e=0;e<i;e++)f(.7,.86,2);for(let e=0;e<i*3;e++)f(.86,.95,3);return{c:t,planes:s,bed:r[1],reach:Math.hypot(n[0],n[1],n[2])}}function wa(e,t,n,r=2){let i=t[0]-e.c[0],a=t[1]-e.c[1],o=t[2]-e.c[2];for(let t of e.planes)if(t.rank<=r&&t.n[0]*i+t.n[1]*a+t.n[2]*o>t.d*n)return!1;return!0}function Ta(e,t){let n=e.reach*3+1,r=e.c,i=e=>[r[0]+(e&1?n:-n),r[1]+(e&2?n:-n),r[2]+(e&4?n:-n)],a=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].map(e=>({pts:e.map(i),plane:-1})),o=1e-7;for(let n=0;n<e.planes.length;n++){let i=e.planes[n];if(i.rank>t)continue;let s=[],c=[],l=e=>i.n[0]*(e[0]-r[0])+i.n[1]*(e[1]-r[1])+i.n[2]*(e[2]-r[2])-i.d,u=!1;for(let e of a){let t=[],n=e.pts.length;for(let r=0;r<n;r++){let i=e.pts[r],a=e.pts[(r+1)%n],s=l(i),d=l(a);if(s<=o&&(t.push(i),s>=-1e-7&&c.push(i)),s<-1e-7&&d>o||s>o&&d<-1e-7){let e=s/(s-d),n=[i[0]+(a[0]-i[0])*e,i[1]+(a[1]-i[1])*e,i[2]+(a[2]-i[2])*e];t.push(n),c.push(n),u=!0}}t.length>=3&&s.push({pts:t,plane:e.plane})}if(u&&c.length>=3){let e=[0,0,0];for(let t of c)e[0]+=t[0]/c.length,e[1]+=t[1]/c.length,e[2]+=t[2]/c.length;let t=fi(i.n),r=ci(i.n,t),a=c.map(n=>Math.atan2(si(ii(n,e),r),si(ii(n,e),t))),o=c.map((e,t)=>t).sort((e,t)=>a[e]-a[t]),l=[];for(let e of o){let t=c[e],n=l[l.length-1];(!n||li(ii(t,n))>1e-5)&&l.push(t)}l.length>2&&li(ii(l[0],l[l.length-1]))<=1e-5&&l.pop(),l.length>=3&&s.push({pts:l,plane:n})}a=s}return a.filter(e=>e.plane>=0)}function Ea(e,t,n,r){let i=e.indexCount;for(let i=0;i<t.length;i++){let a=t[i],o=Ta(a,n),s=new Map,c=e=>Math.round(e[0]*2e4)+`,`+Math.round(e[1]*2e4)+`,`+Math.round(e[2]*2e4);for(let e of o){let t=a.planes[e.plane].n;for(let n of e.pts){let e=c(n),r=s.get(e);r?(r[0]+=t[0],r[1]+=t[1],r[2]+=t[2]):s.set(e,[t[0],t[1],t[2]])}}for(let l of o){let o=a.planes[l.plane],u=l.pts.length,d=!0,f=!0;for(let e of l.pts){e[1]>=r&&(d=!1);let a=!1;for(let r=0;r<t.length&&!a;r++)r!==i&&wa(t[r],e,.98,n)&&(a=!0);a||(f=!1)}if(d||f)continue;let p=[0,0,0];for(let e of l.pts)p[0]+=e[0]/u,p[1]+=e[1]/u,p[2]+=e[2]/u;let m=si(ci(ii(l.pts[1],l.pts[0]),ii(l.pts[2],l.pts[0])),o.n)<0?l.pts.slice().reverse():l.pts,h=1e9;for(let e=0;e<u;e++){let t=m[e],n=ii(m[(e+1)%u],t),r=li(n)||1,i=ii(p,t);h=Math.min(h,li(ci(n,i))/r)}let g=.34*o.tone,_=[g*.975,g,g*1.05],v=e=>{let n=1;for(let r=0;r<t.length;r++)r!==i&&wa(t[r],e,1.22)&&(n=.42);return n},y=e.vertex(p,a.bed,o.n,_,v(p),0,Math.min(1,h/.5),0),b=m.map(t=>e.vertex(t,a.bed,ui(s.get(c(t))??o.n),_,v(t),0,0,0));for(let t=0;t<u;t++)e.tri(y,b[t],b[(t+1)%u])}}return{first:i,count:e.indexCount-i}}function eo(e,t){let n=e.range(0,Math.PI*2),r=[Math.cos(n),0,Math.sin(n)],i=pi([0,1,0],r,t);return[r,i,ui(ci(r,i))]}function to(e,t,n){let r=ui([t.range(-1,1),t.range(-1,1),t.range(-1,1)]),i=t.range(-n,n);return[pi(e[0],r,i),pi(e[1],r,i),pi(e[2],r,i)]}function no(e,t,n){let r=[],i=(e,t,n,r)=>ri(ri(ai(e[0],t),ai(e[1],n)),ai(e[2],r)),a=(e,n,a,o,s,c,l)=>{let u=[0];for(let e=1;e<o;e++)u.push(e/o+t.range(-.12,.12)/o*2);u.push(1);for(let d=0;d<o;d++){let f=(u[d]*2-1)*n[1],p=(u[d+1]*2-1)*n[1],m=d/Math.max(1,o-1),h=[n[0]*t.range(.86,1)*(1-.12*m),(p-f)*.5+.03,n[2]*t.range(.86,1)*(1-.12*m)],g=i(a,t.range(-.09,.09)*n[0],(f+p)*.5,t.range(-.09,.09)*n[2]);r.push(Ca(t,ri(e,g),h,o>1?to(a,t,.07):a,s,c,d===o-1?l:Math.min(l,1)))}};if(e===`boulder`){let e=eo(t,t.range(.12,.5)),n=[t.range(.62,.84),t.range(.5,.84),t.range(.5,.74)];a([0,n[1]*t.range(.4,.58),0],n,e,2+t.int(2),5+t.int(3),.3,1+t.int(2));let i=1+t.int(2),o=t.range(0,Math.PI*2);for(let r=0;r<i;r++){let i=o+r*t.range(1.7,2.6),s=t.range(.5,.74),c=t.range(.5,.72),l=[n[0]*s,n[1]*t.range(.5,.85),n[2]*s*t.range(.9,1.2)];a([Math.cos(i)*c,l[1]*t.range(.3,.5),Math.sin(i)*c],l,to(e,t,.28),1+t.int(2),4+t.int(3),.28,1+t.int(2))}let s=2+t.int(3);for(let n=0;n<s;n++){let n=t.range(0,Math.PI*2),i=t.range(.66,.98),a=[t.range(.26,.5),t.range(.18,.4),t.range(.22,.42)];r.push(Ca(t,[Math.cos(n)*i,a[1]*.35,Math.sin(n)*i],a,to(e,t,.5),3+t.int(2),.26,1+t.int(2)))}}else if(e===`outcrop`){let e=eo(t,t.range(.3,.7)),n=3+t.int(3),a=-.85;for(let o=0;o<n;o++){let s=t.range(.24,.42),c=t.range(.45,1.1)*(.65+.55*Math.sin((o+.5)/n*Math.PI)),l=[s,c,t.range(.4,.72)];a+=s*.9;let u=i(e,a*.92,0,t.range(-.2,.2));r.push(Ca(t,[u[0],c*t.range(.3,.5)+u[1]*.3,u[2]],l,to(e,t,.14),6+t.int(4),.14,1+t.int(2))),a+=s*.9}}else if(e===`slab`){let e=eo(t,t.range(.06,.3)),n=[t.range(.82,1),t.range(.2,.3),t.range(.6,.8)];r.push(Ca(t,[0,n[1]*.4,0],n,e,6+t.int(3),.12,1));let i=[n[0]*t.range(.5,.75),t.range(.17,.26),n[2]*t.range(.55,.8)];if(r.push(Ca(t,[t.range(-.28,.28),n[1]*1.25+i[1]*.55,t.range(-.18,.18)],i,to(e,t,.2),6+t.int(3),.14,1+t.int(2))),t.float()<.7){let n=[t.range(.28,.45),t.range(.18,.32),t.range(.26,.4)],i=t.range(0,Math.PI*2);r.push(Ca(t,[Math.cos(i)*.85,n[1]*.4,Math.sin(i)*.7],n,to(e,t,.6),5,.24,2))}}else if(e===`spire`){let e=eo(t,t.range(.9,1.25)),n=[t.range(.48,.66),t.range(.36,.52),t.range(.9,1.3)];r.push(Ca(t,[0,n[2]*.62,0],n,e,8+t.int(3),.16,2+t.int(2)));for(let n=0;n<2+t.int(2);n++){let n=t.range(0,Math.PI*2),i=t.range(.55,.9),a=[t.range(.28,.5),t.range(.22,.4),t.range(.35,.7)];r.push(Ca(t,[Math.cos(n)*i,a[2]*.4,Math.sin(n)*i],a,to(e,t,.3),6+t.int(3),.2,1+t.int(2)))}}else{let e=eo(t,t.range(0,.9)),n=[t.range(.72,1),t.range(.38,.7),t.range(.55,.9)];r.push(Ca(t,[0,n[1]*.45,0],n,e,4+t.int(3),.28,2+t.int(2)))}let o=new hi,s=(e===`stone`?[2,1]:[3,2,1]).map(e=>Ea(o,r,e,-.42));return o.finish(n,s,null,0)}var ro=e=>e<0?0:e>1?1:e,io=(e,t,n)=>e+(t-e)*n,ao=Math.PI*2;function oo(e,t,n,r,i,a,o,s){let c=[t],l=ui(n),u=t,d=r/i;for(let t=0;t<i;t++){let t=[e.range(-1,1),e.range(-1,1),e.range(-1,1)];l=ui(ri(ri(l,ai(a,o)),ai(t,s))),u=oi(u,l,d),c.push(u)}return c}function so(e,t){let n=ro(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return di(e[r],e[r+1],n-r)}function co(e,t){let n=ro(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return ui(ii(e[r+1],e[r]))}var lo=(e,t,n,r=1)=>Array.from({length:n},(i,a)=>io(e,t,(a/(n-1))**r));function uo(e,t,n,r,i,a){let o=e.indexCount;for(let o of t){if(o.level>3-n)continue;let t=n===0?1:o.pts.length>4?2:1,s=[];for(let e=0;e<o.pts.length;e+=t)s.push(e);s[s.length-1]!==o.pts.length-1&&s.push(o.pts.length-1);let c=o.radii[0],l=Math.max(3,Math.round((c>.14?12:c>.06?8:5)/(1+n*.8))),u=null,d=[1,0,0],f=[],p=0;for(let t=0;t<s.length;t++){let n=s[t],c=o.pts[n],m=o.pts[Math.max(0,n-1)],h=ui(ii(o.pts[Math.min(o.pts.length-1,n+1)],m));if(!u)d=fi(h);else{let e=ci(u,h),t=li(e);t>1e-5&&(d=pi(d,ai(e,1/t),Math.asin(Math.min(1,t)))),d=ui(ii(d,ai(h,si(d,h))))}u=h;let g=ci(h,d);t>0&&(p+=li(ii(c,o.pts[s[t-1]])));let _=[],v=ro(c[1]/r)**1.5,y=ro(Math.hypot(c[0],c[2])/i);for(let t=0;t<l;t++){let r=t/l*ao,i=o.radii[n];if(o.flare){let e=Math.exp(-Math.max(c[1],-.2)/.32)*o.flare;i*=1+e*(.55+.45*Math.cos(r*4+o.pts[0][0]*9))}let s=ri(ai(d,Math.cos(r)),ai(g,Math.sin(r))),u=(.55+.45*ro((c[1]+.1)/.6))*(o.level===0?1:.86);_.push(o.piece?e.vertexRaw(oi(c,s,i),o.ringPivot?c:o.pivot,s,a,u,v,Math.round(ro(y*.6)*255),o.piece<<8|(o.group===void 0?0:o.group+1)):e.vertex(oi(c,s,i),h,s,a,u,v,y*.6,0))}f.push(_)}for(let t=0;t+1<f.length;t++){let n=f[t],r=f[t+1];for(let t=0;t<l;t++){let i=(t+1)%l;e.quad(n[t],n[i],r[i],r[t])}}}return{first:o,count:e.indexCount-o}}function fo(e,t,n,r,i,a){let o=[0,-.2,0],s=[.17,.25,.085],c=[[1.04,-.32,.7,.7,.35],[.97,.1,.78,.62,.5],[.84,.5,.62,.78,.72],[.6,.86,.36,.93,.9],[.3,1,.12,1,1]],l=[];for(let[t,u,d,f,p]of c){let c=[];for(let l=0;l<i;l++){let m=l/i*ao,h=1+.13*Math.sin(m*3+a)+.07*Math.sin(m*5+a*2.3),g=n*t*h,_=u<0?u:r*u*(.8+.2*h);c.push(e.vertexRaw([Math.cos(m)*g,_,Math.sin(m)*g],o,[Math.cos(m)*d,f,Math.sin(m)*d],s,p,0,0,ni.Moss<<8))}l.push(c)}for(let t=0;t+1<l.length;t++)for(let n=0;n<i;n++){let r=(n+1)%i;e.quad(l[t][n],l[t+1][n],l[t+1][r],l[t][r])}let u=e.vertexRaw([0,r*1.02,0],o,[0,1,0],s,1,0,0,ni.Moss<<8),d=l[l.length-1];for(let t=0;t<i;t++)e.tri(d[t],u,d[(t+1)%i]);t.count=e.indexCount-t.first}function po(e,t,n,r){let i=ui(t.n),a=ii(t.fwd,ai(i,si(t.fwd,i)));a=li(a)<1e-4?fi(i):ui(a);let o=ci(i,a),s=ro(t.p[1]/r)**1.5,c=t.size,l=t.shape===`bloom`||t.shape===`bunch`?.6:.25,u=(r,u,d,f,p=1)=>{let m=[t.p[0]+(o[0]*r+i[0]*u+a[0]*d)*c,t.p[1]+(o[1]*r+i[1]*u+a[1]*d)*c,t.p[2]+(o[2]*r+i[2]*u+a[2]*d)*c],h=di(t.colA,t.colB,f),g=ui([t.shade[0]+i[0]*.35+(o[0]*r+a[0]*d)*l,t.shade[1]+i[1]*.35+(o[1]*r+a[1]*d)*l,t.shade[2]+i[2]*.35+(o[2]*r+a[2]*d)*l]);return e.vertexRaw(m,t.p,g,h,t.ao*p,s,t.kind??Tr.Wild,Math.round(ro(n)*65535),t.ride??0)};if(t.shape===`maple`){let t=[[0,1],[.95,.86],[-.95,.86],[2,.58],[-2,.58]],n=[4,2,0,1,3],r=u(0,.06,0,.1,.8),i=[];for(let e=0;e<n.length;e++){let[r,a]=t[n[e]];if(e===0){let e=r-.5;i.push(u(Math.sin(e)*.3,0,Math.cos(e)*.3,.3))}i.push(u(Math.sin(r)*a,-.16*a*a,Math.cos(r)*a,1));let o=e+1<n.length?(r+t[n[e+1]][0])*.5:r+.5;i.push(u(Math.sin(o)*.36,.02,Math.cos(o)*.36,.35))}for(let t=0;t+1<i.length;t++)e.tri(r,i[t],i[t+1])}else if(t.shape===`frond`){let t=[];for(let e=0;e<=5;e++){let n=.84*e/5;t.push(u(0,.05-.14*n*n,n,.15+.5*n,e===0?.7:.9))}for(let n=0;n<5;n++){let r=.84*(n+1)/5+.13,i=.32*(1-.5*n/5);for(let a of[-1,1])e.tri(t[n],u(a*i,-.03-.14*r*r,r,1),t[n+1])}e.tri(u(-.035,-.05,.8,.6),u(.035,-.05,.8,.6),u(0,-.16,1.06,1))}else if(t.shape===`spray`)for(let t=-1;t<=1;t++){let n=t*.85,r=Math.cos(n),i=Math.sin(n),a=t===0?1:.82,o=(e,t)=>[e*r+t*i,-e*i+t*r],s=o(0,.04),c=o(-.27,.45*a),l=o(.27,.45*a),d=o(0,a),f=t===0?.1:0,p=u(s[0],0,s[1],.1,.8),m=u(c[0],f-.05,c[1],.6),h=u(d[0],f-.2,d[1],1),g=u(l[0],f-.05,l[1],.6);e.tri(p,g,h),e.tri(p,h,m)}else if(t.shape===`bloom`){let t=u(0,.02,0,0,.85),n=[];for(let e=0;e<5;e++){let t=e/5*ao;n.push(u(Math.sin(t-ao/10)*.56,.12,Math.cos(t-ao/10)*.56,.55,.9)),n.push(u(Math.sin(t-.42)*.9,.24,Math.cos(t-.42)*.9,.9)),n.push(u(+Math.sin(t),.3,+Math.cos(t),1)),n.push(u(Math.sin(t+.42)*.9,.24,Math.cos(t+.42)*.9,.9))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}else if(t.shape===`bunch`){let n=e=>{let n=Math.sin(t.p[0]*127.1+t.p[1]*311.7+t.p[2]*74.7+e*19.19)*43758.5453;return n-Math.floor(n)},r=n(0)*ao;for(let t=0;t<2;t++){let i=r+t*Math.PI+(n(t+1)-.5)*1.2,a=.42+.16*n(t+4),o=.56*(.82+.36*n(t+7)),s=[Math.sin(i)*a,.04+.1*n(t+10),Math.cos(i)*a],c=ui([Math.sin(i)*.5,1,Math.cos(i)*.5]),l=ui([c[1],-c[0],0]),d=ci(l,c),f=(e,t,n)=>[s[0]+(l[0]*e+c[0]*t+d[0]*n)*o,s[1]+(l[1]*e+c[1]*t+d[1]*n)*o,s[2]+(l[2]*e+c[2]*t+d[2]*n)*o],p=f(0,0,0),m=u(p[0],p[1],p[2],0,.85),h=[],g=n(t+13)*ao;for(let e=0;e<5;e++){let t=g+e/5*ao,n=f(Math.sin(t-ao/10)*.6,.14,Math.cos(t-ao/10)*.6),r=f(Math.sin(t-.3)*.97,.28,Math.cos(t-.3)*.97),i=f(Math.sin(t+.3)*.97,.28,Math.cos(t+.3)*.97);h.push(u(n[0],n[1],n[2],.5,.92)),h.push(u(r[0],r[1],r[2],1)),h.push(u(i[0],i[1],i[2],1))}for(let t=0;t<h.length;t++)e.tri(m,h[t],h[(t+1)%h.length])}}else if(t.shape===`bud`){let t=u(.04,.95,.06,1),n=[];for(let e=0;e<3;e++){let t=e/3*ao;n.push(u(Math.sin(t)*.32,0,Math.cos(t)*.32,.2,.8))}for(let r=0;r<3;r++)e.tri(n[r],n[(r+1)%3],t)}else if(t.shape===`clump`){let t=u(0,.4,0,.25,.9),n=[];for(let e=0;e<8;e++){let t=e/8*ao,r=e%2==0?1:.7;n.push(u(Math.sin(t)*r,e%2==0?0:.06,Math.cos(t)*r,e%2==0?1:.6))}for(let r=0;r<8;r++)e.tri(t,n[r],n[(r+1)%8])}else if(t.shape===`rosette`){let t=u(0,.03,0,.05,.7),n=[];for(let e=0;e<7;e++){let t=e/7*ao,r=e%2==0?1:.78;n.push(u(Math.sin(t-ao/14)*.17,.07,Math.cos(t-ao/14)*.17,.25,.8)),n.push(u(Math.sin(t)*r,.46*r,Math.cos(t)*r,1))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}else if(t.shape===`petal`)e.quad(u(0,0,-.5,.2),u(.42,.08,.05,1),u(0,0,.6,1),u(-.42,.08,.05,1));else{let t=u(0,0,0,0,.9),n=[];for(let e=0;e<5;e++){let t=e/5*ao;n.push(u(Math.sin(t-.42)*.72,.16,Math.cos(t-.42)*.72,.8)),n.push(u(+Math.sin(t),.24,+Math.cos(t),1)),n.push(u(Math.sin(t+.42)*.72,.16,Math.cos(t+.42)*.72,.8)),n.push(u(Math.sin(t+ao/10)*.3,.05,Math.cos(t+ao/10)*.3,.25))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}}function mo(e,t,n,r,i,a=[]){for(let e=t.length-1;e>0;e--){let r=n.int(e+1),i=t[e];t[e]=t[r],t[r]=i}a.length&&(t=t.concat(a));let o=e.indexCount,s=new Uint32Array(t.length);for(let n=0;n<t.length;n++)po(e,t[n],(n+.5)/t.length,r),s[n]=e.indexCount-o;let c=[];for(let e=0;e<8;e++){let n=Math.max(1,Math.ceil(t.length/(1<<e)));c.push(t.length?s[Math.min(t.length,n)-1]:0)}return{first:o,count:e.indexCount-o,clusters:t.length,prefix:c,leafSpan:i}}var ho=(e,t,n)=>{let r=(e[0]-t.c[0])/(t.r[0]*n),i=(e[1]-t.c[1])/(t.r[1]*n),a=(e[2]-t.c[2])/(t.r[2]*n);return r*r+i*i+a*a<1};function go(e,t,n,r,i,a,o,s,c,l={}){let u=l.under??.22,d=l.droop??.35,f=l.up??.45,p=l.kind??Tr.Wild,m=l.minUp??-2,h=.62+.3*(l.own??0),g=.5*(1-(l.own??0));for(let _=0;_<t.length;_++){let v=t[_],y=l.kindOf?l.kindOf(_):p,b=2*Math.PI*(v.r[0]*v.r[2]+v.r[1]*(v.r[0]+v.r[2])*.5),x=Math.round(b*i*v.weight/(a*a));for(let i=0;i<x;i++){let i;for(;;){let t=e.range(-1,1),n=e.range(0,ao),r=Math.sqrt(1-t*t);if(i=[r*Math.cos(n),t,r*Math.sin(n)],!(i[1]<m)&&(i[1]>-.15||e.float()<u))break}let p=l.tight?1-.1*e.float()*e.float():e.float()<.3?e.range(.45,.9):1-.25*e.float()*e.float(),b=[v.c[0]+i[0]*v.r[0]*p,v.c[1]+i[1]*v.r[1]*p,v.c[2]+i[2]*v.r[2]*p],x=!1;for(let e=0;e<t.length&&!x;e++)e!==_&&ho(b,t[e],.86)&&(x=!0);if(x)continue;let S=ui([i[0]/v.r[0],i[1]/v.r[1],i[2]/v.r[2]]),C=ui([(b[0]-n[0])/r[0],(b[1]-n[1])/r[1]+.25,(b[2]-n[2])/r[2]]),w=ui([S[0]*.6+e.range(-.4,.4),S[1]*.6+f+e.range(-.2,.3),S[2]*.6+e.range(-.4,.4)]),T=ui([i[0]+e.range(-.7,.7),-d+e.range(-.3,.3),i[2]+e.range(-.7,.7)]),E=ro(Math.hypot((b[0]-n[0])/r[0],(b[1]-n[1])/r[1],(b[2]-n[2])/r[2])*1.05),D=ro(.5+.5*S[1]),O=io(.26,1,D*D)*io(.5,1,E)*io(.45,1,ro((p-.45)/.5)),k=ro((.2+.65*D+e.range(-.25,.25))*io(.35,1,ro((p-.45)/.5))),[A,j]=s(v.hue+e.range(-.18,.18),k);c.push({p:b,n:w,fwd:T,size:a*e.range(.8,1.25),ao:O,colA:A,colB:j,shape:o,kind:y,shade:ui([S[0]*h+C[0]*g,S[1]*h+C[1]*g,S[2]*h+C[2]*g])})}let S=Math.round(x*(l.fill??0));for(let i=0;i<S;i++){let i=e.range(0,ao),u=Math.sqrt(e.float())*.86,d=e.range(-.1,.5)*Math.sqrt(1-u*u),f=[v.c[0]+Math.cos(i)*u*v.r[0],v.c[1]+d*v.r[1],v.c[2]+Math.sin(i)*u*v.r[2]],p=!1;for(let e=0;e<t.length&&!p;e++)e!==_&&ho(f,t[e],.7)&&(p=!0);if(p)continue;let[m,h]=l.fillPalette?l.fillPalette(v.hue+e.range(-.15,.15)):s(v.hue+e.range(-.15,.15),.12),g=ui([(f[0]-n[0])/r[0],(f[1]-n[1])/r[1]+.6,(f[2]-n[2])/r[2]]);c.push({p:f,n:ui([e.range(-.35,.35),1,e.range(-.35,.35)]),fwd:[Math.cos(i+e.range(-1,1)),0,Math.sin(i+e.range(-1,1))],size:a*e.range(.85,1.15)*(l.fillSize??2),ao:io(.3,.5,u),colA:ai(m,.6),colB:ai(h,.72),shape:l.fillShape??o,kind:y,shade:ui([g[0]*.6,g[1]*.6+.5,g[2]*.6])})}}}var _o=(e,t)=>{let n=ro(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return di(e[r],e[r+1],n-r)};function vo(e,t,n,r){let i={c:[0,n*.3,0],r:[t,n,t],weight:1,hue:e.float()},a=[[.022,.06,.03],[.045,.115,.045],[.09,.2,.065],[.19,.31,.1]];go(e,[i],i.c,i.r,.75,.068,`spray`,(e,t)=>{let n=ro(.04+e*.25+t*.66);return[_o(a,n-.25),_o(a,n+.1)]},r,{under:0,droop:.15,up:.55,minUp:0,kind:Tr.Sun,tight:!0,own:1})}function yo(e,t,n){let r=[],i=[],a=e.range(0,ao),o=[Math.cos(a),0,Math.sin(a)],s=e.range(2.3,3),c=[];for(let t=0;t<=8;t++){let n=t/8,r=-.4+(s+.4)*n,i=.7*n*n-.22*Math.sin(n*Math.PI);c.push([o[0]*i+e.range(-.04,.04),r,o[2]*i+e.range(-.04,.04)])}r.push({pts:c,radii:lo(.36,.25,9,.7),level:0,flare:.8});let l=c[8],u=(t,n,r,a=1)=>{i.push({c:[t[0],t[1]+n*r*.35,t[2]],r:[n*e.range(.9,1.12),n*r,n*e.range(.9,1.12)],weight:a,hue:e.float()})},d=(t,n,i,a)=>{let o=oo(e,t,n,i,3,[0,1,0],.25,.3);return r.push({pts:o,radii:lo(a,a*.3,4),level:3}),o[3]},f=4+e.int(2),p=e.range(0,ao);for(let t=0;t<f;t++){let n=p+t/f*ao+e.range(-.3,.3),i=e.range(.6,1.05),a=[Math.cos(n)*Math.cos(i),Math.sin(i),Math.sin(n)*Math.cos(i)],o=e.range(2.7,3.7),s=oo(e,so(c,e.range(.72,.98)),a,o,7,[Math.cos(n),0,Math.sin(n)],.2,.2);r.push({pts:s,radii:lo(.19,.05,8,.8),level:1}),u(s[7],e.range(1.1,1.45),e.range(.5,.62));let l=2+e.int(2);for(let t=0;t<l;t++){let n=.34+.52*(t+e.float()*.6)/l,i=so(s,n),a=co(s,n),o=(t%2==0?1:-1)*e.range(.75,1.3),c=t===l-1&&e.float()<.6?e.range(-.45,-.1):e.range(.1,.7),f=ui(ri(pi(a,[0,1,0],o),[0,c,0])),p=oo(e,i,f,e.range(1.2,2),5,[f[0],c<0?-.15:.05,f[2]],.25,.22);r.push({pts:p,radii:lo(.085,.026,6),level:2}),u(p[5],e.range(.8,1.15),e.range(.5,.66)),d(p[3],ui([f[0]+e.range(-.5,.5),.8,f[2]+e.range(-.5,.5)]),.6,.03)}d(s[5],[e.range(-.3,.3),1,e.range(-.3,.3)],.7,.035)}{let t=oo(e,l,ui([-o[0]*.3+e.range(-.15,.15),1,-o[2]*.3+e.range(-.15,.15)]),e.range(3,3.8),6,[0,1,0],.15,.22);r.push({pts:t,radii:lo(.2,.05,7,.8),level:1}),u(t[6],e.range(1.05,1.35),e.range(.55,.68));let n=4+e.int(2),i=e.range(0,ao);for(let a=0;a<n;a++){let o=.25+a/n*.6,s=i+a/n*ao*1.4+e.range(-.4,.4),c=e.range(.15,.6),l=[Math.cos(s)*Math.cos(c),Math.sin(c),Math.sin(s)*Math.cos(c)],d=oo(e,so(t,o),l,e.range(1.3,2.1),5,[l[0],0,l[2]],.3,.2);r.push({pts:d,radii:lo(.09,.03,6),level:2}),u(d[5],e.range(.85,1.2),e.range(.5,.66))}}let m=0,h=0;for(let e of i)m=Math.max(m,e.c[1]+e.r[1]),h=Math.max(h,Math.hypot(e.c[0],e.c[2])+e.r[0]);let g=[o[0]*.3,s+(m-s)*.3,o[2]*.3],_=[h,(m-s)*.9,h],v=[[.27,.05,.05],[.47,.085,.045],[.68,.17,.05],[.82,.3,.06],[.9,.46,.1],[.94,.6,.17]],y=(e,t)=>{let r=ro(.1+n*.24+e*.38+t*.34);return[_o(v,r-.22),_o(v,r+.1)]},b=[];go(e,i,g,_,1,.128,`maple`,y,b,{under:.3,droop:.4,fill:.2});let x=[[.44,.25,.33],[.64,.4,.49],[.79,.55,.64],[.87,.69,.75],[.91,.8,.83]],S=[.76,.36,.5],C=(e,t)=>{let n=ro(.04+e*.24+t*.7);return[di(_o(x,n-.3),S,.32),_o(x,n+.04)]},w=i.map(t=>({c:[t.c[0],t.c[1]+t.r[1]*.08,t.c[2]],r:[t.r[0]*1.03,t.r[1]*1.14,t.r[2]*1.03],weight:1,hue:e.float()})),T=[],E=[];go(e,w,g,_,.14,.085,`bunch`,C,E,{under:.32,droop:.05,up:.55,fill:.4,kind:Tr.Bloom,fillSize:1.4,fillPalette:e=>[[.7+e*.06,.42,.53],[.88,.7+e*.04,.76]]});for(let t of E){if(T.push(t),t.shape!==`bunch`||e.float()>.45)continue;let n=ui([e.range(-1,1),e.range(0,.7),e.range(-1,1)]);T.push({...t,p:oi(t.p,n,t.size*.7),n:ui(ri(t.n,n)),size:t.size*e.range(.3,.38),shape:`bud`,kind:Tr.Bud,colA:[.6,.15,.28],colB:[.84,.4,.54]})}go(e,w,g,_,.025,.055,`spray`,e=>[[.3+e*.08,.27,.11],[.5+e*.06,.53,.24]],T,{under:.25,droop:.2,kind:Tr.Sun});let D=[];for(let t=0;t<36;t++){let t=w[e.int(w.length)],n=e.range(0,ao),r=e.range(.2,.9),[i,a]=C(e.float(),e.range(.55,1));D.push({p:[t.c[0]+Math.cos(n)*t.r[0]*r,t.c[1]-t.r[1]*e.range(.1,.6),t.c[2]+Math.sin(n)*t.r[2]*r],n:ui([e.range(-.5,.5),1,e.range(-.5,.5)]),fwd:[Math.cos(n+1),0,Math.sin(n+1)],size:e.range(.06,.075),ao:.95,colA:i,colB:a,shape:`petal`,kind:Tr.Petal,shade:[0,1,0]})}let O=new hi,k=m,A=[.27,.215,.18],j=e.range(0,ao),M=[0,1,2].map(e=>{let t=uo(O,r,e,k,h,A);return fo(O,t,1.3,.15,[22,14,9][e],j),t}),N=mo(O,b,e,k,.26);vo(e,1.22,.15,T);let P=mo(O,T,e,k,.24,D);return O.finish(t,M,N,1,P,vi.Maple,k)}function bo(e,t){let n=[],r=[],i=e.range(9.5,12.5),a=e.range(2.4,3),o=e.range(1.2,1.9),s=e.range(0,ao),c=[];for(let e=0;e<=10;e++){let t=e/10,n=-.4+(i+.4)*t,r=.25*t*t+.05*Math.sin(t*7+s);c.push([Math.cos(s)*r,n,Math.sin(s)*r])}n.push({pts:c,radii:lo(.25,.02,11,.85),level:0,flare:.5}),n.push({pts:c,radii:lo(.25,.02,11,.85).map((e,t)=>e*1.45+.05*(1-t/10)),level:0,flare:.65,piece:ni.Sheath,ringPivot:!0});let l=e=>so(c,(e+.4)/(i+.4)),u=[.028,.085,.066],d=[.045,.135,.088],f=[.105,.235,.12],p=.31,m=0x5bd1e995;for(let e=0;e<t.length;e++)m=mt(m^t.charCodeAt(e));let h=0,g=0,_=0,v=vt(mt(m^625341585)),y=()=>h=mt(m+g++)%64,b=(t,n,i,a,o,s,c)=>{let l=ro(s*.8+e.range(-.22,.22)),p=di(u,d,ro(l+.1)),m=di(d,f,ro(l*1.25-.3+o*.12)),g=ui([c[0]+e.range(-.3,.3),c[1],c[2]+e.range(-.3,.3)]);r.push({p:t,n:g,fwd:n,size:i,shape:`frond`,colA:p,colB:m,kind:Er(h),ride:_,ao:io(.28,1,s**.7)*io(.7,1,o),shade:ui([a[0]*.7,.7,a[2]*.7])})},x=[],S=[],C=o+e.range(1.5,2.1),w=o,T=0,E=0;for(;w<i-.8;){let t=(w-o)/(i-o),r=a*(1-t)**.85*e.range(.9,1.08)+.35,s=Math.max(4,Math.round(io(6.5,4,t)+e.range(-.5,.5))),c=T*.9+e.range(0,1),u=w>=C&&E++%3==0;for(let a=0;a<s;a++){let o=c+a/s*ao+e.range(-.22,.22),d=[Math.cos(o),0,Math.sin(o)],f=[-d[2],0,d[0]],m=r*e.range(.8,1.12),g=u&&a%2==0;y();let C=l(w+e.range(-.12,.12)),T=ti(C[1],i);_=g?0:T.nw;let E=[C],D=io(.36,.1,t),O=io(.12,.3,t);for(let e=1;e<=6;e++){let t=e/6;E.push([C[0]+d[0]*m*t,C[1]-D*m*Math.sin(t*Math.PI*.6)+O*m*t*t*t,C[2]+d[2]*m*t])}if(n.push({pts:E,radii:lo(io(.07,.03,t),.012,7),level:2,...g?{}:{piece:ni.WildOnly,pivot:T.pivot,group:h}}),g){let t=so(E,.8),n=.29*m+.34,r=.13+.035*m,i=[t[0],t[1]+.1+.03*m,t[2]];x.push({c:i,r:[n*e.range(.95,1.08),r,n*e.range(.95,1.08)],weight:1,hue:e.float()}),S.push(h);let a=1+v.int(2);for(let e=0;e<a;e++){let e=o+Math.PI+v.range(-1.3,1.3),t=n*v.range(.15,.4),a=n*v.range(.5,.66);x.push({c:[i[0]+Math.cos(e)*t,i[1]+r*v.range(.75,1),i[2]+Math.sin(e)*t],r:[a,r*.85,a*v.range(.9,1.1)],weight:.85,hue:v.float()}),S.push(h)}}let k=Math.max(2,Math.round(m/.24));for(let r=0;r<k;r++){let i=.14+.82*(r+.5)/k,a=so(E,i),o=co(E,i),s=ui(ci(f,o)),c=s[1]<0?[-s[0],-s[1],-s[2]]:s,l=m*(.1+.34*Math.sin(Math.min(1,i*1.15+.1)*Math.PI)*(1-.35*i))*e.range(.85,1.15);for(let r of[-1,1]){let s=ui([o[0]*.72+f[0]*r,o[1]*.72-.16,o[2]*.72+f[2]*r]),u=oi(a,s,l);l>.3&&n.push({pts:[a,oi(a,s,l*.5),u],radii:[.014,.01,.006],level:3,piece:ni.WildOnly,pivot:g?a:T.pivot,group:h});let m=ui(ci(c,s)),_=Math.max(1,Math.round(l/.115));for(let n=0;n<_;n++){let r=(n+.6)/_,o=oi(a,s,l*r),u=ro(i*.55+r*.55),f=p*e.range(.85,1.2)*io(1,.8,t),h=n%2==0?1:-1;b(o,ui([s[0]*.8+m[0]*h*.75,s[1]*.8-.1,s[2]*.8+m[2]*h*.75]),f,d,t,u,c),n%2==1?b([o[0],o[1]+.02,o[2]],ui([s[0],s[1]+.25,s[2]]),f*.85,d,t,u,c):b([o[0],o[1]-.03,o[2]],ui([s[0]*.6+d[0]*.25,-.75,s[2]*.6+d[2]*.25]),f*.95,d,t,u*.7,ui([d[0],.35,d[2]]))}b(u,s,p*1.15,d,t,ro(i*.55+.6),c)}b([a[0],a[1]+.03,a[2]],ui([o[0],o[1]+.3,o[2]]),p*e.range(.8,1.05),d,t,i*.6,c)}b(E[6],ui([d[0],.25,d[2]]),p*1.3,d,t,1,[0,1,0])}w+=io(.66,.4,t)*e.range(.9,1.15),T++}y(),_=0;for(let e=0;e<40;e++){let t=e/40,n=i-.95+t*.9,r=e*2.4,a=[Math.cos(r),0,Math.sin(r)];b(l(n),ui([a[0],.45+1.6*t,a[2]]),p*io(1.25,.8,t),a,1,.75,ui([a[0]*.5,1,a[2]*.5]))}{let t=l(i-.6);x.push({c:[t[0],t[1],t[2]],r:[.74,.32,.74],weight:1.2,hue:e.float()}),S.push(h),x.push({c:[t[0]+.08,t[1]+.26,t[2]-.06],r:[.46,.26,.46],weight:1,hue:v.float()}),S.push(h)}let D=0,O=0;for(let e of x)D=Math.max(D,e.c[1]+e.r[1]),O=Math.max(O,Math.hypot(e.c[0],e.c[2])+e.r[0]);let k=[0,(C+D)*.5,0],A=[O,(D-C)*.6,O],j=[[.02,.06,.05],[.035,.11,.075],[.07,.19,.1],[.17,.31,.13],[.29,.42,.16]],M=(e,t)=>{let n=ro(.05+e*.22+t*.7);return[_o(j,n-.32),_o(j,n+.08)]},N=[];go(e,x,k,A,.85,.135,`rosette`,M,N,{under:.8,droop:-.2,up:.9,fill:.3,kind:Tr.Sun,tight:!0,own:.8,kindOf:e=>ei(S[e])});let P=new hi,F=e.range(0,ao),I=[0,1,2].map(e=>{let t=uo(P,n,e,i,a,[.21,.155,.125]);return fo(P,t,1.05,.14,[20,12,8][e],F),t}),L=mo(P,r,e,i,p*1.1);vo(e,.98,.14,N);let R=mo(P,N,e,i,.3);return P.finish(t,I,L,1,R,vi.Pine,i)}function xo(e,t,n,r){let i=[],a=[],o=5+e.int(4),s=e.range(0,ao),c=e.range(.85,1.15);for(let t=0;t<o;t++){let n=s+t/o*ao+e.range(-.4,.4),r=t===0?1.35:e.range(.6,1.1),l=[Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r)],u=(t===0?e.range(.85,1.1):e.range(.6,.95))*c,d=oo(e,[Math.cos(n)*.06,-.15,Math.sin(n)*.06],l,u+.15,4,[l[0],.2,l[2]],.2,.25);i.push({pts:d,radii:lo(.035,.012,5),level:2});let f=(t===0?e.range(.42,.52):e.range(.3,.44))*c;a.push({c:[d[4][0],d[4][1]+f*.2,d[4][2]],r:[f,f*e.range(.62,.8),f],weight:1,hue:e.float()})}let l=0,u=0;for(let e of a)l=Math.max(l,e.c[1]+e.r[1]),u=Math.max(u,Math.hypot(e.c[0],e.c[2])+e.r[0]);let d=[0,l*.3,0],f=[u,l*.8,u],p=[[.055,.14,.05],[.1,.23,.07],[.2,.36,.1],[.36,.47,.14]],m=(e,t)=>{let n=ro(.1+r*.3+e*.25+t*.4);return[_o(p,n-.2),_o(p,n+.12)]},h=[];if(go(e,a,d,f,n>0?.6:1.1,.078,`spray`,m,h,{under:.35,droop:.2,fill:.16}),n>0){let t=[[.8,.3,.5],[.93,.5,.68],[.98,.72,.82],[1,.9,.92]];go(e,a.map(e=>({...e,r:[e.r[0]*1.06,e.r[1]*1.08,e.r[2]*1.06],weight:n})),d,f,.9,.06,`blossom`,(e,n)=>{let r=ro(.15+e*.45+n*.4);return[_o(t,r-.3),_o(t,r+.1)]},h,{under:.06,droop:0,up:.75})}let g=[{c:[0,l*.36,0],r:[u*.74,l*.5,u*.74],weight:1,hue:e.float()}],_=5+e.int(3);for(let t=0;t<_;t++){let n=s+t/_*ao+e.range(-.35,.35),r=u*e.range(.38,.56),i=u*e.range(.36,.5);g.push({c:[Math.cos(n)*r,l*e.range(.18,.4),Math.sin(n)*r],r:[i,l*e.range(.28,.4),i],weight:1,hue:e.float()})}let v=[0,l*.3,0],y=[u*.98,l*.6,u*.98],b=n>0?1:r<.3?2:0,x=[[.03,.085,.04],[.055,.14,.05],[.11,.24,.075],[.22,.36,.11]],S=(e,t)=>{let n=ro(.05+e*.2+t*.72);return[_o(x,n-.25),_o(x,n+.1)]},C=[];if(go(e,g,v,y,b?.95:1.15,.07,`spray`,S,C,{under:.4,droop:.1,up:.35,fill:.1,kind:Tr.Sun,tight:!0,own:.6}),b){let t=[[[.7,.31,.44],[.84,.48,.6],[.9,.65,.73],[.92,.79,.82]],[[.75,.52,.56],[.87,.69,.72],[.91,.8,.81],[.93,.86,.86]]][b-1];go(e,g.map(e=>({...e,r:[e.r[0]*1.05,e.r[1]*1.06,e.r[2]*1.05]})),v,y,.15,.052,`bloom`,(e,n)=>{let r=ro(.12+e*.4+n*.45);return[_o(t,r-.3),_o(t,r+.1)]},C,{under:.02,droop:0,up:.8,minUp:-.25,kind:Tr.Bloom,tight:!0})}let w=new hi,T=[0,1].map(e=>uo(w,i,e===0?0:1,l,u,[.22,.17,.13])),E=mo(w,h,e,l,.16),D=mo(w,C,e,l,.16);return w.finish(t,T,E,1,D,vi.Shrub)}var So={Maple:0,Pine:1,Shrub:2,Blossom:3,Boulder:4,Outcrop:5,Slab:6,Spire:7,Stone:8},Co=.7071067811865476;function wo(e,t,n){let r=e.stream,i=(t-n)*Co,a=(t+n)*Co,o=(i-r.sMin)/r.step;o=o<0?0:o>r.n-1.001?r.n-1.001:o;let s=Math.floor(o),c=o-s,l=r.data[s*4]*(1-c)+r.data[s*4+4]*c;return Math.abs(a-l)}function To(t,n=9){let r=t.masks,i=r.res,a=t.size,o=a/(i-1),s=new Uint8Array(i*i),c=[],l=[],u=e=>r.rock[e]>118;for(let r=1;r<i-1;r++)for(let d=1;d<i-1;d++){let f=r*i+d;if(s[f]||!u(f)||wo(t,(d/(i-1)-.5)*a,(r/(i-1)-.5)*a)>n)continue;let p=0,m=0,h=0,g=-1e9,_=0,v=0,y=!0;for(l.length=0,l.push(f),s[f]=1;l.length;){let n=l.pop(),r=n%i,o=(n-r)/i;if(p++,m+=r,h+=o,p>420){y=!1;continue}let c=e(t.height,(r/(i-1)-.5)*a,(o/(i-1)-.5)*a);c>g&&(g=c);for(let n=0;n<4;n++){let c=r+(n===0?1:n===1?-1:0),d=o+(n===2?1:n===3?-1:0);if(c<1||d<1||c>=i-1||d>=i-1)continue;let f=d*i+c;u(f)?s[f]||(s[f]=1,l.push(f)):(_+=e(t.height,(c/(i-1)-.5)*a,(d/(i-1)-.5)*a),v++)}}if(!y||p<3||v===0)continue;let b=m/p,x=h/p,S=Math.sqrt(p*o*o/Math.PI);g-_/v<.12*S||c.push({x:(b/(i-1)-.5)*a,z:(x/(i-1)-.5)*a,radius:Math.sqrt(p*o*o/Math.PI),base:_/v,top:g})}return c}function Eo(t,n={}){let r=n.extras??1,i=t.vegetation,a=t.height,o=t.seed,s=[],c=[],l=[],u=[],d=[],f=[],p=(e,n,r,i,a,o,p,h,g,_,v)=>{s.push(r,i,a,o),c.push(p),l.push(h,g,_,v),u.push(e),d.push(n&255);let y=0;if(e>=So.Boulder){let e=wo(t,r,a),n=Math.min(1,Math.max(0,(7.5-e)/5));y=Math.max(n*n*(3-2*n)*.85,m(t.masks.wet,r,a))}f.push(y)},m=(e,n,r)=>{let i=t.masks.res,a=Math.min(i-1,Math.max(0,Math.round((n/t.size+.5)*(i-1))));return e[Math.min(i-1,Math.max(0,Math.round((r/t.size+.5)*(i-1))))*i+a]/255},h=vt(o^99538926),g=e=>e<.5?So.Boulder:e<.72?So.Outcrop:e<.88?So.Slab:So.Spire,_=e=>{let t=.9+.2*e;return[t,t,t*(.985+.03*e)]},v=To(t);for(let e=0;e<v.length;e++){let t=v[e],n=_t(gt(o,e,81)),r=_t(gt(o,e,82)),i=Math.max(.55,t.radius*1.32),a=n<.62?So.Boulder:n<.86?So.Slab:So.Outcrop,s=Math.max(0,t.top+.06-(t.base+i*.86)),c=_(r);p(a,gt(o,e,83),t.x,t.base-.1*i+s,t.z,i,r*6.2831853,c[0],c[1],c[2],r)}let y=(e,t)=>{for(let n of v){let r=e-n.x,i=t-n.z,a=n.radius*1.5+.4;if(r*r+i*i<a*a)return!0}return!1};for(let n=0;n<i.count;n++){let s=i.species[n],c=i.positions[n*3],l=i.positions[n*3+1],u=i.positions[n*3+2],d=i.scales[n],f=i.rotations[n],v=_t(gt(o,n,161)),b=_t(gt(o,n,162)),x=_t(gt(o,n,163));if(s===Sn.Maple){if(p(So.Maple,gt(o,n,164),c,l-.05,u,d,f,.92+.16*v,.85+.3*b,.9+.2*x,v),b<.7*r){let t=2+Math.floor(x*3);for(let n=0;n<t;n++){let r=v*6.283+n/t*6.283+h.range(-.5,.5),i=h.range(1,2.3)*d,o=c+Math.cos(r)*i,s=u+Math.sin(r)*i,l=h.range(.55,1.25)*d,f=h.float(),m=_(f);p(g(h.float()),h.int(64),o,e(a,o,s)-.12*l,s,l,h.range(0,6.283),m[0],m[1],m[2],f)}}}else if(s===Sn.Pine){let e=.88+.2*v;p(So.Pine,gt(o,n,164),c,l-.05,u,d,f,e,e*(.95+.1*b),e*(.92+.14*x),v)}else if(s===Sn.Shrub){let e=v<.3,t=.88+.22*b;p(e?So.Blossom:So.Shrub,gt(o,n,164),c,l-.03,u,d,f,t,t*(.94+.12*x),t,b)}else if(s===Sn.Boulder){if(y(c,u))continue;let i=_(b);p(g(v),gt(o,n,164),c,l-.12*d,u,d,f,i[0],i[1],i[2],x);let s=Math.floor(x*4*r);for(let n=0;n<s;n++){let n=h.range(0,6.283),r=d*h.range(1,2.4),o=c+Math.cos(n)*r,s=u+Math.sin(n)*r,l=h.range(.14,.36);m(t.masks.wet,o,s)>.6||p(So.Stone,h.int(64),o,e(a,o,s)-.2*l,s,l,h.range(0,6.283),i[0],i[1],i[2],h.float())}}}if(r>0){let n=1.7/Math.sqrt(r),i=Math.floor(t.size/n),s=t.size*.5;for(let r=0;r<i;r++)for(let c=0;c<i;c++){let i=gt(o^87,c,r),l=-s+(c+_t(i))*n,u=-s+(r+_t(ht(i,1)))*n,d=m(t.masks.scree,l,u);if(d<.3||_t(ht(i,2))>d*.75||m(t.masks.track,l,u)>.1)continue;let f=_t(ht(i,3)),h=.12+.42*f*f,g=_t(ht(i,4)),v=_(g);p(So.Stone,i>>>8,l,e(a,l,u)-.22*h,u,h,g*6.283,v[0],v[1],v[2],g)}}return{count:c.length,posScale:new Float32Array(s),yaw:new Float32Array(c),tint:new Float32Array(l),family:new Uint8Array(u),variant:new Uint8Array(d),damp:new Float32Array(f)}}var es=e=>e<0?0:e>1?1:e;function ts(e,t=.25){let n=e.masks,r=n.res,i=e.size,a=new Uint8Array(r*r*4),o=new Uint8Array(r*r*4),s={density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0};for(let t=0;t<r;t++)for(let c=0;c<r;c++){let l=t*r+c;ir(e,(c/(r-1)-.5)*i,(t/(r-1)-.5)*i,s);let u=n.wet[l]/255,d=n.rock[l]/255,f=n.scree[l]/255,p=s.density*(1-es((u-.45)/.3))*(1-es((d-.25)/.35))*(1-.7*es((f-.3)/.5));p=es(p),a[l*4]=Math.round(p*255),a[l*4+1]=Math.round(es(s.height/.5)*255),a[l*4+2]=Math.round(es(s.flowers)*255),a[l*4+3]=n.flowerHue[l];for(let e=0;e<3;e++)o[l*4+e]=Math.round(es(Math.sqrt(s.tint[e]/.25))*255);o[l*4+3]=n.dry[l]}let c=Math.round(i/t),l=new Uint8Array(c*c*2),u=new Float32Array(c*c*2),d=e.vegetation;for(let e=0;e<d.count;e++){let n=d.species[e];if(n!==Sn.GrassClump&&n!==Sn.FlowerDrift)continue;let r=n===Sn.GrassClump?0:1,a=d.positions[e*3],o=d.positions[e*3+2],s=d.scales[e],l=r===0?.42*s+.12:1.5*s+.4,f=(a/i+.5)*c-.5,p=(o/i+.5)*c-.5,m=l/t,h=Math.max(0,Math.floor(f-m)),g=Math.min(c-1,Math.ceil(f+m)),_=Math.max(0,Math.floor(p-m)),v=Math.min(c-1,Math.ceil(p+m));for(let e=_;e<=v;e++)for(let t=h;t<=g;t++){let n=Math.hypot(t-f,e-p)/m;if(n>=1)continue;let i=(1-n*n)*(1-n*n),a=(e*c+t)*2+r;u[a]=r===0?Math.max(u[a],i):Math.min(1,u[a]+i*.7)}}for(let e=0;e<u.length;e++)l[e]=Math.round(es(u[e])*255);return{res:r,a,b:o,fineRes:c,c:l}}function ns(t,n,r){let i=t.size,a=Math.ceil(i/r),o=n.res,s=new Float32Array(a*a),c=new Float32Array(a*a),l=new Float32Array(a*a);for(let u=0;u<a;u++)for(let d=0;d<a;d++){let f=-i/2+d*r,p=-i/2+u*r,m=Math.max(0,Math.floor((f/i+.5)*(o-1))-1),h=Math.min(o-1,Math.ceil(((f+r)/i+.5)*(o-1))+1),g=Math.max(0,Math.floor((p/i+.5)*(o-1))-1),_=Math.min(o-1,Math.ceil(((p+r)/i+.5)*(o-1))+1),v=0;for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let r=n.a[(e*o+t)*4];r>v&&(v=r)}let y=1/0,b=-1/0;for(let n=0;n<=6;n++)for(let i=0;i<=6;i++){let a=e(t.height,f+i/6*r,p+n/6*r);a<y&&(y=a),a>b&&(b=a)}let x=u*a+d,S=es((v/255-.1)/.45);s[x]=S<=0?0:Math.min(1,S*S*(3-2*S)+.25),c[x]=y-.3,l[x]=b+1.2}return{n:a,tile:r,maxDensity:s,minY:c,maxY:l}}var rs=[null,null,null,null,`boulder`,`outcrop`,`slab`,`spire`,`stone`];function is(e,t=4){let n=[],r=[],i=[],a=Math.max(1,t);for(let t=0;t<9;t++){r.push(n.length);let o=t===So.Stone?Math.max(3,a):t===So.Boulder?a+1:a;for(let r=0;r<o;r++){let i=vt((e^32485)+t*7919+r*104729),a=`f${t}v${r}`,s,c,l=3,u=!0,d=!1;t===So.Maple?(s=yo(i,a,r/Math.max(1,o-1)),c=[420,130]):t===So.Pine?(s=bo(i,a),c=[520,150]):t===So.Shrub?(s=xo(i,a,0,r/Math.max(1,o-1)),c=[170]):t===So.Blossom?(s=xo(i,a,.55+.35*i.float(),.5),c=[170]):(s=no(rs[t],i,a),t===So.Stone?(c=[42],l=3.5,u=!1,d=!0):(c=[150,50],l=2.5)),n.push({mesh:s,thresholds:c,minPx:l,shadows:u,dieback:d})}i.push(o)}return{infos:n,first:r,count:i}}function as(e,t={}){let n=performance.now(),r=t.variants??4,i=t.extras??1,a=is(e.seed,r),o=Eo(e,{extras:i}),s=new Uint16Array(o.count);for(let e=0;e<o.count;e++)s[e]=a.first[o.family[e]]+o.variant[e]%a.count[o.family[e]];let c=ts(e),l=ns(e,c,6);return{seed:e.seed,worldSize:e.size,variants:r,extras:i,catalogue:a,placements:o,meshIndex:s,grassFields:c,grassTiles:l,ms:performance.now()-n}}var os=[6,3,1,0],ss=e=>Number.isInteger(e)?e.toFixed(1):String(e),cs=e=>`vec3f(${e.map(ss).join(`, `)})`,ls=`
struct Blade {
  pos: vec3f,        // root, on the ground
  height: f32,       // blade length in metres (stem length for flowers)
  tip: vec2f,        // horizontal offset of the tip from the root now (lean + wind + flattening), metres
  tipPrev: vec2f,    // the same one frame ago (motion vectors)
  a: u32,            // facing angle | twist | half width (0.2 mm units) | random
  b: u32,            // colour r | g | b (sqrt-encoded, x 0.5) | wither
  c: u32,            // ground normal x | z (snorm8) | flower type | ember
  d: u32,            // flower colour r | g | b (sqrt-encoded) | dryness
}
`,us=`
${g}
${_}
${gi(0)}
${_i}
${ls}
struct GrassCull {
  planes: array<vec4f, 6>,     // main view frustum, inside when dot(n, p) + d >= 0
  base: vec4u,                 // first instance of each bucket
  cap: vec4u,                  // capacity of each bucket
  lod: vec4f,                  // x = near -> mid distance, y = mid -> far distance, z = keep scale, w = flower density
  misc: vec4f,                 // x = tile size, y = candidates per tile, z = min blade width in pixels, w = unused
}
struct Chunk { origin: vec2f, first: u32, seed: u32 }
struct Args { v: array<atomic<u32>, 16> }
struct Source { a: vec4f, b: vec4f }   // x, z, radius, grown | team, state, tick added, tick changed

@group(0) @binding(1) var<uniform> cullU: GrassCull;
@group(0) @binding(2) var<storage, read> chunks: array<Chunk>;
@group(0) @binding(3) var<storage, read_write> blades: array<Blade>;
@group(0) @binding(4) var<storage, read_write> args: Args;
@group(0) @binding(5) var heightTex: texture_2d<f32>;
@group(0) @binding(6) var fieldA: texture_2d<f32>;      // density, height / 0.5, flowers, flower hue
@group(0) @binding(7) var fieldB: texture_2d<f32>;      // tint rgb (sqrt-encoded, / 0.25), dryness
@group(0) @binding(8) var fieldC: texture_2d<f32>;      // tussock boost, flower drift boost (fine grid)
@group(0) @binding(9) var fieldSamp: sampler;
@group(0) @binding(10) var convTex: texture_2d<f32>;    // rg = margin per team
@group(0) @binding(11) var convOwner: texture_2d<u32>;
@group(0) @binding(12) var<storage, read> convSrc: array<Source>;

const FLOWER0 = ${cs(tr.flowers[0])};
const FLOWER1 = ${cs(tr.flowers[1])};
const FLOWER2 = ${cs(tr.flowers[2])};
const CONV_GAP = ${ss(fn)};

fn hashU(x: u32) -> u32 { return pcg(x); }
fn toF(h: u32) -> f32 { return f32(h >> 8u) * (1.0 / 16777216.0); }
fn flowerCol(h: f32) -> vec3f {
  let t = saturate(h);
  if (t < 0.5) { return mix(FLOWER0, FLOWER1, saturate((t * 2.0 - 0.3) / 0.4)); }
  return mix(FLOWER1, FLOWER2, saturate(((t - 0.5) * 2.0 - 0.3) / 0.4));
}
/** Bilinear height and ground normal. */
fn groundAt(xz: vec2f) -> vec4f {
  let res = vegU.lod.x; let n = res - 1.0; let size = vegU.times.z;
  let fp = clamp((xz / size + 0.5) * n, vec2f(0.0), vec2f(n));
  let i = min(vec2i(floor(fp)), vec2i(i32(n) - 1));
  let t = fp - vec2f(i);
  let a = textureLoad(heightTex, i, 0).r; let b = textureLoad(heightTex, i + vec2i(1, 0), 0).r;
  let c = textureLoad(heightTex, i + vec2i(0, 1), 0).r; let d = textureLoad(heightTex, i + vec2i(1, 1), 0).r;
  let h = mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
  let cell = size / n;
  let dx = mix(b - a, d - c, t.y) / cell; let dz = mix(c - a, d - b, t.x) / cell;
  let nn = normalize(vec3f(-dx, 1.0, -dz));
  return vec4f(nn, h);
}
/** x = metres behind the plaza front (negative ahead of it), y = activity of the front 0..1. */
fn conversionAt(p: vec2f) -> vec2f {
  if (vegU.conv.w < 0.5) { return vec2f(-100.0, 0.0); }
  let res = vegU.conv.x; let mx = res - 1.0;
  let fc = clamp((p + 0.5 * vegU.times.z) / vegU.conv.y - 0.5, vec2f(0.0), vec2f(mx));
  let i0 = min(vec2i(fc), vec2i(i32(mx) - 1));
  let t = fc - vec2f(i0);
  let a = textureLoad(convTex, i0, 0).rg; let b = textureLoad(convTex, i0 + vec2i(1, 0), 0).rg;
  let c = textureLoad(convTex, i0 + vec2i(0, 1), 0).rg; let d = textureLoad(convTex, i0 + vec2i(1, 1), 0).rg;
  let m = mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
  let e0 = m.x - max(0.0, m.y + CONV_GAP);
  let e1 = m.y - max(0.0, m.x + CONV_GAP);
  let e = max(e0, e1);
  if (e < -7.9) { return vec2f(e, 0.0); }
  let cell = clamp(vec2i((p + 0.5 * vegU.times.z) / vegU.conv.y), vec2i(0), vec2i(i32(res) - 1));
  let own = textureLoad(convOwner, cell, 0);
  let slot = select(own.g, own.r, e0 >= e1);
  var act = 0.0;
  if (slot != 255u) {
    let s = convSrc[slot];
    act = select(exp(-(vegU.conv.z - s.b.w) / 140.0), 1.0, s.b.y == 1.0 || s.b.y == 3.0);
  }
  return vec2f(e, act);
}
fn packCol(c: vec3f, a: f32) -> u32 {
  let q = vec3u(saturate(sqrt(saturate(c) * 0.5 + 1e-6)) * 255.0 + 0.5);
  return q.x | (q.y << 8u) | (q.z << 16u) | (u32(saturate(a) * 255.0 + 0.5) << 24u);
}

@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let ch = chunks[wg.x];
  let i = ch.first + li;
  let total = cullU.misc.y;
  let rank = (f32(i) + 0.5) / total;
  // Position: R2 low-discrepancy sequence, shifted per tile.
  let off = vec2f(toF(hashU(ch.seed)), toF(hashU(ch.seed ^ 0x9e3779b9u)));
  var xz = ch.origin + fract(off + f32(i) * vec2f(0.7548776662, 0.5698402910)) * cullU.misc.x;
  let h0 = hashU(i * 2654435761u + ch.seed);
  let h1 = hashU(h0); let h2 = hashU(h1); let h3 = hashU(h2);
  let r0 = toF(h0); let r1 = toF(h1); let r2 = toF(h2); let r3 = toF(h3);
  // Tufts: blades gather towards the centres of a jittered grid, more in some tufts than in others.
  let cell = floor(xz / 0.46);
  let chash = hashU((u32(i32(cell.x) + 4096) * 73856093u) ^ (u32(i32(cell.y) + 4096) * 19349663u));
  let c1 = toF(chash); let c2 = toF(hashU(chash)); let c3 = toF(hashU(chash ^ 0x68bc21ebu)); let c4 = toF(hashU(chash ^ 0x02e5be93u));
  let tuftC = (cell + 0.5 + (vec2f(c1, c2) - 0.5) * 0.6) * 0.46;
  let gather = c3 * c3 * 0.72 * r3;
  let fromC = xz - tuftC;
  xz = tuftC + fromC * (1.0 - gather);

  // Distance thinning.
  let cam = vegU.cam.xyz;
  let gk = vegU.grass;
  let g = groundAt(xz);
  let pos = vec3f(xz.x, g.w, xz.y);
  let dist = distance(pos, cam);
  let thin = select(pow(gk.x / dist, 1.25), 1.0, dist <= gk.x);
  let keepD = thin * (1.0 - smoothstep(gk.y, gk.z, dist)) * cullU.lod.z;
  if (rank >= keepD) { return; }

  // Frustum.
  for (var k = 0; k < 6; k++) {
    let pl = cullU.planes[k];
    if (dot(pl.xyz, pos + vec3f(0.0, 0.25, 0.0)) + pl.w < -0.9) { return; }
  }

  // Meadow fields.
  let size = vegU.times.z;
  let fr = vegU.lod.y;
  let uv = (xz / size + 0.5) * ((fr - 1.0) / fr) + 0.5 / fr;
  let fa = textureSampleLevel(fieldA, fieldSamp, uv, 0.0);
  let uvc = xz / size + 0.5;
  let fc = textureSampleLevel(fieldC, fieldSamp, uvc, 0.0);
  // Density: full sward on good meadow, thinning to nothing towards rock, earth and water. Tussocks fill in.
  let dens = saturate(smoothstep(0.10, 0.55, fa.r) + fc.r * 0.25 * step(0.1, fa.r));
  if (dens <= 0.004) { return; }
  // Plaza conversion: grass withers ahead of the front and is gone where the paving is laid.
  let cv = conversionAt(xz);
  let eN = cv.x + (r3 - 0.5) * 1.3;
  let reach = mix(1.8, 6.5, cv.y);
  let wither = smoothstep(-reach, -0.75, eN);
  let alive = 1.0 - smoothstep(-1.7, -0.8, eN);
  let thr = keepD * dens * alive;
  if (rank >= thr) { return; }
  let lodK = smoothstep(0.0, 1.0, saturate((thr - rank) / (0.32 * thr)));

  let fb = textureSampleLevel(fieldB, fieldSamp, uv, 0.0);
  var tint = fb.rgb * fb.rgb * 0.25;
  let dry = fb.a;
  // Tussock: taller blades that splay outwards from the centre of the tuft.
  let e = 0.3 / size;
  let tgrad = vec2f(textureSampleLevel(fieldC, fieldSamp, uvc + vec2f(e, 0.0), 0.0).r - textureSampleLevel(fieldC, fieldSamp, uvc - vec2f(e, 0.0), 0.0).r,
                    textureSampleLevel(fieldC, fieldSamp, uvc + vec2f(0.0, e), 0.0).r - textureSampleLevel(fieldC, fieldSamp, uvc - vec2f(0.0, e), 0.0).r);
  let tus = fc.r;

  // Flowers: a share of the candidates in a drift bloom instead.
  let flo = fa.b * (0.35 + 1.3 * fc.g) * cullU.lod.w * (1.0 - wither);
  let isFlower = r2 < flo * 0.07;

  var height = fa.g * 0.5 * (0.6 + 0.7 * r1) * (0.72 + 0.62 * c4) * (1.0 + 0.8 * tus * (0.6 + 0.4 * r0));
  height = min(max(height, 0.06), 0.72) * mix(1.0, 0.42, wither * wither) * lodK;
  // Far tufts stand a little taller so the meadow keeps its nap when blades are few.
  height *= 1.0 + 0.5 * smoothstep(gk.x, gk.x * 4.0, dist);

  // Facing: clumps of blades share a direction; tussock blades lean away from the centre.
  var ang = c1 * 6.2831853 + (r0 - 0.5) * 3.6;
  var dirF = vec2f(cos(ang), sin(ang));
  // Blades of a tuft splay outwards from its centre.
  let fl2 = length(fromC);
  dirF = normalize(dirF + (fromC / max(fl2, 1e-3)) * (smoothstep(0.02, 0.2, fl2) * 1.4 * c3));
  let tl = length(tgrad);
  if (tl > 0.02) { dirF = normalize(mix(dirF, -tgrad / tl, saturate(tl * 2.2) * 0.75)); }
  ang = atan2(dirF.y, dirF.x);
  let lean = (0.10 + 0.40 * r2 * r2 + 0.25 * saturate(tl * 2.0) + 0.22 * c3 * smoothstep(0.02, 0.2, fl2)) * mix(1.0, 1.6, wither);

  // Wind now and one frame ago, plus things standing in the grass.
  let wNow = vegWind(xz, vegU.times.x);
  let wPrev = vegWind(xz, vegU.times.y);
  let stiff = 0.42 + 0.3 * r1;
  let fl = 0.045 * (0.4 + wNow.z) * vegU.wind.z;
  let ph = r3 * 6.2831853;
  var tip = dirF * lean * height + wNow.xy * (height * stiff) + vec2f(sin(vegU.times.x * (3.1 + 2.0 * r0) + ph), cos(vegU.times.x * (2.7 + 2.0 * r1) + ph)) * (fl * height);
  var tipPrev = dirF * lean * height + wPrev.xy * (height * stiff) + vec2f(sin(vegU.times.y * (3.1 + 2.0 * r0) + ph), cos(vegU.times.y * (2.7 + 2.0 * r1) + ph)) * (fl * height);
  var press = 0.0;
  let nFlat = i32(vegU.times.w);
  for (var k = 0; k < nFlat; k++) {
    let fz = vegU.flatteners[k];
    let dv = xz - fz.xz; let dl = length(dv);
    if (dl < fz.w && abs(fz.y - pos.y) < 2.0) {
      let s = 1.0 - dl / fz.w;
      let push = (dv / max(dl, 0.02)) * (s * (2.0 - s) * height * 0.95);
      tip += push; tipPrev += push; press = max(press, s);
    }
  }

  // Colour: the ground's own meadow tint, varied per blade, drying to straw and charring at the plaza front.
  var col = tint * (0.78 + 0.36 * r1) * (0.86 + 0.3 * c2) * mix(vec3f(1.0), vec3f(1.18, 1.06, 0.78), max(r2 * r2, c4 * c4 * 0.7) * (0.4 + 0.6 * dry));
  let straw = vec3f(0.20, 0.155, 0.062);
  let charCol = vec3f(0.030, 0.024, 0.019);
  col = mix(col, straw, smoothstep(0.03, 0.45, wither) * 0.92);
  col = mix(col, charCol, smoothstep(0.42, 0.9, wither + (r1 - 0.5) * 0.25) * mix(0.4, 0.97, cv.y));
  let ember = smoothstep(0.6, 0.95, wither) * cv.y * step(0.6, r0);

  var bl: Blade;
  bl.pos = pos; bl.height = height; bl.tip = tip; bl.tipPrev = tipPrev;
  // Fewer blades far away, each standing for a tuft: widen them so the sward keeps its cover.
  let far = pow(1.0 / max(thin, 0.02), 0.55);
  let widthM = (0.0048 + 0.0062 * r3) * (0.8 + 1.3 * min(height, 0.5)) * far;
  let wq = u32(clamp(widthM / 0.0004, 1.0, 255.0));
  bl.a = u32(fract(ang / 6.2831853 + 1.0) * 255.0) | (u32(r1 * 255.0) << 8u) | (wq << 16u) | (u32(r0 * 255.0) << 24u);
  bl.b = packCol(col, wither);
  let nq = vec2u(vec2i(clamp(g.xz, vec2f(-1.0), vec2f(1.0)) * 127.0) + 128);
  var kind = 0u;
  var bucket = 2u;
  let dd = dist * (0.82 + 0.36 * r3);
  if (dd < cullU.lod.x) { bucket = 0u; } else if (dd < cullU.lod.y) { bucket = 1u; }
  if (isFlower) {
    bucket = 3u;
    kind = 1u + u32(r0 * 2.999);
    bl.height = min(max(fa.g * 0.5 * (1.0 + 0.6 * tus), 0.07) * (0.8 + 0.42 * r1), 0.7) * lodK + 0.03;
    bl.a = (bl.a & 0xff00ffffu) | (u32(clamp(far * 32.0, 32.0, 255.0)) << 16u);
    bl.d = packCol(flowerCol(fa.a + (r1 - 0.5) * 0.95) * 0.5, dry);
  } else {
    bl.d = packCol(vec3f(0.0), dry);
  }
  bl.c = nq.x | (nq.y << 8u) | (kind << 16u) | (u32(saturate(max(ember, press * 0.0)) * 255.0) << 24u);
  let slot = atomicAdd(&args.v[bucket * 4u + 1u], 1u);
  if (slot < cullU.cap[bucket]) { blades[cullU.base[bucket] + slot] = bl; }
}

/** Clamp the instance counts to the bucket capacities (a count can overshoot when a bucket fills up). */
@compute @workgroup_size(1)
fn finalize() {
  for (var b = 0u; b < 4u; b++) {
    let n = atomicLoad(&args.v[b * 4u + 1u]);
    atomicStore(&args.v[b * 4u + 1u], min(n, cullU.cap[b]));
  }
}
`,ds=`
${h(0)}
${g}
${_}
${gi(1)}
${ls}
@group(2) @binding(0) var<storage, read> blades: array<Blade>;
${x}
${v}

/** Ratio of view depths: a point of ground cover over the ground its view ray reaches behind it.
 *  world = the point, height = its height above the ground plane it grows from, measured along groundNormal
 *  (dot(world - root, groundNormal); 0 or less = lying on the ground). With d = the camera's height above the
 *  point's own plane, the ray meets the ground at (1 + height / d) times the point's depth. The ratio is linear in
 *  world space across a blade or petal, so it can be computed per vertex and interpolated. Rays that skim the
 *  ground are limited, so cover seen edge-on is not painted with decals lying far behind it. */
fn groundCoverRatio(world: vec3f, height: f32, groundNormal: vec3f) -> f32 {
  let d = dot(frame.cameraPos.xyz - world, groundNormal);
  return clamp(d / max(d + max(height, 0.0), 1e-4), 0.2, 1.0);
}
/** Turn a packed G-buffer fragment into ground cover; ratio from groundCoverRatio (interpolated from the vertices). */
fn packGroundCoverRatio(g: GBufferOut, ratio: f32) -> GBufferOut {
  var o = g;
  // 16 bits in the two channels only hair uses otherwise.
  let v = saturate(ratio) * 65535.0;
  let hi = floor(v / 256.0);
  o.material = vec4f((f32(MAT_FOLIAGE) + 0.25) / 255.0, g.material.g, hi / 255.0, floor(v - hi * 256.0) / 255.0);
  return o;
}
/** The same from the fragment's own world position and height above its ground plane. */
fn packGroundCover(g: GBufferOut, world: vec3f, height: f32, groundNormal: vec3f) -> GBufferOut {
  return packGroundCoverRatio(g, groundCoverRatio(world, height, groundNormal));
}

fn unpackCol(u: u32) -> vec4f {
  let q = vec4f(f32(u & 255u), f32((u >> 8u) & 255u), f32((u >> 16u) & 255u), f32(u >> 24u)) / 255.0;
  return vec4f(q.rgb * q.rgb * 2.0, q.a);
}
`,fs=`
${ds}
override SEGMENTS: u32 = 5u;

struct V2F {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) side: vec3f,
  @location(3) uv: vec2f,                 // x = across the blade -1..1, y = along 0..1
  @location(4) colour: vec4f,             // rgb = blade colour, a = wither
  @location(5) ground: vec4f,             // xyz = ground normal, w = ember
  @location(6) curClip: vec4f,
  @location(7) prevClip: vec4f,
  @location(8) extra: vec2f,              // x = dryness, y = random
  @location(9) cover: f32,                // groundCoverRatio: where ground decals land behind the blade
}

fn bladePoint(root: vec3f, tipH: vec2f, h: f32, t: f32) -> vec3f {
  let l = length(tipH);
  let th = tipH * min(1.0, 0.94 * h / max(l, 1e-5));
  let ty = sqrt(max(h * h - dot(th, th), 0.0));
  let p1 = vec3f(th.x * 0.12, ty * 0.72, th.y * 0.12);
  let p2 = vec3f(th.x, ty, th.y);
  let u = 1.0 - t;
  return root + p1 * (2.0 * t * u) + p2 * (t * t);
}
fn bladeTangent(tipH: vec2f, h: f32, t: f32) -> vec3f {
  let l = length(tipH);
  let th = tipH * min(1.0, 0.94 * h / max(l, 1e-5));
  let ty = sqrt(max(h * h - dot(th, th), 0.0));
  let p1 = vec3f(th.x * 0.12, ty * 0.72, th.y * 0.12);
  let p2 = vec3f(th.x, ty, th.y);
  return normalize(p1 * (2.0 * (1.0 - t)) + (p2 - p1) * (2.0 * t) + vec3f(0.0, 1e-4, 0.0));
}

@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> V2F {
  let bl = blades[ii];
  let tipV = vi >= SEGMENTS * 2u;
  let t = select(f32(vi >> 1u) / f32(SEGMENTS), 1.0, tipV);
  let sd = select(f32(vi & 1u) * 2.0 - 1.0, 0.0, tipV);
  let ang = f32(bl.a & 255u) / 255.0 * 6.2831853;
  let twist = (f32((bl.a >> 8u) & 255u) / 255.0 - 0.5) * 1.5;
  let wM = f32((bl.a >> 16u) & 255u) * 0.0004;
  let rnd = f32(bl.a >> 24u) / 255.0;
  // Width axis: across the facing direction, twisted a little so neighbouring blades catch the light differently.
  let sa = ang + 1.5707963 + twist;
  let S = vec3f(cos(sa), 0.0, sin(sa));
  let p = bladePoint(bl.pos, bl.tip, bl.height, t);
  let pPrev = bladePoint(bl.pos, bl.tipPrev, bl.height, t);
  let T = bladeTangent(bl.tip, bl.height, t);
  let dist = distance(p, frame.cameraPos.xyz);
  // Never thinner than about a pixel: far blades widen instead of dissolving into shimmer.
  let pxM = dist / frame.lodCam.w;
  let w0 = max(wM, pxM * 0.9);
  // ... and keep more of their width towards the tip, which would otherwise be a sub-pixel sliver.
  let sub = saturate(1.0 - wM / max(pxM * 0.9, 1e-6));
  var shape = (1.0 - t * t * 0.82) * (0.72 + 0.28 * smoothstep(0.0, 0.25, t));
  shape = mix(shape, max(shape, 0.62), sub);
  let w = w0 * shape * step(0.5, abs(sd));
  let world = p + S * (sd * w);
  let prev = pPrev + S * (sd * w);
  var o: V2F;
  o.pos = frame.viewProj * vec4f(world, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(world, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(prev, 1.0);
  o.world = world;
  o.normal = cross(T, S);
  o.side = S;
  o.uv = vec2f(sd, t);
  o.colour = unpackCol(bl.b);
  let gx = (f32(bl.c & 255u) - 128.0) / 127.0; let gz = (f32((bl.c >> 8u) & 255u) - 128.0) / 127.0;
  o.ground = vec4f(gx, sqrt(max(1.0 - gx * gx - gz * gz, 0.0)), gz, f32(bl.c >> 24u) / 255.0);
  o.extra = vec2f(f32(bl.d >> 24u) / 255.0, rnd);
  o.cover = groundCoverRatio(world, dot(world - bl.pos, o.ground.xyz), o.ground.xyz);
  return o;
}

@fragment fn fs(i: V2F) -> GBufferOut {
  let v = normalize(frame.cameraPos.xyz - i.world);
  let dist = distance(frame.cameraPos.xyz, i.world);
  // A blade is a shallow channel: tilt the normal across its width, and show whichever face looks at the camera.
  var n = normalize(i.normal + i.side * (i.uv.x * 0.45));
  if (dot(n, v) < 0.0) { n = -n; }
  // Blend towards the ground normal: the sward then lights like the meadow under it (and, far away, exactly like
  // it, which is what makes the hand-off to the ground material invisible).
  let gN = normalize(i.ground.xyz);
  let far = smoothstep(5.0, 45.0, dist);
  n = normalize(mix(n, gN, mix(0.32, 0.9, far)));
  let t = i.uv.y;
  let dry = i.extra.x; let wither = i.colour.a;
  var c = i.colour.rgb;
  // Dark and shaded at the root, lighter and yellower towards the tip; dry turf bleaches at the tips.
  let tipTone = mix(vec3f(1.22, 1.16, 0.82), vec3f(1.3, 1.14, 0.7), dry);
  c *= mix(vec3f(0.30, 0.36, 0.30), tipTone, smoothstep(0.0, 0.9, t) * (0.9 + 0.1 * t));
  // A paler midrib, visible only up close.
  let rib = (1.0 - smoothstep(0.0, 0.22, abs(i.uv.x))) * (1.0 - smoothstep(2.0, 6.0, dist)) * (1.0 - wither);
  c *= 1.0 + 0.22 * rib;
  // Seen against the light a blade carries it through: its upper half glows yellow-green.
  let back = saturate(-dot(v, frame.sunDir.xyz) * 1.4 - 0.05) * smoothstep(0.1, 0.8, t) * (1.0 - wither);
  c *= 1.0 + back * vec3f(0.8, 0.78, 0.26);
  // Far away individual blades merge into the meadow's mean tone.
  c = mix(c, i.colour.rgb * 0.86, far * 0.72);
  let ao = mix(mix(0.22, 1.0, smoothstep(0.0, 0.7, t)), 0.8, far * 0.75);
  let ember = i.ground.w * smoothstep(0.35, 1.0, t);
  let emissive = vec3f(1.0, 0.36, 0.06) * (ember * 1.6);
  // Cloth BRDF: wrapped diffuse and sunlight carried through the blade when it is backlit; fades with distance so
  // far grass shades like plain ground.
  let trans = mix(0.5, 0.0, far) * (1.0 - wither);
  let g = packGBuffer(saturate(c), n, mix(0.52, 0.84, far), 0.0, emissive, ao, MAT_CLOTH, trans, i.curClip, i.prevClip);
  // Ground cover: lit as cloth, and ground decals (selection rings) show through onto the blades.
  return packGroundCoverRatio(g, i.cover);
}
`,ps=`
${ds}
struct V2F {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) colour: vec4f,             // rgb, a = AO
  @location(3) curClip: vec4f,
  @location(4) prevClip: vec4f,
  @location(5) trans: f32,
  @location(6) cover: f32,                // groundCoverRatio: where ground decals land behind the flower
}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> V2F {
  let bl = blades[ii];
  let tri = vi / 3u; let corner = vi % 3u;
  let rnd = f32(bl.a >> 24u) / 255.0;
  let rnd2 = f32((bl.a >> 8u) & 255u) / 255.0;
  let kind = (bl.c >> 16u) & 255u;
  let ang = f32(bl.a & 255u) / 255.0 * 6.2831853;
  let h = bl.height;
  // Stems lean less than blades: the head rides at stem height over a tip offset scaled down.
  let tipNow = bl.tip * 0.55; let tipPrev = bl.tipPrev * 0.55;
  let headNow = bl.pos + vec3f(tipNow.x, sqrt(max(h * h - dot(tipNow, tipNow), 0.0)), tipNow.y);
  let headPrev = bl.pos + vec3f(tipPrev.x, sqrt(max(h * h - dot(tipPrev, tipPrev), 0.0)), tipPrev.y);
  let dist = distance(headNow, frame.cameraPos.xyz);
  let pxM = dist / frame.lodCam.w;
  // Bloom radius: a few centimetres, never smaller than ~1.6 pixels so drifts read as colour from command height.
  let R = max((0.016 + 0.013 * rnd) * (f32((bl.a >> 16u) & 255u) / 32.0), pxM * 1.8);
  // Head frame: faces up, tipped towards its lean and a little at random.
  let nf = normalize(vec3f(tipNow.x * 2.0 + cos(ang) * 0.35, 1.0, tipNow.y * 2.0 + sin(ang) * 0.35));
  let tx = normalize(cross(vec3f(0.0, 0.0, 1.0), nf));
  let tz = cross(nf, tx);
  var local = vec3f(0.0);       // x, z in the head plane, y along its normal, units of R
  var col = unpackCol(bl.d).rgb * 2.0;
  var ao = 1.0;
  var p: vec3f; var pp: vec3f;
  var n = nf;
  var trans = 0.35;
  if (tri < 2u) {
    // Stem: a thin ribbon facing the camera.
    var q = array<vec2f, 6>(vec2f(-1.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0), vec2f(-1.0, 0.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
    let c = q[tri * 3u + corner];
    let toCam = normalize(frame.cameraPos.xyz - headNow);
    let sideV = normalize(cross(vec3f(0.0, 1.0, 0.0), toCam));
    let w = max(0.0035, pxM * 0.5);
    p = mix(bl.pos, headNow, c.y) + sideV * (c.x * w);
    pp = mix(bl.pos, headPrev, c.y) + sideV * (c.x * w);
    col = unpackCol(bl.b).rgb * mix(0.7, 1.2, c.y);
    n = normalize(mix(toCam, vec3f(0.0, 1.0, 0.0), 0.7));
    ao = mix(0.55, 1.0, c.y);
  } else {
    if (tri < 17u) {
      // Petals: rounded blades around the heart, cupped a little. Some flowers hold theirs flatter and narrower.
      let pt = tri - 2u; let k = pt / 3u; let part = pt % 3u;
      let a = (f32(k) / 5.0) * 6.2831853 + rnd * 6.0;
      let wide = select(0.52, 0.36, kind == 1u);
      let cup = select(0.26, 0.08, kind == 1u) + 0.22 * rnd2;
      let centre = vec3f(0.0, 0.0, 0.0);
      let lP = vec3f(cos(a - wide) * 0.62, cup * 0.45, sin(a - wide) * 0.62);
      let rP = vec3f(cos(a + wide) * 0.62, cup * 0.45, sin(a + wide) * 0.62);
      let tl = vec3f(cos(a - wide * 0.42) * 0.98, cup, sin(a - wide * 0.42) * 0.98);
      let tr = vec3f(cos(a + wide * 0.42) * 0.98, cup, sin(a + wide * 0.42) * 0.98);
      var p1 = lP; var p2 = tl;
      if (part == 1u) { p1 = tl; p2 = tr; } else if (part == 2u) { p1 = tr; p2 = rP; }
      local = select(select(p2, p1, corner == 1u), centre, corner == 0u);
      let rad = length(local.xz);
      col *= mix(0.55, 1.08, smoothstep(0.0, 0.9, rad));
      ao = mix(0.55, 1.0, rad);
    } else {
      // Heart: a small raised disc of yellow.
      let k = tri - 17u;
      let a0 = (f32(k) / 5.0) * 6.2831853; let a1 = (f32(k + 1u) / 5.0) * 6.2831853;
      let c0 = vec3f(0.0, 0.16, 0.0);
      let e0 = vec3f(cos(a0) * 0.3, 0.07, sin(a0) * 0.3); let e1 = vec3f(cos(a1) * 0.3, 0.07, sin(a1) * 0.3);
      local = select(select(e1, e0, corner == 1u), c0, corner == 0u);
      col = vec3f(0.78, 0.50, 0.05) * mix(0.8, 1.0, f32(corner == 0u));
      trans = 0.0;
    }
    let off = (tx * local.x + nf * local.y + tz * local.z) * R;
    p = headNow + off; pp = headPrev + off;
    n = normalize(nf + (tx * local.x + tz * local.z) * 0.35);
  }
  var o: V2F;
  o.pos = frame.viewProj * vec4f(p, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(p, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(pp, 1.0);
  o.world = p; o.normal = n; o.colour = vec4f(col, ao); o.trans = trans;
  let gx = (f32(bl.c & 255u) - 128.0) / 127.0; let gz = (f32((bl.c >> 8u) & 255u) - 128.0) / 127.0;
  let gN = vec3f(gx, sqrt(max(1.0 - gx * gx - gz * gz, 0.0)), gz);
  o.cover = groundCoverRatio(p, dot(p - bl.pos, gN), gN);
  return o;
}
@fragment fn fs(i: V2F) -> GBufferOut {
  let g = packGBuffer(saturate(i.colour.rgb), normalize(i.normal), 0.6, 0.0, vec3f(0.0), i.colour.a, MAT_CLOTH, i.trans, i.curClip, i.prevClip);
  return packGroundCoverRatio(g, i.cover);
}
`,ms={fullDistance:10,fadeStart:105,fadeEnd:150,density:1,flowers:1,capacity:[262144,524288,786432,131072]},hs=24576,gs=256,_s=class{stats={tiles:0,chunks:0,candidates:0,computeMs:0,capacity:0};opts;device;world;conversion;tiles;tileSeed;cullBuf;cullData=new ArrayBuffer(160);chunkBuf;chunkData=new ArrayBuffer(hs*16);bladeBuf;argsBuf;argsInit=new Uint32Array(16);convTex;ownerTex;srcBuf;textures=[];computeBG;computePipe;finalizePipe;bladeBGs=[];pipes=[];base=[];chunkCount=0;lastTick=-1;uploadedAll=!1;srcF32=new Float32Array(gs*8);querySet=null;resolveBuf=null;readBuf=null;readPending=!1;constructor(e,t,n,r,i,a={},o){let s=this.device=e.device;this.world=r,this.conversion=i,this.opts={...ms,...a};let c=o?o.fields:ts(r);this.tiles=o?o.tiles:ns(r,c,6);let l=this.tiles.n;this.tileSeed=new Uint32Array(l*l);for(let e=0;e<l;e++)for(let t=0;t<l;t++)this.tileSeed[e*l+t]=gt(r.seed^27221,t,e);let u=(e,t,n,r,i,a)=>{let o=s.createTexture({label:e,format:t,size:[n,r],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return s.queue.writeTexture({texture:o},i,{bytesPerRow:n*a,rowsPerImage:r},[n,r]),this.textures.push(o),o},d=r.height,f=u(`veg-height`,`r32float`,d.res,d.res,d.heights,4),p=u(`veg-field-a`,`rgba8unorm`,c.res,c.res,c.a,4),m=u(`veg-field-b`,`rgba8unorm`,c.res,c.res,c.b,4),h=u(`veg-field-c`,`rg8unorm`,c.fineRes,c.fineRes,c.c,2),g=i?i.res:1;this.convTex=s.createTexture({label:`veg-conv`,format:`rg32float`,size:[g,g],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this.ownerTex=s.createTexture({label:`veg-conv-owner`,format:`rgba8uint`,size:[g,g],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this.textures.push(this.convTex,this.ownerTex),this.srcBuf=s.createBuffer({label:`veg-conv-sources`,size:gs*8*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let _=this.opts.capacity,v=0;for(let e=0;e<4;e++)this.base.push(v),v+=_[e];this.stats.capacity=v,this.bladeBuf=s.createBuffer({label:`veg-blades`,size:v*48,usage:GPUBufferUsage.STORAGE}),this.argsBuf=s.createBuffer({label:`veg-grass-args`,size:64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});for(let e=0;e<4;e++)this.argsInit[e*4]=e===3?66:os[e]*2+1;this.cullBuf=s.createBuffer({label:`veg-grass-cull`,size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.chunkBuf=s.createBuffer({label:`veg-grass-chunks`,size:hs*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let y=GPUShaderStage.COMPUTE,b=s.createBindGroupLayout({label:`veg-grass-compute`,entries:[{binding:0,visibility:y,buffer:{type:`uniform`}},{binding:1,visibility:y,buffer:{type:`uniform`}},{binding:2,visibility:y,buffer:{type:`read-only-storage`}},{binding:3,visibility:y,buffer:{type:`storage`}},{binding:4,visibility:y,buffer:{type:`storage`}},{binding:5,visibility:y,texture:{sampleType:`unfilterable-float`}},{binding:6,visibility:y,texture:{sampleType:`float`}},{binding:7,visibility:y,texture:{sampleType:`float`}},{binding:8,visibility:y,texture:{sampleType:`float`}},{binding:9,visibility:y,sampler:{type:`filtering`}},{binding:10,visibility:y,texture:{sampleType:`unfilterable-float`}},{binding:11,visibility:y,texture:{sampleType:`uint`}},{binding:12,visibility:y,buffer:{type:`read-only-storage`}}]}),x=s.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});this.computeBG=s.createBindGroup({layout:b,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:{buffer:this.cullBuf}},{binding:2,resource:{buffer:this.chunkBuf}},{binding:3,resource:{buffer:this.bladeBuf}},{binding:4,resource:{buffer:this.argsBuf}},{binding:5,resource:f.createView()},{binding:6,resource:p.createView()},{binding:7,resource:m.createView()},{binding:8,resource:h.createView()},{binding:9,resource:x},{binding:10,resource:this.convTex.createView()},{binding:11,resource:this.ownerTex.createView()},{binding:12,resource:{buffer:this.srcBuf}}]});let S=s.createShaderModule({label:`veg-grass-compute`,code:us}),C=s.createPipelineLayout({bindGroupLayouts:[b]});this.computePipe=s.createComputePipeline({label:`veg-grass-compute`,layout:C,compute:{module:S,entryPoint:`main`}}),this.finalizePipe=s.createComputePipeline({label:`veg-grass-finalize`,layout:C,compute:{module:S,entryPoint:`finalize`}});let w=s.createBindGroupLayout({label:`veg-blades`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}}]});for(let e=0;e<4;e++)this.bladeBGs.push(s.createBindGroup({layout:w,entries:[{binding:0,resource:{buffer:this.bladeBuf,offset:this.base[e]*48,size:_[e]*48}}]}));let T=s.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,w]}),E=e.formats.gbuffer.map(e=>({format:e})),D=s.createShaderModule({label:`veg-grass`,code:fs}),O=s.createShaderModule({label:`veg-flowers`,code:ps}),k={format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`};for(let e=0;e<3;e++)this.pipes.push(s.createRenderPipeline({label:`veg-grass-${e}`,layout:T,vertex:{module:D,entryPoint:`vs`,constants:{SEGMENTS:os[e]}},fragment:{module:D,entryPoint:`fs`,targets:E},primitive:{topology:`triangle-strip`,cullMode:`none`},depthStencil:k}));this.pipes.push(s.createRenderPipeline({label:`veg-flowers`,layout:T,vertex:{module:O,entryPoint:`vs`},fragment:{module:O,entryPoint:`fs`,targets:E},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:k})),s.features.has(`timestamp-query`)&&(this.querySet=s.createQuerySet({type:`timestamp`,count:2}),this.resolveBuf=s.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.readBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}get conversionInfo(){let e=this.conversion;return e?[e.res,e.cell,e.tick,1]:[1,1,0,0]}get fieldInfo(){return[this.world.height.res,this.world.masks.res,0,0]}setConversion(e){this.conversion=e,this.uploadedAll=!1,this.lastTick=-1}uploadConversion(){let e=this.conversion;if(!e||e.tick===this.lastTick&&this.uploadedAll)return;let t=this.device.queue,n=e.res,r=n,i=-1;if(!this.uploadedAll)r=0,i=n-1,this.uploadedAll=!0;else{let t=e.sources,a=Math.min(gs,Math.floor(t.length/8));for(let n=0;n<a;n++){let a=n*8,o=t[a+5];if(o!==pn.Growing&&o!==pn.Receding&&!(t[a+7]>=this.lastTick)&&(o!==pn.Free||this.srcF32[a+5]===pn.Free))continue;let s=(o===pn.Free?this.srcF32[a+2]:t[a+2])+8+3,c=o===pn.Free?this.srcF32[a+1]:t[a+1];r=Math.min(r,Math.floor((c-s+e.size*.5)/e.cell)),i=Math.max(i,Math.ceil((c+s+e.size*.5)/e.cell))}r=Math.max(0,r),i=Math.min(n-1,i)}if(i>=r){let a=i-r+1;t.writeTexture({texture:this.convTex,origin:[0,r]},e.margin,{offset:r*n*8,bytesPerRow:n*8,rowsPerImage:a},[n,a]),t.writeTexture({texture:this.ownerTex,origin:[0,r]},e.owner,{offset:r*n*4,bytesPerRow:n*4,rowsPerImage:a},[n,a])}this.srcF32.fill(0),this.srcF32.set(e.sources.subarray(0,Math.min(e.sources.length,this.srcF32.length))),t.writeBuffer(this.srcBuf,0,this.srcF32),this.lastTick=e.tick}prepare(e,t,n,r){let i=this.opts,a=this.tiles,o=a.n,s=this.world.size*.5,c=this.device.queue;this.uploadConversion();let l=r/2687,u=i.fullDistance*l,d=i.fadeStart*Math.max(l,.6),f=i.fadeEnd*Math.max(l,.6),p=new DataView(this.chunkData),m=32768,h=0,g=0,_=Math.max(0,Math.floor((t[0]-f+s)/6)),v=Math.min(o-1,Math.floor((t[0]+f+s)/6)),y=Math.max(0,Math.floor((t[2]-f+s)/6)),b=Math.min(o-1,Math.floor((t[2]+f+s)/6));for(let e=y;e<=b&&h<hs;e++)for(let r=_;r<=v;r++){let c=e*o+r,l=a.maxDensity[c];if(l<=0)continue;let _=-s+r*6,v=-s+e*6,y=_+6,b=v+6,x=t[0]<_?_-t[0]:t[0]>y?t[0]-y:0,S=t[2]<v?v-t[2]:t[2]>b?t[2]-b:0,C=t[1]<a.minY[c]?a.minY[c]-t[1]:t[1]>a.maxY[c]?t[1]-a.maxY[c]:0,w=Math.hypot(x,C,S);if(w>=f||!ca(n,0,_-.7,a.minY[c],v-.7,y+.7,a.maxY[c],b+.7))continue;let T=Math.min(1,ua(w,u,d,f)*i.density),E=Math.min(128,Math.ceil(T*l*m/256));if(!(E<=0)){g++;for(let e=0;e<E&&h<hs;e++,h++){let t=h*16;p.setFloat32(t,_,!0),p.setFloat32(t+4,v,!0),p.setUint32(t+8,e*256,!0),p.setUint32(t+12,this.tileSeed[c],!0)}}}this.chunkCount=h,this.stats.tiles=g,this.stats.chunks=h,this.stats.candidates=h*256,h>0&&c.writeBuffer(this.chunkBuf,0,this.chunkData,0,h*16);let x=new DataView(this.cullData);for(let e=0;e<24;e++)x.setFloat32(e*4,n[e],!0);for(let e=0;e<4;e++)x.setUint32(96+e*4,this.base[e],!0),x.setUint32(112+e*4,i.capacity[e],!0);x.setFloat32(128,7.5*l,!0),x.setFloat32(132,30*l,!0),x.setFloat32(136,i.density,!0),x.setFloat32(140,i.flowers,!0),x.setFloat32(144,6,!0),x.setFloat32(148,m,!0),x.setFloat32(152,.62,!0),x.setFloat32(156,0,!0),c.writeBuffer(this.cullBuf,0,this.cullData),c.writeBuffer(this.argsBuf,0,this.argsInit),this.grassU[0]=u,this.grassU[1]=d,this.grassU[2]=f,this.grassU[3]=i.density;let S=this.querySet&&!this.readPending,C=e.beginComputePass(S?{timestampWrites:{querySet:this.querySet,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}:void 0);C.setBindGroup(0,this.computeBG),h>0&&(C.setPipeline(this.computePipe),C.dispatchWorkgroups(h)),C.setPipeline(this.finalizePipe),C.dispatchWorkgroups(1),C.end(),S&&(e.resolveQuerySet(this.querySet,0,2,this.resolveBuf,0),e.copyBufferToBuffer(this.resolveBuf,0,this.readBuf,0,16)),this.timedThisFrame=!!S}grassU=new Float32Array(4);timedThisFrame=!1;distances(e){let t=this.opts,n=e/2687;return[t.fullDistance*n,t.fadeStart*Math.max(n,.6),t.fadeEnd*Math.max(n,.6),t.density]}afterSubmit(){if(!this.timedThisFrame||!this.readBuf)return;this.readPending=!0;let e=this.readBuf;e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigInt64Array(e.getMappedRange()),n=Number(t[1]-t[0])/1e6;n>=0&&n<100&&(this.stats.computeMs=this.stats.computeMs===0?n:this.stats.computeMs*.9+n*.1),e.unmap(),this.readPending=!1}).catch(()=>{this.readPending=!1})}draw(e,t,n){if(this.chunkCount!==0){e.setBindGroup(0,t),e.setBindGroup(1,n);for(let t=0;t<4;t++)e.setPipeline(this.pipes[t]),e.setBindGroup(2,this.bladeBGs[t]),e.drawIndirect(this.argsBuf,t*16)}}dispose(){for(let e of this.textures)e.destroy();this.bladeBuf.destroy(),this.argsBuf.destroy(),this.cullBuf.destroy(),this.chunkBuf.destroy(),this.srcBuf.destroy(),this.querySet?.destroy(),this.resolveBuf?.destroy(),this.readBuf?.destroy()}};function vs(e,t,n,r={}){let a=performance.now(),o=e.device,s=o.createBindGroupLayout({label:`veg-uniforms`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),c=o.createBuffer({label:`veg-uniforms`,size:608,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=o.createBindGroup({layout:s,entries:[{binding:0,resource:{buffer:c}}]}),u=new Float32Array(152),d=r.data??as(t,{variants:r.variants,extras:r.extras});if(d.seed!==t.seed||d.worldSize!==t.size||d.variants!==(r.variants??4)||d.extras!==(r.extras??1))throw Error(`createVegetation: opts.data was prepared for another world or with other variants / extras`);let f=d.catalogue,p=d.placements,m=d.meshIndex,h=new Sa(e,s,f.infos);h.setInstances(p.count,p.posScale,p.yaw,p.tint,m,t.size,p.damp);let g=0;for(let e of f.infos)g+=e.mesh.indices.length/3;let _=new _s(e,s,c,t,n,r.grass,{fields:d.grassFields,tiles:d.grassTiles}),v=r.grassEnabled??!0,y=r.staticsEnabled??!0,b={staticInstances:p.count,staticVisible:0,staticShadowCasters:0,staticTriangles:0,staticShadowTriangles:0,staticDrawCalls:0,staticTurning:0,grassTiles:0,grassCandidates:0,grassComputeMs:0,cpuMs:0,buildMs:performance.now()-a,catalogueTriangles:g},x=new Float32Array(16),S=new Float32Array(16),C=new Float32Array(16),w=new Float32Array(24),T=new Float32Array(16),E=new Float32Array(3),D={x:.8,z:.6,strength:1,speed:5.5},O=-1,k=0,A=0,j=!1;return{hooks:{get groundCover(){return v},prepare(e){if(!y||!j)return;let t=e.cascades,r=Math.min(t.count,4);for(let e=0;e<r;e++)T[e*4]=t.spheres[e*4],T[e*4+1]=t.spheres[e*4+1],T[e*4+2]=t.spheres[e*4+2],T[e*4+3]=t.spheres[e*4+3]*1.03+.5;h.prepare({eye:E,planes:w,pxPerRad:k,cascadeSpheres:T,cascadeCount:r,toLight:t.toLight,wetness:A,conversion:n,conversionGap:fn});let i=h.stats;b.staticVisible=i.instances,b.staticShadowCasters=i.shadowInstances,b.staticTurning=i.turning},gbuffer(e,t){y&&(h.draw(e,t.frameBindGroup,l,0),b.staticTriangles=h.stats.triangles,b.staticShadowTriangles=h.stats.shadowTriangles,b.staticDrawCalls=h.stats.drawCalls),v&&_.draw(e,t.frameBindGroup,l)},shadow(e,t,n){y&&h.draw(e,t.frameBindGroup,l,n+1)}},update:function(n){let r=performance.now(),a=n.camera,s=e.canvas.width,l=e.canvas.height,d=s/l;i.lookAt(x,a.eye,a.target,a.up??[0,1,0]),i.perspectiveReverseZ(S,a.fovY,d,a.near),i.mul(C,S,x),W(w,C);let f=l/(2*Math.tan(a.fovY*.5));if(E[0]=a.eye[0],E[1]=a.eye[1],E[2]=a.eye[2],k=f,A=n.wetness??0,j=!0,n.wind){let e=Math.hypot(n.wind.direction[0],n.wind.direction[1])||1;D.x=n.wind.direction[0]/e,D.z=n.wind.direction[1]/e,D.strength=n.wind.strength,D.speed=n.wind.gustSpeed??5.5}let p=n.time,m=O<0||Math.abs(p-O)>.25?p:O;O=p;let h=Math.min(32,n.flatteners?n.flattenerCount??Math.floor(n.flatteners.length/4):0),g=_.distances(f),y=_.conversionInfo,T=_.fieldInfo;u[0]=D.x,u[1]=D.z,u[2]=D.strength,u[3]=D.speed,u[4]=p,u[5]=m,u[6]=t.size,u[7]=h,u[8]=g[0],u[9]=g[1],u[10]=g[2],u[11]=g[3],u[12]=y[0],u[13]=y[1],u[14]=y[2],u[15]=y[3],u[16]=a.eye[0],u[17]=a.eye[1],u[18]=a.eye[2],u[19]=f,u[20]=T[0],u[21]=T[1],u[22]=T[2],u[23]=T[3];for(let e=0;e<h*4;e++)u[24+e]=n.flatteners[e];if(o.queue.writeBuffer(c,0,u),v){let e=o.createCommandEncoder({label:`veg-grass`});_.prepare(e,a.eye,w,f),o.queue.submit([e.finish()]),_.afterSubmit(),b.grassTiles=_.stats.tiles,b.grassCandidates=_.stats.candidates,b.grassComputeMs=_.stats.computeMs}b.cpuMs=performance.now()-r},stats:b,setEnabled(e,t){e===`grass`?v=t:y=t},setConversion(e){n=e,_.setConversion(e)},dispose(){h.dispose(),_.dispose(),c.destroy()}}}var K={Ivory:0,Gunmetal:1,Gold:2,Roof:3,Emit:4,Facade:5,Sign:6,Glass:7,Slate:8,Cloth:9,Foliage:10,Rubber:11,Steel:12,Paint:13},ys={Frame:0,Shell:1,Extrude:2,Rise:3,Arm:4,Span:5,Head:6,Step:7},bs=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],xs=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Ss=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Cs=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],ws=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Ts=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Es=e=>Math.hypot(e[0],e[1],e[2]),ec=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},tc=e=>e<0?0:e>1?1:e,nc=e=>Math.max(-127,Math.min(127,Math.round(e*127))),rc=e=>Math.max(0,Math.min(255,Math.round(e))),ic={x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,0,0]},ac=(e,t)=>[e.x[0]*t[0]+e.y[0]*t[1]+e.z[0]*t[2]+e.t[0],e.x[1]*t[0]+e.y[1]*t[1]+e.z[1]*t[2]+e.t[1],e.x[2]*t[0]+e.y[2]*t[1]+e.z[2]*t[2]+e.t[2]],oc=(e,t)=>[e.x[0]*t[0]+e.y[0]*t[1]+e.z[0]*t[2],e.x[1]*t[0]+e.y[1]*t[1]+e.z[1]*t[2],e.x[2]*t[0]+e.y[2]*t[1]+e.z[2]*t[2]];function sc(e,t){return{x:oc(e,t.x),y:oc(e,t.y),z:oc(e,t.z),t:ac(e,t.t)}}var cc=class{cap=8192;buf=new ArrayBuffer(this.cap*36);f32=new Float32Array(this.buf);u8a=new Uint8Array(this.buf);i8a=new Int8Array(this.buf);vertexCount=0;frameIdx=[[]];shellIdx=[[]];lod=0;minY=1/0;maxY=-1/0;maxR=0;mtl=K.Gunmetal;stage=ys.Shell;reveal=0;seed=0;par=[0,0,0,0];col=[1,1,1];ao=1;xf=ic;detail=0;beginLod(e){for(this.lod=e,this.detail=e;this.frameIdx.length<=e;)this.frameIdx.push([]),this.shellIdx.push([]);this.xf=ic}set(e,t,n=[0,0,0,0]){return this.mtl=e,this.col=t,this.par=n,this}with(e,t){let n=this.xf;this.xf=sc(n,e),t(),this.xf=n}grow(){this.cap*=2;let e=new ArrayBuffer(this.cap*36);new Uint8Array(e).set(this.u8a),this.buf=e,this.f32=new Float32Array(e),this.u8a=new Uint8Array(e),this.i8a=new Int8Array(e)}v(e,t,n=0,r=0,i=0,a=this.ao){this.vertexCount>=this.cap&&this.grow();let o=ac(this.xf,e),s=ec(oc(this.xf,t)),c=this.vertexCount++,l=c*36,u=l>>2;this.f32[u]=o[0],this.f32[u+1]=o[1],this.f32[u+2]=o[2],this.f32[u+3]=n,this.f32[u+4]=r,this.i8a[l+20]=nc(s[0]),this.i8a[l+21]=nc(s[1]),this.i8a[l+22]=nc(s[2]),this.i8a[l+23]=nc(i),this.u8a[l+24]=rc(tc(this.col[0])*255),this.u8a[l+25]=rc(tc(this.col[1])*255),this.u8a[l+26]=rc(tc(this.col[2])*255),this.u8a[l+27]=rc(tc(a)*255),this.u8a[l+28]=this.mtl,this.u8a[l+29]=this.stage,this.u8a[l+30]=rc((this.reveal+32)*2),this.u8a[l+31]=rc(this.seed),this.u8a[l+32]=rc(this.par[0]),this.u8a[l+33]=rc(this.par[1]),this.u8a[l+34]=rc(this.par[2]),this.u8a[l+35]=rc(this.par[3]),o[1]<this.minY&&(this.minY=o[1]),o[1]>this.maxY&&(this.maxY=o[1]);let d=Math.hypot(o[0],o[2]);return d>this.maxR&&(this.maxR=d),c}pos(e){let t=e*36>>2;return[this.f32[t],this.f32[t+1],this.f32[t+2]]}nrm(e){let t=e*36;return[this.i8a[t+20],this.i8a[t+21],this.i8a[t+22]]}tri(e,t,n){let r=this.pos(e),i=Ts(xs(this.pos(t),r),xs(this.pos(n),r)),a=bs(bs(this.nrm(e),this.nrm(t)),this.nrm(n)),o=this.stage===ys.Frame?this.frameIdx[this.lod]:this.shellIdx[this.lod];ws(i,a)>=0?o.push(e,t,n):o.push(e,n,t)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}face(e,t,n=[[0,0],[1,0],[1,1],[0,1]],r=0){let i=e.map((e,i)=>this.v(e,t,n[i][0],n[i][1],r));this.quad(i[0],i[1],i[2],i[3])}box(e,t,n={}){let r=this.detail===0?Math.min(n.bevel??0,t[0]*.5,t[1]*.5,t[2]*.5):0,i=n.top??!0,a=n.bottom??!1,o=n.skip??0,s=n.uvOrigin??[0,0],c=(e,t)=>e===1?t>0?i:a:!(o>>(e===0?0:2)+(t>0?0:1)&1),l=(n,r,i)=>n===1?[i[0]-e[0]+t[0]+s[0],i[2]-e[2]+t[2]+s[1]]:[(n===0?(i[2]-e[2])*-r:(i[0]-e[0])*r)+(n===0?t[2]:t[0])+s[0],i[1]-e[1]+t[1]+s[1]],u=(e,t)=>e===0?[t,0,0]:e===1?[0,t,0]:[0,0,t],d=(n,i)=>[0,1,2].map(a=>e[a]+n[a]*(t[a]-(a===i?0:r)));for(let e=0;e<3;e++)for(let t of[1,-1]){if(!c(e,t))continue;let n=(e+1)%3,r=(e+2)%3,i=u(e,t),a=(i,a)=>{let o=[0,0,0];return o[e]=t,o[n]=i,o[r]=a,d(o,e)},o=[a(-1,-1),a(1,-1),a(1,1),a(-1,1)].map(n=>{let r=l(e,t,n);return this.v(n,i,r[0],r[1],0)});this.quad(o[0],o[1],o[2],o[3])}if(!(r<=0)){for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[1,-1])for(let i of[1,-1]){if(!c(e,r)&&!c(t,i))continue;let a=(a,o,s)=>{let c=[0,0,0];c[e]=r,c[t]=i,c[n]=a;let f=d(c,o),p=l(o,s,f);return this.v(f,u(o,s),p[0],p[1],1)},o=a(-1,e,r),s=a(1,e,r),f=a(1,t,i),p=a(-1,t,i);this.quad(o,s,f,p)}}for(let e of[1,-1])for(let t of[1,-1])for(let n of[1,-1]){if(t<0&&!a)continue;let r=[e,t,n],i=[0,1,2].map(e=>{let t=d(r,e),n=l(e,r[e],t);return this.v(t,u(e,r[e]),n[0],n[1],1)});this.tri(i[0],i[1],i[2])}}}tube(e,t,n,r={}){let i=e.length;if(i<2)return;n=Math.max(3,this.detail>=2?Math.min(n,4):this.detail===1?Math.min(n,6):n);let a=e=>typeof t==`number`?t:t[e],o=t=>ec(xs(e[Math.min(i-1,t+1)],e[Math.max(0,t-1)])),s=o(0),c=ec(Ts(Math.abs(s[1])<.9?[0,1,0]:[1,0,0],s)),l=[],u=0;for(let t=0;t<i;t++){let i=o(t);c=ec(xs(c,Ss(i,ws(c,i))));let d=Ts(i,c);t>0&&(u+=Es(xs(e[t],e[t-1])));let f=[],p=a(t);for(let i=0;i<=n;i++){let a=i/n*Math.PI*2,o=bs(Ss(c,Math.cos(a)),Ss(d,Math.sin(a)));f.push(this.v(Cs(e[t],o,p),o,i/n*2*Math.PI*p,u,r.edge??0))}l.push(f),s=i}for(let e=0;e<i-1;e++)for(let t=0;t<n;t++)this.quad(l[e][t],l[e][t+1],l[e+1][t+1],l[e+1][t]);let d=(t,i)=>{let s=Ss(o(t),i),c=this.v(e[t],s,0,0,r.edge??0),u=a(t),d=[];for(let e=0;e<=n;e++)d.push(this.vRaw(this.rawPos(l[t][e]),oc(this.xf,s),0,u,r.edge??0));for(let e=0;e<n;e++)this.tri(c,d[e],d[e+1])};r.capStart&&d(0,-1),r.capEnd&&d(i-1,1)}rawPos(e){return this.pos(e)}vRaw(e,t,n,r,i){let a=this.xf;this.xf=ic;let o=this.v(e,t,n,r,i);return this.xf=a,o}lathe(e,t,n={}){t=Math.max(4,this.detail>=2?Math.min(t,6):this.detail===1?Math.min(t,10):t);let r=e.length,i=t=>{if(t<0||t>=r-1)return null;let n=e[t+1][0]-e[t][0],i=e[t+1][1]-e[t][1],a=Math.hypot(n,i);return a<1e-6?null:[i/a,-n/a]},a=[],o=0;for(let s=0;s<r;s++){let r=i(s-1),c=i(s),l=(r?r[0]:0)+(c?c[0]:0),u=(r?r[1]:0)+(c?c[1]:0),d=Math.hypot(l,u)||1;l/=d,u/=d,s>0&&(o+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]));let f=[],p=+!!n.edgeAt?.includes(s);for(let n=0;n<=t;n++){let r=n/t*Math.PI*2,i=Math.cos(r),a=Math.sin(r),c=e[s][0];f.push(this.v([i*c,e[s][1],a*c],[i*l,u,a*l],n/t*2*Math.PI*Math.max(c,.05),o,p))}a.push(f)}for(let e=0;e<r-1;e++)if(i(e))for(let n=0;n<t;n++)this.quad(a[e][n],a[e][n+1],a[e+1][n+1],a[e+1][n])}slab(e,t,n,r,i={}){let a=e.length,o=e=>ec(typeof n[0]==`number`?n:n[e]),s=o(0),c=this.detail===0?Math.min(r*.45,.03):0,l=0,u=[];for(let n=0;n<a;n++){n>0&&(l+=Es(xs(e[n],e[n-1]))),s=o(n);let i=xs(e[n],t[n]),a=Es(i),d=ec(i),f=[],p=(e,t,n,r,i,a)=>f.push(this.v(Cs(e,s,t),n,r,i,a)),m=Cs(e[n],d,-c),h=Cs(t[n],d,c);p(h,r,s,l,0,0),p(m,r,s,l,a,0),p(e[n],r-c,d,l,0,0),p(e[n],-r+c,d,l,r*2,0),p(m,-r,Ss(s,-1),l,a,0),p(h,-r,Ss(s,-1),l,0,0),p(t[n],-r+c,Ss(d,-1),l,0,0),p(t[n],r-c,Ss(d,-1),l,r*2,0),c>0&&(p(m,r,s,l,a,1),p(e[n],r-c,d,l,0,1),p(e[n],-r+c,d,l,0,1),p(m,-r,Ss(s,-1),l,a,1),p(h,-r,Ss(s,-1),l,0,1),p(t[n],-r+c,Ss(d,-1),l,0,1),p(t[n],r-c,Ss(d,-1),l,0,1),p(h,r,s,l,0,1)),u.push(f)}let d=c>0?8:4;for(let e=0;e<a-1;e++)for(let t=0;t<d;t++)this.quad(u[e][t*2],u[e][t*2+1],u[e+1][t*2+1],u[e+1][t*2]);if(i.capEnds??!0)for(let[n,i]of[[0,-1],[a-1,1]]){let i=n===0?1:a-2;s=o(n);let c=Ss(ec(xs(e[n],e[i])),1),l=Es(xs(e[n],t[n]));this.face([Cs(t[n],s,r),Cs(e[n],s,r),Cs(e[n],s,-r),Cs(t[n],s,-r)],c,[[0,0],[l,0],[l,r*2],[0,r*2]],0)}}patch(e,t,n,r,i=!1,a=!1,o){let s=[],c=.001;for(let l=0;l<=t;l++){let u=[];for(let s=0;s<=e;s++){let d=s/e,f=l/t,p=n(d,f),m=xs(n(Math.min(1,d+c),f),n(Math.max(0,d-c),f)),h=ec(Ts(xs(n(d,Math.min(1,f+c)),n(d,Math.max(0,f-c))),m));(o?ws(h,o(p))<0:h[1]<0)&&(h=Ss(h,-1)),i&&(h=Ss(h,-1));let g=r(d,f,p);u.push(this.v(p,h,g[0],g[1],a&&l===t?1:0))}s.push(u)}for(let n=0;n<t;n++)for(let t=0;t<e;t++)this.quad(s[n][t],s[n][t+1],s[n+1][t+1],s[n+1][t])}lights=[];finish(e,t){let n=[],r=[];for(let e=0;e<this.frameIdx.length;e++){let t=n.length;for(let t of this.frameIdx[e])n.push(t);for(let t of this.shellIdx[e])n.push(t);r.push({first:t,frameCount:this.frameIdx[e].length,count:n.length-t})}let i=Math.min(this.minY,0),a=Math.max(this.maxY,.01),o=(i+a)*.5;return{name:e,vertices:this.buf.slice(0,this.vertexCount*36),vertexCount:this.vertexCount,indices:new Uint32Array(n),lods:r,lodPx:t,radius:Math.hypot(this.maxR,(a-i)*.5),centerY:o,height:a,minY:i,reach:this.maxR,lights:this.lights}}},lc=`
${h(0)}
${g}
${_}
struct DecorU {
  time: f32, wetness: f32, glow: f32, windStrength: f32,
  wind: vec2f, pad: vec2f,
}
@group(1) @binding(0) var<uniform> decU: DecorU;
struct Inst {
  pos: vec4f,    // xyz = origin on the ground, w = seed 0..1
  rot: vec4f,    // x = cos(yaw), y = sin(yaw), z = size (top of the mesh, or the length of a span), w = unused
  team: vec4f,   // rgb = team colour (linear), w = power 0..1 (lights)
  grow: vec4f,   // x = frame print front (m, model space) or rise 0..1; y = shell print front (m) or arm / span
                 // print fraction 0..1; z = light-up 0..1; w = heat 0..1 (the print edge glows while it prints)
}
@group(2) @binding(0) var<storage, read> insts: array<Inst>;

const ST_FRAME = 0u; const ST_SHELL = 1u; const ST_EXTRUDE = 2u; const ST_RISE = 3u; const ST_ARM = 4u; const ST_SPAN = 5u; const ST_HEAD = 6u; const ST_STEP = 7u;
/** Reveal heights and tier bounds are bytes: half metres from -32 m (mesh.ts REVEAL_*). */
fn revealOf(b: f32) -> f32 { return b * 255.0 * 0.5 - 32.0; }

// ================= BUILD-UP: the print cut (shared by the G-buffer and shadow passes) =================
/** True in the pipelines that draw structures still building; false compiles the build-up out. */
override BUILDING: bool = true;
/** Level surfaces facing up are laid by a pass across the part once the front reaches them: they lag it by up to
 *  this (metres of front travel). Furniture arms print out from the pole to PRINT_ARM; banner cloth unrolls
 *  PRINT_CLOTH down from its bar. */
const PRINT_LAYER = 0.45; const PRINT_ARM = 2.5; const PRINT_CLOTH = 3.9;
/** Print coordinate q of a point of a part (model position p, model normal y, surface uv) and the print front it
 *  is compared with: the point exists where q < front. x = q, y = front (metres along the print axis). */
fn printCut(stage: u32, mtl: u32, p: vec3f, ny: f32, uv: vec2f, inst: Inst) -> vec2f {
  let lay = smoothstep(0.86, 0.97, ny) * PRINT_LAYER * (0.5 + 0.5 * p.x / (abs(p.x) + 1.5));
  switch (stage) {
    // the steel frame stays inside the cladding: nothing may stand above the print edge, so it is never drawn
    case 0u: { return vec2f(1.0, 0.0); }
    case 3u: { return vec2f(p.y + lay * 0.4, mix(-0.45, inst.rot.z + 0.08, inst.grow.x)); }   // furniture body
    case 4u: {
      if (mtl == 9u) { return vec2f(uv.y, inst.grow.y * PRINT_CLOTH); }                 // banner: unrolls downwards
      if (mtl == 10u || mtl == 11u) { return vec2f(p.y, mix(0.4, inst.rot.z + 0.08, inst.grow.y)); }   // planter tree
      return vec2f(length(p.xz), inst.grow.y * PRINT_ARM);                               // arm: out from the pole
    }
    case 5u: { return vec2f(p.z, inst.grow.y * inst.rot.z); }                             // span: anchor to anchor
    case 6u: { return vec2f(1.0, 0.0); }                                                  // print head: never drawn
    default: { return vec2f(p.y + lay, inst.grow.y); }                                    // shell, attached parts, steps
  }
}
/** Model-space axis of a planar cut (q = dot(axis, p)): up for everything cut by height, +Z for spans; zero for the
 *  cuts that are not planar (arms printed out from the pole, banner cloth). Used to close a cut solid with a cap. */
fn printAxis(stage: u32, mtl: u32) -> vec3f {
  if (stage == ST_SPAN) { return vec3f(0.0, 0.0, 1.0); }
  if (stage == ST_HEAD || (stage == ST_ARM && mtl != 10u && mtl != 11u)) { return vec3f(0.0); }
  return vec3f(0.0, 1.0, 0.0);
}

struct VIn {
  @location(0) pos: vec3f,
  @location(1) uv: vec2f,
  @location(2) nrm: vec4f,
  @location(3) col: vec4f,
  @location(4) mat: vec4f,
  @location(5) par: vec4f,
}
fn yawRot(v: vec3f, r: vec4f) -> vec3f { return vec3f(v.x * r.x + v.z * r.y, v.y, -v.x * r.y + v.z * r.x); }
fn yawRotInv(v: vec3f, r: vec4f) -> vec3f { return vec3f(v.x * r.x - v.z * r.y, v.y, v.x * r.y + v.z * r.x); }

/** Model-space position of a vertex as drawn. Nothing slides or scales while it builds (the print cut reveals parts
 *  in place, per pixel); the old gantry ring (Stage.Head) is collapsed away. */
fn assemble(v: VIn, inst: Inst, time: f32) -> vec3f {
  var p = v.pos;
  if (u32(v.mat.y * 255.0 + 0.5) == ST_HEAD) { return vec3f(0.0); }
  // Banner cloth hangs from its top edge and moves with the wind.
  if (u32(v.mat.x * 255.0 + 0.5) == 9u) {
    let w = v.par.x;
    let ph = inst.pos.w * 6.2831853 + p.y * 1.7;
    let g = 0.6 + 0.4 * sin(time * 0.7 + inst.pos.x * 0.21 + inst.pos.z * 0.17);
    let sway = (sin(time * 2.3 + ph) * 0.6 + sin(time * 3.7 + ph * 1.6) * 0.4) * w * w * 0.16 * decU.windStrength * g;
    p += v.nrm.xyz * sway;
  }
  return p;
}
fn placeWorld(local: vec3f, inst: Inst) -> vec3f { return inst.pos.xyz + yawRot(local, inst.rot); }
`,uc=`
${lc}
${x}
${v}
@group(2) @binding(1) var atlasTex: texture_2d<f32>;
@group(2) @binding(2) var atlasSamp: sampler;

const M_IVORY = 0u; const M_GUNMETAL = 1u; const M_GOLD = 2u; const M_ROOF = 3u; const M_EMIT = 4u; const M_FACADE = 5u;
const M_SIGN = 6u; const M_GLASS = 7u; const M_SLATE = 8u; const M_CLOTH = 9u; const M_FOLIAGE = 10u; const M_RUBBER = 11u;
const M_STEEL = 12u; const M_PAINT = 13u;
/** Brushed chrome: trim, sills, pulls and inlays. */
const CHROME = vec3f(0.46, 0.49, 0.52);
const AMBER = vec3f(1.0, 0.50, 0.11);
const ROT3 = mat3x3f(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60);

struct V2F {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) colour: vec4f,                    // linear rgb, a = baked AO
  @location(3) local: vec3f,                     // assembled model position, metres
  @location(4) uv: vec2f,
  @location(5) curClip: vec4f,
  @location(6) prevClip: vec4f,
  @location(7) @interpolate(flat) idx: u32,
  @location(8) @interpolate(flat) mat: vec4u,    // material, stage, reveal (byte, see revealOf), seed
  @location(9) @interpolate(flat) par: vec4f,
  @location(10) edge: f32,
  @location(11) rest: vec3f,                     // model position as built (pattern space: does not move with assembly)
}

@vertex fn vs(v: VIn, @builtin(instance_index) ii: u32) -> V2F {
  let inst = insts[ii];
  let local = assemble(v, inst, decU.time);
  let world = placeWorld(local, inst);
  let prev = placeWorld(assemble(v, inst, decU.time - 1.0 / 60.0), inst);
  var o: V2F;
  o.pos = frame.viewProj * vec4f(world, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(world, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(prev, 1.0);
  o.world = world;
  o.normal = yawRot(v.nrm.xyz, inst.rot);
  o.colour = vec4f(srgbToLinear(v.col.rgb), v.col.a);
  o.local = local;
  o.rest = v.pos;
  o.uv = v.uv;
  o.idx = ii;
  o.mat = vec4u(v.mat * 255.0 + 0.5);
  o.par = v.par * 255.0;
  o.edge = v.nrm.w;
  return o;
}

fn aaStep(d: f32, px: f32) -> f32 { return saturate(d / max(px, 1e-5) + 0.5); }
/** Coverage of a line of half-width w at distance d from its centre; fades when thinner than a pixel. */
fn aaLine(d: f32, w: f32, px: f32) -> f32 {
  let e = max(px, 1e-5);
  return saturate((w - abs(d)) / e + 0.5) * min(1.0, 2.0 * w / e + 0.3);
}
fn h21(p: vec2f) -> f32 { return hashI2(vec2i(floor(p))); }
/** 0 near, 1 where single windows are under a few pixels (metres per pixel px). */
fn farWin(px: f32) -> f32 { return smoothstep(0.02, 0.08, px); }
fn h11(x: f32) -> f32 { return hashI2(vec2i(i32(floor(x)), 7)); }

/** Starter flicker of a light that has just been switched on: s = seconds-like progress since strike (0..1). */
fn strike(s: f32, seed: f32, time: f32) -> f32 {
  if (s <= 0.0) { return 0.0; }
  if (s >= 1.0) { return 1.0; }
  let k = floor(time * 22.0 + seed * 91.0);
  let r = hashI2(vec2i(i32(k), i32(seed * 977.0)));
  return step(1.0 - s * s, r) * (0.55 + 0.45 * s);
}
/** Steady-state life of a neon sign: a faint mains buzz and the odd dropout. */
fn neonLife(seed: f32, time: f32) -> f32 {
  let k = floor(time * 14.0);
  let r = hashI2(vec2i(i32(k), i32(seed * 613.0) + 3));
  let drop = step(0.992, r) * step(0.35, seed);
  return (0.96 + 0.04 * sin(time * 47.0 + seed * 40.0)) * (1.0 - 0.55 * drop);
}

struct Mat { albedo: vec3f, rough: f32, metal: f32, emis: vec3f, ao: f32, bump: vec2f, id: u32, param: f32 }

/** Seams of a panel layout with cell size cs (metres): x = seam coverage, yz = direction away from the seam (bevel). */
fn panelSeams(uv: vec2f, cs: vec2f, w: f32, px: f32) -> vec3f {
  let q = uv / cs;
  let f = (fract(q + 0.5) - 0.5) * cs;              // signed distance to the nearest seam on each axis
  let a = abs(f);
  let lx = aaLine(a.x, w, px); let ly = aaLine(a.y, w, px);
  var dir = vec2f(0.0);
  if (a.x < a.y) { dir = vec2f(sign(f.x), 0.0) * (1.0 - smoothstep(w, w + 0.02, a.x)); }
  else { dir = vec2f(0.0, sign(f.y)) * (1.0 - smoothstep(w, w + 0.02, a.y)); }
  return vec3f(max(lx, ly), dir);
}
/** Flush fasteners near the corners of the same panel layout. */
fn fasteners(uv: vec2f, cs: vec2f, inset: f32, r: f32, px: f32) -> f32 {
  let f = abs((fract(uv / cs + 0.5) - 0.5) * cs);
  return aaStep(r - length(f - vec2f(inset)), px) * (1.0 - smoothstep(0.004, 0.012, px));
}

/** Someone standing: head and body as a soft silhouette mask. q = (metres across from their centre line, metres up). */
fn personMask(q: vec2f, fw: f32) -> f32 {
  let head = aaStep(0.105 - length(vec2f(q.x, (q.y - 1.6) * 0.85)), fw);
  let w = mix(0.2, 0.13, smoothstep(1.0, 0.0, q.y)) * select(1.0, 0.75, q.y > 1.38);
  let body = aaStep(w - abs(q.x), fw) * aaStep(1.47 - q.y, fw);
  return max(head, body);
}

/** Shading of one item of stock on a shelf: lit from above, its sides turning away, a pale label across some, a dark
 *  lid on others. q = metres across from its centre, hw its half width, y metres up from the shelf, ht its height. */
fn stockShade(gd: f32, q: f32, hw: f32, y: f32, ht: f32, fw: f32) -> f32 {
  let side = 1.0 - 0.45 * smoothstep(0.5, 1.0, abs(q) / hw);
  let top = 0.65 + 0.5 * saturate(y / ht);
  let k = fract(gd * 23.0);
  let label = 1.0 + 0.5 * aaStep(0.16 * ht - abs(y - 0.45 * ht), fw) * step(0.55, k);
  let lid = 1.0 - 0.6 * aaStep(y - 0.84 * ht, fw) * step(k, 0.3);
  return side * top * label * lid;
}

/**
 * Inside a lit room seen through a window (interior mapping). Room space: x across the bay (0..w), y up from the
 * floor (0..ch), z out of the room (the glass at 0, the back wall at -dep). rp = where the view ray enters, rd its
 * direction (rd.z < 0). kind: 0 offices, 1 a home, 2 a bar, 3 a shop. r = the room's own hashes, lc = its light
 * colour, fw = blur width in metres, lv = how it is lit (0 one lamp in the gloom .. 1 every light on). What stands
 * in the room is drawn as cards parallel to the glass, back to front over the walls: a piece part-way in; in shops a
 * counter (front and top) with the shopkeeper behind it; near the glass pendants, chairs, plants or lanterns; in
 * shops a low window display. Returns radiance; the caller scales it by the window's strength.
 */
fn roomView(rp: vec3f, rd: vec3f, w: f32, ch: f32, dep: f32, kind: u32, r: vec4f, lc: vec3f, fw: f32, time: f32, lv: f32) -> vec3f {
  let tx = select((w - rp.x) / rd.x, -rp.x / rd.x, rd.x < 0.0);
  let ty = select((ch - rp.y) / rd.y, -rp.y / rd.y, rd.y < 0.0);
  let tz = dep / -rd.z;
  let tH = min(min(tx, ty), tz);
  let p = rp + rd * tH;
  // the room's light: one fixture part-way in (offices: the whole ceiling in panels)
  let L = vec3f(w * (0.3 + 0.4 * r.z), ch - 0.05, -dep * (0.35 + 0.3 * r.x));
  let gain = mix(0.75, 1.25, lv);
  let fall = gain / (1.0 + dot(p - L, p - L) * 0.45);
  let amb = select(select(0.2, 0.08, kind == 2u), 0.36, kind == 0u) * mix(0.35, 1.15, lv);
  // wall paint: plaster, timber, concrete or a dark feature wall
  let paintK = u32(fract(r.w * 7.13) * 4.0);
  var paint = vec3f(0.62, 0.57, 0.50);
  if (paintK == 1u) { paint = vec3f(0.40, 0.27, 0.17); }
  if (paintK == 2u) { paint = vec3f(0.44, 0.44, 0.43); }
  if (paintK == 3u) { paint = vec3f(0.17, 0.16, 0.16); }
  if (kind == 2u) { paint *= 0.4; }                                              // bars are dark, lit in pools
  if (kind == 3u) { paint *= 0.6; }
  var lit = vec3f(0.0); var e = vec3f(0.0);
  if (tH == tz) {
    // ---- back wall
    let by = p.y;
    var c = paint;
    let door = aaStep(0.42 - abs(p.x - w * (0.2 + 0.6 * r.x)), fw) * aaStep(2.05 - by, fw) * step(0.55, r.y);
    if (kind == 0u) {
      // glazed partition onto a lit corridor
      let strip = aaStep(by - 0.85, fw) * aaStep(2.25 - by, fw) * step(0.3, r.w);
      let mull = aaLine((fract(p.x / 1.1) - 0.5) * 1.1, 0.03, fw);
      c = mix(c, vec3f(0.04), strip);
      e += lc * 0.5 * strip * (1.0 - mull) * (0.8 + 0.2 * r.y);
    } else if (kind == 1u) {
      // a framed picture, or shelves of books
      let art = aaStep(0.32 - abs(p.x - w * (0.55 + 0.2 * (r.y - 0.5))), fw) * aaStep(0.24 - abs(by - 1.5), fw) * step(r.w, 0.55);
      let frameL = art * (1.0 - aaStep(0.28 - abs(p.x - w * (0.55 + 0.2 * (r.y - 0.5))), fw) * aaStep(0.2 - abs(by - 1.5), fw));
      c = mix(c, mix(mix(vec3f(0.55, 0.22, 0.16), vec3f(0.16, 0.32, 0.45), r.x) + 0.08, vec3f(0.5, 0.36, 0.16), frameL), art);
      let zone = step(0.55, r.w) * aaStep(0.75 - abs(p.x - w * 0.5), fw) * aaStep(by - 0.3, fw) * aaStep(2.0 - by, fw);
      let sf = fract((by - 0.3) / 0.38) * 0.38;
      let bk = hashI2(vec2i(i32(floor(p.x / 0.06)), i32(floor((by - 0.3) / 0.38)) + i32(r.z * 99.0)));
      let books = aaStep(0.2 + 0.12 * bk - sf, fw) * step(0.2, bk) * aaStep(sf - 0.03, fw);
      let bookC = mix(vec3f(0.36, 0.12, 0.08), vec3f(0.16, 0.25, 0.34), fract(bk * 7.0)) * (0.6 + 0.6 * fract(bk * 13.0));
      c = mix(c, mix(vec3f(0.11, 0.075, 0.05), bookC, books), zone);
    } else if (kind == 2u) {
      // back bar: shelves of bottles lit from below, a small neon above them
      let zone = aaStep(by - 0.95, fw) * aaStep(2.05 - by, fw);
      let sf = fract((by - 0.95) / 0.36) * 0.36;
      let bt = hashI2(vec2i(i32(floor(p.x / 0.085)), i32(floor((by - 0.95) / 0.36)) + 7));
      let bxf = (fract(p.x / 0.085) - 0.5) * 0.085;
      let neck = select(0.03, 0.011, sf > 0.17 + 0.06 * bt);
      let bottle = aaStep(neck - abs(bxf), fw) * aaStep(0.27 + 0.04 * bt - sf, fw) * aaStep(sf - 0.02, fw) * step(0.22, bt);
      let gcol = mix(vec3f(0.95, 0.55, 0.18), mix(vec3f(0.3, 0.8, 0.45), vec3f(0.85, 0.2, 0.3), fract(bt * 5.0)), step(0.55, bt));
      c = mix(c * 0.5, vec3f(0.025), zone);
      e += gcol * lc * bottle * zone * (0.5 + 0.8 * (1.0 - sf / 0.36));
      e += lc * aaLine(sf - 0.012, 0.008, fw) * zone * 1.2;
      let nh = mix(vec3f(1.0, 0.22, 0.55), vec3f(0.25, 0.9, 1.0), step(0.5, r.z));
      let q = vec2f(p.x - w * (0.35 + 0.3 * r.y), by - 2.4);
      let ring = aaLine(length(q * vec2f(1.0, 1.25)) - 0.2, 0.016, fw);
      let bar = aaLine(q.y, 0.016, fw) * aaStep(0.38 - abs(q.x), fw);
      e += nh * select(bar, ring, r.x < 0.5) * 4.0;
    } else {
      // shop: wall shelving stocked to 2.6 m in a dark carcass under a lit header band; boxes, jars and folded
      // goods of every colour, a shelf lip catching the light and an LED strip under each shelf
      let zone = aaStep(2.6 - by, fw) * aaStep(by - 0.12, fw);
      let sf = fract(by / 0.42) * 0.42;
      let gd = hashI2(vec2i(i32(floor(p.x / 0.15)), i32(floor(by / 0.42)) + 31 + i32(r.y * 50.0)));
      let gq = (fract(p.x / 0.15) - 0.5) * 0.15;
      let goods = aaStep(0.04 + 0.025 * fract(gd * 11.0) - abs(gq), fw) * aaStep(0.11 + 0.2 * gd - sf, fw) * aaStep(sf - 0.03, fw) * step(0.15, gd) * zone;
      let gc = mix(vec3f(0.74, 0.68, 0.58), mix(vec3f(0.72, 0.24, 0.16), vec3f(0.16, 0.42, 0.58), fract(gd * 3.0)), step(0.45, gd)) * (0.6 + 0.5 * fract(gd * 17.0))
        * stockShade(gd, gq, 0.04 + 0.025 * fract(gd * 11.0), sf - 0.03, 0.08 + 0.2 * gd, fw);
      c = mix(c, vec3f(0.05, 0.047, 0.044), zone);
      c = mix(c, gc, goods);
      c = mix(c, vec3f(0.42, 0.38, 0.32), aaLine(sf - 0.018, 0.012, fw) * zone);
      e += lc * (aaLine(sf - 0.39, 0.008, fw) * zone * 0.7 + aaStep(0.06 - abs(by - 2.74), fw) * 0.8);
      // above it a dark wall: in half the shops a backlit poster of the house's mark, in the rest a track of spots
      // washing the wall in scallops
      c = mix(c, c * 0.35, aaStep(by - 2.6, fw));
      if (r.x < 0.5) {
        let pc = vec2f(p.x - w * 0.5, by - 3.45);
        let inP = aaStep(min(w * 0.32 - abs(pc.x), 0.42 - abs(pc.y)), fw);
        let rimP = inP * (1.0 - aaStep(min(w * 0.32 - 0.05 - abs(pc.x), 0.37 - abs(pc.y)), fw));
        let mc = pc - vec2f(-w * 0.14, 0.0);
        // the house's mark: a slashed sun, a crescent or a peak; on amber, plum or ivory stock
        let mk = u32(fract(r.w * 5.3) * 3.0);
        var disc = aaStep(0.24 - length(mc), fw) * (1.0 - aaLine(dot(mc, vec2f(0.7071, 0.7071)), 0.022, fw));
        if (mk == 1u) { disc = aaStep(0.24 - length(mc), fw) * (1.0 - aaStep(0.2 - length(mc - vec2f(0.1, 0.05)), fw)); }
        if (mk == 2u) {
          let tq = vec2f(abs(mc.x), mc.y + 0.2);
          disc = aaStep(0.42 - tq.y - tq.x * 1.8, fw) * aaStep(tq.y, fw) * (1.0 - aaStep(0.27 - tq.y - tq.x * 1.8, fw) * aaStep(tq.y - 0.09, fw));
        }
        let lines = aaStep(0.022 - abs(fract((pc.y + 0.2) / 0.11) * 0.11 - 0.055), fw) * aaStep(pc.x - w * 0.02, fw) * aaStep(w * 0.27 - pc.x - 0.25 * fract(floor((pc.y + 0.2) / 0.11) * 0.37), fw) * aaStep(0.18 - abs(pc.y), fw);
        let pk = u32(fract(r.y * 3.1 + r.w) * 3.0);
        var bgA = vec3f(0.42, 0.13, 0.05); var bgB = vec3f(0.95, 0.55, 0.22); var ink = vec3f(1.0, 0.9, 0.74);
        if (pk == 1u) { bgA = vec3f(0.10, 0.03, 0.08); bgB = vec3f(0.42, 0.12, 0.30); ink = vec3f(1.0, 0.8, 0.88); }
        if (pk == 2u) { bgA = vec3f(0.42, 0.38, 0.32); bgB = vec3f(0.62, 0.58, 0.5); ink = vec3f(0.08, 0.05, 0.03); }
        var poster = mix(bgA, bgB, saturate(0.5 + pc.y * 1.3)) * 0.55;
        poster = mix(poster, ink, max(disc, lines * 0.7));
        c = mix(c, vec3f(0.03), inP);
        e += poster * (inP - rimP) * 1.2;
      } else {
        for (var k = 0; k < 3; k++) {
          let dx = p.x - w * (0.2 + 0.3 * f32(k)); let dy = 3.95 - by;
          let wash = exp(-dx * dx / (0.01 + 0.09 * max(dy, 0.0))) * smoothstep(0.0, 0.2, dy) * exp(-max(dy, 0.0) * 0.5);
          lit += c * wash * 1.6;
          c = mix(c, vec3f(0.03), aaStep(0.055 - length(vec2f(dx, (by - 4.0) * 1.3)), fw));
        }
        c = mix(c, vec3f(0.025), aaLine(by - 4.06, 0.015, fw));
      }
    }
    c *= 1.0 - 0.93 * door;
    lit += c * (amb + 1.4 * fall);
  } else if (tH == ty && rd.y > 0.0) {
    // ---- ceiling: a panel grid in offices, elsewhere the fixture and its glow
    lit = paint * 0.7 * (amb * 0.5 + 0.7 * fall);
    if (kind == 0u) {
      let g = abs(fract(vec2f(p.x / 1.2, p.z / 1.2)) - 0.5) * 1.2;
      e += lc * aaStep(0.36 - max(g.x, g.y * 0.55), fw) * 2.4;
    } else {
      let d = length(vec2f(p.x - L.x, p.z - L.z));
      e += lc * (aaStep(0.12 - d, fw) * 8.0 + exp(-d * d * 7.0) * 0.4);
    }
  } else if (tH == ty) {
    // ---- floor: timber boards in homes and bars, carpet tiles in offices, polished dark stone in shops; the
    // light pooled and mirrored in it
    let bd = hashI2(vec2i(i32(floor(p.x / 0.19)), i32(floor(p.z / 1.4)) + i32(r.x * 40.0)));
    var c = vec3f(0.30, 0.20, 0.13) * (0.75 + 0.25 * bd) * (1.0 - 0.4 * aaLine((fract(p.x / 0.19) - 0.5) * 0.19 - 0.09, 0.004, fw));
    if (kind == 0u) {
      let cq = abs(fract(vec2f(p.x, p.z) / 0.5) - 0.5) * 0.5;
      c = vec3f(0.17, 0.18, 0.19) * (0.9 + 0.2 * hashI2(vec2i(floor(vec2f(p.x, p.z) / 0.5)) + 3)) * (1.0 - 0.25 * aaLine(0.25 - max(cq.x, cq.y), 0.004, fw));
    }
    if (kind == 3u) {
      let tq = abs(fract(vec2f(p.x, p.z) / 0.6) - 0.5) * 0.6;
      let tt = hashI2(vec2i(floor(vec2f(p.x, p.z) / 0.6)) + 9);
      c = vec3f(0.12, 0.115, 0.11) * (0.85 + 0.3 * tt) * (1.0 - 0.5 * aaLine(0.3 - max(tq.x, tq.y), 0.005, fw));
    }
    let d = length(vec2f(p.x - L.x, p.z - L.z));
    lit = c * (amb * 0.8 + 1.7 * fall);
    e += lc * exp(-d * d * 2.5) * select(0.05, 0.14, kind == 0u || kind == 3u);
  } else {
    // ---- side walls: darker panelling under a dado rail, stocked shelving in shops and bars, a picture in homes;
    // falling off towards the back
    let zz = -p.z;
    var c = paint;
    c = mix(c, c * 0.55, aaStep(0.9 - p.y, fw));
    c *= 1.0 - 0.5 * aaLine(p.y - 0.9, 0.02, fw);
    if (kind == 3u) { c = mix(c, c * 0.35, aaStep(p.y - 2.6, fw)); }
    if (kind >= 2u) {
      let sf = fract(p.y / 0.42) * 0.42;
      let zone = aaStep(select(2.0, 2.6, kind == 3u) - p.y, fw) * aaStep(p.y - 0.3, fw);
      let gd = hashI2(vec2i(i32(floor(zz / 0.25)), i32(floor(p.y / 0.42)) + 57));
      let goods = aaStep(0.1 - abs((fract(zz / 0.25) - 0.5) * 0.25), fw) * aaStep(0.12 + 0.15 * gd - sf, fw) * aaStep(sf - 0.03, fw) * step(0.25, gd) * zone;
      c = mix(c, vec3f(0.05, 0.047, 0.044), zone * select(0.5, 1.0, kind == 3u));
      c = mix(c, mix(vec3f(0.7, 0.62, 0.5), vec3f(0.6, 0.2, 0.16), fract(gd * 5.0)), goods);
      c = mix(c, vec3f(0.42, 0.38, 0.32), aaLine(sf - 0.015, 0.012, fw) * zone);
    } else if (kind == 1u) {
      let art = aaStep(0.35 - abs(zz - dep * 0.5), fw) * aaStep(0.25 - abs(p.y - 1.5), fw) * step(0.4, r.z);
      c = mix(c, mix(vec3f(0.2, 0.3, 0.42), vec3f(0.5, 0.3, 0.2), r.y), art);
    }
    lit = c * (amb * 0.8 + 1.1 * fall) * (0.6 + 0.4 * saturate(1.0 + p.z / dep));
  }
  var col = lit * lc + e;
  // ---- what stands in the room: dark against the lit room, catching a little light along their tops; in shops the
  // stock is lit from the front
  let sil = lc * 0.025;
  let oLit = lc * (amb * 0.7 + 0.5 * gain);
  let zMid = dep * (0.38 + 0.25 * r.y);
  let tm = zMid / -rd.z;
  if (tm < tH) {
    let f = rp + rd * tm;
    let x = f.x; let y = f.y;
    var occ = 0.0; var glow = vec3f(0.0);
    var oc = sil * (1.0 + 2.0 * smoothstep(0.0, 1.5, y));
    let pick = fract(r.w * 3.7 + r.x * 1.3);
    if (kind == 0u) {
      // a row of desks with screens
      let top = aaLine(y - 0.73, 0.025, fw) * aaStep(w * 0.42 - abs(x - w * 0.5), fw);
      let legs = aaStep(0.03 - abs(abs(x - w * 0.5) - w * 0.38), fw) * aaStep(0.73 - y, fw);
      let sx = x - w * (0.3 + 0.4 * r.z);
      let scr = aaStep(0.26 - abs(sx), fw) * aaStep(0.17 - abs(y - 1.0), fw);
      occ = max(max(top, legs), scr);
      glow = vec3f(0.45, 0.7, 1.0) * scr * step(0.45, pick) * aaStep(0.23 - abs(sx), fw) * aaStep(0.14 - abs(y - 1.0), fw) * 1.6;
      if (pick > 0.8) { occ = max(occ, personMask(vec2f(x - w * 0.72, y), fw)); }
    } else if (kind == 1u) {
      if (pick < 0.35) {
        // sofa, sometimes with someone on it
        let back = select(0.42, 0.85, abs(x - w * 0.45) > w * 0.26);
        occ = aaStep(w * 0.33 - abs(x - w * 0.45), fw) * aaStep(back - y, fw);
        if (r.z > 0.6) { occ = max(occ, aaStep(0.1 - length(vec2f(x - w * 0.4, (y - 1.05) * 0.85)), fw)); }
      } else if (pick < 0.6) {
        // a tall plant in a pot
        let c2 = vec2f(x - w * 0.7, (y - 1.2) * 0.75);
        let a = atan2(c2.y, c2.x);
        occ = max(aaStep(0.33 + 0.07 * sin(a * 7.0 + r.x * 6.0) - length(c2), fw), aaStep(0.15 - abs(x - w * 0.7), fw) * aaStep(0.42 - y, fw));
      } else if (pick < 0.75) {
        occ = personMask(vec2f(x - w * (0.3 + 0.4 * r.z), y), fw);
      } else {
        // a floor lamp, lit
        let lx = x - w * 0.78;
        occ = aaStep(0.015 - abs(lx), fw) * aaStep(1.45 - y, fw);
        let shade = aaStep(0.16 - abs(lx) - (y - 1.45) * 0.4, fw) * aaStep(y - 1.42, fw) * aaStep(1.68 - y, fw);
        glow = vec3f(1.0, 0.75, 0.45) * shade * 3.0;
        occ = max(occ, shade);
      }
    } else if (kind == 2u) {
      // the bar counter, gold-edged, someone on a stool now and then
      let ctr = aaStep(1.05 - y, fw);
      let edge = aaLine(y - 1.06, 0.018, fw);
      occ = max(ctr, edge);
      glow = vec3f(1.0, 0.7, 0.35) * edge * 1.4;
      if (r.z > 0.4) { occ = max(occ, personMask(vec2f(x - w * (0.25 + 0.5 * r.y), y + 0.25), fw)); }
    } else {
      if (pick < 0.4) {
        // a gondola down the middle of the shop, stocked, its shelf lips catching the light
        let inG = aaStep(min(x - w * 0.14, w * 0.86 - x), fw) * aaStep(1.55 - y, fw);
        let sf = fract(y / 0.38) * 0.38;
        let gd = hashI2(vec2i(i32(floor(x / 0.13)), i32(floor(y / 0.38)) + 71 + i32(r.x * 40.0)));
        let gq = (fract(x / 0.13) - 0.5) * 0.13;
        let goods = aaStep(0.045 - abs(gq), fw) * aaStep(0.1 + 0.16 * gd - sf, fw) * aaStep(sf - 0.035, fw) * step(0.12, gd) * aaStep(y - 0.12, fw);
        let gc = mix(vec3f(0.74, 0.68, 0.58), mix(vec3f(0.72, 0.24, 0.16), vec3f(0.16, 0.42, 0.58), fract(gd * 3.0)), step(0.45, gd)) * (0.6 + 0.5 * fract(gd * 17.0))
          * stockShade(gd, gq, 0.045, sf - 0.035, 0.065 + 0.16 * gd, fw);
        oc = mix(vec3f(0.05, 0.048, 0.045), gc, goods) * oLit;
        oc = mix(oc, lc * 0.4, aaLine(sf - 0.02, 0.012, fw));
        occ = inG;
      } else if (pick < 0.7) {
        // a clothes rail: garments on hangers under a brass bar between two posts
        let inR = aaStep(min(x - w * 0.12, w * 0.88 - x), fw);
        let ry = 1.6;
        let gh = hashI2(vec2i(i32(floor(x / 0.1)), 13 + i32(r.z * 60.0)));
        let gq = (fract(x / 0.1) - 0.5) * 0.1;
        let has = step(0.12, gh) * inR;
        let gar = aaStep(0.043 - abs(gq), fw) * aaStep(ry - 0.07 - y, fw) * aaStep(y - (ry - 0.6 - 0.5 * gh), fw) * has;
        let hook = aaStep(0.005 - abs(gq), fw) * aaStep(ry + 0.03 - y, fw) * aaStep(y - (ry - 0.08), fw) * has;
        let rail = aaLine(y - ry, 0.014, fw) * inR;
        let posts = aaStep(0.018 - min(abs(x - w * 0.12), abs(x - w * 0.88)), fw) * aaStep(ry - y, fw);
        let gk = u32(fract(gh * 7.3) * 5.0);
        var gcol = vec3f(0.07, 0.07, 0.075);                                       // charcoal
        if (gk == 1u) { gcol = vec3f(0.62, 0.58, 0.50); }                         // ivory
        if (gk == 2u) { gcol = vec3f(0.08, 0.30, 0.29); }                         // teal
        if (gk == 3u) { gcol = vec3f(0.42, 0.16, 0.08); }                         // rust
        if (gk == 4u) { gcol = vec3f(0.22, 0.22, 0.16); }                         // olive
        oc = gcol * (0.8 + 0.2 * cos(gq / 0.043 * 3.1)) * oLit;
        oc = mix(oc, vec3f(0.85, 0.62, 0.30) * oLit * 1.6, max(rail, hook));
        oc = mix(oc, vec3f(0.03), posts);
        occ = max(max(gar, rail), max(posts, hook));
      } else {
        // a display table with stock piled on it
        let tq = abs(x - w * 0.42);
        let top = aaStep(w * 0.3 - tq, fw) * aaStep(0.9 - y, fw) * aaStep(y - 0.83, fw);
        let legs = aaStep(0.035 - abs(tq - w * 0.27), fw) * aaStep(0.85 - y, fw);
        let gd = hashI2(vec2i(i32(floor(x / 0.2)), 5 + i32(r.y * 30.0)));
        let gq = (fract(x / 0.2) - 0.5) * 0.2;
        let pile = aaStep(w * 0.28 - tq, fw) * aaStep(0.07 + 0.05 * gd - abs(gq), fw) * aaStep(1.0 + 0.25 * gd - y, fw) * aaStep(y - 0.9, fw) * step(0.15, gd);
        let gc = mix(vec3f(0.74, 0.68, 0.58), mix(vec3f(0.72, 0.24, 0.16), vec3f(0.16, 0.42, 0.58), fract(gd * 3.0)), step(0.45, gd));
        oc = mix(vec3f(0.16, 0.11, 0.07), gc, pile) * oLit;
        occ = max(max(top, legs), pile);
      }
      // someone browsing
      if (r.x > 0.45) {
        let pk = personMask(vec2f(x - w * (0.62 + 0.25 * r.w), y), fw);
        oc = mix(oc, sil * (1.0 + 2.0 * smoothstep(0.0, 1.5, y)), pk);
        occ = max(occ, pk);
      }
    }
    col = mix(col, oc, occ) + glow;
  }
  if (kind == 3u) {
    // the counter on one side, 1 m high: the shopkeeper behind it, its timber front with a gold edge and a light at
    // its toe, its stone top seen from above with the till's screen
    let zC = clamp(zMid - 1.1, 0.95, 2.0);
    let left = r.z < 0.5;
    let cx0 = select(w * 0.55, 0.0, left); let cx1 = select(w, w * 0.45, left);
    let tk = (zC + 0.5) / -rd.z;
    if (tk < tH && r.w > 0.2) {
      let f = rp + rd * tk;
      let pk = personMask(vec2f(f.x - (cx0 + cx1) * 0.5 - 0.15 * (r.y - 0.5), f.y), fw);
      col = mix(col, sil * (1.0 + 2.0 * smoothstep(0.0, 1.5, f.y)), pk);
    }
    let tc = zC / -rd.z;
    if (tc < tH) {
      let f = rp + rd * tc;
      let inC = aaStep(min(f.x - cx0, cx1 - f.x), fw) * aaStep(1.0 - f.y, fw);
      var fc = vec3f(0.16, 0.10, 0.06) * (1.0 - 0.35 * aaLine((fract(f.x / 0.45) - 0.5) * 0.45, 0.01, fw)) * oLit;
      fc += lc * aaLine(f.y - 0.06, 0.02, fw) * 1.2;
      fc = mix(fc, vec3f(0.85, 0.62, 0.30) * oLit * 1.6, aaLine(f.y - 0.97, 0.025, fw));
      col = mix(col, fc, inC);
    }
    if (rd.y < 0.0 && rp.y > 1.0) {
      let tt = (1.0 - rp.y) / rd.y;
      if (tt < tH) {
        let f = rp + rd * tt;
        let zz = -f.z;
        let inT = aaStep(min(zz - zC, zC + 0.42 - zz), fw) * aaStep(min(f.x - cx0, cx1 - f.x), fw);
        let till = aaStep(0.12 - abs(f.x - mix(cx0, cx1, 0.7)), fw) * aaStep(0.08 - abs(zz - zC - 0.22), fw);
        let tcol = mix(vec3f(0.30, 0.28, 0.25) * oLit * 1.3, vec3f(0.3, 0.6, 0.9) * 0.8, till);
        col = mix(col, tcol, inT);
      }
    }
  }
  let zNear = min(0.9, dep * 0.22);
  let tn = zNear / -rd.z;
  if (tn < tH) {
    let f = rp + rd * tn;
    let x = f.x; let y = f.y;
    var occ = 0.0; var glow = vec3f(0.0);
    var oc = sil * 0.6;
    if (kind == 0u && r.x > 0.4) {
      // an office chair back
      let cx = x - w * (0.25 + 0.5 * r.y);
      occ = max(aaStep(0.24 - abs(cx), fw) * aaStep(0.15 - abs(y - 0.85), fw), aaStep(0.025 - abs(cx), fw) * aaStep(0.7 - y, fw));
    } else if (kind == 1u && r.y < 0.3) {
      // big leaves of a plant by the window
      let c2 = vec2f(x - w * 0.12, y - 0.9);
      let a = atan2(c2.y, c2.x);
      occ = aaStep(0.42 * (0.55 + 0.45 * abs(sin(a * 2.5 + r.z * 3.0))) - length(c2), fw);
    } else if (kind == 2u) {
      // red paper lanterns hung across the room
      for (var k = 0; k < 2; k++) {
        let lx = w * (0.28 + 0.44 * f32(k)) + 0.1 * (r.z - 0.5);
        let q = vec2f((x - lx) / 0.17, (y - (ch - 0.55 - 0.12 * f32(k))) / 0.22);
        let lan = aaStep(1.0 - length(q), fw / 0.18);
        let rib = 0.75 + 0.25 * cos(q.y * 9.0);
        glow += vec3f(1.0, 0.28, 0.08) * lan * rib * 2.6;
        occ = max(occ, lan);
        occ = max(occ, aaStep(0.006 - abs(x - lx), fw) * aaStep(y - (ch - 0.4), fw));
      }
    } else if (kind == 3u) {
      // pendant lamps on long cords: dark brass domes, the bulb's light on their rims and a soft halo under them
      let nP = select(2, 3, w > 2.6);
      for (var k = 0; k < nP; k++) {
        let lx = w * (f32(k) + 0.5) / f32(nP) + 0.12 * (r.x - 0.5);
        let yT = ch - 1.35 - 0.3 * fract(r.y * 5.0 + f32(k) * 0.37);
        let dx = x - lx; let dy = y - (yT - 0.17);
        let cord = aaStep(0.005 - abs(dx), fw) * aaStep(y - yT, fw);
        let shade = aaStep(1.0 - length(vec2f(dx, dy) / 0.19), fw / 0.19) * aaStep(dy, fw);
        let rim = aaLine(dy, 0.016, fw) * aaStep(0.19 - abs(dx), fw);
        occ = max(occ, max(cord, shade));
        glow += lc * (rim * 3.5 + exp(-(dx * dx + (dy + 0.06) * (dy + 0.06)) * 30.0) * 0.5 * (1.0 - shade));
      }
      oc = vec3f(0.30, 0.22, 0.12) * oLit * (0.4 + 0.6 * smoothstep(0.0, 0.4, y - (ch - 1.9)));
    }
    col = mix(col, oc, occ) + glow;
  }
  if (kind == 3u) {
    // the window display right behind the glass: a low dark plinth, its lit edge, a few things set out on it
    let td = 0.3 / -rd.z;
    if (td < tH) {
      let f = rp + rd * td;
      let gd = hashI2(vec2i(i32(floor(f.x / 0.5)), 3 + i32(r.w * 70.0)));
      let gq = (fract(f.x / 0.5) - 0.5) * 0.5;
      let plinth = aaStep(0.32 - f.y, fw);
      let item = aaStep(0.09 + 0.06 * gd - abs(gq), fw) * aaStep(0.32 + 0.3 * gd - f.y, fw) * aaStep(f.y - 0.3, fw) * step(0.35, gd);
      let gc = mix(vec3f(0.74, 0.68, 0.58), mix(vec3f(0.72, 0.24, 0.16), vec3f(0.16, 0.42, 0.58), fract(gd * 3.0)), step(0.6, gd));
      var pc = vec3f(0.05, 0.047, 0.044) * oLit + lc * aaLine(f.y - 0.31, 0.012, fw) * 0.9;
      pc = mix(pc, gc * oLit * 1.2, item);
      col = mix(col, pc, max(plinth, item));
    }
  }
  return col;
}

// ================= BUILD-UP: the print edge (G-buffer side; the cut itself is printCut in COMMON) =================
const EDGE_WHITE = vec3f(0.72, 0.96, 1.0);
const EDGE_AMBER = vec3f(0.16, 0.72, 1.0);
const EDGE_RED = vec3f(0.03, 0.20, 0.62);

/** Interleaved gradient noise, a new pattern each frame while TAA is on (it averages the dither away). */
fn printNoise(pix: vec2f) -> f32 {
  if (frame.proj.z < 0.5) { return 0.5; }
  return ign(pix + vec2f(5.588238 * f32(u32(frame.misc.x) % 64u)));
}
/** Screen-space anti-aliased cut: a pixel the front crosses survives with probability equal to how much of it is
 *  printed (d = metres printed below the front, fw = metres per pixel along the print axis). */
fn printDiscard(d: f32, fw: f32, pix: vec2f) -> bool { return saturate(d / fw + 0.5) <= printNoise(pix); }
/** Fraction of the pixel footprint [d - fw/2, d + fw/2] that lies in the band [0, w]. */
fn bandAvg(d: f32, fw: f32, w: f32) -> f32 { return max(0.0, min(d + 0.5 * fw, w) - max(d - 0.5 * fw, 0.0)) / fw; }
/** Average of exp(-x / tau) over the printed part (x >= 0) of the same footprint. */
fn tailAvg(d: f32, fw: f32, tau: f32) -> f32 {
  let a = max(d - 0.5 * fw, 0.0); let b = max(d + 0.5 * fw, 0.0);
  return tau * (exp(-a / tau) - exp(-b / tau)) / fw;
}
/** Radiance of the print edge d metres below the front: a white-hot core, a thin amber line and a short cooling
 *  falloff that reddens as it fades. Box-filtered over the pixel; never thinner than about a pixel, so a district
 *  rising reads as clean lines of light from the command camera. */
fn printEdge(d: f32, fw: f32) -> vec3f {
  let core = bandAvg(d, fw, max(0.014, fw * 0.45));
  let line = bandAvg(d, fw, max(0.045, fw * 1.1));
  return EDGE_WHITE * core * 7.0 + EDGE_AMBER * line * 2.6 + mix(EDGE_AMBER, EDGE_RED, 0.55) * tailAvg(d, fw, 0.06) * 0.7;
}

/** The print edge's light on the finished side of the cut, the cap a cut solid is closed with (see fsPrint), and
 *  the inside of a part where no cap applies (dark). cut = (metres below the front, metres per pixel along the
 *  print axis, front, 1 on a cap); local / world = the shaded point (on a cap: the cap point). */
fn buildFinish(m: ptr<function, Mat>, n: ptr<function, vec3f>, cut: vec4f, front: bool, mtl: u32, stage: u32, inst: Inst, local: vec3f, world: vec3f, px: f32, time: f32) {
  let heat = inst.grow.w;
  let d = cut.x; let fw = cut.y;
  if (cut.w > 0.5) {
    // THE CAP: the layer being laid. Drawn on an inside face deeper than the cut plane, so it carries no albedo
    // (lighting there would be wrong): its sunlit look is folded into the emission, unshadowed (the cap is the top
    // of what is printing). A dark fused skin with fine print tracks, and the print head's pass: a hot line
    // sweeping across the layer, cooling behind it.
    // (black metal with its normal turned away from the eye: no diffuse, no sun, and the ambient specular is
    // horizon-occluded to nothing, so the deferred lighting adds nothing at all)
    *n = normalize(world - frame.cameraPos.xyz);
    (*m).albedo = vec3f(0.0); (*m).rough = 1.0; (*m).metal = 1.0; (*m).ao = 1.0; (*m).bump = vec2f(0.0);
    (*m).id = MAT_GENERIC; (*m).param = 0.0;
    let c = select(local.xz, local.xy, stage == ST_SPAN);
    let vy = abs(normalize(frame.cameraPos.xyz - world).y);
    let pxc = max(px / max(vy, 0.25), 1e-4);                     // metres per pixel on the cap plane
    let pitch = 0.075;
    let tr = mix(0.5 + 0.5 * cos(6.2831853 * c.y / pitch), 0.5, saturate(pxc / pitch * 1.5));
    let u = fract(-(c.x - time * 2.6) / 7.5 + inst.pos.w) * 7.5;  // metres behind the head
    let headCore = bandAvg(u, pxc, max(0.025, pxc * 0.8));
    let headLine = bandAvg(u, pxc, max(0.08, pxc * 1.2));
    let headTail = tailAvg(u, pxc, 0.45);
    let skin = vec3f(0.02, 0.0195, 0.019) * (0.85 + 0.3 * tr);
    let lit = skin * frame.sunColor.rgb * (max(frame.sunDir.y, 0.0) + 0.3);
    let glow = EDGE_RED * 0.006 * (0.6 + 0.8 * tr) + mix(EDGE_RED, EDGE_AMBER, 0.55) * headTail * 0.22 * (0.8 + 0.4 * tr)
      + EDGE_AMBER * headLine * 1.0 + EDGE_WHITE * headCore * 3.0;
    (*m).emis = lit + glow * heat * decU.glow;
    return;
  }
  if (!front) {
    (*m).albedo = vec3f(0.03, 0.03, 0.033); (*m).rough = 0.9; (*m).metal = 0.0; (*m).ao *= 0.45;
    (*m).bump = vec2f(0.0); (*m).id = MAT_GENERIC; (*m).param = 0.0;
    (*m).emis = printEdge(d, fw) * 0.35 * heat * decU.glow;
    return;
  }
  // freshly printed material is darker and duller for a moment, under the glow
  let fresh = exp(-max(d, 0.0) / 0.25) * heat;
  (*m).albedo *= 1.0 - 0.4 * fresh;
  (*m).rough = mix((*m).rough, 0.7, 0.4 * fresh);
  (*m).emis = (*m).emis * (1.0 - 0.8 * fresh) + printEdge(d, fw) * heat * decU.glow;
}

/** The material shader (entry points fs and fsPrint below). capped: BUILD-UP, this pixel is the cap of a cut solid. */
fn shadeDecor(i: V2F, front: bool, capped: bool) -> GBufferOut {
  // Derivatives first (uniform control flow): a tangent frame from the uv layout, and the sign atlas sample.
  let dp1 = dpdx(i.world); let dp2 = dpdy(i.world);
  let duv1 = dpdx(i.uv); let duv2 = dpdy(i.uv);
  let atlas = textureSample(atlasTex, atlasSamp, i.uv);
  let inst = insts[i.idx];
  let mtl = i.mat.x; let stage = i.mat.y;
  let seed = f32(i.mat.w) / 255.0 + inst.pos.w * 7.31;
  var n = normalize(i.normal);
  if (!front) { n = -n; }
  let dp2perp = cross(dp2, n); let dp1perp = cross(n, dp1);
  var T = dp2perp * duv1.x + dp1perp * duv2.x;
  var B = dp2perp * duv1.y + dp1perp * duv2.y;
  let invMax = inverseSqrt(max(max(dot(T, T), dot(B, B)), 1e-12));
  T *= invMax; B *= invMax;
  let viewDist = distance(i.world, frame.cameraPos.xyz);
  let px = max(viewDist / frame.lodCam.w, 1e-4);     // metres per pixel
  let v = normalize(frame.cameraPos.xyz - i.world);
  let h = i.local.y;
  let uv = i.uv;
  let time = decU.time;
  let wet = decU.wetness;
  let power = inst.team.w;
  let lightUp = inst.grow.z;
  let team = inst.team.rgb;

  // ---- facade cell layout: bays and floors (the facade material lays its windows out in them)
  var bay = 2.0; var fh = 3.2;
  if (mtl == M_FACADE) { bay = max(i.par.x / 32.0, 0.25); fh = max(i.par.y / 32.0, 0.5); }
  let cellF = uv / vec2f(bay, fh);
  let cell = floor(cellF);
  let cf = cellF - cell;

  // ---- BUILD-UP: is this point printed yet? (the edge's glow is added at the end, in buildFinish)
  var cut = vec4f(1e4, 1.0, 1e4, 0.0);   // metres printed below the front, metres per pixel along q, front, cap (0/1)
  if (BUILDING) {
    let qf = printCut(stage, mtl, i.local, i.normal.y, uv, inst);
    cut = vec4f(qf.y - qf.x, max(fwidth(qf.x), 1e-5), qf.y, select(0.0, 1.0, capped));
    if (stage == ST_FRAME || (!capped && printDiscard(cut.x, cut.y, i.pos.xy))) { discard; }
  }

  // ---- shared detail fields
  let pm = i.rest + vec3f(inst.pos.w * 37.0, inst.pos.w * 11.0, inst.pos.w * 53.0);
  let nBig = noised3(pm * 0.45).x;
  let nMid = noised3(pm * 2.3 + 4.1).x;
  let fineW = 1.0 - smoothstep(0.004, 0.02, px);
  let nFine = noised3(pm * 13.0 + 1.7).x * fineW;
  // rain and dirt run down vertical faces: noise stretched along the fall line
  let wallness = 1.0 - abs(n.y);
  let streakN = noised3(vec3f(pm.x * 5.5, pm.y * 0.33, pm.z * 5.5)).x;
  let streak = smoothstep(0.1, 0.75, streakN) * wallness;
  let crev = 1.0 - i.colour.a;                         // baked occlusion doubles as "where dirt gathers"
  // chips along the chamfers: noise in a rotated frame so it never lines up with the panel grid
  let pr = ROT3 * pm;
  let wearN = noised3(pr * 4.0 + 9.0).x * 0.55 + noised3(pr * 17.0).x * 0.3 * fineW + noised3(pr * 41.0).x * 0.15 * fineW;
  let wear = smoothstep(0.55, 0.95, i.edge) * smoothstep(0.05, 0.45, wearN);

  var m: Mat;
  var minR = 0.0;                                       // satin metal walls stay satin in the rain (see weather)
  var minRAll = 0.0;                                    // ... and whatever must stay satin facing any way
  m.albedo = i.colour.rgb; m.rough = 0.5; m.metal = 0.0; m.emis = vec3f(0.0); m.ao = i.colour.a; m.bump = vec2f(0.0);
  m.id = MAT_GENERIC; m.param = 0.0;

  switch (mtl) {
    case M_IVORY: {
      // satin bone-ceramic plate: panels with a raised field, recessed joints, flush fasteners, the odd louvred vent, dirt run-off, splash grime at the foot, chipped edges
      let cs = vec2f(1.2, 1.5);
      let ps = panelSeams(uv, cs, 0.007, px);
      let pid = vec2i(floor(uv / cs)) + vec2i(i32(inst.pos.w * 97.0), 3);
      let ph = hashI2(pid);
      let fq = (fract(uv / cs) - 0.5) * cs;                                           // metres from the panel's centre
      let inset = min(cs.x * 0.5 - abs(fq.x), cs.y * 0.5 - abs(fq.y));               // metres in from its edge
      let detW = 1.0 - smoothstep(0.006, 0.02, px);
      let field = aaLine(inset - 0.075, 0.005, px) * detW;                            // the raised field's bevel
      var c = i.colour.rgb * (0.93 + 0.05 * ph + 0.07 * nBig + 0.04 * nMid);
      c *= 1.0 - 0.05 * aaStep(inset - 0.075, px) * (ph - 0.5);                      // fields lacquered a shade apart
      // louvred vent low in the odd panel
      let vent = step(0.9, ph) * aaStep(cs.x * 0.3 - abs(fq.x), px) * aaStep(fq.y + cs.y * 0.38, px) * aaStep(-0.14 - fq.y, px) * detW;
      let slat = fract(fq.y / 0.055);
      c = mix(c, c * vec3f(0.80, 0.74, 0.62), streak * 0.42 + crev * 0.55);           // warm grime
      c = mix(c, c * vec3f(0.62, 0.60, 0.56), smoothstep(0.25, 0.8, nMid) * 0.10);
      // splash and dirt where it meets the ground
      let foot = (1.0 - smoothstep(0.0, 1.1 + 0.4 * nMid, h)) * wallness;
      c = mix(c, c * vec3f(0.45, 0.42, 0.38), foot * 0.6);
      c *= 1.0 - 0.75 * ps.x;
      c *= 1.0 - 0.25 * field;
      let fz = fasteners(uv, cs, 0.07, 0.013, px);
      c = mix(c, vec3f(0.30, 0.26, 0.20), fz * 0.8);
      c = mix(c, vec3f(0.025, 0.024, 0.024), vent * smoothstep(0.45, 0.7, slat));
      c = mix(c, vec3f(0.085, 0.082, 0.08), wear * 0.75);                            // lacquer chipped to the metal
      m.albedo = c;
      m.rough = 0.36 + 0.10 * nMid + 0.12 * streak + 0.2 * wear + 0.06 * nFine + 0.25 * foot;
      m.metal = wear * 0.7;
      m.bump = ps.yz * 0.55 + vec2f(nFine) * 0.02 + vec2f(0.0, (0.5 - slat) * 0.9) * vent;
      m.ao *= (1.0 - 0.5 * ps.x) * (1.0 - 0.3 * field) * (1.0 - 0.4 * vent);
      m.id = MAT_ARMOR;
    }
    case M_GUNMETAL, M_STEEL: {
      let ps = panelSeams(uv, vec2f(1.2, 0.8), 0.005, px);
      let pid = hashI2(vec2i(floor(uv / vec2f(1.2, 0.8))) + vec2i(i32(inst.pos.w * 151.0), 29));
      // fine hairline brushing, only where a pixel can hold it
      let hair = noised3(vec3f(pm.x * 2.0, pm.y * 110.0, pm.z * 2.0)).x * (1.0 - smoothstep(0.002, 0.008, px));
      // dark steel: a metal's albedo is its reflectance, so lift the authored (paint-like) colour to a plausible F0
      var c = i.colour.rgb * 4.0 * (0.88 + 0.12 * pid + 0.12 * nBig + 0.04 * hair);
      c = mix(c, c * vec3f(0.55, 0.50, 0.46), streak * 0.5 + crev * 0.5);
      c *= 1.0 - 0.7 * ps.x;
      c = mix(c, vec3f(0.42, 0.41, 0.40), wear * 0.8);                                // edges polished bright by handling
      let fz = fasteners(uv, vec2f(1.2, 0.8), 0.06, 0.011, px);
      c = mix(c, c * 1.9 + 0.02, fz * 0.7);
      m.albedo = c;
      m.rough = 0.56 + 0.06 * pid + 0.08 * nMid + 0.04 * hair - 0.18 * wear + 0.06 * streak;
      m.metal = 0.85;
      m.bump = ps.yz * 0.5;
      minR = 0.48;
      m.ao *= 1.0 - 0.5 * ps.x;
      m.id = MAT_METAL;
      if (mtl == M_STEEL) {
        // bare frame steel in grey primer, with the site's work lamps strung along it
        m.albedo = c * vec3f(0.25, 0.235, 0.225); m.metal = 0.35; m.rough = 0.7;
        let lamp = aaStep(0.06 - length(vec2f((fract(uv.x / 2.4 + seed) - 0.5) * 2.4, uv.y - 0.12)), px);
        m.emis = AMBER * 6.0 * lamp * inst.grow.w;
      }
    }
    case M_GOLD: {
      let brush = noised3(vec3f(uv.x * 26.0, uv.y * 1.5, seed * 7.0)).x * fineW;
      var c = i.colour.rgb * (0.94 + 0.08 * nMid + 0.03 * brush);
      c = mix(c, c * vec3f(0.50, 0.40, 0.30), crev * 0.6 + streak * 0.25);            // tarnish in the recesses
      c = mix(c, c * 1.25, wear * 0.5);
      m.albedo = c; m.metal = 1.0;
      m.rough = 0.30 + 0.08 * nMid + 0.03 * brush + 0.15 * crev;
      m.bump = vec2f(brush * 0.04, 0.0);
      m.id = MAT_METAL;
    }
    case M_ROOF: {
      // glazed half-round tiles in the team colour (kit.ts, "Roof tiles"): caps in columns down the slope, concave
      // pans between them, courses lapping every 0.42 m. part (par.w): 0 painted field of the coarse levels, 0.5 the
      // pans under geometric caps, 1 a cap, 0.78 an end tile at the eave.
      let part = i.par.w / 255.0;
      let P = 0.34; let rowL = 0.42; let rc = 0.066;
      let lodT = 1.0 - smoothstep(0.02, 0.09, px);                                   // tile detail melts into a sheen
      let row = floor(uv.y / rowL); let rf = fract(uv.y / rowL);
      let ci = floor(uv.x / P); let xm = (fract(uv.x / P) - 0.5) * P;                // metres from the column's cap axis
      let tid = vec2i(i32(ci), i32(row)) + vec2i(i32(inst.pos.w * 733.0), 5);
      let th = mix(0.5, hashI2(tid), lodT); let th2 = mix(0.5, hashI2(tid + vec2i(41, 17)), lodT);
      // each tile fired a little differently: value, and a drift between blue-green and yellow-green
      var base = team * (0.78 + 0.30 * th) * mix(vec3f(0.94, 1.04, 1.0), vec3f(1.06, 0.97, 0.9), th2);
      base *= 0.92 + 0.12 * nBig;
      var shade = 1.0; var bump = vec2f(0.0); var rough = 0.16 + 0.12 * th2; var gr = 0.0; var metal = 0.0;
      // rain grime: streaks running down the valleys, heavier towards the eave
      let gN = noised3(vec3f(uv.x * 2.6, uv.y * 0.45, seed * 17.0)).x;
      if (part > 0.7 && part < 0.9) {
        // end tile: a gold ring and the slashed sun pressed into its face
        let rr = length(uv);
        let g = max(aaLine(rr - 0.062, 0.007, px), aaStep(0.028 - rr, px) * (1.0 - aaLine(dot(uv, vec2f(0.7071, 0.7071)), 0.006, px)));
        base = mix(base * 0.85, CHROME, g * lodT);
        metal = g * lodT; rough = mix(rough, 0.32, g);
        shade = 1.0 - 0.3 * smoothstep(0.05, 0.085, rr);
        gr = 0.25 + 0.3 * smoothstep(0.2, 0.8, gN);
      } else if (part > 0.55 && part < 0.7) {
        // the coarser level's row of end tiles, painted on one band along the eave (kit.ts tileEaveBand): a disc at
        // every column with its gold ring and the sun, the gaps between them in the eave's shadow
        let q = vec2f(xm, uv.y);
        let rr = length(q);
        let disc = aaStep(rc * 1.28 - rr, px);
        let g = max(aaLine(rr - 0.062, 0.007, px), aaStep(0.028 - rr, px) * (1.0 - aaLine(dot(q, vec2f(0.7071, 0.7071)), 0.006, px))) * disc;
        base = mix(base * 0.85, CHROME, g * lodT);
        metal = g * lodT; rough = mix(rough, 0.32, g);
        shade = mix(0.1, 1.0 - 0.3 * smoothstep(0.05, 0.085, rr), mix(0.6, disc, lodT));
        gr = 0.25 + 0.3 * smoothstep(0.2, 0.8, gN);
      } else if (part > 0.9) {
        // a cap: the geometry rounds it; here the joint where each course's cap tile laps over the next one down
        let lip = 1.0 - smoothstep(0.0, 0.045, rf);
        shade = 1.0 - 0.5 * aaLine(rf * rowL - 0.003, 0.005, px) * lodT - 0.18 * smoothstep(0.86, 1.0, rf) * lodT;
        bump = vec2f(0.0, (0.12 - 0.9 * lip) * lodT);
        gr = (0.35 * (1.0 - smoothstep(0.0, 0.2, rf)) + 0.2 * smoothstep(0.3, 0.8, gN)) * lodT;
      } else {
        // pans, concave between the caps; on the coarse field the caps are painted in too
        let ax = abs(xm);
        let painted = 1.0 - step(0.25, part);
        // (a painted cap is drawn a little wider than the real one: seen from above, a half-round's flanks and the
        // shadow it throws widen it)
        let rcP = rc * mix(1.0, 1.15, painted);
        let pt = saturate((ax - rcP) / (P * 0.5 - rcP));
        bump.x = sign(xm) * (1.0 - pt) * 0.75;
        shade = (0.8 + 0.2 * pt) * mix(1.0, 0.62, painted);                          // painted pans: in the caps' shade
        shade *= 1.0 - mix(0.55, 0.7, painted) * exp(-max(ax - rcP, 0.0) / mix(0.022, 0.03, painted));   // contact shadow along each cap
        var lap = 0.5;
        if (painted > 0.5 && ax < rcP) {
          // a painted cap: round (darker flanks, a broad sheen on its crown), its course joint a fine line
          let s = clamp(xm / rcP, -0.97, 0.97);
          bump.x = s / sqrt(1.0 - s * s) * 0.32;
          shade = 1.3 - 0.55 * s * s;
          lap = 0.25;
        }
        // the lap: the course above overhangs this one, its lip throwing a shadow line
        shade *= 1.0 - lap * smoothstep(0.80, 1.0, rf);
        bump.y = mix(0.18, -0.9, 1.0 - smoothstep(0.0, 0.05, rf));
        bump *= lodT;
        shade = mix(0.86, shade, lodT);
        // dirt and the odd tuft of moss settle in the pans, worst low on the roof
        let valley = 1.0 - smoothstep(0.0, 0.08, abs(ax - P * 0.5) + 0.02);
        gr = smoothstep(0.05, 0.7, gN) * (0.35 + 0.5 * valley) + 0.4 * exp(-uv.y * 0.9) * (0.6 + 0.4 * gN);
        gr = mix(0.25, gr, lodT);
      }
      var c = base * shade;
      // the painted field stands in for caps that shade each other and the pans: as dark, on average, as the real
      // ones (measured either side of the hand-over, lodA/lodB in the demo)
      c *= select(1.0, 0.8, part < 0.25);
      c = mix(c, c * vec3f(0.36, 0.36, 0.30) + vec3f(0.012, 0.014, 0.008), saturate(gr) * 0.65 + crev * 0.3);
      c = mix(c, vec3f(0.07, 0.065, 0.06), wear * 0.5);
      m.albedo = c;
      m.metal = metal;
      m.rough = rough + 0.4 * saturate(gr) + 0.12 * (1.0 - lodT);
      // the rain film runs off the round caps: they keep a satin glaze, so a neon sign across the street smears into
      // a soft sheen on them instead of a ruled line down every column
      minRAll = select(0.1, 0.25, part > 0.55 || (part < 0.25 && abs(xm) < rc * 1.15));
      m.bump = bump;
      m.ao *= mix(1.0, shade, 0.6);
      m.id = MAT_ARMOR;
    }
    case M_EMIT: {
      let c = mix(i.colour.rgb, team / max(max(team.r, max(team.g, team.b)), 0.05), i.par.z / 255.0);
      let e0 = 0.55 + 0.3 * fract(seed * 3.7);
      let on = power * strike((lightUp - e0) / (0.98 - e0), seed, time);
      let life = mix(1.0, neonLife(fract(seed * 5.3), time), step(0.5, i.par.y));
      m.albedo = c * 0.08;
      var paper = 1.0;
      if (i.par.w > 127.0) {
        // a paper lantern (lathe uv.y runs down its profile): bamboo ribs, the paper glowing brightest at its waist
        let rib = aaLine((fract(uv.y / 0.045) - 0.5) * 0.045, 0.004, px);
        let waist = 1.0 - abs(uv.y / max(i.par.w / 255.0 * 0.52, 0.1) - 0.5) * 1.2;
        paper = (0.55 + 0.6 * saturate(waist)) * (1.0 - 0.5 * rib);
        m.albedo = mix(c * 0.08, vec3f(0.05, 0.03, 0.02), rib);
      }
      m.emis = c * (i.par.x / 16.0) * on * life * decU.glow * paper;
      m.rough = 0.25;
      m.id = MAT_EMISSIVE;
    }
    case M_FACADE: {
      let style = u32(i.par.z + 0.5);
      // wall: gunmetal cladding panels, one per bay and floor
      // fine hairline brushing, only where a pixel can hold it; the panels a shade apart, satin, never mirror-wet
      let hair = noised3(vec3f(pm.x * 2.0, pm.y * 110.0, pm.z * 2.0)).x * (1.0 - smoothstep(0.002, 0.008, px));
      let ph = hashI2(vec2i(cell) + vec2i(57, i32(inst.pos.w * 331.0)));
      var wall = i.colour.rgb * 4.0 * (0.84 + 0.22 * ph + 0.10 * nBig + 0.04 * hair);
      wall = mix(wall, wall * vec3f(0.55, 0.50, 0.45), streak * 0.55);
      var rough = 0.58 + 0.1 * ph + 0.04 * hair + 0.06 * streak;
      var metal = 0.85;
      var bump = vec2f(0.0);
      var ao = 1.0;
      var emis = vec3f(0.0);
      let ex = min(cf.x, 1.0 - cf.x) * bay; let ey = min(cf.y, 1.0 - cf.y) * fh;
      let seam = max(aaLine(ex, 0.006, px), aaLine(ey, 0.006, px));
      wall *= 1.0 - 0.7 * seam; ao *= 1.0 - 0.4 * seam;
      // window opening (fractions of the bay and the floor)
      var w0 = vec2f(0.17, 0.30); var w1 = vec2f(0.83, 0.84);
      var panes = vec2f(2.0, 2.0);
      var litFrac = 0.56;
      if (style == 1u) { w0 = vec2f(0.0, 0.33); w1 = vec2f(1.0, 0.80); panes = vec2f(3.0, 1.0); litFrac = 0.6; }    // ribbon glazing
      if (style == 2u) { w0 = vec2f(0.20, 0.14); w1 = vec2f(0.80, 0.90); panes = vec2f(3.0, 5.0); litFrac = 0.66; }   // lattice screen
      if (style == 3u) { w0 = vec2f(0.03, 0.0); w1 = vec2f(0.97, 0.70); panes = vec2f(3.0, 1.0); litFrac = 0.93; }   // shopfront
      let wp = (cf - w0) / (w1 - w0);
      let ws = (w1 - w0) * vec2f(bay, fh);                                 // window size in metres
      let wd = min(min(wp.x, 1.0 - wp.x) * ws.x, min(wp.y, 1.0 - wp.y) * ws.y);   // metres inside the opening
      let inWin = aaStep(wd, px);
      // reveal: the opening is recessed, its head and jambs in shadow
      let rim = 1.0 - smoothstep(0.0, 0.08, abs(wd));
      ao *= 1.0 - 0.45 * rim * (1.0 - inWin);
      // sill: a gold fillet under every opening, and a shadow gap at each floor line
      let sillD = (w0.y - cf.y) * fh;
      let sill = 0.55 * aaLine(sillD - 0.03, 0.018, px) * aaStep(min(wp.x, 1.0 - wp.x) * ws.x + 0.05, px);
      wall = mix(wall, CHROME, sill * 0.9); rough = mix(rough, 0.3, sill); metal = mix(metal, 1.0, sill);
      let gap = aaLine(cf.y * fh - 0.03, 0.014, px);
      wall *= 1.0 - 0.8 * gap; ao *= 1.0 - 0.5 * gap;
      if (style == 1u) {
        // darker spandrel panel between the ribbons
        let band = aaStep(w0.y - 0.04 - cf.y, px / fh) * aaStep(cf.y - 0.06, px / fh);
        wall *= 1.0 - 0.3 * band;
      }
      // glazing bars and frame
      let pq = wp * panes; let pfr = abs(fract(pq + 0.5) - 0.5) / panes * ws;
      let bw = select(0.024, 0.014, style == 2u);
      var bar = max(aaLine(pfr.x, bw, px), aaLine(pfr.y, bw, px)) * inWin;
      if (style == 3u) { bar = max(bar, aaLine((wp.y - 0.8) * ws.y, 0.03, px) * inWin); }      // shopfront transom
      let frameW = (1.0 - smoothstep(0.035, 0.05, wd)) * inWin;
      // the room behind the glass (interior mapping, see roomView). Every floor has a tenant (offices, homes, a bar,
      // a shop) that sets its light, walls and furniture; every room its own hashes for layout, warmth, dressing and
      // whether anyone is home.
      let room = vec2i(cell) + vec2i(i32(inst.pos.w * 541.0) + i32(i.mat.w) * 7, 13);
      let r1 = hashI2(room); let r2 = hashI2(room + vec2i(17, 3)); let r3 = hashI2(room + vec2i(5, 41)); let r4 = hashI2(room + vec2i(29, 11));
      let r5 = hashI2(room + vec2i(61, 23)); let r6 = hashI2(room + vec2i(7, 83)); let r7 = hashI2(room + vec2i(37, 59));
      let street = style == 3u;
      let floorI = i32(floor(h / fh - cf.y + 0.5));
      let ten = hashI2(vec2i(floorI * 3 + i32(i.mat.w), i32(inst.pos.w * 977.0) + 71));
      var kind = 3u;
      if (ten < 0.42) { kind = 1u; } else if (ten < 0.72) { kind = 0u; } else if (ten < 0.86) { kind = 2u; }
      if (street) { kind = select(3u, 2u, r4 < 0.35); }
      if (style == 2u) { kind = 1u; }
      let company = i.par.w > 0.5;
      if (company && !street) { kind = select(0u, 1u, ten > 0.93); }
      // how much of each floor burns: an office floor working late is lit end to end while the next one is dark,
      // homes are patchier; a few street bays have their shutters down
      let fl = hashI2(vec2i(floorI * 7 + 3, i32(inst.pos.w * 613.0) + i32(i.mat.w)));
      let litP = select(clamp(litFrac * select(1.0, 0.8, kind == 0u) + (fl - 0.5) * select(0.5, 0.9, kind == 0u), 0.06, 0.97), litFrac, street);
      let floorN = (h - cf.y * fh) / max(inst.rot.z, 1.0);
      let wave = lightUp * 1.9 - 0.15 - floorN - 0.22 * r2;                 // floors switch on from the ground up
      let litRoom = step(r1, litP) * strike(wave * 3.0, r3, time) * power;
      var roomCol = mix(vec3f(1.0, 0.46, 0.16), vec3f(1.0, 0.70, 0.42), r2 * r2);
      if (kind == 0u) { roomCol = select(vec3f(1.0, 0.78, 0.56), vec3f(0.70, 0.78, 0.9), r2 > 0.72); }
      if (kind == 2u) { roomCol = mix(vec3f(1.0, 0.42, 0.14), vec3f(1.0, 0.32, 0.26), step(0.8, r2)); }
      if (kind == 3u) { roomCol = mix(vec3f(1.0, 0.60, 0.30), vec3f(1.0, 0.74, 0.50), r2); }
      if (r3 > 0.95 && !street) { roomCol = mix(team / max(luma(team), 0.05) * 0.5, vec3f(0.95, 0.25, 0.6), step(0.975, r3)); }
      if (company && kind == 0u) { roomCol = mix(vec3f(0.62, 0.80, 1.0), vec3f(1.0, 0.80, 0.56), step(0.74, r2)); }
      let warm = roomCol;
      // every room its own depth, its own light (one lamp in the gloom .. every light on) and its dressing: paper
      // screens, blinds part-way down, or curtains drawn in from the sides; shop windows stay open
      let depth = select(mix(2.3, 6.4, r7), mix(4.5, 6.5, r4), street);
      let lv = select(r6, mix(0.6, 1.0, r6), street);
      let bright = select(mix(0.45, 1.6, r5), 0.62, street);
      let dressing = select(fract(r2 * 13.7 + r3 * 3.1), 0.7, street);
      let shoji = style == 2u || (kind == 1u && dressing > 0.86);
      let blinds = !shoji && dressing < 0.34;
      let curt = !shoji && !blinds && dressing < 0.6;
      let bh = 0.2 + 0.7 * r3; let cwid = 0.14 + 0.24 * r4;
      // from afar a room is its average: what the dressing lets through, dimmer when deep or gloomy
      var dressAvg = 1.0;
      if (shoji) { dressAvg = 0.8; } else if (blinds) { dressAvg = 1.0 - 0.6 * bh; } else if (curt) { dressAvg = 1.0 - cwid; }
      let farW = farWin(px);
      var interior = roomCol * 0.36 * dressAvg * mix(0.55, 1.15, lv) * mix(1.15, 0.85, r7);
      if (inWin > 0.0 && litRoom > 0.0 && farW < 0.999) {
        let vt = vec3f(dot(v, T), dot(v, B), max(dot(v, n), 0.04));
        let ceil = fh - 0.3;
        let rp = vec3f(cf.x * bay, min(cf.y * fh, ceil - 0.01), 0.0);
        var iv = roomView(rp, -vt, bay, ceil, depth, kind, vec4f(r1, r2, r3, r4), roomCol, max(px * 1.3, 0.004), time, lv);
        if (shoji) {
          // backlit paper, brighter towards the lamp, someone's shadow on it now and then
          let lampD = length((wp - vec2f(0.3 + 0.4 * r3, 0.55)) * vec2f(1.0, 1.4));
          let who = 1.0 - 0.6 * personMask(vec2f((wp.x - 0.25 - 0.5 * r1) * ws.x, wp.y * ws.y * 1.1 + 0.1), 0.06) * step(0.55, r4);
          iv = roomCol * (0.3 + 0.6 * exp(-lampD * lampD * 4.0)) * (0.9 + 0.1 * nMid) * who;
        } else if (blinds) {
          let inB = aaStep(wp.y - (1.0 - bh), px / ws.y);
          let sl = 0.5 + 0.5 * sin(wp.y * ws.y * 80.0);
          let slat = mix(0.65, smoothstep(0.15, 0.85, sl), 1.0 - smoothstep(0.004, 0.012, px));
          iv = mix(iv, roomCol * (0.2 + 0.3 * slat), inB * 0.92);
        } else if (curt) {
          let inC = aaStep(cwid - min(wp.x, 1.0 - wp.x), px / ws.x);
          let fold = 0.7 + 0.3 * sin(wp.x * ws.x * 26.0 + r1 * 6.0);
          iv = mix(iv, mix(roomCol, vec3f(1.0, 0.92, 0.84), 0.25) * 0.45 * fold, inC * 0.95);
        }
        interior = mix(iv, interior, farW);
      }
      // street bays: every other one an entrance, a pair of glazed doors in a heavy frame with brass pulls and kick
      // plates (the shopfront's mullions stop at them); a shop that is shut has its shutter down
      var pull = 0.0; var kick = 0.0; var shut = 0.0; var slatF = 0.0;
      if (street) {
        let wx = wp.x * ws.x; let wy = wp.y * ws.y;
        if (hashI2(vec2i(cell) + vec2i(i32(inst.pos.w * 211.0) + i32(i.mat.w) * 5, 91)) < 0.5) {
          let lw = min(0.62, ws.x * 0.24);
          let dx = abs(wx - ws.x * 0.5);
          let dh = ws.y * 0.8;
          let inD = aaStep(lw - dx, px) * aaStep(dh - wy, px) * inWin;
          bar *= 1.0 - inD;
          let fr = max(max(aaStep(0.075 - abs(dx - lw), px), aaStep(0.045 - dx, px)), aaStep(0.08 - abs(wy - dh), px));
          bar = max(bar, fr * aaStep(lw + 0.075 - dx, px) * aaStep(dh + 0.08 - wy, px) * inWin);
          kick = aaStep(0.26 - wy, px) * inD;
          pull = aaStep(0.017 - abs(dx - 0.12), px) * aaStep(0.36 - abs(wy - 1.12), px) * inD;
        }
        if (r1 >= litFrac) {
          shut = aaStep(wp.y - (0.04 + 0.45 * r3), px / ws.y) * inWin;
          slatF = fract(wy / 0.085);
        }
      }
      let glassLit = interior * litRoom * bright * decU.glow;
      // unlit rooms: a faint glow from deeper inside, the odd screen flickering blue
      let tv = step(r4, 0.1) * (0.6 + 0.4 * sin(time * 9.0 + r1 * 30.0) * sin(time * 3.1 + r2 * 9.0));
      let dim = (roomCol * 0.025 + vec3f(0.15, 0.3, 0.7) * 0.05 * tv) * (1.0 - litRoom) * power * step(0.5, lightUp);
      // compose: glass, bars and frame over the wall
      var c = wall;
      let glassAlb = vec3f(0.016, 0.019, 0.024);
      c = mix(c, glassAlb, inWin);
      rough = mix(rough, 0.05 + 0.05 * nMid, inWin); metal = mix(metal, 0.0, inWin);
      emis = (glassLit + dim) * inWin;
      let barCol = select(vec3f(0.045, 0.045, 0.048), vec3f(0.035, 0.03, 0.028), style == 2u);
      let barM = max(bar, frameW);
      c = mix(c, barCol, barM); rough = mix(rough, 0.42, barM); metal = mix(metal, 0.85, barM);
      emis *= 1.0 - barM;
      // the doors' kick plates and brass pulls, and the shutter of a shop that is shut: ribbed steel, rain-streaked
      c = mix(c, vec3f(0.19, 0.19, 0.2) * (0.9 + 0.2 * nMid), kick); rough = mix(rough, 0.5, kick); metal = mix(metal, 0.9, kick);
      c = mix(c, CHROME, pull); rough = mix(rough, 0.28, pull); metal = mix(metal, 1.0, pull);
      let rib = mix(0.75, 0.55 + 0.45 * smoothstep(0.1, 0.9, slatF), 1.0 - smoothstep(0.004, 0.012, px));
      c = mix(c, vec3f(0.09, 0.09, 0.095) * rib * (1.0 - 0.35 * streak), shut); rough = mix(rough, 0.55, shut); metal = mix(metal, 0.7, shut);
      emis *= (1.0 - kick) * (1.0 - pull) * (1.0 - shut);
      bump += vec2f(0.0, (0.5 - slatF) * 0.8) * shut;
      minR = 0.48 * (1.0 - inWin);
      // light spilling from a lit window onto its sill and the wall just below it
      let spill = litRoom * exp(-max(sillD, 0.0) * 6.0) * step(0.0, sillD) * aaStep(min(wp.x, 1.0 - wp.x) * ws.x, px) * 0.12;
      emis += warm * spill * (1.0 - inWin) * decU.glow;
      // grime below the sills
      let drip = (1.0 - smoothstep(0.0, 0.6, sillD)) * step(0.0, sillD) * smoothstep(0.0, 0.7, streakN + 0.3);
      c = mix(c, c * vec3f(0.5, 0.46, 0.42), drip * 0.5 * (1.0 - inWin));
      bump += vec2f(0.0, -1.0) * rim * (1.0 - inWin) * 0.35 * sign(0.5 - wp.y);
      m.albedo = c; m.rough = rough; m.metal = metal; m.emis = emis; m.ao *= ao; m.bump = bump;
      m.id = MAT_METAL;
    }
    case M_SIGN: {
      // glyph atlas: r = solid letter, g = tube outline, b = soft halo
      let style = u32(i.par.y + 0.5);
      let hue = mix(i.colour.rgb, team / max(max(team.r, max(team.g, team.b)), 0.05), i.par.z / 255.0);
      // each sign strikes at its own moment in the last stretch of the light-up, and is fully on at the end
      let f0 = 0.72 + 0.16 * fract(seed * 2.9);
      let s0 = (lightUp - f0) / (0.98 - f0);
      let on = power * strike(s0, fract(seed * 1.7), time) * neonLife(fract(seed * 5.3), time);
      // one letter in a while has a tired starter
      let letter = floor(i.rest.y * 0.9 + i.rest.x * 0.7 + i.rest.z * 0.7);
      let tired = step(0.93, hashI2(vec2i(i32(letter), i32(seed * 421.0))));
      let stut = mix(1.0, 0.35 + 0.65 * step(0.4, hashI2(vec2i(i32(floor(time * 9.0)), i32(letter) + 77))), tired);
      let strength = i.par.x / 16.0 * decU.glow;
      var e = vec3f(0.0);
      var alb = vec3f(0.012, 0.012, 0.014);
      if (style == 2u) {
        // a line of the departure board: columns in their own colours (time, destination, crew, status), each line
        // re-flapped now and then, with the seam of the split flaps across the letters
        let row = i.par.w;
        let cu = fract(uv.x * 2.0);
        let hs = hashI2(vec2i(i32(row), 91));
        let period = 9.0 + 7.0 * hs;
        let tt = fract(time / period + hs * 3.7) * period;
        let col0 = floor(cu * 26.0) / 26.0;
        let flap = step(tt, 0.5 + col0 * 0.9) * step(col0 * 0.9, tt);
        var ink = vec3f(0.86, 0.92, 0.95);
        if (row < 0.5) { ink = vec3f(0.50, 0.91, 1.0); }
        else if (cu < 0.14) { ink = vec3f(1.0, 0.95, 0.86); }
        else if (cu > 0.76) { ink = select(select(vec3f(0.50, 0.91, 1.0), vec3f(1.0, 0.31, 0.64), fract(row * 0.37) > 0.62), vec3f(0.80, 0.84, 0.88), fract(row * 0.61) > 0.7); }
        let glyph = atlas.r * mix(1.0, 0.25 + 0.75 * step(0.5, fract(time * 23.0 + col0 * 9.0)), flap);
        e = ink * (glyph * 1.0 + atlas.b * 0.05) * strength;
        let vRow = fract(uv.y * 32.0);
        let seam = aaLine((vRow - 0.5) * 0.52, 0.006, px);
        e *= 1.0 - 0.75 * seam;
        alb = mix(vec3f(0.016, 0.018, 0.022), ink * 0.3, atlas.r) * (1.0 - 0.6 * seam);
        alb *= 0.8 + 0.4 * step(0.04, abs(fract(cu * 52.0) - 0.5) * 2.0 * 0.5);
      } else if (style == 0u) {
        // neon tube on a dark board: hot pale core, saturated body, halo on the board
        let tube = atlas.g; let core = smoothstep(0.55, 1.0, atlas.g);
        let satH = max(hue.r, max(hue.g, hue.b)) - min(hue.r, min(hue.g, hue.b));
        e = (hue * tube * 1.0 + mix(hue, vec3f(1.0), 0.4) * core * 0.8 + hue * atlas.b * 0.14) * strength * mix(0.55, 1.0, saturate(satH * 1.6));
        alb = mix(alb, hue * 0.25, tube);
      } else {
        // lightbox: solid lit letters
        e = (hue * atlas.r + mix(hue, vec3f(1.0), 0.5) * smoothstep(0.6, 1.0, atlas.r) * 0.35 + hue * atlas.b * 0.10) * strength * 0.8;
        alb = mix(alb, hue * 0.3, atlas.r);
      }
      m.albedo = alb * (0.8 + 0.3 * nMid);
      m.emis = e * on * stut;
      m.rough = 0.46 + 0.2 * streak;                // satin acrylic face: no mirror hot-spot from its own spill light
      m.metal = 0.0;
      m.id = MAT_GLASS;
    }
    case M_GLASS: {
      // a skybridge's glazing: dark glass onto a lit walkway, a strip of ceiling light along its top, light pooled on
      // its floor, someone crossing now and then, mullions every 1.25 m
      let mx = (fract(uv.x / 1.25 + 0.5) - 0.5) * 1.25;
      let mull = aaLine(mx, 0.025, px);
      let hs = h21(vec2f(floor(uv.x / 1.25), seed * 31.0));
      let on = power * strike((lightUp - 0.6) * 6.0, fract(seed), time);
      let strip = aaLine(uv.y - 2.42, 0.06, px);
      let inside = mix(0.1, 0.4, smoothstep(0.2, 2.4, uv.y)) + aaLine(uv.y - 0.1, 0.07, px) * 0.35;
      var e = mix(vec3f(1.0, 0.64, 0.30), AMBER, 0.35) * (strip * 2.4 + inside * 0.6);
      e *= 1.0 - 0.9 * personMask(vec2f(mx - (hs - 0.5) * 0.6, uv.y - 0.05), max(px, 0.01)) * step(0.7, hs);
      m.albedo = mix(vec3f(0.02, 0.024, 0.03), vec3f(0.05), mull);
      m.emis = e * (1.0 - mull) * on * decU.glow * (0.75 + 0.25 * hs);
      m.rough = mix(0.06, 0.4, mull); m.metal = mull * 0.8;
      m.id = MAT_GLASS;
    }
    case M_SLATE: {
      // the paving's own honed slate, in big dressed blocks
      let ps = panelSeams(uv, vec2f(2.4, 0.9), 0.008, px);
      var c = i.colour.rgb * (0.8 + 0.3 * nBig + 0.2 * nMid + 0.12 * nFine);
      c = mix(c, c * vec3f(1.14, 1.02, 0.88), saturate(nMid * 1.4));
      c = mix(c, c * 0.55, streak * 0.5 + crev * 0.5);
      c *= 1.0 - 0.8 * ps.x;
      c = mix(c, c * 1.9, wear * 0.5);
      m.albedo = c; m.rough = 0.42 + 0.18 * nMid; m.metal = 0.0;
      m.bump = ps.yz * 0.6 + vec2f(nFine * 0.04);
      m.ao *= 1.0 - 0.5 * ps.x;
    }
    case M_PAINT: {
      // painted sheet metal in the team colour (or its own): standing seams down a roof, the ribs of a roller
      // shutter, or flat riveted panels; satin, rain-streaked, worn to primer along its edges
      let base = mix(i.colour.rgb, team, i.par.z / 255.0);
      let pitch = i.par.x / 32.0;
      var c = base * (0.86 + 0.10 * nBig + 0.06 * nMid);
      var rough = 0.42 + 0.10 * nMid; var bump = vec2f(0.0); var ao = 1.0;
      if (i.par.y > 0.5) {
        let rf = fract(uv.y / 0.11);
        let vis = 1.0 - smoothstep(0.01, 0.045, px);
        c *= mix(0.86, 0.70 + 0.34 * smoothstep(0.1, 0.8, rf), vis);
        bump = vec2f(0.0, (0.5 - rf) * 1.1) * vis;
        rough += 0.08;
      } else if (pitch > 0.0) {
        let d = (fract(uv.x / pitch + 0.5) - 0.5) * pitch;
        let rib = aaLine(d, 0.022, px);
        let sheet = hashI2(vec2i(i32(floor(uv.x / pitch + 0.5)), i32(inst.pos.w * 91.0)));
        c *= 0.93 + 0.12 * sheet;
        c *= 1.0 - 0.45 * aaLine(abs(d) - 0.034, 0.012, px);
        c = mix(c, c * 1.35 + 0.01, rib * 0.7);
        bump = vec2f(clamp(d / 0.03, -1.0, 1.0) * (1.0 - smoothstep(0.024, 0.05, abs(d))) * 0.8, 0.0) * (1.0 - smoothstep(0.01, 0.04, px));
        // cross joints, staggered sheet by sheet
        let cj = (fract(uv.y / 3.2 + sheet) - 0.5) * 3.2;
        c *= 1.0 - 0.45 * aaLine(cj, 0.008, px);
      } else {
        let ps = panelSeams(uv, vec2f(1.6, 1.2), 0.006, px);
        c *= 1.0 - 0.6 * ps.x; ao *= 1.0 - 0.4 * ps.x; bump = ps.yz * 0.4;
        c = mix(c, c * 0.5, fasteners(uv, vec2f(1.6, 1.2), 0.07, 0.012, px) * 0.6);
      }
      c = mix(c, c * vec3f(0.50, 0.50, 0.52), streak * 0.4 + crev * 0.45);
      c = mix(c, vec3f(0.20, 0.205, 0.21), wear * 0.7);
      m.albedo = c; m.rough = rough + 0.15 * streak; m.metal = 0.0;
      m.bump = bump; m.ao *= ao;
      m.id = MAT_ARMOR;
    }
    case M_CLOTH: {
      // banner in the team colour with a pale emblem woven in; uv addresses the emblem in the atlas
      let weave = (sin(i.rest.y * 520.0) * sin((i.rest.x + i.rest.z) * 520.0)) * fineW;
      var c = team * (0.82 + 0.12 * nMid + 0.05 * weave);
      c = mix(c, c * 0.6, smoothstep(0.2, 0.9, streakN) * 0.25);
      // the woven emblem, drawn from the banner's own coordinates (metres across from its centre, down from its top)
      let q = uv - vec2f(0.0, 0.95);
      let er = 0.34;
      var ed = length(q) - er;                                                   // disc
      if (u32(i.par.y + 0.5) == 0u) {
        ed = max(ed, 0.045 - abs(dot(q, vec2f(0.7071, 0.7071))));               // slashed sun
      } else {
        ed = max(ed, er * 0.8 - length(q - vec2f(0.15, -0.07)));                // crescent
      }
      let ring = aaLine(length(q) - er - 0.075, 0.012, px);
      let emblem = max(aaStep(-ed, px), ring);
      c = mix(c, vec3f(0.80, 0.74, 0.60), emblem * 0.92);
      // hem: a gold band along the bottom and the edges
      c = mix(c, vec3f(0.10, 0.11, 0.12), smoothstep(0.5, 0.9, i.edge));
      m.albedo = c; m.rough = 0.78; m.metal = 0.0;
      m.id = MAT_CLOTH; m.param = 0.55;
    }
    case M_FOLIAGE: {
      let back = saturate(-dot(v, frame.sunDir.xyz) * 1.3 - 0.1);
      var c = i.colour.rgb * (0.85 + 0.3 * nMid);
      c = c * (1.0 + 0.5 * back);
      m.albedo = c; m.rough = 0.62; m.id = MAT_CLOTH; m.param = 0.6;
    }
    case M_RUBBER: {
      m.albedo = i.colour.rgb * (0.85 + 0.2 * nMid); m.rough = 0.72; m.metal = 0.0;
      m.id = MAT_RUBBER;
    }
    default: {}
  }

  // ---- weather: rain film on everything that faces the sky, streaks down the walls
  let upW = smoothstep(0.35, 0.9, n.y) * wet;
  if (mtl != M_CLOTH && mtl != M_FOLIAGE) {
    m.rough = mix(m.rough, m.rough * 0.35 + 0.03, upW);
    m.rough = mix(m.rough, m.rough * 0.6, streak * wet * 0.7);
  }
  m.albedo *= 1.0 - 0.22 * wet * (0.4 + 0.6 * smoothstep(-0.2, 0.9, n.y));
  m.rough = max(m.rough, max(minR * wallness, minRAll));

  // ---- BUILD-UP: the print edge's glow, and the inside of parts the cut has opened
  if (BUILDING) { buildFinish(&m, &n, cut, front, mtl, stage, inst, i.local, i.world, px, time); }

  // ---- normal: uv-space bump into the world
  n = normalize(n + (T * m.bump.x + B * m.bump.y) * 0.9);
  return packGBuffer(saturate(m.albedo), n, clamp(m.rough, 0.04, 1.0), saturate(m.metal), max(m.emis, vec3f(0.0)), saturate(m.ao), m.id, m.param, i.curClip, i.prevClip);
}

/** Finished structures (BUILDING = false): back faces culled, early depth. */
@fragment fn fs(i: V2F, @builtin(front_facing) front: bool) -> GBufferOut { return shadeDecor(i, front, false); }

// ================= BUILD-UP: closing a cut solid (structures still building: fsPrint, both faces drawn) =================
// Where the cut has opened a part and the eye looks in through the opening, the inside faces behind it are drawn as
// the cap of the solid: unlit (albedo 0, so lighting at the inside face's depth adds nothing), with their emission
// pattern and motion taken at the point where the eye ray crosses the cut plane. A flat emissive surface carries no
// depth cue, so the part reads as solid matter printed up to the front.
@fragment fn fsPrint(iIn: V2F, @builtin(front_facing) front: bool) -> GBufferOut {
  var i = iIn;
  var capped = false;
  if (!front) {
    let inst = insts[i.idx];
    let ax = printAxis(i.mat.y, i.mat.x);
    let fr = printCut(i.mat.y, i.mat.x, i.local, 0.0, i.uv, inst).y;
    let eye = yawRotInv(frame.cameraPos.xyz - inst.pos.xyz, inst.rot);
    let qe = dot(ax, eye); let qw = dot(ax, i.local);
    if (dot(ax, ax) > 0.5 && qe > fr && qw <= fr) {
      let pm = mix(eye, i.local, (qe - fr) / max(qe - qw, 1e-6));
      let pw = placeWorld(pm, inst);
      i.world = pw; i.local = pm;
      i.curClip = frame.viewProjNoJitter * vec4f(pw, 1.0);
      i.prevClip = frame.prevViewProjNoJitter * vec4f(pw, 1.0);
      capped = true;
    }
  }
  return shadeDecor(i, front, capped);
}
`,dc=`
${lc}
@vertex fn vs(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  let inst = insts[ii];
  return frame.viewProj * vec4f(placeWorld(assemble(v, inst, decU.time), inst), 1.0);
}

// BUILD-UP: structures still building cast their shadow through the same print cut as they are drawn with, so the
// shadow grows with the building (vsBuild / fsBuild, used by the building shadow pipeline).
struct ShadowV2F {
  @builtin(position) pos: vec4f,
  @location(0) local: vec3f,
  @location(1) uv: vec2f,
  @location(2) ny: f32,
  @location(3) @interpolate(flat) idx: u32,
  @location(4) @interpolate(flat) sm: vec2u,     // stage, material
}
@vertex fn vsBuild(v: VIn, @builtin(instance_index) ii: u32) -> ShadowV2F {
  let inst = insts[ii];
  var o: ShadowV2F;
  o.local = assemble(v, inst, decU.time);
  o.pos = frame.viewProj * vec4f(placeWorld(o.local, inst), 1.0);
  o.uv = v.uv; o.ny = v.nrm.y; o.idx = ii;
  o.sm = vec2u(u32(v.mat.y * 255.0 + 0.5), u32(v.mat.x * 255.0 + 0.5));
  return o;
}
@fragment fn fsBuild(i: ShadowV2F) {
  let inst = insts[i.idx];
  let qf = printCut(i.sm.x, i.sm.y, i.local, i.ny, i.uv, inst);
  if (qf.x > qf.y) { discard; }
}
`,fc=5,pc=4,mc=16;function hc(e,t,n,r,i){for(let a=0;a<6;a++){let o=a*4;if(e[o]*t+e[o+1]*n+e[o+2]*r+e[o+3]<-i)return!1}return!0}function gc(e,t,n,r,i,a,o){let s=i[a]-e,c=i[a+1]-t,l=i[a+2]-n,u=-(s*o[0]+c*o[1]+l*o[2]);u<0&&(u=0);let d=s+o[0]*u,f=c+o[1]*u,p=l+o[2]*u,m=i[a+3]+r;return d*d+f*f+p*p<=m*m}function _c(e,t,n){let r=0;for(;r<t.length&&r<n-1&&e<t[r];)r++;return r}var vc=class{stats={instances:0,shadowInstances:0,triangles:0,shadowTriangles:0,drawCalls:0};device;infos;vb;ib;baseVertex=[];baseIndex=[];instBuf;instData;cap;bgl;bg;atlasView;sampler;pipe;pipeShadow;pipeBuild;pipeShadowBuild;ready;isReady=!1;segCount;segOffset;mask=new Uint8Array;lodOf=new Uint8Array;constructor(e,t,n,r){let i=this.device=e.device;this.infos=n,this.atlasView=r;let a=0,o=0;for(let e of n)this.baseVertex.push(a/36),this.baseIndex.push(o),a+=e.mesh.vertices.byteLength,o+=e.mesh.indices.length;this.vb=i.createBuffer({label:`decor-vb`,size:Math.max(a,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.ib=i.createBuffer({label:`decor-ib`,size:Math.max(o*4,4),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),n.forEach((e,t)=>{i.queue.writeBuffer(this.vb,this.baseVertex[t]*36,e.mesh.vertices),i.queue.writeBuffer(this.ib,this.baseIndex[t]*4,e.mesh.indices)}),this.cap=2048,this.instData=new Float32Array(this.cap*mc),this.instBuf=i.createBuffer({label:`decor-instances`,size:this.cap*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bgl=i.createBindGroupLayout({label:`decor`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),this.sampler=i.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:8}),this.makeBindGroup(),this.segCount=new Uint32Array(fc*n.length*pc*2),this.segOffset=new Uint32Array(fc*n.length*pc*2);let s=i.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,this.bgl]}),c=[{arrayStride:36,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x2`},{shaderLocation:2,offset:20,format:`snorm8x4`},{shaderLocation:3,offset:24,format:`unorm8x4`},{shaderLocation:4,offset:28,format:`unorm8x4`},{shaderLocation:5,offset:32,format:`unorm8x4`}]}],l=i.createShaderModule({label:`decor-gbuffer`,code:uc}),u=i.createShaderModule({label:`decor-shadow`,code:dc}),d=t=>i.createRenderPipelineAsync({label:t?`decor-gbuffer-build`:`decor-gbuffer`,layout:s,vertex:{module:l,entryPoint:`vs`,buffers:c},fragment:{module:l,entryPoint:t?`fsPrint`:`fs`,targets:e.formats.gbuffer.map(e=>({format:e})),constants:{BUILDING:+!!t}},primitive:{cullMode:t?`none`:`back`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}}),f={format:e.formats.shadow,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:2};this.ready=Promise.all([d(!1),d(!0),i.createRenderPipelineAsync({label:`decor-shadow`,layout:s,vertex:{module:u,entryPoint:`vs`,buffers:c},primitive:{cullMode:`none`},depthStencil:f}),i.createRenderPipelineAsync({label:`decor-shadow-build`,layout:s,vertex:{module:u,entryPoint:`vsBuild`,buffers:c},fragment:{module:u,entryPoint:`fsBuild`,targets:[]},primitive:{cullMode:`none`},depthStencil:f})]).then(([e,t,n,r])=>{this.pipe=e,this.pipeBuild=t,this.pipeShadow=n,this.pipeShadowBuild=r,this.isReady=!0},e=>{console.error(`decor: pipeline creation failed`,e)})}makeBindGroup(){this.bg=this.device.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.instBuf}},{binding:1,resource:this.atlasView},{binding:2,resource:this.sampler}]})}prepare(e,t,n,r,i,a){let o=this.infos,s=o.length,c=this.segCount,l=this.segOffset;c.fill(0),this.mask.length<n&&(this.mask=new Uint8Array(n*2+64),this.lodOf=new Uint8Array(n*2+64));let u=this.mask,d=this.lodOf,f=this.stats,p=e.eye;f.instances=0,f.shadowInstances=0,f.triangles=0,f.shadowTriangles=0,f.drawCalls=0;let m=(e,t,n,r)=>(e*s+t)*pc+n<<1|r;for(let s=0;s<n;s++){let n=t[s],l=n*mc,h=i[n],g=o[h],_=g.mesh,v=r[l],y=r[l+1]+_.centerY,b=r[l+2],x=_.radius,S=Math.hypot(v-p[0],y-p[1],b-p[2]),C=_.height*e.pxPerRad/Math.max(S,.5),w=0;if(C>=g.minPx&&(hc(e.planes,v,y,b,x)&&(w=1),g.shadows&&C>=6))for(let t=0;t<e.cascadeCount;t++)gc(v,y,b,x,e.cascadeSpheres,t*4,e.toLight)&&(w|=2<<t);if(u[s]=w,w===0)continue;let T=_c(C,_.lodPx,_.lods.length),E=a[n];d[s]=T,w&1&&(f.instances++,c[m(0,h,T,E)]++);for(let t=0;t<e.cascadeCount;t++)w&2<<t&&(f.shadowInstances++,c[m(t+1,h,Math.min(_.lods.length-1,T+ +(t>=2)),E)]++)}let h=0;for(let e=0;e<c.length;e++)l[e]=h,h+=c[e],c[e]=0;if(h>this.cap){for(;this.cap<h;)this.cap*=2;this.instData=new Float32Array(this.cap*mc),this.instBuf.destroy(),this.instBuf=this.device.createBuffer({label:`decor-instances`,size:this.cap*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.makeBindGroup()}let g=this.instData;for(let s=0;s<n;s++){let n=u[s];if(n===0)continue;let f=t[s],p=i[f],h=d[s],_=a[f],v=o[p].mesh.lods.length,y=f*mc;for(let t=0;t<1+e.cascadeCount;t++){if(!(n&1<<t))continue;let e=m(t,p,t===0?h:Math.min(v-1,h+ +(t>=3)),_),i=(l[e]+c[e]++)*mc;for(let e=0;e<mc;e++)g[i+e]=r[y+e]}}h>0&&this.device.queue.writeBuffer(this.instBuf,0,g,0,h*mc)}draw(e,t,n,r){if(!this.isReady)return;let i=this.infos.length,a=r>0,o=this.stats,s=!1,c=0;for(let l=1;l>=0;l--){let u=!1;for(let d=0;d<i;d++){let f=this.infos[d].mesh;for(let p=0;p<f.lods.length;p++){let m=(r*i+d)*pc+p<<1|l,h=this.segCount[m];if(h===0)continue;let g=f.lods[p],_=l?g.first+g.frameCount:g.first,v=l?g.count-g.frameCount:g.count;v!==0&&(u||=(e.setPipeline(a?l?this.pipeShadow:this.pipeShadowBuild:l?this.pipe:this.pipeBuild),!0),s||=(e.setBindGroup(0,t),e.setBindGroup(1,n),e.setBindGroup(2,this.bg),e.setVertexBuffer(0,this.vb),e.setIndexBuffer(this.ib,`uint32`),!0),e.drawIndexed(v,h,this.baseIndex[d]+_,this.baseVertex[d],this.segOffset[m]),c+=v/3*h,o.drawCalls++)}}}a?o.shadowTriangles+=c:o.triangles+=c}dispose(){this.vb.destroy(),this.ib.destroy(),this.instBuf.destroy()}},yc=.5523;function bc(e,t=1,n=1,r=0,i=0){let a=new Path2D,o=0,s=e.length;for(;o<s;)switch(e[o]){case 0:a.moveTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 1:a.lineTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 2:a.quadraticCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i),o+=5;break;case 3:a.bezierCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i,e[o+5]*t+r,e[o+6]*n+i),o+=7;break;default:a.closePath(),o+=1}return a}function xc(e,t,n,r,i,a,o){let s=0,c=e.length;for(;s<c;){let c=e[s],l=c===0||c===1?1:c===2?2:c===3?3:0;for(let c=0;c<l;c++){let l=e[s+1+c*2],u=e[s+2+c*2];e[s+1+c*2]=t*l+r*u+a,e[s+2+c*2]=n*l+i*u+o}s+=1+l*2}return e}var Sc=class{d=[];k;constructor(e=yc){this.k=e}poly(e,t=!1){let n=e.length/3;if(n<3)return this;let r=0;for(let t=0;t<n;t++){let i=(t+1)%n;r+=e[t*3]*e[i*3+1]-e[i*3]*e[t*3+1]}let i=r>0!==t,a=this.d,o=this.k;for(let t=0;t<n;t++){let r=i?n-1-t:t,s=i?(r+1)%n:(r+n-1)%n,c=i?(r+n-1)%n:(r+1)%n,l=e[r*3],u=e[r*3+1],d=e[r*3+2];if(d>0){let n=e[s*3]-l,r=e[s*3+1]-u,i=e[c*3]-l,f=e[c*3+1]-u,p=Math.hypot(n,r),m=Math.hypot(i,f),h=e[s*3+2]>0?p*.5:p,g=e[c*3+2]>0?m*.5:m;d=Math.min(d,h,g),n/=p,r/=p,i/=m,f/=m;let _=l+n*d,v=u+r*d,y=l+i*d,b=u+f*d;a.push(t===0?0:1,_,v),a.push(3,_+(l-_)*o,v+(u-v)*o,y+(l-y)*o,b+(u-b)*o,y,b)}else a.push(t===0?0:1,l,u)}return a.push(4),this}rect(e,t,n,r,i=0,a=!1){return this.poly([e,t,i,n,t,i,n,r,i,e,r,i],a)}ellipse(e,t,n,r,i=!1,a=yc){let o=this.d,s=i?-1:1;return o.push(0,e,t+r),o.push(3,e+s*n*a,t+r,e+s*n,t+r*a,e+s*n,t),o.push(3,e+s*n,t-r*a,e+s*n*a,t-r,e,t-r),o.push(3,e-s*n*a,t-r,e-s*n,t-r*a,e-s*n,t),o.push(3,e-s*n,t+r*a,e-s*n*a,t+r,e,t+r),o.push(4),this}},Cc=16,wc=3.2,Tc=class{subs=[];cur=null;x=0;y=0;w=1;k;constructor(e=yc){this.k=e}m(e,t,n=1){return this.cur={pts:[e,t,n],closed:!1,cap0:0,cap1:0},this.subs.push(this.cur),this.x=e,this.y=t,this.w=n,this}l(e,t,n=this.w){return this.cur.pts.push(e,t,n),this.x=e,this.y=t,this.w=n,this}c(e,t,n,r,i,a,o=this.w){let s=this.cur.pts,c=this.x,l=this.y,u=this.w;for(let d=1;d<=Cc;d++){let f=d/Cc,p=1-f,m=p*p*p,h=3*p*p*f,g=3*p*f*f,_=f*f*f;s.push(m*c+h*e+g*n+_*i,m*l+h*t+g*r+_*a,u+(o-u)*f)}return this.x=i,this.y=a,this.w=o,this}a(e,t,n,r,i=this.w,a=this.k){let o=this.x,s=this.y;return this.c(o+(e-o)*a,s+(t-s)*a,n+(e-n)*a,r+(t-r)*a,n,r,i)}ap(e,t,n,r,i,a,o,s,c=!1,l=this.w,u=this.k){let d=e+(n-e)*u,f=t+(r-t)*u,p=i+(n-i)*u,m=a+(r-a)*u,h=this.w;for(let n=0;n<=Cc;n++){let r=n/Cc,u=o+(s-o)*r,g=1-u,_=g*g*g,v=3*g*g*u,y=3*g*u*u,b=u*u*u,x=_*e+v*d+y*p+b*i,S=_*t+v*f+y*m+b*a;n===0?c&&this.m(x,S,l):(this.cur.pts.push(x,S,c?l:h+(l-h)*r),this.x=x,this.y=S)}return this.w=l,this}z(){return this.cur.closed=!0,this}caps(e,t){return this.cur.cap0=e,this.cur.cap1=t,this}map(e){for(let t of this.subs)for(let n=0;n<t.pts.length;n+=3){let r=e(t.pts[n],t.pts[n+1]);t.pts[n]=r[0],t.pts[n+1]=r[1]}return this}expand(e,t){for(let n of this.subs)Ec(n,e,t);return t}};function Ec(e,t,n){let r=e.pts,i=[];for(let e=0;e<r.length;e+=3){let t=i.length;t&&Math.abs(i[t-3]-r[e])<1e-4&&Math.abs(i[t-2]-r[e+1])<1e-4||i.push(r[e],r[e+1],r[e+2])}let a=i.length/3;if(e.closed&&a>2&&Math.abs(i[0]-i[a*3-3])<1e-4&&Math.abs(i[1]-i[a*3-2])<1e-4&&(i.length-=3,a--),a<2)return;let o=[],s=[],c=(e,t)=>{let n=i[t*3]-i[e*3],r=i[t*3+1]-i[e*3+1],a=Math.hypot(n,r)||1;return[n/a,r/a]};for(let n=0;n<a;n++){let r=i[n*3],l=i[n*3+1],u=t*i[n*3+2],d=n===0,f=n===a-1;if(!e.closed&&(d||f)){let[t,n]=d?c(0,1):c(a-2,a-1),i=-n,f=t,p=d?e.cap0:e.cap1,m=0,h=0;p===1&&Math.abs(n)>.05?(m=-(f*u)/n,h=f*u/n):p===2&&Math.abs(t)>.05&&(m=-(i*u)/t,h=i*u/t),o.push(r+i*u+t*m,l+f*u+n*m),s.push(r-i*u+t*h,l-f*u+n*h);continue}let[p,m]=c((n+a-1)%a,n),[h,g]=c(n,(n+1)%a),_=-m,v=p,y=-g,b=h,x=_+y,S=v+b,C=x*x+S*S;if(C<1e-5)o.push(r+y*u,l+b*u),s.push(r-y*u,l-b*u);else if(2/Math.sqrt(C)<=wc){let e=2*u/C;o.push(r+x*e,l+S*e),s.push(r-x*e,l-S*e)}else{let e=wc*u/Math.sqrt(C);p*g-m*h>0?(o.push(r+x*e,l+S*e),s.push(r-_*u,l-v*u,r-y*u,l-b*u)):(o.push(r+_*u,l+v*u,r+y*u,l+b*u),s.push(r-x*e,l-S*e))}}if(e.closed){n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);n.push(4),n.push(0,s[s.length-2],s[s.length-1]);for(let e=s.length-4;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}else{n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);for(let e=s.length-2;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}}function el(e,t){let n=t.size/1e3;return t.hint===!1||t.size>28?n:Math.max(1,Math.round(e.cap*n))/e.cap}function tl(e,t,n,r,i){let a=i.tracking??0,o=i.kerning!==!1,s=0,c=0;for(let i=0;i<r;i++){let l=t===null?n[i]:t.charCodeAt(i),u=e.glyphs.get(l)??e.missing;o&&c&&(s+=e.kern.get(c<<16|l)??0),s+=u.adv,i<r-1&&(s+=a),c=l}return s}function nl(e,t,n){return tl(e,t,null,t.length,n)*el(e,n)}function rl(e,t,n,r,i,a,o,s){let c=el(t,s),l=tl(t,n,r,i,s)*c;if(i===0)return 0;let u=s.hint!==!1&&s.size<=28;s.align===`center`?a-=l*.5:s.align===`right`&&(a-=l),s.baseline===`middle`?o+=t.cap*c*.5:s.baseline===`top`&&(o+=t.cap*c),u&&(a=Math.round(a),o=Math.round(o));let d=s.tracking??0,f=s.kerning!==!1,p=t.glyphs,m=t.kern,h=t.missing,g=s.stroke&&s.strokeWidth?2:1;e.save(),e.translate(a,o),e.scale(c,-c);for(let t=0;t<g;t++){let a=g===2&&t===0;if(a)e.strokeStyle=s.stroke,e.lineWidth=s.strokeWidth*2/c,e.lineJoin=`round`;else{if(s.fill===null)break;s.fill!==void 0&&(e.fillStyle=s.fill),s.glow&&(e.shadowColor=s.glow,e.shadowBlur=s.glowBlur??8)}let o=0,l=0,u=0;for(let t=0;t<i;t++){let i=n===null?r[t]:n.charCodeAt(t),s=p.get(i)??h;f&&u&&(o+=m.get(u<<16|i)??0),s.d.length&&(s.p===null&&(s.p=bc(s.d)),o!==l&&(e.translate(o-l,0),l=o),a?e.stroke(s.p):e.fill(s.p)),o+=s.adv+d,u=i}t===0&&g===2&&e.translate(-l,0)}return e.restore(),l}function il(e){for(let t of e.glyphs.values())t.p===null&&(t.p=bc(t.d));e.missing.p===null&&(e.missing.p=bc(e.missing.d))}function al(e,t,n,r,i,a){return rl(e,t,n,null,n.length,r,i,a)}var ol=class{codes;len=0;constructor(e=48){this.codes=new Uint16Array(e)}clear(){return this.len=0,this}ch(e){return this.len<this.codes.length&&(this.codes[this.len++]=e),this}str(e){for(let t=0;t<e.length;t++)this.ch(e.charCodeAt(t));return this}int(e,t=1,n=0){e=Math.max(0,Math.floor(e+1e-6));let r=1;for(let t=e;t>=10;t=Math.floor(t/10))r++;r<t&&(r=t);let i=this.len,a=n?Math.floor((r-1)/3):0,o=r+a;if(i+o>this.codes.length)return this;let s=i+o-1;for(let t=0;t<r;t++)n&&t>0&&t%3==0&&(this.codes[s--]=n),this.codes[s--]=48+e%10,e=Math.floor(e/10);return this.len=i+o,this}fixed(e,t){let n=1;for(let e=0;e<t;e++)n*=10;let r=Math.max(0,Math.round(e*n));return this.int(Math.floor(r/n)),t>0&&(this.ch(46),this.int(r%n,t)),this}clock(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?this.int(n).ch(58).int(r,2):this.int(r,2),this.ch(58).int(i,2)}toString(){return String.fromCharCode(...this.codes.subarray(0,this.len))}};function sl(e,t,n){return tl(e,null,t.codes,t.len,n)*el(e,n)}function cl(e,t,n,r,i,a){return rl(e,t,null,n.codes,n.len,r,i,a)}function ll(e,t,n,r){let i=[];for(let a of t.split(`
`)){let t=``;for(let o of a.split(` `)){let a=t?t+` `+o:o;t&&nl(e,a,n)>r?(i.push(t),t=o):t=a}i.push(t)}return i}function ul(e,t,n,r,i){return{name:e,cap:t,xh:n,asc:r,desc:i,glyphs:new Map,kern:new Map,missing:{adv:500,d:[],p:null}}}function dl(e,t,n,r){for(let i=0;i<t.length;i++)for(let a=0;a<n.length;a++)e.kern.set(t.charCodeAt(i)<<16|n.charCodeAt(a),r)}var fl=700,pl=548,ml=.205,hl=-.205*fl*.36,gl=class{o=new Sc(.6);put(e,t){let n=[];for(let t of e)n.push(t[0],t[1],t[2]??0);this.o.poly(n,t)}solid(...e){return this.put(e,!1),this}hole(...e){return this.put(e,!0),this}bar(e,t,n,r,i){return this.solid([e,t],[e+i,t],[n+i,r],[n,r])}box(e,t,n,r,i=0){return this.solid([e,t,i],[n,t,i],[n,r,i],[e,r,i])}},_l=700,vl=510,yl=736,bl=-190,xl=10,Sl=.61,Cl=570;function wl(e,t){let n=ul(e,_l,vl,yl,bl),r=t,i=r/2,a=i,o=vl-i,s=_l-i,c=bl+i,l=s+xl,u=a-xl,d=o+xl,f=.8,p=r*1.24,m=(e,t,r,a,o)=>{let s=new Tc(Sl),c=new Sc;o(s,c,r,r+t);let l=[];s.expand(i,l);for(let e=0;e<c.d.length;e++)l.push(c.d[e]);for(let i=0;i<e.length;i++)n.glyphs.set(e.charCodeAt(i),{adv:r+t+a,d:l,p:null})},h=(e,t,n,r=0)=>{let i=(Cl-t)/2+r;m(e,t,i,Cl-t-i,n)},g=(e,t,n,r,a,o=0,s=0,c=1,l=1,u=1)=>{let d=t,f=r;for(let e=0;e<4;e++){let e=f-d,c=a-n,l=Math.hypot(e,c),p=i*u*l/Math.abs(c);d=t-o*p,f=r-s*p}e.m(d,n,u).l(f,a).caps(c,l)},_=(e,t,n,r,i,a=1)=>{let o=(t+r)/2,s=(n+i)/2;e.m(o,i,a).a(r,i,r,s).a(r,n,o,n).a(t,n,t,s).a(t,i,o,i).z()},v=(e,t,n,r=p)=>e.rect(t-r/2,n,t+r/2,n+r);n.glyphs.set(32,{adv:248,d:[],p:null}),n.glyphs.set(160,{adv:248,d:[],p:null}),n.glyphs.set(8199,{adv:Cl,d:[],p:null}),n.glyphs.set(8201,{adv:120,d:[],p:null}),m(`A`,604,16,16,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,0,i,_l,-1,0),g(e,r,0,i,_l,1,0);let a=196/_l,o=n+52+(i-n-52)*a;e.m(o,196).l(n+r-o,196)}),m(`B`,492,74,40,(e,t,n,r)=>{let o=n+i,c=r-i,l=c-34,u=o+(l-o)*.44,d=o+(c-o)*.44;e.m(o,366).l(o,s).l(u,s).a(l,s,l,(s+366)/2).a(l,366,u,366).z(),e.m(o,a).l(o,366).l(d,366).a(c,366,c,(366+a)/2).a(c,a,d,a).z()}),m(`C`,520,46,28,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+10,c=(l+u)/2;e.ap(o,c,o,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.62)}),m(`D`,540,74,46,(e,t,n,r)=>{let o=n+i,c=r-i,l=o+(c-o)*.3;e.m(o,a).l(o,s).l(l,s).a(c,s,c,_l/2).a(c,a,l,a).z()}),m(`E`,424,74,38,(e,t,n,r)=>{let o=n+i;e.m(r,s).l(o,s).l(o,a).l(r,a),e.m(o,358).l(r-36,358)}),m(`F`,408,74,28,(e,t,n,r)=>{let a=n+i;e.m(r,s).l(a,s).l(a,0),e.m(a,344).l(r-44,344)}),m(`G`,548,46,62,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+6,c=(l+u)/2;e.ap(o-6,c,o-6,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).a(o,u,o,212).l(o,322).l(s+30,322)}),m(`H`,524,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,_l),e.m(o,0).l(o,_l),e.m(a,358).l(o,358)}),m(`I`,r,78,78,(e,t,n)=>{e.m(n+i,0).l(n+i,_l)}),m(`J`,336,6,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,_l).l(o,206).a(o,u,s,u).ap(s,u,a,u,a,206,0,.6)}),m(`K`,524,74,14,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,_l),g(e,a,262,r,_l,0,1,0,1);let o=438/(r-60-a),s=a+142,c=262+142*o;g(e,s,c,r+6,0,0,1,0,1)}),m(`L`,396,74,22,(e,t,n,r)=>{e.m(n+i,_l).l(n+i,a).l(r,a)}),m(`M`,684,74,74,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,0).l(a,_l),e.m(o,0).l(o,_l),g(e,n,_l,s,130,-1,0),g(e,r,_l,s,130,1,0)}),m(`N`,544,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,_l),e.m(o,0).l(o,_l),g(e,n,_l,r,0,-1,1)}),m(`O`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),m(`P`,476,74,34,(e,t,n,r)=>{let a=n+i,o=r-i,c=a+(o-a)*.44;e.m(a,316).l(a,s).l(c,s).a(o,s,o,(s+316)/2).a(o,316,c,316).z(),e.m(a,0).l(a,316)}),m(`Q`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l),e.m((n+r)/2+44,196).l(r-2,-52)}),m(`R`,500,74,28,(e,t,n,r)=>{let a=n+i,o=r-i-22,c=a+(o-a)*.44;e.m(a,338).l(a,s).l(c,s).a(o,s,o,(s+338)/2).a(o,338,c,338).z(),e.m(a,0).l(a,338),g(e,c+26,338,r,0,0,1,0,1)}),m(`S`,484,40,42,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+10,d=o-14,f=(l+360)/2,p=(360+u)/2;e.ap(d,f,d,l,s,l,.36,1,!0).a(c,l,c,f).a(c,360,s,360).a(o,360,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.64)}),m(`T`,504,22,22,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,s).l(r,s),e.m(i,0).l(i,s)}),m(`U`,520,70,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,_l).l(a,236).a(a,u,s,u).a(o,u,o,236).l(o,_l)}),m(`V`,560,14,14,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,_l,i,0,-1,0),g(e,r,_l,i,0,1,0)}),m(`W`,836,16,16,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.272,o=r-(r-n)*.272;g(e,n,_l,a,0,-1,0),g(e,i,_l,a,0,0,0),g(e,i,_l,o,0,0,0),g(e,r,_l,o,0,1,0)}),m(`X`,540,18,18,(e,t,n,r)=>{g(e,n,_l,r,0,-1,1),g(e,r,_l,n,0,1,-1)}),m(`Y`,540,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,_l,i,296,-1,0,1,0),g(e,r,_l,i,296,1,0,1,0),e.m(i,0).l(i,316)}),m(`Z`,480,34,34,(e,t,n,r)=>{e.m(n+10,s).l(r,s),e.m(n,a).l(r+4,a),g(e,r,_l,n,0,1,-1)}),m(`a`,416,42,66,(e,t,n,r)=>{let a=n+i,s=r-i,c=(n+r)/2;e.m(a+22,o-92).c(a+62,o-18,c-70,d,c+2,d).a(s,d,s,o-172).l(s,0),e.m(s,300,f).l(c-6,300,1).a(a,300,a,(300+u)/2).a(a,u,c-14,u).a(s,u,s,186,f)});let y=(e,t,n)=>{let r=(t+n)/2+6,i=(d+u)/2;e.m(t,o-150,f).a(t,d,r,d,1).a(n,d,n,i).a(n,u,r,u).a(t,u,t,150,f)},b=(e,t,n)=>{let r=(t+n)/2-6,i=(d+u)/2;e.m(n,o-150,f).a(n,d,r,d,1).a(t,d,t,i).a(t,u,r,u).a(n,u,n,150,f)};m(`b`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,yl),y(e,a,o)}),m(`c`,410,44,24,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+8,c=(d+u)/2;e.ap(o,c,o,d,s,d,.4,1,!0).a(a,d,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.6)}),m(`d`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,0).l(o,yl),b(e,a,o)}),m(`e`,444,44,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=(d+u)/2;e.m(a,268).l(o,268).a(o,d,s,d).a(a,d,a,c).a(a,u,s+4,u).ap(s+4,u,o,u,o,c-20,0,.6)}),m(`f`,296,22,4,(e,t,n,r)=>{let a=n+86+i,s=yl-i;e.m(r,s).l(a+122,s).a(a,s,a,s-136).l(a,0),e.m(n,o).l(r-24,o)}),m(`g`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,vl).l(o,c+138).a(o,c-xl,s,c-xl).ap(s,c-xl,a,c-xl,a,c+138,0,.58),b(e,a,o)});let x=(e,t,n)=>{let r=(t+n)/2+8;e.m(t,o-156,f).a(t,d,r,d,1).a(n,d,n,o-166).l(n,0)};m(`h`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,yl),x(e,a,o)}),m(`i`,r,68,68,(e,t,n)=>{e.m(n+i,0).l(n+i,vl),v(t,n+i,602)}),m(`j`,196,-40,68,(e,t,n,r)=>{let a=r-i;e.m(a,vl).l(a,c+122).a(a,c,a-118,c).l(n,c),v(t,a,602)}),m(`k`,428,68,10,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,yl),g(e,a,196,r-8,vl,0,1,0,1);let o=314/(r-62-a),s=a+118,c=196+118*o;g(e,s,c,r+4,0,0,1,0,1)}),m(`l`,186,68,26,(e,t,n,r)=>{let o=n+i;e.m(o,yl).l(o,132).a(o,a,o+112,a).l(r,a)}),m(`m`,692,68,64,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2;e.m(a,0).l(a,vl),x(e,a,s),x(e,s,o)}),m(`n`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,vl),x(e,a,o)}),m(`o`,470,44,44,(e,t,n,r)=>{_(e,n+i,u,r-i,d)}),m(`p`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,bl).l(a,vl),y(e,a,o)}),m(`q`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,bl).l(o,vl),b(e,a,o)}),m(`r`,276,68,16,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,vl),e.m(a,o-156,f).a(a,o+4,r-36,o+4,1).l(r,o+4)}),m(`s`,384,36,36,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+6,l=o-10,f=(d+258)/2,p=(258+u)/2;e.ap(l,f,l,d,s,d,.3,1,!0).a(c,d,c,f).a(c,258,s,258).a(o,258,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.7)}),m(`t`,292,16,22,(e,t,n,r)=>{let s=n+84+i;e.m(s,660).l(s,136).a(s,a,s+112,a).l(r,a),e.m(n,o).l(r-12,o)}),m(`u`,432,64,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2-8;e.m(a,vl).l(a,166).a(a,u,s,u).a(o,u,o,156,f),e.m(o,0).l(o,vl)}),m(`v`,444,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,vl,i,0,-1,0),g(e,r,vl,i,0,1,0)}),m(`w`,680,14,14,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.268,o=r-(r-n)*.268;g(e,n,vl,a,0,-1,0),g(e,i,vl,a,0,0,0),g(e,i,vl,o,0,0,0),g(e,r,vl,o,0,1,0)}),m(`x`,424,16,16,(e,t,n,r)=>{g(e,n,vl,r,0,-1,1),g(e,r,vl,n,0,1,-1)}),m(`y`,444,12,12,(e,t,n,r)=>{let a=(n+r)/2,o=a-(r-i*1.1-a)*(190/vl);g(e,r,vl,o,bl,1,0),g(e,n,vl,a+4,6,-1,0,1,0)}),m(`z`,384,34,34,(e,t,n,r)=>{e.m(n+8,o).l(r,o),e.m(n,a).l(r+4,a),g(e,r,vl,n,0,1,-1)}),h(`0`,452,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),h(`1`,268,(e,t,n,r)=>{let a=r-i;e.m(a,0).l(a,_l),g(e,n+24,532,r,_l,0,1,0,1)},-34),h(`2`,436,(e,t,n,r)=>{let o=n+i,s=r-i,c=(n+r)/2;e.ap(o+4,500,o+4,l,c,l,.42,1,!0).a(s,l,s,506).c(s,372,o+170,196,o+18,0).caps(0,1),e.m(n,a).l(r,a)}),h(`3`,436,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=o-14;e.ap(a+12,520,a+12,l,s-4,l,.44,1,!0).a(c,l,c,(l+374)/2).a(c,374,s-28,374),e.m(s-28,374).a(o,374,o,(374+u)/2).a(o,u,s-4,u).ap(s-4,u,a,u,a,(374+u)/2-10,0,.6)}),h(`4`,476,(e,t,n,r)=>{let a=r-104-i;e.m(a,0).l(a,_l),g(e,a+i,_l,n,184-i,1,-1),e.m(n,184).l(r,184)}),h(`5`,436,(e,t,n,r)=>{let a=n+i,o=r-i,c=(n+r)/2;e.m(r-22,s).l(a+28,s).l(a+12,352),e.m(a+10,356).c(a+76,420,c-78,452,c-4,452).a(o,452,o,(452+u)/2).a(o,u,c-4,u).ap(c-4,u,a,u,a,(452+u)/2-10,0,.6)});let S=(e,t,n)=>{let r=t+i,a=n-i,o=(t+n)/2,s=(446+u)/2;e.ap(a-8,520,a-8,l,o+8,l,.42,1,!0).a(r,l,r,330).l(r,s).a(r,u,o,u).a(a,u,a,s).a(a,446,o,446).a(r,446,r,s-10,f)};h(`6`,448,(e,t,n,r)=>{S(e,n,r)}),h(`7`,432,(e,t,n,r)=>{e.m(n,s).l(r,s),g(e,r,_l,(n+r)/2-76,0,1,0)}),h(`8`,452,(e,t,n,r)=>{let a=n+i,o=r-i;_(e,a+18,374,o-18,l),_(e,a,u,o,374)}),h(`9`,448,(e,t,n,r)=>{S(e,n,r),e.map((e,t)=>[n+r-e,_l-t])}),m(`.`,p,62,62,(e,t,n)=>{v(t,n+p/2,0)});let C=(e,t)=>{e.m(t+10,p,1.22).l(t-36,-126,.9).caps(1,0)};m(`,`,p,62,62,(e,t,n)=>{C(e,n+p/2)}),m(`:`,p,70,70,(e,t,n)=>{v(t,n+p/2,0),v(t,n+p/2,vl-p-30)}),m(`;`,p,70,70,(e,t,n)=>{C(e,n+p/2),v(t,n+p/2,vl-p-30)}),m(`!`,p,82,82,(e,t,n)=>{let r=n+p/2;e.m(r,_l).l(r,208),v(t,r,0)}),m(`?`,388,36,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.ap(a+4,520,a+4,l,s,l,.42,1,!0).a(o,l,o,528).c(o,424,s-6,420,s-6,300).l(s-6,212),v(t,s-6,0)}),m(`/`,330,14,14,(e,t,n,r)=>{g(e,r,740,n,-110,1,-1)}),m(`\\`,330,14,14,(e,t,n,r)=>{g(e,n,740,r,-110,-1,1)}),m(`|`,r,100,100,(e,t,n)=>{e.m(n+i,-150).l(n+i,760)}),m(`_`,460,0,0,(e,t,n,r)=>{e.m(n,-90).l(r,-90)}),h(`+`,420,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,330).l(r,330),e.m(i,120).l(i,540)}),h(`=`,420,(e,t,n,r)=>{e.m(n,422).l(r,422),e.m(n,238).l(r,238)}),h(`<`,400,(e,t,n,r)=>{e.m(r,566).l(n+i*1.5,330).l(r,94).caps(2,2)}),h(`>`,400,(e,t,n,r)=>{e.m(n,566).l(r-i*1.5,330).l(n,94).caps(2,2)}),h(`×`,380,(e,t,n,r)=>{e.m(n+30,490).l(r-30,170),e.m(r-30,490).l(n+30,170)}),m(`-`,268,50,50,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`–`,500,40,40,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`·`,p,90,90,(e,t,n)=>{v(t,n+p/2,268-p/2)}),m(`•`,p*1.5,80,80,(e,t,n)=>{v(t,n+p*.75,268-p*.75,p*1.5)}),m(`%`,720,40,40,(e,t,n,r)=>{let a=.86,o=i*a;_(e,n+o,384+o,n+236-o,s+xl-(i-o),a),_(e,r-236+o,u+(i-o),r-o,316-o,a),g(e,r-150,_l,n+150,0,1,-1,1,1,a)}),m(`(`,236,56,22,(e,t,n,r)=>{let a=n+i;e.m(r-20,770).c(a-26,560,a-26,60,r-20,-150)}),m(`)`,236,22,56,(e,t,n,r)=>{let a=r-i;e.m(n+20,770).c(a+26,560,a+26,60,n+20,-150)}),m(`[`,220,78,26,(e,t,n,r)=>{let a=n+i;e.m(r,760-i).l(a,760-i).l(a,-150+i).l(r,-150+i)}),m(`]`,220,26,78,(e,t,n,r)=>{let a=r-i;e.m(n,760-i).l(a,760-i).l(a,-150+i).l(n,-150+i)}),m(`'`,r,64,64,(e,t,n)=>{e.m(n+i,710).l(n+i,484)}),m(`"`,r+170,64,64,(e,t,n,r)=>{e.m(n+i,710).l(n+i,484),e.m(r-i,710).l(r-i,484)}),m(`#`,580,30,30,(e,t,n,r)=>{let i=.9;g(e,n+220,_l,n+130,0,0,0,1,1,i),g(e,r-130,_l,r-220,0,0,0,1,1,i),e.m(n+26,470,i).l(r,470),e.m(n,230,i).l(r-26,230)}),m(`&`,612,40,14,(e,t,n,r)=>{let a=n+i,o=r-i-44,s=a+56,c=o-110,d=(s+c)/2;e.m(r-8,0).l(s+46,478).c(s+6,536,s,560,s,572).a(s,l,d,l).a(c,l,c,566).c(c,452,a,388,a,196).a(a,u,(a+o)/2-20,u).c((a+o)/2+110,u,o-6,150,o+6,340).caps(1,0)}),m(`*`,330,40,40,(e,t,n,r)=>{let i=(n+r)/2,a=.86;e.m(i,390,a).l(i,690),e.m(i-129.9,465,a).l(i+129.9,615),e.m(i-129.9,615,a).l(i+129.9,465)}),m(`@`,800,50,50,(e,t,n,r)=>{let a=.84,o=i*a,s=n+o,c=r-o,l=(n+r)/2,u=-120,d=l-150,f=l+110;_(e,d,110,f,450,a),e.m(f,480,a).l(f,170).a(f,100,f+80,100).a(c,100,c,288).a(c,656,l,656).a(s,656,s,268).a(s,u,l,u).ap(l,u,c,u,c,268,0,.42)}),m(`→`,620,50,50,(e,t,n,r)=>{e.m(n,320).l(r-i,320),e.m(r-190,498).l(r-i*1.3,320).l(r-190,142)}),m(`←`,620,50,50,(e,t,n,r)=>{e.m(r,320).l(n+i,320),e.m(n+190,498).l(n+i*1.3,320).l(n+190,142)}),m(`↑`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,10).l(a,630-i),e.m(n+32,440).l(a,630-i*1.3).l(r-32,440)}),m(`↓`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,630).l(a,10+i),e.m(n+32,200).l(a,10+i*1.3).l(r-32,200)});{let e=new Tc(Sl),t=[];e.m(60+i,a).l(60+i,s).l(440-i,s).l(440-i,a).z(),e.expand(i*.7,t),n.missing={adv:500,d:t,p:null}}let w=(e,t,r)=>dl(n,e,t,r),T=`acdegoqs`,E=`mnprux`,D=`CGOQ`;return w(`A`,`TY`,-72),w(`A`,`VW`,-52),w(`A`,`vwy`,-30),w(`A`,`CGOQU`,-14),w(`A`,`'"`,-70),w(`TY`,`A`,-72),w(`VW`,`A`,-52),w(`CGOQD`,`AVWXY`,-14),w(`D`,`T`,-10),w(`L`,`TVWY`,-74),w(`L`,`vwy`,-40),w(`L`,D,-24),w(`L`,`'"`,-90),w(`T`,T,-88),w(`T`,`mnpruxvwyz`,-62),w(`T`,`.,`,-84),w(`T`,`:;`,-40),w(`T`,`-–`,-60),w(`T`,D,-16),w(`Y`,T,-80),w(`Y`,`mnpruxvwyz`,-46),w(`Y`,`.,`,-100),w(`Y`,`-–`,-56),w(`Y`,D,-20),w(`V`,T,-46),w(`V`,E,-28),w(`V`,`.,`,-92),w(`V`,`-–`,-30),w(`W`,T,-30),w(`W`,E,-16),w(`W`,`.,`,-60),w(`F`,`A`,-54),w(`F`,`.,`,-104),w(`F`,T,-22),w(`F`,`J`,-60),w(`P`,`A`,-58),w(`P`,`.,`,-116),w(`P`,T,-12),w(`P`,`J`,-70),w(`K`,T+D,-26),w(`K`,`vwy`,-36),w(`X`,T+D,-22),w(`X`,`vwy`,-24),w(`R`,`TVWY`,-22),w(`R`,T,-8),w(`r`,`.,`,-76),w(`r`,T,-10),w(`f`,`.,`,-50),w(`f`,T,-8),w(`vwy`,`.,`,-62),w(`vwy`,T,-10),w(T+`bp`,`vwyx`,-10),w(`k`,T,-22),w(`x`,T,-14),w(`/`,`/`,-60),w(`-–`,`TVWY`,-50),w(`.,`,`'"`,-60),n}var Tl=function(e){let t=ul(e,fl,pl,fl,-150),n=(e,n,r,i,a)=>{let o=new gl;a(o);let s=xc(o.o.d,1,0,ml,1,r+hl,0);for(let a=0;a<e.length;a++)t.glyphs.set(e.charCodeAt(a),{adv:r+n+i,d:s,p:null})};t.glyphs.set(32,{adv:200,d:[],p:null}),t.glyphs.set(160,{adv:200,d:[],p:null}),t.glyphs.set(8201,{adv:90,d:[],p:null});let r=(e,t)=>{let{H:r,S:i,T:a,W:o,rA:s,rB:c,RI:l,bs:u,br:d,bd:f}=e,p=e=>t?e.toLowerCase():e,m=a*.4,h=i*.34,g=r/2-a/2+4,_=g+a;n(p(`A`),o+44,f,f,e=>{let t=o+44,n=t/2,s=i*.97,c=n-i*.5,l=e=>s+c*e/r,u=(n-s)*r/c,d=r*.19,f=d+a*.9;e.solid([0,0],[c,r],[t-c,r],[t,0],[t-s,0],[t-l(d),d],[l(d),d],[s,0]),e.hole([l(f),f],[t-l(f),f],[n,Math.min(u,r-a*.9)])}),n(p(`B`),o,u,d,e=>{let t=o-16,n=r/2+8;e.solid([0,0],[o,0,s],[o,n-36,34],[o-26,n],[t,n+36,34],[t,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,n-a/2,l],[i,n-a/2]),e.hole([i,n+a/2],[t-i,n+a/2,l],[t-i,r-a,l],[i,r-a])}),n(p(`C`),o-8,d,d-4,e=>{let t=o-8,n=r*.32,u=r-n;e.solid([t,0,s],[t,n],[t-i,n-h],[t-i,a,l],[i,a,l],[i,r-a,l],[t-i,r-a,l],[t-i,u],[t,u+h],[t,r,c],[0,r,s],[0,0,c])}),n(p(`D`),o,u,d,e=>{e.solid([0,0],[o,0,s],[o,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,r-a,l],[i,r-a])}),n(p(`E`),o*.88,u,d-8,e=>{let t=o*.88,n=t-34;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,g],[n-m,g],[n,_],[i,_],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`F`),o*.86,u,d-14,e=>{let t=o*.86,n=t-40,s=g-14,c=s+a;e.solid([0,0],[i,0],[i,s],[n-m,s],[n,c],[i,c],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`G`),o,d,d,e=>{let t=r*.53,n=r-r*.3,u=o*.5;e.solid([o,0,s],[o,t],[u,t],[u,t-a*.86],[o-i,t-a*.86],[o-i,a,l],[i,a,l],[i,r-a,l],[o-i,r-a,l],[o-i,n],[o,n+h],[o,r,c],[0,r,s],[0,0,c])}),n(p(`H`),o+6,u,u,e=>{let t=o+6;e.solid([0,0],[i,0],[i,g],[t-i,g],[t-i,0],[t,0],[t,r],[t-i,r],[t-i,_],[i,_],[i,r],[0,r])}),n(p(`I`),i,u,u,e=>{e.box(0,0,i,r)}),n(p(`J`),o*.84,d-8,u,e=>{let t=o*.84,n=r*.36;e.solid([t-i,r],[t,r],[t,0,s],[0,0,c],[0,n-h],[i,n],[i,a,l],[t-i,a,l])}),n(p(`K`),o+26,u,f-6,e=>{let t=o+26,n=i*.98,a=i*1.04,s=r*.26,c=r*.5;e.box(0,0,i,r),e.bar(i-n,s,t-n,r,n),e.bar(t+8-a,0,(e=>i-n+(t-i)*(e-s)/(r-s))(c),c,a)}),n(p(`L`),o*.82,u,d-12,e=>{let t=o*.82;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,r],[0,r])}),n(p(`M`),o*1.36,u,u,e=>{let t=o*1.36,n=t/2,a=i+30,s=r*.4,c=i*.9,l=(n-a)/(r-s),u=r-(c-(a-i))/l,d=Math.max(34,n-i-u*l);e.solid([0,0],[0,r],[a,r],[n,s],[t-a,r],[t,r],[t,0],[t-i,0],[t-i,u],[n+d,0],[n-d,0],[i,u],[i,0])}),n(p(`N`),o+20,u,u,e=>{let t=o+20,n=i+36,a=r*.39;e.solid([0,0],[0,r],[n,r],[t-i,a],[t-i,r],[t,r],[t,0],[t-n,0],[i,r-a],[i,0])}),n(p(`O`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l])}),n(p(`P`),o-6,u,d-6,e=>{let t=o-6,n=r*.36;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a])}),n(p(`Q`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l]),e.bar(o-96,-r*.11,o*.5,r*.25,i*.84)}),n(p(`R`),o,u,d-6,e=>{let t=o-8,n=r*.39,u=i*1.03;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a]),e.bar(o+10-u,0,o*.36,n+a*.5,u)}),n(p(`S`),o-10,d,d,e=>{let t=o-10,n=r*.115,u=r-a-n,d=a+n;e.solid([0,r,s],[t,r,c],[t,u+h],[t-i,u],[t-i,r-a,l],[i,r-a,l],[i,_,l],[t,_,c],[t,0,s],[0,0,c],[0,d-h],[i,d],[i,a,l],[t-i,a,l],[t-i,g,l],[0,g,c])}),n(p(`T`),o*.98,d-10,d-10,e=>{let t=o*.98,n=t/2;e.solid([0,r-a],[0,r],[t,r],[t-m,r-a],[n+i/2,r-a],[n+i/2,0],[n-i/2,0],[n-i/2,r-a])}),n(p(`U`),o+2,u,u-2,e=>{let t=o+2;e.solid([0,r],[i,r],[i,a,l],[t-i,a,l],[t-i,r],[t,r],[t,0,s],[0,0,c])});let v=(e,t,n,i,a)=>{let o=n/2,s=(o-a)/r,c=r-(o-i)/s;e.solid([t,r],[t+i,r],[t+o,c],[t+n-i,r],[t+n,r],[t+o+a,0],[t+o-a,0])};n(p(`V`),o+40,f,f,e=>{v(e,0,o+40,i*.96,i*.37)}),n(p(`W`),o*1.56,f,f,e=>{let t=o*1.56,n=i*.88,r=(t+n*.86)/4;v(e,0,r*2,n,n*.36),v(e,t-r*2,r*2,n,n*.36)}),n(p(`X`),o+36,f,f,e=>{let t=o+36,n=t/2,a=+i,s=r*n/(t-a);e.solid([0,r],[a,r],[n,s],[t-a,r],[t,r],[n+a/2,r/2],[t,0],[t-a,0],[n,r-s],[a,0],[0,0],[n-a/2,r/2])}),n(p(`Y`),o+36,f,f,e=>{let t=o+36,n=t/2,a=i*.98,s=r*.4,c=(n-i/2)/(r-s),l=r-(n-a)/c;e.solid([0,r],[a,r],[n,l],[t-a,r],[t,r],[n+i/2,s],[n+i/2,0],[n-i/2,0],[n-i/2,s])}),n(p(`Z`),o-6,d,d,e=>{let t=o-6,n=i*1.08;e.solid([0,r-a],[0,r],[t,r],[t,r-a],[n,a],[t,a],[t-m,0],[0,0],[0,a],[t-n,r-a])})};r({H:fl,S:150,T:122,W:452,rA:122,rB:122,RI:36,bs:34,br:27,bd:10},!1),r({H:pl,S:140,T:110,W:408,rA:104,rB:104,RI:30,bs:32,br:26,bd:10},!0);{let e=fl,t=499.5,r=200.5,i=(e,t)=>n(e,436,30,30,t);i(`0`,t=>{t.solid([0,0,118],[436,0,118],[436,e,118],[0,e,118]),t.hole([146,120,34],[290,120,34],[290,580,34],[146,580,34])}),i(`1`,t=>{let n=174.4;t.solid([320.4,0],[320.4,e],[208.4,e],[38.400000000000006,572],[38.400000000000006,450],[n,504],[n,0])}),i(`2`,n=>{n.solid([0,e,118],[436,e,118],[436,294,118],[146,294,34],[146,120],[436,120],[388,0],[0,0],[0,414,118],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`3`,n=>{let i=148.24;n.solid([0,e,118],[436,e,118],[436,390,34],[412,354],[436,318,34],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,294,34],[i-48*.6,294],[i,414],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`4`,t=>{let n=e*.2;t.solid([228,0],[374,0],[374,n],[436,n],[436,260],[374,260],[374,e],[204,e],[0,284],[0,n],[228,n]),t.hole([134.23076923076923,260],[228,260],[228,451.21568627450984])}),i(`5`,t=>{t.solid([0,e],[422,e],[374,580],[146,580],[146,440],[436,440,118],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,320,34],[0,320])});let a=(n,r)=>{let i=t=>r?t.map(t=>[436-t[0],e-t[1],t[2]]):t;n.solid(...i([[0,0,118],[436,0,118],[436,432,118],[146,432,34],[146,580,34],[290,580,34],[290,t],[436,549.14],[436,e,118],[0,e,118]])),n.hole(...i([[146,120,34],[290,120,34],[290,312,34],[146,312,34]]))};i(`6`,e=>a(e,!1)),i(`7`,t=>{t.solid([0,580],[0,e],[436,e],[436,574],[224.52000000000004,0],[69.76,0],[277.24,580])}),i(`8`,t=>{t.solid([0,0,118],[436,0,118],[436,326,32],[409,360],[426,394,32],[426,e,118],[10,e,118],[10,394,32],[27,360],[0,326,32]),t.hole([146,120,34],[290,120,34],[290,300,34],[146,300,34]),t.hole([156,420,34],[280,420,34],[280,580,34],[156,580,34])}),i(`9`,e=>a(e,!0));let o=e/2,s=(e,t)=>e.solid([t,146],[t+146,146],[t+146,6],[t+67.16,-150],[t-8,-150],[t+49.64,0],[t,0]);n(`.`,146,28,28,e=>{e.box(0,0,146,146)}),n(`,`,146,28,28,e=>{s(e,0)}),n(`:`,146,32,32,e=>{e.box(0,0,146,146),e.box(0,330,146,476)}),n(`;`,146,32,32,e=>{s(e,0),e.box(0,330,146,476)}),n(`!`,146,36,36,t=>{t.solid([0,222],[146,222],[146,e],[0,e]),t.box(0,0,146,146)}),n(`?`,406,26,26,n=>{let r=e*.36,i=121.8;n.solid([0,e,118],[406,e,118],[406,r,118],[267.8,r],[267.8,222],[i,222],[i,372,34],[260,372,34],[260,580,34],[146,580,34],[146,t],[0,449.86]),n.box(i,0,267.8,146)}),n(`/`,300,4,4,e=>{e.bar(0,-70,176,750,124)}),n(`\\`,300,4,4,e=>{e.bar(176,-70,0,750,124)}),n(`|`,116,40,40,e=>{e.box(0,-90,116,760)}),n(`_`,420,0,0,e=>{e.box(0,-150,420,-54)});let c=110.4,l=(e,t)=>n(e,356,70,70,t);l(`+`,e=>{e.solid([0,294.8],[122.8,294.8],[122.8,172],[233.2,172],[233.2,294.8],[356,294.8],[356,405.2],[233.2,405.2],[233.2,528],[122.8,528],[122.8,405.2],[0,405.2])}),l(`=`,e=>{e.box(0,384,356,494.4),e.box(0,205.6,356,316)}),l(`<`,e=>{e.solid([356,600],[356,450],[176,o],[356,250],[356,100],[0,298],[0,402])}),l(`>`,e=>{e.solid([0,600],[0,450],[180,o],[0,250],[0,100],[356,298],[356,402])}),l(`×`,e=>{e.solid([13,520],[133,520],[178,447.14285714285717],[223,520],[343,520],[238,o],[343,180],[223,180],[178,252.85714285714283],[133,180],[13,180],[118,o])}),n(`-`,250,30,30,e=>{e.solid([0,o-c/2],[202,o-c/2],[250,405.2],[48,405.2])}),n(`–`,420,30,30,e=>{e.solid([0,o-c/2],[372,o-c/2],[420,405.2],[48,405.2])}),n(`·`,146,40,40,e=>{e.box(0,o-73,146,423)}),n(`•`,189.8,40,40,e=>{e.box(0,o-94.9,189.8,444.9)}),n(`%`,690,24,24,t=>{let n=(e,n)=>{t.solid([e,n,70],[e+250,n,70],[e+250,n+318,70],[e,n+318,70]),t.hole([e+82,n+74,14],[e+250-82,n+74,14],[e+250-82,n+318-74,14],[e+82,n+318-74,14])};n(0,382),n(440,0),t.bar(145,0,435,e,110)});let u=(e,t)=>{let n=-100,r=[[216,n],[0,n,150],[0,760,150],[216,760],[216,668],[128,668,46],[128,-8,46],[216,-8]];e.solid(...t?r.map(e=>[216-e[0],e[1],e[2]]):r)};n(`(`,216,30,14,e=>u(e,!1)),n(`)`,216,14,30,e=>u(e,!0)),n(`[`,216,34,14,e=>{let t=-100;e.solid([200,t],[0,t],[0,760],[200,760],[200,668],[125.56,668],[125.56,-8],[200,-8])}),n(`]`,216,14,34,e=>{let t=-100;e.solid([0,t],[200,t],[200,760],[0,760],[0,668],[74.44,668],[74.44,-8],[0,-8])}),n(`'`,120,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460])}),n(`"`,290,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460]),t.solid([170,e],[290,e],[268,460],[184,460])}),n(`#`,520,24,24,t=>{t.box(96,0,192,e),t.box(328,0,424,e),t.box(0,180,520,276),t.box(0,424,520,520)}),n(`&`,540,26,10,t=>{t.solid([0,0,118],[392,0,20],[392,354,30],[340,384],[344,414,30],[344,e,118],[44,e,118],[44,414,30],[64,384],[0,354,30]),t.hole([146,120,34],[246,120,34],[246,324,34],[146,324,34]),t.hole([182,444,34],[206,444,34],[206,580,34],[182,580,34]),t.solid([296,196],[414,196],[540,0],[408,0]),t.solid([332,150],[436,150],[540,356],[428,356])}),n(`*`,340,30,30,e=>{for(let t=0;t<3;t++){let n=t*Math.PI/3,r=Math.cos(n),i=Math.sin(n);e.solid([170-i*172-r*52,520+r*172-i*52],[170-i*172+r*52,520+r*172+i*52],[170+i*172+r*52,520-r*172+i*52],[170+i*172-r*52,520-r*172-i*52])}}),n(`@`,760,28,28,e=>{let t=-130;e.solid([760,60,60],[760,680,190],[0,680,190],[0,t,190],[670,t,30],[644,-38],[152,-38,110],[92,22,0],[92,588,110],[668,588,110],[668,96,0],[524,96,0],[524,0,60]),e.solid([236,96,40],[534,96,0],[534,470,0],[236,470,40]),e.hole([340,184,10],[428,184,10],[428,382,10],[340,382,10])});let d=(e,t)=>{let n=[[0,o-59],[370,o-59],[370,o-59-150],[600,o],[370,559],[370,409],[0,409]];e.solid(...n.map(e=>{let n=e[0]-300,r=e[1]-o;return t===0?[300+n,o+r]:t===1?[300-r,o+n]:t===2?[300-n,o-r]:[300+r,o-n]}))};n(`→`,600,30,30,e=>d(e,0)),n(`↑`,600,30,30,e=>d(e,1)),n(`←`,600,30,30,e=>d(e,2)),n(`↓`,600,30,30,e=>d(e,3))}{let e=new gl;e.box(0,0,380,fl),e.hole([70,70],[310,70],[310,630],[70,630]),t.missing={adv:440,d:xc(e.o.d,1,0,ml,1,-21.659999999999997,0),p:null}}let i=(e,n,r)=>{dl(t,e,n,r),dl(t,e.toLowerCase(),n.toLowerCase(),Math.round(r*.8)),dl(t,e,n.toLowerCase(),Math.round(r*.6))};return i(`A`,`TVWY`,-58),i(`TVWY`,`A`,-58),i(`L`,`TVWY`,-62),i(`L`,`OCGQU`,-12),i(`T`,`OCGQS`,-10),i(`FP`,`A`,-52),i(`K`,`OCGQ`,-18),i(`R`,`TVWY`,-14),i(`A`,`OCGQU`,-8),i(`OCGQD`,`AVWXY`,-10),i(`T`,`J`,-40),i(`Y`,`OCGQS`,-22),i(`V`,`OCGQS`,-12),dl(t,`FPTVWY`,`.,`,-70),dl(t,`fptvwy`,`.,`,-56),dl(t,`L`,`'"`,-60),dl(t,`A`,`'"`,-44),t}(`Sunbreak Display`),El=wl(`Sunbreak Text`,84),eu=wl(`Sunbreak Text Medium`,98),tu=wl(`Sunbreak Text Bold`,118),nu=2048,ru=[[`CENTRAL`,`ringKoi`],[`NOCTA`,`crescent`],[`LUMEN`,`orbit`],[`KITE`,`chevrons`],[`VESPER`,`runeB`],[`MOTH`,`runeA`],[`PARCEL`,`wave`],[`HALCYO`,`koi`]],iu=[[`CENTRAL`,`NIGHT CREWS HIRED HERE`,`ringKoi`],[`DISPATCH`,`CREWS OUT IN 90 SECONDS`,`chevrons`],[`CAPSULE 9`,`BEDS BY THE HOUR`,`crescent`],[`NEON TAP`,`COLD LIGHT ON DRAUGHT`,`runeA`],[`NINE BOWLS`,`NOODLES UNTIL DAWN`,`wave`],[`LATCHKEY`,`TOOLS AND REPAIRS`,`runeB`],[`LAST TRAM`,`BAR AND PIANO`,`orbit`],[`PAWN MOTH`,`CASH BEFORE DAWN`,`runeA`],[`DOC HOLLO`,`STITCHES, NO QUESTIONS`,`crescent`],[`OWL POST`,`LETTERS ALL NIGHT`,`chevrons`],[`TALLOW`,`FUSES AND CANDLES`,`orbit`],[`SOFT LANDING`,`QUILTS BY WEIGHT`,`koi`]],au=4,ou=[[`NIGHT LINE`,`ringKoi`],[`VESPER HOLDINGS`,`orbit`]],su=[`ringKoi`,`crescent`,`chevrons`,`koi`,`runeA`,`runeB`,`orbit`,`wave`],cu=[[`23:48`,`DEPARTURES`,`NIGHT LINE`,`STATUS`],[`23:50`,`LOWER MEADOW`,`CREW 04`,`BOARDING`],[`23:54`,`NORTH RIDGE`,`CREW 11`,`ON TIME`],[`23:59`,`RIVER LINE`,`CREW 02`,`HELD`],[`00:07`,`OLD ORCHARD`,`CREW 07`,`ON TIME`],[`00:15`,`EAST QUARRY`,`CREW 09`,`LATE`],[`00:26`,`LAST MILE`,`CREW 13`,`OUT`],[`00:40`,`FIRST LIGHT`,`NO CREW`,`CLOSED`]],lu=function(){let e=[];return ru.forEach(([t,n],r)=>e.push({kind:`blade`,x:r*192,y:0,w:192,h:768,text:t,mark:n})),iu.forEach(([t,n,r],i)=>e.push({kind:`board`,x:(i&3)*480,y:768+(i>>2)*192,w:480,h:192,text:t,sub:n,mark:r})),su.forEach((t,n)=>e.push({kind:`mark`,x:n*192,y:1344,w:192,h:192,mark:t})),ou.forEach(([t,n],r)=>e.push({kind:`wide`,x:r*1024,y:1536,w:1024,h:256,text:t,mark:n})),cu.forEach((t,n)=>e.push({kind:`line`,x:(n>>2)*1024,y:1792+(n&3)*64,w:1024,h:64,row:n})),e}();ru.length,iu.length,ou.length,su.length;var uu=(e,t)=>{let n=lu.filter(t=>t.kind===e);return n[(t%n.length+n.length)%n.length]},du=e=>uu(`blade`,e),fu=e=>uu(`board`,e),pu=e=>fu(au+(e>>>0)%(iu.length-au)),mu=e=>du(1+(e>>>0)%(ru.length-1)),hu=e=>uu(`wide`,e),gu=e=>uu(`line`,e),_u=e=>lu.find(t=>t.kind===`mark`&&t.mark===e);function vu(e){return[e.x/nu,e.y/nu,(e.x+e.w)/nu,(e.y+e.h)/nu]}var yu=[[1,.2,.56],[.3,.86,1],[.82,.9,1],[1,.16,.42]];function bu(e,t,n){let r=0,i=0;for(let a=0;a<t.length;a++){let o=t.charCodeAt(a),s=e.glyphs.get(o)??e.missing;i&&(r+=e.kern.get(i<<16|o)??0),r+=s.adv+(a<t.length-1?n:0),i=o}return r}function xu(e,t,n,r,i,a,o,s,c=!1){let l=a/t.cap,u=0,d=0;e.save(),c&&e.transform(1,0,ml,1,-ml*i,0);for(let e=0;e<n.length;e++){let a=n.charCodeAt(e),c=t.glyphs.get(a)??t.missing;d&&(u+=t.kern.get(d<<16|a)??0),c.d.length&&s(bc(c.d,l,-l,r+u*l,i)),u+=c.adv+o,d=a}return e.restore(),u*l}function Su(e,t,n,r){let i=new Path2D,a=(e,r,a=0,o=Math.PI*2)=>{i.moveTo(t+Math.cos(a)*e,n+Math.sin(a)*e),i.arc(t,n,e,a,o),i.lineTo(t+Math.cos(o)*r,n+Math.sin(o)*r),i.arc(t,n,r,o,a,!0),i.closePath()},o=e=>{i.moveTo(t+e[0]*r,n+e[1]*r);for(let a=2;a<e.length;a+=2)i.lineTo(t+e[a]*r,n+e[a+1]*r);i.closePath()};switch(e){case`ringKoi`:{let e=.66*r,a=e=>r*(.045+.255*Math.sqrt(Math.max(0,1-(1-Math.min(1,e/.13))**2))*(1-e)**.72),o=(r,i)=>{let a=-.62-5.05*r,o=e+i;return[t+Math.cos(a)*o,n+Math.sin(a)*o]};for(let e=0;e<=56;e++){let[t,n]=o(e/56,a(e/56));e===0?i.moveTo(t,n):i.lineTo(t,n)}for(let e=56;e>=0;e--){let[t,n]=o(e/56,-a(e/56)*.86);i.lineTo(t,n)}i.closePath();let s=(e,t,n)=>{i.moveTo(...o(e,t*r));for(let[e,t]of n)i.lineTo(...o(e,t*r));i.closePath()};s(.955,0,[[1.02,.17],[1.105,.3],[1.065,.11],[1.075,0]]),s(.955,0,[[1.02,-.14],[1.115,-.27],[1.07,-.09],[1.075,0]]),s(.24,.27,[[.33,.44],[.47,.33],[.46,.19]]),s(.17,-.25,[[.26,-.45],[.3,-.25]]);let[c,l]=o(.075,.075*r),u=new Path2D(i);return u.moveTo(c+r*.05,l),u.arc(c,l,r*.05,0,Math.PI*2,!0),u}case`crescent`:{let e=.45,i=.8,a=-.28,o=Math.acos((1.2025000000000001-i*i)/(2*e)),s=Math.acos(-.15749999999999986/(2*e*i)),c=new Path2D;return c.arc(t,n,r,a+o,a-o+Math.PI*2,!1),c.arc(t+Math.cos(a)*e*r,n+Math.sin(a)*e*r,i*r,a-s+Math.PI*2,a+s,!0),c.closePath(),c}case`chevrons`:for(let e=0;e<3;e++){let t=-.72+e*.56;o([-.8,t+.42,0,t,.8,t+.42,.8,t+.68,0,t+.26,-.8,t+.68])}break;case`koi`:{i.moveTo(t-r*.95,n+r*.05),i.bezierCurveTo(t-r*.6,n-r*.62,t+r*.15,n-r*.55,t+r*.45,n-r*.05),i.bezierCurveTo(t+r*.15,n+r*.5,t-r*.6,n+r*.55,t-r*.95,n+r*.05),i.closePath(),o([.42,-.05,.98,-.62,.8,-.02,.98,.58]),o([-.3,-.42,.02,-.92,.12,-.4]);let e=new Path2D(i);return e.arc(t-r*.62,n-r*.06,r*.085,0,Math.PI*2,!0),e}case`runeA`:o([0,-.95,.9,.7,.62,.7,0,-.42,-.62,.7,-.9,.7]),o([-.5,.22,.5,.22,.6,.44,-.6,.44]);break;case`runeB`:o([0,-.95,.72,0,0,.95,-.72,0]),o([0,-.58,-.44,0,0,.58,.44,0]),i.moveTo(t+r*.16,n),i.arc(t,n,r*.16,0,Math.PI*2),i.closePath();break;case`orbit`:a(r,r*.8,.5,Math.PI*2-.3),i.moveTo(t+r*.42,n),i.arc(t,n,r*.42,0,Math.PI*2),i.closePath();break;case`wave`:for(let e=0;e<3;e++){let a=n+(e-1)*r*.55,o=r*.11;i.moveTo(t-r*.9,a+o),i.bezierCurveTo(t-r*.45,a-r*.5+o,t+r*.45,a+r*.5+o,t+r*.9,a+o),i.lineTo(t+r*.9,a-o),i.bezierCurveTo(t+r*.45,a+r*.5-o,t-r*.45,a-r*.5-o,t-r*.9,a-o),i.closePath()}}return i}function Cu(e,t,n){if(e.save(),e.beginPath(),e.rect(t.x+4,t.y+4,t.w-8,t.h-8),e.clip(),t.kind===`line`){let r=t.h*.56,i=t.y+(t.h+r)/2,a=[.016,.158,.545,.775];cu[t.row].forEach((o,s)=>{let c=((s<3?a[s+1]:.99)-a[s])*t.w-10,l=bu(Tl,o,60)*r/Tl.cap;xu(e,Tl,o,t.x+a[s]*t.w,i,r*Math.min(1,c/l),60,e=>n(e,!0),!0)})}else if(t.kind===`mark`)n(Su(t.mark,t.x+t.w/2,t.y+t.h/2,t.w/2-14-12),!1);else if(t.kind===`blade`){let r=t.text,i=t.w*.3;n(Su(t.mark,t.x+t.w/2,t.y+14+i+10,i),!1);let a=t.y+14+i*2+44,o=r.length,s=(t.y+t.h-14-a)/o,c=Math.min(s*.74,t.w*.62);for(let i=0;i<o;i++){let o=r[i],l=bu(Tl,o,0)*c/Tl.cap;xu(e,Tl,o,t.x+(t.w-l)/2,a+s*i+(s+c)/2,c,0,e=>n(e,!1),!0)}let l=new Path2D;l.rect(t.x+14+10,a-22,t.w-28-20,7),n(l,!0)}else{let r=t.text,i=!!t.sub,a=t.h*(i?.3:.32),o=t.x+14+a+12;n(Su(t.mark,o,t.y+t.h/2,a),!1);let s=o+a+t.h*.11,c=t.x+t.w-14-10-s,l=t.h*(i?.4:.5),u=bu(Tl,r,14);if(l=Math.min(l,c*Tl.cap/u),xu(e,Tl,r,s,t.y+t.h*(i?.56:.5)+l*(i?0:.5),l,14,e=>n(e,!1)),i){let r=t.sub,i=t.h*.115;i=Math.min(i,c*Tl.cap/bu(Tl,r,150)),xu(e,Tl,r,s+4,t.y+t.h*.56+.1*t.h+i,i,150,e=>n(e,!0));let a=new Path2D;a.rect(s+2,t.y+t.h*.6,Math.min(c,u*l/Tl.cap)-4,4),n(a,!0)}}e.restore()}function wu(){let e=nu,t=()=>{let t=new OffscreenCanvas(e,e),n=t.getContext(`2d`,{willReadFrequently:!0});return n.fillStyle=`#000`,n.fillRect(0,0,e,e),[t,n]},[n,r]=t(),[i,a]=t(),[,o]=t();r.fillStyle=`#fff`,a.strokeStyle=`#fff`,a.fillStyle=`#fff`,a.lineJoin=`round`,a.lineCap=`round`;for(let e of lu)Cu(r,e,e=>r.fill(e)),Cu(a,e,(t,n)=>{n?a.fill(t):(a.lineWidth=e.kind===`board`||e.kind===`mark`?5:6.5,a.stroke(t))});o.globalCompositeOperation=`lighter`,o.filter=`blur(14px)`,o.drawImage(i,0,0),o.drawImage(n,0,0),o.filter=`blur(36px)`,o.drawImage(i,0,0);let s=r.getImageData(0,0,e,e).data,c=a.getImageData(0,0,e,e).data,l=o.getImageData(0,0,e,e).data,u=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)u[t*4]=s[t*4],u[t*4+1]=c[t*4],u[t*4+2]=l[t*4],u[t*4+3]=255;let d=[u];for(let t=e>>1;t>=1;t>>=1){let e=u,n=t*2,r=new Uint8Array(t*t*4);for(let i=0;i<t;i++)for(let a=0;a<t;a++)for(let o=0;o<4;o++){let s=(i*2*n+a*2)*4+o;r[(i*t+a)*4+o]=e[s]+e[s+4]+e[s+n*4]+e[s+n*4+4]+2>>2}d.push(r),u=r}return d}function Tu(e,t){let n=t??wu(),r=e.createTexture({label:`decor sign atlas`,size:[nu,nu],format:`rgba8unorm`,mipLevelCount:n.length,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return n.forEach((t,n)=>{let i=nu>>n;e.queue.writeTexture({texture:r,mipLevel:n},t,{bytesPerRow:i*4},[i,i])}),r}var Eu={ivory:[.8,.785,.75],ivoryWarm:[.84,.81,.75],gunmetal:[.165,.17,.18],gunmetalDark:[.095,.1,.108],wall:[.13,.135,.145],wallWarm:[.14,.137,.138],gold:[.6,.63,.67],concrete:[.34,.35,.37],slate:[.2,.205,.215],steel:[.46,.45,.43],rubber:[.045,.045,.05],soil:[.11,.085,.065],white:[1,1,1],glass:[.05,.06,.07]},ed=[5.2,2.6,.75],td=(e,t,n)=>e<t?t:e>n?n:e,nd=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,rd=(e,t=0,n=0)=>[td(e*16,0,255),t?255:0,n?255:0,0];function q(e,t,n,r,i,a,o,s=0,c={}){e.box([(t+i)/2,(n+a)/2,(r+o)/2],[(i-t)/2,(a-n)/2,(o-r)/2],{bevel:s,...c})}function id(e,t,n,r,i,a,o,s){let c=(e,i)=>[t[0]+n[0]*e*a*.5+r[0]*i*o*.5,t[1]+n[1]*e*a*.5+r[1]*i*o*.5,t[2]+n[2]*e*a*.5+r[2]*i*o*.5];e.face([c(-1,-1),c(1,-1),c(1,1),c(-1,1)],i,[[s[0],s[3]],[s[2],s[3]],[s[2],s[1]],[s[0],s[1]]])}function ad(e,t,n,r,i,a,o,s,c,l,u,d,f=15,p=!1){let m=a+d,h=o+d,g=(t,n,r,i,d)=>{if(!(f&t))return;let g=d/Math.max(1,Math.round(d/l));e.set(K.Facade,u,[g*32,c*32,s,+!!p]),e.face([[n[0],a,n[2]],[r[0],a,r[2]],[r[0],o,r[2]],[n[0],o,n[2]]],i,[[0,m],[d,m],[d,h],[0,h]])};g(1,[t,0,i],[n,0,i],[0,0,1],n-t),g(2,[n,0,r],[t,0,r],[0,0,-1],n-t),g(4,[n,0,i],[n,0,r],[1,0,0],i-r),g(8,[t,0,r],[t,0,i],[-1,0,0],i-r)}var od=Eu.gunmetal,sd=Eu.gunmetalDark,cd=e=>({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:e});function ld(e,t,n,r=1.05,i=1.5){if(!(n>1)){e.set(K.Gunmetal,od);for(let i of n===0?[1,.55]:[1])e.tube(t.map(e=>[e[0],e[1]+r*i,e[2]]),i===1?.045:.025,n===0?5:3);for(let n=0;n<t.length-1;n++){let a=t[n],o=t[n+1],s=Math.hypot(o[0]-a[0],o[1]-a[1],o[2]-a[2]),c=Math.max(1,Math.round(s/i));for(let t=0;t<=c;t++){let n=t/c,i=a[0]+(o[0]-a[0])*n,s=a[1]+(o[1]-a[1])*n,l=a[2]+(o[2]-a[2])*n;q(e,i-.03,s,l-.03,i+.03,s+r,l+.03)}}}}function ud(e,t,n,r,i,a,o,s,c,l=[.42,.44,.46]){if(e.set(K.Paint,l,[0,0,0,0]),q(e,t-i/2,n+.15,r-a/2,t+i/2,n+o,r+a/2,c===0?.05:0),!(c>1)){if(e.set(K.Gunmetal,sd),q(e,t-i/2+.1,n,r-a/2+.1,t+i/2-.1,n+.15,r+a/2-.1),c===0)for(let s=0;s<5;s++)q(e,t-i/2+.12,n+.32+s*(o-.5)/5,r+a/2,t+i/2-.12,n+.36+s*(o-.5)/5,r+a/2+.03);for(let l=0;l<s;l++){let u=t-i/2+i*(l+.5)/s,d=Math.min(i/s,a)*.4,f=c===0?14:8;e.with(cd([u,n+o,r]),()=>{if(e.set(K.Gunmetal,od),e.lathe([[d,0],[d,.12],[d*.9,.12],[d*.9,.02]],f),e.set(K.Rubber,Eu.rubber),e.lathe([[d*.9,.02],[0,.02]],f),c===0){e.set(K.Gunmetal,od);for(let t=0;t<4;t++){let n=t*Math.PI/4;e.tube([[Math.cos(n)*d,.11,Math.sin(n)*d],[-Math.cos(n)*d,.11,-Math.sin(n)*d]],.015,3)}}})}}}function dd(e,t,n,r,i,a,o,s,c){let l=o===0?20:10,u=.98;e.with(cd([t,n,r]),()=>{if(e.set(K.Paint,s),e.lathe([[0,u],[i*.97,u],[i,1.05],[i,u+a],[i*.6,u+a+.42],[.12,u+a+.55],[0,u+a+.55]],l,{edgeAt:[2,3]}),o<2){e.set(K.Gunmetal,od);for(let t of[.23,.78]){let n=u+a*t;e.lathe([[i+.01,n-.06],[i+.05,n-.04],[i+.05,n+.04],[i+.01,n+.06]],l)}if(c){e.set(K.Paint,c[0],c[1]);let t=u+a*.5;e.lathe([[i+.015,t-.24],[i+.02,t-.22],[i+.02,t+.22],[i+.015,t+.24]],l)}}e.set(K.Gunmetal,sd);let t=i*.64;for(let[n,r]of[[-t,-t],[t,-t],[-t,t],[t,t]])q(e,n-.07,0,r-.07,n+.07,1,r+.07)})}function fd(e,t,n,r,i,a,o){e.set(K.Slate,[.19,.195,.205]),q(e,t.x0,n-.1,t.z0,t.x1,n+.05,t.z1);let s=.12,c=.26,l=i===0?.03:0;e.set(a,o),q(e,t.x0-s,n-.35,t.z1-c+s,t.x1+s,n+r,t.z1+s,l,{bottom:!0}),q(e,t.x0-s,n-.35,t.z0-s,t.x1+s,n+r,t.z0+c-s,l,{bottom:!0}),q(e,t.x0-s,n-.35,t.z0+c-s,t.x0+c-s,n+r,t.z1-c+s,l,{bottom:!0}),q(e,t.x1-c+s,n-.35,t.z0+c-s,t.x1+s,n+r,t.z1-c+s,l,{bottom:!0})}function pd(e,t,n,r,i){let a=Math.max(t.x0,n.x0)+.5,o=Math.min(t.x1,n.x1)-.5,s=Math.max(t.z0,n.z0)+.5,c=Math.min(t.z1,n.z1)-.5;if(e.set(K.Rubber,[.05,.053,.06]),q(e,a,t.y1-.1,s,o,n.y0+.1,c),i>0){e.set(K.Emit,r,rd(i));let t=n.y0-.12;q(e,a-.04,t,c-.02,o+.04,t+.06,c+.04),q(e,o-.02,t,s,o+.04,t+.06,c),q(e,a-.04,t,s,a+.02,t+.06,c)}e.set(K.Slate,[.2,.205,.215]);let l=n.x1-n.x0,u=n.z1-n.z0;e.face([[n.x0,n.y0,n.z0],[n.x1,n.y0,n.z0],[n.x1,n.y0,n.z1],[n.x0,n.y0,n.z1]],[0,-1,0],[[0,0],[l,0],[l,u],[0,u]])}var md=[[1,.66,.34],[1,.74,.46],[.72,.85,1],[.08,.09,.11]];function hd(e,t,n,r,i,a,o,s){let c=n===`x+`?{x:[0,0,-1],z:[1,0,0]}:n===`x-`?{x:[0,0,1],z:[-1,0,0]}:{x:[1,0,0],z:[0,0,1]};e.with({x:c.x,y:[0,1,0],z:c.z,t},()=>{e.set(o,s),q(e,-1.12,0,-.1,1.12,2,r,a===0?.16:0,{bottom:!0}),a===0&&(e.set(K.Gunmetal,sd),q(e,-.85,.25,-.05,.85,2.05,r*.55))});let l=[t[0]+c.z[0]*r,t[1]+1.02,t[2]+c.z[2]*r],u=a===0?22:a===1?10:6;e.with({x:c.x,y:c.z,z:[0,-1,0],t:l},()=>{e.set(K.Gunmetal,od),a<2&&e.lathe([[.72,-.01],[.72,.07],[.6,.09],[.58,.02]],u),e.set(K.Emit,md[i],rd(i===3?.4:3.2)),e.lathe([[.58,.02],[0,.02]],u),a===0&&(e.set(K.Rubber,Eu.rubber),e.tube([[0,.05,-.58],[0,.05,.58]],.022,4))})}function gd(e,t,n,r,i,a){if(!(a>1)){e.set(K.Gunmetal,od),e.tube([[t,n,r],[t,n+i,r]],[.09,.04],a===0?6:4,{capEnd:!0});for(let[a,o]of[[.52,.6],[.72,.42],[.87,.28]])e.tube([[t-o,n+i*a,r],[t+o,n+i*a,r]],.025,4);e.set(K.Emit,[1,.1,.06],rd(9,1)),q(e,t-.07,n+i,r-.07,t+.07,n+i+.16,r+.07)}}function _d(e,t,n,r,i,a,o,s,c=3.4,l=1){if(s>1)return;let u=t>0?n:n-l,d=t>0?n+l:n,f=t>0?n+l:n-l;for(let n=0;n<=a;n++){let l=i+n*o;if(e.set(K.Gunmetal,sd),q(e,u,l-.1,r-.9,d,l,r+c+.9,0,{bottom:!0}),e.reveal=Math.max(e.reveal,l),ld(e,[[f,l,r-.88],[f,l,r+c+.88]],Math.max(s,1),.95,1.3),n===a)break;let p=!(n&1),m=p?r:r+c,h=p?r+c:r;e.set(K.Gunmetal,od);let g=s===0?11:0,_=f-t*.42;for(let t=0;t<g;t++){let n=(t+.5)/g,r=m+(h-m)*n;q(e,_-.36,l+o*n-.03,r-.14,_+.36,l+o*n+.02,r+.14,0,{bottom:!0})}for(let t of[-.4,.4])e.tube([[_+t,l,m],[_+t,l+o,h]],.06,4)}}var vd=e=>Math.max(0,Math.min(255,Math.round((e+32)*2))),yd=(e,t,n)=>e<t?t:e>n?n:e,bd=Eu.gunmetalDark,xd=Eu.gunmetal,Sd=[.72,.88,1],Cd=[.498,.914,1],wd=[[.205,.21,.222],[.235,.236,.242],[.175,.182,.198],[.22,.212,.206]],Td=[[.125,.13,.142],[.145,.147,.152],[.11,.118,.134],[.15,.143,.14]],Ed=[.24,.25,.262],ef=4.6,tf=5.05,nf=.5;function rf(e,t=`tower`,n=0){let r=new cc,i={tiers:[],signs:[]};for(let t=0;t<3;t++)r.beginLod(t),i=af(r,e,Math.max(t,n));return{mesh:r.finish(t,[520,170]),info:i}}function af(e,t,n){let r=vt(t.seed),i=[],a=t.w/2,o=t.d/2,s=Math.min(-.6,t.foot),c=t.loud??r.float(),l=n===0?.04:0,u=wd[r.int(wd.length)],d=Td[r.int(Td.length)],f=r.range(3,3.4),p=r.float(),m=p<.5?`stack`:p<.76?`slab`:`capsule`,h=Math.max(1,Math.round((t.height-tf)/f)),g=m===`capsule`?1:h>=9?3:h>=4?2:1,_=g===3?[.44,.34,.22]:g===2?[.6,.4]:[1],v=[],y=m===`capsule`&&t.w>=7?1.35:0,b=-a+r.range(.5,1)+y,x=a-r.range(.5,1)-y,S=-o+r.range(.4,.9),C=o-r.range(.9,1.6)-y,w=tf,T=h;for(let e=0;e<g;e++){let t=e===g-1?Math.max(1,T):Math.max(1,Math.round(h*_[e]));if(T-=t,e>0){let e=r.range(.7,1.9),t=r.range(.7,1.9),n=r.float()<.45?r.range(.5,.95):0,i=r.float()<.5;if(b+=i?e:n>0?-n:.5,x-=i?n>0?-n:.5:t,b=Math.max(b,-a-.4),x=Math.min(x,a+.4),C-=r.range(.7,1.8),S+=r.range(0,1.2),x-b<4.4){let e=(b+x)/2;b=e-2.2,x=e+2.2}if(C-S<4.2){let e=(S+C)/2;S=e-2.1,C=e+2.1}w+=nf}let n=r.float()<.25+.6*c;v.push({x0:b,x1:x,z0:S,z1:C,y0:w,y1:w+t*f,style:+!!n,company:n,n:t}),w+=t*f}let E=v[v.length-1],D=E.y1;e.stage=ys.Frame,e.reveal=0,e.seed=1,e.set(K.Steel,Eu.steel);let O=t=>{let r=.25,i=.15,a=[[t.x0+r,t.z0+r],[t.x1-r,t.z0+r],[t.x0+r,t.z1-r],[t.x1-r,t.z1-r]];if(n<2)for(let[e,n]of[[Math.floor((t.x1-t.x0)/4.2),0],[Math.floor((t.z1-t.z0)/4.2),1]])for(let i=1;i<=e;i++){let o=i/(e+1),s=t.x0+(t.x1-t.x0)*o,c=t.z0+(t.z1-t.z0)*o;n?a.push([t.x0+r,c],[t.x1-r,c]):a.push([s,t.z0+r],[s,t.z1-r])}for(let[n,r]of a)q(e,n-i,t.y0,r-i,n+i,t.y1,r+i);for(let n=t.y0;n<t.y1-.5;n+=f)q(e,t.x0+.12,n-.12,t.z0+.12,t.x1-.12,n+.12,t.z1-.12,0,{bottom:!0})},k={x0:-a,x1:a,z0:-o,z1:o,y0:s,y1:ef};for(let e of[k,...v])O(e);if(n<2){e.stage=ys.Head;for(let t of[k,...v]){e.set(K.Steel,Eu.steel,[0,0,vd(t.y0-.4),vd(t.y1+.4)]);let n=.55,r=.22,i=.1,a=.55;q(e,t.x0-n-r,i,t.z1+n-r,t.x1+n+r,a,t.z1+n+r,.04,{bottom:!0}),q(e,t.x0-n-r,i,t.z0-n-r,t.x1+n+r,a,t.z0-n+r,.04,{bottom:!0}),q(e,t.x0-n-r,i,t.z0-n+r,t.x0-n+r,a,t.z1+n-r,.04,{bottom:!0}),q(e,t.x1+n-r,i,t.z0-n+r,t.x1+n+r,a,t.z1+n-r,.04,{bottom:!0});for(let[r,i]of[[t.x0-n,t.z0-n],[t.x1+n,t.z0-n],[t.x0-n,t.z1+n],[t.x1+n,t.z1+n]])q(e,r-.16,a,i-.16,r+.16,2.1500000000000004,i+.16)}}e.stage=ys.Shell,e.seed=2,e.set(K.Slate,u);let A=ef-s,j=t.w,M=t.d;if(e.face([[a,s,o],[a,s,-o],[a,ef,-o],[a,ef,o]],[1,0,0],[[0,0],[M,0],[M,A],[0,A]]),e.face([[-a,s,-o],[-a,s,o],[-a,ef,o],[-a,ef,-o]],[-1,0,0],[[0,0],[M,0],[M,A],[0,A]]),e.face([[a,s,-o],[-a,s,-o],[-a,ef,-o],[a,ef,-o]],[0,0,-1],[[0,0],[j,0],[j,A],[0,A]]),e.face([[-a,s,o],[a,s,o],[a,0,o],[-a,0,o]],[0,0,1],[[0,0],[j,0],[j,-s],[0,-s]]),e.set(K.Facade,xd,[j/Math.max(1,Math.round(j/2.9))*32,ef*32,3,0]),e.face([[-a,0,o],[a,0,o],[a,ef,o],[-a,ef,o]],[0,0,1],[[0,0],[j,0],[j,ef],[0,ef]]),e.set(K.Slate,u),q(e,-a-.1,ef,-o-.1,a+.1,tf,o+.1,l,{bottom:!0}),-s>3&&n<2){let t=Math.max(1,Math.round(j/5)),n=Math.max(1,Math.round(M/5));for(let n=0;n<=t;n++){let r=-a+j*n/t;q(e,r-.3,s,-o-.6,r+.3,4.3,-o+.05)}for(let t=1;t<n;t++){let r=-o+M*t/n;for(let t of[-1,1])q(e,t>0?a-.05:-a-.6,s,r-.3,t>0?a+.6:-a+.05,4.3,r+.3)}}if(v.forEach((t,i)=>{e.seed=3+i;let a=r.range(1.7,2.4),o=m===`capsule`?1:t.style;ad(e,t.x0,t.x1,t.z0,t.z1,t.y0,t.y1,o,f,a,d,Math.ceil(t.y0/f)*f-t.y0,15,t.company),e.set(K.Slate,u);let s=.2;for(let[n,r]of[[t.x0,t.z0],[t.x1,t.z0],[t.x0,t.z1],[t.x1,t.z1]])q(e,n-s,t.y0,r-s,n+s,t.y1,r+s,l);if(n<2)for(let n=1;n<t.n;n++){let r=t.y0+n*f,i=.1,a=.09;q(e,t.x0-i,r-a,t.z1,t.x1+i,r+a,t.z1+i,0,{bottom:!0}),q(e,t.x1,r-a,t.z0,t.x1+i,r+a,t.z1,0,{bottom:!0}),q(e,t.x0-i,r-a,t.z0,t.x0,r+a,t.z1,0,{bottom:!0})}i>0&&pd(e,v[i-1],t,Sd,n<2?2:0),fd(e,t,t.y1,i===g-1?.9:.4,n,K.Slate,u)}),m===`slab`){let t=r.float()<.5?-1:1,i=2.3,o=t>0?E.x1+.2:E.x0-.2,s=D+r.range(2.2,3.6),c=yd(r.range(E.z0+1.2,E.z1-1.6),E.z0+1.2,E.z1-1.6),d=yd(Math.min(o,o-t*i),-a-.4,a+.4),p=yd(Math.max(o,o-t*i),-a-.4,a+.4);e.set(K.Slate,u),q(e,d,tf,c-1.2,p,s,c+1.4,l),e.set(K.Emit,Sd,rd(2));let m=t>0?p:d;if(n<2)for(let n=6.25;n<s-1.4;n+=f)q(e,Math.min(m,m+t*.02),n,c-.25,Math.max(m,m+t*.02),n+1.3,c+.35)}if(of(e,t,u,s,n),e.stage=ys.Extrude,m===`capsule`){let t=E,i=[.29,.3,.315];e.seed=8;for(let a of[`z+`,`x+`,`x-`]){let o=a===`z+`?t.x1-t.x0:t.z1-t.z0,s=Math.max(1,Math.floor((o+.2)/2.5)),c=o/s;for(let l=t.y0+.35;l<t.y1-1.9;l+=2.3)for(let u=0;u<s;u++){let s=-o/2+c*(u+.5),d=r.float(),f=r.float(),p=r.range(1.05,1.45);if(d<.13)continue;e.reveal=l;let m=f<.34?0:f<.52?1:f<.66?2:3;hd(e,a===`z+`?[(t.x0+t.x1)/2+s,l,t.z1]:[a===`x+`?t.x1:t.x0,l,(t.z0+t.z1)/2+s],a,p,m,n,K.Paint,i)}}}e.reveal=2.8,e.seed=10;{let s=a-.4;e.set(K.Gunmetal,xd),q(e,-s,3.3,o,s,3.46,o+1.3,l,{bottom:!0}),e.set(K.Emit,[1,.84,.62],rd(5)),q(e,-s+.2,3.26,o+.9,s-.2,3.31,o+1.05,0,{bottom:!0}),n===0&&e.lights.push({p:[0,2.8,o+2.4],c:[ed[0]*4,ed[1]*4,ed[2]*4],r:12,late:0});let c=Math.max(1,Math.round(j/5.5));for(let n=0;n<c;n++){if(n>0&&r.float()<.35)continue;let s=Math.min(2.5,j/c-.7),u=s/2.5,d=-a+j*(n+.5)/c,f=4.05,p=o+.2;e.set(K.Gunmetal,bd),q(e,d-s/2-.06,f-u/2-.05,o+.02,d+s/2+.06,f+u/2+.05,p-.005,l),e.set(K.Sign,yu[r.int(yu.length)],[150,1,0,0]),id(e,[d,f,p],[1,0,0],[0,1,0],[0,0,1],s,u,vu(pu(t.seed+n*3))),i.push({c:[d,f,p],n:[0,0,1],w:s,h:u,kind:`shop`})}}let N=v[0];if(m!==`capsule`&&N.n>=2&&N.z1-N.z0>5.4){let t=r.float()<.5?-1:1;e.seed=12,e.reveal=N.y0,_d(e,t,t>0?N.x1+.12:N.x0-.12,N.z0+.9+r.range(0,Math.max(0,N.z1-N.z0-5.4)),N.y0,N.n-1,f,n)}for(let a=0;a<Math.min(v.length,t.height>24?2:1);a++){let o=v[a],s=o.y0+.7,u=Math.min(6.2,o.y1-s-.5),d=u/4;if(u<3.4||a>0&&r.float()>.35+.4*c)continue;let f=r.float()<.5?-1:1,p=(f>0?o.x1:o.x0)+(m===`capsule`?f*1.4:0),h=p+f*(.4+d/2),g=o.z1-.7,_=s+u/2,y=yu[(t.seed>>>5)%yu.length];e.seed=60+a,e.reveal=s,e.set(K.Gunmetal,bd),q(e,h-d/2-.08,_-u/2-.08,g-.16,h+d/2+.08,_+u/2+.08,g+.16,l,{bottom:!0});for(let t of[-.36,.36])q(e,Math.min(p,h),_+u*t-.08,g-.07,Math.max(p,h),_+u*t+.08,g+.07);let b=vu(mu((t.seed>>>3)+a*3));e.set(K.Sign,y,[220,a&1,0,0]),id(e,[h,_,g+.165],[1,0,0],[0,1,0],[0,0,1],d,u,b),id(e,[h,_,g-.165],[-1,0,0],[0,1,0],[0,0,-1],d,u,b),i.push({c:[h,_,g+.165],n:[0,0,1],w:d,h:u,kind:`blade`}),n===0&&e.lights.push({p:[h,_-u*.25,g+3],c:[nd(y[0])*20,nd(y[1])*20,nd(y[2])*20],r:14,late:1})}if(m!==`capsule`&&c>.45&&N.x1-N.x0>5.5&&N.y1-N.y0>5){let n=Math.min(4.6,(N.x1-N.x0)*.6),a=n/2.5,o=r.float()<.5?N.x0+.5+n/2:N.x1-.5-n/2,s=N.y1-.8-a/2,c=N.z1+.36;e.seed=64,e.reveal=s-a/2,e.set(K.Gunmetal,bd),q(e,o-n/2-.08,s-a/2-.08,N.z1,o+n/2+.08,s+a/2+.08,c-.005,l,{bottom:!0}),e.set(K.Sign,yu[(t.seed>>>8)%yu.length],[190,1,0,0]),id(e,[o,s,c],[1,0,0],[0,1,0],[0,0,1],n,a,vu(pu(t.seed+7))),i.push({c:[o,s,c],n:[0,0,1],w:n,h:a,kind:`board`})}if(e.seed=40,n<2&&v.forEach((t,i)=>{let a=v[i+1];e.reveal=t.y1;let o=a?a.x0-t.x0>t.x1-a.x1?[t.x0+.3,a.x0-.2]:[a.x1+.2,t.x1-.3]:[t.x0+.4,t.x1-.4];if(o[1]-o[0]<1)return;let s=o[1]-o[0];for(let i=t.z0+1.1;i<t.z1-.9;i+=2.1){let a=r.float(),c=Math.min(s,2),l=r.range(o[0]+c/2,o[1]-c/2);a<.55?ud(e,l,t.y1+.05,i,c,1.3,r.range(.9,1.3),c>1.5?2:1,n,Ed):a<.78&&s>1.7&&dd(e,l,t.y1+.05,i,.8,r.range(1.4,2.1),n,[.26,.262,.27])}}),m!==`slab`){e.reveal=D,e.set(K.Paint,Ed);let t=E.x0+.5;q(e,t,D,E.z0+.4,t+1.7,D+2.1,E.z0+2.3,l)}if(t.height>18&&r.float()<.55&&E.x1-E.x0>4.6){let r=yd(E.x1-E.x0-.6,4,8.4),a=r/4,o=(E.x0+E.x1)/2,s=D+1.5+a/2,c=E.z1-.35,u=yu[(t.seed>>>11)%yu.length];e.reveal=D+.5,e.set(K.Steel,bd);for(let t of[-.36,0,.36])q(e,o+t*r-.06,D,c-.3,o+t*r+.06,s+a/2,c-.18),n<2&&e.tube([[o+t*r,s,c-.24],[o+t*r,D,c-1.6]],.05,4);q(e,o-r/2-.05,s-a/2-.05,c-.18,o+r/2+.05,s+a/2+.05,c-.02,l,{bottom:!0}),e.set(K.Sign,u,[235,0,0,0]),id(e,[o,s,c],[1,0,0],[0,1,0],[0,0,1],r,a,vu(hu(1))),i.push({c:[o,s,c],n:[0,0,1],w:r,h:a,kind:`roof`}),n===0&&e.lights.push({p:[o,s,c+2.5],c:[nd(u[0])*3,nd(u[1])*3,nd(u[2])*3],r:12,late:1})}if(t.height>20&&(e.reveal=D,gd(e,E.x1-.7,D,E.z0+.7,r.range(3.5,6.5),n)),n<2&&(e.reveal=tf,ld(e,[[-a,tf,o],[a,tf,o]],n)),n===0){if(e.seed=70,m!==`capsule`)for(let t=0,n=7+r.int(9);t<n;t++){let t=v[r.int(v.length)],n=r.int(t.n),i=t.y0+n*f+.2,a=r.int(3);if(e.reveal=i,e.set(K.Paint,Ed),a<2){let n=a?1:-1,o=n>0?t.x1:t.x0,s=r.range(t.z0+.8,t.z1-.8);q(e,Math.min(o,o+n*.48),i,s-.42,Math.max(o,o+n*.48),i+.56,s+.42,.03,{bottom:!0})}else{let n=r.range(t.x0+.8,t.x1-.8);q(e,n-.42,i,t.z1,n+.42,i+.56,t.z1+.46,.03,{bottom:!0})}}e.set(K.Gunmetal,xd),e.reveal=tf;let t=r.float()<.5?-1:1,n=(t<0?N.x0:N.x1)+t*.16;for(let t=0;t<3;t++)e.tube([[n,N.y0,N.z1-.5-t*.26],[n,N.y1-.3-t*.9,N.z1-.5-t*.26]],.05+.02*(t&1),5)}return{tiers:v.map(e=>[e.x0,e.z0,e.x1,e.z1,e.y0,e.y1]),signs:i}}function of(e,t,n,r,i){let a=t.w/2,o=t.d/2,s=t.apron??0;if(s<=.5){e.set(K.Slate,n),q(e,-a-.25,Math.max(r,-1.5),o-.05,a+.25,.12,o+.75,i===0?.02:0);return}let c=-a-.3,l=a+.3,u=t.ground??(()=>0),d=.16,f=.42,p=o+s,m=(e,t,n)=>{for(let r=0;r<=8;r++)n=t(n,u(c+(l-c)*r/8,e));return n},h=[],g=o-.05,_=.05,v=o+1.3;for(;g<p-.05;){let e=Math.max(v,g+f);for(;e<p&&m(e+f,Math.max,-1/0)+.05>=_-d*.5;)e+=f;e=Math.min(e,p),h.push([g,e,_]),g=e,v=0,_=Math.max(m(Math.min(p,g+f),Math.max,-1/0)+.05,_-d)}e.stage=ys.Step;let y=Math.max(r,-30)+.5,b=h[h.length-1];(i===2?[[h[0][0],b[1],h[0][2]]]:h).forEach(([t,r,a],o)=>{e.reveal=y+Math.min(o,60)*.5;let s=Math.min(a-.3,Math.min(m(t,Math.min,1/0),m(r,Math.min,1/0))-.35);if(e.set(K.Slate,Eu.slate),q(e,c,s,t,l,a,r,i===0?.02:0),i<2){e.set(K.Slate,n);for(let n of[c-.02,l-.2])q(e,n,s,t,n+.22,a+.16,r)}}),i<2&&(e.set(K.Emit,Cd,rd(3)),q(e,c+.25,b[2]-.01,b[1]-.1,l-.25,b[2]+.012,b[1]-.06)),e.stage=ys.Shell}var sf=Eu.gunmetalDark,cf=Eu.gunmetal,lf=[1,.68,.3],uf=[.498,.914,1];function df(){let e=new cc;for(let t=0;t<3;t++){e.beginLod(t),e.stage=ys.Rise,e.seed=1;let n=t===0?8:t===1?6:4,r=t===0?.02:0;e.set(K.Slate,Eu.concrete),q(e,-.2,-.3,-.2,.2,.16,.2,r),e.set(K.Gunmetal,sf),q(e,-.12,.16,-.12,.12,1.15,.12,r),e.set(K.Gunmetal,cf),e.tube([[0,1.1,0],[0,6,0]],[.08,.055],n),t<2&&(e.set(K.Emit,uf,rd(3)),q(e,-.03,.8,.12,.03,1.02,.128)),e.stage=ys.Arm,e.set(K.Gunmetal,cf),e.tube([[0,5.3,0],[0,6.05,.5],[0,6.2,1.35]],[.045,.045,.04],t===0?6:4),q(e,-.17,6.13,1.15,.17,6.25,2.1,r,{bottom:!0}),e.set(K.Emit,lf,rd(15)),q(e,-.13,6.09,1.22,.13,6.135,2.04,0,{bottom:!0}),t===0&&e.lights.push({p:[0,5.7,1.65],c:[74,43,17],r:16,late:0})}return e.finish(`street-light`,[90,30])}function ff(e){let t=new cc,n=yu[e%yu.length],r=vu(mu(1+e*2));for(let i=0;i<3;i++){t.beginLod(i),t.stage=ys.Rise,t.seed=3;let a=i===0?.02:0,o=.92,s=o*4,c=2.9,l=.66;t.set(K.Slate,Eu.concrete),q(t,-.18,-.3,-.18,.18,.14,.18,a),t.set(K.Gunmetal,cf),t.tube([[0,.1,0],[0,6.93,0]],.07,i===0?8:5,{capEnd:!0}),t.stage=ys.Arm,t.set(K.Gunmetal,sf),q(t,l-o/2-.05,2.85,-.1,1.12+.05,6.63,.1,a,{bottom:!0});for(let e of[.12,.88])q(t,0,c+s*e-.04,-.04,l-o/2,c+s*e+.04,.04);t.set(K.Sign,n,[205,e&1,0,0]),id(t,[l,4.74,.105],[1,0,0],[0,1,0],[0,0,1],o,s,r),id(t,[l,4.74,-.105],[-1,0,0],[0,1,0],[0,0,-1],o,s,r),i===0&&t.lights.push({p:[l,2.6,0],c:[nd(n[0])*14,nd(n[1])*14,nd(n[2])*14],r:9,late:1})}return t.finish(`sign-pole`,[110,35])}var pf=[8.6,9.8,11];function mf(){let e=new cc;for(let t=0;t<3;t++){e.beginLod(t),e.stage=ys.Rise,e.seed=7;let n=t===0?8:5;e.set(K.Slate,Eu.concrete),q(e,-.22,-.3,-.22,.22,.2,.22,t===0?.02:0),e.set(K.Gunmetal,sf),e.tube([[0,.15,0],[0,11.6,0]],[.12,.075],n,{capEnd:!0}),e.stage=ys.Arm;for(let[n,r]of pf.entries()){e.set(K.Gunmetal,cf);let i=.75-n*.12;if(q(e,-i,r-.06,-.05,i,r+.06,.05,0,{bottom:!0}),t===0){e.set(K.Slate,[.5,.5,.5]);for(let t of[-1,0,1])e.with(cd([t*(i-.08),r+.06,0]),()=>e.lathe([[.045,0],[.06,.04],[.035,.08],[.055,.12],[0,.16]],8))}}t<2&&(e.with(cd([.27,6.7,0]),()=>{e.set(K.Paint,[.27,.275,.285]),e.lathe([[0,0],[.2,0],[.2,.85],[.12,.93],[0,.93]],t===0?12:6,{edgeAt:[1,2]})}),e.set(K.Paint,[.24,.245,.26]),q(e,-.17,1.5,.08,.17,2.2,.28,t===0?.015:0,{bottom:!0}))}return e.finish(`utility-mast`,[110,35])}function hf(e=1.25){let t=new cc;for(let n=0;n<2;n++){t.beginLod(n),t.stage=ys.Rise,t.seed=5;let r=n===0?24:12;t.set(K.Slate,Eu.concrete),t.lathe([[e,-.2],[e,.07],[e-.16,.07],[e-.16,-.1]],r,{edgeAt:[1,2]}),t.set(K.Gunmetal,sf),t.lathe([[e-.16,.04],[.4,.04],[.4,-.2]],r),t.set(K.Emit,uf,rd(2)),t.lathe([[e-.16,.055],[e-.19,.055]],r)}return t.finish(`tree-grate`,[25])}function gf(e,t){let n=new cc,r=2.7;for(let i=0;i<2;i++){n.beginLod(i),n.stage=ys.Span,n.seed=6;let a=(n,r,i)=>[n,r+t*i/e,i],o=(t,r,i,o)=>{let s=(t,n)=>[a(t,n,0),a(t,n,e)],c=r-t,l=o-i,[u,d]=s(t,i),[f,p]=s(r,i),[m,h]=s(r,o),[g,_]=s(t,o);n.face([f,p,h,m],[1,0,0],[[0,0],[e,0],[e,l],[0,l]]),n.face([d,u,g,_],[-1,0,0],[[e,0],[0,0],[0,l],[e,l]]),n.face([g,m,h,_],[0,1,0],[[0,0],[c,0],[c,e],[0,e]]),n.face([f,u,d,p],[0,-1,0],[[c,0],[0,0],[0,e],[c,e]])};n.set(K.Slate,[.22,.225,.235]),o(-1.5,1.5,-.45,0),o(-1.6,1.6,r,2.9800000000000004),n.set(K.Glass,Eu.glass);for(let t of[1,-1]){let i=t*1.35,o=t>0?[a(i,0,0),a(i,0,e),a(i,r,e),a(i,r,0)]:[a(i,0,e),a(i,0,0),a(i,r,0),a(i,r,e)];n.face(o,[t,0,0],t>0?[[0,0],[e,0],[e,r],[0,r]]:[[e,0],[0,0],[0,r],[e,r]])}n.set(K.Gunmetal,cf);for(let t=0,i=Math.max(2,Math.round(e/2.2));t<=i;t++)for(let o of[1,-1]){let s=a(o*1.4000000000000001,0,e*t/i);q(n,s[0]-.07,s[1],s[2]-.09,s[0]+.07,s[1]+r,s[2]+.09)}n.set(K.Emit,uf,rd(4));for(let t of[1,-1])n.tube([a(t*1.52,-.12,.3),a(t*1.52,-.12,e-.3)],.025,4);i===0&&(n.set(K.Gunmetal,sf),n.tube([a(.5,-.55,0),a(.5,-.55,e)],.08,6),n.tube([a(.2,-.53,0),a(.2,-.53,e)],.05,5))}return n.finish(`skybridge`,[40])}function _f(e,t,n,r){let i=[];for(let a=0;a<=r;a++){let o=a/r;i.push([0,t*o-n*4*o*(1-o),e*o])}return i}function vf(e,t,n,r=.03){let i=new cc;for(let a=0;a<2;a++){i.beginLod(a),i.stage=ys.Span,i.seed=7,i.set(K.Rubber,Eu.rubber);let o=a===0?Math.max(8,Math.round(e/1.2)):6;i.tube(_f(e,t,n,o),r,a===0?5:3),a===0&&i.tube(_f(e,t,n*1.5,o).map(e=>[.14,e[1],e[2]]),r*.7,4)}return i.finish(`cable`,[12])}function yf(e,t,n,r,i=!1){let a=new cc,o=Math.max(3,Math.round(e/(i?4.6:3.2)));for(let s=0;s<2;s++){a.beginLod(s);let c=vt(r);a.stage=ys.Span,a.seed=8,a.set(K.Rubber,Eu.rubber),a.tube(_f(e,t,n,s===0?Math.max(10,o*3):6),.024,s===0?4:3);for(let l=1;l<o;l++){let u=l/o,d=t*u-n*4*u*(1-u),f=e*u;if(i){let e=1.15+.35*c.float(),t=e/2.5,n=d-.35-t/2,i=vu(pu(r+l*13));if(c.float()<.25)continue;if(s===0){a.set(K.Rubber,Eu.rubber);for(let r of[-.3,.3])a.tube([[0,d,f+r*e],[0,n+t/2+.05,f+r*e]],.01,3)}a.set(K.Gunmetal,sf),q(a,-.06,n-t/2-.05,f-e/2-.05,.06,n+t/2+.05,f+e/2+.05,s===0?.015:0,{bottom:!0}),a.set(K.Sign,yu[(r+l*5)%yu.length],[185,1,0,0]),id(a,[.065,n,f],[0,0,-1],[0,1,0],[1,0,0],e,t,i),id(a,[-.065,n,f],[0,0,1],[0,1,0],[-1,0,0],e,t,i)}else a.with(cd([0,d-.05,f]),()=>{let e=s===0?10:5;a.set(K.Gunmetal,sf),a.lathe([[0,.05],[.05,.03],[.17,-.12],[.18,-.15],[.09,-.13]],e),a.set(K.Emit,lf,rd(13)),a.lathe([[.09,-.13],[.1,-.2],[.06,-.27],[0,-.29]],e)})}}return a.finish(i?`sign-line`:`lamp-line`,[16])}var bf=[.498,.914,1],xf=yu[0],Sf=[1,.7,.33],Cf=[.8,.9,1],wf=[1,1,1],Tf=Eu.gunmetalDark,Ef=Eu.gunmetal,ep=Eu.ivory,tp=Eu.concrete,np=.3,rp=5,ip=5.9,ap={x0:-7.8,x1:2.4,z0:-6.9,z1:.1,y0:ip,y1:13},op={x0:-6.4,x1:4,z0:-6.2,z1:-.4,y0:13.6,y1:18.6},sp={x0:-5.2,x1:1.4,z0:-5.5,z1:-1.3,y0:19.1,y1:22.1},cp=[[9.9,20.4,.8,5.2]],lp=[[-10.2,10.2,-7.8,9.4],[-12.6,-10.2,-2.4,8.6],[15,16.6,2.2,3.8]],up=(e,t,n,r=6)=>e.tube(t,n,r,{capStart:!0,capEnd:!0});function dp(e,t){let n=t===0?.04:0;e.seed=1,e.set(K.Slate,tp),q(e,-10.2,-.7,-7.8,10.2,.14,9.4,n),q(e,-9.8,.1,-7.4,9.8,np,8.9,n),t<2&&(e.set(K.Emit,bf,rd(2.6)),q(e,-9.6,.2,8.89,9.6,.235,8.915),q(e,9.79,.2,-7.2,9.815,.235,8.7),q(e,-9.815,.2,-7.2,-9.79,.235,8.7),e.set(K.Paint,[.62,.64,.66]),q(e,-9.2,np,7.95,9.2,.312,8.3));let r=-8.6,i=8.6,a=-6.6,o=3.4,s=4.7;ad(e,r,i,a,o,np,rp,3,s,2.45,Ef,4.4,9),e.set(K.Slate,tp),e.face([[i,np,o],[i,np,a],[i,rp,a],[i,rp,o]],[1,0,0],[[0,0],[10,0],[10,s],[0,s]]),e.face([[i,np,a],[r,np,a],[r,rp,a],[i,rp,a]],[0,0,-1],[[0,0],[17.2,0],[17.2,s],[0,s]]);let c=(t,r,o,s)=>{let c=(e,n,o)=>t===`x`?[i+o,n,r-e]:[r-e,n,a-o],l=t===`x`?[1,0,0]:[0,0,-1];e.set(K.Paint,[.3,.32,.34],[0,1,0,0]),e.face([c(-o/2,np,.03),c(o/2,np,.03),c(o/2,np+s,.03),c(-o/2,np+s,.03)],l,[[0,0],[o,0],[o,s],[0,s]]),e.set(K.Gunmetal,Tf);let u=(t,r,i,a,o)=>{let s=c(t,i,0),l=c(r,a,o);q(e,Math.min(s[0],l[0]),i,Math.min(s[2],l[2]),Math.max(s[0],l[0]),a,Math.max(s[2],l[2]),n)};u(-o/2-.18,-o/2,np,np+s+.2,.22),u(o/2,o/2+.18,np,np+s+.2,.22),u(-o/2-.18,o/2+.18,np+s,np+s+.35,.42),e.set(K.Emit,Sf,rd(9)),u(-.5,.5,np+s-.06,np+s,.36)};t<2&&(c(`x`,.6,3.4,3.1),c(`x`,-4.2,2.6,3.1),c(`z`,-5,3.4,3.1),c(`z`,.2,3.4,3.1),c(`z`,5.2,3.4,3.1));for(let r of[-9,-6.1,-3.2,3.2,6.1,9])e.set(K.Gunmetal,Tf),q(e,r-.36,np,6.54,r+.36,1.05,7.26,n),e.set(K.Ivory,ep),q(e,r-.29,1.05,6.61,r+.29,4.5,7.19,n),e.set(K.Gunmetal,Ef),q(e,r-.42,4.5,6.48,r+.42,rp,7.32,n,{bottom:!0}),t===0&&(e.set(K.Emit,Sf,rd(6)),q(e,r-.31,4.38,6.59,r+.31,4.4399999999999995,7.21));if(t<2)for(let t of[-6.2,-2.4,1.6])e.set(K.Ivory,ep),q(e,-9.5,np,t-.25,-9.05,rp,t+.25,n);if(e.set(K.Ivory,ep),q(e,-2.75,np,3.3,-2.2,4.3,5.7,n),q(e,2.2,np,3.3,2.75,4.3,5.7,n),q(e,-2.75,4,3.3,2.75,4.75,5.8,n,{bottom:!0}),e.set(K.Emit,Cf,rd(6)),q(e,-2,3.95,3.7,2,4,5.4,0,{bottom:!0}),t<2&&(e.set(K.Emit,wf,rd(8,0,1)),q(e,-2.5,4.36,5.8,2.5,4.42,5.83),t===0))for(let t of[-1.4,-.47,.47,1.4])e.set(K.Gunmetal,Ef),q(e,t-.12,np,3.9,t+.12,1.25,5,.03),e.set(K.Emit,bf,rd(5)),q(e,t-.05,1.25,4.7,t+.05,1.265,4.9);e.set(K.Emit,[1,.86,.66],rd(5));for(let[t,n]of[[-8.6,-6.5],[-5.7,-3.6],[-1.2,1.2],[3.6,5.7],[6.5,8.6]])q(e,t,4.95,5.6,n,4.99,5.85,0,{bottom:!0});let l=(t,r,i,a)=>{let s=a/2.5,c=4.28;e.set(K.Gunmetal,Tf),q(e,t-a/2-.06,c-s/2-.05,o,t+a/2+.06,c+s/2+.05,3.6,n),e.set(K.Sign,i,[150,1,0,0]),id(e,[t,c,3.605],[1,0,0],[0,1,0],[0,0,1],a,s,vu(fu(r)))};l(-6.2,4,xf,2.9),l(6.2,5,Cf,2.9);for(let[n,r]of[[-8.6,-6.5],[-5.7,-3.6],[3.6,5.7],[6.5,8.6]]){let i=4.45,a=3.85,o=7.2,s=8.75;e.set(K.Cloth,Eu.white,[0,2,0,0]);let c=ec([0,1.5499999999999998,.6000000000000001]);if(e.face([[n,i,o],[r,i,o],[r,a,s],[n,a,s]],c,[[20,20],[22,20],[22,21.6],[20,21.6]]),e.face([[n,i,o],[r,i,o],[r,a,s],[n,a,s]],[-c[0],-c[1],-c[2]],[[20,20],[22,20],[22,21.6],[20,21.6]]),e.face([[n,a,s],[r,a,s],[r,3.5300000000000002,s],[n,3.5300000000000002,s]],[0,0,1],[[20,20],[22,20],[22,20.3],[20,20.3]],1),t===0){e.set(K.Gunmetal,Ef);for(let t of[n+.03,r-.03])e.tube([[t,3.95,o],[t,3.83,s]],.022,4)}}if(t===0){for(let[t,n,r]of[[4.5,bf,4],[5.55,xf,4],[-4.6,Cf,4.5]]){e.set(K.Paint,[.12,.125,.135]),q(e,t-.48,np,3.42,t+.48,2.25,4.2,.04),e.set(K.Emit,n,rd(r)),q(e,t-.4,1.02,4.2,t+.24,2.12,4.212),e.set(K.Rubber,Eu.rubber);for(let n=1;n<4;n++)q(e,t-.4,1.02+n*.27,4.212,t+.24,1.05+n*.27,4.22);for(let n=1;n<4;n++)q(e,t-.4+n*.16,1.02,4.212,t-.385+n*.16,2.12,4.22);q(e,t-.3,.5800000000000001,4.2,t+.3,.8,4.215)}e.set(K.Slate,tp),q(e,-8,np,5,-5.8,.72,5.5,.03)}for(let t of[-9.05,9.05])e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[t,np,8.35]},()=>{e.set(K.Gunmetal,Tf),q(e,-.45,0,-.42,.45,.75,.42,n),e.set(K.Ivory,ep),q(e,-.5,.75,-.47,.5,.95,.47,n),q(e,-.5,3.55,-.47,.5,3.95,.47,n,{bottom:!0}),e.set(K.Gunmetal,Ef);for(let[t,n]of[[-.36,-.33],[.36,-.33],[-.36,.33],[.36,.33]])q(e,t-.05,.95,n-.05,t+.05,3.55,n+.05);e.set(K.Emit,bf,rd(9)),e.lathe([[.2,.98],[.23,1.1],[.23,3.4],[.2,3.52]],14),e.set(K.Gunmetal,Ef);for(let t of[1.55,2.25,2.95])e.lathe([[.25,t-.04],[.28,t-.02],[.28,t+.02],[.25,t+.04]],14)})}function fp(e,t){let n=t===0?.04:0;if(e.seed=2,e.set(K.Slate,[.25,.255,.265]),q(e,-9.9,rp,-7.2,9.9,ip,7.75,0,{bottom:!0}),e.set(K.Ivory,ep),q(e,-10.05,5.22,7.7,10.05,6.0200000000000005,7.95,n,{bottom:!0}),q(e,-10.05,5.22,-7.35,10.05,6.0200000000000005,-7.1,n,{bottom:!0}),q(e,-10.05,5.22,-7.1,-9.8,6.0200000000000005,7.7,n,{bottom:!0}),q(e,9.8,5.22,-7.1,10.05,6.0200000000000005,1.1,n,{bottom:!0}),q(e,9.8,5.22,4.9,10.05,6.0200000000000005,7.7,n,{bottom:!0}),t<2&&(e.set(K.Emit,wf,rd(5,0,1)),q(e,-9.95,5.12,7.86,9.95,5.17,7.89),q(e,-9.98,5.12,-7.2,-9.95,5.17,7.8)),e.set(K.Slate,tp),q(e,9.9,4.85,1.3,19.4,ip,4.7,n,{bottom:!0}),q(e,9.9,ip,1.3,19.4,6.45,1.55,n),q(e,9.9,ip,4.45,19.4,6.45,4.7,n),q(e,15.05,-.7,2.25,16.55,4,3.75,n),q(e,14.75,4,1.6,16.85,4.85,4.4,n,{bottom:!0}),e.set(K.Ivory,ep),q(e,9.9,5.1,4.7,19.2,6.1000000000000005,4.78,n,{bottom:!0}),q(e,9.9,5.1,1.22,19.2,6.1000000000000005,1.3,n,{bottom:!0}),t<2){e.set(K.Gunmetal,[.26,.18,.13]);for(let t=0;t<7;t++)for(let n of[5.05,5.75]){let r=1.6+t*.47,i=.5+(t*7+(n>5.3?3:0))%5*.16;e.tube([[19.35,n,r],[19.4+i,n-.03*t%.1,r]],.028,4)}e.set(K.Gunmetal,Tf),up(e,[[9.9,4.7,1.75],[14.7,4.7,1.75]],.09),up(e,[[9.9,4.7,2.05],[14.7,4.7,2.05]],.06)}e.set(K.Gunmetal,Ef),q(e,-9.7,ip,2.55,18.4,6.300000000000001,3.45,n),q(e,17.9,ip,1.9,18.4,7.4,4.1,n),e.set(K.Paint,[.78,.78,.76]),q(e,17.84,6.65,1.95,17.9,7.25,4.05),e.set(K.Emit,[1,.14,.1],rd(8));for(let t of[2.2,3.8])q(e,17.95,7.4,t-.12,18.2,7.6000000000000005,t+.12,.03);if(t<2&&(e.set(K.Paint,[.72,.73,.72]),q(e,-9.6,ip,4.75,9.7,5.92,4.95),e.set(K.Emit,Cf,rd(3)),q(e,-9.6,5.78,4.6,9.7,5.82,4.66)),t===0)for(let t of[-5.6,-1,3.6]){e.set(K.Gunmetal,Ef),q(e,t-.9,6.260000000000001,6.2,t+.9,6.36,6.65,.02);for(let n of[-.7,.7])q(e,t+n-.05,ip,6.3,t+n+.05,6.260000000000001,6.55)}ld(e,[[-9.75,ip,.9],[-9.75,ip,7.55],[9.75,ip,7.55],[9.75,ip,4.9]],t),ld(e,[[9.75,ip,.9],[9.75,ip,-7.05],[2.7,ip,-7.05]],t);{let t=6.4,r=t/4,i=5.6,a=6.8500000000000005;e.set(K.Gunmetal,Tf),q(e,i-t/2-.1,a-r/2-.08,7.720000000000001,8.9,7.73,7.960000000000001,n,{bottom:!0}),e.set(K.Emit,wf,rd(9,0,1)),q(e,i-t/2-.1,a-r/2-.13,7.78,8.9,a-r/2-.08,7.9),e.set(K.Sign,Cf,[165,1,0,0]),id(e,[i,a,7.98],[1,0,0],[0,1,0],[0,0,1],t,r,vu(hu(0)))}{let r=-12.4,i=-10.3,a=8.3,o=-1.4,s=t===0?26:t===1?10:1;if(e.set(K.Slate,tp),s>1)for(let t=0;t<s;t++){let n=a+-9.700000000000001*t/s,o=a+-9.700000000000001*(t+1)/s,c=ip*(t+1)/s;q(e,r,Math.max(-.5,c-.55),o,i,c,n,0,{bottom:!0})}q(e,r,5.4,-2.4,-9.9,ip,o,n,{bottom:!0});for(let t of[-12.52,i]){let n=e=>(a-e)/9.700000000000001*ip;e.set(K.Ivory,ep);let r=(e,r,i)=>[t+i,Math.max(-.4,n(e)+r),e];for(let[t,n]of[[0,-1],[.12,1]])e.face([r(a,-.55,t),r(o,-.55,t),r(o,.75,t),r(a,.75,t)],[n,0,0],[[0,0],[9.7,0],[9.7,1.3],[0,1.3]]);e.face([r(a,.75,0),r(o,.75,0),r(o,.75,.12),r(a,.75,.12)],ec([0,9.7,ip]),[[0,0],[11,0],[11,.12],[0,.12]]),e.face([r(a,-.55,0),r(a,.75,0),r(a,.75,.12),r(a,-.55,.12)],[0,0,1])}if(t<2){e.set(K.Emit,Cf,rd(3.5));let t=e=>(a-e)/9.700000000000001*ip+.55;e.tube([[-12.38,t(8.100000000000001),8.100000000000001],[-12.38,t(o),o]],.025,4)}}}function pp(e,t,n,r,i){let a=[[.85,6.32],[1.16,6.55],[1.27,7],[1.3,7.42],[1.28,8.42],[1.14,8.92],[.72,9.2],[0,9.28]],o=[[K.Gunmetal,Tf,[0,0,0,0]],[K.Ivory,ep,[0,0,0,0]],[K.Paint,Eu.white,[0,0,255,0]],[K.Glass,Eu.glass,[0,0,0,0]],[K.Ivory,ep,[0,0,0,0]],[K.Ivory,ep,[0,0,0,0]],[K.Ivory,ep,[0,0,0,0]]],s=2.9,c=i===0?9:i===1?5:3,l=r<0?[]:[t];if(r<0)for(let e=0;e<=c;e++)l.push(t+s*(e/c)**1.6);if(r>0)for(let e=c;e>=0;e--)l.push(n-s*(e/c)**1.6);else l.push(n);let u=(e,i,a)=>{let o=0;r>0?o=Math.max(0,(e-(n-s))/s):r<0&&(o=Math.max(0,(t+s-e)/s));let c=o*o,l=1-.42*c,u=9.28-1.75*o**2.2;return[e,6.32+(i[1]-6.32)*(u-6.32)/2.96+.18*c*(i[1]<6.6),3+a*i[0]*l]};for(let n=0;n<a.length-1;n++){let[r,i,s]=o[n];e.set(r,i,s);for(let i of[1,-1]){let o=l.map(e=>[u(e,a[n],i),u(e,a[n+1],i)]),s=(e,t)=>{let n=o[e][t],r=o[Math.min(e+1,o.length-1)][t],i=o[Math.max(e-1,0)][t],a=o[e][0],s=o[e][1],c=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],l=[s[0]-a[0],s[1]-a[1],s[2]-a[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=u[1]*(n[1]-7.8)+u[2]*(n[2]-3)<0?-1:1;return ec([u[0]*d,u[1]*d,u[2]*d])},c=r===K.Glass,d=c?.95:0,f=c?2.35:Math.hypot(a[n+1][0]-a[n][0],a[n+1][1]-a[n][1]),p=o.map((n,r)=>[e.v(n[0],s(r,0),(n[0][0]-t)*i,d),e.v(n[1],s(r,1),(n[1][0]-t)*i,f)]);for(let t=0;t<p.length-1;t++)e.quad(p[t][0],p[t+1][0],p[t+1][1],p[t][1])}}let d=(t,n,r)=>{let i=[...a.map(e=>u(t,e,1)),...a.slice(0,-1).reverse().map(e=>u(t,e,-1))];e.set(r?K.Paint:K.Rubber,r?[.03,.035,.045]:Eu.rubber);let o=e.v([t+n*(r?.12:0),r?7.1:7.8,3],[n,0,0]),s=i.map(t=>e.v(t,[n,0,0],t[2],t[1]));for(let t=0;t<s.length;t++)e.tri(o,s[t],s[(t+1)%s.length])};if(d(t,-1,r<0),d(n,1,r>0),r!==0){let i=r>0?n:t;e.set(K.Emit,Cf,rd(13));for(let t of[1,-1])q(e,Math.min(i-r*.1,i+r*.09),6.78,3+t*.5-.16,Math.max(i-r*.1,i+r*.09),6.88,3+t*.5+.16,0,{bottom:!0})}if(i<2){e.set(K.Rubber,Eu.rubber);let i=t+(r<0?s:.4),a=n-(r>0?s:.4),o=Math.max(1,Math.round((a-i)/4));for(let t=0;t<o;t++){let n=i+(a-i)*(t+.5)/o;for(let t of[-.7,0,.7])for(let r of[1,-1])q(e,n+t-.02,6.62,3+r*1.315-.01,n+t+.02,8.6,3+r*1.315+.01)}e.set(K.Paint,[.42,.44,.46]);let c=(i+a)/2;q(e,c-1.5,9.2,2.45,c+1.5,9.5,3.55,.06)}}function mp(e,t){e.seed=4;let n=-7.4,r=.75,i=3.4,a=t===0?14:t===1?7:4,o=e=>10.35+1.15*Math.sin((1-e)*Math.PI*.55)-.55*e*e,s=(e,t,n)=>[e,o(t)+n,r+7.75*t],c=(t,r,i,a,c,l,u)=>{let d=0,f=[],p=null;for(let m=0;m<=l;m++){let h=i+(a-i)*m/l,g=s(t,h,c),_=s(r,h,c),v=.01,y=ec([0,1,-((o(Math.min(1,h+v))-o(Math.max(0,h-v)))/((Math.min(1,h+v)-Math.max(0,h-v))*7.75))]),b=u?y:[0,-y[1],-y[2]];p&&(d+=Math.hypot(g[1]-p[1],g[2]-p[2])),p=g,f.push([e.v(g,b,t-n,d),e.v(_,b,r-n,d)])}for(let t=0;t<l;t++)e.quad(f[t][0],f[t][1],f[t+1][1],f[t+1][0])};for(let r=0;r<5;r++){let o=n+r*i+.14,l=n+(r+1)*i-.14,u=(o+l)/2;if(e.set(K.Paint,Eu.white,[13.44,0,255,0]),c(o,u-.34,0,1,0,a,!0),c(u+.34,l,0,1,0,a,!0),c(u-.34,u+.34,0,.12,0,2,!0),c(u-.34,u+.34,.88,1,0,2,!0),e.set(K.Emit,[.86,.93,1],rd(1.5)),c(u-.34,u+.34,.12,.88,-.02,a,!0),t===0){e.set(K.Gunmetal,Ef);for(let t=0;t<=6;t++){let n=s(u,.12+.76*t/6,0);q(e,u-.36,n[1]-.03,n[2]-.03,u+.36,n[1]+.04,n[2]+.03)}}e.set(K.Paint,[.62,.63,.63]),c(o,l,0,1,-.16,a,!1),t<2&&(e.set(K.Emit,Cf,rd(6)),c(u-.09,u+.09,.1,.9,-.2,4,!1))}e.set(K.Ivory,ep);for(let t=0;t<=5;t++){let o=n+t*i,c=[],l=[];for(let e=0;e<=a;e++){let t=-.03+e/a*1.06,n=Math.max(0,Math.min(1,t)),i=s(o,n,.13);i[2]=r+7.75*t,c.push(i),l.push([o,i[1]-.42-.25*Math.sin(Math.PI*n),i[2]])}e.slab(c,l,[1,0,0],.13)}let l=s(0,1,0);q(e,-7.5,l[1]-.32,l[2]-.05,9.7,l[1]+.05,l[2]+.12,t===0?.03:0,{bottom:!0}),e.set(K.Emit,wf,rd(10,0,1)),q(e,n,l[1]-.38,l[2]+.02,9.6,l[1]-.33,l[2]+.08,0,{bottom:!0});for(let r=0;r<5;r++){let a=n+(r+.5)*i;if(e.set(K.Gunmetal,Tf),e.tube([[a,ip,6.95],[a,8.6,6.95]],[.2,.15],8),t<2)for(let t of[-1,1]){let n=s(a+t*i*.46,.78,-.25);e.tube([[a,8.5,6.95],n],[.13,.08],6);let r=s(a+t*i*.3,.4,-.3);e.tube([[a,8.5,6.95],r],[.12,.07],6)}}}function hp(e,t){let n=t===0?.04:0,r=(r,i,a,o,s,c,l)=>{e.seed=c,ad(e,r.x0,r.x1,r.z0,r.z1,r.y0,r.y1,i,a,o,s,Math.ceil(r.y0/a)*a-r.y0,15,l),e.set(K.Ivory,ep);let u=.24;for(let[t,i]of[[r.x0,r.z0],[r.x1,r.z0],[r.x0,r.z1],[r.x1,r.z1]])q(e,t-u,r.y0,i-u,t+u,r.y1,i+u,n);if(t<2){e.set(K.Gunmetal,Ef);for(let t=r.y0+a;t<r.y1-.5;t+=a)q(e,r.x1,t-.09,r.z0,r.x1+.1,t+.09,r.z1,0,{bottom:!0}),q(e,r.x0-.1,t-.09,r.z0,r.x0,t+.09,r.z1,0,{bottom:!0}),q(e,r.x0,t-.09,r.z1,r.x1,t+.09,r.z1+.1,0,{bottom:!0}),q(e,r.x0,t-.09,r.z0-.1,r.x1,t+.09,r.z0,0,{bottom:!0})}};r(ap,1,3.55,2,Ef,5,!0),r(op,0,2.5,1.75,[.21,.215,.225],6,!1),r(sp,1,3,1.7,Ef,7,!0),pd(e,ap,op,Cf,4),pd(e,op,sp,Cf,4),fd(e,ap,ap.y1,.35,t,K.Ivory,ep),fd(e,op,op.y1,.35,t,K.Ivory,ep),fd(e,sp,sp.y1,.75,t,K.Ivory,ep),e.seed=8;let i=[[ap,6.35,0,[0,3]],[ap,8.55,.25,[1,0]],[ap,10.75,0,[0,2]],[op,13.8,.2,[1,3]],[op,16.1,0,[3,0]]];for(let[n,r,a,o]of i)for(let i=0;i<2;i++)hd(e,[n.x1+.02,r,n.z0+1.55+i*2.55+(i?0:a)],`x+`,1.55+(i?a:0),o[i],t,K.Ivory,ep);{e.seed=9;let r=cu.length,i=8.4,a=i/16,o=a*r,s=-2.2,c=12.55;e.set(K.Gunmetal,Tf),q(e,s-i/2-.28,12.270000000000001,.3999999999999999,2+.28,c+o+.28,.9099999999999999,n,{bottom:!0}),e.set(K.Ivory,ep),q(e,s-i/2-.45,c+o+.28,.32999999999999996,2.45,c+o+.55,1.25,n,{bottom:!0}),e.set(K.Emit,wf,rd(10,0,1)),q(e,s-i/2-.34,12.270000000000001,.75,s-i/2-.28,c+o+.28,.9299999999999999),q(e,2+.28,12.270000000000001,.75,2.34,c+o+.28,.9299999999999999);for(let n=0;n<r;n++){let r=c+o-a*(n+.5);e.set(K.Sign,Eu.white,[110,2,0,n]),id(e,[s,r,.95],[1,0,0],[0,1,0],[0,0,1],i,a*.96,vu(gu(n))),t===0&&(e.set(K.Gunmetal,Ef),q(e,s-i/2,r-a/2-.012,.9199999999999999,2,r-a/2+.012,.98))}if(e.set(K.Gunmetal,Ef),t<2)for(let t of[-3.4,0,3.4])q(e,s+t-.09,13.15,-.4,s+t+.09,13.350000000000001,.44999999999999996)}{e.seed=10;let r=-9.05,i=-.04999999999999999,a=20.4,o=1.75,s=14.6;e.set(K.Gunmetal,Tf);for(let t of[-.92,.92])q(e,r+t-.1,ip,-.16999999999999998,r+t+.1,a,.07,n);if(t<2)for(let t=0;t<4;t++){let n=6.2+t*1.25,r=n+1.25;e.tube([[-9.9,n,i],[-8.200000000000001,r,i]],.045,4),e.tube([[-8.200000000000001,n,i],[-9.9,r,i]],.045,4)}q(e,r-o/2-.1,10.98,-.35,-8.175+.1,18.1+.12,.25,n,{bottom:!0}),e.set(K.Paint,Eu.white,[0,0,255,0]);for(let t of[-1,1])q(e,r+t*1.06-.09,10.5,-.41,r+t*1.06+.09,20.5,.31,n,{bottom:!0});e.set(K.Emit,wf,rd(12,0,1));for(let t of[-1,1])q(e,r+t*1.06-.03,10.6,.31,r+t*1.06+.03,a,.35);e.set(K.Sign,xf,[235,1,0,0]),id(e,[r,s,.262],[1,0,0],[0,1,0],[0,0,1],o,7,vu(du(0))),id(e,[r,s,-.362],[-1,0,0],[0,1,0],[0,0,-1],o,7,vu(du(0))),e.set(K.Gunmetal,Ef);for(let t of[8.4,11.4,16.6])q(e,-8.15,t-.08,-.13,-6,t+.08,.030000000000000013);let c=22.35,l=1.95;e.with({x:[1,0,0],y:[0,0,1],z:[0,-1,0],t:[r,c,i]},()=>{e.set(K.Gunmetal,Tf),e.lathe([[0,-.22],[l,-.22],[l,.22],[0,.22]],40),e.set(K.Ivory,ep),e.lathe([[l,-.3],[2.11,-.26],[2.11,.26],[l,.3],[1.8499999999999999,.22]],40),e.set(K.Emit,wf,rd(12,0,1)),e.lathe([[1.77,.225],[1.83,.25],[1.89,.225]],40),e.lathe([[1.89,-.225],[1.83,-.25],[1.77,-.225]],40)}),e.set(K.Sign,[.62,.94,1],[235,1,0,0]);let u=l*2.02;id(e,[r,c,.18200000000000002],[1,0,0],[0,1,0],[0,0,1],u,u,vu(_u(`ringKoi`))),id(e,[r,c,-.28200000000000003],[-1,0,0],[0,1,0],[0,0,-1],u,u,vu(_u(`ringKoi`)))}if(e.seed=12,ud(e,8.2,ip,-5.6,2.4,1.5,1.35,2,t),ud(e,8.2,ip,-3.5,2.4,1.5,1.35,2,t),dd(e,8,ip,-.9,1.18,2.2,t,[.55,.56,.56],[Eu.white,[0,0,255,0]]),ud(e,-2.9,sp.y1+.05,-4.3,2.2,1.4,1.2,2,t),ud(e,2.7,op.y1+.05,-4.9,1.6,1.4,1.1,1,t),ud(e,2.7,op.y1+.05,-2.2,1.6,1.4,1.1,1,t),e.set(K.Paint,[.5,.51,.52]),q(e,-.7,sp.y1,-4.9,.9,sp.y1+2,-3.1,n),gd(e,-4.4,sp.y1,-2.1,4.6,t),t<2){ld(e,[[ap.x0+.1,ap.y1+.35,ap.z1-.1],[ap.x0+.1,ap.y1+.35,ap.z0+.1]],t,.7),e.set(K.Gunmetal,Ef);for(let t=0;t<4;t++)up(e,[[-7.2+t*.34,ip,ap.z0-.2],[-7.2+t*.34,ap.y1-.5-t*.4,ap.z0-.2]],.07+.02*(t&1));up(e,[[ap.x0-.18,ip,-5.6],[ap.x0-.18,ap.y1-.6,-5.6],[ap.x0-.18,ap.y1-.6,-3]],.1)}if(t===0){e.set(K.Paint,[.46,.47,.48]);for(let[t,n]of[[14,-5.2],[14,-3.2],[16.5,-4.4]])q(e,op.x0-.55,t,n-.42,op.x0,t+.6,n+.42,.03);for(let[t,n]of[[14,-4.8],[14,-1.6],[16.5,.9],[7,-5.2],[10.5,-2]]){let r=t>13?op.z0:ap.z0;q(e,n-.42,t,r-.52,n+.42,t+.6,r,.03)}e.set(K.Rubber,Eu.rubber);let t=(t,n,r)=>{let i=[];for(let e=0;e<=10;e++){let a=e/10;i.push([t[0]+(n[0]-t[0])*a,t[1]+(n[1]-t[1])*a-r*4*a*(1-a),t[2]+(n[2]-t[2])*a])}e.tube(i,.028,4)};t([-9.05,20.3,-.05],[-5,22.6,-1.5],.7),t([-9.05,20,-.05],[-6.2,18.8,-.6],.5),t([3.9,18.7,-.7],[9.7,11,1],1),t([3.9,18.7,-5.9],[9.5,7.2,-6.6],1.2)}}var gp={Central:0},_p=[{name:`Central`,footprint:lp,overhead:cp,buildTime:16,groundRadius:34,model:function(){let e=new cc;for(let t=0;t<3;t++)e.beginLod(t),e.stage=ys.Shell,e.reveal=0,dp(e,t),fp(e,t),e.seed=3,pp(e,-7.2,4,0,t),pp(e,4.25,17.2,1,t),mp(e,t),hp(e,t);let t=(e,t)=>e.map(e=>e**2.2*t);return e.lights.push({p:[-6,3.6,6.2],c:[4.6,2.7,1.2],r:10,late:0},{p:[6,3.6,6.2],c:[4.6,2.7,1.2],r:10,late:0},{p:[0,3.4,7.2],c:[3.2,3.6,4.2],r:10,late:0},{p:[-3,9.2,5.6],c:[3,3.5,4.2],r:11,late:0},{p:[5,9.2,5.6],c:[3,3.5,4.2],r:11,late:0},{p:[-2.2,14.6,4.5],c:[1.8,2.3,2.7],r:11,late:1},{p:[-9.05,14,3.2],c:t(xf,5),r:12,late:1},{p:[-9.05,2.3,9.4],c:t(bf,2.6),r:7,late:1},{p:[9.05,2.3,9.4],c:t(bf,2.6),r:7,late:1},{p:[18.6,6.9,3],c:[3,3.4,4],r:9,late:0},{p:[10.2,3.6,-1.6],c:[4,2.3,.9],r:8,late:0}),e.finish(`central`,[520,170])}}];function vp(e){return e.map(e=>({kind:gp.Central,team:e.team,x:e.x,z:e.z,yaw:Math.PI}))}function yp(e,t,n,r=0,i=!1){let a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=t-e.x,c=n-e.z,l=s*a-c*o,u=s*o+c*a;for(let[t,n,i,a]of _p[e.kind].footprint)if(l>t-r&&l<n+r&&u>i-r&&u<a+r)return!0;if(i){for(let[t,n,i,a]of _p[e.kind].overhead)if(l>t-r&&l<n+r&&u>i-r&&u<a+r)return!0}return!1}function bp(e,t,n,r){let i=t*n/2,a=0;for(let e of _p[r.kind].footprint)a=Math.max(a,Math.hypot(Math.max(-e[0],e[1]),Math.max(-e[2],e[3])));let o=e=>Math.max(0,Math.floor((e-a+i)/n)),s=e=>Math.min(t-1,Math.floor((e+a+i)/n));for(let a=o(r.z);a<=s(r.z);a++)for(let c=o(r.x);c<=s(r.x);c++)yp(r,(c+.5)*n-i,(a+.5)*n-i,.15)&&(e[a*t+c]=0)}var xp={Light:0,Sign:1,Grate:2,Mast:3},Sp={main:34,natural:30,third:26,pocket:26,mid:26},Cp=e=>e*1.3+2,wp=.7071067811865476,Tp=class{world;half;obstacles;obstacleCount;obstacleRock;grid=new Map;edgeDist;constructor(e){this.world=e,this.half=e.size/2;let t=e.vegetation,n=[],r=[];for(let e=0;e<t.count;e++){let i=t.species[e],a=t.scales[e],o=0;if(i===Sn.Maple)o=2*a+.3;else if(i===Sn.Pine)o=1.3*a+.2;else if(i===Sn.Shrub)o=.8*a+.1;else if(i===Sn.Boulder)o=a*1.05+.25;else continue;n.push(t.positions[e*3],t.positions[e*3+2],o),r.push(+(i===Sn.Boulder))}this.obstacles=new Float32Array(n),this.obstacleCount=n.length/3,this.obstacleRock=new Uint8Array(r);let i=e.walk,a=i.res,o=new Uint8Array(a*a).fill(255),s=[];for(let e=0;e<a*a;e++)i.data[e]!==1&&(o[e]=0,s.push(e));for(let e=0;e<s.length;e++){let t=s[e],n=t%a,r=(t-n)/a,i=o[t]+1;if(!(i>12))for(let e of[n>0?t-1:-1,n<a-1?t+1:-1,r>0?t-a:-1,r<a-1?t+a:-1])e>=0&&o[e]>i&&(o[e]=i,s.push(e))}this.edgeDist=o;for(let e=0;e<this.obstacleCount;e++){let t=this.key(this.obstacles[e*3],this.obstacles[e*3+1]),n=this.grid.get(t);n||(n=[],this.grid.set(t,n)),n.push(e)}}key(e,t){return Math.floor((e+this.half)/8)<<8|Math.floor((t+this.half)/8)}walkable(e,t){let n=this.world.walk,r=Math.floor((e+this.half)/n.cell),i=Math.floor((t+this.half)/n.cell);return r<0||i<0||r>=n.res||i>=n.res?!1:n.data[i*n.res+r]===1}height(t,n){return e(this.world.height,t,n)}resist(e,t){let n=this.world.masks,r=Math.round((e+this.half)/this.world.size*(n.res-1)),i=Math.round((t+this.half)/this.world.size*(n.res-1));if(r<0||i<0||r>=n.res||i>=n.res)return 9;let a=i*n.res+r;return(2.2*n.rock[a]+.9*n.scree[a])/255}edge(e,t){let n=this.world.walk,r=Math.floor((e+this.half)/n.cell),i=Math.floor((t+this.half)/n.cell);return r<0||i<0||r>=n.res||i>=n.res?0:this.edgeDist[i*n.res+r]}streamGap(e,t){let n=this.world.stream,r=(e-t)*wp,i=(e+t)*wp,a=(r-n.sMin)/n.step;a=a<0?0:a>n.n-1.001?n.n-1.001:a;let o=Math.floor(a),s=a-o,c=n.data[o*4]*(1-s)+n.data[o*4+4]*s,l=n.data[o*4+1]*(1-s)+n.data[o*4+5]*s;return Math.abs(i-c)-l}obstacleNear(e,t,n,r=!1){let i=Math.floor((e+this.half)/8),a=Math.floor((t+this.half)/8),o=Math.ceil((n+5)/8);for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let o=this.grid.get(i+c<<8|a+s);if(o)for(let i of o){if(r&&!this.obstacleRock[i])continue;let a=this.obstacles[i*3]-e,o=this.obstacles[i*3+1]-t,s=this.obstacles[i*3+2]+n;if(a*a+o*o<s*s)return!0}}return!1}rockNear(e,t,n){return this.obstacleNear(e,t,n,!0)}},Ep=6;function em(e,t){let n=wr(e);for(let e of t)n.addSource(e.x,e.z,0,e.radius,e.radius);n.step();let r=n.res,i=n.cell,a=n.size/2,o=new Float32Array(r*r);for(let e=0;e<r*r;e++)o[e]=n.margin[e*2];return{res:r,cell:i,half:a,margin:o,at:(e,t)=>{let n=(e+a)/i-.5,s=(t+a)/i-.5;if(n<0||s<0||n>r-1||s>r-1)return-8;let c=Math.min(r-2,Math.floor(n)),l=Math.min(r-2,Math.floor(s)),u=n-c,d=s-l,f=l*r+c;return(o[f]*(1-u)+o[f+1]*u)*(1-d)+(o[f+r]*(1-u)+o[f+r+1]*u)*d}}}var tm=e=>{let t=Math.sin(e.yaw),n=Math.cos(e.yaw);return{x:e.x,z:e.z,hw:e.w/2,hd:e.d/2,rx:n,rz:-t,fx:t,fz:n}};function nm(e,t,n){let r=t-e.x,i=n-e.z,a=Math.abs(r*e.rx+i*e.rz)-e.hw,o=Math.abs(r*e.fx+i*e.fz)-e.hd;return Math.hypot(Math.max(a,0),Math.max(o,0))+Math.min(Math.max(a,o),0)}function rm(e,t,n){let r=[[e.rx,e.rz],[e.fx,e.fz],[t.rx,t.rz],[t.fx,t.fz]],i=t.x-e.x,a=t.z-e.z;for(let[o,s]of r){let r=e.hw*Math.abs(e.rx*o+e.rz*s)+e.hd*Math.abs(e.fx*o+e.fz*s),c=t.hw*Math.abs(t.rx*o+t.rz*s)+t.hd*Math.abs(t.fx*o+t.fz*s);if(Math.abs(i*o+a*s)>r+c+n)return!1}return!0}function im(e,t,n,r){let i=Math.max(1,Math.ceil((e.hw+t)*2/n)),a=Math.max(1,Math.ceil((e.hd+t)*2/n));for(let n=0;n<=a;n++)for(let o=0;o<=i;o++){let s=-e.hw-t+(e.hw+t)*2*o/i,c=-e.hd-t+(e.hd+t)*2*n/a;r(e.x+e.rx*s+e.fx*c,e.z+e.rz*s+e.fz*c)}}function am(e,t={}){let n=new Tp(e),r=t.sites??e.bases.map((e,t)=>({x:e.x,z:e.z,y:e.y,radius:Sp[e.kind]??26,base:t})),i=t.viewYaw??0,a=t.viewPitch??40*Math.PI/180,o=[Math.sin(i),Math.cos(i)],s=1/Math.tan(a),c=t.maxHeight??34,l=t.minHeight??9.5,u=e=>{let t=globalThis;if(t.__why){let n=t.__row===0?`r0-`+e:e;t.__why[n]=(t.__why[n]??0)+1}},d=[],f=[],p=[],m=[],h=[],g=[],_=0,v=e.size/2,y=e.resources,b=new Uint8Array(Math.ceil(e.size)*Math.ceil(e.size)),x=Math.ceil(e.size),S=(t,n)=>{let r=Math.floor(t+e.size/2),i=Math.floor(n+e.size/2);if(r<0||i<0||r>=x||i>=x)return!1;let a=i*x+r;return b[a]||(b[a]=C(r-e.size/2+.5,i-e.size/2+.5,2.7)?2:1),b[a]===2},C=(t,n,r)=>{for(let i of y){let a=t-i.x,o=n-i.z;if(a*a+o*o<(2.6+r)*(2.6+r))return!0;let s=e.bases[i.base];if(!s)continue;let c=i.x-s.x,l=i.z-s.z,u=c*c+l*l,d=Math.max(0,Math.min(1,((t-s.x)*c+(n-s.z)*l)/u)),f=s.x+c*d-t,p=s.z+l*d-n;if(f*f+p*p<(2.2+r)*(2.2+r))return!0}return!1},w=[];r.forEach((e,t)=>{let r=Cp(e.radius),i=Math.ceil(r+1),a=i*2+1,o=Math.floor(e.x)-i,s=Math.floor(e.z)-i,c=new Uint8Array(a*a),l=(t,i)=>{let a=o+t+.5,c=s+i+.5,l=a-e.x,u=c-e.z;return l*l+u*u>r*r?!1:n.walkable(a,c)&&Math.abs(n.height(a,c)-e.y)<1.7},u=Math.floor(e.x)-o,d=Math.floor(e.z)-s,f=[],m=!1;for(let e=0;e<6&&!m;e++)for(let t=-e;t<=e&&!m;t++)for(let n=-e;n<=e&&!m;n++){let e=u+n,r=d+t;e>=0&&r>=0&&e<a&&r<a&&l(e,r)&&(c[r*a+e]=1,f.push(r*a+e),m=!0)}for(;f.length;){let e=f.pop(),t=e%a,n=(e-t)/a;for(let[e,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let i=t+e,o=n+r;if(i<0||o<0||i>=a||o>=a)continue;let s=o*a+i;!c[s]&&l(i,o)&&(c[s]=1,f.push(s))}}p.push({x0:o,z0:s,n:a,mask:c}),w.push((e,t)=>{let n=Math.floor(e-o),r=Math.floor(t-s);return n>=0&&r>=0&&n<a&&r<a&&c[r*a+n]===1})});let T=(e,t)=>{for(let n of w)if(n(e,t))return!0;return!1},E=(e,t,r)=>n.walkable(e,t)?T(e,t)?!0:!(n.height(e,t)>r+.6&&n.edge(e,t)<=7):!1,D=new Map,O=Math.ceil(e.size),k=(e,t,n)=>{let r=Math.floor(e+v),i=Math.floor(t+v);if(r<0||i<0||r>=O||i>=O)return!1;let a=D.get(n);a||(a=new Uint8Array(O*O),D.set(n,a));let o=i*O+r;return a[o]||(a[o]=E(r-v+.5,i-v+.5,n)?2:1),a[o]===2},A=em(e,r),j=r.map(()=>[]);for(let e=0;e<A.res;e++)for(let t=0;t<A.res;t++){let n=A.margin[e*A.res+t];if(n<1.5||n>2.5)continue;let i=-A.half+(t+.5)*A.cell,a=-A.half+(e+.5)*A.cell,o=-1,s=1/0;r.forEach((e,t)=>{let n=Math.hypot(i-e.x,a-e.z);n<Cp(e.radius)+6&&n<s&&(s=n,o=t)}),o>=0&&j[o].push(i,a)}let M=(e,t,n)=>{let i=j[e],a=r[e].x,o=r[e].z,s=1/0;for(let e=0;e<i.length;e+=2){let r=(i[e]-t)*(i[e]-t)+(i[e+1]-n)*(i[e+1]-n);r<s&&(s=r,a=i[e],o=i[e+1])}return[a,o]},N=[],P=()=>(N.push(0),_++),F=(t,i,a,f,p,_,y,b,x,w,E=!1)=>{let D=r[t];globalThis.__row=w;let O=tm({x:i,z:a,w:p,d:_,yaw:f}),j=Math.abs(O.hw*O.rx)+Math.abs(O.hd*O.fx),P=Math.abs(O.hw*O.rz)+Math.abs(O.hd*O.fz);if(!E&&(Math.abs(i)>v-j-.5||Math.abs(a)>v-P-.5))return u(`edge`),-1;for(let e=0;e<m.length;e++){if(rm(m[e],O,E?2.5:1.5))return u(`overlap`),-1;if(!E&&w<=1&&g[e]!==y&&!d[e].skyline&&d[e].row<=1&&rm(m[e],O,9))return u(`corridor`),-1}for(let e of h)if(rm(e,O,.3))return u(`apron`),-1;if(!E){let e=!1,t=!1;if(im(O,0,1.5,(r,i)=>{!e&&n.rockNear(r,i,.6)&&(e=!0),!t&&!e&&S(r,i)&&(t=!0)}),e)return u(`obstacle`),-1;if(t)return u(`resource`),-1}let F=1/0,I=-1/0;if(E)im(O,0,3,(e,t)=>{let r=n.height(Math.max(-v,Math.min(v,e)),Math.max(-v,Math.min(v,t)));r<F&&(F=r),r>I&&(I=r)});else{let e=0,t=0,r=!1;if(im(O,w?.3:0,.9,(i,a)=>{t++,k(i,a,D.y)&&e++,n.streamGap(i,a)<2.5&&(r=!0);let o=n.height(i,a);o<F&&(F=o),o>I&&(I=o)}),r)return u(`stream`),-1;if(e>t*(w?.01:.06))return u(`walk`),-1}let L=-1/0;if(w===0)for(let e=0;e<=12;e++)for(let t of[.2,.9]){let r=(e/12-.5)*p,o=_/2+t;L=Math.max(L,n.height(i+O.rx*r+O.fx*o,a+O.rz*r+O.fz*o))}let R=E?I+.5:w===0?Math.max(D.y,L+.05):Math.max(D.y,F+.4);if(!E&&(F<R-24||I>R+20||w===0&&R>D.y+3.5))return u(`height`),-1;if(!E&&w>0){let e=1/0;for(let t=0;t<=8;t++)for(let r of[.5,1.6]){let o=(t/8-.5)*p*.9,s=_/2+r;e=Math.min(e,n.height(i+O.rx*o+O.fx*s,a+O.rz*o+O.fz*s))}if(e<R-1.5)return u(`ledge`),-1}let z=R-D.y,B=E?x:Math.min(x,c+(w?10+8*Math.min(w,3):0)-z);if(!E){let e=(B+z)*s+Math.hypot(p,_)+30,t=m.filter(t=>Math.abs(t.x-O.x)<e&&Math.abs(t.z-O.z)<e);for(w>0&&(B=Math.floor(B/Ep)*Ep);B>=l;B-=w>0?Ep:2){let e=(B+z)*s,n=0,r=0,i=0,a=Math.max(2,Math.ceil(e/1.5));for(let s=1;s<=a;s++){let c=s/a*e;im({...O,x:O.x+o[0]*c,z:O.z+o[1]*c},0,1.5,(e,a)=>{if(i++,nm(O,e,a)<0||!k(e,a,D.y))return;let o=A.at(e,a);if(!(o>-4&&o<3&&T(e,a))){for(let n of t){let t=e-n.x,r=a-n.z;if(t*t+r*r<n.hw*n.hw+n.hd*n.hd&&nm(n,e,a)<0)return}T(e,a)?n++:r++}})}if(n<=i*.05+2&&r<=i*.3)break}if(B<l)return u(`occlusion`),-1}let ee=0,te=b??M(t,i,a);if(w===0){let e=-1;for(let t=0;t<=7&&e<0;t+=.25){let n=!0;for(let e of[-.85,-.45,0,.45,.85]){let r=O.hw*e;if(A.at(O.x+O.fx*(O.hd+t)+O.rx*r,O.z+O.fz*(O.hd+t)+O.rz*r)<1.2){n=!1;break}}n&&(e=t)}if(e<0)return u(`apron-reach`),-1;let t=Math.max(1.4,e+.8),r={...O,x:O.x+O.fx*(O.hd+t/2),z:O.z+O.fz*(O.hd+t/2),hw:O.hw+.3,hd:t/2},i=!0;im(r,0,1,(e,t)=>{i&&(n.rockNear(e,t,.25)||C(e,t,.5)||n.streamGap(e,t)<1)&&(i=!1)});for(let e of m)i&&rm(e,r,.3)&&(i=!1);for(let e of h)i&&rm(e,r,.15)&&(i=!1);if(!i)return u(`apron`),-1;ee=t,h.push(r),te=[O.x+O.fx*(O.hd+t-.3),O.z+O.fz*(O.hd+t-.3)]}let V=gt(e.seed,t,d.length*31+7),ne=F-R-.9;(w>0||E)&&(V=gt(e.seed,1308,ht(Math.round(p*2),Math.round(_*2))%3),ne=ne>-11?-12:-24);let re=Math.hypot(te[0]-i,te[1]-a);return d.push({x:i,y:R,z:a,yaw:f,w:p,d:_,foot:E?-42:ne,height:B,seed:V,loud:_t(ht(V,3)),ax:te[0],az:te[1],delay:E?4+re*.05+_t(ht(V,d.length))*5:.4+w*1.8+_t(ht(V,5+d.length))*3,duration:9+B*.12,site:t,cluster:y,row:w,apron:ee,skyline:E}),m.push(O),g.push(y),N[y]++,d.length-1},I=e=>Math.max(8,Math.min(12,Math.round(e/2)*2)),L=e=>e<9?8:10,R=e=>Math.round(e/Ep)*Ep,z=[[1,1],[.8,.9],[.62,.8]],B=[];if(r.forEach((t,r)=>{let{x0:i,z0:a,n:s,mask:u}=p[r],f=vt(gt(e.seed,r,28903)),m=_n(t.radius),h=Math.hypot(t.x,t.z)>1?[-t.x/Math.hypot(t.x,t.z),-t.z/Math.hypot(t.x,t.z)]:[0,0],g=[];for(let r=1;r<s-1;r++)for(let c=1;c<s-1;c++){if(!u[r*s+c])continue;let l=i+c+.5,d=a+r+.5,f=l-t.x,p=d-t.z;if(Math.hypot(f,p)<m+4)continue;let _=0,v=0,y=0;for(let e=-3;e<=3;e++)for(let o=-3;o<=3;o++){let l=c+o,d=r+e;if(o*o+e*e>9||l>=0&&d>=0&&l<s&&d<s&&u[d*s+l]===1)continue;let f=i+l+.5,p=a+d+.5,m=f-t.x,h=p-t.z,g=m*m+h*h>(Cp(t.radius)-.5)*(Cp(t.radius)-.5);(!n.walkable(f,p)||Math.abs(n.height(f,p)-t.y)>=1.7)&&!g&&(_+=o,v+=e,y++)}if(y<4||u[r*s+c+1]&&u[r*s+c-1]&&u[(r+1)*s+c]&&u[(r-1)*s+c])continue;let b=Math.hypot(_,v);if(b<.001)continue;let x=_/b,S=v/b,C=x*o[0]+S*o[1],w=-(x*h[0]+S*h[1]);g.push({x:l,z:d,nx:x,nz:S,score:C*.9+w*.6+_t(gt(e.seed,c+i*7,r+a*13))*.8})}B.push(g),g.sort((e,n)=>Math.atan2(e.z-t.z,e.x-t.x)-Math.atan2(n.z-t.z,n.x-t.x)||e.x-n.x);let _=[0];for(let e=1;e<g.length;e++)_.push(_[e-1]+Math.min(4,Math.hypot(g[e].x-g[e-1].x,g[e].z-g[e-1].z)));let v=g.length?_[_.length-1]:0,y=e=>{let t=0,n=g.length-1;for(;t<n;){let r=t+n+1>>1;_[r]<=e?t=r:n=r-1}let r=0,i=0,a=0,o=0;for(let e=t;e>=0&&_[t]-_[e]<3.5;e--)r+=g[e].nx,i+=g[e].nz,a+=g[e].score,o++;for(let e=t+1;e<g.length&&_[e]-_[t]<3.5;e++)r+=g[e].nx,i+=g[e].nz,a+=g[e].score,o++;let s=Math.hypot(r,i)||1;return{x:g[t].x,z:g[t].z,nx:r/s,nz:i/s,score:a/o}},b=[];if(v>10){let e=0,t=0,n=4+f.int(4),i=P(),a=f.int(n);for(;e<v-3;){let o=f.range(8.5,12.5),s=f.range(8.5,12),u=f.float(),d=-1,p=0;for(let[n,f]of z){for(let m of[.7,1.6,2.6]){let h=Math.max(6.5,o*n),g=Math.max(7,s*f),_=y(Math.min(v,e+h/2)),b=_.x+_.nx*(m+g/2),x=_.z+_.nz*(m+g/2),S=l+(c-l)*Math.min(1,.25+.4*Math.max(0,_.score)+.35*u)+(t===a?10:0);if((d=F(r,b,x,Math.atan2(-_.nx,-_.nz),h,g,i,null,S,0))>=0){p=h;break}}if(d>=0)break}d>=0?(b.push(d),e+=p+f.range(1.6,2.3),++t>=n&&(t=0,n=4+f.int(4),a=f.int(n),i=P(),e+=8.5)):e+=1}}let x=b.slice();for(let e=1;e<=4&&x.length;e++){let t=[];for(let n of x){let i=d[n],a=Math.sin(i.yaw),o=Math.cos(i.yaw),s=Math.cos(i.yaw),l=-Math.sin(i.yaw);for(let n of[-.5,.5]){let u=f.range(7.5,12.5),d=f.range(7.5,11),p=(n+f.range(-.2,.2))*i.w,m=f.range(1.7,2.8),h=R(Math.min(c+10+8*e,i.height+f.range(6,14)));for(let[n,c]of z){let g=I(u*n),_=L(d*c),v=i.x-a*(i.d/2+m+_/2)+s*p,y=i.z-o*(i.d/2+m+_/2)+l*p,b=F(r,v,y,i.yaw+f.range(-.1,.1),g,_,i.cluster,[i.ax,i.az],h,e);if(b>=0){t.push(b);break}}}}x=t}}),r.forEach((t,r)=>{if(!j[r].length)return;let i=vt(gt(e.seed,r,61713)),a=Cp(t.radius)-4,o=Cp(t.radius)+46,s=[];for(let r=t.z-o;r<=t.z+o;r+=3.5)for(let i=t.x-o;i<=t.x+o;i+=3.5){let c=i+(_t(gt(e.seed,Math.round(i),Math.round(r)))-.5)*2.5,l=r+(_t(gt(e.seed+1,Math.round(i),Math.round(r)))-.5)*2.5,u=Math.hypot(c-t.x,l-t.z);u<a||u>o||k(c,l,t.y)||Math.abs(c)>v-3||Math.abs(l)>v-3||n.rockNear(c,l,1.2)||n.streamGap(c,l)<4||s.push([c,l,u])}s.sort((e,t)=>e[2]-t[2]);for(let[e,t,n]of s){let n=M(r,e,t),a=Math.hypot(n[0]-e,n[1]-t);if(a>58)continue;let o=Math.atan2(n[0]-e,n[1]-t),s=i.range(7.5,12.5),u=i.range(7.5,11),f=1+Math.min(3,Math.floor(Math.max(0,a-6)/11)),p=R(l+8+i.float()*(c-l+22*Math.min(1,a/36)));for(let[i,a]of z){let c=I(s*i),l=L(u*a),h=tm({x:e,z:t,w:c,d:l,yaw:o}),v=-1;for(let e=0;e<m.length;e++)if(!d[e].skyline&&d[e].site===r&&rm(m[e],h,4)&&N[g[e]]<9){v=g[e];break}let y=v<0;y&&(v=P());let b=n;if(!y){for(let e=0;e<d.length;e++)if(g[e]===v){b=[d[e].ax,d[e].az];break}}let x=F(r,e,t,o,c,l,v,b,p,f);if(x<0&&y&&(_--,N.pop()),x>=0)break}}}),t.skyline??!0){let t=[[1,0],[-1,0],[0,1],[0,-1]],n=r.map((e,t)=>t).sort((e,t)=>r[t].radius-r[e].radius||e-t);for(let i of n){let n=r[i];if(!j[i].length)continue;let a=vt(gt(e.seed,i,23665));for(let[e,r]of t){if(e*o[0]+r*o[1]<-.2)continue;let t=v-(e?e*n.x:r*n.z);if(t>100)continue;let s=e?n.z:n.x,c=62+n.radius*.6-t*.25;for(let t=0;t<3;t++){let n=P(),o=0;for(let l=s-c+a.range(0,6);l<s+c;){let u=2*Math.round((t?a.range(12,17):a.range(10,14))/2),d=2*Math.round(a.range(10,14)/2);if(Math.abs(l)>v+40){l+=u;continue}let f=v+9+t*17+d/2-5+a.range(-2.5,2.5),p=e?e*f:l,m=r?r*f:l,h=Math.abs(l-s)/c,g=Math.round((40+t*16+(1-h)*14+a.range(-6,10)+(a.float()<.15?18:0))/8)*8,_=F(i,p,m,Math.atan2(-e,-r),u,d,n,null,g,1,!0);l+=(_>=0?u:3)+a.range(2.5,6),_>=0&&++o>=6&&(n=P(),o=0)}}}}}let ee=(e,t,n)=>{for(let r of m)if(nm(r,e,t)<n)return!0;for(let r of h)if(nm(r,e,t)<n-.4)return!0;return!1},te=[],V=(e,t,n)=>{for(let r=0;r<te.length;r+=3){let i=te[r]-e,a=te[r+1]-t,o=te[r+2]+n;if(i*i+a*a<o*o)return!1}return!0},ne=(t,r,i,a,o,s,c)=>{f.push({kind:t,x:r,y:n.height(r,i),z:i,yaw:a,seed:gt(e.seed,Math.floor(r*8),Math.floor(i*8)),delay:c,site:o}),te.push(r,i,s)},re=vp(e.starts),H=dt;r.forEach((t,i)=>{let a=w[i],o=(e,t,i,o=.9)=>{for(let[n,r]of[[0,0],[i,0],[-i,0],[0,i],[0,-i]])if(!a(e+n,t+r))return!1;for(let n of r)if(Math.max(Math.abs(e-n.x),Math.abs(t-n.z))<_n(n.radius)+.9)return!1;return function(e,t){let n=ft(e,dt.X0,dt.PX),r=ft(t,dt.Z0,dt.PZ),i=dt.CORNER,a=Math.max(i-n,0),o=Math.max(i-r,0);return Math.max(i,Math.min(n,r))-Math.sqrt(a*a+o*o)}(e,t)<H.KERB+.2||re.some(n=>yp(n,e,t,1.4,!0))||n.obstacleNear(e,t,o)||C(e,t,i)||n.streamGap(e,t)<i+.8?!1:!ee(e,t,i+.8)&&V(e,t,i+.4)},s=(e,t)=>.2+_t(ht(Math.floor(e*4)+9e3,Math.floor(t*4)))*1.2,c=t.radius+6,l=H.HALF+.85,u=Math.floor((t.x-c-H.X0)/H.PX),d=Math.ceil((t.x+c-H.X0)/H.PX),f=Math.floor((t.z-c-H.Z0)/H.PZ),p=Math.ceil((t.z+c-H.Z0)/H.PZ);for(let t=f;t<=p;t++)for(let n=u;n<=d;n++){let r=H.X0+n*H.PX,a=H.Z0+t*H.PZ,c=gt(e.seed^20974,n,t),u=H.HALF+1.5,d=c&1?1:-1,f=c&2?1:-1;o(r+d*u,a+f*u,.3)&&ne(xp.Mast,r+d*u,a+f*u,c&4?0:Math.PI/2,i,.3,s(r,a)+.2),c&24&&o(r-d*u,a+f*u,.3)&&ne(xp.Sign,r-d*u,a+f*u,d>0?Math.PI:0,i,.3,s(r+1,a)+.6);let p=(e,t,n)=>{o(e,t,.3)&&ne(xp.Light,e,t,n,i,.3,s(e,t))},m=c&32?1:-1;[.3,.7].forEach((e,t)=>{let n=t&1?m:-m;p(r+n*l,a+e*H.PZ,-n*Math.PI/2)}),[.22,.5,.78].forEach((e,t)=>{let n=t&1?m:-m;p(r+e*H.PX,a+n*l,n>0?Math.PI:0)});let h=r+.5*H.PX,g=a-m*(l+.15);o(h,g,.3)&&ne(xp.Mast,h,g,Math.PI/2,i,.3,s(h,g)+.2)}});{let t=e.vegetation;for(let e=0;e<t.count;e++){let n=t.species[e];if(n!==Sn.Maple&&n!==Sn.Pine)continue;let i=t.positions[e*3],a=t.positions[e*3+2];for(let n=0;n<r.length;n++){let o=0;for(let[e,t]of[[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])w[n](i+e,a+t)&&o++;if(o>=3&&Math.hypot(i-r[n].x,a-r[n].z)>_n(r[n].radius)+1.5&&!ee(i,a,1.6)){f.push({kind:xp.Grate,x:i,y:t.positions[e*3+1],z:a,yaw:0,seed:e,delay:.5,site:n});break}}}}return{sites:r,towers:d,furniture:f,pads:p}}var om={0:.2,1:.2,2:1.25,3:.24};function sm(e,t,n,r,i,a,o,s){let c=Math.cos(r),l=Math.sin(r),u=Math.max(1,Math.ceil((a-i)/3)),d=Math.max(1,Math.ceil((s-o)/3)),f=(a-i)/u,p=(s-o)/d,m=Math.hypot(f,p)/2;for(let r=0;r<d;r++)for(let a=0;a<u;a++){let s=i+(a+.5)*f,u=o+(r+.5)*p;e.push(t+s*c+u*l,n-s*l+u*c,m)}}function cm(e){let t=[];for(let n of e.towers)n.skyline||(sm(t,n.x,n.z,n.yaw,-n.w/2,n.w/2,-n.d/2,n.d/2),n.apron>0&&sm(t,n.x,n.z,n.yaw,-n.w/2-.3,n.w/2+.3,n.d/2,n.d/2+n.apron));for(let n of e.furniture){let e=om[n.kind];e>0&&t.push(n.x,n.z,e)}return new Float32Array(t)}function lm(e){let t=[];for(let n of e.towers)n.skyline||(sm(t,n.x,n.z,n.yaw,-n.w/2-1,n.w/2+1,-n.d/2-1,n.d/2+1),n.apron>0&&sm(t,n.x,n.z,n.yaw,-n.w/2-.8,n.w/2+.8,n.d/2+1,n.d/2+n.apron+.5));return new Float32Array(t)}var um={Bridge:0,Cable:1,Lamps:2,Signs:3};function dm(e,t,n,r=6){let i=t.towers,a=[],o=new Tp(e),s=i.map(e=>tm(e)),c=(e,t,n)=>{let r=Math.sin(e.yaw),i=Math.cos(e.yaw);return[e.x+t*i+n*r,e.z-t*r+n*i]},l=(e,t,n)=>{let r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=t-e.x,o=n-e.z;return[a*i-o*r,a*r+o*i]},u=(e,t,r)=>n[e].find(e=>t>=e[4]+r&&t<=e[5]-r),d=(e,t,n,r,a,o)=>{let s=i[e],[u,d]=l(s,n,r),[f,p]=l(s,a,o),m=f-u,h=p-d,g=1/0;return m>1e-6?g=Math.min(g,(t[2]-u)/m):m<-1e-6&&(g=Math.min(g,(t[0]-u)/m)),h>1e-6?g=Math.min(g,(t[3]-d)/h):h<-1e-6&&(g=Math.min(g,(t[1]-d)/h)),g>0&&g<1?c(s,u+m*g,d+h*g):null},f=(e,t,r,a)=>{let o=i[e],[s,c]=l(o,t,r),u=a-o.y;if(Math.abs(s)<o.w/2+.6&&Math.abs(c)<o.d/2+.6&&u<6)return!0;let d=n[e];for(let e=0;e<d.length;e++){let t=d[e][5]+(e===d.length-1?6:1);if(s>d[e][0]-2&&s<d[e][2]+2&&c>d[e][1]-2&&c<d[e][3]+2&&u>d[e][4]-1.5&&u<t)return!0}return!1},p=(e,n,r)=>{if(!o.walkable(e,n))return!1;for(let i of t.sites)if(Math.abs(r-i.y)<1.5&&Math.hypot(e-i.x,n-i.z)<Cp(i.radius))return!0;return!1},m=(e,t,n,i,a,c,l,u,d)=>{let m=Math.hypot(i-e,a-t),h=Math.max(2,Math.ceil(+m));for(let m=1;m<h;m++){let g=m/h,_=e+(i-e)*g,v=t+(a-t)*g,y=n+(c-n)*g-d*4*g*(1-g),b=o.height(_,v);if(y-b<r||y-b>12.5&&p(_,v,b))return!1;for(let e=0;e<s.length;e++)if(e!==l&&e!==u&&nm(s[e],_,v)<2.2&&f(e,_,v,y))return!1}return!0},h=(e,t,n,r,i,o,s,c,l)=>{let u=o[0]-r[0],d=o[1]-r[1],f=Math.hypot(u,d);a.push({kind:e,a:t,b:n,x:r[0],y:i,z:r[1],yaw:Math.atan2(u,d),len:f,dy:s-i,sag:c,seed:l})},g=(e,t,n,r,i)=>{let a=c(e,t[0],t[3]),o=c(e,t[2],t[3]);return Math.hypot(a[0]-n,a[1]-r)<Math.hypot(o[0]-n,o[1]-r)===i?o:a},_=(e,n)=>{for(let r of t.sites){let t=n[0]-e[0],i=n[1]-e[1],a=t*t+i*i||1,o=Math.max(0,Math.min(1,((r.x-e[0])*t+(r.z-e[1])*i)/a));if(Math.hypot(e[0]+t*o-r.x,e[1]+i*o-r.z)<_n(r.radius)+5)return!0}return!1},v=e=>e<.62?um.Cable:e<.82?um.Lamps:um.Signs,y=new Uint8Array(i.length),b=new Uint8Array(i.length);for(let t=0;t<i.length;t++)for(let r=t+1;r<i.length;r++){let a=i[t],o=i[r];if(a.skyline||o.skyline)continue;let s=a.cluster===o.cluster,l=Math.hypot(a.x-o.x,a.z-o.z);if(l>54)continue;let f=vt(gt(e.seed,t*977+r,23463)),p=!1;if(s&&a.height>=14&&o.height>=14){let n=Math.max(a.y,o.y)+8,i=Math.min(a.y+a.height,o.y+o.height)-4.5;for(let s=0;s<6&&!p&&i>n;s++){let l=n+(i-n)*(.35+.12*s)%(i-n+1e-6),f=u(t,l-a.y,.4),g=u(r,l-o.y,.4);if(!f||!g||l+3.2-a.y>f[5]||l+3.2-o.y>g[5])continue;let _=c(a,(f[0]+f[2])/2,(f[1]+f[3])/2),v=c(o,(g[0]+g[2])/2,(g[1]+g[3])/2),y=d(t,f,_[0],_[1],v[0],v[1]),b=d(r,g,v[0],v[1],_[0],_[1]);if(!y||!b)continue;let x=Math.hypot(b[0]-y[0],b[1]-y[1]);if(x<3||x>16||!m(y[0],y[1],l,b[0],b[1],l,t,r,0))continue;let S=(b[0]-y[0])/x,C=(b[1]-y[1])/x;h(um.Bridge,t,r,[y[0]-S*.3,y[1]-C*.3],l,[b[0]+S*.3,b[1]+C*.3],l,0,gt(e.seed,t,r)),p=!0}}if(s&&y[t]<4&&y[r]<4){let i=1+ +(f.float()<.6);for(let s=0;s<i;s++){let i=n[t][n[t].length-1],l=n[r][n[r].length-1],u=a.y+i[5]-.6-f.float()*3,p=o.y+l[5]-.6-f.float()*3,g=c(a,(i[0]+i[2])/2+f.range(-1,1),(i[1]+i[3])/2+f.range(-1,1)),_=c(o,(l[0]+l[2])/2+f.range(-1,1),(l[1]+l[3])/2+f.range(-1,1)),v=d(t,i,g[0],g[1],_[0],_[1]),b=d(r,l,_[0],_[1],g[0],g[1]);if(!v||!b)continue;let x=Math.hypot(b[0]-v[0],b[1]-v[1]);if(x<2||x>24)continue;let S=.25+x*f.range(.03,.07);m(v[0],v[1],u,b[0],b[1],p,t,r,S)&&(h(um.Cable,t,r,v,u,b,p,S,gt(e.seed,t,r*3+s)),y[t]++,y[r]++)}}if((s?l>15&&a.row===0&&o.row===0:(a.cluster+o.cluster)%3!=0)&&a.row<=1&&o.row<=1&&l>9&&l<54&&b[t]<3&&b[r]<3){let i=(o.x-a.x)/l,c=(o.z-a.z)/l,u=Math.sin(a.yaw)*i+Math.cos(a.yaw)*c,d=-(Math.sin(o.yaw)*i+Math.cos(o.yaw)*c),p=s?.12:-.1;if(u>p&&d>p){let i=n[t][0],s=n[r][0];for(let n=0;n<(l<30?2:1);n++){let c=g(a,i,o.x,o.z,n===1),l=g(o,s,a.x,a.z,n===1),u=Math.hypot(l[0]-c[0],l[1]-c[1]);if(u<8||u>48||_(c,l))continue;let d=.5+u*.035,p=Math.max(a.y,o.y),y=Math.max(p+8.4+n*2.4+f.range(0,1.2),p+6.7+d+n*1.6);y-a.y>i[5]-.3||y-o.y>s[5]-.3||y-a.y<i[4]+1||y-o.y<s[4]+1||y-p>12.5||m(c[0],c[1],y,l[0],l[1],y,t,r,d)&&(h(v(f.float()),t,r,c,y,l,y,d,gt(e.seed,t*7+n,r)),b[t]++,b[r]++)}}}}let x=[];t.furniture.forEach((e,t)=>{e.kind===xp.Mast&&x.push(t)});let S=pf,C=new Uint8Array(t.furniture.length),w=vp(e.starts),T=(e,n,r,i)=>{for(let a of x){if(a===r||a===i)continue;let o=t.furniture[a];if((o.x-e)*(o.x-e)+(o.z-n)*(o.z-n)<.25)return!0}return!1},E=(e,t,n,r,i,a,s,c,l,u,d)=>{if(!m(e,t,n,r,i,a,s,c,d))return!1;let f=Math.hypot(r-e,i-t),p=Math.max(2,Math.ceil(+f));for(let s=1;s<p;s++){let c=s/p,f=e+(r-e)*c,m=t+(i-t)*c;if(n+(a-n)*c-d*4*c*(1-c)-o.height(f,m)<7||o.obstacleNear(f,m,1.2)||T(f,m,l,u)||w.some(e=>yp(e,f,m,1.5,!0)))return!1}return!0},D=(e,t)=>{let n=1/0;for(let r=0;r<i.length;r++)i[r].skyline||(n=Math.min(n,nm(s[r],e,t)));return n},O=(e,t,n,r,i,o,s,c,l,u)=>{h(e,t,o,r,i,s,c,l,u);let d=a[a.length-1];n&&(d.aFurniture=!0),d.bFurniture=!0},k=[];for(let e=0;e<x.length;e++)for(let n=e+1;n<x.length;n++){let r=t.furniture[x[e]],i=t.furniture[x[n]],a=Math.hypot(i.x-r.x,i.z-r.z);r.site===i.site&&a>=10&&a<=34&&k.push([x[e],x[n],a])}k.sort((e,t)=>e[2]-t[2]||e[0]-t[0]||e[1]-t[1]);for(let[n,r,i]of k){let a=t.furniture[n],o=t.furniture[r];if(C[n]>=3||C[r]>=3)continue;let s=D((a.x+o.x)/2,(a.z+o.z)/2),c=_t(gt(e.seed^30699,n,r)),l=s<26?.85:s>70?.25:.85-.6*(s-26)/44;if(_t(gt(e.seed^81,r,n))>=l)continue;let u=S[Math.floor(c*7)%3],d=a.y+u,f=o.y+u,p=v(c),m=p===um.Cable?.3+i*.035:.35+i*.03;Math.max(d,f)-Math.min(a.y,o.y)>12.2||E(a.x,a.z,d,o.x,o.z,f,-1,-1,n,r,m)&&(O(p,n,!0,[a.x,a.z],d,r,[o.x,o.z],f,m,gt(e.seed,n,r)%4+1),C[n]++,C[r]++)}for(let r=0;r<i.length;r++){let a=i[r];if(a.skyline||a.row!==0)continue;let o=n[r][0],s=Math.sin(a.yaw),c=Math.cos(a.yaw),l=x.filter(e=>t.furniture[e].site===a.site&&C[e]<5).map(e=>{let n=t.furniture[e],r=n.x-a.x,i=n.z-a.z,o=Math.hypot(r,i);return{k:e,L:o,face:(r*s+i*c)/(o||1)}}).filter(e=>e.L>8&&e.L<30&&e.face>.3).sort((e,t)=>e.L-t.L),u=0;for(let n of l){if(u>=2)break;let i=t.furniture[n.k],s=g(a,o,i.x,i.z,u===1),c=_t(gt(e.seed^705,r,n.k)),l=S[1+Math.floor(c*5)%2],d=i.y+l,f=Math.min(a.y+o[5]-.4,Math.max(a.y+o[4]+1.2,d+(c-.5)));if(f-a.y>11.6||Math.abs(f-d)>2.5)continue;let p=Math.hypot(i.x-s[0],i.z-s[1]);if(p<6||p>30)continue;let m=v(c),h=m===um.Cable?.3+p*.035:.35+p*.03;E(s[0],s[1],f,i.x,i.z,d,r,-1,n.k,-1,h)&&(O(m,r,!1,s,f,n.k,[i.x,i.z],d,h,gt(e.seed,r,n.k)%4+1),C[n.k]++,u++)}}return a}var fm={Tower:0,Furniture:1,Span:2},pm=-7.5,mm=e=>e<0?0:e>1?1:e;function hm(e,t,n,r){let i=e.res,a=e.size/2,o=(t+a)/e.cell-.5,s=(n+a)/e.cell-.5;o=o<0?0:o>i-1.001?i-1.001:o,s=s<0?0:s>i-1.001?i-1.001:s;let c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=e.margin,p=(l*i+c)*2+r,m=p+2,h=p+i*2,g=h+2;return(f[p]*(1-u)+f[m]*u)*(1-d)+(f[h]*(1-u)+f[g]*u)*d}var gm=-1.8,_m=.6,vm=.3,ym=3.4,bm=1,xm=.8,Sm=.84,Cm=.5;function wm(e,t){let n=(e,t,n)=>t>e?(t-e)*n:0;return n(Math.max(e,-1e9),Math.min(t,gm),vm)+n(Math.max(e,gm),Math.min(t,_m),ym)+n(Math.max(e,_m),t,bm)}function Tm(e,t){let n=e,r=(e,r)=>{if(t<=0||n>=e)return;let i=(e-n)*r;t<=i?(n+=t/r,t=0):(n=e,t-=i)};return r(gm,vm),r(_m,ym),r(1/0,bm),n}function Em(e,t,n,r,i){let a=function(e,t,n){let r=t-.3,i=wm(r,n+xm),a=mm(e/Sm);return Tm(r,(a+.22*a*(1-a))*i)}(e,t,n);r[i]=a,r[i+1]=a,r[i+2]=mm((e-Cm)/.5),r[i+3]=e<=0?0:mm(e/.01)*mm((.94-e)/.1)}function eh(e,t,n){t[n]=mm(e/.55),t[n+1]=mm((e-.5)/.3),t[n+2]=mm((e-.8)/.2),t[n+3]=e<=0?0:mm(e/.02)*mm((.9-e)/.1)}var th=.72,nh=.92;function rh(e,t,n,r){let i=Math.min(e,t),a=mm((i-th)/.20000000000000007);n[r]=1,n[r+1]=a,n[r+2]=mm((i-nh)/.07999999999999996),n[r+3]=a<=0?0:mm((.9700000000000001-i)/.05)}var ih=class{items;progress;team;age;reached;constructor(e){this.items=e;let t=e.length;this.progress=new Float32Array(t),this.team=new Uint8Array(t),this.age=new Float32Array(t).fill(-1),this.reached=new Uint8Array(t)}reachMargin(e,t,n){let r=hm(e,t.ax,t.az,n);if(t.reach>0){let i=r>pm?r:-1/0;for(let r=1;r<=4;r++){let a=t.reach*r/4,o=hm(e,t.ax+t.ix*a,t.az+t.iz*a,n);o>pm&&o-a>i&&(i=o-a)}r=i+t.reach}return r}update(e,t,n=.6){let r=this.items,i=this.progress,a=this.age,o=this.team,s=this.reached;for(let c=0;c<r.length;c++){let l=r[c];if(l.kind===fm.Span||l.manual)continue;let u=!1;if(t){let e=this.reachMargin(t,l,0),r=this.reachMargin(t,l,1),i=+(r>e);(i?r:e)>=n&&(u=!0,o[c]=i)}s[c]=+!!u,u?(a[c]=a[c]<0?e:a[c]+e,a[c]>l.delay&&(i[c]=Math.min(1,i[c]+e/l.duration))):(a[c]=-1,i[c]=Math.max(0,i[c]-e/(l.duration*.6)))}for(let e=0;e<r.length;e++){let t=r[e];if(t.kind!==fm.Span)continue;let n=i[t.a],a=i[t.b];i[e]=Math.min(n,a),o[e]=o[t.a],s[e]=s[t.a]&s[t.b]}}settle(e,t=.6){this.update(0,e,t);for(let e=0;e<this.items.length;e++)this.items[e].kind!==fm.Span&&!this.items[e].manual&&(this.progress[e]=+!!this.reached[e],this.age[e]=this.reached[e]?1e6:-1);this.update(0,e,t)}};function ah(e,t,n,r,i,a=6){let o=t.items,s=t.progress,c=[];for(let e=0;e<o.length;e++){let t=o[e];if(t.kind!==fm.Tower||s[e]<=0||s[e]>=1)continue;let a=e*r;if(n[a+15]<.02)continue;let l=n[a]*.35+t.ax*.65,u=n[a+2]*.35+t.az*.65;c.push(Math.hypot(l-i[0],n[a+1]-i[1],u-i[2]),e,l,u)}let l=[];for(let e=0;e<c.length;e+=4)l.push(e);l.sort((e,t)=>c[e]-c[t]);let u=0;for(let t of l){if(u>=a||e.count>=e.capacity)break;let i=c[t+1]*r,o=n[i+13],s=n[i+15],l=Math.min(Math.max(o,1.6),6),d=s*Math.min(1,Math.max(0,o+2)/2)/(1+Math.max(0,o-6)/6)*.35;if(d<.01)continue;let f=e.data,p=e.count*8;f[p]=c[t+2],f[p+1]=n[i+1]+l,f[p+2]=c[t+3],f[p+3]=9,f[p+4]=+d,f[p+5]=.45*d,f[p+6]=.11*d,f[p+7]=0,e.count++,u++}return u}var oh=16,sh=96,ch=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function lh(t,n={}){let r=performance.now(),i=am(t,n.layout),a=performance.now(),o=[],s=e=>(o.push(e),o.length-1),c=new Int32Array(i.towers.length),l=[],u=new Map,d=new Map;i.towers.forEach((n,r)=>{let i=n.skyline?2:+(n.row>=1),a=n.row>0||n.skyline?[n.w,n.d,n.height,n.foot,n.seed,i].join(`|`):``,o=a?u.get(a):void 0;if(o===void 0){let r=Math.cos(n.yaw),c=Math.sin(n.yaw),l=n.row===0?(i,a)=>e(t.height,n.x+i*r+a*c,n.z-i*c+a*r)-n.y:void 0,{mesh:f,info:p}=rf({seed:n.seed,w:n.w,d:n.d,foot:n.foot,height:n.height,loud:n.loud,apron:n.apron,ground:l},n.skyline?`skyline`:`tower`,i);o=s(f),d.set(o,p.tiers),a&&u.set(a,o)}c[r]=o,l.push(d.get(o))});let f=dm(t,i,l),p={light:s(df()),sign:Array.from({length:4},(e,t)=>s(ff(t))),grate:s(hf(1.25)),mast:s(mf())},m=new Map,h=new Int32Array(f.map(e=>{let t=e.bFurniture?5:10,n=Math.round(e.len*t)/t,r=Math.round(e.dy*t)/t,i=Math.round(e.sag*t)/t,a=[e.kind,n,r,i,e.kind===um.Bridge||e.kind===um.Cable?0:e.seed].join(`|`),o=m.get(a);return o===void 0&&(o=s(e.kind===um.Bridge?gf(n,r):e.kind===um.Cable?vf(n,r,i):yf(n,r,i,e.seed,e.kind===um.Signs)),m.set(a,o)),o})),g=new Int32Array(_p.map(e=>s(e.model()))),_=performance.now(),v=typeof OffscreenCanvas<`u`?wu():null,y=performance.now();return{seed:t.seed,worldSize:t.size,layout:i,spans:f,meshes:o,towerMesh:c,spanMesh:h,buildingMesh:g,furnitureMesh:p,clearings:lm(i),atlas:v,ms:{layout:a-r,meshes:_-a,atlas:y-_,total:y-r}}}function uh(e,t,r,a={}){let o=performance.now(),s=e.device,c=a.timeScale??1,l=a.threshold??.6,u=a.data;u&&(u.seed!==t.seed||u.worldSize!==t.size)&&(console.warn(`decor: prepared data is for another world; preparing again`),u=void 0),u||=lh(t,{layout:a.layout});let{layout:d,spans:f,meshes:p,towerMesh:m,spanMesh:h,buildingMesh:g}=u,_=u.furnitureMesh,v=p.map(e=>({mesh:e,shadows:!0,minPx:3}));for(let e of m)v[e].minPx=2;for(let e of g)v[e].minPx=2;v[_.grate].shadows=!1,f.forEach((e,t)=>{v[h[t]].shadows=e.kind===um.Bridge,v[h[t]].minPx=2});let y=[],b=[],x=[];d.towers.forEach((e,t)=>{let n=d.sites[e.site],r=n.x-e.ax,i=n.z-e.az,a=Math.hypot(r,i)||1;r/=a,i/=a,y.push({kind:fm.Tower,ax:e.ax,az:e.az,ix:r,iz:i,reach:0,delay:e.delay*c,duration:e.duration*c}),b.push(m[t]),x.push(e.x,e.y,e.z,e.yaw)});let S=y.length;for(let e of d.furniture){let t=e.kind===xp.Light?_.light:e.kind===xp.Sign?_.sign[e.seed%_.sign.length]:e.kind===xp.Mast?_.mast:_.grate;y.push({kind:fm.Furniture,ax:e.x,az:e.z,ix:0,iz:0,reach:0,delay:(.6+e.delay)*c,duration:1.9*c}),b.push(t),x.push(e.x,e.y,e.z,e.yaw)}let C=y.length-S;f.forEach((e,t)=>{y.push({kind:fm.Span,ax:e.x,az:e.z,ix:0,iz:0,reach:0,delay:0,duration:1,a:e.aFurniture?S+e.a:e.a,b:e.bFurniture?S+e.b:e.b}),b.push(h[t]),x.push(e.x,e.y,e.z,e.yaw)});let w=y.length;for(let e=0;e<sh;e++)y.push({kind:fm.Tower,ax:0,az:0,ix:0,iz:0,reach:0,delay:0,duration:1,manual:!0}),b.push(g[0]),x.push(0,0,0,0);let T=new Uint8Array(sh),E=new Uint8Array(sh),D=y.length,O=new ih(y),k=new Float32Array(D*oh),A=new Uint16Array(b),j=new Uint8Array(D),M=new Uint32Array(D);for(let e=0;e<D;e++){let t=e*oh,n=p[b[e]],r=x[e*4+3];k[t]=x[e*4],k[t+1]=x[e*4+1],k[t+2]=x[e*4+2],k[t+3]=e*.6180339887%1,k[t+4]=Math.cos(r),k[t+5]=Math.sin(r),k[t+6]=y[e].kind===fm.Span?f[e-S-C].len:n.height,k[t+11]=1}let N=n.map(e=>[ch(e[0]),ch(e[1]),ch(e[2])]),P=[];d.towers.forEach((e,t)=>P.push(e.x,e.z,Math.hypot(e.w,e.d)/2,p[m[t]].height));let F=cm(d),I=new Float32Array(P),L=u.clearings??lm(d),R=s.createBindGroupLayout({label:`decor-uniforms`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),z=s.createBuffer({label:`decor-uniforms`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=s.createBindGroup({layout:R,entries:[{binding:0,resource:{buffer:z}}]}),ee=new Float32Array(8),te=Tu(s,u.atlas??void 0),V=new vc(e,R,v,te.createView()),ne=0;for(let e of p)ne+=e.indices.length/3;let re={towers:d.towers.length,furniture:C,spans:f.length,built:0,building:0,standing:0,visible:0,shadowCasters:0,triangles:0,shadowTriangles:0,drawCalls:0,cpuMs:0,prepareMs:0,buildMs:0,prepareDataMs:0,catalogueTriangles:ne};a.prebuilt&&O.settle(r,l);let H=new Float32Array(16),U=new Float32Array(16),ie=new Float32Array(16),ae=new Float32Array(24),oe=new Float32Array(16),se=new Float32Array(3),ce=1e3,le=0,ue=!0,de=!1,fe=O.progress;function pe(e){e>=0&&e<sh&&(T[e]=0,E[e]=0,fe[w+e]=0)}function me(e){for(let t=0;t<sh;t++)if(E[t]){let n=w+t;fe[n]=Math.min(1,fe[n]+e/y[n].duration),fe[n]>=1&&(E[t]=0)}}function he(){le=0;let e=0,t=0;for(let n=0;n<D;n++){let r=y[n],i=fe[n],a=n*oh;if(r.kind===fm.Span?i<.72:i<=0){j[n]=0;continue}M[le++]=n,i>=1?e++:t++,j[n]=+(i>=1);let o=N[O.team[n]]??N[0];if(k[a+8]=o[0],k[a+9]=o[1],k[a+10]=o[2],r.kind===fm.Tower){let e=p[b[n]];Em(i,e.minY,e.height,k,a+12)}else r.kind===fm.Furniture?eh(i,k,a+12):rh(fe[r.a],fe[r.b],k,a+12)}re.built=e,re.building=t,re.standing=le}let ge={prepare(e){if(!ue||!de)return;let t=performance.now(),n=e.cascades,r=Math.min(n.count,4);for(let e=0;e<r;e++)oe[e*4]=n.spheres[e*4],oe[e*4+1]=n.spheres[e*4+1],oe[e*4+2]=n.spheres[e*4+2],oe[e*4+3]=n.spheres[e*4+3]*1.03+.5;V.prepare({eye:se,planes:ae,pxPerRad:ce,cascadeSpheres:oe,cascadeCount:r,toLight:n.toLight},M,le,k,A,j),re.visible=V.stats.instances,re.shadowCasters=V.stats.shadowInstances,re.prepareMs=performance.now()-t},gbuffer(e,t){ue&&de&&(V.draw(e,t.frameBindGroup,B,0),re.triangles=V.stats.triangles,re.shadowTriangles=V.stats.shadowTriangles,re.drawCalls=V.stats.drawCalls)},shadow(e,t,n){ue&&de&&(V.draw(e,t.frameBindGroup,B,n+1),re.shadowTriangles=V.stats.shadowTriangles,re.drawCalls=V.stats.drawCalls)}},_e=[];return re.buildMs=performance.now()-o,re.prepareDataMs=a.data?0:u.ms.total,{hooks:ge,update:function(t){let n=performance.now(),a=t.camera,o=e.canvas.width,c=e.canvas.height;i.lookAt(H,a.eye,a.target,a.up??[0,1,0]),i.perspectiveReverseZ(U,a.fovY,o/c,a.near),i.mul(ie,U,H),W(ae,ie),ce=c/(2*Math.tan(a.fovY*.5)),se[0]=a.eye[0],se[1]=a.eye[1],se[2]=a.eye[2],O.update(Math.max(0,t.dt),r,l),me(Math.max(0,t.dt)),he(),ee[0]=t.time,ee[1]=t.wetness??0,ee[2]=t.glow??1,ee[3]=t.wind??1,ee[4]=.8,ee[5]=.6,s.queue.writeBuffer(z,0,ee),de=!0,re.cpuMs=performance.now()-n},stats:re,blockers:F,clearings:L,towers:I,writeLights:function(e,t,n=48){_e.length=0;for(let e=0;e<le;e++){let n=M[e],r=n*oh;if(k[r+14]<=.02)continue;let i=p[b[n]];for(let e=0;e<i.lights.length;e++){let a=i.lights[e],o=k[r+4],s=k[r+5],c=k[r]+a.p[0]*o+a.p[2]*s,l=k[r+1]+a.p[1],u=k[r+2]-a.p[0]*s+a.p[2]*o,d=Math.hypot(c-t[0],l-t[1],u-t[2]);_e.push(d,n,e,c,l,u)}}let r=[];for(let e=0;e<_e.length;e+=6)r.push(e);r.sort((e,t)=>_e[e]-_e[t]);let i=ah(e,O,k,oh,t);for(let t of r){if(i>=n||e.count>=e.capacity)break;let r=_e[t+1],a=p[b[r]].lights[_e[t+2]],o=k[r*oh+14],s=a.late?Math.max(0,(o-.72)/.28):Math.min(1,o/.6);if(s<=0)continue;let c=e.data,l=e.count*8;c[l]=_e[t+3],c[l+1]=_e[t+4],c[l+2]=_e[t+5],c[l+3]=a.r,c[l+4]=a.c[0]*s,c[l+5]=a.c[1]*s,c[l+6]=a.c[2]*s,c[l+7]=0,e.count++,i++}return i},ready:V.ready,layout:{...d,spans:f},progress:O.progress,setConversion(e){r=e},settle(){O.settle(r,l),he()},advance(e){O.update(e,r,l),me(e),he()},reset(){fe.fill(0,0,w),O.age.fill(-1),he()},addBuilding:function(e,t,n=1,r=!1){let i=T.indexOf(0);if(i<0)return-1;let a=w+i,o=a*oh,s=p[g[e.kind]];return T[i]=1,E[i]=+!!r,b[a]=A[a]=g[e.kind],y[a].duration=_p[e.kind].buildTime*c,k[o]=e.x,k[o+1]=t,k[o+2]=e.z,k[o+4]=Math.cos(e.yaw),k[o+5]=Math.sin(e.yaw),k[o+6]=s.height,k[o+11]=1,O.team[a]=e.team,fe[a]=Math.max(1e-4,Math.min(1,n)),i},removeBuilding:pe,clearBuildings(){for(let e=0;e<sh;e++)pe(e)},setEnabled(e){ue=e},dispose(){V.dispose(),z.destroy(),te.destroy()}}}var dh={Body:0,Caudal:1,Dorsal:2,Pectoral:3,Pelvic:4,Anal:5,Barbel:6};function fh(e){let t=e.length,n=e.map((n,r)=>{if(r===0||r===t-1)return 0;let[i,a]=e[r-1],[o,s]=e[r+1];return(s-a)/(o-i)});return r=>{if(r<=e[0][0])return e[0][1];if(r>=e[t-1][0])return e[t-1][1];let i=0;for(;r>e[i+1][0];)i++;let[a,o]=e[i],[s,c]=e[i+1],l=s-a,u=(r-a)/l,d=u*u,f=d*u;return(2*f-3*d+1)*o+(f-2*d+u)*l*n[i]+(-2*f+3*d)*c+(f-d)*l*n[i+1]}}var ph=(e,t)=>e>=t?1:Math.sqrt(Math.max(0,1-(1-e/t)*(1-e/t))),mh=fh([[0,.05],[.08,.066],[.2,.08],[.3,.082],[.45,.074],[.62,.058],[.78,.04],[.9,.024],[.96,.019],[1,.018]]),hh=fh([[0,.058],[.06,.09],[.15,.118],[.27,.138],[.4,.145],[.55,.126],[.72,.088],[.86,.054],[.94,.042],[1,.044]]),gh=fh([[0,.054],[.08,.08],[.22,.1],[.4,.113],[.55,.104],[.7,.078],[.84,.05],[.94,.04],[1,.043]]),_h=e=>mh(e)*ph(e,.07),vh=e=>hh(e)*ph(e,.06),yh=e=>gh(e)*ph(e,.05);function bh(){let e=[],t=[],n=[0,0,0],r=[0,0,0],i=[0,0,0],a=[0,0,0],o=[0,0,0],s=(e,t,n,s)=>{let c=.001;e(t+c,n,r),e(t-c,n,i),e(t,n+c,a),e(t,n-c,o);let l=r[0]-i[0],u=r[1]-i[1],d=r[2]-i[2],f=a[0]-o[0],p=a[1]-o[1],m=a[2]-o[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v,s[0]=h,s[1]=g,s[2]=_},c=[0,0,0],l=(r,i,a,o,l,u,d=1)=>{let f=e.length/12;for(let t=0;t<=i;t++)for(let f=0;f<=a;f++){let p=t/i,m=(f/a)**+d;r(p,m,n),s(r,Math.min(Math.max(p,.001),.999),Math.min(Math.max(m,.001),.999),c),e.push(n[0],n[1],n[2],c[0],c[1],c[2],m,p,o,m,l,u)}for(let e=0;e<i;e++)for(let n=0;n<a;n++){let r=f+e*(a+1)+n;t.push(r,r+a+1,r+1,r+1,r+a+1,r+a+2)}};{let s=(e,t,n)=>{let r=Math.cos(e),i=Math.sin(e),a=-.022*(1-Math.min(1,t/.12))**2;n[0]=t,n[1]=_h(t)*r,n[2]=(i>=0?vh(t):yh(t))*i+a};for(let t=0;t<=72;t++){let l=t/72,u=l<.15?.15*(l/.15)**1.6:l;for(let l=0;l<=32;l++){let d=l/32-.5,f=Math.PI*.5+d*Math.PI*2;if(s(f,u,n),t===0)c[0]=-1,c[1]=0,c[2]=0;else{let e=.001,t=Math.max(u,.002);s(f+e,t,r),s(f-e,t,i),s(f,t+e,a),s(f,t-e,o);let l=r[0]-i[0],d=r[1]-i[1],p=r[2]-i[2],m=a[0]-o[0],h=a[1]-o[1],g=a[2]-o[2],_=d*g-p*h,v=p*m-l*g,y=l*h-d*m;v*n[1]+y*n[2]<0&&(_=-_,v=-v,y=-y);let b=Math.hypot(_,v,y)||1;c[0]=_/b,c[1]=v/b,c[2]=y/b}e.push(n[0],n[1],n[2],c[0],c[1],c[2],u,d,dh.Body,_h(u),vh(u),yh(u))}}for(let e=0;e<72;e++)for(let n=0;n<32;n++){let r=0+e*33+n;t.push(r,r+32+1,r+1,r+1,r+32+1,r+32+2)}}l((e,t,n)=>{let r=e*2-1,i=Math.abs(r),a=.4*(.38+.62*(Math.min(1,i/.8)**1.5*(1-.25*Math.max(0,(i-.85)/.15)))),o=r*.62*(1-.3*t),s=t*t*.05;n[0]=.955+t*a*Math.cos(o),n[1]=0,n[2]=r*.03+t*a*Math.sin(o)-s},30,12,dh.Caudal,0,26),l((e,t,n)=>{let r=.37+.36*e,i=.55+.55*e,a=.15*(.25+.75*Math.max(0,Math.sin(Math.PI*Math.min(1,.12+e*1)))**.6)*(1-.55*e);n[0]=r+t*a*Math.sin(i),n[1]=0,n[2]=vh(r)*.96+t*a*Math.cos(i)},22,6,dh.Dorsal,0,20);let u=(e,t,n,r,i,a,o,s,c,u,d,f)=>{l((c,l,u)=>{let d=(i+(a-i)*c)*(1-.12*l),f=o*(.5+.5*Math.sin(Math.PI*(.1+.8*c))**.7),p=l*f*Math.sin(d),m=l*f*Math.cos(d);u[0]=t-.03*c+m,u[1]=e*(n+p*Math.cos(s)),u[2]=r-p*Math.sin(s)-.015*l*l},d,f,c,e,u)};for(let e of[1,-1])u(e,.22,.07,-.06,.35,1.55,.22,.32,dh.Pectoral,14,16,9),u(e,.5,.035,-.095,.25,1.1,.12,.85,dh.Pelvic,8,9,5);l((e,t,n)=>{let r=.74+.08*e,i=.8+.4*e,a=.085*(.5+.5*Math.sin(Math.PI*(.2+.7*e)));n[0]=r+t*a*Math.sin(i),n[1]=0,n[2]=-yh(r)*.94-t*a*Math.cos(i)},8,5,dh.Anal,0,8);let d=(e,t,n,r,i)=>{let a=.35,o=.6*e,s=-.55,c=Math.hypot(a,o,s);a/=c,o/=c,s/=c;for(let c of[0,1]){let u=c?-o:0,d=c?a:-s,f=c?0:o,p=Math.hypot(u,d,f)||1;u/=p,d/=p,f/=p,l((c,l,p)=>{let m=(c-.5)*.006*(1-.8*l),h=l*l*i;p[0]=t+a*l*i+.9*h+u*m,p[1]=n*e+o*l*i-.3*e*h+d*m,p[2]=r+s*l*i+.25*h+f*m},1,8,dh.Barbel,e,0)}};for(let e of[1,-1])d(e,.03,.026,-.045,.04),d(e,.014,.018,-.046,.022);let f=new Float32Array(e),p=new Uint32Array(t);return{vertices:f,indices:p,vertexCount:f.length/12,triangleCount:p.length/3}}function xh(e,t=320){let n=Math.floor(e.length/3),r=n*20,i=new Float64Array((r+1)*3),a=new Float64Array(r+1);for(let t=0;t<=r;t++){let r=Math.floor(t/20)%n,o=t%20/20,s=(r-1+n)%n*3,c=r*3,l=(r+1)%n*3,u=(r+2)%n*3,d=o*o,f=d*o,p=-.5*f+d-.5*o,m=1.5*f-2.5*d+1,h=-1.5*f+2*d+.5*o,g=.5*f-.5*d;for(let n=0;n<3;n++)i[t*3+n]=e[s+n]*p+e[c+n]*m+e[l+n]*h+e[u+n]*g;t>0&&(a[t]=a[t-1]+Math.hypot(i[t*3]-i[t*3-3],i[t*3+1]-i[t*3-2],i[t*3+2]-i[t*3-1]))}let o=a[r],s=o/t,c=new Float32Array(t*3),l=0;for(let e=0;e<t;e++){let t=e*s;for(;l<r-1&&a[l+1]<t;)l++;let n=a[l+1]-a[l],o=n>1e-9?(t-a[l])/n:0;for(let t=0;t<3;t++)c[e*3+t]=i[l*3+t]+(i[l*3+3+t]-i[l*3+t])*o}return{n:t,pos:c,length:o,step:s}}function Sh(e,t,n,r=0){let i=t/e.length%1;i<0&&(i+=1),i*=e.n;let a=Math.floor(i);a>=e.n&&(a=e.n-1);let o=i-a,s=a*3,c=(a+1)%e.n*3,l=e.pos;n[r]=l[s]+(l[c]-l[s])*o,n[r+1]=l[s+1]+(l[c+1]-l[s+1])*o,n[r+2]=l[s+2]+(l[c+2]-l[s+2])*o}var Ch=1.42,wh=.6,Th=Math.PI*2,Eh=.21,eg=.32,tg=e=>_t(e.seed^12129)*Th;function ng(e,t){let n=tg(e);return e.speed*(t+eg/Eh*(Math.sin(Eh*t+n)-Math.sin(n)))}function rg(e,t){return 1+eg*Math.cos(Eh*t+tg(e))}function ig(e,t){return Th*ng(e,t)/(wh*e.length)}function ag(e,t){return e.offset+ng(e,t)}function og(e){return e<=1?.018+.035*e+.06*e*e:.113+.18*(e-1)}var sg=new Float64Array(108),cg=new Float64Array(36),lg=[0,0,0],ug=[0,0,0],dg=[0,0,0];function fg(e,t,n,r){Sh(e.loop,t,n),r&&r.k!==1&&(n[0]=r.cx+r.k*(n[0]-r.cx),n[2]=r.cz+r.k*(n[2]-r.cz))}function pg(e,t,n,r=0,i){let a=e.length,o=ag(e,t),s=ig(e,t),c=.72+.28*rg(e,t),l=i?1/i.k:1,u=.1*a*l,d=.3*a*l,f=.3*a,p=(t,n)=>fg(e,t,n,i);for(let e=0;e<36;e++){let t=e/35*Ch,n=o-t*a*l;p(n,lg),p(n+u,ug),p(n-u,dg);let r=ug[0]-dg[0],i=ug[2]-dg[2],m=Math.hypot(r,i)||1;r/=m,i/=m;let h=og(t)*a*c*Math.sin(s-Th*t/1);sg[e*3]=lg[0]+i*h,sg[e*3+1]=lg[1],sg[e*3+2]=lg[2]-r*h,p(n+2*d,ug),p(n-2*d,dg);let g=ug[0]-lg[0],_=ug[2]-lg[2],v=lg[0]-dg[0],y=lg[2]-dg[2],b=Math.hypot(g,_)||1,x=Math.hypot(v,y)||1;g/=b,_/=b,v/=x,y/=x;let S=(y*g-v*_)/(2*f)*a*1.25;cg[e]=S<-.5?-.5:S>.5?.5:S}for(let e=0;e<36;e++){let t=e>0?e-1:0,i=e<35?e+1:35,a=sg[t*3]-sg[i*3],o=sg[t*3+1]-sg[i*3+1],s=sg[t*3+2]-sg[i*3+2],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=s,u=-a,d=Math.hypot(l,u)||1;l/=d,u/=d;let f=o*u,p=s*l-a*u,m=-o*l,h=Math.cos(cg[e]),g=Math.sin(cg[e]),_=r+e*12;n[_]=sg[e*3],n[_+1]=sg[e*3+1],n[_+2]=sg[e*3+2],n[_+3]=0,n[_+4]=l*h-f*g,n[_+5]=-p*g,n[_+6]=u*h-m*g,n[_+7]=0,n[_+8]=f*h+l*g,n[_+9]=p*h,n[_+10]=m*h+u*g,n[_+11]=0}}function mg(e,t,n,r){let i=e.size*.5,a=e.res,o=a-1;if(t<-i||t>i||n<-i||n>i)return r.team=-1,r.margin=-8,r;let s=(t+i)/e.cell-.5,c=(n+i)/e.cell-.5;s=s<0?0:s>o?o:s,c=c<0?0:c>o?o:c;let l=Math.floor(s),u=Math.floor(c);l>=o&&(l=o-1),u>=o&&(u=o-1);let d=s-l,f=c-u,p=(u*a+l)*2,m=a*2,h=e.margin,g=(1-d)*(1-f),_=d*(1-f),v=(1-d)*f,y=d*f,b=h[p]*g+h[p+2]*_+h[p+m]*v+h[p+m+2]*y,x=h[p+1]*g+h[p+3]*_+h[p+m+1]*v+h[p+m+3]*y,S=x+fn,C=b+fn,w=b-(S>0?S:0),T=x-(C>0?C:0);return w>=T?(r.team=w>0?0:-1,r.margin=w):(r.team=T>0?1:-1,r.margin=T),r}function hg(e,t,n,r){let i=e.size*.5,a=e.res,o=a-1;if(t<-i||t>i||n<-i||n>i)return-8;let s=(t+i)/e.cell-.5,c=(n+i)/e.cell-.5;s=s<0?0:s>o?o:s,c=c<0?0:c>o?o:c;let l=Math.floor(s),u=Math.floor(c);l>=o&&(l=o-1),u>=o&&(u=o-1);let d=s-l,f=c-u,p=(u*a+l)*2+ +!!r,m=(u*a+l)*2+ +!r,h=a*2,g=e.margin,_=(1-d)*(1-f),v=d*(1-f),y=(1-d)*f,b=d*f,x=g[p]*_+g[p+2]*v+g[p+h]*y+g[p+h+2]*b,S=g[m]*_+g[m+2]*v+g[m+h]*y+g[m+h+2]*b+fn;return x-(S>0?S:0)}function gg(e,t){let n=e.sources,r=t*8,i=n[r],a=n[r+1],o=n[r+2],s=n[r+4];for(let e=0;e<255;e++){if(e===t)continue;let r=e*8;if(n[r+5]!==pn.Free&&n[r+4]===s&&!(Math.hypot(n[r]-i,n[r+1]-a)>90)&&(n[r+2]>o||n[r+2]===o&&e<t))return!1}return!0}function _g(e,t,n,r){let i=0,a=0;for(let o of r){let r=o.x-e,s=o.z-t,c=Math.hypot(r,s);if(c<4||c>n+14)continue;let l=o.height*(.5+c/n);i+=r/c*l,a+=s/c*l}return Math.hypot(i,a)<1e-6?null:Math.atan2(a,i)}var vg=.5,yg=.16;function bg(e,t){let n=t*8,r=e.sources;if(r[n+5]===pn.Free)return 0;let i=r[n+2],a=(r[n+3]-vg*i)/(yg*i);return a<0?0:a>1?1:a}function xg(e,t){let n=t*8,r=e.sources;if(r[n+5]!==pn.Growing)return 0;let i=r[n+2]-r[n+3];return i>0?i:0}var Sg=.6,Cg=1.11;function wg(e,t,n){let r=t.slot*8,i=e.sources,a=i[r],o=i[r+1],s=i[r+2],c=i[r+3],l=t.edge+Sg*.5*t.height,u=(c-l)/Math.max(1,Math.min(t.reach,s-l));n.cx=a,n.cz=o,n.k=u>=1?1:u<.5?.5:u,n.fit=u<=.4?0:u>=.55?1:(u-.4)/.15}var Tg=Math.PI*2;function Eg(e){return e>=32?2:+(e>=20)}function e_(t,n,r,i,a,o=xg(n,r)){let s=r*8,c=n.sources,l=c[s],u=c[s+1],d=c[s+2],f=c[s+4],p=gt(t.seed,Math.round(l*8)+7919*i,Math.round(u*8)),m=vt(p),h=i===0&&a.primary!==!1,g=h?Math.min(n_,Math.max(8,d*.38)):Math.min(r_,Math.max(4.6,d*.17)),_=d*(h?.66:.5),v=h?Math.max(a.minHeight,14)+m.float()*2.5:a.minHeight+.6+m.float()*1.2,y=h?1:-1,b=(h?.15:.22)*(.9+.2*m.float()),x=m.float(),S=a.obstacles.filter(e=>Math.hypot(e.x-l,e.z-u)<d+e.radius+.16*g+6),C={minHeight:a.minHeight,obstacles:S},w=_g(l,u,d,S)??-Math.PI/2+(m.float()-.5)*1.2,T=h?{bearing:w+(m.float()-.5)*.5,out:.5*d,along:.55*d,across:.25*d}:{bearing:w+(i===0?0:1)*(m.float()-.5)*.5,out:.92*d,along:.5*d,across:Math.max(.11*d,.6*g+.5)};for(let[a,s,c,d,m]of[[1,0,10,1,1],[.82,0,10,1,.6],[.66,0,10,1,.3],[1,0,10,0,1],[.82,0,10,0,.6],[1,7,10,0,1],[.82,14,12,0,1],[.82,7,1/0,0,.6],[.66,7,1/0,0,.3]]){let S=g*a;if(S<4.5)continue;let w=2.2+.12*S+Sg*.5*(v+s),E={...T,out:T.out*m},D=i_(t,n,f,l,u,_,v+s,S,w,C,vt(ht(p,77)),y,o,c,d>0,E);if(!D)continue;let O=0,k=0;for(let n=0;n<D.n;n++){let r=D.pos[n*3],i=D.pos[n*3+2];O+=(D.pos[n*3+1]-e(t.height,r,i))/D.n,k=Math.max(k,Math.hypot(r-l,i-u))}return{slot:r,index:i,team:f,seed:p,length:S,loop:D,edge:w,speed:S*b,offset:x*D.length,variant:+!h,height:O,reach:k}}return null}var t_=e=>e>-6.5,n_=12.5,r_=6.5;function i_(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=t.height,v=i,y=a;if(g){let e=Math.cos(g.bearing),t=Math.sin(g.bearing),o=g.out;for(;o>0;--o){let s=hg(n,i+e*o,a+t*o,r);if(t_(s)&&s+p>=l+g.across)break}v=i+e*Math.max(0,o),y=a+t*Math.max(0,o)}h&&(y-=.5*Cg*s);let b=new Float64Array(10),x=new Float64Array(10),S=new Float64Array(10),C=new Float64Array(10),w=new Float64Array(10),T=d.float()*Tg,E=d.float()*Tg,D=e(_,v,y);for(let t=0;t<10;t++){b[t]=T+f*(t+(d.float()-.5)*.45)*Tg/10;let i=Math.cos(b[t]),a=Math.sin(b[t]),c=0;for(let t=1;t<=o*1.3;t+=1){let o=hg(n,v+i*t,y+a*t,r);if(!t_(o)||o+p<l)break;if(h){let e=hg(n,v+i*t,y+a*t+Cg*s,r);if(!t_(e)||e+p<2.5)break}c=t;let u=e(_,v+i*t,y+a*t);u>D&&(D=u)}S[t]=c;let u=o*(.72+.4*d.float());if(g){let e=b[t]-g.bearing,n=Math.abs(Math.cos(e)),r=Math.abs(Math.sin(e)),i=Math.min(g.across,g.along),a=g.along-i;u=(i*r/Math.max(n,1e-6)<=a?i/Math.max(n,1e-6):a*r+Math.sqrt(Math.max(0,i*i-a*a*n*n)))*(.95+.1*d.float())}x[t]=Math.min(u,c),w[t]=Math.sin(t/10*2*Tg+E)*.9+Math.sin(t/10*3*Tg+E*1.7)*.5}let O=u.obstacles,k=.16*c+1.2,A=.2*c+1.5,j=D+s,M=new Float64Array(30),N=(e,t)=>{let n=e-v,r=t-y,i=Math.hypot(n,r)||1,a=0,o=-2;for(let e=0;e<10;e++){let t=(Math.cos(b[e])*n+Math.sin(b[e])*r)/i;t>o&&(o=t,a=e)}return a},P=null,F=new Uint8Array(10);for(let t=0;t<220;t++){for(let e=0;e<10;e++)M[e*3]=v+Math.cos(b[e])*x[e],M[e*3+2]=y+Math.sin(b[e])*x[e],M[e*3+1]=j+w[e]+C[e];P=xh(M,256);let i=!0;F.fill(0);let a=P.pos;for(let o=0;o<P.n;o++){let u=a[o*3],d=a[o*3+1],f=a[o*3+2],g=hg(n,u,f,r),b=h?hg(n,u,f+Cg*Math.min(d-e(_,u,f),s+4),r):l;if(!t_(g)||g+p<l*.85||!t_(b)||b+p<1.5){i=!1;let e=N(u,f);F[e]||(F[e]=1,x[e]*=.93,x[(e+1)%10]*=.985,x[(e+10-1)%10]*=.985)}else for(let n=0;n<O.length;n++){let r=O[n],a=u-r.x,o=f-r.z,s=r.radius+k;if(a*a+o*o>=s*s)continue;let l=e(_,r.x,r.z)+r.height+A;if(d>=l)continue;i=!1;let p=N(u,f);if(F[p])break;F[p]=1;let h=Math.hypot(r.x-v,r.z-y),g=h+s+.6,b=h-s-.6,T=x[p];if(t<70&&x[p]>=h&&g<=S[p]?x[p]=Math.max(x[p],Math.min(g,x[p]+2)):t<70&&x[p]<h&&b>=Math.max(4,.45*c)?x[p]=Math.min(x[p],Math.max(b,x[p]-2)):t<70&&g<=S[p]&&(x[p]=Math.min(g,x[p]+2)),x[p]===T){let e=l+.5-(j+w[p]);e<=m?(C[p]=Math.max(C[p]+.5,Math.min(e,C[p]+Math.max(3,e*.25))),C[(p+1)%10]=Math.max(C[(p+1)%10],C[p]*.6),C[(p+10-1)%10]=Math.max(C[(p+10-1)%10],C[p]*.6)):x[p]*=.94}break}}if(i){let e=Math.max(1,Math.round(.3*c/P.step)),n=-1,r=.5*c;for(let t=0;t<P.n;t++){let i=(t-e+P.n)%P.n*3,o=t*3,s=(t+e)%P.n*3,c=a[o]-a[i],l=a[o+2]-a[i+2],u=a[s]-a[o],d=a[s+2]-a[o+2],f=a[s]-a[i],p=a[s+2]-a[i+2],m=Math.abs(c*d-l*u);if(m<1e-6)continue;let h=Math.hypot(c,l)*Math.hypot(u,d)*Math.hypot(f,p)/(2*m);h<r&&(r=h,n=t)}if(n>=0&&t<219){i=!1;let e=N(a[n*3],a[n*3+2]),t=(e+1)%10,r=(e+10-1)%10;x[e]>.5*(x[t]+x[r])?x[e]*=.95:(x[t]=Math.max(x[e],x[t]*.95),x[r]=Math.max(x[e],x[r]*.95))}}if(i)break;if(t===219)return null}if(!P)return null;let I=0;for(let e=0;e<10;e++)I+=x[e]/10;if(I<.62*c||P.length<4.2*c)return null;let L=0;for(let t=0;t<P.n;t++){let n=u.minHeight-(P.pos[t*3+1]-e(_,P.pos[t*3],P.pos[t*3+2]));n>L&&(L=n)}if(L>0){for(let e=0;e<10;e++)M[e*3+1]+=L+.05;P=xh(M,256)}return P}var a_={Banner:0,Panel:1,Emblem:2,Ticker:3,Ribbon:4,Crest:5},o_=[[1.3,4.4,3.8],[3.6,2,4.3],[2.6,2.6,4],[5.2,.62,4.6],[.62,6.4,3.6],[2.5,2.5,4.4]];function s_(e,t,n){let r=e.masks;if(!r||!r.track)return!1;let i=e.size*.5,a=e.size/(r.res-1);for(let[e,o]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let s=Math.round((t+e+i)/a),c=Math.round((n+o+i)/a);if(s<0||c<0||s>=r.res||c>=r.res)continue;let l=r.track[c*r.res+s];if(l>0&&(1-l/255)*4+Math.hypot(e,o)<4.5)return!0}return!1}var c_=[6,6,3,4,4,2],l_=8.6,u_=[[a_.Banner,.32],[a_.Emblem,.26],[a_.Panel,.24],[a_.Crest,.18]];function d_(t,n){let r=[],i=t.height,a=t.size*.5,o=n.spacing>0?n.spacing:16,s=Math.ceil((-a+6)/o),c=Math.floor((a-6)/o),l=(e,n)=>{let r=_t(ht(gt(t.seed^20976,e,n),3)),i=0;for(let[e,t]of u_)if(i+=t,r<i)return e;return a_.Banner},u=new Map;for(let a=s;a<=c;a++)for(let d=s;d<=c;d++){let s=gt(t.seed^20976,d,a);if(_t(s)>.55)continue;let c=d*o,f=a*o,p=e(i,c,f);if(Math.abs(e(i,c+1.5,f)-e(i,c-1.5,f))+Math.abs(e(i,c,f+1.5)-e(i,c,f-1.5))>.8||s_(t,c,f))continue;let m=u.get(`${d-1},${a}`),h=u.get(`${d},${a-1}`),g=l(d,a);if(g===m||g===h){for(let[e]of u_)if(e!==m&&e!==h){g=e;break}}let _=o_[g],v=Math.min(1.6,(l_-_[2])/_[1])*(.86+.14*_t(ht(s,6))),y=_[0]*v*.5,b=!1;for(let e of n.obstacles)if(Math.hypot(c-e.x,f-e.z)<e.radius+y+1.2){b=!0;break}if(b)continue;let x=(_t(ht(s,5))-.5)*.4;u.set(`${d},${a}`,g),r.push({x:c,y:p,z:f,kind:g,yaw:x,size:v,variant:ht(s,7)%c_[g],seed:ht(s,8)})}return r}var f_=3.5;function p_(e,t){t.length=0;let n=e.sources;for(let e=0;e<255;e++){let r=e*8;n[r+5]!==pn.Free&&t.push(n[r],n[r+1],_n(n[r+2])+2.5)}return t}var m_=2048,h_=2048,g_=[[224,768],[448,248],[0,0],[1024,120],[96,1024],[320,320]],__=[6,6,0,4,4,2],v_=16;function y_(e,t){switch(e){case 0:return[v_+t*(g_[0][0]+v_),v_];case 1:return[v_+t%4*(g_[1][0]+v_),1392+Math.floor(t/4)*(g_[1][1]+v_)];case 3:return[v_,800+t*(g_[3][1]+v_)];case 4:return[1472+t*(g_[4][0]+v_),v_];case 5:return[1056+t*(g_[5][0]+v_),1056];default:return[0,0]}}function b_(e,t){let n=__[e]??0;if(!n)return[0,0,0,0];let[r,i]=y_(e,t%n),[a,o]=g_[e];return[r/m_,i/h_,(r+a)/m_,(i+o)/h_]}var x_=`rgb(255,0,0)`,S_=`rgb(0,255,0)`,C_=`rgb(0,0,255)`,w_=[`SUNBREAK`,`DAWN WARD`,`KOI GATE`,`SECTOR 07`,`ORVEN 3`,`TALSA LINE`,`MIRREN 22`,`SOLAR CORE`,`KESTREL DECK`,`AMBER RUN`,`HALO MARKET`,`VESSA 9`];function T_(e,t,n,r,i,a,o){let s=vt(ht(27679,t)),c=e=>n+e/4*i,l=e=>r+e/6*a;e.lineWidth=o,e.lineCap=`square`,e.lineJoin=`miter`,e.beginPath();let u=1+s.int(3);if(s.float()<.7)e.moveTo(c(u)+i*.08,l(0)),e.lineTo(c(u),l(6));else{let t=1+s.int(5);e.moveTo(c(0),l(t)),e.lineTo(c(4),l(t))}let d=1+s.int(3);for(let t=0;t<d;t++){let t=s.int(5);if(t===0){let t=s.int(7),n=s.int(2),r=2+s.int(3);e.moveTo(c(n),l(t)),e.lineTo(c(r),l(t))}else if(t===1){let t=s.int(5),n=s.int(3),r=n+2+s.int(7-n-2);e.moveTo(c(t),l(n)),e.lineTo(c(t),l(Math.min(6,r)))}else if(t===2){let t=s.int(3);e.moveTo(c(0),l(t)),e.lineTo(c(3+s.int(2)),l(t+2+s.int(3)))}else if(t===3){let t=s.int(4),n=1+s.int(4);e.moveTo(c(t),l(n)),e.lineTo(c(t),l(n+2)),e.lineTo(c(t+1+s.int(2)),l(n+2))}else{let t=c(1+s.int(3)),n=l(1+s.int(5)),r=i*(.18+.12*s.float());e.moveTo(t+r,n),e.arc(t,n,r,0,Math.PI*(1+s.float()))}}e.stroke(),s.float()<.35&&(e.beginPath(),e.arc(c(3.5),l(.6),o*.75,0,Math.PI*2),e.fill())}function E_(e,t,n,r,i,a){e.save(),e.translate(t,n),e.fillStyle=i,e.beginPath(),e.arc(0,0,r*.55,0,Math.PI*2),e.fill(),e.globalCompositeOperation=`destination-out`,e.rotate(-.4),e.fillRect(-r,-r*.05,r*2,r*.1),e.restore(),e.save(),e.translate(t,n),e.strokeStyle=a,e.lineWidth=Math.max(2,r*.09),e.lineCap=`butt`,e.beginPath(),e.arc(0,0,r*.82,-.3,2.3),e.stroke(),e.beginPath(),e.arc(0,0,r*.82,2.84,5.4),e.stroke(),e.restore()}var e1=e=>{let t=[[0,.03],[.06,.07],[.2,.095],[.35,.098],[.55,.075],[.75,.045],[.9,.025],[1,.02]],n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let r=Math.min(1,Math.max(0,(e-t[n][0])/(t[n+1][0]-t[n][0]))),i=r*r*(3-2*r);return t[n][1]+(t[n+1][1]-t[n][1])*i};function t1(e,t,n,r,i,a){let o=[],s=[];for(let e=0;e<=40;e++){let r=e/40,[i,a,c]=t(r),l=e1(r)*n,u=-Math.sin(c),d=Math.cos(c);o.push([i+u*l,a+d*l]),s.push([i-u*l,a-d*l])}let c=()=>{e.beginPath(),e.moveTo(o[0][0],o[0][1]);for(let t of o)e.lineTo(t[0],t[1]);for(let t=s.length-1;t>=0;t--)e.lineTo(s[t][0],s[t][1]);e.closePath()};e.fillStyle=i,c(),e.fill(),e.strokeStyle=r,e.lineWidth=Math.max(2.5,n*.022),e.lineJoin=`round`,c(),e.stroke();for(let r of[1,-1]){let[o,s,c]=t(.24),l=-Math.sin(c)*r,u=Math.cos(c)*r,d=e1(.24)*n,f=o+l*d,p=s+u*d,m=Math.cos(c),h=Math.sin(c);e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(f+l*n*.16+m*n*.02,p+u*n*.16+h*n*.02,f+l*n*.1+m*n*.14,p+u*n*.1+h*n*.14),e.quadraticCurveTo(f+l*n*.03+m*n*.08,p+u*n*.03+h*n*.08,f+m*n*.07,p+h*n*.07),e.fillStyle=i,e.fill(),e.strokeStyle=a,e.lineWidth=Math.max(2,n*.014),e.stroke()}let[l,u,d]=t(1),f=Math.cos(d),p=Math.sin(d),m=-p,h=f;e.beginPath(),e.moveTo(l,u);for(let t of[1,-1])e.moveTo(l,u),e.bezierCurveTo(l+f*n*.12+m*t*n*.03,u+p*n*.12+h*t*n*.03,l+f*n*.3+m*t*n*.16,u+p*n*.3+h*t*n*.16,l+f*n*.36+m*t*n*.2,u+p*n*.36+h*t*n*.2),e.quadraticCurveTo(l+f*n*.22+m*t*n*.05,u+p*n*.22+h*t*n*.05,l+f*n*.16,u+p*n*.16);e.strokeStyle=a,e.lineWidth=Math.max(2,n*.016),e.stroke();let[g,_,v]=t(.08);e.fillStyle=r;for(let t of[1,-1])e.beginPath(),e.arc(g-Math.sin(v)*t*n*.045,_+Math.cos(v)*t*n*.045,n*.012,0,Math.PI*2),e.fill();let[y,b]=t(.14);e.fillStyle=a,e.beginPath(),e.arc(y,b,n*.035,0,Math.PI*2),e.fill()}function n1(e,t,n,r,i,a){e.strokeStyle=C_,e.lineWidth=3,e.beginPath(),e.moveTo(t+2,n+a),e.lineTo(t+2,n+2),e.lineTo(t+a,n+2),e.moveTo(t+r-a,n+2),e.lineTo(t+r-2,n+2),e.lineTo(t+r-2,n+a),e.moveTo(t+2,n+i-a),e.lineTo(t+2,n+i-2),e.lineTo(t+a,n+i-2),e.moveTo(t+r-a,n+i-2),e.lineTo(t+r-2,n+i-2),e.lineTo(t+r-2,n+i-a),e.stroke()}function r1(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),a%3==2?(e.fillStyle=C_,e.beginPath(),e.arc(t+r*.5,n+r*.5,r*.28,0,Math.PI*2),e.fill(),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(t+r*.6,n+r*.43,r*.24,0,Math.PI*2),e.fill()):E_(e,t+r*.5,n+r*.5,r*.36,x_,S_),e.globalCompositeOperation=`lighter`,e.fillStyle=S_,e.fillRect(t+r*.18,n+r*1,r*.64,4);let o=r*.5,s=o*1.25,c=3+a%2,l=n+r*1.12,u=s*.32;e.strokeStyle=x_,e.fillStyle=x_;for(let n=0;n<c;n++)T_(e,a*11+n,t+r*.2,l+n*(s+u),o,s,r*.07);let d=w_[(a*3+1)%w_.length];e.save(),e.translate(t+r*.88,n+i*.97),e.rotate(-Math.PI/2),al(e,tu,d,0,0,{size:r*.115,fill:C_,tracking:160,hint:!1}),e.restore();let f=n+i-r*.42;e.fillStyle=S_,e.fillRect(t+r*.16,f,r*.5,r*.06),e.strokeStyle=x_,e.lineWidth=r*.04;for(let n=0;n<3;n++){let i=t+r*(.22+n*.16),a=f+r*.2;e.beginPath(),e.moveTo(i,a-r*.06),e.lineTo(i+r*.06,a),e.lineTo(i,a+r*.06),e.stroke()}n1(e,t,n,r,i,r*.12),e.restore()}function i1(e,t,n,r,i,a){let o=vt(ht(16827,a));e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`,e.fillStyle=S_,e.fillRect(t+4,n,3,i),e.fillRect(t+r-7,n,3,i);let s=i/8;for(let i=0;i<8;i++){let c=n+i*s;if((i+a)%4==3){let n=t+r*.5,i=c+s*.5,a=r*.26;e.fillStyle=S_,e.beginPath(),e.moveTo(n,i-a),e.lineTo(n+a,i),e.lineTo(n,i+a),e.lineTo(n-a,i),e.closePath(),e.fill(),e.fillStyle=C_,e.beginPath(),e.arc(n,i,a*.28,0,Math.PI*2),e.fill()}else e.strokeStyle=x_,e.fillStyle=x_,T_(e,400+a*17+i*3+o.int(3),t+r*.2,c+s*.12,r*.6,s*.72,r*.085);e.fillStyle=C_,e.fillRect(t+r*.42,c+s-3,r*.16,3)}e.restore()}function a1(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`,e.fillStyle=S_,e.fillRect(t,n+6,r,3),e.fillRect(t,n+i-9,r,3);let o={size:i*.5,fill:x_,tracking:60,hint:!1},s=[],c=0;for(let e=0;c<r*.8&&e<6;e++){let t=w_[(a*5+e*3+2)%w_.length],n=nl(Tl,t,o)+i*.9;if(c+n>r)break;s.push(t),c+=n}let l=(r-c)/Math.max(1,s.length),u=t+l*.5;for(let t of s)E_(e,u+i*.3,n+i*.5,i*.28,C_,S_),e.globalCompositeOperation=`lighter`,al(e,Tl,t,u+i*.65,n+i*.5,{...o,baseline:`middle`}),u+=nl(Tl,t,o)+i*.9+l;e.restore()}function o1(e,t,n,r,i,a){let o=vt(ht(39550,a));e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`,E_(e,t+i*.14,n+i*.15,i*.1,x_,S_),e.globalCompositeOperation=`lighter`,al(e,Tl,w_[(a*7+2)%w_.length],t+i*.28,n+i*.2,{size:i*.15,fill:C_,tracking:40,hint:!1}),al(e,tu,`${String(10+o.int(89))}-${String(100+o.int(899))}`,t+r-i*.08,n+i*.19,{size:i*.075,fill:S_,align:`right`,tracking:120,hint:!1}),e.fillStyle=x_,e.fillRect(t+i*.06,n+i*.29,r-i*.12,3),e.fillStyle=S_,e.fillRect(t+i*.06,n+i*.29,r*.22,5);let s=n+i*.36,c=i*.56,l=a%3;if(l===0){t1(e,e=>[t+r*.08+e*r*.36,s+c*.5+Math.sin(e*4.5)*c*.1,Math.atan2(Math.cos(e*4.5)*c*.45,r*.36)],r*.36,x_,`rgba(255,0,0,0.22)`,S_);for(let n=0;n<7;n++){let i=c*(.25+.7*o.float());e.fillStyle=n===4?S_:x_,e.fillRect(t+r*.58+n*r*.052,s+c-i,r*.032,i)}}else if(l===1){e.strokeStyle=x_,e.fillStyle=x_;for(let n=0;n<2;n++)T_(e,200+a*5+n,t+i*.1+n*c*.72,s,c*.55,c*.9,c*.065);e.strokeStyle=S_,e.lineWidth=4,e.beginPath();let n=t+r*.5,l=t+r-i*.08,u=s+c*.45;for(let t=0;t<=64;t++){let r=n+(l-n)*(t/64),i=t/64*Math.PI*6,o=u+Math.sin(i)*c*.18*(.4+.6*Math.sin(i*.37+a))+Math.sin(i*3.1)*c*.05;t===0?e.moveTo(r,o):e.lineTo(r,o)}e.stroke(),al(e,tu,`${(o.float()*99).toFixed(1)}%`,l,s+c*.98,{size:c*.22,fill:x_,align:`right`,hint:!1})}else{al(e,Tl,String(10+o.int(89)),t+i*.08,s+c*.9,{size:c*.95,fill:x_,hint:!1});let n=t+r*.74,l=s+c*.5,u=c*.42;e.strokeStyle=x_,e.lineWidth=4,e.beginPath(),e.arc(n,l,u,0,Math.PI*2),e.stroke(),e.strokeStyle=S_,e.lineWidth=10,e.beginPath(),e.arc(n,l,u-10,-Math.PI/2,-Math.PI/2+Math.PI*2*(.3+.6*o.float())),e.stroke(),al(e,tu,w_[(a+5)%w_.length],t+r*.5,s+c*1.02,{size:c*.12,fill:C_,tracking:140,hint:!1})}n1(e,t,n,r,i,i*.12),e.restore()}function s1(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`;let o=t+r*.5,s=n+i*.5,c=r*.47;e.strokeStyle=x_,e.lineWidth=4,e.beginPath(),e.arc(o,s,c,0,Math.PI*2),e.stroke(),e.strokeStyle=S_,e.lineWidth=3,e.setLineDash([10,8]),e.beginPath(),e.arc(o,s,c*.9,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle=C_,e.fillStyle=C_;for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.save(),e.translate(o+Math.cos(n)*c*.8,s+Math.sin(n)*c*.8),e.rotate(n+Math.PI/2),T_(e,700+a*31+t,-r*.018,-r*.03,r*.036,r*.06,2),e.restore()}E_(e,o,s,r*.13,C_,x_),e.globalCompositeOperation=`lighter`;let l=c*.52,u=c*1.05,d=e=>t=>{let n=e-u/l*t;return[o+Math.cos(n)*l,s+Math.sin(n)*l,n-Math.PI/2]};a===0?(t1(e,d(.3),u*.95,x_,`rgba(255,0,0,0.25)`,S_),t1(e,d(.3+Math.PI),u*.95,C_,`rgba(0,0,255,0.2)`,S_)):t1(e,d(1.2),u*1.5,x_,`rgba(255,0,0,0.25)`,S_),e.restore()}function c1(){let e=new OffscreenCanvas(m_,h_),t=e.getContext(`2d`);t.fillStyle=`black`,t.fillRect(0,0,m_,h_),t.globalCompositeOperation=`lighter`;let n=[r1,o1,null,a1,i1,s1];for(let e=0;e<n.length;e++){let r=n[e];if(r)for(let n=0;n<__[e];n++){let[i,a]=y_(e,n),[o,s]=g_[e];r(t,i,a,o,s,n),t.globalCompositeOperation=`lighter`}}return e}var l1=.4,u1=4.4,d1=()=>`fn dimsOf(kind: u32) -> vec3f {
  var d = array<vec3f, ${o_.length}>(${o_.map(e=>`vec3f(${e.join(`, `)})`).join(`, `)});
  return d[min(kind, ${o_.length-1}u)];
}`,f1=`
${h(0)}
${g}
${_}
${x}
${b}
struct HoloU {
  t: vec4f,      // time, daylight 0..1, intensity, wetness 0..1
  team0: vec4f,  // team 0 light colour (linear, max channel 1)
  team1: vec4f,
  misc: vec4f,   // world size, mask cells per metre, koi count, sign count
  fog: vec4f,    // density, height falloff, base height, max opacity
  fog2: vec4f,   // start distance, unused...
  amber: vec4f,  // the three Sunbreak light colours (linear)
  gold: vec4f,
  ivory: vec4f,
  pad: vec4f,
}
struct Koi {
  a: vec4f,   // length, presence 0..1, variant, team
  b: vec4f,   // beat phase (rad), drive, seed 0..1, glitch 0..1
  c: vec4f,   // mirror plane height, receding (0/1), pace, unused
  d: vec4f,   // speed m/s, trail step (m), trail start (m behind the snout), unused
}
struct Sign {
  p: vec4f,   // x, ground y, z, yaw
  a: vec4f,   // kind, variant, size, team
  b: vec4f,   // age in seconds since switch-on (<= 0: off), receding (0/1), seed 0..1, lift above the ground
  uv: vec4f,  // atlas rectangle u0 v0 u1 v1
}
@group(1) @binding(0) var<uniform> holo: HoloU;
@group(1) @binding(1) var<storage, read> joints: array<vec4f>;
@group(1) @binding(2) var<storage, read> kois: array<Koi>;
@group(1) @binding(3) var<storage, read> signs: array<Sign>;
@group(1) @binding(4) var atlas: texture_2d<f32>;
@group(1) @binding(5) var linSamp: sampler;
@group(1) @binding(6) var plazaMask: texture_2d<f32>;
@group(1) @binding(7) var<storage, read> trail: array<vec4f>;
/** Readability windows: circles (x, z, radius, soft edge) where squads are; n.x = how many. */
struct ClearU { n: vec4f, c: array<vec4f, 32> }
@group(1) @binding(8) var<uniform> clears: ClearU;
/** 0 inside a readability window (where units are), 1 outside, with a soft edge. */
fn clearKeep(xz: vec2f) -> f32 {
  var k = 1.0;
  let n = u32(clears.n.x);
  for (var i = 0u; i < n; i++) {
    let c = clears.c[i];
    k = min(k, smoothstep(c.z, c.z + c.w, distance(xz, c.xy)));
  }
  return k;
}

fn teamLight(team: f32) -> vec3f { return select(holo.team0.rgb, holo.team1.rgb, team > 0.5); }
fn h11(x: f32) -> f32 { return fract(sin(x * 127.1 + 311.7) * 43758.5453); }
fn h21(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }
fn camRight() -> vec3f { return vec3f(frame.view[0].x, frame.view[1].x, frame.view[2].x); }
fn camUp() -> vec3f { return vec3f(frame.view[0].y, frame.view[1].y, frame.view[2].y); }
/** Transmittance of the scene's height fog between the camera and p (no drifting patches). */
fn fogKeep(p: vec3f) -> f32 {
  let d0 = holo.fog.x;
  if (d0 <= 0.0) { return 1.0; }
  let k = max(holo.fog.y, 1e-4);
  let toP = p - frame.cameraPos.xyz;
  let dist = length(toP);
  let v = toP / max(dist, 1e-4);
  let kdy = k * v.y * dist;
  var f = 1.0;
  if (abs(kdy) > 1e-3) { f = (1.0 - exp(-clamp(kdy, -60.0, 60.0))) / kdy; }
  let od = d0 * exp(-clamp(k * (frame.cameraPos.y - holo.fog.z), -60.0, 60.0)) * f * max(dist - holo.fog2.x, 0.0);
  return 1.0 - (1.0 - exp(-od)) * holo.fog.w;
}
fn linDepth(d: f32) -> f32 { return frame.misc.y / max(d, 1e-7); }
/** Plaza under a world position (any team), 0..1, from the coarse mask. */
fn plazaAt(xz: vec2f) -> f32 {
  let uv = xz / holo.misc.x + 0.5;
  return textureSampleLevel(plazaMask, linSamp, uv, 0.0).r;
}
/** Fine horizontal scan lines in world space, faded out where they would be finer than ~3 pixels. */
fn scanLines(y: f32, pitch: f32, speed: f32, fw: f32) -> f32 {
  let k = y / pitch - holo.t.x * speed;
  let px = max(fw / pitch, 1e-4);
  let hw = max(0.1, px * 0.75);
  let line = (1.0 - smoothstep(hw * 0.5, hw, abs(fract(k) - 0.5))) * (0.1 / hw);
  let vis = 1.0 - smoothstep(0.25, 0.5, px);
  return mix(0.2, line, vis);
}
/** World size of one pixel at distance d. */
fn pixelAt(d: f32) -> f32 { return 2.0 * d / max(frame.proj.y * frame.viewport.y, 1.0); }
`,p1=`
@group(2) @binding(0) var sceneDepth: texture_depth_2d;
@group(2) @binding(1) var sceneMaterial: texture_2d<f32>;
/** Readability fallback, used only when the app passes no readability windows (HoloFrame.clear): where a unit's
 *  skin or hair (materials only units use) is behind the hologram, it steps back. Partial (armour and cloth are
 *  shared with the city and the foliage, so they are not tested); with windows given, the windows alone decide. */
fn unitKeep(pos: vec4f, keep: f32) -> f32 {
  if (clears.n.x > 0.5) { return 1.0; }
  let id = u32(textureLoad(sceneMaterial, vec2i(pos.xy), 0).r * 255.0 + 0.5);
  return select(1.0, keep, id == MAT_SKIN || id == MAT_HAIR);
}
/** The scene point seen behind this fragment: (x, z, 1), or 0 where there is only sky. */
fn sceneBehind(pos: vec4f) -> vec3f {
  let sd = textureLoad(sceneDepth, vec2i(pos.xy), 0);
  if (sd <= 0.0) { return vec3f(0.0); }
  let wp = worldFromDepth(pos.xy * frame.viewport.zw, sd);
  return vec3f(wp.x, wp.z, 1.0);
}
/** Readability window test for a hologram fragment: is what lies behind it (the ground, a unit) inside a clear
 *  circle? 0 there, 1 elsewhere. */
fn clearBehind(pos: vec4f) -> f32 {
  if (clears.n.x < 0.5) { return 1.0; }
  let g = sceneBehind(pos);
  return select(1.0, clearKeep(g.xy), g.z > 0.5);
}
/** Fade for holograms right in front of the camera (the low macro view), so they never fill the screen. */
fn nearKeep(p: vec3f, d0: f32, d1: f32) -> f32 { return smoothstep(d0, d1, length(p - frame.cameraPos.xyz)); }
/** 0 where the fragment touches the scene behind it, 1 once it is \`range\` metres in front. */
fn softFade(pos: vec4f, range: f32) -> f32 {
  let sd = textureLoad(sceneDepth, vec2i(pos.xy), 0);
  if (sd <= 0.0) { return 1.0; }
  return saturate((linDepth(sd) - linDepth(pos.z)) / range);
}
`,m1=`
${p1}
${f1}
const J = 36u;
const U_MAX = ${Ch};
const TRAIL_N = 16u;
const MOTES = 56u;
struct KIn { @location(0) uxy: vec3f, @location(1) nrm: vec3f, @location(2) st: vec2f, @location(3) pf: vec4f }
struct KOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  @location(2) uxy: vec3f,
  @location(3) st: vec2f,
  @location(4) @interpolate(flat) pf: vec4f,
  @location(5) @interpolate(flat) k: u32,
  @location(6) prof: vec3f,          // body: half width, height above, depth below (body lengths); fins: flex, side, rays
  @location(7) @interpolate(flat) ghost: f32,
  @location(8) side: vec3f,
  @location(9) up: vec3f,
}
fn jp(base: u32, j: i32) -> vec3f { return joints[base + u32(clamp(j, 0, i32(J) - 1)) * 3u].xyz; }
struct Spine { p: vec3f, side: vec3f, up: vec3f, tang: vec3f }
fn spineAt(k: u32, u: f32) -> Spine {
  let base = k * J * 3u;
  let fj = clamp(u / U_MAX, 0.0, 1.0) * f32(J - 1u);
  let j1 = min(i32(fj), i32(J) - 2);
  let f = fj - f32(j1);
  let p1 = jp(base, j1); let p2 = jp(base, j1 + 1);
  var p0 = jp(base, j1 - 1); if (j1 == 0) { p0 = 2.0 * p1 - p2; }
  var p3 = jp(base, j1 + 2); if (j1 + 2 > i32(J) - 1) { p3 = 2.0 * p2 - p1; }
  let f2 = f * f; let f3 = f2 * f;
  var o: Spine;
  o.p = 0.5 * (2.0 * p1 + (p2 - p0) * f + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f2 + (3.0 * p1 - p0 - 3.0 * p2 + p3) * f3);
  let i1 = base + u32(j1) * 3u; let i2 = i1 + 3u;
  o.side = normalize(mix(joints[i1 + 1u].xyz, joints[i2 + 1u].xyz, f));
  o.up = normalize(mix(joints[i1 + 2u].xyz, joints[i2 + 2u].xyz, f));
  o.tang = normalize(mix(p2 - p1, p3 - p2, f * 0.5));
  return o;
}

/** Spine-space position of a vertex after the fins have moved: soft membranes that ripple, trail and billow. */
fn finMotion(v: KIn, K: Koi) -> vec3f {
  var q = v.uxy;
  let part = u32(v.pf.x + 0.5);
  if (part == 0u) { return q; }
  let flex = v.pf.y;
  let sg = v.pf.z;
  let beat = K.b.x;
  let t = holo.t.x;
  let seed = K.b.z * 40.0;
  let a = v.st.y;
  if (part == 3u) {
    // Pectorals: a slow paddle, alternating left and right, with ripples running out across the fan.
    let ph = t * 1.5 + seed + sg * 1.9;
    q.z += flex * 0.05 * sin(ph) + flex * flex * 0.025 * sin(t * 2.6 - flex * 4.0 + a * 3.0 + seed);
    q.y -= sg * flex * 0.035 * (0.5 + 0.5 * sin(ph + 1.2));
    q.x += flex * 0.03 * (0.5 + 0.5 * cos(ph));
  } else if (part == 4u) {
    let ph = t * 2.1 + seed + sg * 2.3 + 1.0;
    q.z += flex * 0.03 * sin(ph);
    q.x += flex * flex * 0.02 * (0.5 + 0.5 * sin(ph * 0.7));
  } else if (part == 2u) {
    // Dorsal: a ripple running back along the fin, and its tips streaming back.
    q.y += flex * 0.016 * sin(beat - q.x * 9.0 + 0.7) + flex * flex * 0.012 * sin(t * 2.2 - q.x * 14.0);
    q.x += flex * flex * 0.015;
  } else if (part == 1u) {
    // The veil tail: on top of the spine's sweep, a wave that runs out to the trailing tips (lagging the beat), a slow
    // billow, and a twist about the body axis so that from above it opens and closes like a fan.
    let tip = flex * flex;
    q.y += tip * 0.075 * sin(beat - flex * 3.6 + a * 2.2) + tip * 0.03 * sin(t * 2.7 + a * 6.0 + seed);
    q.z += tip * 0.03 * sin(t * 1.3 + a * 4.5 + seed) + tip * 0.02 * sin(beat * 0.5 + a * 4.0);
    let ang = flex * 0.6 * sin(beat - 1.2);
    let ca = cos(ang); let sa = sin(ang);
    let yz = vec2f(q.y, q.z);
    q.y = yz.x * ca - yz.y * sa; q.z = yz.x * sa + yz.y * ca;
  } else if (part == 5u) {
    q.y += flex * 0.03 * sin(beat - q.x * 8.0);
  } else if (part == 6u) {
    let ph = t * 2.6 + seed + sg * 0.8;
    q.y += flex * flex * 0.025 * sin(ph - flex * 2.0);
    q.z += flex * flex * 0.02 * cos(ph * 1.3);
  }
  return q;
}

fn koiVertex(v: KIn, ii: u32, mirror: bool) -> KOut {
  let nk = max(u32(holo.misc.z), 1u);
  let k = ii % nk;
  let ghost = select(0.0, 1.0, ii >= nk);
  let K = kois[k];
  let L = K.a.x;
  let q = finMotion(v, K);
  let sp = spineAt(k, q.x);
  var w = sp.p + (sp.side * q.y + sp.up * q.z) * L;
  let nw = sp.tang * v.nrm.x + sp.side * v.nrm.y + sp.up * v.nrm.z;
  if (ii >= nk) {
    // Halo shell: the body inflated a little; its fragments draw a soft glow just round the silhouette.
    w += nw * L * 0.012;
  }
  // Glitch: thin horizontal slices of the projection jump sideways for a frame or two. Rare when settled, a storm
  // while the fish is materialising or breaking up.
  let gl = K.b.w;
  let slice = floor(w.y * 2.2);
  let tick = floor(holo.t.x * 9.0);
  let r = h21(vec2f(slice + f32(k) * 17.0, tick));
  if (r > mix(0.994, 0.55, gl)) { w += camRight() * (h21(vec2f(slice, tick + 3.0)) - 0.5) * (0.5 + 2.5 * gl); }
  var o: KOut;
  var side = sp.side; var up = sp.up; var n = nw;
  if (mirror) {
    // The reflection in the wet paving: mirrored about the plaza level, stretched a little away from it as wet
    // ground stretches reflections towards the viewer.
    let plane = K.c.x;
    w.y = plane - (w.y - plane) * 1.12;
    side.y = -side.y; up.y = -up.y; n.y = -n.y;
  }
  o.pos = frame.viewProj * vec4f(w, 1.0);
  o.world = w;
  o.n = n;
  o.uxy = q;
  o.st = v.st;
  o.pf = v.pf;
  o.k = k;
  o.prof = v.pf.yzw;
  o.ghost = ghost;
  o.side = side;
  o.up = up;
  return o;
}
@vertex fn vsKoi(v: KIn, @builtin(instance_index) ii: u32) -> KOut { return koiVertex(v, ii, false); }
@vertex fn vsKoiMirror(v: KIn, @builtin(instance_index) ii: u32) -> KOut { return koiVertex(v, ii, true); }

/** Overlapping scale edges on the body: distance (in scale units) to the free edge of the topmost scale at p. */
fn scaleEdge(p: vec2f) -> f32 {
  let R = 0.64;
  var bestKey = 1e9; var edge = 1.0;
  for (var i = -1; i <= 1; i++) {
    let cx = floor(p.x) + f32(i);
    let off = select(0.0, 0.5, (i32(cx) & 1) == 1);
    let cy0 = floor(p.y - off) + off + 0.5;
    for (var j = -1; j <= 1; j++) {
      let c = vec2f(cx, cy0 + f32(j));
      let d = length((p - c) * vec2f(1.0, 0.92));
      if (d < R) {
        let key = cx * 10.0 + d;
        if (key < bestKey) { bestKey = key; edge = R - d; }
      }
    }
  }
  return edge;
}

/** The view ray through the body's cross-section at this fragment: path length inside (body lengths), how close it
 *  passes to the spine (0 through the middle .. 1 grazing the skin), and the height of that closest point (-1 belly ..
 *  +1 back). The section is an ellipse with the ring's half width and its own heights above and below the spine. */
struct Vol { T: f32, rmin: f32, qy: f32 }
fn bodyVolume(i: KOut, V: vec3f) -> Vol {
  let a = max(i.prof.x, 0.006);
  let u = i.st.x;
  let drop = -0.022 * sq(1.0 - min(1.0, u / 0.12));
  let b = max(0.5 * (i.prof.y + i.prof.z), 0.006);
  let zc = 0.5 * (i.prof.y - i.prof.z) + drop;
  let P = vec2f(i.uxy.y / a, (i.uxy.z - zc) / b);
  let rd = -V;
  let Dn = vec2f(dot(rd, normalize(i.side)) / a, dot(rd, normalize(i.up)) / b);
  let t2 = clamp(-2.0 * dot(P, Dn) / max(dot(Dn, Dn), 1e-5), 0.0, 0.45);
  let Q = P + Dn * (0.5 * t2);
  var o: Vol;
  o.T = t2;
  o.rmin = min(length(Q), 1.0);
  o.qy = clamp(Q.y, -1.0, 1.0);
  return o;
}

/** The koi's colour at a body fragment (light, linear). The elder is a white koi with deep orange markings edged with
 *  the team colour; the companion a gold koi with a team-colour crown. mark = how much marking is there. */
struct Skin { col: vec3f, mark: f32 }
const KOI_WHITE = vec3f(1.0, 0.92, 0.8);
const KOI_ORANGE = vec3f(1.0, 0.3, 0.045);
fn koiSkin(i: KOut, K: Koi, backness: f32) -> Skin {
  let variant = K.a.z; let seed = K.b.z;
  let team = teamLight(K.a.w);
  let amber = holo.amber.rgb; let gold = holo.gold.rgb; let ivory = holo.ivory.rgb;
  let u = i.st.x; let tt = i.st.y; let at = abs(tt);
  let elder = variant < 0.5;
  var col = select(mix(gold, amber, 0.18 - 0.12 * backness), mix(ivory, KOI_WHITE, 0.4 + 0.5 * backness), elder);
  // Blotches on the back: low-frequency noise with soft, slightly ragged edges, kept off the snout and the belly.
  let pc = vec2f(u * 4.0, tt * 6.0) + vec2f(seed * 37.0, seed * 11.0);
  let n = noised2(pc).x * 0.7 + noised2(pc * 2.3 + vec2f(5.1, 1.7)).x * 0.3 + noised2(pc * 7.0 + vec2f(2.3, 8.1)).x * 0.07;
  let back = smoothstep(0.44, 0.3, at) * smoothstep(0.07, 0.12, u) * smoothstep(0.98, 0.88, u);
  // Markings with crisp, slightly ragged edges, like real koi patterns (a few pixels of softness only).
  let hi = smoothstep(-0.012, 0.02, n + select(-0.32, 0.13, elder)) * back;
  col = mix(col, KOI_ORANGE, hi * select(0.55, 0.95, elder));
  // Team colour: a round crown spot on the companion, small flecks on the elder.
  let crown = smoothstep(1.0, 0.75, length(vec2f((i.uxy.x - 0.085) / 0.045, i.uxy.y / 0.036))) * step(0.0, i.uxy.z) * select(1.0, 0.0, elder);
  // The elder's blotches are edged with a soft fringe of the team colour.
  let fringe = saturate(hi * (1.0 - hi) * 4.0) * select(0.0, 0.6, elder);
  let tm = max(crown, fringe);
  col = mix(col, team, tm * 0.9);
  var s: Skin;
  s.col = col;
  s.mark = max(hi, tm);
  return s;
}

struct Shade { col: vec3f, occ: f32 }
fn koiShade(i: KOut, K: Koi, fwUv: vec2f) -> Shade {
  let t = holo.t.x;
  let day = holo.t.y;
  let seed = K.b.z;
  let team = teamLight(K.a.w);
  let amber = holo.amber.rgb; let gold = holo.gold.rgb; let ivory = holo.ivory.rgb;
  let part = u32(i.pf.x + 0.5);
  let V = normalize(frame.cameraPos.xyz - i.world);
  let N = normalize(i.n);
  let ndv = abs(dot(N, V));
  let e = 1.0 - ndv;
  let uu = i.uxy.x;
  // A slow scan sweep runs from snout to tail every few seconds.
  let sweepU = fract(t / 7.0 + seed) * 2.4 - 0.4;
  let sweep = exp(-sq((uu - sweepU) / 0.05));
  var o: Shade;
  o.col = vec3f(0.0); o.occ = 0.0;
  if (part == 0u) {
    let u = i.st.x; let tt = i.st.y; let at = abs(tt);
    // The body is a volume of light: it glows by how much of it the view crosses, brightest along the spine.
    let vol = bodyVolume(i, V);
    let fill = 1.0 - exp(-vol.T * 12.0);
    let core = exp(-sq(vol.rmin / 0.45)) * smoothstep(0.0, 0.05, vol.T);
    let backness = vol.qy * 0.5 + 0.5;
    let skin = koiSkin(i, K, backness);
    // The body is made of light and lit by it: brightest through its core and along the spine ridge and the belly
    // line, darker across the flanks between them, so the volume reads; a slow pulse runs down the spine, brightest
    // through the chest, and faint currents of light stream back along the body.
    let pulse = 0.8 + 0.2 * sin(u * 7.0 - t * 1.9 + seed * 20.0);
    let chest = 0.85 + 0.3 * exp(-sq((u - 0.33) / 0.2));
    let stream = 0.88 + 0.24 * smoothstep(0.1, 0.7, noised2(vec2f(u * 9.0 + t * 0.9, tt * 26.0 + seed * 5.0)).x);
    let ridge = exp(-sq(at / 0.06)) * smoothstep(0.04, 0.12, u);
    let belly = exp(-sq((0.5 - at) / 0.075)) * smoothstep(0.06, 0.16, u);
    let flank = smoothstep(0.08, 0.2, at) * smoothstep(0.44, 0.3, at);
    let form = (0.2 + 0.95 * core * core + 0.1 * fill) * (1.0 - 0.35 * flank) + 0.4 * ridge + 0.22 * belly;
    let glowE = mix(0.75, 1.6, day);
    // Like anything glowing, it is white-hot where the light is densest and deepens to amber as it thins.
    let h = form * pulse * chest * stream;
    let warm = skin.col * vec3f(1.0, 0.55, 0.22);
    var lit = mix(warm * 0.55, skin.col, smoothstep(0.15, 0.75, h)) * h;
    lit = mix(lit, vec3f(1.0, 0.95, 0.86) * h, smoothstep(0.85, 1.35, h) * 0.55 * (1.0 - 0.6 * skin.mark));
    o.col = lit * glowE * (1.0 + 0.3 * skin.mark);
    o.col += mix(KOI_WHITE, holo.gold.rgb, 0.3) * (ridge * 0.3 + belly * 0.12) * glowE * pulse;
    // Contour: an organic line, thicker and brighter along the back, thinner on the belly, swelling and thinning
    // along the body; a warm haze just outside it.
    let rn = noised2(vec2f(u * 6.0 - t * 0.12, tt * 2.5 + seed * 20.0)).x * 0.5 + 0.5;
    let topB = 0.45 + 0.55 * smoothstep(-0.4, 0.5, dot(N, normalize(i.up)));
    let rim = pow(e, mix(5.5, 2.6, rn * topB)) * (0.5 + 0.8 * rn) * topB;
    o.col += mix(gold, ivory, 0.45) * rim * mix(1.2, 2.0, day) + amber * pow(e, 1.6) * 0.04;
    // Scales: a faint secondary texture that only shows close up, and a shimmer of single scales catching the light
    // that ripples along the flanks.
    let sp = vec2f(u * 30.0, tt * 21.0);
    let fwS = length(fwUv * vec2f(30.0, 21.0));
    let scaleVis = (1.0 - smoothstep(0.1, 0.26, fwS)) * smoothstep(0.2, 0.27, u) * smoothstep(1.0, 0.92, u) * smoothstep(0.5, 0.4, at);
    let lw = max(fwS * 0.9, 0.05);
    let sEdge = scaleEdge(sp);
    let sl = 1.0 - smoothstep(lw * 0.4, lw, sEdge);
    let cellH = h21(floor(sp) + vec2f(seed * 13.0, 0.0));
    let wave = sin(u * 11.0 - t * 2.6 + tt * 3.0) * 0.5 + 0.5;
    let glint = smoothstep(0.88, 1.0, wave * (0.4 + 0.6 * cellH * cellH)) * smoothstep(0.0, 0.3, sEdge) * smoothstep(0.12, 0.25, at) * smoothstep(0.5, 0.36, at);
    let shimmerVis = (1.0 - smoothstep(0.2, 0.5, fwS)) * smoothstep(0.2, 0.27, u) * smoothstep(1.0, 0.9, u);
    o.col = o.col * (1.0 - 0.22 * sl * scaleVis) + mix(ivory, skin.col, 0.5) * sl * scaleVis * 0.1 * glowE + mix(ivory, gold, 0.3) * glint * shimmerVis * 0.3 * glowE;
    // Head: a smooth, brighter gill plate ending in a crisp curved edge, a mouth line, eyes with a bright iris ring
    // round a dark pupil and a glint.
    let ga = saturate((at - 0.13) / 0.3);
    let gillU = 0.175 + 0.045 * sin(ga * 3.14159);
    let gw = max(fwUv.x * 1.2, 0.004);
    let side = smoothstep(0.12, 0.2, at) * smoothstep(0.47, 0.38, at);
    let gill = (1.0 - smoothstep(0.0, gw, abs(u - gillU))) * side;
    let plate = smoothstep(gillU + 0.005, gillU - 0.03, u) * smoothstep(0.02, 0.06, u) * side;
    let my = -0.05 - 0.5 * (u / 0.06);
    let mouth = (1.0 - smoothstep(0.0, 0.09, abs(vol.qy - my))) * smoothstep(0.065, 0.045, u) * smoothstep(0.004, 0.012, u);
    let eyeD = length(vec3f(uu - 0.062, abs(i.uxy.y) - 0.05, i.uxy.z - 0.016));
    let iris = smoothstep(0.012, 0.009, eyeD) * smoothstep(0.004, 0.007, eyeD);
    let glintE = smoothstep(0.004, 0.0015, length(vec3f(uu - 0.059, abs(i.uxy.y) - 0.052, i.uxy.z - 0.02)));
    let eyeRim = 1.0 - smoothstep(0.0, 0.0025, abs(eyeD - 0.013));
    o.col *= (1.0 - smoothstep(0.009, 0.005, eyeD) * 0.9) * (1.0 - 0.25 * gill);
    o.col += ivory * (gill * 0.6 + plate * 0.12 + mouth * 0.5 + iris * 1.4 + glintE * 4.0 + eyeRim * 0.4) * glowE * 0.7 + gold * iris * 0.6;
    o.col += mix(gold, ivory, 0.5) * sweep * 0.35 * (0.3 + fill) * glowE;
    // Present, not a decal: the middle of the body hides what lies behind it; only its rim lets the scene through.
    o.occ = saturate(fill * 1.6) * (0.3 + 0.7 * (1.0 - smoothstep(0.55, 0.97, vol.rmin)));
  } else if (part == 6u) {
    o.col = mix(gold, ivory, 0.4) * (0.25 + 0.6 * (1.0 - i.prof.x)) * mix(1.0, 1.8, day);
    o.occ = 0.25;
  } else {
    // Fins: translucent membranes, brightening softly towards their free edge, with a few rays that fade out along
    // the fin, ripples running outwards and a soft uneven glow along the trailing edge.
    let s = i.st.x; let a = i.st.y;
    // Rays at uneven spacing (a jittered fan), each with its own strength: never an evenly ruled comb.
    let nr = max(floor(i.prof.z * 0.4), 4.0);
    let rc0 = a * nr;
    let rc = rc0 + 0.28 * sin(rc0 * 2.3 + seed * 17.0) + 0.12 * sin(rc0 * 5.1 + seed * 3.0);
    let ri = floor(rc);
    let fwR = max(fwUv.y * nr, 0.01);
    let rayVis = 1.0 - smoothstep(0.35, 0.7, fwR);
    let rw = max(mix(0.07, 0.025, s), fwR * 0.6);
    // Rays: bony and bright near the body, thinning and fading into the fringe.
    let rh = h11(ri + seed * 31.0);
    let rayLen = mix(0.45, 0.95, h11(ri * 1.7 + seed * 11.0));
    let ray = (1.0 - smoothstep(rw, rw + fwR, abs(fract(rc) - 0.5))) * rayVis * (1.0 - smoothstep(rayLen * 0.6, rayLen, s)) * (0.15 + 0.85 * rh * rh);
    let rip = 0.72 + 0.28 * sin(s * 11.0 - t * 2.3 + a * 4.0 + seed * 9.0);
    // The fringe: the outer part of the fin is thinner (fainter) and its free edge is ragged, with a fine bright rim.
    let en = noised2(vec2f(a * 9.0 + seed * 13.0, t * 0.35)).x * 0.5 + 0.5;
    // The membrane is notched between the rays (their tips stand a little proud of it), unevenly.
    let between = abs(fract(rc) - 0.5) * 2.0;
    let rag = 1.0 - 0.07 * en - 0.035 * between * between * (0.4 + 0.6 * h11(ri * 3.1 + seed * 5.0));
    if (s > rag) { discard; }
    let fringe = smoothstep(rag - 0.2, rag - 0.05, s);
    let membrane = (0.025 + 0.13 * pow(s, 1.2)) * rip * (1.0 - 0.55 * fringe);
    let edgeW = max(fwUv.x * 2.0, 0.012);
    let edge = (1.0 - smoothstep(0.0, edgeW, rag - s)) * (0.5 + 0.5 * en) + exp(-(rag - s) / 0.08) * 0.25;
    // Warm light in the membrane (deeper amber towards the root, paler at the fringe), the team colour only along
    // the free edge.
    let teamMix = smoothstep(0.8, 1.0, s) * select(0.25, 0.45, part == 1u || part == 2u);
    let finCol = mix(mix(mix(amber, gold, 0.6), ivory, 0.15 + 0.35 * s), team, teamMix);
    o.col = finCol * (membrane * 2.6 + ray * 0.8 + edge * 1.1) * mix(1.0, 2.0, day);
    o.col += finCol * pow(e, 4.0) * 0.12 + mix(gold, ivory, 0.5) * sweep * 0.15;
    o.occ = saturate(membrane * 1.6 + ray * 0.25 + edge * 0.3) * 0.3;
  }
  return o;
}

@fragment fn fsKoi(i: KOut) -> @location(0) vec4f {
  let fwUv = fwidth(i.st);
  let fwW = length(fwidth(i.world));
  let K = kois[i.k];
  let presence = K.a.y;
  let part = u32(i.pf.x + 0.5);
  let V = normalize(frame.cameraPos.xyz - i.world);
  // The body is shaded as a volume from its near side only.
  if (part == 0u && dot(i.n, V) < 0.0) { discard; }
  if (i.ghost > 0.5 && part != 0u) { discard; }
  // Materialise / break up along the body: a bright front sweeps from the snout to the tail tip.
  let front = presence * (U_MAX + 0.35) - 0.15;
  let uu = i.uxy.x;
  if (uu > front + 0.03) { discard; }
  let soft = softFade(i.pos, 2.5);
  let t = holo.t.x;
  // (The halo shell needs none of the body's shading.)
  var sh: Shade;
  sh.col = vec3f(0.0); sh.occ = 0.0;
  if (i.ghost < 0.5) { sh = koiShade(i, K, fwUv); }
  var col = sh.col;
  let rimF = 0.25 + 0.75 * pow(1.0 - abs(dot(normalize(i.n), V)), 2.0);
  col += holo.ivory.rgb * exp(-sq((uu - front) / 0.012)) * (1.0 - presence) * 2.2 * rimF;
  // World-space scan lines, a brighter interlace band drifting up, a slow flicker.
  let sl = scanLines(i.world.y, 0.09, 0.35, fwW);
  let band = exp(-sq((fract(i.world.y * 0.16 - t * 0.22 + K.b.z) - 0.5) / 0.05));
  col *= 0.8 + 0.3 * sl + 0.25 * band;
  let fl = 0.94 + 0.06 * sin(t * 31.0 + K.b.z * 50.0) * sin(t * 7.3);
  let gl = K.b.w;
  let drop = 1.0 - gl * step(0.6, h21(vec2f(floor(i.world.y * 5.0), floor(t * 14.0))));
  col *= fl * drop;
  var occ = sh.occ * drop;
  if (i.ghost > 0.5) {
    // Halo: a soft band of light hugging the silhouette, amber shading to the team colour, no occlusion.
    let ndv = abs(dot(normalize(i.n), V));
    let hb = smoothstep(0.0, 0.5, ndv) * (1.0 - smoothstep(0.4, 0.9, ndv));
    col = mix(holo.amber.rgb, teamLight(K.a.w), 0.2) * hb * 0.018 * fl;
    occ = 0.0;
  }
  let fade = soft * fogKeep(i.world) * min(presence * 3.0, 1.0) * nearKeep(i.world, 2.0, 6.0);
  // Units always win: over a readability window (HoloFrame.clear) the fish opens up to a faint outline.
  let win = clearBehind(i.pos);
  let ndvW = abs(dot(normalize(i.n), V));
  let outline = mix(holo.gold.rgb, holo.ivory.rgb, 0.4) * pow(1.0 - ndvW, 3.0) * select(0.12, 0.35, part == 0u) * (1.0 - i.ghost);
  col = col * win + outline * (1.0 - win);
  occ *= win;
  // Real occlusion: the body hides the paving, poles and signs behind it (fins and rim much less).
  let occAmt = mix(0.9, 0.93, holo.t.y);
  return vec4f(col * holo.t.z * fade * unitKeep(i.pos, 0.35), saturate(occ) * occAmt * fade * unitKeep(i.pos, 0.15));
}

// Glow on the paving under each koi: a soft, elongated pool of its light, following the body, drawn into a box
// around the ground beneath it from the scene depth (terrain only).
struct GlowOut {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) k: u32,
}
/** The light pool under koi k: centred under the chest, its long axis along the body, and its gaussian widths
 *  (metres; a little wider the higher the fish swims). */
struct Pool { c: vec2f, dir: vec2f, sig: vec2f }
fn poolFrame(k: u32) -> Pool {
  let K = kois[k];
  let base = k * J * 3u;
  let a = joints[base + (J / 6u) * 3u].xyz; let b = joints[base + (J / 2u) * 3u].xyz;
  let L = K.a.x; let h = max(0.5 * (a.y + b.y) - K.c.x, 0.0);
  var o: Pool;
  o.c = mix(a.xz, b.xz, 0.4);
  o.dir = normalize(b.xz - a.xz + vec2f(1e-4, 0.0));
  o.sig = vec2f(0.12 * L + 0.02 * h + 0.3, 0.055 * L + 0.015 * h + 0.25);
  return o;
}
const KOI_POOL = vec3f(1.0, 0.5, 0.16);
fn glowCube(vi: u32) -> vec3f {
  let face = vi / 6u; let corner = vi % 6u;
  var quad = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let q = quad[corner];
  let axis = face / 2u; let sgn = f32(face % 2u) * 2.0 - 1.0;
  if (axis == 0u) { return vec3f(sgn, q.x * sgn, q.y); }
  if (axis == 1u) { return vec3f(q.y, sgn, q.x * sgn); }
  return vec3f(q.x * sgn, q.y, sgn);
}
@vertex fn vsKoiGlow(@builtin(vertex_index) vi: u32, @builtin(instance_index) k: u32) -> GlowOut {
  let K = kois[k];
  let P = poolFrame(k);
  // Out to where the pool has faded below a hundredth of its peak (2.2 sigma), and only a slab round the plaza level.
  let r = 2.2 * max(P.sig.x, P.sig.y) + 0.3;
  let c = vec3f(P.c.x, K.c.x, P.c.y);
  let e = vec3f(r, 2.0, r);
  var o: GlowOut;
  o.pos = frame.viewProj * vec4f(c + glowCube(vi) * e, 1.0);
  o.k = k;
  return o;
}
@fragment fn fsKoiGlow(i: GlowOut) -> @location(0) vec4f {
  let pix = vec2i(i.pos.xy);
  let sd = textureLoad(sceneDepth, pix, 0);
  if (sd <= 0.0) { discard; }
  let id = u32(textureLoad(sceneMaterial, pix, 0).r * 255.0 + 0.5);
  if (id != MAT_TERRAIN) { discard; }
  let K = kois[i.k];
  let wp = worldFromDepth(i.pos.xy * frame.viewport.zw, sd);
  if (abs(wp.y - K.c.x) > 2.0) { discard; }
  // A tight oval of light directly under the fish's chest, lying along its body, with a clean gaussian falloff (a
  // brighter, smaller core inside a soft one): light, not haze.
  let P = poolFrame(i.k);
  let d = wp.xz - P.c;
  let q = vec2f(dot(d, P.dir), dot(d, vec2f(-P.dir.y, P.dir.x)));
  let r2 = sq(q.x / P.sig.x) + sq(q.y / P.sig.y);
  let g = (exp(-r2) * 0.75 + exp(-r2 * 4.0) * 0.5) * 0.28;
  let col = mix(mix(holo.gold.rgb, KOI_POOL, 0.55), teamLight(K.a.w), 0.06);
  let mask = plazaAt(wp.xz) * clearKeep(wp.xz);
  let k = holo.t.z * K.a.y * mask * fogKeep(wp) * (0.3 + 0.7 * holo.t.w) * (1.0 - 0.6 * holo.t.y);
  return vec4f(col * g * k, 0.0);
}

@fragment fn fsKoiMirror(i: KOut) -> @location(0) vec4f {
  let K = kois[i.k];
  let part = u32(i.pf.x + 0.5);
  let Vk = normalize(frame.cameraPos.xyz - i.world);
  if (i.ghost > 0.5 || (part == 0u && dot(i.n, Vk) < 0.0)) { discard; }
  let pix = vec2i(i.pos.xy);
  let gm = textureLoad(sceneMaterial, pix, 0);
  let sd = textureLoad(sceneDepth, pix, 0);
  if (u32(gm.r * 255.0 + 0.5) != MAT_TERRAIN || sd <= 0.0) { discard; }
  let sw = worldFromDepth(i.pos.xy * frame.viewport.zw, sd);
  let onPlane = 1.0 - smoothstep(1.2, 2.4, abs(sw.y - K.c.x));
  let mask = plazaAt(sw.xz) * onPlane * clearKeep(sw.xz);
  if (mask <= 0.0) { discard; }
  let presence = K.a.y;
  if (i.uxy.x > presence * (U_MAX + 0.35) - 0.15) { discard; }
  // A soft copy: the body's volume glow and its colour patches, the fins' membranes; no fine line work.
  let team = teamLight(K.a.w);
  var col: vec3f;
  if (part == 0u) {
    let vol = bodyVolume(i, Vk);
    let fill = 1.0 - exp(-vol.T * 12.0);
    let core = exp(-sq(vol.rmin / 0.5));
    let skin = koiSkin(i, K, vol.qy * 0.5 + 0.5);
    let e = 1.0 - abs(dot(normalize(i.n), Vk));
    col = skin.col * (fill * 0.5 + core * 1.1) * (1.0 + 0.8 * skin.mark) + holo.gold.rgb * pow(e, 3.0) * 0.5;
  } else {
    col = mix(holo.gold.rgb, team, 0.4) * (0.08 + 0.35 * smoothstep(0.4, 1.0, i.st.x));
  }
  // Ripples on the wet paving break the reflection into streaks running towards the viewer.
  let V = normalize(frame.cameraPos.xyz - sw);
  let fw2 = normalize(V.xz + vec2f(1e-4, 0.0));
  let rq = vec2f(dot(sw.xz, vec2f(-fw2.y, fw2.x)) * 5.0, dot(sw.xz, fw2) * 0.25);
  let rip = 0.5 + 0.5 * smoothstep(-0.45, 0.6, noised2(rq + vec2f(holo.t.x * 0.25, 0.0)).x);
  let fres = 0.6 + 0.4 * pow(1.0 - saturate(V.y), 3.0);
  let wet = mix(0.3, 1.0, holo.t.w);
  let k = 0.5 * holo.t.z * mask * fres * wet * rip * min(presence * 3.0, 1.0) * fogKeep(sw) * (1.0 - 0.7 * holo.t.y) * unitKeep(i.pos, 0.2);
  return vec4f(col * k, 0.0);
}

// Wake motes: points of light shed from the rear half of the body, the fins and the tail, left behind along the
// path the fish has swum, drifting apart and upwards as they fade.
struct MOut {
  @builtin(position) pos: vec4f,
  @location(0) q: vec2f,
  @location(1) @interpolate(flat) col: vec4f,
  @location(2) world: vec3f,
}
@vertex fn vsMote(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> MOut {
  let k = ii / MOTES; let m = ii % MOTES;
  let K = kois[k];
  let L = K.a.x;
  let t = holo.t.x;
  let fm = f32(m); let fk = f32(k) * 7.13 + K.b.z * 91.0;
  let life = ${(u1*.55).toFixed(3)} + ${(u1*.45).toFixed(3)} * h21(vec2f(fm, fk));
  let ph = t / life + h21(vec2f(fm + 3.7, fk));
  let age = fract(ph) * life;
  let gen = floor(ph);
  let g1 = h21(vec2f(fm * 1.31 + gen * 13.1, fk + 1.0));
  let g2 = h21(vec2f(fm * 0.77 + gen * 7.7, fk + 2.0));
  let g3 = h21(vec2f(fm * 1.73 + gen * 3.3, fk + 3.0));
  let g4 = h21(vec2f(fm * 2.11 + gen * 5.9, fk + 4.0));
  // Where on the fish it was shed (mostly the tail and the trailing fins), and how far behind the snout that point of
  // the path now lies.
  let u0 = mix(0.55, 1.42, sqrt(g1));
  let dBehind = u0 * L + K.d.x * age * 0.85;
  let fi = clamp((dBehind - K.d.z) / max(K.d.y, 1e-3), 0.0, f32(TRAIL_N) - 1.001);
  let i0 = u32(fi); let f = fi - f32(i0);
  let a0 = trail[k * TRAIL_N + i0].xyz; let a1 = trail[k * TRAIL_N + i0 + 1u].xyz;
  let p = mix(a0, a1, f);
  var dir = a1 - a0; dir.y = 0.0;
  let sideV = normalize(cross(vec3f(0.0, 1.0, 0.0), dir + vec3f(1e-4, 0.0, 0.0)));
  let w0 = mix(0.05, 0.14, smoothstep(0.9, 1.4, u0)) * L;
  let wp0 = p + sideV * (g2 - 0.5) * 2.0 * (w0 + 0.22 * age) + vec3f(0.0, (g3 - 0.5) * 1.6 * w0 + 0.2 * age, 0.0);
  let d = length(wp0 - frame.cameraPos.xyz);
  let px = pixelAt(d);
  let r = 0.05 + 0.07 * g4;
  let rs = max(r, px * 1.3);
  var quad = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let q = quad[vi];
  let wp = wp0 + (camRight() * q.x + camUp() * q.y) * rs * 2.5;
  // Fade in fast, out slowly; energy kept constant when the sprite is widened to a pixel.
  let a = smoothstep(0.0, 0.25, age) * (1.0 - smoothstep(0.35, 1.0, age / life)) * K.a.y;
  let tw = 0.65 + 0.35 * sin(t * (5.0 + 6.0 * g2) + g3 * 30.0);
  let c = select(select(holo.ivory.rgb, holo.gold.rgb, g4 < 0.45), teamLight(K.a.w), g1 > 0.82);
  var o: MOut;
  o.pos = frame.viewProj * vec4f(wp, 1.0);
  o.q = q * 2.5;
  o.col = vec4f(c * a * tw * sq(r / rs) * 2.2, 0.0);
  o.world = wp0;
  return o;
}
@fragment fn fsMote(i: MOut) -> @location(0) vec4f {
  let r2 = dot(i.q, i.q);
  if (r2 > 6.25) { discard; }
  let g = exp(-r2 * 2.2) + 0.08 * exp(-r2 * 0.5);
  let k = holo.t.z * softFade(i.pos, 1.0) * fogKeep(i.world) * unitKeep(i.pos, 0.3) * nearKeep(i.world, 2.0, 5.0) * (1.0 - 0.5 * holo.t.y) * clearBehind(i.pos);
  return vec4f(i.col.rgb * g * k, 0.0);
}
`,h1=`
${p1}
${f1}
${d1()}
const ATLAS = ${m_}.0;
struct SOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) uv: vec2f,          // 0..1 across the face (y up)
  @location(2) @interpolate(flat) idx: u32,
  @location(3) @interpolate(flat) quad: u32,
  @location(4) n: vec3f,
}
/** Reveal of a sign: 0 until its projector has warmed up, 1 once resolved. */
fn signReveal(age: f32) -> f32 { return saturate((age - 0.75) / 0.85); }
fn signVertex(vi: u32, ii: u32, mirror: bool) -> SOut {
  let S = signs[ii];
  let kind = u32(S.a.x + 0.5);
  let d0 = dimsOf(kind);
  let dims = vec3f(d0.xy * S.a.z, d0.z);
  let quad = vi / 6u;
  let corner = vi % 6u;
  var cq = array<vec2f, 6>(vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0));
  let c = cq[corner];
  let t = holo.t.x;
  let seed = S.b.z;
  // Collapse into the projector's beam while booting or breaking up.
  let rev = signReveal(S.b.x);
  let squash = mix(0.04, 1.0, smoothstep(0.0, 0.6, rev));
  let bob = sin(t * 0.9 + seed * 20.0) * 0.06;
  var yaw = S.p.w;
  var local: vec3f;
  var n = vec3f(0.0, 0.0, 1.0);
  let base = S.p.xyz + vec3f(0.0, S.b.w + dims.z + bob, 0.0);
  if (kind == 2u && quad == 0u) {
    // Emblem disc: turns slowly about the vertical axis.
    yaw += t * 0.55 + seed * 6.0;
    local = vec3f((c.x - 0.5) * dims.x, c.y * dims.y * squash, 0.0);
  } else if (kind == 2u) {
    // Emblem halo: a flat ring orbiting at mid height, slightly tilted.
    yaw = -t * 0.3 + seed * 3.0;
    let r = dims.x * 0.78;
    local = vec3f((c.x - 0.5) * 2.0 * r, dims.y * 0.5 + (c.y - 0.5) * 2.0 * r * 0.16, (c.y - 0.5) * 2.0 * r * 0.98);
    n = vec3f(0.0, 1.0, 0.0);
  } else if (quad == 0u) {
    local = vec3f((c.x - 0.5) * dims.x, c.y * dims.y * squash, 0.0);
    // Panels and tickers lean back a little, towards the overhead camera.
    let lean = select(select(0.0, 0.14, kind == 3u), 0.22, kind == 1u);
    local = vec3f(local.x, local.y * cos(lean), -local.y * sin(lean));
    n = vec3f(0.0, sin(lean), cos(lean));
  } else {
    local = vec3f(0.0);
  }
  let cy = cos(yaw); let sy = sin(yaw);
  let rot = vec3f(local.x * cy + local.z * sy, local.y, -local.x * sy + local.z * cy);
  var w = base + rot;
  n = vec3f(n.x * cy + n.z * sy, n.y, -n.x * sy + n.z * cy);
  if (mirror) {
    let plane = S.p.y;
    w.y = plane - (w.y - plane) * 1.1;
    n.y = -n.y;
  }
  var o: SOut;
  o.pos = frame.viewProj * vec4f(w, 1.0);
  o.world = w; o.uv = c; o.idx = ii; o.quad = quad; o.n = n;
  return o;
}
@vertex fn vsSign(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SOut { return signVertex(vi, ii, false); }
@vertex fn vsSignMirror(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SOut { return signVertex(vi, ii, true); }

/** Where in its atlas cell a face point shows (tickers and ribbons scroll a window over a seamless strip, crests turn
 *  in their plane), and how much the cell coordinate changes per unit of face uv (for the sampling gradients). */
struct CellMap { c: vec2f, m: mat2x2f }
fn cellMap(S: Sign, uv: vec2f) -> CellMap {
  let kind = u32(S.a.x + 0.5);
  let t = holo.t.x; let seed = S.b.z;
  var o: CellMap;
  o.c = vec2f(uv.x, 1.0 - uv.y);
  o.m = mat2x2f(vec2f(1.0, 0.0), vec2f(0.0, -1.0));
  if (kind == 3u) {
    o.c.x = fract(uv.x * 0.6 + t * 0.05 + seed);
    o.m = mat2x2f(vec2f(0.6, 0.0), vec2f(0.0, -1.0));
  } else if (kind == 4u) {
    o.c.y = fract(1.0 - uv.y * 0.55 + t * 0.07 + seed);
    o.m = mat2x2f(vec2f(1.0, 0.0), vec2f(0.0, -0.55));
  } else if (kind == 5u) {
    let ang = t * 0.22 + seed * 6.0;
    let ca = cos(ang); let sa = sin(ang);
    let p = uv - 0.5;
    let r = vec2f(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
    o.c = vec2f(r.x + 0.5, 0.5 - r.y);
    o.m = mat2x2f(vec2f(ca, -sa), vec2f(-sa, -ca));
  }
  return o;
}
/** Atlas artwork (r = amber line art, g = team accents, b = ivory highlights) at a cell coordinate. Close up the
 *  linear-filtered coverage is re-thresholded to a crisp one-pixel edge; far away the mips are used as they are. */
fn artRaw(S: Sign, c: vec2f, gx: vec2f, gy: vec2f) -> vec3f {
  let span = S.uv.zw - S.uv.xy;
  let a = S.uv.xy + c * span;
  let dx = gx * span; let dy = gy * span;
  let v = textureSampleGrad(atlas, linSamp, a, dx, dy).rgb;
  let rho = max(length(dx), length(dy)) * ATLAS;
  let r = max(rho, 0.05);
  let sharp = saturate((v - 0.5) / r + 0.5);
  return mix(max(sharp, v * 0.35), v, smoothstep(0.7, 1.3, rho));
}
fn artBlur(S: Sign, c: vec2f, gx: vec2f, gy: vec2f) -> vec3f {
  let span = S.uv.zw - S.uv.xy;
  return textureSampleGrad(atlas, linSamp, S.uv.xy + c * span, gx * span * 10.0, gy * span * 10.0).rgb;
}
fn artLight(S: Sign, v: vec3f) -> vec3f {
  return holo.amber.rgb * v.r * 1.1 + teamLight(S.a.w) * v.g * 1.2 + holo.ivory.rgb * v.b * 1.3;
}
/** The slashed sun, rings and ticks of an emblem, procedurally (p in -1..1). */
fn emblem(p: vec2f, t: f32, variant: f32, fw: f32) -> vec3f {
  let r = length(p);
  let ang = atan2(p.y, p.x);
  let aa = max(fw * 1.5, 0.004);
  let slashN = normalize(vec2f(1.0, 0.42));
  let sd = abs(dot(p, slashN));
  let disc = smoothstep(0.52 + aa, 0.52 - aa, r);
  let cut = smoothstep(0.035 - aa, 0.035 + aa, sd);
  let conc = 1.0 - smoothstep(0.0, aa * 2.0, abs(fract(r * 9.0) - 0.5) / 9.0 - 0.004);
  let discGlow = disc * cut * (0.08 + 0.35 * pow(smoothstep(0.0, 0.52, r), 3.0) + 0.25 * conc);
  let discRim = (1.0 - smoothstep(0.0, aa * 1.5, abs(r - 0.52))) * cut;
  let ringR = 0.74 + 0.02 * variant;
  let arc = step(0.18, fract((ang + t * 0.6) / 3.14159 + 0.1));
  let ring = (1.0 - smoothstep(0.0, aa * 2.0, abs(r - ringR) - 0.012)) * arc;
  let tk = fract((ang - t * 0.25) / 6.28318 * 48.0);
  let ticks = (1.0 - smoothstep(0.0, aa * 1.5, abs(r - 0.9) - 0.03)) * step(0.62, tk);
  let spokes = (1.0 - smoothstep(0.0, aa, min(abs(p.x), abs(p.y)) - 0.004)) * step(0.56, r) * step(r, 0.7);
  return holo.amber.rgb * (discGlow * 0.7) + holo.ivory.rgb * (discRim * 1.8 + ticks * 0.6) + holo.gold.rgb * (ring * 1.4 + spokes * 0.5);
}

fn signColor(i: SOut, S: Sign, ddx: vec2f, ddy: vec2f, mirror: bool) -> vec3f {
  let t = holo.t.x;
  let kind = u32(S.a.x + 0.5);
  let seed = S.b.z;
  let rev = signReveal(S.b.x);
  let team = teamLight(S.a.w);
  var uv = i.uv;
  // Rare glitch: a band of the image jumps sideways.
  let gtick = floor(t * 12.0);
  let band = floor(uv.y * 9.0);
  let gr = h21(vec2f(band + seed * 91.0, gtick));
  let storm = (1.0 - smoothstep(0.6, 1.0, rev)) * 0.6 + S.b.y * 0.8;
  if (gr > mix(0.987, 0.6, storm)) { uv.x += (h21(vec2f(band, gtick + 7.0)) - 0.5) * 0.12; }
  // Wipe-up reveal with a bright leading line.
  let front = rev * 1.12 - 0.04;
  if (uv.y > front + 0.01) { return vec3f(0.0); }
  let lead = exp(-sq((uv.y - front) / 0.012)) * (1.0 - rev) * 3.0;
  var col = vec3f(0.0);
  let fw = max(abs(ddx.x) + abs(ddy.x), 0.002);
  if (kind == 2u && i.quad == 0u) {
    col = emblem((uv - 0.5) * 2.0, t + seed * 9.0, S.a.y, length(ddx) + length(ddy));
  } else if (kind == 2u) {
    let p = (uv - 0.5) * 2.0;
    let r = length(p);
    let ang = atan2(p.y, p.x);
    let aa = max(length(ddx) + length(ddy), 0.004) * 2.0;
    let ring = 1.0 - smoothstep(0.0, aa, abs(r - 0.92) - 0.01);
    let dash = step(0.3, fract(ang / 6.28318 * 24.0 + t * 0.2));
    return mix(holo.gold.rgb, team, 0.6) * ring * (0.4 + 0.8 * dash);
  } else {
    let cm = cellMap(S, uv);
    let gx = cm.m * ddx; let gy = cm.m * ddy;
    var art: vec3f;
    if (mirror) { art = artBlur(S, cm.c, gx, gy); }
    else {
      // A hair of chromatic split, and a soft halo round the line work from a blurred mip.
      let d = vec2f(0.0025, 0.0);
      let c0 = artRaw(S, cm.c, gx, gy);
      let cR = artRaw(S, cm.c + d, gx, gy);
      let cB = artRaw(S, cm.c - d, gx, gy);
      art = vec3f(cR.r, c0.g, cB.b) + artBlur(S, cm.c, gx, gy) * 0.35;
    }
    col = artLight(S, art);
    if (kind == 5u) {
      // Crest: a faint disc of light behind the seal, a slow pulse on its ring.
      let r = length(uv - 0.5);
      col *= smoothstep(0.505, 0.49, r);
      col += holo.amber.rgb * 0.02 * smoothstep(0.5, 0.3, r) + team * exp(-sq((r - fract(t * 0.25 + seed) * 0.5) / 0.012)) * 0.25 * smoothstep(0.5, 0.2, r);
    } else {
      // Banner, panel, ticker, ribbon: a faint fill and bright side edges.
      let edgeD = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y) * 0.4);
      let frameL = 1.0 - smoothstep(fw * 0.8, fw * 2.0, min(uv.x, 1.0 - uv.x));
      col += holo.amber.rgb * (0.012 + 0.03 * smoothstep(0.2, 0.0, edgeD)) + mix(holo.gold.rgb, team, 0.5) * frameL * 0.8;
      // Each design's own pulse: a refresh bar running down banners, a scan sweeping across panels, a shimmer
      // along the scrolling strips.
      if (kind == 0u) {
        let y = 1.15 - fract(t / 6.5 + seed) * 1.4;
        col *= 1.0 + 1.4 * exp(-sq((uv.y - y) / 0.03));
      } else if (kind == 1u) {
        let x = fract(t / 4.5 + seed) * 1.4 - 0.2;
        col *= 1.0 + 0.9 * exp(-sq((uv.x - x) / 0.025));
      } else {
        col *= 0.85 + 0.3 * smoothstep(0.6, 1.0, sin((uv.x + uv.y) * 6.0 - t * 2.0 + seed * 10.0));
      }
    }
  }
  col += holo.ivory.rgb * lead;
  return col;
}

/** Seen from behind, a sign shows its image the right way round (projected light has no wrong side): flip the face
 *  coordinate and its derivatives. */
struct Facing { i: SOut, dx: vec2f, dy: vec2f }
fn facing(i: SOut, ddx: vec2f, ddy: vec2f) -> Facing {
  var f: Facing;
  f.i = i; f.dx = ddx; f.dy = ddy;
  if (dot(i.n, frame.cameraPos.xyz - i.world) < 0.0) { f.i.uv.x = 1.0 - i.uv.x; f.dx.x = -ddx.x; f.dy.x = -ddy.x; }
  return f;
}
@fragment fn fsSign(i0: SOut) -> @location(0) vec4f {
  let fc = facing(i0, dpdx(i0.uv), dpdy(i0.uv));
  let i = fc.i; let ddx = fc.dx; let ddy = fc.dy;
  let fwW = length(fwidth(i0.world));
  let S = signs[i.idx];
  if (S.b.x <= 0.0) { discard; }
  let soft = softFade(i.pos, 1.2);
  var col = signColor(i, S, ddx, ddy, false);
  let t = holo.t.x;
  let sl = scanLines(i.world.y, 0.07, 0.6, fwW);
  col *= 0.78 + 0.45 * sl;
  let st = floor(t * 20.0);
  let stutter = step(0.985, h21(vec2f(st, S.b.z * 77.0)));
  col *= (0.95 + 0.05 * sin(t * 43.0 + S.b.z * 30.0)) * (1.0 - 0.6 * stutter);
  // Seen edge-on a flat projection thins to nothing rather than to a bright line.
  let V = normalize(frame.cameraPos.xyz - i.world);
  let face = smoothstep(0.02, 0.25, abs(dot(normalize(i.n), V)));
  let k = holo.t.z * soft * fogKeep(i.world) * face * (0.75 + 0.25 * (1.0 - holo.t.y)) * unitKeep(i.pos, 0.25) * nearKeep(i.world, 5.0, 11.0) * mix(0.1, 1.0, clearBehind(i.pos));
  return vec4f(col * k, 0.0);
}

@fragment fn fsSignMirror(i0: SOut) -> @location(0) vec4f {
  let fc = facing(i0, dpdx(i0.uv), dpdy(i0.uv));
  let i = fc.i; let ddx = fc.dx; let ddy = fc.dy;
  let S = signs[i.idx];
  if (S.b.x <= 0.0 || S.b.w > 0.5) { discard; }
  let pix = vec2i(i.pos.xy);
  let gm = textureLoad(sceneMaterial, pix, 0);
  let sd = textureLoad(sceneDepth, pix, 0);
  if (u32(gm.r * 255.0 + 0.5) != MAT_TERRAIN || sd <= 0.0) { discard; }
  let sw = worldFromDepth(i.pos.xy * frame.viewport.zw, sd);
  let onPlane = 1.0 - smoothstep(0.6, 1.4, abs(sw.y - S.p.y));
  let mask = plazaAt(sw.xz) * onPlane * clearKeep(sw.xz);
  if (mask <= 0.0) { discard; }
  var col = signColor(i, S, ddx, ddy, true);
  let V = normalize(frame.cameraPos.xyz - sw);
  let fres = 0.3 + 0.7 * pow(1.0 - saturate(V.y), 3.0);
  let rip = 0.6 + 0.4 * noised2(sw.xz * vec2f(2.2, 0.7) + vec2f(holo.t.x * 0.4, 0.0)).x;
  let wet = mix(0.12, 1.0, holo.t.w);
  let face = smoothstep(0.02, 0.25, abs(dot(normalize(i.n), normalize(frame.cameraPos.xyz - i.world))));
  // Wet paving is rough: the reflection is strongest where the image meets the ground and dies away below it.
  let hAbove = (S.p.y - i.world.y) / 1.1;
  let contact = exp(-max(hAbove - 3.0, 0.0) / 4.0);
  let k = holo.t.z * mask * fres * wet * rip * face * contact * fogKeep(sw) * 0.5 * (1.0 - 0.6 * holo.t.y) * nearKeep(sw, 5.0, 11.0);
  return vec4f(col * k, 0.0);
}
`,g1=`
${p1}
${f1}
${d1()}
const SEG = 10u;
struct BOut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  @location(2) h: f32,             // 0 at the lens .. 1 at the sign
  @location(3) @interpolate(flat) idx: u32,
  @location(4) fan: f32,           // 0 in the column, 1 in the fan
}
@vertex fn vsBeam(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> BOut {
  let S = signs[ii];
  let kind = u32(S.a.x + 0.5);
  let d0 = dimsOf(kind);
  let w = d0.x * S.a.z;
  let quadI = vi / 6u; let corner = vi % 6u;
  let seg = quadI % SEG; let bandI = quadI / SEG;
  var cq = array<vec2f, 6>(vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0));
  let c = cq[corner];
  let a = (f32(seg) + c.x) / f32(SEG) * 6.28318;
  // The beam climbs from the lens to the hologram's lower edge as the projector warms up.
  let grow = smoothstep(0.25, 0.8, S.b.x);
  let top = d0.z * grow + 0.02;
  let fanH = min(0.8, top * 0.3);
  var topR = vec2f(w * 0.5, 0.08);
  if (kind == 2u || kind == 5u) { topR = vec2f(w * 0.2, w * 0.2); }
  let ring = f32(bandI) + c.y;                        // 0 lens, 1 foot of the fan, 2 the sign
  let hgt = select(mix(0.03, top - fanH, ring), mix(top - fanH, top, ring - 1.0), ring > 1.0);
  let col = vec2f(0.03, 0.03);
  let r = select(col, mix(col, topR * grow, smoothstep(0.0, 1.0, ring - 1.0)), ring > 1.0);
  let local = vec3f(cos(a) * r.x, hgt, sin(a) * r.y);
  let yaw = S.p.w;
  let cy = cos(yaw); let sy = sin(yaw);
  let wp = S.p.xyz + vec3f(local.x * cy + local.z * sy, local.y + S.b.w, -local.x * sy + local.z * cy);
  let nl = vec3f(cos(a) * r.y, 0.0, sin(a) * r.x);
  var o: BOut;
  o.pos = frame.viewProj * vec4f(wp, 1.0);
  o.world = wp;
  o.n = vec3f(nl.x * cy + nl.z * sy, 0.0, -nl.x * sy + nl.z * cy);
  o.h = hgt / max(top, 0.1);
  o.idx = ii;
  o.fan = select(0.0, 1.0, bandI == 1u);
  return o;
}
@fragment fn fsBeam(i: BOut) -> @location(0) vec4f {
  let S = signs[i.idx];
  if (S.b.x <= 0.0 || S.b.w > 0.5) { discard; }
  let t = holo.t.x;
  let V = normalize(frame.cameraPos.xyz - i.world);
  let nd = abs(dot(normalize(i.n), V));
  let body = pow(nd, 1.5);
  // The column is a bright thread with pulses climbing it; the fan is a faint veil of light.
  let pulse = 0.7 + 0.6 * exp(-sq((fract(i.h * 2.0 - t * 0.9 + S.b.z * 5.0) - 0.5) / 0.06));
  let flick = 0.88 + 0.12 * sin(t * 23.0 + S.b.z * 40.0);
  let warm = smoothstep(0.0, 0.5, S.b.x);
  let strength = mix(0.75 * pulse, 0.07 * (1.0 - 0.6 * smoothstep(0.85, 1.0, i.h)), i.fan);
  let col = mix(holo.amber.rgb, teamLight(S.a.w), 0.25) * body * flick * warm * strength;
  let k = holo.t.z * softFade(i.pos, 0.3) * fogKeep(i.world) * (0.35 + 0.25 * (1.0 - holo.t.y)) * unitKeep(i.pos, 0.15) * nearKeep(i.world, 4.0, 10.0) * mix(0.15, 1.0, clearBehind(i.pos));
  return vec4f(col * k, 0.0);
}

struct GOut {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) centre: vec4f,  // projector position, radius of the pool
  @location(1) @interpolate(flat) color: vec4f,   // rgb, ground height
}
fn cubeVertex(vi: u32) -> vec3f {
  let face = vi / 6u; let corner = vi % 6u;
  var quad = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let q = quad[corner];
  let axis = face / 2u; let sgn = f32(face % 2u) * 2.0 - 1.0;
  if (axis == 0u) { return vec3f(sgn, q.x * sgn, q.y); }
  if (axis == 1u) { return vec3f(q.y, sgn, q.x * sgn); }
  return vec3f(q.x * sgn, q.y, sgn);
}
/** A small pool of light round each lit projector's lens: a box round the ground there, shaded from the scene depth. */
@vertex fn vsPoolSign(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> GOut {
  let S = signs[ii];
  let R = 1.1;
  let w = S.p.xyz + vec3f(0.0, S.b.w, 0.0) + cubeVertex(vi) * vec3f(R, 0.8, R);
  var o: GOut;
  o.pos = frame.viewProj * vec4f(w, 1.0);
  let on = smoothstep(0.3, 1.0, S.b.x) * select(1.0, 0.0, S.b.w > 0.5);
  o.centre = vec4f(S.p.xyz + vec3f(0.0, S.b.w, 0.0), R);
  o.color = vec4f(mix(holo.amber.rgb, teamLight(S.a.w), 0.2) * on, S.p.y);
  return o;
}
@fragment fn fsPool(i: GOut) -> @location(0) vec4f {
  let pix = vec2i(i.pos.xy);
  let id = u32(textureLoad(sceneMaterial, pix, 0).r * 255.0 + 0.5);
  let sd = textureLoad(sceneDepth, pix, 0);
  // Paving only: the pool never tints a unit standing on the projector.
  if (sd <= 0.0 || id != MAT_TERRAIN || i.color.r + i.color.g + i.color.b <= 0.0) { discard; }
  let wp = worldFromDepth(i.pos.xy * frame.viewport.zw, sd);
  let d = length(wp.xz - i.centre.xz);
  let R = i.centre.w;
  if (d > R || abs(wp.y - i.color.w) > 0.8) { discard; }
  let e = exp(-sq(d / 0.42)) * 0.16 + sq(saturate(1.0 - d / R)) * 0.03;
  let k = holo.t.z * fogKeep(wp) * (1.0 - 0.75 * holo.t.y) * clearKeep(wp.xz);
  return vec4f(i.color.rgb * e * k, 0.0);
}
`,_1=[[.36,-.04],[.36,.012],[.335,.024],[.27,.028],[.215,.022],[.13,.026],[0,.028]],v1=20*(_1.length-1)*6,y1=`
${f1}
${v}
const SEG = 20u;
const NP = ${_1.length}u;
fn profAt(i: u32) -> vec2f {
  var d = array<vec2f, ${_1.length}>(${_1.map(e=>`vec2f(${e[0]}, ${e[1]})`).join(`, `)});
  return d[min(i, NP - 1u)];
}
struct POut {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  @location(2) prof: vec2f,     // profile segment index, radius
  @location(3) @interpolate(flat) idx: u32,
  @location(4) curClip: vec4f,
}
@vertex fn vsProj(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> POut {
  let S = signs[ii];
  let quadI = vi / 6u; let corner = vi % 6u;
  let seg = quadI % SEG; let ps = quadI / SEG;
  var cq = array<vec2f, 6>(vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0));
  let c = cq[corner];
  let a = (f32(seg) + c.x) / f32(SEG) * 6.28318;
  let pa = profAt(ps); let pb = profAt(ps + 1u);
  let p = mix(pa, pb, c.y);
  let d = pb - pa;
  let n2 = normalize(vec2f(d.y, -d.x));
  // Rises the last few centimetres out of the paving as the plaza arrives.
  let rise = smoothstep(-0.4, -0.25, S.b.x);
  let y = p.y - 0.06 * (1.0 - rise);
  let w = S.p.xyz + vec3f(cos(a) * p.x, y + S.b.w, sin(a) * p.x);
  var o: POut;
  o.pos = frame.viewProj * vec4f(w, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(w, 1.0);
  o.world = w;
  o.n = normalize(vec3f(cos(a) * -n2.x, -n2.y, sin(a) * -n2.x));
  o.prof = vec2f(f32(ps), p.x);
  o.idx = ii;
  return o;
}
@fragment fn fsProj(i: POut) -> GBufferOut {
  let S = signs[i.idx];
  let r = i.prof.y;
  let age = S.b.x;
  // Lens: strobes while warming up, then a steady amber glow; a thin team-colour ring round it. Before it switches
  // on the lens shows a dim standby glow, so a projector waiting near the plaza's edge is never a dark hole.
  let strobe = select(step(0.45, fract(age * 11.0)), 1.0, age > 0.5);
  let on = select(0.22, strobe, age > 0.0) * (1.0 - S.b.y * 0.6);
  let lens = smoothstep(0.215, 0.2, r);
  let ring = smoothstep(0.012, 0.0, abs(r - 0.3));
  var albedo = vec3f(0.05, 0.053, 0.06);
  var rough = 0.3; var metal = 0.85;
  if (lens > 0.5) { albedo = vec3f(0.07, 0.06, 0.05); rough = 0.12; metal = 0.0; }
  let em = holo.amber.rgb * lens * on * (1.6 + 1.6 * smoothstep(0.14, 0.0, r)) + teamLight(S.a.w) * ring * on * 1.4;
  let prev = frame.prevViewProjNoJitter * vec4f(i.world, 1.0);
  return packGBuffer(albedo, normalize(i.n), rough, metal, em * holo.t.z, 1.0, MAT_METAL, 0.0, i.curClip, prev);
}
`,b1=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;
struct VOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn vsMip(@builtin(vertex_index) vi: u32) -> VOut {
  let p = vec2f(f32((vi << 1u) & 2u), f32(vi & 2u));
  var o: VOut;
  o.pos = vec4f(p * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(p.x, 1.0 - p.y);
  return o;
}
@fragment fn fsMip(i: VOut) -> @location(0) vec4f { return textureSampleLevel(src, samp, i.uv, 0.0); }
`,x1=2.4,S1=2,C1=24,w1=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function T1(e){let t=e.map(w1),n=Math.max(t[0],t[1],t[2],1e-4);return[t[0]/n*.92+.08,t[1]/n*.92+.08,t[2]/n*.92+.08]}function E1(t,r,a,o={}){let s=performance.now(),c=t.device,l=o.maxKoi??16,u=o.maxSigns??160,d=o.minHeight??9,f=o.signSpacing??16,p=o.obstacles??[],m=a,h=!0,g=!0,_=!0,v=bh(),y=c.createBuffer({label:`holo-koi-vb`,size:v.vertices.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});c.queue.writeBuffer(y,0,v.vertices);let b=c.createBuffer({label:`holo-koi-ib`,size:v.indices.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});c.queue.writeBuffer(b,0,v.indices);let x=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,S=new Float32Array(l*36*12),C=c.createBuffer({label:`holo-joints`,size:S.byteLength,usage:x}),w=new Float32Array(l*16),T=c.createBuffer({label:`holo-koi`,size:w.byteLength,usage:x}),E=new Float32Array(l*16*4),D=c.createBuffer({label:`holo-koi-trail`,size:E.byteLength,usage:x}),O=new Float32Array(u*16),k=c.createBuffer({label:`holo-signs`,size:O.byteLength,usage:x}),A=new Float32Array(40),j=c.createBuffer({label:`holo-uniforms`,size:A.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),M=new Float32Array(132),N=c.createBuffer({label:`holo-clear`,size:M.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),P=Math.floor(Math.log2(Math.max(m_,h_)))+1,F=c.createTexture({label:`holo-atlas`,size:[m_,h_],format:`rgba8unorm`,mipLevelCount:P,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),I=performance.now();c.queue.copyExternalImageToTexture({source:c1()},{texture:F},[m_,h_]);let L=performance.now()-I;{let e=c.createShaderModule({label:`holo-atlas-mips`,code:b1}),t=c.createRenderPipeline({label:`holo-atlas-mips`,layout:`auto`,vertex:{module:e,entryPoint:`vsMip`},fragment:{module:e,entryPoint:`fsMip`,targets:[{format:`rgba8unorm`}]},primitive:{topology:`triangle-list`}}),n=c.createSampler({magFilter:`linear`,minFilter:`linear`}),r=c.createCommandEncoder({label:`holo-atlas-mips`});for(let e=1;e<P;e++){let i=c.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:F.createView({baseMipLevel:e-1,mipLevelCount:1})},{binding:1,resource:n}]}),a=r.beginRenderPass({colorAttachments:[{view:F.createView({baseMipLevel:e,mipLevelCount:1}),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}]});a.setPipeline(t),a.setBindGroup(0,i),a.draw(3),a.end()}c.queue.submit([r.finish()])}let R=Math.max(8,Math.round(r.size/S1)),z=new Uint8Array(R*R*2),B=c.createTexture({label:`holo-plaza-mask`,size:[R,R],format:`rg8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),ee=0,te=-1,V=!0,ne=c.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:8}),re=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,H=c.createBindGroupLayout({label:`holo`,entries:[{binding:0,visibility:re,buffer:{type:`uniform`}},{binding:1,visibility:re,buffer:{type:`read-only-storage`}},{binding:2,visibility:re,buffer:{type:`read-only-storage`}},{binding:3,visibility:re,buffer:{type:`read-only-storage`}},{binding:4,visibility:re,texture:{sampleType:`float`}},{binding:5,visibility:re,sampler:{type:`filtering`}},{binding:6,visibility:re,texture:{sampleType:`float`}},{binding:7,visibility:re,buffer:{type:`read-only-storage`}},{binding:8,visibility:re,buffer:{type:`uniform`}}]}),U=c.createBindGroup({label:`holo`,layout:H,entries:[{binding:0,resource:{buffer:j}},{binding:1,resource:{buffer:C}},{binding:2,resource:{buffer:T}},{binding:3,resource:{buffer:k}},{binding:4,resource:F.createView()},{binding:5,resource:ne},{binding:6,resource:B.createView()},{binding:7,resource:{buffer:D}},{binding:8,resource:{buffer:N}}]}),ie=c.createPipelineLayout({bindGroupLayouts:[t.layouts.frame,H,t.layouts.depth]}),ae=c.createPipelineLayout({bindGroupLayouts:[t.layouts.frame,H]}),oe={format:t.formats.hdr,blend:{color:{srcFactor:`one`,dstFactor:`one`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}}},se={format:t.formats.hdr,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}}},ce=e=>({format:t.formats.depth,depthWriteEnabled:!1,depthCompare:e}),le=c.createShaderModule({label:`holo-koi`,code:m1}),ue=c.createShaderModule({label:`holo-signs`,code:h1}),de=c.createShaderModule({label:`holo-beams`,code:g1}),fe=c.createShaderModule({label:`holo-projectors`,code:y1}),pe={arrayStride:48,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x2`},{shaderLocation:3,offset:32,format:`float32x4`}]},me=[],he=(e,t,n,r,i,a,o=[],s=oe)=>{let l=c.createRenderPipelineAsync({label:e,layout:ie,vertex:{module:t,entryPoint:n,buffers:o},fragment:{module:t,entryPoint:r,targets:[s]},primitive:{topology:`triangle-list`,cullMode:a},depthStencil:ce(i)});return me.push(l),l},ge={koi:he(`holo-koi`,le,`vsKoi`,`fsKoi`,`greater`,`none`,[pe],se),koiMirror:he(`holo-koi-mirror`,le,`vsKoiMirror`,`fsKoiMirror`,`always`,`none`,[pe]),koiGlow:he(`holo-koi-glow`,le,`vsKoiGlow`,`fsKoiGlow`,`always`,`front`),motes:he(`holo-koi-motes`,le,`vsMote`,`fsMote`,`greater`,`none`),sign:he(`holo-signs`,ue,`vsSign`,`fsSign`,`greater`,`none`),signMirror:he(`holo-signs-mirror`,ue,`vsSignMirror`,`fsSignMirror`,`always`,`none`),beam:he(`holo-beams`,de,`vsBeam`,`fsBeam`,`greater`,`none`),pool:he(`holo-pools`,de,`vsPoolSign`,`fsPool`,`always`,`front`)},_e=c.createRenderPipelineAsync({label:`holo-projectors`,layout:ae,vertex:{module:fe,entryPoint:`vsProj`},fragment:{module:fe,entryPoint:`fsProj`,targets:t.formats.gbuffer.map(e=>({format:e}))},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:t.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}});me.push(_e);let ve=null,ye=null;Promise.all(me).then(async()=>{let e=Object.keys(ge),t=await Promise.all(e.map(e=>ge[e])),n={};e.forEach((e,r)=>{n[e]=t[r]}),ve=n,ye=await _e}).catch(e=>console.error(`holo: pipeline creation failed:`,e));let be={seed:r.seed,size:r.size,height:r.height,masks:r.masks},xe=[],Se=new Float32Array,Ce=new Float32Array,we=()=>{xe=d_(be,{spacing:f,obstacles:p}),Se=new Float32Array(xe.length*4),xe.forEach((e,t)=>Se.set(b_(e.kind,e.variant),t*4)),Ce=new Float32Array(xe.length).fill(-1e9)};we();let Te=new Map,Ee=[],et=[],tt={team:-1,margin:0},nt=0,rt={koi:0,koiPlanned:0,signSites:xe.length,signs:0,signsBooting:0,cpuMs:0,planMs:0,koiTriangles:v.triangleCount,buildMs:0,atlasMs:0},it=0,at=0,ot=new Float32Array(l*8),st=new Float32Array(16),ct=new Float32Array(16),lt=new Float32Array(16),ut=new Float32Array(24),dt=[0,0,0],ft={cx:0,cz:0,k:1,fit:1};function pt(){if(!m||!V&&te===m.tick&&ee===0)return;let e=V?R:Math.min(C1,R-ee),t=V?0:ee,n=r.size*.5;for(let r=t;r<t+e;r++){let e=-n+(r+.5)*S1;for(let t=0;t<R;t++){mg(m,-n+(t+.5)*S1,e,tt);let i=tt.margin/1.5,a=i<0?0:i>1?1:i,o=(r*R+t)*2;z[o]=Math.round(a*255),z[o+1]=tt.team===1?255:0}}c.queue.writeTexture({texture:B,origin:[0,t]},z,{offset:t*R*2,bytesPerRow:R*2},[R,e]),V?(V=!1,ee=0,te=m.tick):(ee+=e)>=R&&(ee=0,te=m.tick)}function mt(t){if(it=0,Ee.length=0,rt.planMs=0,!m||!h){Te.clear();return}let n=m.sources;for(let i=0;i<255;i++){let a=i*8,o=n[a+5];for(let s=0;s<2;s++){let c=i*2+s,u=n[a+2];if(o===pn.Free||s>=Eg(u)){Te.delete(c);continue}let f=n[a],h=n[a+1],g=n[a+4],_=gg(m,i),v=Te.get(c);v&&v.x===f&&v.z===h&&v.radius===u&&v.team===g&&v.primary===_||(v={x:f,z:h,radius:u,team:g,primary:_,plan:null,failedAt:-1e9},Te.set(c,v));let y=bg(m,i);if(y<=0)continue;if(!v.plan&&nt-v.failedAt>90){let e=performance.now();v.plan=e_(be,m,i,s,{minHeight:d,obstacles:p,primary:_}),rt.planMs+=performance.now()-e,v.plan||(v.failedAt=nt)}let b=v.plan;if(!b||(Ee.push(b),it>=l))continue;let x=ag(b,t);wg(m,b,ft);let C=ft.k<1?ft:void 0,T=1/ft.k,D=ft.fit??1;for(let t of[0,.5,1]){fg(b,x-t*b.length*T,dt,C);let n=hg(m,dt[0],dt[2],b.team),i=hg(m,dt[0],dt[2]+Cg*(dt[1]-e(r.height,dt[0],dt[2])),b.team)+1,a=Math.min(n,i)/2.5;D=Math.min(D,a<0?0:a>1?1:a)}let O=y*D;if(O<=.001)continue;let k=it++;pg(b,t,S,k*36*12,C);let A=+(o===pn.Receding||D<1&&(ft.fit??1)>=1),j=k*16;w[j]=b.length,w[j+1]=O,w[j+2]=b.variant,w[j+3]=b.team,w[j+4]=ig(b,t)%(Math.PI*2e3),w[j+5]=rg(b,t),w[j+6]=(b.seed>>>8)%4096/4096,w[j+7]=Math.max(1-Math.min(1,O*1.4),A*(1-O)*1.5)*.9,w[j+8]=e(r.height,f,h),w[j+9]=A,w[j+10]=rg(b,t),w[j+11]=0;let M=b.length,N=b.speed*rg(b,t),P=l1*M,F=((Ch-l1)*M+b.speed*1.4*u1+1)/15;w[j+12]=N,w[j+13]=F,w[j+14]=P,w[j+15]=0;for(let e=0;e<16;e++){fg(b,x-(P+e*F)*T,dt,C);let t=(k*16+e)*4;E[t]=dt[0],E[t+1]=dt[1],E[t+2]=dt[2],E[t+3]=0}let I=(k*36+12)*12;ot[k*8]=S[I],ot[k*8+1]=S[I+1],ot[k*8+2]=S[I+2],ot[k*8+3]=O,ot[k*8+4]=b.variant,ot[k*8+5]=b.length,ot[k*8+6]=w[j+8]}}rt.koiPlanned=Ee.length,it>0&&(c.queue.writeBuffer(C,0,S,0,it*36*12),c.queue.writeBuffer(T,0,w,0,it*16),c.queue.writeBuffer(D,0,E,0,it*16*4))}function ht(e){at=0;let n=0;if(!m||!g){rt.signs=0,rt.signsBooting=0;return}p_(m,et);let r=!1;if(e){let n=t.canvas.width,a=t.canvas.height;i.lookAt(st,e.eye,e.target,e.up??[0,1,0]),i.perspectiveReverseZ(ct,e.fovY,n/a,e.near),i.mul(lt,ct,st),W(ut,lt),r=!0}for(let e=0;e<xe.length;e++){let t=xe[e];mg(m,t.x,t.z,tt);let i=tt.team<0?-1e3:tt.margin;for(let e=0;e<et.length;e+=3){let n=t.x-et[e],r=t.z-et[e+1],a=et[e+2];if(n*n+r*r<a*a){i=-1e3;break}}let a=Ce[e];Ce[e]=i;let o=(i-f_)/x1;if(o<=-.4||at>=u)continue;if(r){let e=t.x,n=t.y+3,r=t.z,i=!0;for(let t=0;t<6;t++)if(ut[t*4]*e+ut[t*4+1]*n+ut[t*4+2]*r+ut[t*4+3]<-6){i=!1;break}if(!i)continue}o>0&&o<1.6&&n++;let s=at++*16;O[s]=t.x,O[s+1]=t.y,O[s+2]=t.z,O[s+3]=t.yaw,O[s+4]=t.kind,O[s+5]=t.variant,O[s+6]=t.size,O[s+7]=tt.team<0?0:tt.team,O[s+8]=Math.min(o,30),O[s+9]=+(i<a-1e-4),O[s+10]=(t.seed>>>8)%4096/4096,O[s+11]=0,O[s+12]=Se[e*4],O[s+13]=Se[e*4+1],O[s+14]=Se[e*4+2],O[s+15]=Se[e*4+3]}rt.signs=at,rt.signsBooting=n,at>0&&c.queue.writeBuffer(k,0,O,0,at*16)}let gt=T1(n[0]),_t=T1(n[1]??n[0]);return rt.buildMs=performance.now()-s,rt.atlasMs=L,{hooks:{gbuffer(e,t){at&&ye&&(e.setPipeline(ye),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,U),e.draw(v1,at))},forward(e,t){(it||at)&&ve&&(e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,U),e.setBindGroup(2,t.depthBindGroup),at&&(e.setPipeline(ve.pool),e.draw(36,at),_&&(e.setPipeline(ve.signMirror),e.draw(12,at)),e.setPipeline(ve.beam),e.draw(120,at),e.setPipeline(ve.sign),e.draw(12,at)),it&&(e.setVertexBuffer(0,y),e.setIndexBuffer(b,`uint32`),e.setPipeline(ve.koiGlow),e.draw(36,it),_&&(e.setPipeline(ve.koiMirror),e.drawIndexed(v.indices.length,it)),e.setPipeline(ve.koi),e.drawIndexed(v.indices.length,it*2),e.setPipeline(ve.motes),e.draw(6,it*56)))}},update:function(e){let t=performance.now();nt++,pt(),mt(e.time),ht(e.camera);let n=e.lighting,i=0;if(n){let e=n.keyColor??[n.sunIntensity,n.sunIntensity,n.sunIntensity],t=.2126*e[0]+.7152*e[1]+.0722*e[2];i=Math.min(1,Math.max(0,(t-.3)/2.5))}let a=(o.intensity??1)*(1+.9*i);A[0]=e.time%4096,A[1]=i,A[2]=a,A[3]=e.wetness??.35,A.set(gt,4),A[7]=1,A.set(_t,8),A[11]=1,A[12]=r.size,A[13]=1/S1,A[14]=it,A[15]=at;let s=n?.fog;A[16]=s?s.density:0,A[17]=s?s.heightFalloff:0,A[18]=s?s.baseHeight:0,A[19]=s?s.maxOpacity:0,A[20]=s?s.startDistance:0,A[21]=0,A[22]=0,A[23]=0,A[24]=.85,A[25]=.05,A[26]=.26,A[27]=1,A[28]=1,A[29]=.2,A[30]=.46,A[31]=1,A[32]=.8,A[33]=.9,A[34]=1,A[35]=1,c.queue.writeBuffer(j,0,A);let l=e.clear,u=l?Math.min(32,e.clearCount??Math.floor(l.length/3),Math.floor(l.length/3)):0,d=e.clearSoft??3;M[0]=u,M[1]=d,M[2]=0,M[3]=0;for(let e=0;e<u;e++)M[4+e*4]=l[e*3],M[5+e*4]=l[e*3+1],M[6+e*4]=l[e*3+2],M[7+e*4]=d;c.queue.writeBuffer(N,0,M,0,4+Math.max(u,1)*4),rt.koi=it,rt.cpuMs=performance.now()-t},stats:rt,get koi(){return Ee},writeLights(e){let t=0;for(let n=0;n<it&&e.count<e.capacity;n++){let r=ot[n*8+3];if(r<=.05)continue;ot[n*8+6];let i=ot[n*8+1],a=ot[n*8+5],s=e.count++*8,c=ot[n*8+4]>.5?[.8,.9,1]:[1,.2,.46],l=.025*a*a*r*(o.intensity??1);e.data[s]=ot[n*8],e.data[s+1]=i,e.data[s+2]=ot[n*8+2],e.data[s+3]=Math.min(.6*a+3,10),e.data[s+4]=c[0]*l,e.data[s+5]=c[1]*l,e.data[s+6]=c[2]*l,e.data[s+7]=0,t++}return t},setConversion(e){m=e,Te.clear(),V=!0,Ce.fill(-1e9)},setObstacles(e){p=e,Te.clear(),we(),rt.signSites=xe.length},setEnabled(e,t){e===`koi`?h=t:e===`signs`?g=t:_=t},dispose(){N.destroy(),y.destroy(),b.destroy(),C.destroy(),T.destroy(),D.destroy(),k.destroy(),j.destroy(),F.destroy(),B.destroy()}}}var e0=3.141592653589793,t0=6.283185307179586,n0=1.5707963267948966;function r0(e){let t=Math.floor(e/t0+.5);(e-=t*t0)>n0?e=e0-e:e<-1.5707963267948966&&(e=-3.141592653589793-e);let n=e*e;return e*(1+n*(-1/6+n*(1/120+n*(-1/5040+n*(1/362880+n*(-1/39916800+n*(1/6227020800+-1/1307674368e3*n)))))))}function i0(e){return r0(e+n0)}var a0=1.4142135623730951,o0=4;function s0(e,t,n){let r=Math.round(e/t);if(r<1||n.length<r*r)throw Error(`SimMap: walkable grid smaller than size / cellSize squared`);let i=r*r,a=new Uint8Array(i);for(let e=0;e<i;e++)a[e]=+!n[e];let o=new Float32Array(i),s=Math.ceil(o0/t);for(let e=0;e<r;e++)for(let n=0;n<r;n++){let i=e*r+n;if(a[i]){o[i]=0;continue}let s=Math.min(n+.5,r-n-.5,e+.5,r-e-.5)*t;s>o0&&(s=o0),o[i]=s}for(let e=0;e<r;e++)for(let n=0;n<r;n++){if(!a[e*r+n])continue;let i=!1;for(let t=-1;t<=1&&!i;t++)for(let o=-1;o<=1;o++){let s=n+o,c=e+t;if(s>=0&&c>=0&&s<r&&c<r&&!a[c*r+s]){i=!0;break}}if(!i)continue;let c=Math.max(0,e-s),l=Math.min(r-1,e+s),u=Math.max(0,n-s),d=Math.min(r-1,n+s);for(let i=c;i<=l;i++){let s=Math.max(Math.abs(i-e)-.5,0);for(let e=u;e<=d;e++){let c=i*r+e;if(a[c])continue;let l=Math.max(Math.abs(e-n)-.5,0),u=Math.sqrt(l*l+s*s)*t;u<o[c]&&(o[c]=u)}}}return{res:r,cs:t,invCs:1/t,half:e*.5,blocked:a,clearance:o,layers:[]}}var c0=.3;function l0(e,t){for(let n=0;n<e.layers.length;n++)if(e.layers[n].radius===t)return e.layers[n];let{res:n}=e,r=n*n,i=2*t+c0,a=new Uint8Array(r);for(let t=0;t<r;t++)a[t]=+!e.blocked[t];if(e.cs<i){let t=new Uint8Array(r);for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[o*n+r-1]&&a[o*n+r])){o++;continue}let s=o;for(;s<n&&a[s*n+r-1]&&a[s*n+r];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[e*n+r-1]=1,t[e*n+r]=1;o=s}for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[(r-1)*n+o]&&a[r*n+o])){o++;continue}let s=o;for(;s<n&&a[(r-1)*n+s]&&a[r*n+s];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[(r-1)*n+e]=1,t[r*n+e]=1;o=s}for(let e=0;e<r;e++)t[e]&&(a[e]=0)}let o=s0(n*e.cs,e.cs,a),s=new Uint8Array(r),c=new Int32Array(r).fill(-1),l=new Int32Array(r),u=0;for(let e=0;e<r;e++)!o.blocked[e]&&o.clearance[e]>=t-1e-6&&(s[e]=1,c[e]=e,l[u++]=e);for(let e=0;e<u;e++){let t=l[e],r=t%n,i=(t-r)/n;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let o=r+a,s=i+e;if(o<0||s<0||o>=n||s>=n)continue;let d=s*n+o;c[d]<0&&(c[d]=c[t],l[u++]=d)}}let d={grid:o,radius:t,rCheck:t*.9,nav:s,nearest:c,fields:[],maxFields:24};return e.layers.push(d),d}function u0(e,t,n){let r=Math.floor((t+e.half)*e.invCs),i=Math.floor((n+e.half)*e.invCs),a=e.res-1;return r<0?r=0:r>a&&(r=a),i<0?i=0:i>a&&(i=a),i*e.res+r}function d0(e,t){return-e.half+(t%e.res+.5)*e.cs}function f0(e,t){return-e.half+(Math.floor(t/e.res)+.5)*e.cs}function p0(e,t,n,r){let i=Math.floor((t[r]+e.half)*e.invCs),a=Math.floor((n[r]+e.half)*e.invCs),o=e.res-1;return i<0?i=0:i>o&&(i=o),a<0?a=0:a>o&&(a=o),a*e.res+i}var m0=new Float64Array(5);function h0(e,t,n,r,i,a){return m0[0]=t,m0[1]=n,m0[2]=r,m0[3]=i,m0[4]=a,g0(e)}function g0(e){let t=m0[0],n=m0[1],r=m0[2],i=m0[3],a=m0[4],o=e.invCs,s=e.half,c=e.res,l=e.blocked,u=e.clearance,d=(t+s)*o,f=(n+s)*o,p=(r+s)*o,m=(i+s)*o,h=Math.floor(d),g=Math.floor(f),_=Math.floor(p),v=Math.floor(m),y=p-d,b=m-f,x=y>0?1:-1,S=b>0?1:-1,C=y>0?y:-y,w=b>0?b:-b,T=C>1e-12?1/C:1/0,E=w>1e-12?1/w:1/0,D=C>1e-12?(x>0?h+1-d:d-h)*T:1/0,O=w>1e-12?(S>0?g+1-f:f-g)*E:1/0,k=a+.7072*e.cs,A=a*o,j=A*A,M=Math.floor(A)+1,N=y*y+b*b,P=N>1e-18?1/N:0,F=(_>h?_-h:h-_)+(v>g?v-g:g-v);for(;;){if(h<0||g<0||h>=c||g>=c)return!1;let e=g*c+h;if(l[e])return!1;if(u[e]<k)for(let e=g-M;e<=g+M;e++)for(let t=h-M;t<=h+M;t++){if(t>=0&&e>=0&&t<c&&e<c&&!l[e*c+t])continue;let n=t-d;n<0&&(n=d-t-1)<0&&(n=0);let r=e-f;if(r<0&&(r=f-e-1)<0&&(r=0),n*n+r*r<j||((n=t-p)<0&&(n=p-t-1)<0&&(n=0),(r=e-m)<0&&(r=m-e-1)<0&&(r=0),n*n+r*r<j))return!1;for(let n=0;n<4;n++){let r=t+(n&1),i=e+(n>>1),a=((r-d)*y+(i-f)*b)*P;a<0?a=0:a>1&&(a=1);let o=d+y*a-r,s=f+b*a-i;if(o*o+s*s<j)return!1}}if(F<=0)return!0;F--,D<O?(h+=x,D+=T):(g+=S,O+=E)}}function _0(e,t,n){let r=e.g[t],i=e.g[n];return r<i||r===i&&t<n}function v0(e,t){let n=e.heap,r=e.heapPos,i=n[t];for(;t>0;){let a=t-1>>1,o=n[a];if(!_0(e,i,o))break;n[t]=o,r[o]=t,t=a}n[t]=i,r[i]=t}function y0(e,t){let n=e.heap,r=e.heapPos,i=e.heapSize,a=n[t];for(;;){let o=t*2+1;if(o>=i)break;o+1<i&&_0(e,n[o+1],n[o])&&o++;let s=n[o];if(!_0(e,s,a))break;n[t]=s,r[s]=t,t=o}n[t]=a,r[a]=t}var b0=[1,-1,0,0,1,-1,1,-1],x0=[0,0,1,-1,1,1,-1,-1];function S0(e,t){let n=e.grid,r=n.res,i=e.nav,a=t.g,o=t.parent,s=t.state,c=t.heap,l=c[0];t.heapSize--,t.heapSize>0&&(c[0]=c[t.heapSize],t.heapPos[c[0]]=0,y0(t,0));let u=l%r,d=(l-u)/r;if(l!==t.goalCell){let t=o[l];if(!h0(n,d0(n,l),f0(n,l),d0(n,t),f0(n,t),e.rCheck)){let e=1/0,t=-1;for(let n=0;n<8;n++){let o=u+b0[n],c=d+x0[n];if(o<0||c<0||o>=r||c>=r)continue;let l=c*r+o;if(s[l]!==2||n>=4&&(!i[d*r+o]||!i[c*r+u]))continue;let f=a[l]+(n<4?1:a0);f<e&&(e=f,t=l)}t>=0&&(o[l]=t,a[l]=e)}}s[l]=2,a[l]>t.frontier&&(t.frontier=a[l]);let f=o[l],p=f%r,m=(f-p)/r,h=a[f];for(let e=0;e<8;e++){let n=u+b0[e],l=d+x0[e];if(n<0||l<0||n>=r||l>=r)continue;let g=l*r+n;if(!i[g]||s[g]===2||e>=4&&(!i[d*r+n]||!i[l*r+u]))continue;let _=n-p,v=l-m,y=h+Math.sqrt(_*_+v*v);s[g]===0?(a[g]=y,o[g]=f,s[g]=1,c[t.heapSize]=g,t.heapPos[g]=t.heapSize,t.heapSize++,v0(t,t.heapSize-1)):y<a[g]&&(a[g]=y,o[g]=f,v0(t,t.heapPos[g]))}}function C0(e,t,n){if(t.state[n]===2)return!0;for(;t.heapSize>0&&t.state[n]!==2;)S0(e,t);if(t.state[n]!==2)return!1;let r=t.g[n]+6;for(;t.heapSize>0&&t.g[t.heap[0]]<=r;)S0(e,t);return!0}function w0(e,t,n){var r;let i=e.fields,a=-1,o=n,s;for(let e=0;e<i.length;e++){let r=i[e];if(r.goalCell===t)return r.lastUsed=n,r;r.lastUsed<o&&(o=r.lastUsed,a=e)}return i.length<e.maxFields||a<0?(s=(r=e.nav.length,{goalCell:-1,lastUsed:-1,g:new Float32Array(r),parent:new Int32Array(r),state:new Uint8Array(r),heap:new Int32Array(r),heapPos:new Int32Array(r),heapSize:0,frontier:0}),i.push(s)):(s=i[a]).state.fill(0),s.goalCell=t,s.lastUsed=n,s.heapSize=0,s.frontier=0,s.g[t]=0,s.parent[t]=t,s.state[t]=1,s.heap[0]=t,s.heapPos[t]=0,s.heapSize=1,s}var T0=48,E0=1e-5,ev=new Float64Array(T0),tv=new Float64Array(T0),nv=new Float64Array(T0),rv=new Float64Array(T0),iv=new Float64Array(T0),av=new Float64Array(T0),ov=new Float64Array(T0),sv=new Float64Array(T0),cv=0,lv=0,uv=new Float64Array(2),dv=new Float64Array(10);function fv(){lv=cv=0}function pv(){if(cv>=T0)return;let e=dv[0],t=dv[1],n=dv[2];ev[cv]=e*n,tv[cv]=t*n,nv[cv]=t,rv[cv]=-e,cv++,lv=cv}function mv(e,t){if(cv>=T0)return;let n=dv[0],r=dv[1],i=dv[2],a=dv[3],o=dv[4],s=dv[5],c=dv[6],l=dv[7],u=dv[8],d=i-o,f=a-s,p=n*n+r*r,m=c*c,h,g,_,v;if(p>m){let e=d-l*n,t=f-l*r,i=e*e+t*t,a=e*n+t*r;if(a<0&&a*a>m*i){let n=Math.sqrt(i),r=e/n,a=t/n;h=a,g=-r;let o=c*l-n;_=o*r,v=o*a}else{let i=Math.sqrt(p-m);n*t-r*e>0?(h=(n*i-r*c)/p,g=(n*c+r*i)/p):(h=-(n*i+r*c)/p,g=-(-n*c+r*i)/p);let a=d*h+f*g;_=a*h-d,v=a*g-f}}else{p<1e-12&&(n=t>0?.001:-.001,r=.001,p=n*n+r*r);let i=d-e*n,a=f-e*r,o=Math.sqrt(i*i+a*a);o<1e-9&&(o=1e-9);let s=i/o,l=a/o;h=l,g=-s;let u=c*e-o;_=u*s,v=u*l}ev[cv]=i+u*_,tv[cv]=a+u*v,nv[cv]=h,rv[cv]=g,cv++}var hv=new Float64Array(3);function gv(e,t,n,r,i,a){let o=hv[0],s=hv[1],c=hv[2],l=e[i],u=t[i],d=n[i],f=r[i],p=l*d+u*f,m=p*p+o*o-(l*l+u*u);if(m<0)return!1;let h=Math.sqrt(m),g=-p-h,_=-p+h,v;for(let a=0;a<i;a++){let i=d*r[a]-f*n[a],o=n[a]*(u-t[a])-r[a]*(l-e[a]);if(i<=E0&&i>=-1e-5){if(o<0)return!1;continue}let s=o/i;if(i>=0?s<_&&(_=s):s>g&&(g=s),g>_)return!1}return a?v=s*d+c*f>0?_:g:(v=d*(s-l)+f*(c-u))<g?v=g:v>_&&(v=_),uv[0]=l+v*d,uv[1]=u+v*f,!0}function _v(e,t,n,r,i,a){let o=hv[0],s=hv[1],c=hv[2];if(a)uv[0]=s*o,uv[1]=c*o;else{let e=s*s+c*c;if(e>o*o){let t=o/Math.sqrt(e);uv[0]=s*t,uv[1]=c*t}else uv[0]=s,uv[1]=c}for(let o=0;o<i;o++)if(n[o]*(t[o]-uv[1])-r[o]*(e[o]-uv[0])>0){let i=uv[0],s=uv[1];if(!gv(e,t,n,r,o,a))return uv[0]=i,uv[1]=s,o}return i}function vv(e){let t=0;for(let n=e;n<cv;n++)if(nv[n]*(tv[n]-uv[1])-rv[n]*(ev[n]-uv[0])>t){let e=0;for(let t=0;t<lv;t++)iv[e]=ev[t],av[e]=tv[t],ov[e]=nv[t],sv[e]=rv[t],e++;for(let t=lv;t<n;t++){let r=nv[n]*rv[t]-rv[n]*nv[t];if(r<=E0&&r>=-1e-5){if(nv[n]*nv[t]+rv[n]*rv[t]>0)continue;iv[e]=.5*(ev[n]+ev[t]),av[e]=.5*(tv[n]+tv[t])}else{let i=(nv[t]*(tv[n]-tv[t])-rv[t]*(ev[n]-ev[t]))/r;iv[e]=ev[n]+i*nv[n],av[e]=tv[n]+i*rv[n]}let i=nv[t]-nv[n],a=rv[t]-rv[n],o=Math.sqrt(i*i+a*a);o>1e-12&&(i/=o,a/=o),ov[e]=i,sv[e]=a,e++}let r=uv[0],i=uv[1];hv[1]=-rv[n],hv[2]=nv[n],_v(iv,av,ov,sv,e,!0)<e&&(uv[0]=r,uv[1]=i),t=nv[n]*(tv[n]-uv[1])-rv[n]*(ev[n]-uv[0])}}function yv(){let e=dv[0],t=dv[1];hv[0]=dv[2],hv[1]=e,hv[2]=t;let n=_v(ev,tv,nv,rv,cv,!1);n<cv&&vv(n)}var bv={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5},J={None:0,Move:1,AttackMove:2,AttackTarget:3,Stop:4,Hold:5,Patrol:6,Spawn:7},xv={Spawn:1,OrderAck:2,AttackStart:3,Shot:4,Hit:5,Death:6},Sv={Hitscan:0,Projectile:1},Cv={Ground:0,Air:1},wv={Ground:1,Air:2,Both:3},Tv={Rush:0},Ev=[{name:`rush`,radius:.45,layer:Cv.Ground,speed:5.6,accel:1/0,turnRate:30,hp:45,shield:0,armor:0,pushable:!0,immobile:!1,weapon:{range:9,cooldown:.6,damagePoint:.05,backswing:.2,damage:6,delivery:Sv.Hitscan,projectileSpeed:0,splashRadius:0,splashFalloff:0,splashFriendly:!1,acquireBonus:2,aimCos:-1,targets:wv.Both},abilities:[]}],ey=60,ty=t,ny=12,ry=2,iy=4.5,ay=10,oy=.7,sy=.35,cy=.5,ly=.2,uy=.5,dy=.3,fy=.02,py=.14,my=.01,hy=6,gy=24,_y=360,vy=1800,yy=4,by=0,xy=1,Sy=2,Cy=0,wy=1,Ty=2,Ey=3,e2=4,t2=5,n2=6,r2=7,i2=8,a2=30,o2=4,s2=0,c2=1,l2=2,u2=6,d2=.002,f2=0,p2=1,m2=2,h2=0,g2=1,_2=2,v2=3,y2=8192,b2=2048,x2=2401,S2=new Float64Array(x2),C2=new Float64Array(x2);{let e=[],t=0;for(let n=-24;n<=24;n++)for(let r=-24;r<=24;r++){let i=r+n*.5,a=n*.8660254037844386;e.push({x:i,z:a,d:i*i+a*a,i:t++})}e.sort((e,t)=>e.d===t.d?e.i-t.i:e.d-t.d);for(let t=0;t<x2;t++)S2[t]=e[t].x,C2[t]=e[t].z}var w2=class{map;seed;capacity;unitDefs;grid;view;events;tick=0;slotEnd=0;unitCount=0;freeCount=0;deadCount=0;projCount=0;randCounter=0;nextGroup=1;evBase=0;alive;id;gen;kind;team;px;pz;ppx;ppz;vx;vz;fx;fz;pfx;pfz;hp;state;stateTick;target;targetId;attackStart;fired;cooldownReady;lastShot;oType;oTarget;destX;destZ;goalX;goalZ;auxX;auxZ;auxGX;auxGZ;goalCell;arriveR;directOK;directTick;chaseOK;chaseTick;bestRemain;stuck;anchorX;anchorZ;forceScan;kick;cmdTick;owesDelay;fpState;fpX;fpZ;fpTick;fpUsed;fpStuck;fpFails;group;qGroup;soft;settle;returning;resigned;jamTick;swaps;patience;calmTick;mob;qHead;qLen;qType;qTarget;qArrive;qX;qZ;qGX;qGZ;qAX;qAZ;qAGX;qAGZ;freeSlots;deadList;jX;jZ;jTX;jTZ;jSX;jSZ;jTarget;jTargetId;jOwner;jOwnerId;jKind;jTeam;stateArrays=[];stateStride=[];hashViews=[];pvx;pvz;nvx;nvz;wfx;wfz;wantFace;following;remainNow;finalStep;remT;softWant;jam;polite;homing;offPost;gridRes;gStart;gItems;gCell;gFill;wake;nbc;nbcN;nbcTick;nbIdx=new Int32Array(ay);nbD2=new Float64Array(ay);nbKey=new Float64Array(ay);sel;orgX;orgZ;slotX;slotZ;slot2X;slot2Z;claimX;claimZ;claimMov;inSel;candX;candZ;used;taken;keyD;planGX=0;planGZ=0;planArrive=0;scr=new Float64Array(8);fpEn=new Int32Array(128);fpAl=new Int32Array(256);fpBudget=0;latX;latZ;latD;dqN=0;dqTarget;dqOwner;dqOwnerId;dqKind;dqTeam;dqX;dqZ;dqSX;dqSZ;kRadius;kSpeed;kAccelDt;kTurnCos;kTurnSin;kTurnInstant;kHp;kArmor;kPushable;kImmobile;kWeapon;wRange;wAcq;wCd;wDp;wBs;wDamage;wDelivery;wProjStep;wSplashR;wSplashFall;wSplashFriendly;wAimCos;kAir;wTargets;kLayer=[];maxRadius=0;constructor(e){this.map=e.map,this.seed=e.seed>>>0;let t=this.capacity=e.maxUnits??1024;this.unitDefs=e.unitDefs??Ev,this.grid=s0(e.map.size,e.map.cellSize,e.map.walkable);let n=(e,t=1)=>(this.stateArrays.push(e),this.stateStride.push(t),e),r=(e=t)=>new Float64Array(e),i=(e=t)=>new Int32Array(e),a=(e=t)=>new Uint8Array(e),o=(e=t)=>new Float32Array(e);this.alive=n(a()),this.id=n(i()),this.gen=n(i()),this.kind=n(a()),this.team=n(a()),this.px=n(r()),this.pz=n(r()),this.ppx=n(r()),this.ppz=n(r()),this.vx=n(r()),this.vz=n(r()),this.fx=n(r()),this.fz=n(r()),this.pfx=n(r()),this.pfz=n(r()),this.hp=n(o()),this.state=n(a()),this.stateTick=n(i()),this.target=n(i()),this.targetId=n(i()),this.attackStart=n(i()),this.fired=n(a()),this.cooldownReady=n(i()),this.lastShot=n(i()),this.oType=n(a()),this.oTarget=n(i()),this.destX=n(r()),this.destZ=n(r()),this.goalX=n(r()),this.goalZ=n(r()),this.auxX=n(r()),this.auxZ=n(r()),this.auxGX=n(r()),this.auxGZ=n(r()),this.goalCell=n(i()),this.arriveR=n(o()),this.nbc=n(i(t*ay),ay),this.nbcN=n(a()),this.nbcTick=n(i()),this.directOK=n(a()),this.directTick=n(i()),this.chaseOK=n(a()),this.chaseTick=n(i()),this.bestRemain=n(r()),this.stuck=n(i()),this.anchorX=n(r()),this.anchorZ=n(r()),this.forceScan=n(a()),this.kick=n(a()),this.mob=n(a()),this.cmdTick=n(i()),this.owesDelay=n(a()),this.fpState=n(a()),this.fpX=n(r()),this.fpZ=n(r()),this.fpTick=n(i()),this.fpUsed=n(i()),this.fpStuck=n(a()),this.fpFails=n(a()),this.group=n(i()),this.soft=n(o()),this.settle=n(a()),this.returning=n(a()),this.resigned=n(a()),this.jamTick=n(i()),this.swaps=n(a()),this.patience=n(a()),this.calmTick=n(i()),this.qHead=n(a()),this.qLen=n(a());let s=t*ny;this.qGroup=n(i(s),ny),this.qType=n(a(s),ny),this.qTarget=n(i(s),ny),this.qArrive=n(o(s),ny),this.qX=n(r(s),ny),this.qZ=n(r(s),ny),this.qGX=n(r(s),ny),this.qGZ=n(r(s),ny),this.qAX=n(r(s),ny),this.qAZ=n(r(s),ny),this.qAGX=n(r(s),ny),this.qAGZ=n(r(s),ny),this.freeSlots=n(i()),this.deadList=n(i());let c=b2;this.jX=n(r(c),0),this.jZ=n(r(c),0),this.jTX=n(r(c),0),this.jTZ=n(r(c),0),this.jSX=n(r(c),0),this.jSZ=n(r(c),0),this.jTarget=n(i(c),0),this.jTargetId=n(i(c),0),this.jOwner=n(i(c),0),this.jOwnerId=n(i(c),0),this.jKind=n(a(c),0),this.jTeam=n(a(c),0);for(let e of this.stateArrays)this.hashViews.push(e instanceof Uint8Array?e:new Uint32Array(e.buffer));this.pvx=r(),this.pvz=r(),this.nvx=r(),this.nvz=r(),this.wfx=r(),this.wfz=r(),this.wantFace=a(),this.following=a(),this.remainNow=r(),this.finalStep=a(),this.remT=r(),this.softWant=a(),this.jam=a(),this.polite=a(),this.homing=a(),this.offPost=a(),this.gridRes=Math.max(1,Math.ceil(e.map.size/ry)),this.gStart=new Int32Array(this.gridRes*this.gridRes+1),this.gFill=new Int32Array(this.gridRes*this.gridRes),this.wake=new Uint8Array(this.gridRes*this.gridRes),this.gItems=i(),this.gCell=i(),this.sel=i(),this.orgX=r(),this.orgZ=r(),this.slotX=r(),this.slotZ=r(),this.slot2X=r(),this.slot2Z=r(),this.claimX=r(),this.claimZ=r(),this.claimMov=a(),this.inSel=a(),this.candX=r(),this.candZ=r(),this.used=a(),this.taken=a(),this.keyD=r();let l=t*4;this.dqTarget=i(l),this.dqOwner=i(l),this.dqOwnerId=i(l),this.dqKind=a(l),this.dqTeam=a(l),this.dqX=r(l),this.dqZ=r(l),this.dqSX=r(l),this.dqSZ=r(l);{let e=[];for(let t=-16;t<=16;t++)for(let n=-24;n<=24;n++){if(n===0&&t===0)continue;let r=n+t*.5,i=t*.8660254037844386,a=Math.sqrt(r*r+i*i);a<=14&&e.push({x:r,z:i,d:a,n:e.length})}e.sort((e,t)=>e.d-t.d||e.n-t.n),this.latX=Float64Array.from(e,e=>e.x),this.latZ=Float64Array.from(e,e=>e.z),this.latD=Float64Array.from(e,e=>e.d)}let u=this.unitDefs.length;this.kRadius=r(u),this.kSpeed=r(u),this.kAccelDt=r(u),this.kTurnCos=r(u),this.kTurnSin=r(u),this.kTurnInstant=a(u),this.kHp=o(u),this.kArmor=o(u),this.kPushable=a(u),this.kImmobile=a(u),this.kWeapon=a(u),this.wRange=r(u),this.wAcq=r(u),this.wCd=i(u),this.wDp=i(u),this.wBs=i(u),this.wDamage=o(u),this.wDelivery=a(u),this.wProjStep=r(u),this.wSplashR=r(u),this.wSplashFall=r(u),this.wSplashFriendly=a(u),this.wAimCos=r(u),this.kAir=a(u),this.wTargets=a(u);for(let e=0;e<u;e++){let t=this.unitDefs[e];this.kRadius[e]=t.radius,this.kSpeed[e]=t.speed,this.kAccelDt[e]=t.accel===1/0?1/0:t.accel*ty;let n=t.turnRate*ty;t.turnRate===1/0||n>=3.14?this.kTurnInstant[e]=1:(this.kTurnCos[e]=i0(n),this.kTurnSin[e]=r0(n)),this.kHp[e]=t.hp,this.kArmor[e]=t.armor,this.kAir[e]=+(t.layer===Cv.Air),this.kPushable[e]=t.pushable&&!t.immobile?1:0,this.kImmobile[e]=+!!t.immobile,t.radius>this.maxRadius&&(this.maxRadius=t.radius),this.kLayer.push(l0(this.grid,t.radius));let r=t.weapon;r&&(this.kWeapon[e]=1,this.wRange[e]=r.range,this.wAcq[e]=r.acquireBonus,this.wCd[e]=Math.max(1,Math.round(r.cooldown*ey)),this.wDp[e]=Math.max(0,Math.round(r.damagePoint*ey)),this.wBs[e]=Math.max(0,Math.round(r.backswing*ey)),this.wDamage[e]=r.damage,this.wDelivery[e]=r.delivery,this.wProjStep[e]=r.projectileSpeed*ty,this.wSplashR[e]=r.splashRadius,this.wSplashFall[e]=r.splashFalloff,this.wSplashFriendly[e]=+!!r.splashFriendly,this.wAimCos[e]=r.aimCos,this.wTargets[e]=r.targets)}let d=y2;this.events={count:0,dropped:0,type:new Uint8Array(d),unit:new Int32Array(d),unitSlot:new Int32Array(d),other:new Int32Array(d),otherSlot:new Int32Array(d),x0:new Float32Array(d),z0:new Float32Array(d),x1:new Float32Array(d),z1:new Float32Array(d),value:new Float32Array(d)};let f=this;this.view={get tick(){return f.tick},get slotEnd(){return f.slotEnd},get unitCount(){return f.unitCount},alive:this.alive,id:this.id,kind:this.kind,team:this.team,prevX:this.ppx,prevZ:this.ppz,x:this.px,z:this.pz,dirX:this.fx,dirZ:this.fz,prevDirX:this.pfx,prevDirZ:this.pfz,velX:this.vx,velZ:this.vz,hp:this.hp,state:this.state,stateTick:this.stateTick,target:this.target,lastShotTick:this.lastShot,order:this.oType,destX:this.destX,destZ:this.destZ}}step(e){let t=this.tick,n=this.events,r=this.evBase,i=n.count-r;if(i>0&&r>0){let e=n.count;n.type.copyWithin(0,r,e),n.unit.copyWithin(0,r,e),n.unitSlot.copyWithin(0,r,e),n.other.copyWithin(0,r,e),n.otherSlot.copyWithin(0,r,e),n.x0.copyWithin(0,r,e),n.z0.copyWithin(0,r,e),n.x1.copyWithin(0,r,e),n.z1.copyWithin(0,r,e),n.value.copyWithin(0,r,e)}n.count=i>0?i:0,n.dropped=0;for(let e=0;e<this.deadCount;e++){let t=this.deadList[e];this.state[t]=bv.Idle,this.freeSlots[this.freeCount++]=t}if(this.deadCount=0,e)for(let n=0;n<e.length;n++)this.applyCommand(e[n],t);let a=this.slotEnd,{alive:o,px:s,pz:c,ppx:l,ppz:u,fx:d,fz:f,pfx:p,pfz:m}=this;for(let e=0;e<a;e++)o[e]&&(l[e]=s[e],u[e]=c[e],p[e]=d[e],m[e]=f[e]);this.buildGrid(),this.tradeSlots(t),this.fpBudget=o2,this.dqN=0;for(let e=0;e<a;e++)o[e]&&this.think(e,t);this.stepProjectiles(),this.applyDamage(t),this.markAwake();for(let e=0;e<a;e++)o[e]&&this.steer(e);this.integrate();for(let e=0;e<a;e++)o[e]&&this.post(e,t);this.tick=t+1,this.evBase=n.count}spawn(e,t,n,r){let i;if(this.freeCount>0)i=this.freeSlots[--this.freeCount];else if(this.slotEnd<this.capacity)i=this.slotEnd++;else return-1;let a=++this.gen[i]*this.capacity+i;return this.alive[i]=1,this.id[i]=a,this.kind[i]=e,this.team[i]=t,this.px[i]=n,this.pz[i]=r,this.ppx[i]=n,this.ppz[i]=r,this.vx[i]=0,this.vz[i]=0,this.fx[i]=0,this.fz[i]=t===0?1:-1,this.pfx[i]=0,this.pfz[i]=this.fz[i],this.hp[i]=this.kHp[e],this.state[i]=bv.Idle,this.stateTick[i]=this.tick,this.target[i]=-1,this.targetId[i]=-1,this.attackStart[i]=-1,this.fired[i]=0,this.cooldownReady[i]=-1e6,this.lastShot[i]=-1,this.cmdTick[i]=-1e6,this.owesDelay[i]=0,this.fpState[i]=s2,this.fpUsed[i]=-1e6,this.fpStuck[i]=0,this.fpTick[i]=0,this.fpFails[i]=0,this.oType[i]=J.None,this.oTarget[i]=-1,this.destX[i]=n,this.destZ[i]=r,this.goalX[i]=n,this.goalZ[i]=r,this.goalCell[i]=-1,this.directOK[i]=0,this.directTick[i]=0,this.chaseOK[i]=0,this.chaseTick[i]=0,this.bestRemain[i]=1/0,this.stuck[i]=0,this.anchorX[i]=n,this.anchorZ[i]=r,this.forceScan[i]=1,this.kick[i]=0,this.group[i]=0,this.soft[i]=1,this.settle[i]=0,this.returning[i]=0,this.resigned[i]=0,this.patience[i]=0,this.calmTick[i]=0,this.jamTick[i]=-1e5,this.nbcTick[i]=-1e5,this.nbcN[i]=0,this.swaps[i]=0,this.mob[i]=this.kPushable[e]?f2:m2,this.qHead[i]=0,this.qLen[i]=0,this.unitCount++,this.emit(xv.Spawn,i,-1,e),a}slotOf(e){if(e<0)return-1;let t=e%this.capacity;return this.alive[t]&&this.id[t]===e?t:-1}hash(){let e=ht(this.tick,this.slotEnd);e=ht(e,this.unitCount),e=ht(e,this.freeCount),e=ht(e,this.deadCount),e=ht(e,this.projCount),e=ht(e,this.randCounter),e=ht(e,this.nextGroup);let t=this.slotEnd;for(let n=0;n<this.stateArrays.length;n++){let r=this.stateArrays[n],i=this.hashViews[n],a=this.stateStride[n],o=a===0?this.projCount:t*a,s=r instanceof Uint8Array?o:o*(r.BYTES_PER_ELEMENT>>2),c=n+1;for(let e=0;e<s;e++)c=Math.imul(c^i[e],0x9e3779b1)+0x7f4a7c15|0,c^=c>>>15;e=mt(e^c)}return e>>>0}save(){return{buffers:this.stateArrays.map(e=>e.buffer.slice(0)),meta:Int32Array.of(this.tick,this.slotEnd,this.unitCount,this.freeCount,this.deadCount,this.projCount,this.randCounter,this.nextGroup)}}restore(e){for(let t=0;t<this.stateArrays.length;t++){let n=this.stateArrays[t];new Uint8Array(n.buffer).set(new Uint8Array(e.buffers[t]))}let t=e.meta;this.tick=t[0],this.slotEnd=t[1],this.unitCount=t[2],this.freeCount=t[3],this.deadCount=t[4],this.projCount=t[5],this.randCounter=t[6],this.nextGroup=t[7],this.events.count=0,this.evBase=0}applyCommand(e,t){if(e.type===J.Spawn){this.spawn(e.kind??0,e.team??0,e.x??0,e.z??0);return}let n=e.units;if(!n)return;let r=0,i=this.sel;for(let e=0;e<n.length&&r<this.capacity;e++){let a=this.slotOf(n[e]);a>=0&&!this.kImmobile[this.kind[a]]&&(i[r++]=a,this.cmdTick[a]=t)}if(r===0)return;let a=!!e.queue;switch(e.type){case J.Stop:for(let e=0;e<r;e++){let n=i[e];this.qLen[n]=0,this.beginOrder(n,J.None,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(xv.OrderAck,n,-1,J.Stop)}break;case J.Hold:for(let e=0;e<r;e++){let n=i[e];this.giveOrder(n,a,J.Hold,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(xv.OrderAck,n,-1,J.Hold)}break;case J.AttackTarget:{let n=e.target??-1,o=this.slotOf(n);if(o<0)break;for(let e=0;e<r;e++){let r=i[e];r!==o&&(this.giveOrder(r,a,J.AttackTarget,this.px[o],this.pz[o],this.px[o],this.pz[o],0,0,0,0,n,0,0,t),this.emit(xv.OrderAck,r,o,J.AttackTarget))}break}case J.Move:case J.AttackMove:case J.Patrol:{let n=e.x??0,o=e.z??0;for(let e=0;e<r;e++){let t=i[e],n=this.px[t],r=this.pz[t];if(a){let e=this.qLen[t];if(e>0){let i=t*ny+(this.qHead[t]+e-1)%ny,a=this.qType[i];(a===J.Move||a===J.AttackMove)&&(n=this.qX[i],r=this.qZ[i])}else{let e=this.oType[t];(e===J.Move||e===J.AttackMove)&&(n=this.destX[t],r=this.destZ[t])}}this.orgX[e]=n,this.orgZ[e]=r}if(e.type===J.Patrol){this.planGroup(r,n,o,!1);let e=this.planGX,s=this.planGZ,c=this.planArrive;for(let e=0;e<r;e++)this.slot2X[e]=this.slotX[e],this.slot2Z[e]=this.slotZ[e];let l=0,u=0;for(let e=0;e<r;e++)l+=this.orgX[e],u+=this.orgZ[e];this.planGroup(r,l/r,u/r,!0);for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,J.Patrol,this.slot2X[n],this.slot2Z[n],e,s,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,-1,Math.max(c,this.planArrive),0,t);{let t=this.emit(xv.OrderAck,r,-1,J.Patrol);t>=0&&(this.events.x1[t]=e,this.events.z1[t]=s)}}}else{this.planGroup(r,n,o,!1);let s=this.nextGroup++;for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,e.type,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,0,0,0,0,-1,this.planArrive,s,t);{let t=this.emit(xv.OrderAck,r,-1,e.type);t>=0&&(this.events.x1[t]=this.planGX,this.events.z1[t]=this.planGZ)}}}}}}planGroup(e,t,n,r){let i=this.sel,a=this.orgX,o=this.orgZ,s=this.slotX,c=this.slotZ,l=this.kLayer[this.kind[i[0]]],u=0,d=!1;for(let t=0;t<e;t++){let e=this.kind[i[t]];this.kRadius[e]>u&&(u=this.kRadius[e],l=this.kLayer[e]),this.kAir[e]||(d=!0)}let f=l.grid,p=u0(f,t,n),m=l.nearest[p],h=t,g=n;d&&m>=0&&(m!==p||!this.inMap(t,n))&&(h=d0(f,m),g=f0(f,m)),this.planGX=h,this.planGZ=g;let _=0,v=0,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let t=0;t<e;t++){let e=a[t],n=o[t];_+=e,v+=n,e<y&&(y=e),e>b&&(b=e),n<x&&(x=n),n>S&&(S=n)}_/=e,v/=e;let C=0;for(let t=0;t<e;t++){let e=a[t]-_,n=o[t]-v,r=e*e+n*n;r>C&&(C=r)}let w=2*u+py,T=w*Math.sqrt(.2757*e),E=T*1.7+2,D=r||C<=E*E&&!(h>=y&&h<=b&&g>=x&&g<=S),O=this.claimX,k=this.claimZ,A=this.claimMov,j=r?0:this.collectClaims(e,h,g,w*Math.sqrt(.2757*(e+this.unitCount))+2*w+E,d),M=.81*w*w;if(e===1&&!r){let e=!0;for(let t=0;t<j;t++){let n=O[t]-h,r=k[t]-g;if(n*n+r*r<M){e=!1;break}}if(e){s[0]=h,c[0]=g,this.planArrive=1;return}D=!1}if(D){for(let t=0;t<e&&D;t++){let e=h+a[t]-_,n=g+o[t]-v;if(!this.inMap(e,n)||d&&!h0(f,h,g,e,n,l.radius+.01)){D=!1;break}for(let t=0;t<j;t++){if(!A[t])continue;let r=O[t]-e,i=k[t]-n;if(r*r+i*i<M){D=!1;break}}s[t]=e,c[t]=n}if(D){this.planArrive=1.5;return}}let N=this.candX,P=this.candZ,F=this.used,I=this.taken,L=this.keyD,R=0;for(let t=0;t<x2&&R<e;t++){let e=h+S2[t]*w,n=g+C2[t]*w;if(!this.inMap(e,n)||d&&!h0(f,h,g,e,n,l.radius+.01))continue;let r=!0;for(let t=0;t<j;t++){let i=O[t]-e,a=k[t]-n;if(i*i+a*a<M){r=!1;break}}r&&(N[R]=e,P[R]=n,F[R]=0,R++)}for(let t=0;t<e;t++){let e=a[t]-h,n=o[t]-g;L[t]=e*e+n*n,I[t]=0}for(let t=0;t<e;t++){let t=-1,n=-1;for(let r=0;r<e;r++)!I[r]&&L[r]>n&&(n=L[r],t=r);I[t]=1;let r=-1,i=1/0,l=a[t],u=o[t];for(let e=0;e<R;e++){if(F[e])continue;let t=N[e]-l,n=P[e]-u,a=t*t+n*n;a<i&&(i=a,r=e)}r>=0?(F[r]=1,s[t]=N[r],c[t]=P[r]):(s[t]=h,c[t]=g)}this.planArrive=1.2+.4*T}collectClaims(e,t,n,r,i){let a=this.sel,o=this.inSel,s=this.oType,c=this.team[a[0]],l=r*r;for(let t=0;t<e;t++)o[a[t]]=1;let u=0;for(let e=0,r=this.slotEnd;e<r;e++){if(!this.alive[e]||o[e]||this.team[e]!==c||this.kAir[this.kind[e]]===1===i)continue;let r=s[e],a,d,f=0;if(r===J.None||r===J.Hold)a=this.anchorX[e],d=this.anchorZ[e];else if((r===J.Move||r===J.AttackMove)&&this.qLen[e]===0)a=this.destX[e],d=this.destZ[e],f=1;else continue;let p=a-t,m=d-n;p*p+m*m>l||(this.claimX[u]=a,this.claimZ[u]=d,this.claimMov[u]=f,u++)}for(let t=0;t<e;t++)o[a[t]]=0;return u}inMap(e,t){let n=this.grid.half;return e>-n&&e<n&&t>-n&&t<n}tradeSlots(e){let t=this.slotEnd,{alive:n,oType:r,group:i,kind:a,px:o,pz:s,destX:c,destZ:l,nbIdx:u}=this;for(let d=e%3;d<t;d+=3){if(!n[d])continue;let t=r[d],f=i[d];if(t===J.None){if(f===0||this.settle[d]===0||this.attackStart[d]>=0||this.swaps[d]>=yy)continue;let e=this.gather(d,by);for(let t=0;t<e;t++){let e=u[t];if(i[e]!==f||a[e]!==a[d]||r[e]!==J.None||this.mob[e]===m2||this.attackStart[e]>=0||this.swaps[e]>=yy)continue;let n=o[d],c=s[d],l=o[e],p=s[e],m=this.anchorX[d],h=this.anchorZ[d],g=this.anchorX[e],_=this.anchorZ[e],v=(m-n)*(m-n)+(h-c)*(h-c)+(g-l)*(g-l)+(_-p)*(_-p);if((g-n)*(g-n)+(_-c)*(_-c)+(m-l)*(m-l)+(h-p)*(h-p)<v*.92-.02){if(this.anchorX[d]=g,this.anchorZ[d]=_,this.anchorX[e]=m,this.anchorZ[e]=h,this.returning[d]=0,this.returning[e]=0,this.swaps[d]++,this.swaps[e]++,this.swaps[d]>=yy)break;this.settle[e]===0&&(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.calmTick[d])}}continue}if(f===0||t!==J.Move&&t!==J.AttackMove)continue;let p=this.gather(d,by);for(let n=0;n<p;n++){let p=u[n];if(a[p]!==a[d])continue;if(i[p]!==f){if(r[p]!==t||this.team[p]!==this.team[d]||this.qLen[d]!==0||this.qLen[p]!==0)continue;let e=this.goalX[p]-this.goalX[d],n=this.goalZ[p]-this.goalZ[d];if(e*e+n*n>4)continue}let m=o[d],h=s[d],g=o[p],_=s[p],v=c[d],y=l[d],b=(v-m)*(v-m)+(y-h)*(y-h);if(r[p]===t){let e=c[p],t=l[p],n=b+(e-g)*(e-g)+(t-_)*(t-_);(e-m)*(e-m)+(t-h)*(t-h)+(v-g)*(v-g)+(y-_)*(y-_)<n*.92-.02&&(c[d]=e,l[d]=t,c[p]=v,l[p]=y,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.directTick[p]=0,this.bestRemain[p]=1/0,this.stuck[p]=0)}else if(r[p]===J.None&&this.mob[p]===f2&&this.attackStart[p]<0&&this.qLen[p]===0&&!this.resigned[p]){let n=this.anchorX[p],r=this.anchorZ[p];(n-m)*(n-m)+(r-h)*(r-h)+(v-g)*(v-g)+(y-_)*(y-_)<b*.92-.02&&(c[d]=n,l[d]=r,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.beginOrder(p,t,v,y,this.goalX[d],this.goalZ[d],0,0,0,0,-1,this.arriveR[d],f,e))}}}}giveOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=this.oType[e];if(t&&h!==J.None&&h!==J.Hold){let t=this.qLen[e];if(t>=ny)return;let m=e*ny+(this.qHead[e]+t)%ny;this.qType[m]=n,this.qTarget[m]=d,this.qArrive[m]=f,this.qGroup[m]=p,this.qX[m]=r,this.qZ[m]=i,this.qGX[m]=a,this.qGZ[m]=o,this.qAX[m]=s,this.qAZ[m]=c,this.qAGX[m]=l,this.qAGZ[m]=u,this.qLen[e]=t+1}else this.qLen[e]=0,this.beginOrder(e,n,r,i,a,o,s,c,l,u,d,f,p,m)}beginOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p){this.attackStart[e]=-1,this.fired[e]=0;let m=this.kind[e],h=this.lastShot[e]>=0?this.lastShot[e]-this.wDp[m]+this.wCd[m]:-1e6;this.cooldownReady[e]>h&&(this.cooldownReady[e]=h),this.oType[e]=t,this.oTarget[e]=u,this.group[e]=f,this.destX[e]=n,this.destZ[e]=r,this.goalX[e]=i,this.goalZ[e]=a,this.auxX[e]=o,this.auxZ[e]=s,this.auxGX[e]=c,this.auxGZ[e]=l,this.arriveR[e]=d,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[u0(this.grid,i,a)],this.directTick[e]=0,this.chaseTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.forceScan[e]=1,this.kick[e]=1,this.settle[e]=0,this.returning[e]=0,this.resigned[e]=0,this.jamTick[e]=-1e5,this.swaps[e]=0,this.target[e]=-1,this.targetId[e]=-1,t===J.None||t===J.Hold?(this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.setState(e,bv.Idle,p)):this.setState(e,bv.Moving,p)}finishOrder(e,t){if(this.oType[e]===J.Patrol){let t=this.destX[e],n=this.destZ[e],r=this.goalX[e],i=this.goalZ[e];this.destX[e]=this.auxX[e],this.destZ[e]=this.auxZ[e],this.goalX[e]=this.auxGX[e],this.goalZ[e]=this.auxGZ[e],this.auxX[e]=t,this.auxZ[e]=n,this.auxGX[e]=r,this.auxGZ[e]=i,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[u0(this.grid,this.goalX[e],this.goalZ[e])],this.directTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1;return}let n=this.qLen[e];if(n>0){let r=e*ny+this.qHead[e];this.qHead[e]=(this.qHead[e]+1)%ny,this.qLen[e]=n-1,this.beginOrder(e,this.qType[r],this.qX[r],this.qZ[r],this.qGX[r],this.qGZ[r],this.qAX[r],this.qAZ[r],this.qAGX[r],this.qAGZ[r],this.qTarget[r],this.qArrive[r],this.qGroup[r],t)}else this.oType[e]=J.None,this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.forceScan[e]=1,this.setState(e,bv.Idle,t)}setState(e,t,n){this.state[e]!==t&&(this.state[e]=t,this.stateTick[e]=n)}emit(e,t,n,r){let i=this.events,a=i.count;if(a>=y2)return i.dropped++,-1;let o=n>=0?n:t;return i.type[a]=e,i.unit[a]=this.id[t],i.unitSlot[a]=t,i.other[a]=n>=0?this.id[n]:-1,i.otherSlot[a]=n,i.x0[a]=this.px[t],i.z0[a]=this.pz[t],i.x1[a]=this.px[o],i.z1[a]=this.pz[o],i.value[a]=r,i.count=a+1,a}think(e,t){let n=this.mob[e];this.decide(e,t),this.mob[e]===p2?(this.kick[e]||n!==p2)&&(this.vx[e]=this.pvx[e],this.vz[e]=this.pvz[e]):n===p2&&(this.vx[e]=0,this.vz[e]=0),this.kick[e]=0}decide(e,t){let n=this.kind[e];this.pvx[e]=0,this.pvz[e]=0,this.wantFace[e]=0,this.following[e]=0,this.finalStep[e]=0,this.remT[e]=1/0,this.polite[e]=0,this.homing[e]=0,this.offPost[e]=0;let r=this.target[e];if(r>=0&&(!this.alive[r]||this.id[r]!==this.targetId[e])&&(r=-1,this.target[e]=-1,this.targetId[e]=-1,this.forceScan[e]=1),this.attackStart[e]>=0){let i=t-this.attackStart[e];if(this.fired[e]||(r<0?this.attackStart[e]=-1:i>=this.wDp[n]&&this.fire(e,r,t)),this.fired[e]&&i>=this.wDp[n]+this.wBs[n]&&(this.attackStart[e]=-1,this.fired[e]=0),this.attackStart[e]>=0){this.mob[e]=m2,this.setState(e,this.fired[e]?bv.Backswing:bv.Windup,t),r>=0&&this.faceUnit(e,r);return}}let i=this.kWeapon[n]===1;switch(this.oType[e]){case J.Move:this.follow(e,t);return;case J.AttackMove:case J.Patrol:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,g2))return;if(this.follow(e,t),i&&this.following[e]){let n=Math.sqrt(this.pvx[e]*this.pvx[e]+this.pvz[e]*this.pvz[e]);n>1e-6&&(this.scr[n2]=this.pvx[e]/n,this.scr[r2]=this.pvz[e]/n,this.fireSpot(e,t,0,1)&&(this.following[e]=0,this.finalStep[e]=0))}return;case J.AttackTarget:{let r=this.slotOf(this.oTarget[e]);if(r<0||!i||!(this.wTargets[n]&1<<this.kAir[this.kind[r]])){this.finishOrder(e,t),this.standIdle(e,n);return}this.target[e]!==r&&(this.target[e]=r,this.targetId[e]=this.id[r],this.chaseTick[e]=0),this.engage(e,r,t,_2)||this.standIdle(e,n);return}case J.Hold:if(this.mob[e]=m2,i&&(r=this.acquire(e,r,t,0))>=0&&this.engage(e,r,t,h2))return;this.setState(e,bv.Idle,t);return;default:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,v2)){this.returning[e]=0,this.mob[e]===p2&&this.unsettle(e,t);return}if(this.settle[e]>0&&(this.offPost[e]=1,this.goHome(e,n,t)))return;this.standIdle(e,n)}}unsettle(e,t){this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=t-30,this.resigned[e]=0}goHome(e,t,n){let r=this.anchorX[e]-this.px[e],i=this.anchorZ[e]-this.pz[e],a=r*r+i*i;if(a<=my*my)return this.settle[e]=0,this.returning[e]=0,!1;let o=this.kSpeed[t];if(o<=0)return this.settle[e]=0,!1;if(!this.returning[e]){if(n-this.calmTick[e]<30||(n+e)%8!=0)return!1;let r=this.occupant(e);if(r>=0){if(this.team[r]===this.team[e]&&this.kind[r]===t&&this.oType[r]===J.None&&this.mob[r]===f2&&!this.returning[r]){let t=this.anchorX[r]-this.px[r],i=this.anchorZ[r]-this.pz[r];if(t*t+i*i>.06&&this.swaps[e]<yy&&this.swaps[r]<yy){this.swaps[e]++,this.swaps[r]++;let t=this.anchorX[r],i=this.anchorZ[r];return this.anchorX[r]=this.anchorX[e],this.anchorZ[r]=this.anchorZ[e],this.settle[r]=1,this.patience[r]=30,this.resigned[r]=0,this.calmTick[r]=n-30,this.anchorX[e]=t,this.anchorZ[e]=i,this.settle[e]=3,this.patience[e]=30,this.resigned[e]=0,!1}}return this.oType[r]===J.None&&!this.returning[r]&&(this.settle[r]===0||this.team[r]!==this.team[e])?this.stayPut(e):--this.patience[e]===0&&this.resign(e),!1}if(m0[0]=this.px[e],m0[1]=this.pz[e],m0[2]=this.anchorX[e],m0[3]=this.anchorZ[e],m0[4]=this.kLayer[t].rCheck,!this.kAir[t]&&!g0(this.kLayer[t].grid))return this.stayPut(e),!1;this.returning[e]=1,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1}let s=Math.sqrt(a);return s<=o*ty?(this.pvx[e]=r*ey,this.pvz[e]=i*ey):(this.pvx[e]=r/s*o,this.pvz[e]=i/s*o),this.remT[e]=s/o,this.remainNow[e]=s,this.mob[e]=p2,this.polite[e]=1,this.homing[e]=1,this.setState(e,bv.Moving,n),!0}resign(e){this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}stayPut(e){this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}claimed(e,t,n){let r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=this.team[e],o=this.grid.half,s=this.gridRes,c=1/ry,l=Math.floor((t-3+o)*c),u=Math.floor((t+3+o)*c),d=Math.floor((n-3+o)*c),f=Math.floor((n+3+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let o=d;o<=f;o++)for(let c=l;c<=u;c++){let l=o*s+c;for(let o=this.gStart[l],s=this.gStart[l+1];o<s;o++){let s=this.gItems[o];if(s===e||!this.alive[s]||this.team[s]!==a||this.oType[s]!==J.None||this.kAir[this.kind[s]]!==i)continue;let c=this.anchorX[s]-t,l=this.anchorZ[s]-n,u=(r+this.kRadius[this.kind[s]])*.9;if(c*c+l*l<u*u)return!0}}return!1}occupant(e){let t=this.anchorX[e],n=this.anchorZ[e],r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=r+this.maxRadius,o=this.grid.half,s=this.gridRes,c=1/ry,l=Math.floor((t-a+o)*c),u=Math.floor((t+a+o)*c),d=Math.floor((n-a+o)*c),f=Math.floor((n+a+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let a=d;a<=f;a++)for(let o=l;o<=u;o++){let c=a*s+o;for(let a=this.gStart[c],o=this.gStart[c+1];a<o;a++){let o=this.gItems[a];if(o===e||!this.alive[o]||this.kAir[this.kind[o]]!==i||this.team[o]===this.team[e]&&this.oType[o]===J.None&&this.settle[o]>0&&!this.returning[o]&&this.attackStart[o]<0)continue;let s=this.px[o]-t,c=this.pz[o]-n,l=(r+this.kRadius[this.kind[o]])*.9;if(s*s+c*c<l*l)return o}}return-1}standIdle(e,t){this.mob[e]=this.kPushable[t]?f2:m2}faceUnit(e,t){let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e],i=Math.sqrt(n*n+r*r);i>1e-6&&(this.wfx[e]=n/i,this.wfz[e]=r/i,this.wantFace[e]=1)}acquire(e,t,n,r){let i=this.kind[e],a=r?this.wRange[i]+this.wAcq[i]:this.wRange[i],o=this.kRadius[i],s=1/0;if(t>=0){if(this.team[t]===this.team[e])t=-1;else{let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e];if((s=Math.sqrt(n*n+r*r)-o-this.kRadius[this.kind[t]])<=this.wRange[i]+.3)return t;s>a+1.5&&(t=-1,s=1/0)}}if(this.forceScan[e]||(n+e)%hy===0){this.forceScan[e]=0;let n=this.scanEnemy(e,r);n>=0&&(t=n)}return t!==this.target[e]&&(this.target[e]=t,this.targetId[e]=t>=0?this.id[t]:-1,this.chaseTick[e]=0),t}scanEnemy(e,t){let n=t?this.wRange[this.kind[e]]+this.wAcq[this.kind[e]]:this.wRange[this.kind[e]],r=this.px[e],i=this.pz[e],a=this.team[e],o=this.kRadius[this.kind[e]],s=n+o+this.maxRadius,c=this.grid.half,l=this.gridRes,u=1/ry,d=Math.floor((r-s+c)*u),f=Math.floor((r+s+c)*u),p=Math.floor((i-s+c)*u),m=Math.floor((i+s+c)*u);d<0&&(d=0),p<0&&(p=0),f>=l&&(f=l-1),m>=l&&(m=l-1);let h=-1,g=n,{gStart:_,gItems:v,alive:y,px:b,pz:x,kRadius:S,kind:C,kAir:w}=this,T=this.wTargets[this.kind[e]];for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*l+t;for(let e=_[n],t=_[n+1];e<t;e++){let t=v[e];if(this.team[t]===a||!y[t]||!(T&1<<w[C[t]]))continue;let n=b[t]-r,s=x[t]-i,c=Math.sqrt(n*n+s*s)-o-S[C[t]];c<g&&(g=c,h=t)}}return h}engage(e,t,n,r){let i=this.kind[e],a=this.px[t]-this.px[e],o=this.pz[t]-this.pz[e],s=Math.sqrt(a*a+o*o),c=this.state[e],l=c===bv.Aiming||c===bv.Windup||c===bv.Backswing;if(s<=this.wRange[i]+this.kRadius[i]+this.kRadius[this.kind[t]]+(l?.3:0)){this.mob[e]=m2;let r=s>1e-6?a/s:this.fx[e],c=s>1e-6?o/s:this.fz[e];this.wfx[e]=r,this.wfz[e]=c,this.wantFace[e]=1;let l=this.wAimCos[i],u=n>=this.cooldownReady[e]&&(l<=-1||this.fx[e]*r+this.fz[e]*c>=l),d=0;return u&&(n-this.cooldownReady[e]>=this.wCd[i]?n-this.cmdTick[e]>2?(d=ht(this.seed,this.id[e])%u2,this.owesDelay[e]=0):this.owesDelay[e]=1:this.owesDelay[e]&&this.cmdTick[e]<=this.lastShot[e]&&(d=ht(this.seed,this.id[e])%u2,this.owesDelay[e]=0)),d>0?(this.cooldownReady[e]=n+d,this.setState(e,bv.Aiming,n)):u?(this.attackStart[e]=n,this.fired[e]=0,l<=-1&&(this.fx[e]=r,this.fz[e]=c),this.setState(e,bv.Windup,n),this.emit(xv.AttackStart,e,t,0),this.wDp[i]===0&&this.fire(e,t,n)):this.setState(e,bv.Aiming,n),!0}if(r===h2)return!1;if(r===v2){let t=this.px[e]-this.anchorX[e],n=this.pz[e]-this.anchorZ[e];if(t*t+n*n>36)return!1}let u=this.kSpeed[i];if(u<=0)return!1;if(r!==_2&&(this.scr[n2]=a/s,this.scr[r2]=o/s,this.fireSpot(e,n,+(r===v2),0)))return!0;if(n>=this.chaseTick[e]&&(m0[0]=this.px[e],m0[1]=this.pz[e],m0[2]=this.px[t],m0[3]=this.pz[t],m0[4]=this.kLayer[i].rCheck,this.chaseOK[e]=this.kAir[i]||g0(this.kLayer[i].grid)?1:0,this.chaseTick[e]=n+6),this.chaseOK[e])this.pvx[e]=a/s*u,this.pvz[e]=o/s*u;else{if(r!==_2)return!1;let a=this.kLayer[i],o=a.nearest[p0(this.grid,this.px,this.pz,t)];if(this.scr[Ey]=this.px[t],this.scr[e2]=this.pz[t],o<0||!this.steerField(e,a,o,n))return!1;let s=this.scr[Cy]-this.px[e],c=this.scr[wy]-this.pz[e],l=Math.sqrt(s*s+c*c);if(l<1e-6)return!1;this.pvx[e]=s/l*u,this.pvz[e]=c/l*u}return this.mob[e]=p2,this.setState(e,bv.Moving,n),!0}fireSpot(e,t,n,r){let i=this.kSpeed[this.kind[e]];this.fpUsed[e]!==t-1&&(this.fpState[e]=s2,this.fpStuck[e]=0,this.fpFails[e]=0),this.fpUsed[e]=t;let a=this.vx[e]*this.vx[e]+this.vz[e]*this.vz[e]<.1225*i*i,o=this.fpState[e];if(o===l2?t>=this.fpTick[e]&&(o=this.seekSpot(e,t,n)):o===s2&&(a?++this.fpStuck[e]>8&&(this.fpStuck[e]=0,!r||this.lineAhead(e,t))&&(o=this.seekSpot(e,t,n)):this.fpStuck[e]=0),o===c2){let n=this.fpX[e]-this.px[e],r=this.fpZ[e]-this.pz[e],s=Math.sqrt(n*n+r*r);if(a||(this.fpStuck[e]=0),s<=my||a&&++this.fpStuck[e]>14)o=l2,this.fpState[e]=l2,this.fpTick[e]=t+(s<=my?a2:90),this.forceScan[e]=1,this.fpStuck[e]=0;else return s<=i*ty?(this.pvx[e]=n*ey,this.pvz[e]=r*ey):(this.pvx[e]=n/s*i,this.pvz[e]=r/s*i),this.remT[e]=s/i,this.mob[e]=p2,this.setState(e,bv.Moving,t),!0}return o===l2&&(this.pvx[e]=0,this.pvz[e]=0,this.mob[e]=m2,this.wfx[e]=this.scr[n2],this.wfz[e]=this.scr[r2],this.wantFace[e]=1,this.setState(e,bv.Idle,t),!0)}wakeReserves(e,t){let n=this.px[e],r=this.pz[e],i=this.grid.half,a=this.gridRes,o=1/ry,s=Math.floor((n-i2+i)*o),c=Math.floor((n+i2+i)*o),l=Math.floor((r-i2+i)*o),u=Math.floor((r+i2+i)*o);s<0&&(s=0),l<0&&(l=0),c>=a&&(c=a-1),u>=a&&(u=a-1);let{gStart:d,gItems:f,fpState:p,fpTick:m,fpFails:h}=this;for(let e=l;e<=u;e++)for(let n=s;n<=c;n++){let r=e*a+n;for(let e=d[r],n=d[r+1];e<n;e++){let n=f[e];if(p[n]!==l2)continue;let r=t+2+(n&7);m[n]>r&&(m[n]=r),h[n]=0}}}lineAhead(e,t){let n=this.gather(e,by),r=this.team[e],i=this.nbIdx;for(let e=0;e<n;e++){let n=i[e];if(this.team[n]!==r)continue;let a=this.state[n];if(a===bv.Aiming||a===bv.Windup||a===bv.Backswing||this.fpState[n]!==s2&&this.fpUsed[n]>=t-1)return!0}return!1}seekSpot(e,t,n){if(this.fpStuck[e]=0,this.fpState[e]=l2,this.fpBudget<=0)return this.fpTick[e]=t+1,l2;this.fpBudget--;let r=this.fpFails[e];this.fpTick[e]=t+a2*(r<3?r+1:4),r<3&&(this.fpFails[e]=r+1);let i=this.kind[e],a=this.kRadius[i],o=this.team[e],s=this.kAir[i],c=this.wTargets[i],l=this.px[e],u=this.pz[e],d=this.wRange[i],{gStart:f,gItems:p,alive:m,px:h,pz:g,kRadius:_,kind:v,kAir:y,fpEn:b,fpAl:x,mob:S,latX:C,latZ:w,latD:T,fpX:E,fpZ:D}=this,O=this.grid.half,k=this.gridRes,A=1/ry,j=i2+d+a+this.maxRadius,M=Math.floor((l-j+O)*A),N=Math.floor((l+j+O)*A),P=Math.floor((u-j+O)*A),F=Math.floor((u+j+O)*A);M<0&&(M=0),P<0&&(P=0),N>=k&&(N=k-1),F>=k&&(F=k-1);let I=i2+a+this.maxRadius+.1,L=this.scr[n2],R=this.scr[r2],z=0,B=0,ee=!1;for(let n=P;n<=F;n++)for(let r=M;r<=N;r++){let i=n*k+r;for(let n=f[i],r=f[i+1];n<r;n++){let r=p[n];if(r===e||!m[r])continue;let i=this.team[r]===o;if(!i&&c&1<<y[v[r]]&&z<b.length&&(b[z++]=r),y[v[r]]!==s)continue;let d=this.fpState[r]===c2&&this.fpUsed[r]>=t-1;if(i&&S[r]===p2&&!d)continue;let f=(d?E[r]:h[r])-l,C=(d?D[r]:g[r])-u;if(!(f*f+C*C>=I*I)&&(B<x.length&&(x[B++]=d?-1-r:r),i&&!d)){let e=f*L+C*R,t=f*R-C*L,n=a+_[v[r]]+.1;e>0&&e<2&&t<n&&t>-n&&(ee=!0)}}}let te=ee?l2:s2;if(z===0)return this.fpState[e]=te,te;let V=1/0;for(let e=0;e<z;e++){let t=b[e],n=h[t]-l,r=g[t]-u,i=Math.sqrt(n*n+r*r)-(d+a+_[v[t]]-.3);i<V&&(V=i)}let ne=this.kLayer[i],re=2*a+py,H=E[e],U=D[e];for(let t=0,r=C.length;t<r;t++){let r=T[t]*re;if(r>i2)break;if(r<V)continue;let i=l+C[t]*re,o=u+w[t]*re,c=!1,f=!0;for(let e=0;e<z;e++){let t=b[e],n=h[t]-i,r=g[t]-o,s=n*n+r*r,l=a+_[v[t]];if(s<(l+1)*(l+1)){f=!1;break}let u=d+l-.3;s<=u*u&&(c=!0)}if(!c||!f)continue;let p=(i-l)/r,m=(o-u)/r;for(let e=0;e<B;e++){let t=x[e],n=t<0?-1-t:t,s=(t<0?E[n]:h[n])-l,c=(t<0?D[n]:g[n])-u,d=a+_[v[n]],y=s-(i-l),b=c-(o-u);if(y*y+b*b<(d+.04)*(d+.04)){f=!1;break}let S=s*p+c*m,C=s*m-c*p;if(S>0&&S<r&&C<d-.3&&C>.3-d){f=!1;break}}if(f){if(n){let t=i-this.anchorX[e],n=o-this.anchorZ[e];if(t*t+n*n>36)continue}if(E[e]=i,D[e]=o,!s){if(!this.inMap(i,o)||!ne.nav[p0(ne.grid,E,D,e)]||(m0[0]=l,m0[1]=u,m0[2]=i,m0[3]=o,m0[4]=ne.rCheck,!g0(ne.grid)))continue}else if(!this.inMap(i,o))continue;return this.fpState[e]=c2,this.fpFails[e]=0,c2}}return E[e]=H,D[e]=U,this.fpState[e]=te,te}fire(e,t,n){let r=this.kind[e];this.fired[e]=1,this.cooldownReady[e]=this.attackStart[e]+this.wCd[r],this.lastShot[e]=n;let i=this.wDelivery[r]===Sv.Hitscan;if(this.emit(xv.Shot,e,t,+!i),i){let n=this.queueDamage(t,e,this.id[e],r,this.team[e]);n>=0&&(this.dqX[n]=this.px[t],this.dqZ[n]=this.pz[t],this.dqSX[n]=this.px[e],this.dqSZ[n]=this.pz[e])}else if(this.projCount<b2){let n=this.projCount++;this.jX[n]=this.px[e],this.jZ[n]=this.pz[e],this.jTX[n]=this.px[t],this.jTZ[n]=this.pz[t],this.jSX[n]=this.px[e],this.jSZ[n]=this.pz[e],this.jTarget[n]=t,this.jTargetId[n]=this.id[t],this.jOwner[n]=e,this.jOwnerId[n]=this.id[e],this.jKind[n]=r,this.jTeam[n]=this.team[e]}}queueDamage(e,t,n,r,i){let a=this.dqN;return a>=this.dqTarget.length?-1:(this.dqTarget[a]=e,this.dqOwner[a]=t,this.dqOwnerId[a]=n,this.dqKind[a]=r,this.dqTeam[a]=i,this.dqN=a+1,a)}stepProjectiles(){for(let e=0;e<this.projCount;e++){let t=this.jTarget[e];t>=0&&this.alive[t]&&this.id[t]===this.jTargetId[e]?(this.jTX[e]=this.px[t],this.jTZ[e]=this.pz[t]):t=-1;let n=this.jTX[e]-this.jX[e],r=this.jTZ[e]-this.jZ[e],i=Math.sqrt(n*n+r*r),a=this.wProjStep[this.jKind[e]];if(i<=a||a<=0){let n=this.queueDamage(t,this.jOwner[e],this.jOwnerId[e],this.jKind[e],this.jTeam[e]);n>=0&&(this.dqX[n]=this.jTX[e],this.dqZ[n]=this.jTZ[e],this.dqSX[n]=this.jSX[e],this.dqSZ[n]=this.jSZ[e]);let r=--this.projCount;e!==r&&(this.jX[e]=this.jX[r],this.jZ[e]=this.jZ[r],this.jTX[e]=this.jTX[r],this.jTZ[e]=this.jTZ[r],this.jSX[e]=this.jSX[r],this.jSZ[e]=this.jSZ[r],this.jTarget[e]=this.jTarget[r],this.jTargetId[e]=this.jTargetId[r],this.jOwner[e]=this.jOwner[r],this.jOwnerId[e]=this.jOwnerId[r],this.jKind[e]=this.jKind[r],this.jTeam[e]=this.jTeam[r]),e--}else this.jX[e]+=n/i*a,this.jZ[e]+=r/i*a}}applyDamage(e){for(let t=0;t<this.dqN;t++){let n=this.dqKind[t],r=this.wDamage[n],i=this.wSplashR[n],a=this.dqOwner[t];if(a>=0&&this.id[a]!==this.dqOwnerId[t]&&(a=-1),i<=0){let n=this.dqTarget[t];n>=0&&this.alive[n]&&(this.scr[t2]=r,this.hurt(n,t,a,e));continue}let o=this.dqX[t],s=this.dqZ[t],c=this.grid.half,l=this.gridRes,u=1/ry,d=i+this.maxRadius+.2,f=Math.floor((o-d+c)*u),p=Math.floor((o+d+c)*u),m=Math.floor((s-d+c)*u),h=Math.floor((s+d+c)*u);f<0&&(f=0),m<0&&(m=0),p>=l&&(p=l-1),h>=l&&(h=l-1);let g=this.wSplashFriendly[n]===1,_=this.wSplashFall[n],v=this.dqTeam[t];for(let n=m;n<=h;n++)for(let c=f;c<=p;c++){let u=n*l+c;for(let n=this.gStart[u],c=this.gStart[u+1];n<c;n++){let c=this.gItems[n];if(!this.alive[c]||!g&&this.team[c]===v)continue;let l=this.px[c]-o,u=this.pz[c]-s,d=Math.sqrt(l*l+u*u)-this.kRadius[this.kind[c]];d>i||(d<0&&(d=0),this.scr[t2]=r*(1-(1-_)*d/i),this.hurt(c,t,a,e))}}}this.dqN=0}hurt(e,t,n,r){let i=this.scr[t2]-this.kArmor[this.kind[e]];i<.5&&(i=.5);let a=this.hp[e]-i;this.hp[e]=a>0?a:0;let o=this.emit(xv.Hit,e,n,0);if(o>=0){let n=this.events;n.x0[o]=this.dqSX[t],n.z0[o]=this.dqSZ[t],n.x1[o]=this.px[e],n.z1[o]=this.pz[e],n.value[o]=i}if(a<=0){this.alive[e]=0,this.state[e]=bv.Dead,this.stateTick[e]=r,this.vx[e]=0,this.vz[e]=0,this.unitCount--,this.deadList[this.deadCount++]=e,this.wakeReserves(e,r);let t=this.emit(xv.Death,e,n,0);if(t>=0){let n=this.events;n.x0[t]=this.px[e],n.z0[t]=this.pz[e],n.x1[t]=this.fx[e],n.z1[t]=this.fz[e]}}}follow(e,t){let n=this.kind[e],r=this.kSpeed[n],i=this.px[e],a=this.pz[e],o=this.destX[e]-i,s=this.destZ[e]-a,c=Math.sqrt(o*o+s*s);if(this.mob[e]=p2,this.following[e]=1,this.setState(e,bv.Moving,t),c<=my||r<=0){this.remainNow[e]=0;return}let l=this.kLayer[n],u,d,f,p;if(t>=this.directTick[e]){m0[0]=i,m0[1]=a,m0[2]=this.destX[e],m0[3]=this.destZ[e],m0[4]=l.rCheck;let r=this.kAir[n]===1||g0(l.grid);this.directOK[e]=+!!r,this.directTick[e]=t+(r?8:4)}if(this.directOK[e])u=o,d=s,f=c,p=!0,this.remainNow[e]=c,this.remT[e]=c/r;else{let n=this.goalCell[e];if(this.scr[Ey]=this.goalX[e],this.scr[e2]=this.goalZ[e],n<0||!this.steerField(e,l,n,t)){this.destX[e]=i,this.destZ[e]=a,this.remainNow[e]=0;return}u=this.scr[Cy]-i,d=this.scr[wy]-a,f=Math.sqrt(u*u+d*d),p=!1;let r=this.destX[e]-this.goalX[e],o=this.destZ[e]-this.goalZ[e];if(this.remainNow[e]=this.scr[Ty]+Math.sqrt(r*r+o*o),f<1e-6)return}let m=r*ty;p&&f<=m?(this.pvx[e]=u*ey,this.pvz[e]=d*ey,this.finalStep[e]=1):!p&&f<=m?(this.pvx[e]=u*ey,this.pvz[e]=d*ey):(this.pvx[e]=u/f*r,this.pvz[e]=d/f*r)}steerField(e,t,n,r){let i=t.grid,a=this.px[e],o=this.pz[e],s=this.scr[Ey],c=this.scr[e2],l=t.nearest[p0(i,this.px,this.pz,e)];if(l<0)return!1;let u=w0(t,n,r);if(!C0(t,u,l))return!1;let d=u.parent[l];if(d===n)this.scr[Cy]=s,this.scr[wy]=c;else{this.scr[Cy]=d0(i,d),this.scr[wy]=f0(i,d);let e=this.scr[Cy]-a,r=this.scr[wy]-o;if(e*e+r*r<16){let e=u.parent[d],r=e===n?s:d0(i,e),l=e===n?c:f0(i,e);m0[0]=a,m0[1]=o,m0[2]=r,m0[3]=l,m0[4]=t.rCheck,g0(i)&&(d=e,this.scr[Cy]=r,this.scr[wy]=l)}}let f=this.scr[Cy]-a,p=this.scr[wy]-o;return this.scr[Ty]=u.g[d]*i.cs+Math.sqrt(f*f+p*p),!0}buildGrid(){let e=this.gridRes,t=this.grid.half,n=1/ry,{gStart:r,gFill:i,gItems:a,gCell:o,alive:s,px:c,pz:l}=this,u=this.slotEnd;r.fill(0);for(let i=0;i<u;i++){if(!s[i])continue;let a=Math.floor((c[i]+t)*n),u=Math.floor((l[i]+t)*n);a<0?a=0:a>=e&&(a=e-1),u<0?u=0:u>=e&&(u=e-1);let d=u*e+a;o[i]=d,r[d+1]++}let d=e*e;for(let e=0;e<d;e++)r[e+1]+=r[e],i[e]=r[e];for(let e=0;e<u;e++)s[e]&&(a[i[o[e]]++]=e)}gather(e,t){let n=t===Sy,r=t===Sy?iy:t===xy?2*this.maxRadius+2.3:2.4,i=this.px[e],a=this.pz[e],o=r*r,s=this.grid.half,c=this.gridRes,l=1/ry,u=Math.floor((i-r+s)*l),d=Math.floor((i+r+s)*l),f=Math.floor((a-r+s)*l),p=Math.floor((a+r+s)*l);u<0&&(u=0),f<0&&(f=0),d>=c&&(d=c-1),p>=c&&(p=c-1);let{gStart:m,gItems:h,alive:g,px:_,pz:v,nbIdx:y,nbD2:b,nbKey:x,pvx:S,pvz:C,mob:w}=this,T=S[e],E=C[e],D=0;for(let t=f;t<=p;t++)for(let r=u;r<=d;r++){let s=t*c+r;for(let t=m[s],r=m[s+1];t<r;t++){let r=h[t];if(r===e||!g[r])continue;let s=_[r]-i,c=v[r]-a,l=s*s+c*c;if(l>=o)continue;let u=l,d;if(n&&w[r]===p2&&T*S[r]+E*C[r]<0&&s*T+c*E>0&&(u=l*.2),D<ay)d=D++;else if(u>=x[D-1])continue;else d=D-1;for(;d>0&&x[d-1]>u;)x[d]=x[d-1],b[d]=b[d-1],y[d]=y[d-1],d--;x[d]=u,b[d]=l,y[d]=r}}return D}markAwake(){let{wake:e,alive:t,mob:n,vx:r,vz:i,gCell:a}=this,o=this.gridRes,s=Math.ceil((2*this.maxRadius+2.3)/ry);e.fill(0);for(let c=0,l=this.slotEnd;c<l;c++){if(!t[c])continue;let l=n[c];if(l!==p2&&(l!==f2||r[c]===0&&i[c]===0))continue;let u=a[c],d=u%o,f=(u-d)/o,p=d-s<0?0:d-s,m=d+s>=o?o-1:d+s,h=f-s<0?0:f-s,g=f+s>=o?o-1:f+s;for(let t=h;t<=g;t++)for(let n=p,r=t*o;n<=m;n++)e[r+n]=1}}neighbours(e){let t=this.tick,n=e*ay,{nbIdx:r,nbD2:i,nbc:a,px:o,pz:s,alive:c}=this;if(this.nbcTick[e]===t-1&&(e+t&1)==1){let t=this.nbcN[e],l=o[e],u=s[e],d=0;for(let e=0;e<t;e++){let t=a[n+e];if(!c[t])continue;let f=o[t]-l,p=s[t]-u;r[d]=t,i[d]=f*f+p*p,d++}return d}let l=this.gather(e,Sy);for(let e=0;e<l;e++)a[n+e]=r[e];return this.nbcN[e]=l,this.nbcTick[e]=t,l}steer(e){let t=this.mob[e];if(this.nvx[e]=0,this.nvz[e]=0,this.softWant[e]=0,this.jam[e]=0,t===m2)return;let n=this.kind[e],r=this.kRadius[n],i=this.team[e],a=this.kAir[n],o=this.group[e],s=this.kSpeed[n],{px:c,pz:l,vx:u,vz:d,mob:f,nbIdx:p,nbD2:m,kRadius:h,kind:g,pvx:_,pvz:v,group:y}=this,b=c[e],x=l[e],S=u[e],C=d[e],w=_[e],T=v[e],E,D=0,O=!1;if(t===f2){if(!this.wake[this.gCell[e]])return;E=this.gather(e,xy);let t=!1,n=0,o=0,y=0;O=!1;let S=this.offPost[e]===1;for(let s=0;s<E;s++){let C=p[s];if(this.team[C]!==i||this.kAir[g[C]]!==a)continue;let w=b-c[C],T=x-l[C],E=Math.sqrt(m[s]),D=r+h[g[C]];if(f[C]===p2){if(this.polite[C]&&!S)continue;let r=_[C],i=v[C],a=Math.sqrt(r*r+i*i);if(a<1e-6)continue;let s=r/a,c=i/a,l=w*s+T*c,u=s*T-c*w;this.polite[C]||(O=!0,E-D<.9&&(y=1));let d=D+.3,f=u<0?-u:u;if(l>-.3&&l<2.6&&f<d&&l-D<this.remT[C]*a){t=!0;let r=u>0?1:u<0||e+C&1?-1:1,i=1.25-f/d;n+=(-c*r+s*.15)*i,o+=(s*r+c*.15)*i}}else if(E-D<.15&&(u[C]!==0||d[C]!==0)){let e=w*u[C]+T*d[C];if(e>.3*E&&E>1e-6){t=!0;let r=Math.sqrt(u[C]*u[C]+d[C]*d[C]),i=.7*e/(E*r);n+=u[C]/r*i,o+=d[C]/r*i}}}if(this.softWant[e]=y,!t)return;D=y;let C=Math.sqrt(n*n+o*o);if(C>1e-6){let e=s*(C<1?C:1)/C;w=n*e,T=o*e}}else E=this.neighbours(e);let k=this.remT[e],A=w*w+T*T,j=this.soft,M=j[e],N=dv,P=D,F=0,I=!1;fv(),a||this.addWalls(e);for(let n=0;n<E;n++){let s=p[n];if(this.kAir[g[s]]!==a)continue;let E=f[s],D=this.team[s]===i,O=o!==0&&y[s]===o,L=r+h[g[s]],R,z;if(E===p2){if(t===f2){if(!D||this.polite[s]&&!this.offPost[e])continue;R=1,z=cy,this.remT[s]<z&&(z=this.remT[s])}else{R=.5,z=oy;let e=_[s],t=v[s],r=w*e+T*t;r<0&&r*r>.09*A*(e*e+t*t)&&(c[s]-b)*w+(l[s]-x)*T>0&&(I=!0,D&&!O&&(P=1)),Math.sqrt(m[n])-L<.6&&(F=1)}}else E===f2&&D?(t===p2?this.polite[e]?R=this.offPost[s]?ly:1:(R=ly,!O&&Math.sqrt(m[n])-L<.9&&(P=1)):R=.5,z=sy):(R=1,z=sy);D&&!O&&(L*=M>j[s]?M:j[s]),t===p2&&k<z&&(z=k),z<ty&&(z=ty),N[0]=c[s]-b,N[1]=l[s]-x,N[2]=S,N[3]=C,N[4]=u[s],N[5]=d[s],N[6]=L+fy,N[7]=1/z,N[8]=R,mv(ey,e<s?1:-1)}if(this.softWant[e]=P,this.jam[e]=F,I&&(this.nbcTick[e]=-1e5),I&&A>1e-9){let e=Math.sqrt(A),t=w-T*dy,n=T+w*dy,r=Math.sqrt(t*t+n*n);w=t/r*e,T=n/r*e}N[0]=w,N[1]=T,N[2]=s,yv();let L=uv[0],R=uv[1];t===f2&&(L*L+R*R<.05*.05?R=L=0:O?(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.tick,this.resigned[e]=0,this.swaps[e]=0):this.settle[e]===0&&(this.resigned[e]||(this.settle[e]=1,this.patience[e]=12))),this.polite[e]&&L*L+R*R<.05*.05&&(R=L=0);let z=this.kAccelDt[n];if(z!==1/0){let e=L-S,t=R-C,n=Math.sqrt(e*e+t*t);n>z&&(L=S+e/n*z,R=C+t/n*z)}this.nvx[e]=L,this.nvz[e]=R}addWalls(e){let t=this.px[e],n=this.pz[e],r=this.kRadius[this.kind[e]],i=this.grid,a=i.res,o=i.cs,s=i.half,c=i.blocked,l=(t+s)*i.invCs,u=(n+s)*i.invCs,d=Math.floor(l),f=Math.floor(u);if(d>=0&&f>=0&&d<a&&f<a&&i.clearance[f*a+d]>r+.75*o+.3)return;let p=r+.3,m=Math.floor(p*i.invCs)+1,h=this.kSpeed[this.kind[e]]*.5;for(let e=f-m;e<=f+m;e++)for(let t=d-m;t<=d+m;t++){if(t>=0&&e>=0&&t<a&&e<a&&!c[e*a+t])continue;let n=l<t?-1:+(l>t+1),i=u<e?-1:+(u>e+1);if(n===0&&i===0||n!==0&&i!==0&&(this.solid(t+n,e)||this.solid(t,e+i)))continue;let s=n<0?t:n>0?t+1:l,d=i<0?e:i>0?e+1:u,f=(l-s)*o,m=(u-d)*o,g=Math.sqrt(f*f+m*m);if(g>=p||g<1e-9)continue;let _=(r-g)*ey;_>h&&(_=h),dv[0]=f/g,dv[1]=m/g,dv[2]=_,pv()}}solid(e,t){let n=this.grid.res;return e<0||t<0||e>=n||t>=n||this.grid.blocked[t*n+e]===1}integrate(){let e=this.slotEnd,{alive:t,px:n,pz:r,ppx:i,ppz:a,nvx:o,nvz:s,vx:c,vz:l,mob:u,kRadius:d,kind:f,team:p,gStart:m,gItems:h,gCell:g,soft:_,group:v,polite:y,offPost:b}=this;for(let i=0;i<e;i++)t[i]&&(n[i]+=o[i]*ty,r[i]+=s[i]*ty);let x=this.gridRes;for(let i=0;i<e;i++){if(!t[i])continue;let e=g[i],a=e%x,o=(e-a)/x,s=d[f[i]],c=o>0?o-1:0,l=o<x-1?o+1:o,S=a>0?a-1:0,C=a<x-1?a+1:a;for(let e=c;e<=l;e++)for(let a=S;a<=C;a++){let o=e*x+a;for(let e=m[o],a=m[o+1];e<a;e++){let a=h[e];if(a<=i||!t[a]||this.kAir[f[a]]!==this.kAir[f[i]])continue;let o=p[i]===p[a],c=s+d[f[a]];o&&(v[i]===0||v[i]!==v[a])&&(c*=_[i]>_[a]?_[i]:_[a]);let l=n[a]-n[i],m=r[a]-r[i],g=l*l+m*m;if(g>=c*c)continue;let x=Math.sqrt(g),S=c-x;if(S<=d2)continue;x<1e-9&&(l=1,m=0,x=1);let C=u[i]===m2||u[i]===f2&&!o?0:1,w=u[a]===m2||u[a]===f2&&!o?0:1;C+w===0?(C=1,w=1):o&&u[i]!==u[a]&&(u[i]===p2&&w?y[i]&&!b[a]?w=0:C=.25:u[a]===p2&&C&&(y[a]&&!b[i]?C=0:w=.25));let T=(S-d2)*.8/(x*(C+w));n[i]-=l*T*C,r[i]-=m*T*C,n[a]+=l*T*w,r[a]+=m*T*w}}}for(let o=0;o<e;o++)t[o]&&(this.pushOutOfWalls(o),c[o]=(n[o]-i[o])*ey,l[o]=(r[o]-a[o])*ey)}pushOutOfWalls(e){let t=this.kRadius[this.kind[e]],n=this.grid,r=n.res,i=n.cs,a=n.half,o=n.blocked;if(this.kAir[this.kind[e]]){let n=a-t;this.px[e]<-n?this.px[e]=-n:this.px[e]>n&&(this.px[e]=n),this.pz[e]<-n?this.pz[e]=-n:this.pz[e]>n&&(this.pz[e]=n);return}let s=(this.px[e]+a)*n.invCs,c=(this.pz[e]+a)*n.invCs,l=Math.floor(s),u=Math.floor(c),d=l>=0&&u>=0&&l<r&&u<r;if(d&&n.clearance[u*r+l]>t+.75*i)return;if(!d||o[u*r+l]){let t=this.kLayer[this.kind[e]].nearest[p0(n,this.px,this.pz,e)];t>=0&&(this.px[e]=d0(n,t),this.pz[e]=f0(n,t));return}let f=t*n.invCs,p=Math.floor(f)+1,m=!1;for(let e=0;e<2;e++){for(let e=u-p;e<=u+p;e++)for(let t=l-p;t<=l+p;t++){if(t>=0&&e>=0&&t<r&&e<r&&!o[e*r+t])continue;let n=s<t?t:s>t+1?t+1:s,i=c<e?e:c>e+1?e+1:c,a=s-n,l=c-i,u=a*a+l*l;if(u>=f*f||u<1e-18)continue;let d=Math.sqrt(u),p=(f-d)/d;s+=a*p,c+=l*p,m=!0}if(!m)break;l=Math.floor(s),u=Math.floor(c)}m&&(this.px[e]=s*i-a,this.pz[e]=c*i-a)}post(e,t){let n=this.kind[e],r=this.mob[e],i=this.vx[e],a=this.vz[e],o=i*i+a*a;if(this.following[e]){let n=this.destX[e]-this.px[e],r=this.destZ[e]-this.pz[e],o=n*n+r*r,s=o<=my*my;if(!s){let n=this.remainNow[e];if(n<this.bestRemain[e]-.04)this.bestRemain[e]=n,this.stuck[e]=0;else{let n=++this.stuck[e],r=this.arriveR[e];if(this.jam[e]&&(this.jamTick[e]=t),n>gy&&o<r*r)s=!0;else if(n>(t-this.jamTick[e]<90?vy:_y)){let t=this.pvx[e],n=this.pvz[e];i*t+a*n>.5*(t*t+n*n)?this.stuck[e]=240:s=!0}}}if(s){let n=o>my*my&&this.stuck[e]<=_y,r=o>my*my&&!n,i=this.destX[e],a=this.destZ[e];this.finishOrder(e,t),r&&this.oType[e]===J.None&&(this.resigned[e]=1),n&&this.oType[e]===J.None&&!this.claimed(e,i,a)&&(this.anchorX[e]=i,this.anchorZ[e]=a,this.unsettle(e,t))}}else if(this.homing[e]){let n=this.anchorX[e]-this.px[e],r=this.anchorZ[e]-this.pz[e],i=n*n+r*r,a=Math.sqrt(i);a<=my?(this.settle[e]=0,this.returning[e]=0):a<this.bestRemain[e]-.04?(this.bestRemain[e]=a,this.stuck[e]=0):++this.stuck[e]>20&&(this.returning[e]=0,this.calmTick[e]=t-15,--this.settle[e]===0&&this.resign(e))}let s=this.soft[e];this.softWant[e]?(s-=.05)<uy&&(s=uy):s<1&&(s+=.02)>1&&(s=1),this.soft[e]=s;let c=0,l=0,u=!1;if(this.wantFace[e])c=this.wfx[e],l=this.wfz[e],u=!0;else if(o>1){let e=Math.sqrt(o);c=i/e,l=a/e,u=!0}if(u){if(this.kTurnInstant[n])this.fx[e]=c,this.fz[e]=l;else{let t=this.fx[e],r=this.fz[e];if(t*c+r*l>=this.kTurnCos[n])this.fx[e]=c,this.fz[e]=l;else{let i=this.kTurnCos[n],a=t*l-r*c>=0?this.kTurnSin[n]:-this.kTurnSin[n],o=t*i-r*a,s=t*a+r*i,u=Math.sqrt(o*o+s*s);this.fx[e]=o/u,this.fz[e]=s/u}}}r===f2&&this.oType[e]===J.None&&this.setState(e,o>.25?bv.Moving:bv.Idle,t)}rand(){return _t(ht(this.seed,this.randCounter++))}};function T2(e){return new w2(e)}var E2={command:67,tactical:23,macro:3.6},e4=2.8,t4=82,n4=Math.PI/180;function r4(e){let t=c(Math.log(e4),Math.log(E2.tactical),Math.log(e));return s(11*n4,42*n4,t)}function i4(e){return s(1.15,0,c(Math.log(e4),Math.log(12),Math.log(e)))}var a4=0;function o4(e,t,n,r,i){let a=4*Math.LN2/Math.max(r,1e-5)/2,o=e-t,s=n+o*a,c=Math.exp(-a*i);return a4=c*(n-s*a*i),c*(o+s*i)+t}var s4=class t{goalX=0;goalZ=0;goalDist=E2.tactical;goalYaw=0;x=0;z=0;dist=E2.tactical;yaw=0;groundY=0;vx=0;vz=0;vd=0;vyaw=0;vg=0;fovY=30*n4;near=.25;bound=180;aspect=16/9;pose=null;eye=r.create();target=r.create();view=i.create();proj=i.create();viewProj=i.create();invViewProj=i.create();static UP=r.create(0,1,0);setPreset(e,t=!1){this.goalDist=E2[e],t&&this.snap()}lookAt(e,t,n=!1){this.goalX=e,this.goalZ=t,n&&this.snap()}snap(){this.x=this.goalX,this.z=this.goalZ,this.dist=this.goalDist,this.yaw=this.goalYaw,this.vx=this.vz=this.vd=this.vyaw=this.vg=0}pan(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);this.goalX+=-e*r+t*n,this.goalZ+=e*n+t*r,this.goalX=a(this.goalX,-this.bound,this.bound),this.goalZ=a(this.goalZ,-this.bound,this.bound)}zoomBy(e,t){let n=this.goalDist;if(this.goalDist=a(n*e,e4,t4),t){let e=1-this.goalDist/n;this.goalX=a(this.goalX+(t[0]-this.goalX)*e,-this.bound,this.bound),this.goalZ=a(this.goalZ+(t[2]-this.goalZ)*e,-this.bound,this.bound)}}update(n,a){let o=.07;this.x=o4(this.x,this.goalX,this.vx,o,n),this.vx=a4,this.z=o4(this.z,this.goalZ,this.vz,o,n),this.vz=a4,this.yaw=o4(this.yaw,this.goalYaw,this.vyaw,o,n),this.vyaw=a4;let s=o4(Math.log(this.dist),Math.log(this.goalDist),this.vd,.09,n);this.vd=a4,this.dist=Math.exp(s);let c=a?e(a,this.x,this.z):0;this.groundY=o4(this.groundY,c,this.vg,.12,n),this.vg=a4;let l=this.pose?this.pose.pitch:r4(this.dist),u=this.groundY+(this.pose?this.pose.height:i4(this.dist)),d=Math.cos(l)*this.dist,f=Math.sin(l)*this.dist,p=Math.sin(this.yaw),m=Math.cos(this.yaw);if(r.set(this.target,this.x,u,this.z),r.set(this.eye,this.x-p*d,u+f,this.z-m*d),a){let t=e(a,this.eye[0],this.eye[2])+.4;this.eye[1]<t&&(this.eye[1]=t)}i.lookAt(this.view,this.eye,this.target,t.UP),i.perspectiveReverseZ(this.proj,this.fovY,this.aspect,this.near),i.mul(this.viewProj,this.proj,this.view),i.invert(this.invViewProj,this.viewProj)}screenRay(e,t,n,a,o){let s=e/n*2-1,c=1-t/a*2;r.set(o,s,c,.5);let l=i.transformPoint(o,this.invViewProj,o);return r.sub(l,l,this.eye),r.normalize(l,l)}pickGround(n,i,a,o,s,c){let l=this.screenRay(n,i,a,o,t.tmp),u=this.eye;if(!c){if(l[1]>=-1e-5)return!1;let e=-u[1]/l[1];return r.addScaled(s,u,l,e),!0}let d=0,f=0,p=Math.max(.25,this.dist*.02),m=!1;for(;f<600;)if(d=f,f+=p,p*=1.03,u[1]+l[1]*f<e(c,u[0]+l[0]*f,u[2]+l[2]*f)){m=!0;break}if(!m)return!1;for(let t=0;t<24;t++){let t=(d+f)*.5;u[1]+l[1]*t<e(c,u[0]+l[0]*t,u[2]+l[2]*t)?f=t:d=t}return r.addScaled(s,u,l,(d+f)*.5),!0}static tmp=r.create();project(e,t,n,r){let i=this.viewProj,a=e[0],o=e[1],s=e[2],c=i[3]*a+i[7]*o+i[11]*s+i[15];return c<=1e-6?!1:(r[0]=((i[0]*a+i[4]*o+i[8]*s+i[12])/c*.5+.5)*t,r[1]=(.5-(i[1]*a+i[5]*o+i[9]*s+i[13])/c*.5)*n,r[2]=c,!0)}pixelsFor(e,t,n){return e/(2*Math.hypot(t[0]-this.eye[0],t[1]-this.eye[1],t[2]-this.eye[2])*Math.tan(this.fovY*.5))*n}},c4=3.4,l4=.07,u4=.06,d4=[[16,8.2,1.7],[16,2.6,5]],f4=class{count=0;inFlight=0;capacity;shooter;team;birth;started;sx;sy;sz;dx;dy;dz;ex;ey;ez;len;constructor(e){this.capacity=e,this.shooter=new Int32Array(e),this.team=new Uint8Array(e),this.birth=new Float32Array(e),this.started=new Uint8Array(e);let t=()=>new Float32Array(e);this.sx=t(),this.sy=t(),this.sz=t(),this.dx=t(),this.dy=t(),this.dz=t(),this.ex=t(),this.ey=t(),this.ez=t(),this.len=t()}clear(){this.count=0,this.inFlight=0}add(e,t,n,r,i,a){this.count>=this.capacity&&this.remove(0);let o=this.count++;this.shooter[o]=e,this.team[o]=t,this.birth[o]=n,this.started[o]=0,this.ex[o]=r,this.ey[o]=i,this.ez[o]=a}start(e,t,n,r){let i=this.ex[e]-t,a=this.ey[e]-n,o=this.ez[e]-r,s=Math.hypot(i,a,o);s>1e-4?(i/=s,a/=s,o/=s):(a=i=0,o=1),this.sx[e]=t,this.sy[e]=n,this.sz[e]=r,this.dx[e]=i,this.dy[e]=a,this.dz[e]=o,this.len[e]=s,this.started[e]=1}remove(e){let t=--this.count;e!==t&&(this.shooter[e]=this.shooter[t],this.team[e]=this.team[t],this.birth[e]=this.birth[t],this.started[e]=this.started[t],this.sx[e]=this.sx[t],this.sy[e]=this.sy[t],this.sz[e]=this.sz[t],this.dx[e]=this.dx[t],this.dy[e]=this.dy[t],this.dz[e]=this.dz[t],this.ex[e]=this.ex[t],this.ey[e]=this.ey[t],this.ez[e]=this.ez[t],this.len[e]=this.len[t])}life(e){return(this.len[e]+c4)/95+u4}emit(e,t,n){for(let t=this.count-1;t>=0;t--)this.started[t]&&e-this.birth[t]>this.life(t)&&this.remove(t);let r=t.data,i=n.data,a=0;for(let o=0;o<this.count;o++){if(!this.started[o])continue;let s=Math.max(0,e-this.birth[o]),c=d4[this.team[o]]??d4[0],l=this.sx[o],u=this.sy[o],d=this.sz[o],f=this.dx[o],p=this.dy[o],m=this.dz[o],h=this.len[o],g=s*95+.5,_=g<h?g:h,v=Math.max(0,g-c4);if(v<h&&a++,v<h&&t.count<t.capacity){let e=t.count++*12;r[e]=l+f*v,r[e+1]=u+p*v,r[e+2]=d+m*v,r[e+3]=.032,r[e+4]=l+f*_,r[e+5]=u+p*_,r[e+6]=d+m*_,r[e+7]=0,r[e+8]=c[0],r[e+9]=c[1],r[e+10]=c[2],r[e+11]=0}if(s<.07){let e=1-s/l4;if(t.count<t.capacity){let n=t.count++*12;r[n]=l-f*.04,r[n+1]=u-p*.04,r[n+2]=d-m*.04,r[n+3]=.1,r[n+4]=l+f*.46,r[n+5]=u+p*.46,r[n+6]=d+m*.46,r[n+7]=1,r[n+8]=22*e,r[n+9]=13*e,r[n+10]=4.5*e,r[n+11]=0}if(n.count<n.capacity){let t=n.count++*8;i[t]=l+f*.25,i[t+1]=u+p*.25+.05,i[t+2]=d+m*.25,i[t+3]=4.5,i[t+4]=5.5*e,i[t+5]=3.4*e,i[t+6]=1.3*e,i[t+7]=0}}let y=s-h/95;if(y>=0&&y<.06&&t.count<t.capacity){let e=1-y/u4,n=t.count++*12,i=this.ex[o],a=this.ey[o],s=this.ez[o];r[n]=i-f*.18,r[n+1]=a-p*.18,r[n+2]=s-m*.18,r[n+3]=.07,r[n+4]=i+f*.1,r[n+5]=a+p*.1,r[n+6]=s+m*.1,r[n+7]=1,r[n+8]=c[0]*.9*e,r[n+9]=c[1]*.9*e,r[n+10]=c[2]*.9*e,r[n+11]=0}}this.inFlight=a}},p4=.55,m4={Move:0,Attack:1,Patrol:2},h4=class{count=0;capacity;x;y;z;birth;kind;constructor(e=16){this.capacity=e,this.x=new Float32Array(e),this.y=new Float32Array(e),this.z=new Float32Array(e),this.birth=new Float32Array(e),this.kind=new Uint8Array(e)}clear(){this.count=0}add(e,t,n,r,i){this.count>=this.capacity&&this.remove(0);let a=this.count++;this.x[a]=e,this.y[a]=t,this.z[a]=n,this.kind[a]=r,this.birth[a]=i}remove(e){let t=--this.count;for(let n=e;n<t;n++)this.x[n]=this.x[n+1],this.y[n]=this.y[n+1],this.z[n]=this.z[n+1],this.kind[n]=this.kind[n+1],this.birth[n]=this.birth[n+1]}prune(e){for(let t=this.count-1;t>=0;t--)e-this.birth[t]>.55&&this.remove(t)}progress(e,t){let n=(t-this.birth[e])/p4;return n<0?0:n>1?1:n}},g4=class{sat;res;cell;half;hf;constructor(e,t,n=null){let r=e.res;this.res=r,this.cell=e.cell,this.half=t*.5,this.hf=n;let i=this.sat=new Int32Array((r+1)*(r+1));for(let t=0;t<r;t++){let n=0;for(let a=0;a<r;a++)n+=+!e.data[t*r+a],i[(t+1)*(r+1)+a+1]=i[t*(r+1)+a+1]+n}}blockedIn(e,t,n,r=n){let i=this.res,a=Math.floor((e-n+this.half)/this.cell),o=Math.floor((e+n+this.half)/this.cell),s=Math.floor((t-r+this.half)/this.cell),c=Math.floor((t+r+this.half)/this.cell),l=Math.max(0,a),u=Math.max(0,s),d=Math.min(i-1,o),f=Math.min(i-1,c),p=(o-a+1)*(c-s+1);if(d<l||f<u)return p;let m=this.sat,h=i+1,g=(d-l+1)*(f-u+1);return m[(f+1)*h+d+1]-m[u*h+d+1]-m[(f+1)*h+l]+m[u*h+l]+(p-g)}relief(t,n,r,i=r){if(!this.hf)return 0;let a=1/0,o=-1/0;for(let s=-3;s<=3;s++)for(let c=-3;c<=3;c++){let l=e(this.hf,t+c*r/3,n+s*i/3);l<a&&(a=l),l>o&&(o=l)}return o-a}find(e,t,n,r,i,a,o){let s=Math.ceil(a/2),c=1/0,l=!1;for(let a=-s;a<=s;a++)for(let u=-s;u<=s;u++){let d=u*u+a*a;if(d>=c||d>s*s)continue;let f=e+u*2,p=t+a*2;this.blockedIn(f,p,n,r)>0||this.relief(f,p,n,r)>i||(c=d,o[0]=f,o[1]=p,l=!0)}return l}};function _4(e,t,n,r,i,a,o=1/0){let s=e.res,c=t*.5,l=t=>Math.floor((t+c)/e.cell),u=l(n),d=l(r),f=l(i),p=l(a),m=(e,t)=>e>=0&&t>=0&&e<s&&t<s;if(!m(u,d)||!m(f,p)||!e.data[d*s+u]||!e.data[p*s+f])return 1/0;let h=new Int32Array(s*s).fill(-1),g=new Int32Array(s*s),_=o/e.cell,v=0,y=0;h[d*s+u]=0,g[y++]=d*s+u;let b=p*s+f;for(;v<y;){let t=g[v++],n=h[t];if(t===b)return n*e.cell;if(n>=_)continue;let r=t%s,i=(t-r)/s;r>0&&e.data[t-1]&&h[t-1]<0&&(h[t-1]=n+1,g[y++]=t-1),r<s-1&&e.data[t+1]&&h[t+1]<0&&(h[t+1]=n+1,g[y++]=t+1),i>0&&e.data[t-s]&&h[t-s]<0&&(h[t-s]=n+1,g[y++]=t-s),i<s-1&&e.data[t+s]&&h[t+s]<0&&(h[t+s]=n+1,g[y++]=t+s)}return 1/0}function v4(e,t,n,r,i,a,o,s){let c=Math.ceil(e/t),l=o,u=-a;for(let d=0;d<e;d++){let e=d%t,f=Math.floor(d/t),p=(e-(t-1)/2)*n,m=((c-1)/2-f)*n;s[d*2]=r+l*p+a*m,s[d*2+1]=i+u*p+o*m}}var y4=t,b4={None:0,Alive:1,Corpse:2},x4=1.2,S4=class{world;hf;map;maxUnits;open;sim;view;conversion;onConversion=null;pending=[];simMs=0;volleyTick=-1e3;shotsThisTick=0;vis;visId;visTeam;fresh;shot;hit;hitDirX;hitDirZ;hitTime;deathTime;deathX;deathZ;deathYaw;selected;selectedCount=0;selTime;hovered=-1;activeGroup=-1;rx;ry;rz;groups=[];groupCount=new Int32Array(10);tracers=new f4(512);markers=new h4(16);renderT=0;buildings;scratch;constructor(e,t=512){this.world=e,this.hf=e.height,this.maxUnits=t,this.buildings=vp(e.starts);let n={...e.walk,data:e.walk.data.slice()};for(let e of this.buildings)bp(n.data,n.res,n.cell,e);this.map={size:e.size,cellSize:n.cell,walkable:n.data},this.open=new g4(n,e.size,e.height);let r=()=>new Uint8Array(t),i=()=>new Float32Array(t);this.vis=r(),this.visId=new Int32Array(t),this.visTeam=r(),this.fresh=r(),this.shot=r(),this.hit=r(),this.hitDirX=i(),this.hitDirZ=i(),this.hitTime=i(),this.deathTime=i(),this.deathX=i(),this.deathZ=i(),this.deathYaw=i(),this.selected=r(),this.selTime=i(),this.rx=i(),this.ry=i(),this.rz=i();for(let e=0;e<10;e++)this.groups.push(new Int32Array(t));this.scratch=new Float32Array(t*2),this.reset(1)}reset(e){this.sim=T2({map:this.map,seed:e,maxUnits:this.maxUnits}),this.view=this.sim.view,this.conversion=wr(this.world);for(let e of this.world.starts)this.conversion.addSource(e.x,e.z,e.team,34);this.onConversion?.(this.conversion),this.pending.length=0,this.vis.fill(0),this.fresh.fill(0),this.shot.fill(0),this.hit.fill(0),this.hitTime.fill(-1),this.selected.fill(0),this.selectedCount=0,this.groupCount.fill(0),this.hovered=-1,this.activeGroup=-1,this.tracers.clear(),this.markers.clear(),this.renderT=0,this.simMs=0,this.volleyTick=-1e3}groundY(t,n){return e(this.hf,t,n)}spawn(e,t,n){let r=this.sim.spawn(Tv.Rush,e,t,n);return r>=0&&this.occupy(this.sim.slotOf(r),r,e),r}occupy(e,t,n){e<0||(this.vis[e]=b4.Alive,this.visId[e]=t,this.visTeam[e]=n,this.fresh[e]=1,this.shot[e]=0,this.hit[e]=0,this.hitTime[e]=-1,this.selected[e]&&(this.selected[e]=0,this.selectedCount--))}spawnSquad(e,t,n,r,i,a,o=6,s=1.5){let c=this.scratch;v4(t,o,s,n,r,i,a,c);let l=new Int32Array(t),u=0;for(let n=0;n<t;n++){let t=c[n*2],r=c[n*2+1];if(this.open.blockedIn(t,r,.45)>0)continue;let i=this.spawn(e,t,r);i>=0&&(l[u++]=i)}return l.subarray(0,u)}animSeed(e){return ht(this.visId[e],this.sim.seed)}issue(e){this.pending.push(e)}get pendingCommands(){return this.pending.length}step(){let e=performance.now(),t=this.sim;t.step(this.pending.length>0?this.pending:void 0),this.pending.length=0,this.conversion.step();let n=(t.tick-1)*y4,r=t.events,i=this.view,a=0;for(let e=0;e<r.count;e++){let t=r.unitSlot[e];switch(r.type[e]){case xv.Spawn:(this.vis[t]!==b4.Alive||this.visId[t]!==r.unit[e])&&this.occupy(t,r.unit[e],i.team[t]);break;case xv.Shot:{this.shot[t]=1,a++;let o=r.x1[e],s=r.z1[e];this.tracers.add(t,i.team[t],n,o,this.groundY(o,s)+x4,s);break}case xv.Hit:{let i=r.x1[e]-r.x0[e],a=r.z1[e]-r.z0[e],o=Math.hypot(i,a);o>1e-5?(i/=o,a/=o):(i=0,a=0),this.hit[t]=1,this.hitDirX[t]=i,this.hitDirZ[t]=a,this.hitTime[t]=n;break}case xv.Death:this.vis[t]===b4.Alive&&(this.vis[t]=b4.Corpse,this.deathTime[t]=n,this.deathX[t]=r.x0[e],this.deathZ[t]=r.z0[e],this.deathYaw[t]=Math.atan2(r.x1[e],r.z1[e]),this.selected[t]&&(this.selected[t]=0,this.selectedCount--))}}this.shotsThisTick=a,a>=4&&(this.volleyTick=t.tick),this.simMs=performance.now()-e}release(e){this.vis[e]===b4.Corpse&&(this.vis[e]=b4.None)}clearSelection(){this.activeGroup=-1,this.selectedCount>0&&(this.selected.fill(0),this.selectedCount=0)}setSelected(e,t){this.vis[e]===b4.Alive&&this.selected[e]===1!==t&&(this.selected[e]=+!!t,this.selectedCount+=t?1:-1,t&&(this.selTime[e]=this.renderT))}selectIds(e,t=e.length){this.clearSelection();for(let n=0;n<t;n++){let t=this.sim.slotOf(e[n]);t>=0&&this.setSelected(t,!0)}}selectionIds(){let e=new Int32Array(this.selectedCount),t=0,n=this.view.slotEnd;for(let r=0;r<n&&t<e.length;r++)this.selected[r]&&this.vis[r]===b4.Alive&&(e[t++]=this.visId[r]);return t===e.length?e:e.subarray(0,t)}assignGroup(e){let t=this.groups[e],n=0,r=this.view.slotEnd;for(let e=0;e<r;e++)this.selected[e]&&this.vis[e]===b4.Alive&&(t[n++]=this.visId[e]);this.groupCount[e]=n}recallGroup(e){let t=this.groups[e],n=0;for(let r=0;r<this.groupCount[e];r++)this.sim.slotOf(t[r])>=0&&(t[n++]=t[r]);return this.groupCount[e]=n,n!==0&&(this.selectIds(t,n),this.activeGroup=e,!0)}idleCount(e){let t=0,n=this.view,r=n.slotEnd;for(let i=0;i<r;i++)n.alive[i]&&n.team[i]===e&&n.state[i]===bv.Idle&&n.order[i]===J.None&&t++;return t}selectIdle(e){this.clearSelection();let t=this.view,n=t.slotEnd;for(let r=0;r<n;r++)t.alive[r]&&t.team[r]===e&&t.state[r]===bv.Idle&&t.order[r]===J.None&&this.setSelected(r,!0)}selectionCentre(e){let t=0,n=0,r=0,i=this.view.slotEnd;for(let e=0;e<i;e++)this.selected[e]&&this.vis[e]===b4.Alive&&(n+=this.view.x[e],r+=this.view.z[e],t++);return t!==0&&(e[0]=n/t,e[1]=0,e[2]=r/t,!0)}aliveOf(e){let t=0,n=this.view.slotEnd;for(let r=0;r<n;r++)this.view.alive[r]&&this.view.team[r]===e&&t++;return t}},Y=new Float64Array(53),X=new Float64Array(24),C4=Math.PI*2;function w4(e){return(e>Math.PI||e<-Math.PI)&&(e-=C4*Math.round(e/C4)),e}function T4(e,t,n){return e<t?t:e>n?n:e}function E4(e){return e<0?0:e>1?1:e}function e3(e){return(e=e<0?0:e>1?1:e)*e*(3-2*e)}function t3(e,t,n){return e3((n-e)/(t-e))}function n3(e,t,n){return e+(t-e)*n}function r3(e,t,n,r,i){if(r>=.999){let r=Math.exp(-n*i);e[t]=r*(1+n*i),e[t+1]=r*i,e[t+2]=-r*n*n*i,e[t+3]=r*(1-n*i)}else{let a=n*Math.sqrt(1-r*r),o=Math.exp(-r*n*i),s=Math.cos(a*i),c=Math.sin(a*i),l=r*n/a;e[t]=o*(s+l*c),e[t+1]=o*c/a,e[t+2]=-o*c*n*n/a,e[t+3]=o*(s-l*c)}}function i3(e,t,n,r,i){let a=Y[39],o=e[t]-a,s=e[n];e[t]=a+r[i]*o+r[i+1]*s,e[n]=r[i+2]*o+r[i+3]*s}function a3(e,t,n,r){e[t]=n[r],e[t+1]=n[r+1],e[t+2]=n[r+2],e[t+3]=n[r+3]}function o3(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function s3(e,t,n,r,i,a){let o=-n[r],s=-n[r+1],c=-n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function c3(e,t,n,r){let i=Y[33],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o-l*a,e[t+1]=u*a+c*o,e[t+2]=l*o+s*a,e[t+3]=u*o-c*a}function l3(e,t,n,r){let i=Y[34],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=u*a+s*o,e[t+1]=c*o+l*a,e[t+2]=l*o-c*a,e[t+3]=u*o-s*a}function u3(e,t,n,r){let i=Y[35],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o+c*a,e[t+1]=c*o-s*a,e[t+2]=u*a+l*o,e[t+3]=u*o-l*a}function d3(e,t,n,r){let i=Y[36],a=Y[37],o=Math.sqrt(i*i+a*a);if(o<1e-6){(e!==n||t!==r)&&a3(e,t,n,r);return}let s=Math.sin(o*.5)/o,c=Math.cos(o*.5),l=a*s,u=-i*s,d=n[r],f=n[r+1],p=n[r+2],m=n[r+3];e[t]=c*d+l*m-u*f,e[t+1]=c*f+u*d-l*p,e[t+2]=c*p+l*f+u*m,e[t+3]=c*m-l*d-u*p}function f3(e,t){let n=Y[38];e[t]=0,e[t+1]=Math.sin(n*.5),e[t+2]=0,e[t+3]=Math.cos(n*.5)}function p3(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3],o=Math.sqrt(n*n+r*r+i*i+a*a);if(o>1e-12){let s=1/o;e[t]=n*s,e[t+1]=r*s,e[t+2]=i*s,e[t+3]=a*s}else e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=1}function m3(e,t,n,r,i,a){let o=Y[52],s=n[r]*i[a]+n[r+1]*i[a+1]+n[r+2]*i[a+2]+n[r+3]*i[a+3]<0?-o:o,c=1-o;e[t]=n[r]*c+i[a]*s,e[t+1]=n[r+1]*c+i[a+1]*s,e[t+2]=n[r+2]*c+i[a+2]*s,e[t+3]=n[r+3]*c+i[a+3]*s,p3(e,t)}function h3(e,t){let n=Y[0],r=Y[1],i=Y[2],a=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);X[0]=n+c*l+(o*d-s*u),X[1]=r+c*u+(s*l-a*d),X[2]=i+c*d+(a*u-o*l)}function g3(e,t){let n=Y[3],r=Y[4],i=Y[5],a=-e[t],o=-e[t+1],s=-e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);X[0]=n+c*l+(o*d-s*u),X[1]=r+c*u+(s*l-a*d),X[2]=i+c*d+(a*u-o*l)}function _3(e,t){let n=Y[43],r=Y[44],i=Y[45],a=Y[46],o=Y[47],s=Y[48],c=Y[49],l=Y[50],u=Y[51],d=n+o+u;if(d>0){let n=Math.sqrt(d+1)*2;e[t+3]=.25*n,e[t]=(s-l)/n,e[t+1]=(c-i)/n,e[t+2]=(r-a)/n}else if(n>o&&n>u){let d=Math.sqrt(1+n-o-u)*2;e[t+3]=(s-l)/d,e[t]=.25*d,e[t+1]=(a+r)/d,e[t+2]=(c+i)/d}else if(o>u){let d=Math.sqrt(1+o-n-u)*2;e[t+3]=(c-i)/d,e[t]=(a+r)/d,e[t+1]=.25*d,e[t+2]=(l+s)/d}else{let d=Math.sqrt(1+u-n-o)*2;e[t+3]=(r-a)/d,e[t]=(c+i)/d,e[t+1]=(l+s)/d,e[t+2]=.25*d}}var v3=new Float64Array(576);function y3(e,t,n,r,i,a,o){let s=Math.hypot(t,n,r);t/=s,n/=s,r/=s;let c=i*t+a*n+o*r;i-=t*c,a-=n*c,o-=r*c,s=Math.hypot(i,a,o),i/=s,a/=s,o/=s;let l=e*9;v3[l]=t,v3[l+1]=n,v3[l+2]=r,v3[l+3]=i,v3[l+4]=a,v3[l+5]=o,v3[l+6]=n*o-r*a,v3[l+7]=r*i-t*o,v3[l+8]=t*a-n*i}function b3(e,t,n){let r=Y[6],i=Y[7],a=Y[8],o=Y[9],s=Y[10],c=Y[11],l=o*r+s*i+c*a;o-=r*l,s-=i*l,c-=a*l;let u=Math.sqrt(o*o+s*s+c*c);if(u<1e-6){Math.abs(i)<.9?(o=-a,s=0,c=r):(o=1,c=s=0);let e=o*r+s*i+c*a;o-=r*e,s-=i*e,c-=a*e,u=Math.sqrt(o*o+s*s+c*c)}o/=u,s/=u,c/=u;let d=i*c-a*s,f=a*o-r*c,p=r*s-i*o,m=n*9,h=v3,g=h[m],_=h[m+1],v=h[m+2],y=h[m+3],b=h[m+4],x=h[m+5],S=h[m+6],C=h[m+7],w=h[m+8];Y[43]=r*g+o*y+d*S,Y[44]=i*g+s*y+f*S,Y[45]=a*g+c*y+p*S,Y[46]=r*_+o*b+d*C,Y[47]=i*_+s*b+f*C,Y[48]=a*_+c*b+p*C,Y[49]=r*v+o*x+d*w,Y[50]=i*v+s*x+f*w,Y[51]=a*v+c*x+p*w,_3(e,t)}function x3(){let e=Y[12],t=Y[13],n=Y[14],r=Y[15],i=Y[16],a=Y[17],o=Y[18],s=Y[19],c=Y[20],l=Y[21],u=Y[22],d=Y[23],f=r-e,p=i-t,m=a-n,h=Math.sqrt(f*f+p*p+m*m),g=o+s;if(X[9]=h/g,h<1e-6)f=0,p=-1,m=0,h=1e-6;else{let e=1/h;f*=e,p*=e,m*=e}let _=Math.abs(o-s)+.02,v=g*d,y=h<_?_:h>v?v:h,b=c*f+l*p+u*m,x=c-f*b,S=l-p*b,C=u-m*b,w=Math.sqrt(x*x+S*S+C*C);w<1e-5&&(Math.abs(p)<.9?(x=-f*p,S=1-p*p,C=-m*p):(x=1-f*f,S=-p*f,C=-m*f),w=Math.sqrt(x*x+S*S+C*C)),x/=w,S/=w,C/=w;let T=(o*o+y*y-s*s)/(2*o*y),E=o*T,D=o*Math.sqrt(Math.max(0,1-T*T));X[0]=e+f*E+x*D,X[1]=t+p*E+S*D,X[2]=n+m*E+C*D,X[3]=e+f*y,X[4]=t+p*y,X[5]=n+m*y,X[6]=x,X[7]=S,X[8]=C}function S3(e,t,n,r,i,a,o,s,c){Y[6]=r,Y[7]=i,Y[8]=a,Y[9]=o,Y[10]=s,Y[11]=c,b3(e,t,n)}var C3=[{name:`cape_l`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[.14,1.45,-.095],dir:[.04,-1,-.09]},{name:`cape_c`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[0,1.47,-.115],dir:[0,-1,-.1]},{name:`cape_r`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[-.14,1.45,-.095],dir:[-.04,-1,-.09]},{name:`hair`,kind:`hair`,parent:`head`,segments:3,segLen:.075,origin:[0,1.71,-.085],dir:[0,-.45,-.9]}],w3=[[`root`,null,0,0,0],[`pelvis`,`root`,0,1,0],[`spine`,`pelvis`,0,1.12,.005],[`chest`,`spine`,0,1.27,0],[`neck`,`chest`,0,1.49,-.01],[`head`,`neck`,0,1.57,0],[`clavicle_l`,`chest`,.03,1.44,0],[`upperarm_l`,`clavicle_l`,.19,1.45,-.01],[`forearm_l`,`upperarm_l`,.376,1.228,-.01],[`hand_l`,`forearm_l`,.543,1.029,-.01],[`clavicle_r`,`chest`,-.03,1.44,0],[`upperarm_r`,`clavicle_r`,-.19,1.45,-.01],[`forearm_r`,`upperarm_r`,-.376,1.228,-.01],[`hand_r`,`forearm_r`,-.543,1.029,-.01],[`thigh_l`,`pelvis`,.095,.97,0],[`shin_l`,`thigh_l`,.1,.52,.01],[`foot_l`,`shin_l`,.1,.09,-.015],[`toe_l`,`foot_l`,.1,.025,.115],[`thigh_r`,`pelvis`,-.095,.97,0],[`shin_r`,`thigh_r`,-.1,.52,.01],[`foot_r`,`shin_r`,-.1,.09,-.015],[`toe_r`,`foot_r`,-.1,.025,.115],[`weapon`,`hand_r`,-.543,1.029,-.01]];for(let e of C3){let t=Math.hypot(e.dir[0],e.dir[1],e.dir[2]);for(let n=0;n<e.segments;n++){let r=n*e.segLen/t;w3.push([`${e.name}_${n}`,n===0?e.parent:`${e.name}_${n-1}`,e.origin[0]+e.dir[0]*r,e.origin[1]+e.dir[1]*r,e.origin[2]+e.dir[2]*r])}}var T3=w3.map(e=>e[0]),E3=Object.fromEntries(w3.map((e,t)=>[e[0],t])),e6=function(e=1){let t=w3.length,n=new Int16Array(t),r=new Float32Array(t*3);for(let i=0;i<t;i++){let[,t,a,o,s]=w3[i];n[i]=t===null?-1:E3[t],r[i*3]=a*e,r[i*3+1]=o*e,r[i*3+2]=s*e}return{names:T3.slice(),parents:n,restPos:r}}(1),t6=e6.names.length,n6=E3.root,r6=E3.pelvis,i6=E3.spine,a6=E3.chest,o6=E3.neck,s6=E3.head,c6=E3.clavicle_l,l6=E3.upperarm_l,u6=E3.forearm_l,d6=E3.hand_l,f6=E3.clavicle_r,p6=E3.upperarm_r,m6=E3.forearm_r,h6=E3.hand_r,g6=E3.thigh_l,_6=E3.shin_l,v6=E3.foot_l,y6=E3.toe_l,b6=E3.thigh_r,x6=E3.shin_r,S6=E3.foot_r,C6=E3.toe_r,w6=E3.weapon,T6=new Float64Array(t6*3),E6=new Float64Array(t6*3);for(let e=0;e<t6;e++){let t=e6.parents[e];for(let n=0;n<3;n++)T6[e*3+n]=e6.restPos[e*3+n],E6[e*3+n]=e6.restPos[e*3+n]-(t>=0?e6.restPos[t*3+n]:0)}var eb=(e,t)=>Math.hypot(T6[e*3]-T6[t*3],T6[e*3+1]-T6[t*3+1],T6[e*3+2]-T6[t*3+2]),tb=eb(g6,_6),nb=eb(_6,v6),rb=tb+nb,ib=eb(l6,u6),ab=eb(u6,d6);ib+ab;var ob=T6[v6*3+1]-T6[y6*3+1],sb=T6[v6*3+2]-T6[y6*3+2],cb=T6[y6*3+1],lb=Math.hypot(ob,sb),ub=Math.atan2(ob,-sb),db=-cb,fb=-.2,pb=T6[g6*3]-T6[r6*3],mb=T6[g6*3+1]-T6[r6*3+1],hb=T6[g6*3+2]-T6[r6*3+2],gb={boreY:.05,muzzle:[0,.05,.5],stock:[0,.028,-.27],foregrip:[0,.005,.235],sightY:.105};function _b(e,t,n,r,i,a){y3(e,T6[n*3]-T6[t*3],T6[n*3+1]-T6[t*3+1],T6[n*3+2]-T6[t*3+2],r,i,a)}_b(0,g6,_6,0,0,1),_b(1,_6,v6,0,0,1),_b(2,b6,x6,0,0,1),_b(3,x6,S6,0,0,1),_b(4,l6,u6,0,0,-1),_b(5,u6,d6,0,0,-1),_b(6,p6,m6,0,0,-1),_b(7,m6,h6,0,0,-1),y3(11,0,1,0,1,0,0),y3(14,0,1,0,1,0,0),y3(12,0,-ob,-sb,1,0,0),y3(13,0,0,1,0,1,0);var vb=T6[d6*3]-T6[u6*3],yb=T6[d6*3+1]-T6[u6*3+1],bb=Math.hypot(vb,yb),xb=vb/bb,Sb=yb/bb;y3(9,xb,Sb,0,Sb,-xb,0),y3(10,-xb,Sb,0,-Sb,-xb,0);var Cb=new Float64Array(4),wb=new Float64Array(4);S3(Cb,0,10,0,.42,.9075,1,0,0),S3(wb,0,9,-.62,.12,.775,.1,1,0);var Tb=new Float64Array([-Cb[0],-Cb[1],-Cb[2],Cb[3]]),Eb=new Float64Array([-xb*.078-Sb*.028,Sb*.078-xb*.028,0]),e8=new Float64Array([xb*.07+Sb*.028,Sb*.07-xb*.028,0]),t8=[];{let e=0,t=0;for(let n of C3){let r=Math.hypot(n.dir[0],n.dir[1],n.dir[2]),i=E3[n.parent];t8.push({kind:n.kind===`cape`?0:1,bone0:E3[`${n.name}_0`],segs:n.segments,segLen:n.segLen,parent:i,ax:n.origin[0]-T6[i*3],ay:n.origin[1]-T6[i*3+1],az:n.origin[2]-T6[i*3+2],dx:n.dir[0]/r,dy:n.dir[1]/r,dz:n.dir[2]/r,p0:e,col:n.kind===`cape`?t++:-1}),e+=n.segments+1}}var n8=t8.reduce((e,t)=>e+t.segs+1,0),r8=t8.filter(e=>e.kind===0),i8=Math.min(...t8.map(e=>e.bone0));t8.reduce((e,t)=>e+t.segs,0);var a8=new Float64Array(n8*3);for(let e of t8)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*3;a8[n]=T6[e.parent*3]+e.ax+e.dx*e.segLen*t,a8[n+1]=T6[e.parent*3+1]+e.ay+e.dy*e.segLen*t,a8[n+2]=T6[e.parent*3+2]+e.az+e.dz*e.segLen*t}var o8=new Float64Array(3);function s8(e,t,n,r){let i=r8[n>0?n-1:n],a=r8[n<r8.length-1?n+1:n],o=r+1<=i.segs?r+1:i.segs,s=r+1<=a.segs?r+1:a.segs,c=t+(i.p0+r)*3,l=t+(i.p0+o)*3,u=t+(a.p0+r)*3,d=t+(a.p0+s)*3;o8[0]=e[c]+e[l]-e[u]-e[d],o8[1]=e[c+1]+e[l+1]-e[u+1]-e[d+1],o8[2]=e[c+2]+e[l+2]-e[u+2]-e[d+2]}for(let e of t8)for(let t=0;t<e.segs;t++){let n=16+(e.bone0+t-i8);e.kind===0&&r8.length>1?(s8(a8,0,e.col,t),y3(n,e.dx,e.dy,e.dz,o8[0],o8[1],o8[2])):y3(n,e.dx,e.dy,e.dz,1,0,0)}var c8=1/60,l8=n8,u8=1.15,d8=24,f8=1.5,p8=9.4,m8=.06,h8=-.07,g8=.26,_8=t8.length,v8=0,y8=1,b8=2,x8=3,S8=4,C8=5,w8=6,T8=7,E8=8,ex=9,tx=10,nx=11,rx=12,ix=13,ax=14,ox=ax+_8,sx=[[v8,y8,.118],[b8,x8,.095],[S8,C8,.095],[w8,T8,.066],[E8,ex,.066],[tx,nx,.105],[rx,ix,.105],[v8,v8,.155]],cx=new Int32Array(sx.map(e=>e[0]*3)),lx=new Int32Array(sx.map(e=>e[1]*3)),ux=new Float64Array(sx.map(e=>e[2])),dx=new Float64Array(l8),fx=new Int32Array(l8),px=new Int32Array(l8),mx=new Int32Array(l8+1),hx=[],gx=new Int32Array(l8),_x=new Int32Array(l8),vx=new Int32Array(l8),yx=new Int32Array(l8);for(let e=0;e<_8;e++){let t=t8[e];for(let n=0;n<=t.segs;n++){let r=t.p0+n;if(dx[r]=n===0?0:1,fx[r]=e,px[r]=n,mx[r]=hx.length,gx[r]=t.p0+Math.max(0,n-1),_x[r]=t.p0+Math.min(t.segs,n+1),vx[r]=r,yx[r]=r,t.kind===0&&n>0){let e=a8[t.p0*3]>.03?1:a8[t.p0*3]<-.03?-1:0;e>=0&&hx.push(1),e<=0&&hx.push(2),hx.push(0),e>0&&n<=3&&hx.push(3),e<0&&n<=3&&hx.push(4),n>=2&&hx.push(7),n>=3&&(e>=0&&hx.push(5),e<=0&&hx.push(6));let i=r8[Math.max(0,t.col-1)],a=r8[Math.min(r8.length-1,t.col+1)];vx[r]=i.p0+Math.min(i.segs,n),yx[r]=a.p0+Math.min(a.segs,n)}}}mx[l8]=hx.length;var bx=new Int32Array(hx),xx=[],Sx=(e,t)=>Math.hypot(a8[e*3]-a8[t*3],a8[e*3+1]-a8[t*3+1],a8[e*3+2]-a8[t*3+2]),Cx=(e,t,n,r,i=1)=>{xx.push(e,t,Sx(e,t)*i,n,r)};for(let e of t8)for(let t=0;t<e.segs;t++)Cx(e.p0+t,e.p0+t+1,1,1);for(let e=0;e+1<r8.length;e++){let t=r8[e],n=r8[e+1],r=Math.min(t.segs,n.segs);for(let e=1;e<=r;e++)Cx(t.p0+e,n.p0+e,1,.3)}var wx=xx.length/5;for(let e=0;e+1<r8.length;e++){let t=r8[e],n=r8[e+1],r=Math.min(t.segs,n.segs);for(let e=0;e<r;e++)Cx(t.p0+e,n.p0+e+1,.7,.15),Cx(t.p0+e+1,n.p0+e,.7,.15)}if(r8.length>=3){let e=r8[0],t=r8[r8.length-1],n=Math.min(e.segs,t.segs);for(let r=1;r<=n;r++)Cx(e.p0+r,t.p0+r,1,.12)}for(let e of r8)for(let t=0;t+2<=e.segs;t++)Cx(e.p0+t,e.p0+t+2,0,.5,.8);var Tx=xx.length/5,Ex=wx,e5=new Int32Array(Tx),t5=new Int32Array(Tx),n5=new Float64Array(Tx),r5=new Float64Array(Tx),i5=new Float64Array(Tx),a5=new Float64Array(Tx),o5=new Float64Array(Tx);for(let e=0;e<Tx;e++){e5[e]=xx[e*5]*3,t5[e]=xx[e*5+1]*3,n5[e]=xx[e*5+2],r5[e]=xx[e*5+3],i5[e]=xx[e*5+4];let t=dx[xx[e*5]],n=dx[xx[e*5+1]],r=t+n;a5[e]=r>0?t/r:0,o5[e]=r>0?n/r:0}var s5=new Float64Array(Tx);for(let e=0;e<Tx;e++)s5[e]=n5[e]*n5[e];var c5=new Float64Array(l8*4);for(let e of t8)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*4,r=t*1.25-e.col*.8,i=t*.8+e.col*1.3;c5[n]=Math.cos(r),c5[n+1]=Math.sin(r),c5[n+2]=Math.cos(i),c5[n+3]=Math.sin(i)}var l5=cx.length,u5=new Float64Array(l5*7),d5=t8.reduce((e,t)=>e+t.segs,0),f5=1.1,p5=[],m5=new Int32Array(l8).fill(-1),h5=new Float64Array(l8);{let e=r8.length-1>>1,t=t=>t===e?-1:t<e?t+1:t-1;for(let n=0;n<r8.length;n++)for(let r of n===0?[e]:[e-n,e+n]){if(r<0||r>=r8.length)continue;let e=r8[r],n=t(r);if(p5.push(t8.indexOf(e)),n<0)continue;let i=r8[n];for(let t=1;t<=Math.min(e.segs,i.segs);t++){let n=Sx(e.p0+t,i.p0+t)*f5;m5[e.p0+t]=(i.p0+t)*3,h5[e.p0+t]=n*n}}for(let e=0;e<_8;e++)t8[e].kind!==0&&p5.push(e)}var g5=new Int32Array(p5);function _5(e,t){for(let n=0;n<_8;n++){let r=t8[g5[n]],i=r.segLen;for(let n=1;n<=r.segs;n++){let a=r.p0+n,o=t+a*3,s=o-3,c=e[s],l=e[s+1],u=e[s+2],d=e[o]-c,f=e[o+1]-l,p=e[o+2]-u,m=Math.sqrt(d*d+f*f+p*p);if(m<1e-9)d=0,f=-1,p=0;else{let e=1/m;d*=e,f*=e,p*=e}let h=m5[a];if(h>=0){let n=e[t+h]-c,r=e[t+h+1]-l,o=e[t+h+2]-u,s=n*n+r*r+o*o,m=h5[a],g=n*d+r*f+o*p;if(i*i+s-2*i*g>m&&s>1e-12){let e=1/Math.sqrt(s),t=(i*i+s-m)*.5*e/i;t>1&&(t=1);let a=g*e,c=n*e,l=r*e,u=o*e,h=d-c*a,_=f-l*a,v=p-u*a,y=Math.sqrt(h*h+_*_+v*v);if(y<1e-9){l>-.9&&l<.9?(h=-c*l,_=1-l*l,v=-u*l):(h=1-c*c,_=-l*c,v=-u*c);let e=1/Math.sqrt(h*h+_*_+v*v);h*=e,_*=e,v*=e}else{let e=1/y;h*=e,_*=e,v*=e}let b=Math.sqrt(1-t*t);d=c*t+h*b,f=l*t+_*b,p=u*t+v*b}}e[o]=c+d*i,e[o+1]=l+f*i,e[o+2]=u+p*i}}}function v5(e){return{p:new Float64Array(e*l8*3),q:new Float64Array(e*l8*3),prevKey:new Float64Array(e*ox*3),acc:new Float64Array(e),time:new Float64Array(e),step:new Float64Array(e).fill(c8),init:new Uint8Array(e)}}var y5=new Float64Array(ox*3),b5=new Float64Array(ox*3),x5=new Float64Array(l8*3),S5=new Float64Array(l8*3);function C5(e,t,n){y5[e*3]=t[n],y5[e*3+1]=t[n+1],y5[e*3+2]=t[n+2]}function w5(e,t,n,r,i){let a=Y[40],o=Y[41],s=Y[42];Y[0]=a,Y[1]=o,Y[2]=s,h3(r,i),y5[e*3]=t[n]+X[0],y5[e*3+1]=t[n+1]+X[1],y5[e*3+2]=t[n+2]+X[2]}function T5(e,t){let n=e.p,r=t*l8*3,i=0;for(let e of t8)for(let t=1;t<=e.segs;t++){let a=r+(e.p0+t)*3,o=a-3,s=Math.abs(Math.hypot(n[a]-n[o],n[a+1]-n[o+1],n[a+2]-n[o+2])-e.segLen);s>i&&(i=s)}return i}function E5(e,t){let n=e.p,r=t*l8*3,i=0;for(let e=d5;e<Tx;e++){if(r5[e]<1)continue;let t=r+e5[e],a=r+t5[e],o=Math.hypot(n[t]-n[a],n[t+1]-n[a+1],n[t+2]-n[a+2])/n5[e]-1;o>i&&(i=o)}return i}function e7(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=e.p,m=e.q,h=t*l8*3,g=t*ox*3,_=a+a6*4,v=o+a6*3,y=a+r6*4,b=o+r6*3;C5(v8,i,b),Y[40]=0,Y[41]=.14,Y[42]=0,w5(y8,i,v,r,_),Y[40]=.105,Y[41]=.02,Y[42]=0,w5(b8,i,b,r,y),Y[40]=-.105,Y[41]=.02,Y[42]=0,w5(S8,i,b,r,y),Y[40]=.125,Y[41]=.13,Y[42]=-.005,w5(x8,i,v,r,_),Y[40]=-.125,Y[41]=.13,Y[42]=-.005,w5(C8,i,v,r,_),C5(w8,i,o+l6*3),C5(T8,i,o+u6*3),C5(E8,i,o+p6*3),C5(ex,i,o+m6*3),C5(tx,i,o+g6*3),C5(nx,i,o+_6*3),C5(rx,i,o+b6*3),C5(ix,i,o+x6*3);for(let e=0;e<_8;e++){let t=t8[e];Y[40]=t.ax,Y[41]=t.ay,Y[42]=t.az,w5(ax+e,i,o+t.parent*3,r,a+t.parent*4)}let x=e.prevKey,S=e.init[t]===0;if(!S){let e=y5[42]-x[g+42],t=y5[43]-x[g+42+1],n=y5[44]-x[g+42+2];e*e+t*t+n*n>2.25&&(S=!0)}if(S){for(let e=0;e<_8;e++){let t=t8[e];Y[0]=t.dx*t.segLen,Y[1]=t.dy*t.segLen,Y[2]=t.dz*t.segLen,h3(r,a+t.parent*4);let n=X[0],i=X[1],o=X[2];for(let r=0;r<=t.segs;r++){let a=h+(t.p0+r)*3,s=(ax+e)*3;p[a]=m[a]=y5[s]+n*r,p[a+1]=m[a+1]=y5[s+1]+i*r,p[a+2]=m[a+2]=y5[s+2]+o*r}}for(let e=0;e<ox*3;e++)x[g+e]=y5[e];e.init[t]=1,e.acc[t]=0,e.step[t]=d}if(e.step[t]!==d){let n=d/e.step[t];for(let e=h;e<h+l8*3;e++)m[e]=p[e]-(p[e]-m[e])*n;e.step[t]=d,e.acc[t]=0}let C=e.acc[t]+n,w=Math.floor(C/d),T=e.acc[t];if(w>f&&(w=f,C=w*d),w>0)for(let e=0;e<_8;e++){let t=t8[e];if(t.kind===1){Y[0]=t.dx*t.segLen,Y[1]=t.dy*t.segLen,Y[2]=t.dz*t.segLen,h3(r,a+t.parent*4);for(let e=1;e<=t.segs;e++){let n=(t.p0+e)*3;S5[n]=X[0]*e,S5[n+1]=X[1]*e,S5[n+2]=X[2]*e}}}let E=d*d,D=1/d;Y[0]=0,Y[1]=0,Y[2]=1,h3(r,_);let O=X[0],k=X[1],A=X[2];for(let r=0;r<w;r++){let i=n>1e-9?((r+1)*d-T)/n:1;i=i<0?0:i>1?1:i;for(let e=0;e<ox*3;e++)b5[e]=x[g+e]+(y5[e]-x[g+e])*i;let a=e.time[t]+=d,o=.6+.4*Math.sin(a*.83+l)+.25*Math.sin(a*2.3+l*1.7),f=s*o,_=c*o,v=a*10.5+l,y=a*6.7+l*.6,b=.1*Math.sin(v),S=.1*Math.cos(v),C=.06*Math.sin(y),w=.06*Math.cos(y);for(let e=0;e<l5;e++){let t=cx[e],n=lx[e],r=e*7,i=b5[n]-b5[t],a=b5[n+1]-b5[t+1],o=b5[n+2]-b5[t+2],s=i*i+a*a+o*o;u5[r]=b5[t],u5[r+1]=b5[t+1],u5[r+2]=b5[t+2],u5[r+3]=i,u5[r+4]=a,u5[r+5]=o,u5[r+6]=s>1e-9?1/s:0}for(let e=0;e<_8;e++){let t=t8[e],n=h+t.p0*3,r=(ax+e)*3;if(m[n]=p[n],m[n+1]=p[n+1],m[n+2]=p[n+2],p[n]=b5[r],p[n+1]=b5[r+1],p[n+2]=b5[r+2],t.kind===1)for(let e=1;e<=t.segs;e++){let i=n+e*3,a=(t.p0+e)*3,o=(p[i]-m[i])*.93,s=(p[i+1]-m[i+1])*.93,c=(p[i+2]-m[i+2])*.93;m[i]=p[i],m[i+1]=p[i+1],m[i+2]=p[i+2];let l=(.2-.035*e)*(d*120);p[i]+=o+(b5[r]+S5[a]-p[i])*l+(f-o*D)*.6*E,p[i+1]+=s+(b5[r+1]+S5[a+1]-p[i+1])*l-4*E,p[i+2]+=c+(b5[r+2]+S5[a+2]-p[i+2])*l+(_-c*D)*.6*E}else for(let e=1;e<=t.segs;e++){let n=t.p0+e,r=h+n*3,i=p[r]-m[r],a=p[r+1]-m[r+1],o=p[r+2]-m[r+2],s=i*i+a*a+o*o,c=14*d;if(s>c*c){let e=c/Math.sqrt(s);i*=e,a*=e,o*=e}let l=h+gx[n]*3,u=h+_x[n]*3,g=h+vx[n]*3,v=h+yx[n]*3,y=p[u]-p[l],x=p[u+1]-p[l+1],T=p[u+2]-p[l+2],O=p[g]-p[v],k=p[g+1]-p[v+1],A=p[g+2]-p[v+2],j=k*T-A*x,M=A*y-O*T,N=O*x-k*y,P=Math.sqrt(j*j+M*M+N*N);P>1e-9?(j/=P,M/=P,N/=P):(j=0,M=0,N=-1);let F=f-i*D,I=-a*D,L=_-o*D,R=Math.sqrt(F*F+I*I+L*L),z=e/t.segs,B=(F*j+I*M+L*N)*R*u8;B>d8?B=d8:B<-24&&(B=-24);let ee=n*4;B+=R*R*z*(b*c5[ee]-S*c5[ee+1]+C*c5[ee+2]-w*c5[ee+3]);let te=j*B+F*f8,V=M*B+I*f8-p8+R*m8,ne=N*B+L*f8;m[r]=p[r],m[r+1]=p[r+1],m[r+2]=p[r+2],p[r]+=i+te*E,p[r+1]+=a+V*E,p[r+2]+=o+ne*E}}for(let e=0;e<2;e++){let t=e===0?Tx:Ex;for(let e=0;e<t;e++){let t=h+e5[e],n=h+t5[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=s5[e],c=o>s?r5[e]:i5[e];if(c===0)continue;let l=(o-s)/(o+s)*c,u=l*a5[e],d=l*o5[e];p[t]+=r*u,p[t+1]+=i*u,p[t+2]+=a*u,p[n]-=r*d,p[n+1]-=i*d,p[n+2]-=a*d}if(e!==0)for(let e=0;e<l8;e++){let t=h+e*3;for(let n=mx[e];n<mx[e+1];n++){let e=bx[n],r=ux[e],i=e*7,a=u5[i+3],o=u5[i+4],s=u5[i+5],c=p[t]-u5[i],l=p[t+1]-u5[i+1],u=p[t+2]-u5[i+2],d=(c*a+l*o+u*s)*u5[i+6];d=d<0?0:d>1?1:d;let f=c-a*d,h=l-o*d,g=u-s*d,_=f*f+h*h+g*g;if(_<r*r&&_>1e-12){let e=Math.sqrt(_),n=(r-e)/e;p[t]+=f*n,p[t+1]+=h*n,p[t+2]+=g*n,m[t]+=(p[t]-m[t])*.22,m[t+1]+=(p[t+1]-m[t+1])*.22,m[t+2]+=(p[t+2]-m[t+2])*.22}}if(u===null&&mx[e+1]>mx[e]){let e=(p[t]-b5[3])*O+(p[t+1]-b5[4])*k+(p[t+2]-b5[5])*A-h8;e>0&&(p[t]-=O*e,p[t+1]-=k*e,p[t+2]-=A*e,m[t]+=(p[t]-m[t])*.3,m[t+1]+=(p[t+1]-m[t+1])*.3,m[t+2]+=(p[t+2]-m[t+2])*.3);let n=p[t+1]-(b5[4]+g8);n>0&&(p[t+1]-=n*.22,m[t+1]+=(p[t+1]-m[t+1])*.25)}if(u!==null&&dx[e]>0){let e=u(p[t],p[t+2])+.025;p[t+1]<e&&(p[t+1]=e,m[t]+=(p[t]-m[t])*.5,m[t+1]=e,m[t+2]+=(p[t+2]-m[t+2])*.5)}}}for(let e=d5;e<Ex;e++){let t=h+e5[e],n=h+t5[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=n5[e]*f5;if(o<=s*s)continue;let c=1-s/Math.sqrt(o),l=c*a5[e],u=c*o5[e];p[t]+=r*l,p[t+1]+=i*l,p[t+2]+=a*l,p[n]-=r*u,p[n+1]-=i*u,p[n+2]-=a*u}_5(p,h)}e.acc[t]=C-w*d;for(let e=0;e<ox*3;e++)x[g+e]=y5[e];let j=e.acc[t]/d;for(let e=0;e<_8;e++){let t=t8[e],n=(ax+e)*3,r=t.p0*3;x5[r]=y5[n],x5[r+1]=y5[n+1],x5[r+2]=y5[n+2];for(let e=1;e<=t.segs;e++){let n=h+(t.p0+e)*3,r=(t.p0+e)*3;x5[r]=p[n]+(p[n]-m[n])*j,x5[r+1]=p[n+1]+(p[n+1]-m[n+1])*j,x5[r+2]=p[n+2]+(p[n+2]-m[n+2])*j}}j>1e-6&&_5(x5,0);for(let e=0;e<_8;e++){let t=t8[e],n=t.p0*3,s=x5[n],c=x5[n+1],l=x5[n+2],u=1,d=0,f=0;(t.kind===1||r8.length<2)&&(Y[0]=1,Y[1]=0,Y[2]=0,h3(r,a+t.parent*4),u=X[0],d=X[1],f=X[2]);for(let e=0;e<t.segs;e++){let n=(t.p0+e+1)*3,p=x5[n]-s,m=x5[n+1]-c,h=x5[n+2]-l,g=Math.sqrt(p*p+m*m+h*h);if(g>1e-9?(p/=g,m/=g,h/=g):(p=0,m=-1,h=0),t.kind===0&&r8.length>1)s8(x5,0,t.col,e),u=o8[0],d=o8[1],f=o8[2];else{let e=u*p+d*m+f*h,t=u-p*e,n=d-m*e,r=f-h*e,i=Math.sqrt(t*t+n*n+r*r);i>.05&&(u=t/i,d=n/i,f=r/i)}let _=t.bone0+e;Y[6]=p,Y[7]=m,Y[8]=h,Y[9]=u,Y[10]=d,Y[11]=f,b3(r,a+_*4,16+(_-i8)),i[o+_*3]=s,i[o+_*3+1]=c,i[o+_*3+2]=l,s+=p*t.segLen,c+=m*t.segLen,l+=h*t.segLen}}}var t7=0,n7=1,r7=2,i7=3,a7=4,o7=5,s7=6,c7=7,l7=8,u7=9,d7=10,f7=11,p7=12,m7=13,h7=14,g7=15,_7=16,v7=17,y7=18,b7=new Float64Array([.11,.11,.09,.09,.06,.07,.11,.05,.045,.05,.045,.065,.055,.035,.065,.055,.035,.03,.04]),x7=1/120,S7=5,C7=[],w7=(e,t,n=1)=>C7.push(0,e,t,n,0),T7=(e,t,n)=>C7.push(1,e,t,1,n),E7=[t7,n7,r7,i7,a7,o7];for(let e=0;e<E7.length;e++)for(let t=e+1;t<E7.length;t++){let n=E7[e]<=n7!=E7[t]<=n7&&E7[e]<a7&&E7[t]<a7;w7(E7[e],E7[t],n?.8:1)}w7(s7,r7),w7(s7,i7),w7(s7,a7,.6),w7(s7,o7,.3),w7(r7,c7),w7(c7,l7),w7(i7,u7),w7(u7,d7),w7(t7,f7),w7(f7,p7),w7(p7,m7),w7(f7,m7,.5),w7(n7,h7),w7(h7,g7),w7(g7,_7),w7(h7,_7,.5),w7(d7,v7),w7(d7,y7),w7(v7,y7);var e9=C7.length/5;w7(t7,p7,.5),w7(n7,g7,.5),T7(l7,r7,.15),T7(d7,i7,.15),T7(f7,h7,.16),T7(p7,g7,.12),T7(f7,a7,.28),T7(h7,a7,.28),T7(f7,o7,.44),T7(h7,o7,.44),T7(c7,a7,.16),T7(u7,a7,.16),T7(l7,a7,.1),T7(d7,a7,.1),T7(p7,t7,.25),T7(g7,n7,.25),T7(p7,o7,.2),T7(g7,o7,.2),T7(s7,f7,.2),T7(s7,h7,.2);var t9=C7.length/5,n9=new Uint8Array(t9),r9=new Int32Array(t9),i9=new Int32Array(t9),a9=new Float64Array(t9),o9=new Float64Array(t9);for(let e=0;e<t9;e++)n9[e]=C7[e*5],r9[e]=C7[e*5+1]*3,i9[e]=C7[e*5+2]*3,a9[e]=C7[e*5+3],o9[e]=C7[e*5+4];var s9=[r6,i6,a6,o6,s6,c6,f6,l6,u6,d6,p6,m6,h6,g6,_6,v6,y6,b6,x6,S6,C6],c9=s9.length*4+3;function l9(e){return{p:new Float64Array(e*19*3),q:new Float64Array(e*19*3),rest:new Float64Array(e*t9),off:new Float64Array(e*c9),acc:new Float64Array(e),time:new Float64Array(e),quiet:new Float64Array(e),state:new Uint8Array(e)}}var u9=new Float64Array(57),d9=new Float64Array(24),f9=0,p9=4,m9=8,h9=12;function g9(e,t,n,r,i,a){e[t+n*3]=r,e[t+n*3+1]=i,e[t+n*3+2]=a}function _9(e,t,n,r,i){e[t+n*3]=r[i],e[t+n*3+1]=r[i+1],e[t+n*3+2]=r[i+2]}function v9(e,t,n,r,i,a){let o=e*r+t*i+n*a;if(o<-.9999){let r=0,i=-n,a=t;Math.abs(e)>.9&&(r=-t,i=e,a=0);let o=Math.hypot(r,i,a)||1;d9[p9]=r/o,d9[5]=i/o,d9[6]=a/o,d9[7]=0}else d9[p9]=t*a-n*i,d9[5]=n*r-e*a,d9[6]=e*i-t*r,d9[7]=1+o,p3(d9,p9)}var y9,b9,x9=0,S9,C9,w9=0,T9=0,E9=0,eS=0,tS=!1;function nS(e){let t=E9+eS*4;eS++,tS?s3(y9.off,t,d9,f9,S9,w9+e*4):(o3(S9,w9+e*4,d9,f9,y9.off,t),p3(S9,w9+e*4))}function rS(e,t){let n=C9,r=T9;Y[0]=E6[e*3],Y[1]=E6[e*3+1],Y[2]=E6[e*3+2],h3(S9,w9+t*4),n[r+e*3]=n[r+t*3]+X[0],n[r+e*3+1]=n[r+t*3+1]+X[1],n[r+e*3+2]=n[r+t*3+2]+X[2]}function iS(e,t,n,r){let i=b9,a=x9,o=C9,s=T9,c=n<0?0:E6[n*3],l=n<0?1:E6[n*3+1],u=n<0?0:E6[n*3+2],d=Math.hypot(c,l,u);Y[0]=c/d,Y[1]=l/d,Y[2]=u/d,h3(S9,w9+t*4);let f=X[0],p=X[1],m=X[2],h=i[a+r*3]-o[s+e*3],g=i[a+r*3+1]-o[s+e*3+1],_=i[a+r*3+2]-o[s+e*3+2],v=Math.hypot(h,g,_);v>1e-6?(h/=v,g/=v,_/=v,v9(f,p,m,h,g,_)):(d9[p9]=0,d9[5]=0,d9[6]=0,d9[7]=1),o3(d9,f9,d9,p9,S9,w9+t*4),nS(e)}function aS(e,t,n){let r=b9,i=x9,a=r[i+e*3]-r[i+t*3],o=r[i+e*3+1]-r[i+t*3+1],s=r[i+e*3+2]-r[i+t*3+2],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=r[i+6]+r[i+9]-r[i+0]-r[i+3],u=r[i+6+1]+r[i+9+1]-r[i+0+1]-r[i+3+1],d=r[i+6+2]+r[i+9+2]-r[i+0+2]-r[i+3+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;c=Math.hypot(f,p,m)||1,f/=c,p/=c,m/=c;let h=p*s-m*o,g=m*a-f*s,_=f*o-p*a;Y[43]=a,Y[44]=o,Y[45]=s,Y[46]=h,Y[47]=g,Y[48]=_,Y[49]=f,Y[50]=p,Y[51]=m,_3(d9,n)}function oS(e,t,n,r,i,a,o,s,c){let l=e.off,u=t*c9;y9=e,b9=n,x9=r,S9=i,C9=a,w9=o,T9=s,E9=u,eS=0,tS=c,aS(t7,n7,f9),nS(r6),Y[0]=0,Y[1]=-E6[g6*3+1],Y[2]=-E6[g6*3+2],h3(i,o+r6*4),a[s+r6*3]=(n[r+0]+n[r+3])*.5+X[0],a[s+r6*3+1]=(n[r+0+1]+n[r+3+1])*.5+X[1],a[s+r6*3+2]=(n[r+0+2]+n[r+3+2])*.5+X[2],aS(r7,i7,m9),a3(d9,h9,d9,f9),Y[52]=.5,m3(d9,f9,d9,h9,d9,m9),nS(i6),rS(i6,r6),a3(d9,f9,d9,m9),nS(a6),rS(a6,i6),rS(o6,a6),iS(o6,a6,-1,s7),rS(s6,o6),a3(d9,f9,i,o+o6*4),nS(s6),rS(c6,a6),a3(d9,f9,i,o+a6*4),nS(c6),rS(f6,a6),a3(d9,f9,i,o+a6*4),nS(f6),rS(l6,c6),iS(l6,c6,u6,c7),rS(u6,l6),iS(u6,l6,d6,l7),rS(d6,u6),a3(d9,f9,i,o+u6*4),nS(d6),rS(p6,f6),iS(p6,f6,m6,u7),rS(m6,p6),iS(m6,p6,h6,d7),rS(h6,m6);{let e=u+s9.length*4,t=n[r+51]-n[r+54],a=n[r+51+1]-n[r+54+1],s=n[r+51+2]-n[r+54+2],d=Math.hypot(t,a,s)||1;t/=d,a/=d,s/=d,c&&(Y[3]=t,Y[4]=a,Y[5]=s,g3(i,o+m6*4),l[e]=X[0],l[e+1]=X[1],l[e+2]=X[2]),Y[0]=l[e],Y[1]=l[e+1],Y[2]=l[e+2],h3(i,o+m6*4),v9(X[0],X[1],X[2],t,a,s),o3(d9,f9,d9,p9,i,o+m6*4),nS(h6)}o3(i,o+w6*4,i,o+h6*4,Tb,0),Y[0]=Eb[0],Y[1]=Eb[1],Y[2]=Eb[2],h3(i,o+h6*4),a[s+w6*3]=a[s+h6*3]+X[0],a[s+w6*3+1]=a[s+h6*3+1]+X[1],a[s+w6*3+2]=a[s+h6*3+2]+X[2],rS(g6,r6),iS(g6,r6,_6,f7),rS(_6,g6),iS(_6,g6,v6,p7),rS(v6,_6),iS(v6,_6,y6,m7),rS(y6,v6),a3(d9,f9,i,o+v6*4),nS(y6),rS(b6,r6),iS(b6,r6,x6,h7),rS(x6,b6),iS(x6,b6,S6,g7),rS(S6,x6),iS(S6,x6,C6,_7),rS(C6,S6),a3(d9,f9,i,o+S6*4),nS(C6),a[s+n6*3]=a[s+r6*3],a[s+n6*3+2]=a[s+r6*3+2]}function sS(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.p,p=e.q,m=t*19*3;_9(f,m,t7,r,a+g6*3),_9(f,m,n7,r,a+b6*3),_9(f,m,r7,r,a+l6*3),_9(f,m,i7,r,a+p6*3),Y[0]=0,Y[1]=.1,Y[2]=.13,h3(n,i+a6*4),g9(f,m,a7,r[a+a6*3]+X[0],r[a+a6*3+1]+X[1],r[a+a6*3+2]+X[2]),Y[0]=0,Y[1]=0,Y[2]=-.13,h3(n,i+r6*4),g9(f,m,o7,r[a+r6*3]+X[0],r[a+r6*3+1]+X[1],r[a+r6*3+2]+X[2]),Y[0]=0,Y[1]=.1,Y[2]=.02,h3(n,i+s6*4),g9(f,m,s7,r[a+s6*3]+X[0],r[a+s6*3+1]+X[1],r[a+s6*3+2]+X[2]),_9(f,m,c7,r,a+u6*3),_9(f,m,l7,r,a+d6*3),_9(f,m,u7,r,a+m6*3),_9(f,m,d7,r,a+h6*3),_9(f,m,f7,r,a+_6*3),_9(f,m,p7,r,a+v6*3),_9(f,m,m7,r,a+y6*3),_9(f,m,h7,r,a+x6*3),_9(f,m,g7,r,a+S6*3),_9(f,m,_7,r,a+C6*3);let h=i+w6*4,g=a+w6*3;Y[0]=gb.muzzle[0],Y[1]=gb.muzzle[1],Y[2]=gb.muzzle[2],h3(n,h),g9(f,m,v7,r[g]+X[0],r[g+1]+X[1],r[g+2]+X[2]),Y[0]=gb.stock[0],Y[1]=gb.stock[1],Y[2]=gb.stock[2],h3(n,h),g9(f,m,y7,r[g]+X[0],r[g+1]+X[1],r[g+2]+X[2]);let _=t*t9;for(let t=0;t<t9;t++){let n=m+r9[t],r=m+i9[t],i=Math.hypot(f[n]-f[r],f[n+1]-f[r+1],f[n+2]-f[r+2]);e.rest[_+t]=n9[t]===0?i:Math.min(o9[t],i)}let v=d<.5?-1:1,y=.5+d,b=-l,x=c;for(let e=0;e<19;e++){let t=0,n=0,r=0;e===s7?(t=2.7,n=.9):e===r7?(t=2.4,n=.7,r=v):e===i7?(t=2.4,n=.7,r=-v):e===a7?(t=2.5,n=.6):e===t7||e===n7||e===o7?(t=1.1,n=.1):e===c7||e===u7||e===l7||e===d7||e===v7||e===y7?(t=1.6,n=.9):(e===f7||e===h7)&&(t=.4);let i=o*cS+(c*t+b*r*y)*u+(e===s7?b*(d-.5)*1.2:0),a=s*cS+(l*t+x*r*y)*u+(e===s7?x*(d-.5)*1.2:0),h=n*u;p[m+e*3]=f[m+e*3]-i*x7,p[m+e*3+1]=f[m+e*3+1]-h*x7,p[m+e*3+2]=f[m+e*3+2]-a*x7}e.state[t]=1,e.acc[t]=0,e.time[t]=0,e.quiet[t]=0,oS(e,t,f,m,n,r,i,a,!0)}var cS=.5;function lS(e,t,n,r,i,a,o,s){if(e.state[t]!==1)return!1;let c=e.p,l=e.q,u=t*19*3,d=t*t9,f=e.acc[t]+n,p=Math.floor(f/x7);p>4&&(p=4,f=p*x7);let m=-9.8*x7*x7;for(let n=0;n<p;n++){let i=e.time[t]+=x7,o=i<.28?1-i/.28:0,h=0,g=.992-.07*(i<1.4?0:i>3.2?1:(i-1.4)/1.8);for(let e=0;e<19;e++){let t=u+e*3,n=(c[t]-l[t])*g,r=(c[t+1]-l[t+1])*g,i=(c[t+2]-l[t+2])*g;l[t]=c[t],l[t+1]=c[t+1],l[t+2]=c[t+2],c[t]+=n,c[t+1]+=r+m,c[t+2]+=i}Y[0]=0,Y[1]=0,Y[2]=1,h3(r,a+g6*4);let _=X[0],v=X[1],y=X[2];Y[0]=1,Y[1]=0,Y[2]=0,h3(r,a+g6*4);let b=X[0],x=X[1],S=X[2];Y[0]=0,Y[1]=0,Y[2]=1,h3(r,a+b6*4);let C=X[0],w=X[1],T=X[2];Y[0]=1,Y[1]=0,Y[2]=0,h3(r,a+b6*4);let E=X[0],D=X[1],O=X[2];for(let t=0;t<S7;t++){for(let t=0;t<t9;t++){let n=u+r9[t],r=u+i9[t],i=c[r]-c[n],a=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=Math.sqrt(i*i+a*a+s*s);if(l<1e-9)continue;let f=l-e.rest[d+t],p=a9[t];if(n9[t]===1){if(f>=0)continue}else if(t>=e9&&t<e9+2&&(p*=o)<=0)continue;let m=f/l*.5*p;c[n]+=i*m,c[n+1]+=a*m,c[n+2]+=s*m,c[r]-=i*m,c[r+1]-=a*m,c[r+2]-=s*m}for(let e=0;e<2;e++){let t=u+(e===0?f7:h7)*3,n=u+(e===0?p7:g7)*3,r=u+(e===0?t7:n7)*3,i=e===0?_:C,a=e===0?v:w,o=e===0?y:T,s=e===0?b:E,l=e===0?x:D,d=e===0?S:O,f=c[n]-c[t],p=c[n+1]-c[t+1],m=c[n+2]-c[t+2],h=f*i+p*a+m*o;h>0&&(c[n]-=i*h*.4,c[n+1]-=a*h*.4,c[n+2]-=o*h*.4,c[t]+=i*h*.6,c[t+1]+=a*h*.6,c[t+2]+=o*h*.6,c[r]-=i*h*.2,c[r+1]-=a*h*.2,c[r+2]-=o*h*.2);let g=(f*s+p*l+m*d)*.15;c[n]-=s*g,c[n+1]-=l*g,c[n+2]-=d*g,c[t]+=s*g,c[t+1]+=l*g,c[t+2]+=d*g}if(t>=2)for(let e=0;e<19;e++){let t=u+e*3,n=s(c[t],c[t+2])+b7[e];c[t+1]<n&&(c[t+1]=n,l[t+1]<n&&(l[t+1]=n),l[t]+=(c[t]-l[t])*.5,l[t+2]+=(c[t+2]-l[t+2])*.5)}}if(i>3.3){let e=i>4.1?0:(4.1-i)/.8;for(let t=0;t<57;t++)c[u+t]=l[u+t]+(c[u+t]-l[u+t])*e}for(let e=0;e<57;e++){let t=c[u+e]-l[u+e];h+=t*t}if(h<19*11e-8?e.quiet[t]+=x7:e.quiet[t]=0,e.quiet[t]>.4||i>5){for(let e=0;e<57;e++)l[u+e]=c[u+e];e.state[t]=2,f=0,p=n+1;break}}e.acc[t]=e.state[t]===1?f-p*x7:0;let h=e.acc[t]/x7;for(let e=0;e<57;e++)u9[e]=c[u+e]+(c[u+e]-l[u+e])*h;return oS(e,t,u9,0,r,i,a,o,!1),e.state[t]===1}var uS={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5};function dS(){return{x:0,z:0,vx:0,vz:0,yaw:0,state:0,hasAim:!1,aimX:0,aimY:0,aimZ:0,hasLook:!1,lookX:0,lookY:0,lookZ:0,shot:!1,hit:!1,hitDirX:0,hitDirZ:0,hitStrength:1,lod:0}}var Z=0,fS=Z++,pS=Z++,mS=Z++,hS=Z++,gS=Z++,_S=Z++,vS=Z++,yS=Z++,bS=Z++,xS=Z++,SS=Z++,CS=Z++,wS=Z++,TS=Z++,ES=Z++,eC=Z++,tC=Z++,nC=Z++,rC=Z++,iC=Z++,aC=Z++,oC=Z++,sC=Z++,cC=Z++,lC=Z++,uC=Z++,dC=Z++,fC=Z++,pC=Z++,mC=Z++,hC=Z++,gC=Z++,_C=Z++,vC=Z++,yC=Z++,bC=Z++,xC=Z++,SC=Z++,CC=Z++,wC=Z++,TC=Z++,EC=Z++,ew=Z++,tw=Z++,nw=Z++,rw=Z++,iw=Z++,aw=Z++,ow=Z++,sw=Z++,cw=Z++,lw=Z++,uw=Z++,dw=Z++,fw=Z++,pw=Z++,mw=Z++,hw=Z++,gw=Z++,_w=Z++,vw=Z++,yw=Z++,bw=Z++,xw=Z++,Sw=Z++,Cw=Z++,ww=Z++,Tw=Z++,Ew=Z++,eT=Z++,tT=Z++,nT=Z++,rT=Z++,iT=Z++,aT=Z++,oT=Z++,sT=Z++,cT=Z++,lT=Z++,uT=Z++,dT=Z++,fT=Z++,pT=Z++,mT=Z++,hT=Z;Z+=6;var gT=Z++,_T=Z++,vT=Z++,yT=Z++,bT=Z++,xT=Z++,ST=Z++,CT=Z++,wT=Z++,TT=Z++,ET=Z++,eE=Z++,tE=Z++,nE=Z++,rE=Z++,iE=Z++,aE=Z++,oE=Z++,sE=Z++,cE=Z++,lE=Z++,uE=Z++,dE=Z++,fE=Z++,pE=Z++,mE=Z++,hE=Z++,gE=Z++,_E=Z++,vE=Z++,yE=Z++,bE=Z++,xE=Z;Z+=12;var SE=Z;Z+=6;var CE=Z++,wE=Z++,TE=Z++,EE=Z++,eD=Z++,tD=Z++,nD=Z++,rD=Z++,iD=Z++,aD=0,oD=1,sD=2,cD=3,lD=4,uD=5,dD=6,fD=7,pD=8,mD=9,hD=10,gD=11,_D=12,vD=13,yD=14,bD=15,xD=16,SD=17,CD=18,wD=19,TD=20,ED=21,eO=22,tO=23,nO=24,rO=25,iO=26,aO=27,oO=28,sO=29,cO=30,lO=31,uO=32,dO=Z;Z+=64;var fO=Z,pO=0,mO=pO++,hO=pO++,gO=pO++,_O=pO++,vO=pO++,yO=pO++,bO=pO++,xO=pO++,SO=pO++,CO=pO++,wO=pO++,TO=pO++,EO=pO++,ek=pO++,tk=pO++,nk=.35,rk=[.045,.13,.07,.07,.11,.03,.16,.016,.03,.045,.022,.03,4,.022,nk],ik=0,ak=ik++,ok=ik++,sk=ik++,ck=ik++,lk=ik++,uk=ik++,dk=ik++,fk=ik++,pk=ik++,mk=ik++,hk=ik++,gk=ik++,_k=ik++,vk=ik++,yk=[[27,.64],[15,.5],[17,.5],[21,.4],[52,.5],[46,.82],[30,.72],[17,.38],[23,.42],[28,.28],[4.2,1],[24,1],[7.5,.86],[5.2,1]],bk=4,xk=new Float64Array([-.13,.075,.06,.78,.56,.12,-.17,-.17,.165,1.12,-.56,.3,-.2,-.02,.125,1.15,.3,.2,-.2,-.2,.06,.4,-.95,.1]),Sk=new Float64Array([.8,.03,.2,.7,.03,.2,.8,.03,.16,.6,.02,.16]),Ck=[.36,.26,.22,.16];function wk(e,t){let n=0;for(let e=0;e<bk;e++)e!==t&&(n+=Ck[e]);e*=n;for(let n=0;n<bk;n++)if(n!==t&&(e-=Ck[n])<0)return n;return t===3?2:3}var Q=new Float64Array(48),Tk=0,Ek=4,eA=8,tA=12,nA=16,rA=20,iA=24,aA=28,oA=32;Q[39]=1;var sA=rb*.985,cA=.992,lA=1.08,uA=Math.PI*2,dA=b6-g6;function fA(){X[10]=pA(Y[24],Y[25],Y[26],Y[27],Y[28],Y[29],Y[30],Y[31],Y[32])}function pA(e,t,n,r,i,a,o,s,c){let l=e-r,u=t-i,d=n-a,f=-(l*o+d*s),p=(l*l+u*u+d*d+lb*lb-sA*sA)/(2*lb),m=ub+c;if(f*Math.cos(m)+u*Math.sin(m)>=p)return 0;let h=Math.sqrt(f*f+u*u);if(p>h)return 99;let g=Math.atan2(u,f)-Math.acos(p/h)-m;return g<0?99:g}function mA(e,t,n,r){let i=e[t+hD],a=e[t+gD];return i===0&&a===0?0:Math.atan((i*n+a*r)/Math.sqrt(1-i*i-a*a))}var hA=class{skeleton=e6;boneCount=t6;maxUnits;origin;secondary;S;BQ;BP;cloth;rag;terrain;flat=!0;windX=.9;windZ=.35;ke=new Float64Array(rk.length);sc=new Float64Array(yk.length*4);coefDt=-1;frame=0;aimInSeconds;idleVariety;hT=NaN;hC=1;hS=0;constructor(e,t={}){this.maxUnits=e,this.S=new Float64Array(e*fO),this.BQ=new Float64Array(e*t6*4),this.BP=new Float64Array(e*t6*3),this.origin=new Float32Array(e*3),this.secondary=new Float32Array(e*4),this.cloth=v5(e),this.rag=l9(e),this.terrain=t.terrain??(()=>0),this.flat=!t.terrain,this.aimInSeconds=Math.max(.02,(t.windupSeconds??.05)*.85),this.idleVariety=E4(t.idleVariety??1)}setTerrain(e){this.terrain=e??(()=>0),this.flat=!e}setIdleCarry(e,t){let n=this.S,r=e*fO;n[r+CE]=t<0?0:t>=bk?3:t|0,this.carryTarget(r,n[r+wE])}setWind(e,t){this.windX=e,this.windZ=t}beginFrame(){this.frame++}lodForDistance(e){return e<45?0:e<90?1:2}spawn(e,t,n,r,i){let a=this.S,o=e*fO;a.fill(0,o,o+fO);let s=e=>_t(ht(t,e));a[o+mS]=t>>>0,a[o+vT]=.8+.5*s(1),a[o+yT]=.5+.65*s(2),a[o+bT]=.19+.13*s(3),a[o+xT]=-.05+.15*s(4),a[o+ST]=-.1+.2*s(5),a[o+CT]=.6+.9*s(6),a[o+wT]=-.2+.4*s(7),a[o+TT]=.9+.2*s(8),a[o+ET]=s(9)*6.283,a[o+eE]=s(10)<.7?1:-1,a[o+tE]=.95+.1*s(17),a[o+nE]=.955+.09*s(18),a[o+rE]=.82+.36*s(19),a[o+iE]=.03*s(20)*s(20),a[o+aE]=-.16+.32*s(21),a[o+oE]=.6+.8*s(22),a[o+sE]=-.5+s(23),a[o+cE]=(s(24)-.5)*.5,a[o+xw]=a[o+eE],a[o+nC]=s(11),a[o+yw]=s(12)*6.283,a[o+hS]=s(13)*50;let c=this.idleVariety;a[o+iD]=c,a[o+nD]=1,s(26)<.26*c?(a[o+yT]=.1+.3*s(2),a[o+nD]=.25+.3*s(27),a[o+vT]=.95+.4*s(1)):c>0&&(a[o+vT]=.88+.42*s(1)),a[o+tD]=(-.1+.3*s(28))*c,a[o+rD]=1-.45*s(29)*c,a[o+eD]=c>0?wk(s(25),-1):0,a[o+CE]=a[o+eD],this.carryTarget(o,0);for(let e=0;e<6;e++)a[o+xE+e]=a[o+SE+e];a[o+mw]=.6+7.5*s(15),a[o+hw]=(s(16)<.5?-1:1)*a[o+rD]*(.6+.4*s(30)),a[o+gw]=a[o+hw],s(31)<.22*c?(a[o+fw]=(s(32)<.5?-1:1)*(.3+.4*s(33)),a[o+EE]=2,a[o+dw]=.4+1.6*s(14)):(a[o+fw]=(s(32)-.5)*.2*c,a[o+dw]=.5+8*s(14));for(let e=0;e<2;e++){let t=o+dO+e*uO,n=e===0?1:-1;a[t+rO]=n*(-.01+.05*s(34+e))*c,a[t+iO]=(-.05+.1*s(36+e))*c,a[t+aO]=n*(-.1+.28*s(38+e))*c}a[o+_S]=n,a[o+vS]=r;let l=this.terrain(n,r);a[o+TS]=l;let u=i+this.blade(o);a[o+ES]=u,a[o+tC]=u,a[o+rw]=i-.2+a[o+tD],a[o+sw]=i+a[o+fw]+a[o+cE];for(let e=0;e<2;e++){let t=o+dO+e*uO;this.home(o,e,n,r,u),a[t+aD]=1,a[t+oD]=X[0],a[t+cD]=X[1],a[t+lD]=X[2],a[t+sO]=X[2],a[t+cO]=Math.sin(X[2]),a[t+lO]=Math.cos(X[2]),a[t+sD]=this.terrain(X[0],X[1]),a[t+fD]=1,a[t+CD]=1,a[t+xD]=1,this.groundNormal(t),a[t+hD]=a[t+_D],a[t+gD]=a[t+vD]}a[o+lT]=n,a[o+uT]=l,a[o+dT]=r,this.origin[e*3]=n,this.origin[e*3+1]=l,this.origin[e*3+2]=r,this.cloth.init[e]=0,this.cloth.acc[e]=0,this.cloth.time[e]=0,this.rag.state[e]=0,this.rag.acc[e]=0,this.rag.time[e]=0,this.rag.quiet[e]=0,this.secondary.fill(0,e*4,e*4+4),a[o+pT]=e%6,a[o+fS]=1;let d=e*t6*4;for(let e=0;e<t6;e++)this.BQ[d+e*4]=0,this.BQ[d+e*4+1]=0,this.BQ[d+e*4+2]=0,this.BQ[d+e*4+3]=1;gA.x=n,gA.z=r,gA.yaw=i,this.update(e,gA,1e-4)}blade(e){return(this.S[e+xw]>0?-.36:.1)*this.S[e+nD]+this.S[e+aE]}home(e,t,n,r,i){let a=this.S,o=t===0?1:-1,s=a[e+xw]>0==(t===0),c=e+dO+t*uO,l=o*(s?.135:.165)*a[e+vT]+a[c+rO],u=.13+(s?.17:-.19)*a[e+yT]+a[c+iO];i!==this.hT&&(this.hT=i,this.hC=Math.cos(i),this.hS=Math.sin(i));let d=this.hC,f=this.hS;X[0]=n+d*l+f*u,X[1]=r-f*l+d*u,X[2]=i+o*(s?.1:.44)+a[c+aO]}carryTarget(e,t){let n=this.S,r=n[e+CE]|0,i=r*6,a=r*3,o=n[e+iD],s=t>0?this.rndK(e,6e3+t*4)-.5:0,c=t>0?this.rndK(e,6001+t*4)-.5:0,l=t>0?this.rndK(e,6002+t*4)-.5:0;n[e+SE]=xk[i],n[e+SE+1]=xk[i+1]+Sk[a+1]*n[e+sE]+.016*l*o,n[e+SE+2]=xk[i+2],n[e+SE+3]=xk[i+3]+Sk[a]*n[e+wT]+.09*s*o,n[e+SE+4]=xk[i+4]+Sk[a+2]*n[e+sE]+.1*c*o,n[e+SE+5]=xk[i+5]}idleShift(e){let t=this.S,n=++t[e+wE],r=4e3+n*16,i=t[e+iD];t[e+mw]+=3.6+5.6*this.rndK(e,r);let a=this.rndK(e,r+1)<.74,o=t[e+hw]>0===a?-1:1;if(t[e+hw]=o*t[e+rD]*(.55+.45*this.rndK(e,r+2)),this.rndK(e,r+3)<.45+.3*i&&(t[e+vw]=(a?.62:.2)+.36*this.rndK(e,r+4)),i<=0)return;let s=this.rndK(e,r+5);if(s<.24*i){let i=t[e+eD];t[e+CE]=t[e+CE]!==i&&this.rndK(e,r+6)<.55?i:wk(this.rndK(e,r+7),t[e+CE]),this.carryTarget(e,n)}else s<.7&&this.carryTarget(e,n)}idleLook(e){let t=this.S,n=9e3+ ++t[e+TE]*8,r=t[e+iD],i=t[e+EE],a=this.rndK(e,n+1),o=this.rndK(e,n+2),s=this.rndK(e,n+3);i===0&&r>0?(t[e+fw]=(this.rndK(e,n)<.5?-1:1)*(.3+.42*a)*r,t[e+pw]=(o-.5)*.16,t[e+dw]+=.8+1.5*s,t[e+EE]=this.rndK(e,n+4)<.4?1:2):i===1?(t[e+fw]=(t[e+fw]>0?-1:1)*(.28+.4*a)*r,t[e+pw]=(o-.5)*.16,t[e+dw]+=.7+1.3*s,t[e+EE]=2):(t[e+fw]=(a-.5)*.22*r,t[e+pw]=(o-.6)*.1,t[e+dw]+=(3.2+6.5*s)*t[e+CT],t[e+EE]=0)}groundNormal(e){let t=this.S;if(this.flat){t[e+_D]=0,t[e+vD]=0;return}let n=t[e+oD],r=t[e+cD],i=this.terrain,a=.12,o=(i(n+a,r)-i(n-a,r))/(2*a),s=(i(n,r+a)-i(n,r-a))/(2*a),c=1/Math.sqrt(1+o*o+s*s);t[e+_D]=T4(-o*c,-.5,.5),t[e+vD]=T4(-s*c,-.5,.5)}rnd(e){let t=this.S;return _t(mt((t[e+mS]^Math.imul(t[e+gS]++|0,0x9e3779b1))>>>0))}rndK(e,t){return _t(ht(this.S[e+mS],t|0))}prepare(e){if(e!==this.coefDt){this.coefDt=e;for(let t=0;t<rk.length;t++)this.ke[t]=1-Math.exp(-e/rk[t]);for(let t=0;t<yk.length;t++)r3(this.sc,t*4,yk[t][0],yk[t][1],e)}}update(e,t,n){let r=this.S,i=e*fO;r[i+fS]===0&&this.spawn(e,e*7919+17,t.x,t.z,t.yaw);let a=this.flat?0:this.terrain(t.x,t.z);this.origin[e*3]=t.x,this.origin[e*3+1]=a,this.origin[e*3+2]=t.z;let o=t.lod|0;if(o>0&&!t.shot&&!t.hit&&(t.state!==uS.Dead||r[i+pS]!==0)){if(r[i+fT]+=n,r[i+pT]++%(o+1)!==0)return!1;n=r[i+fT]}else o=o>0?o:0;r[i+fT]=0,n>.1&&(n=.1),n<1e-6&&(n=1e-6);let s=e*t6*4,c=e*t6*3;if(t.state===uS.Dead){if(r[i+pS]===0){r[i+pS]=1;let n=t.hit?t.hitDirX:0,a=t.hit?t.hitDirZ:0,o=Math.hypot(n,a);o>1e-6?(n/=o,a/=o):(n=-Math.sin(r[i+ES])*.4,a=-Math.cos(r[i+ES])*.4),sS(this.rag,e,this.BQ,this.BP,s,c,r[i+yS],r[i+bS],n,a,t.hit?Math.max(.6,t.hitStrength):.8,this.rnd(i))}return lS(this.rag,e,n,this.BQ,this.BP,s,c,this.terrain),e7(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+ET],this.terrain,c8,4),!0}return r[i+pS]!==0&&this.spawn(e,r[i+mS],t.x,t.z,t.yaw),this.prepare(n),this.alive(e,t,n),e7(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+ET],null,o<2?c8:c8*2,o===0?3:2),r[i+lT]=t.x,r[i+uT]=a,r[i+dT]=t.z,!0}alive(e,t,n){let r=this.S,i=e*fO,a=this.ke,o=this.sc,s=this.BQ,c=this.BP,l=e*t6*4,u=e*t6*3,d=this.terrain,f=this.flat,p=t.x,m=t.z,h=t.vx,g=t.vz,_=t.state;r[i+hS]+=n;let v=Math.sqrt(h*h+g*g),y=r[i+rC]>.5,b=v>(y?.2:.4);r[i+rC]=+!!b;let x=r[i+yS],S=r[i+bS],C=h-x,w=g-S,T=Math.sqrt(C*C+w*w),E=Math.sqrt(x*x+S*S),D=p-r[i+_S],O=m-r[i+vS];if(D*D+O*O>2.25+4*v*v*n*n){this.spawn(e,r[i+mS],p,m,t.yaw);return}let k=b&&y&&T>.3*Math.max(v,E)+.4;r[i+_S]=p,r[i+vS]=m,r[i+yS]=h,r[i+bS]=g,r[i+xS]+=(h-r[i+xS])*a[mO],r[i+SS]+=(g-r[i+SS])*a[mO],r[i+CS]+=(h-r[i+CS])*a[hO],r[i+wS]+=(g-r[i+wS])*a[hO];let A=r[i+xS],j=r[i+SS],M=A-r[i+CS],N=j-r[i+wS],P=f?0:d(p,m);r[i+TS]+=(P-r[i+TS])*a[gO];let F=r[i+TS],I=r[i+iC]+=(+!!b-r[i+iC])*a[_O],L=r[i+aC]+=((b?t3(1.4,4.4,v):0)-r[i+aC])*a[vO];if(r[i+bw]+=((b?E4(v/5):0)-r[i+bw])*a[EO]*(b?1:.35),T>.5&&(r[i+ww]-=C*.5,r[i+Tw]-=w*.5,r[i+nT]-=C*.14,r[i+iT]-=w*.14,r[i+rT]-=T*.1,r[i+sT]-=C*.5,r[i+cT]-=w*.5,!b&&y?r[i+vC]-=.2*E:b&&!y?r[i+vC]-=.13*v:r[i+vC]-=.05*T),t.hit){let e=t.hitDirX,n=t.hitDirZ,a=Math.hypot(e,n),o=t.hitStrength>0?t.hitStrength:1;a>1e-6?(e/=a,n/=a):(e=-Math.sin(r[i+ES]),n=-Math.cos(r[i+ES])),r[i+wC]+=e*13*o,r[i+TC]+=n*13*o,r[i+iw]+=(e*Math.cos(r[i+ES])-n*Math.sin(r[i+ES]))*7*o,r[i+ww]-=e*6*o,r[i+Tw]-=n*6*o,r[i+vC]-=.7*o,r[i+nT]+=e*.5*o,r[i+iT]+=n*.5*o,r[i+rT]-=.35*o,r[i+sT]+=e*1.5,r[i+cT]+=n*1.5}Y[39]=0,i3(r,i+Sw,i+ww,o,fk*4),Y[39]=0,i3(r,i+Cw,i+Tw,o,fk*4),Y[39]=0,i3(r,i+Ew,i+nT,o,pk*4),Y[39]=0,i3(r,i+eT,i+rT,o,pk*4),Y[39]=0,i3(r,i+tT,i+iT,o,pk*4),Y[39]=0,i3(r,i+aT,i+sT,o,mk*4),Y[39]=0,i3(r,i+oT,i+cT,o,mk*4),Y[39]=0,i3(r,i+SC,i+wC,o,ck*4),Y[39]=0,i3(r,i+CC,i+TC,o,ck*4),Y[39]=0,i3(r,i+_C,i+vC,o,sk*4),Y[39]=0,i3(r,i+EC,i+ew,o,lk*4);let R=r[i+SC],z=r[i+CC],B=r[i+EC];this.secondary[e*4]=r[i+aT]*.012,this.secondary[e*4+1]=r[i+vC]*-.01,this.secondary[e*4+2]=r[i+oT]*.012,this.secondary[e*4+3]=B>0?B>1?1:B:0;{let e=Math.sqrt(M*M+N*N),t=Math.sqrt(A*A+j*j),n=e>1e-4&&t>1e-4?.5+.5*(M*A+N*j)/(e*t):.5,a=.114*r[i+TT],s=.075*n,c=A*a+M*s,l=j*a+N*s,u=Math.sqrt(c*c+l*l);u>.78&&(c*=.78/u,l*=.78/u),Y[39]=c,i3(r,i+pC,i+hC,o,ok*4),Y[39]=l,i3(r,i+mC,i+gC,o,ok*4)}let ee=r[i+pC],te=r[i+mC],V=t.yaw,ne=t.hasAim,re=V;if(ne){let e=t.aimX-p,n=t.aimZ-m;e*e+n*n<.16?ne=!1:re=Math.atan2(e,n)}ne||t.shot||_===uS.Windup||_===uS.Backswing||_===uS.Aiming?r[i+sC]=2.5:r[i+sC]>0&&(r[i+sC]-=n);let H=ne&&(r[i+bE]<.5||_===uS.Windup&&r[i+yE]!==uS.Windup);if(r[i+bE]=+!!ne,r[i+yE]=_,!ne)r[i+pE]=0;else if(H){let e=w4(re-.36-r[i+rw]);(Math.abs(e)>.3||r[i+oC]<.85)&&(r[i+mE]=_===uS.Windup?this.aimInSeconds:this.aimInSeconds*(1.3+.9*r[i+oE]),r[i+pE]=1e-9,r[i+hE]=r[i+rw],r[i+gE]=r[i+oC],r[i+vE]=r[i+aw],r[i+_E]=Math.abs(e)>2.5||e>=0?1:-1)}let U=-1;if(r[i+pE]>0){let e=(r[i+pE]+=n)/r[i+mE];(e>=1||t.shot)&&(e=1,r[i+pE]=0),U=e*(.55+e*(1.35-.9*e))}{let e=+!!ne,n=r[i+oC];r[i+oC]=U>=0?r[i+gE]+(1-r[i+gE])*U*U:t.shot&&ne?1:n+(e-n)*(e>n?a[yO]:a[bO])}let W=r[i+oC],ie=b?Math.atan2(h,g):0,ae=ne?re:b?ie:V,oe;if(b){let e=w4(ie-ae),t=Math.abs(e),n=r[i+cC]>.5;(n?t<1.75:t>2.15)&&(n=!n),r[i+cC]=+!!n,oe=n?ae+(e-(e>0?Math.PI:-Math.PI))*.6:ae+T4(e,-.9,.9)*.8}else r[i+cC]=0,oe=ae+this.blade(i);r[i+tC]=oe;{let e=w4(oe-r[i+ES]);U>=0&&e*r[i+_E]<0&&Math.abs(e)>1.6&&(e+=uA*r[i+_E]);let t=-e,n=r[i+eC],a=ak*4,s=o[a]*t+o[a+1]*n;r[i+eC]=o[a+2]*t+o[a+3]*n,r[i+ES]+=s-t}let se=ae+n3(n3(-.2+r[i+tD],0,I),-.36,W);if(U>=0){let e=r[i+_E],t=w4(se-r[i+hE]);t*e<0&&Math.abs(t)>1.6&&(t+=uA*e);let a=r[i+rw];r[i+rw]=r[i+hE]+t*U,r[i+iw]=U>=1?T4(t*9,-16,16)*(.25+.5*r[i+oE]):(r[i+rw]-a)/n;let o=.95,s=w4(r[i+rw]-r[i+ES]);s>o?(r[i+ES]+=s-o,r[i+eC]<3&&(r[i+eC]=3)):s<-.95&&(r[i+ES]+=s+o,r[i+eC]>-3&&(r[i+eC]=-3))}let ce=r[i+ES];if(U<0){let e=-w4(se-r[i+rw]),t=r[i+iw],n=uk*4,a=o[n]*e+o[n+1]*t;r[i+iw]=o[n+2]*e+o[n+3]*t,r[i+rw]+=a-e;let s=w4(r[i+rw]-ce);s>1.3?(r[i+rw]=ce+1.3,r[i+iw]>0&&(r[i+iw]*=.5)):s<-1.3&&(r[i+rw]=ce-1.3,r[i+iw]<0&&(r[i+iw]*=.5))}let le=w4(r[i+rw]-ce),ue=Math.cos(oe),de=Math.sin(oe);this.hT=oe,this.hC=ue,this.hS=de;let fe=.3,pe=.2,me=.5,he=0,ge=.4,_e=0,ve=0;if(b){let e=!y||k;e&&(r[i+lE]=-.12+.62*this.rndK(i,313+7*++r[i+uE]));let t=r[i+lE]*a[tk]*(nk/n);r[i+lE]*=1-a[tk],fe=(.262+.19*Math.exp(-v/2.2))*r[i+tE]/(1+t),_e=h/v,ve=g/v;let o=_e*de+ve*ue,s=o>0?o:0,c=(.6+.24*s)*r[i+nE];pe=Math.min(1.2*fe,c/v),me=pe/(2*fe),he=v*pe,ge=n3(.5,n3(.37,.285,L),s);let l=n;if(e){let e=D-x*n,t=O-S*n;l=T>1e-6?T4((e*C+t*w)/(T*T),0,n):0,this.resync(i,p-h*l,m-g*l,_e,ve,fe,me,he,ge,oe)}let u=r[i+nC]+l/(2*fe);u-=Math.floor(u),r[i+nC]=u,r[i+lC]=me}else y&&this.onStop(i,x,S,E);let ye=r[i+nC];{let e=ye*uA,t=a[wO],n=r[i+lC]*.5;r[i+uC]+=(Math.cos(e)*I-r[i+uC])*t,r[i+dC]+=(Math.sin(e)*I-r[i+dC])*t,r[i+fC]+=(Math.cos(2*(e-n*uA))*I-r[i+fC])*t}let be=r[i+uC],xe=r[i+dC],Se=r[i+fC],Ce=r[i+lC]*Math.PI,we=be*Math.cos(Ce)+xe*Math.sin(Ce),Te=r[i+bw];r[i+yw]+=n*uA*(r[i+bT]+.55*Te);let Ee=Math.sin(r[i+yw])*(.7+1.5*Te),et=(1-I)*(1-.7*W),tt=r[i+hS],nt=r[i+ET]*40,rt=Math.sin(tt*.83+nt)*et,it=Math.sin(tt*.47+nt*1.7)*et;if(!b){(r[i+mw]-=n)<=0&&this.idleShift(i),(r[i+dw]-=n)<=0&&this.idleLook(i);let e=vk*4,t=o[e],a=o[e+1],s=o[e+2],c=o[e+3];for(let e=i+xE,n=i+SE,o=e+6;e<o;e++,n++){let i=r[e]-r[n],o=r[e+6];r[e]=r[n]+t*i+a*o,r[e+6]=s*i+c*o}}Y[39]=r[i+hw],i3(r,i+gw,i+_w,o,hk*4);let at=r[i+gw]*(1-I),ot=.034-.016*L+(.016*W+r[i+iE])*(1-I)+.016*Math.abs(at),st=n3(-.012,.024,t3(1.5,3.5,v)),ct=Math.cos(ce),lt=Math.sin(ce),ut=we*n3(.026,.01,L)+at*.064,dt=p+(r[i+CS]-A)*.03+ct*ut+R*.13,ft=m+(r[i+wS]-j)*.03-lt*ut+z*.13;Y[39]=r[i+xC],i3(r,i+yC,i+bC,o,gk*4);let pt=0,mt=F+T6[r6*3+1]-ot-st*Se+r[i+_C]+Ee*.004-r[i+yC],ht=-.11*L*be-.05*(I-L)*be,gt=.05*we+.092*at;Y[38]=ce+ht,f3(Q,Tk),Y[35]=gt,u3(Q,Tk,Q,Tk),Y[36]=ee*.34+R*.12,Y[37]=te*.34+z*.12,d3(s,l+r6*4,Q,Tk),Y[0]=pb,Y[1]=mb,Y[2]=hb,h3(s,l+r6*4);let _t=X[0],vt=X[1],yt=X[2];Y[0]=-pb,Y[1]=mb,Y[2]=hb,h3(s,l+r6*4);let bt=X[0],xt=X[1],St=X[2],Ct=!1;for(let e=0;e<2;e++){let t=i+dO+e*uO,o=e===0?1:-1,s=dt+(e===0?_t:bt),c=mt+(e===0?vt:xt),l=ft+(e===0?yt:St),u=r[t+aD]>.5,_=0,v=0,y=0,x=0,S=!1;if(b){let a=ye+.5*e;a-=Math.floor(a);let b=r[t+yD];if(r[t+yD]=a,_=(1-a)*2*fe,u){r[t+SD]+=n;let e=a>=me;if(!e){let n=r[t+cO],i=r[t+lO];Y[24]=s,Y[25]=c,Y[26]=l,Y[27]=r[t+oD],Y[28]=r[t+sD]+cb,Y[29]=r[t+cD],Y[30]=n,Y[31]=i,Y[32]=mA(r,t,n,i),fA(),X[10]>lA&&(r[t+oD]-s)*_e+(r[t+cD]-l)*ve<.1&&(e=!0)}e&&(u=!1,r[t+aD]=0,r[t+fD]=0,r[t+nO]=0,r[t+pD]=Math.max(_,.06),r[t+bD]=n3(.07,.25,L),r[t+oO]=1)}else a<b-.3&&(S=!0,_=-a*2*fe);if(!u){x=oe+o*.07;let e=o*n3(.1,.05,L),n=p+h*_,a=m+g*_;v=n+_e*ge*he+ue*e+Math.sin(x)*-sb,y=a+ve*ge*he-de*e+Math.cos(x)*-sb;{let e=v+Math.sin(x)*sb-(s+h*(_>0?_:0)),n=y+Math.cos(x)*sb-(l+g*(_>0?_:0)),a=e*e+n*n,o=sA*(f?.995:.97),u=(f?0:d(v,y))+ob+cb+(a<o*o?Math.sqrt(o*o-a):0),p=(c+r[i+yC]-u)*e3(r[t+fD]*1.6);p>pt&&(pt=p)}}}else u?r[t+SD]+=n:(_=r[t+mD]-=n,this.home(i,e,p,m,oe),v=X[0],y=X[1],x=X[2],_<=0&&(S=!0));if(!u){if(S)r[t+oD]=v,r[t+cD]=y,r[t+lD]=r[t+lD]+w4(x-r[t+lD]),r[t+sD]=f?0:d(v,y),r[t+aD]=1,r[t+fD]=1,r[t+SD]=0,r[t+xD]++,this.groundNormal(t),u=!0,b?r[i+vC]-=.05*L:r[i+mT]=.05;else{Ct=!0;let e=r[t+pD],n=1-_/e;n=n<0?0:n>1?1:n;let i=r[t+fD];n<i&&(n=i);let a=e3(n),o=e3(i),s=o<.9995?(a-o)/(1-o):1;r[t+oD]+=(v-r[t+oD])*s,r[t+cD]+=(y-r[t+cD])*s,r[t+lD]+=w4(x-r[t+lD])*s,r[t+fD]=n,r[t+sD]=f?0:d(r[t+oD],r[t+cD])}}let C=r[t+fD],w=u?0:(r[t+nO]+r[t+bD]*6.75*C)*(1-C)*(1-C);r[t+dD]+=(w-r[t+dD])*a[xO];{let e=w4(r[t+lD]-ce-o*.2);e>1.15?r[t+lD]-=e-1.15:e<-1.15&&(r[t+lD]-=e+1.15)}{let e=r[t+lD];e!==r[t+sO]&&(r[t+sO]=e,r[t+cO]=Math.sin(e),r[t+lO]=Math.cos(e))}}if(!b&&(r[i+mT]>0&&(r[i+mT]-=n),r[i+vw]>0&&(r[i+vw]-=n)<=0&&(r[i+vw]=-1),!Ct&&r[i+mT]<=0)){let e=-1,t=.15,n=0,a=!1;for(let o=0;o<2;o++){let s=i+dO+o*uO;this.home(i,o,p,m,oe);let c=r[s+oD]-X[0],l=r[s+cD]-X[1],u=Math.sqrt(c*c+l*l),d=u+.22*Math.abs(w4(r[s+lD]-X[2])),f=dt+(o===0?_t:bt),h=mt+(o===0?vt:xt),g=ft+(o===0?yt:St),_=r[s+cO],v=r[s+lO];if(Y[24]=f,Y[25]=h,Y[26]=g,Y[27]=r[s+oD],Y[28]=r[s+sD]+cb,Y[29]=r[s+cD],Y[30]=_,Y[31]=v,Y[32]=mA(r,s,_,v),fA(),X[10]>lA&&(d+=1),r[i+vw]<0&&r[i+hw]>0==(o===1)&&d<1){let t=r[i+wE],c=r[i+iD],l=o===0?1:-1,u=0;for(let e=0;e<3;e++){let n=5e3+t*16+e*4;if(r[s+rO]=l*(-.025+.09*this.rndK(i,n))*(.5+.5*c),r[s+iO]=(-.08+.17*this.rndK(i,n+1))*(.5+.5*c),r[s+aO]=l*(-.12+.34*this.rndK(i,n+2))*c,this.home(i,o,p,m,oe),(u=Math.sqrt((r[s+oD]-X[0])*(r[s+oD]-X[0])+(r[s+cD]-X[1])*(r[s+cD]-X[1])))>.045)break}if(u>.02){e=o,n=u,a=!0;break}}d>t&&(t=d,e=o,n=u)}if(r[i+vw]<0&&(r[i+vw]=0),e>=0){let t=i+dO+e*uO,o=a?T4(.27+.55*n,.28,.36):T4(.115+.2*n,.115,.23);r[t+aD]=0,r[t+fD]=0,r[t+nO]=0,r[t+pD]=o,r[t+mD]=o,r[t+bD]=a?.028+.14*n:.03+.11*Math.min(n,.7),r[t+oO]=a?.4:1}}for(let e=0;e<2;e++){let t=i+dO+e*uO;if(r[t+tO]=0,r[t+aD]<.5)continue;let n=dt+(e===0?_t:bt),a=mt+(e===0?vt:xt),o=ft+(e===0?yt:St),s=r[t+cO],c=r[t+lO],l=r[t+oD],u=r[t+sD]+cb,d=r[t+cD],p=mA(r,t,s,c);if(!f){let e=l+s*sb-n,t=d+c*sb-o;if(e*s+t*c>0){let n=e*e+t*t,o=sA*.97,s=a+r[i+yC]-(u+ob+(n<o*o?Math.sqrt(o*o-n):0));s>pt&&(pt=s)}}let m=(Y[24]=n,Y[25]=a,Y[26]=o,Y[27]=l,Y[28]=u,Y[29]=d,Y[30]=s,Y[31]=c,Y[32]=p,fA(),X[10]);if(m>lA){let e=m>50&&(n-l)*s+(o-d)*c<0?0:lA,t=ub+e+p,r=l-s*lb*Math.cos(t),i=u+lb*Math.sin(t),f=d-c*lb*Math.cos(t),h=r-n,g=i-a,_=f-o,v=Math.sqrt(h*h+g*g+_*_),y=v-sA*.998;y>0&&(dt+=h/v*y,mt+=g/v*y,ft+=_/v*y),m=e}r[t+tO]=m}r[i+xC]=pt>.45?.45:pt,c[u+n6*3]=p,c[u+n6*3+1]=F,c[u+n6*3+2]=m,Y[38]=ce,f3(s,l+n6*4),c[u+r6*3]=dt,c[u+r6*3+1]=mt,c[u+r6*3+2]=ft;let wt=0;if(ne){let e=t.aimX-p,n=t.aimZ-m;wt=Math.atan2(t.aimY-(mt+.42),Math.sqrt(e*e+n*n)),wt=T4(wt,-1,1)}U>=0?(r[i+aw]=r[i+vE]+(wt-r[i+vE])*U,r[i+ow]=0):(Y[39]=wt,i3(r,i+aw,i+ow,o,uk*4)),t.shot&&ne&&(r[i+aw]=wt);let Tt=r[i+aw];le+=(.11*L+.05*(I-L)+.13*L)*be,le-=.05*B,le+=.06*rt,le+=.14*T4(w4(r[i+sw]-V-r[i+cE]),-.8,.8)*et,r[i+_T]=le;let Et=r[i+xT]*(1-.6*I);Y[33]=le*.4-ht*.5,c3(Q,Tk,s,l+r6*4),Y[34]=Et+.03*W-Tt*.12-Ee*.01+.02*it,l3(Q,Tk,Q,Tk),Y[35]=-gt*.8,u3(Q,Tk,Q,Tk),Y[36]=ee*.28+R*.3,Y[37]=te*.28+z*.3,d3(s,l+i6*4,Q,Tk),Y[33]=le*.6-ht*.5,c3(Q,Tk,s,l+i6*4),Y[34]=Et*.6+.05*W-Tt*.2-Ee*.022-.035*B+.015*it,l3(Q,Tk,Q,Tk),Y[35]=-gt*.6+.03*we*L,u3(Q,Tk,Q,Tk),Y[36]=ee*.38+R*.5,Y[37]=te*.38+z*.5,d3(s,l+a6*4,Q,Tk),this.fk(l,u,i6,r6),this.fk(l,u,a6,i6);let en=ce+le,tn=c[u+a6*3],nn=c[u+a6*3+1],rn=c[u+a6*3+2];{let e,n=0,a=nn+.38;if(ne)e=re,n=wt*.9;else if(t.hasLook){let r=t.lookX-p,i=t.lookZ-m;e=Math.atan2(r,i),n=T4(Math.atan2(t.lookY-a,Math.sqrt(r*r+i*i)+.3),-.6,.6)}else b?(e=ie,n=.04):(e=V+T4(r[i+fw]+r[i+cE],-.8,.8),n=r[i+pw]);let c=(b||ne||t.hasLook?dk:_k)*4;{let t=-w4(e-r[i+sw]),n=r[i+cw],a=c,s=o[a]*t+o[a+1]*n;r[i+cw]=o[a+2]*t+o[a+3]*n,r[i+sw]+=s-t;let l=w4(r[i+sw]-en);l>1.25?r[i+sw]=en+1.25:l<-1.25&&(r[i+sw]=en-1.25)}Y[39]=n,i3(r,i+lw,i+uw,o,c),Y[38]=r[i+sw],f3(Q,aA),Y[34]=-r[i+lw]+.1*W-.05*L+.02*B,l3(Q,aA,Q,aA);let d=w4(r[i+sw]-en);Y[35]=r[i+ST]*(1-W)+.13*W-d*.08+.035*we*L,u3(Q,aA,Q,aA),Y[36]=ee*.26+r[i+Sw]*.02-R*.35,Y[37]=te*.26+r[i+Cw]*.02-z*.35,d3(s,l+s6*4,Q,aA),Y[52]=.45,m3(s,l+o6*4,s,l+a6*4,s,l+s6*4),this.fk(l,u,o6,a6),this.fk(l,u,s6,o6)}for(let e=0;e<2;e++){let t=i+dO+e*uO,n=e===0?1:-1,o=e*dA,d=g6+o,p=_6+o,m=v6+o,h=y6+o,g=dt+(e===0?_t:bt),_=mt+(e===0?vt:xt),v=ft+(e===0?yt:St),y=r[t+aD]>.5,x=1;y||(x=e3(r[t+fD]*2-1),!f&&x>0&&this.groundNormal(t)),r[t+hD]+=(r[t+_D]*x-r[t+hD])*a[CO],r[t+gD]+=(r[t+vD]*x-r[t+gD])*a[CO];let S=r[t+hD],C=r[t+gD],w=Math.sqrt(1-S*S-C*C),T=r[t+lD],E=r[t+cO],D=r[t+lO];Y[38]=T,f3(Q,Tk);{let e=1+w,t=1/Math.sqrt(C*C+S*S+e*e);Q[oA]=C*t,Q[33]=0,Q[34]=-S*t,Q[35]=e*t,o3(Q,Ek,Q,oA,Q,Tk)}let O=r[t+dD],k=r[t+oD],A=r[t+sD]+cb+O,j=r[t+cD],M=r[t+uD];if(y){Y[0]=0,Y[1]=ob,Y[2]=sb,h3(Q,Ek);let e=(g-k-X[0])*E+(v-j-X[2])*D,n=r[t+tO],i=t3(.1,.5,e)*n3(.55,.95,L)*(b?1:.8);(M+=((i>n?i:n)-M)*a[SO])<n&&(M=n),r[t+CD]+=(1-r[t+CD])*a[TO]}else{let e=r[t+fD],n=r[t+oO],i=n3(.45,1.25,L)*n,o=-n3(.3,.1,L)*n,s=e<.3?i:n3(i,o,e3((e-.3)/.6));M+=(s-M)*a[ek],r[t+CD]+=(0-r[t+CD])*a[TO]}r[t+uD]=M,Y[34]=M,l3(Q,eA,Q,Ek);let N=k,P=A,F=j;if(M<0){Y[0]=0,Y[1]=db,Y[2]=fb,h3(Q,Ek);let e=X[0],t=X[1],n=X[2];Y[0]=0,Y[1]=db,Y[2]=fb,h3(Q,eA),N+=e-X[0],P+=t-X[1],F+=n-X[2]}Y[0]=0,Y[1]=ob,Y[2]=sb,h3(Q,eA);let I=N+X[0],R=P+X[1],z=F+X[2],B=ce+n*.2+T4(w4(r[t+lD]-ce-n*.2),-1.5,1.5)*.5,ee=Math.sin(B),te=Math.cos(B);Y[12]=g,Y[13]=_,Y[14]=v,Y[15]=I,Y[16]=R,Y[17]=z,Y[18]=tb,Y[19]=nb,Y[20]=ee,Y[21]=.06,Y[22]=te,Y[23]=cA,x3(),r[t+eO]=X[9];let V=X[0],ne=X[1],re=X[2],H=X[6],U=X[7],W=X[8];I=X[3],R=X[4],z=X[5],Y[6]=(V-g)/tb,Y[7]=(ne-_)/tb,Y[8]=(re-v)/tb,Y[9]=H,Y[10]=U,Y[11]=W,b3(s,l+d*4,0+e*2),Y[6]=(I-V)/nb,Y[7]=(R-ne)/nb,Y[8]=(z-re)/nb,Y[9]=H,Y[10]=U,Y[11]=W,b3(s,l+p*4,1+e*2),a3(s,l+m*4,Q,eA);let ie=r[t+CD];Y[34]=M>0?-M*ie:0,l3(s,l+h*4,Q,eA),c[u+d*3]=g,c[u+d*3+1]=_,c[u+d*3+2]=v,c[u+p*3]=V,c[u+p*3+1]=ne,c[u+p*3+2]=re,c[u+m*3]=I,c[u+m*3+1]=R,c[u+m*3+2]=z,Y[0]=0,Y[1]=-ob,Y[2]=-sb,h3(Q,eA);let ae=I+X[0],oe=R+X[1],se=z+X[2];c[u+h*3]=ae,c[u+h*3+1]=oe,c[u+h*3+2]=se,M<0?(Y[0]=0,Y[1]=db,Y[2]=fb,h3(Q,eA),r[t+wD]=ae+X[0],r[t+TD]=oe+X[1],r[t+ED]=se+X[2]):(r[t+wD]=ae-S*cb,r[t+TD]=oe-w*cb,r[t+ED]=se-C*cb)}let an=l+a6*4;{let e=L,n=n3(r[i+xE],-.155,I)+.022*e*be,a=n3(r[i+xE+1],0,I)+.016*e*Se+Ee*.0035,o=n3(r[i+xE+2],.09,I)-.035*e*be,d=n3(r[i+xE+3],1.12+.3*r[i+wT],I)+.1*e*xe+.03*it,f=n3(r[i+xE+4],.1,I)-.07*e*Se+.025*rt-.012*Ee*et,p=n3(r[i+xE+5],.32,I);Y[33]=d,c3(Q,tA,s,an),Y[34]=f,l3(Q,tA,Q,tA),Y[35]=p,u3(Q,tA,Q,tA),Y[0]=n,Y[1]=a,Y[2]=o,h3(s,an);let m=tn+X[0],h=nn+X[1],g=rn+X[2],_=1-.75*W;if(m+=r[i+Ew]*_,h+=r[i+eT]*_,g+=r[i+tT]*_,W>.001){Y[0]=-.135,Y[1]=.19,Y[2]=.075,h3(s,an);let e=tn+X[0],n=nn+X[1],a=rn+X[2],o=r[i+rw]+r[i+dE],c=r[i+fE];if(ne){let s=t.aimX-e,l=t.aimZ-a,u=t.aimY-n-gb.boreY,d=Math.sqrt(s*s+l*l);d<1e-4&&(s=Math.sin(ae),l=Math.cos(ae)),o=Math.atan2(s,l),c=Math.atan2(u,d>1e-4?d:1),r[i+dE]=w4(o-r[i+rw]),r[i+fE]=c}Y[38]=o,f3(Q,nA),Y[34]=-c,l3(Q,nA,Q,nA),Y[35]=.07,u3(Q,nA,Q,nA),Y[52]=W,m3(Q,tA,Q,tA,Q,nA),m+=(e-m)*W,h+=(n-h)*W,g+=(a-g)*W}if(ne){Y[0]=0,Y[1]=0,Y[2]=1,h3(Q,tA);let e=X[0],n=X[1],a=X[2];Y[0]=gb.muzzle[0]-gb.stock[0],Y[1]=gb.muzzle[1]-gb.stock[1],Y[2]=gb.muzzle[2]-gb.stock[2],h3(Q,tA);let o=t.aimX-m-X[0],s=t.aimY-h-X[1],c=t.aimZ-g-X[2],l=Math.sqrt(o*o+s*s+c*c)||1;r[i+gT]=Math.acos(T4((e*o+n*s+a*c)/l,-1,1))}else r[i+gT]=0;(B>.001||B<-.001)&&(Y[34]=-.075*B,l3(Q,tA,Q,tA),Y[33]=.03*B*r[i+tw],c3(Q,tA,Q,tA),Y[0]=0,Y[1]=0,Y[2]=-.05*B,h3(Q,tA),m+=X[0],h+=X[1],g+=X[2]),Y[0]=-gb.stock[0],Y[1]=-gb.stock[1],Y[2]=-gb.stock[2],h3(Q,tA);let v=m+X[0],y=h+X[1],b=g+X[2];Y[33]=-.16*W-.1*L-.05*B,c3(Q,Tk,s,an),Y[35]=.05*W+.028*Ee+.05*L,u3(s,l+c6*4,Q,Tk),Y[33]=-.06*W+.1*L-.1*B,c3(Q,Tk,s,an),Y[35]=-.13*W-.028*Ee-.05*L,u3(s,l+f6*4,Q,Tk),this.fk(l,u,c6,a6),this.fk(l,u,f6,a6),this.fk(l,u,l6,c6),this.fk(l,u,p6,f6),o3(Q,rA,Q,tA,Cb,0),Y[0]=Eb[0],Y[1]=Eb[1],Y[2]=Eb[2],h3(Q,rA);let x=v-X[0],S=y-X[1],C=b-X[2],w=c[u+p6*3],T=c[u+p6*3+1],E=c[u+p6*3+2];Y[0]=n3(-.5,-.78,W),Y[1]=n3(-.8,-.55,W),Y[2]=-.3+.15*W,h3(s,an),Y[12]=w,Y[13]=T,Y[14]=E,Y[15]=x,Y[16]=S,Y[17]=C,Y[18]=ib,Y[19]=ab,Y[20]=X[0],Y[21]=X[1],Y[22]=X[2],Y[23]=.985,x3();let D=X[0],O=X[1],k=X[2],A=X[3],j=X[4],M=X[5],N=X[6],P=X[7],F=X[8];Y[6]=(D-w)/ib,Y[7]=(O-T)/ib,Y[8]=(k-E)/ib,Y[9]=N,Y[10]=P,Y[11]=F,b3(s,l+p6*4,6),Y[6]=(A-D)/ab,Y[7]=(j-O)/ab,Y[8]=(M-k)/ab,Y[9]=N,Y[10]=P,Y[11]=F,b3(s,l+m6*4,7),c[u+m6*3]=D,c[u+m6*3+1]=O,c[u+m6*3+2]=k,c[u+h6*3]=A,c[u+h6*3+1]=j,c[u+h6*3+2]=M,a3(s,l+h6*4,Q,rA);let R=v+(A-x),z=y+(j-S),ee=b+(M-C);c[u+w6*3]=R,c[u+w6*3+1]=z,c[u+w6*3+2]=ee,a3(s,l+w6*4,Q,tA),Y[0]=gb.muzzle[0],Y[1]=gb.muzzle[1],Y[2]=gb.muzzle[2],h3(Q,tA),r[i+hT]=R+X[0],r[i+hT+1]=z+X[1],r[i+hT+2]=ee+X[2],Y[0]=0,Y[1]=0,Y[2]=1,h3(Q,tA),r[i+hT+3]=X[0],r[i+hT+4]=X[1],r[i+hT+5]=X[2],o3(Q,iA,Q,tA,wb,0),Y[0]=gb.foregrip[0],Y[1]=gb.foregrip[1],Y[2]=gb.foregrip[2],h3(Q,tA);let te=R+X[0],V=z+X[1],re=ee+X[2];Y[0]=e8[0],Y[1]=e8[1],Y[2]=e8[2],h3(Q,iA);let H=te-X[0],U=V-X[1],ie=re-X[2],oe=c[u+l6*3],se=c[u+l6*3+1],ce=c[u+l6*3+2];Y[0]=n3(.45,.3,W),Y[1]=n3(-.85,-.95,W),Y[2]=-.25+.3*W,h3(s,an),Y[12]=oe,Y[13]=se,Y[14]=ce,Y[15]=H,Y[16]=U,Y[17]=ie,Y[18]=ib,Y[19]=ab,Y[20]=X[0],Y[21]=X[1],Y[22]=X[2],Y[23]=.985,x3();let le=X[0],ue=X[1],de=X[2],fe=X[3],pe=X[4],me=X[5],he=X[6],ge=X[7],_e=X[8];Y[6]=(le-oe)/ib,Y[7]=(ue-se)/ib,Y[8]=(de-ce)/ib,Y[9]=he,Y[10]=ge,Y[11]=_e,b3(s,l+l6*4,4),Y[6]=(fe-le)/ab,Y[7]=(pe-ue)/ab,Y[8]=(me-de)/ab,Y[9]=he,Y[10]=ge,Y[11]=_e,b3(s,l+u6*4,5),c[u+u6*3]=le,c[u+u6*3+1]=ue,c[u+u6*3+2]=de,c[u+d6*3]=fe,c[u+d6*3+1]=pe,c[u+d6*3+2]=me,a3(s,l+d6*4,Q,iA)}if(t.shot){let e=r[i+rE]*(.85+.3*this.rnd(i)),t=(this.rnd(i)-.5)*2.4;r[i+ew]+=92*e,r[i+tw]=t+(t<0?-.4:.4),r[i+nw]=r[i+hS],r[i+vC]-=.12*e;let n=Math.sin(ae),a=Math.cos(ae),o=.7+.6*this.rnd(i);r[i+wC]-=n*.6*e*o,r[i+TC]-=a*.6*e*o,r[i+ww]+=n*.8*o,r[i+Tw]+=a*.8*o,r[i+iw]-=(2.5+3.5*this.rnd(i))*e}}fk(e,t,n,r){let i=this.BP;Y[0]=E6[n*3],Y[1]=E6[n*3+1],Y[2]=E6[n*3+2],h3(this.BQ,e+r*4),i[t+n*3]=i[t+r*3]+X[0],i[t+n*3+1]=i[t+r*3+1]+X[1],i[t+n*3+2]=i[t+r*3+2]+X[2]}resync(e,t,n,r,i,a,o,s,c,l){let u=this.S,d=e+dO,f=d+uO;for(let e=0;e<2;e++){let t=d+e*uO;u[t+aD]>.5||u[t+fD]<.5||(u[t+aD]=1,u[t+fD]=1,u[t+SD]=0,u[t+xD]++,u[t+sD]=this.flat?0:this.terrain(u[t+oD],u[t+cD]),this.groundNormal(t))}let p=u[d+aD]>.5,m=u[f+aD]>.5,h=(u[d+oD]+Math.sin(u[d+lD])*sb-t)*r+(u[d+cD]+Math.cos(u[d+lD])*sb-n)*i,g=(u[f+oD]+Math.sin(u[f+lD])*sb-t)*r+(u[f+cD]+Math.cos(u[f+lD])*sb-n)*i,_;if(p||m){let t=this.rndK(e,101+7*u[e+uE]),n=this.rndK(e,102+7*u[e+uE]),r=u[d+SD],i=u[f+SD],l=p&&m?r<.1&&i>=.1?1:i<.1&&r>=.1||t<.5==h>=g?0:1:+!p,v=l===0?h:g,y=s>1e-4?(c*s-v)/s:.5;y+=.4*n,y=y<0?0:y>.92?.92:y;let b=y*o;if(u[(l===0?f:d)+aD]<.5){let e=b+.5;e-=Math.floor(e);let t=(1-e)*2*a,n=.09;t<n&&(b=Math.max(0,b-(n-t)/(2*a)))}_=b-.5*l}else{let t=u[d+fD]>=u[f+fD]?0:1;_=1-(.065+.05*this.rndK(e,103+7*u[e+uE]))/(2*a)-.5*t}_-=Math.floor(_),u[e+nC]=_;for(let e=0;e<2;e++){let t=d+e*uO,n=_+.5*e;if(n-=Math.floor(n),u[t+yD]=n,u[t+aD]<.5){let e=(1-n)*2*a;u[t+pD]=Math.max(.06,e),u[t+nO]=u[t+dD],u[t+fD]=0,u[t+bD]=.1,u[t+oO]=1}}}onStop(e,t,n,r){let i=this.S,a=e+dO,o=a+uO,s=i[a+aD]>.5,c=i[o+aD]>.5,l=i[e+nC],u=(.262+.19*Math.exp(-r/2.2))*i[e+tE],d=l+.5;d-=Math.floor(d);let f=(1-l)*2*u,p=(1-d)*2*u,m;if(!s&&!c)m=f<=p?0:1;else if(!s)m=0;else if(!c)m=1;else{let e=r>1e-6?1/r:0;m=i[a+oD]*t*e+i[a+cD]*n*e>=i[o+oD]*t*e+i[o+cD]*n*e?0:1}i[e+xw]=m===0?1:-1;for(let e=0;e<2;e++){let t=a+e*uO;if(i[t+aD]>.5)continue;let n=i[t+fD],r=T4(e===0?f:p,.07,.12);e!==m&&(r+=.07),i[t+mD]=r,i[t+oO]=1,i[t+pD]=r/Math.max(.08,1-n)}i[e+mT]=.04}writeSkinMatrices(e,t,n=0,r=16,i=`columns`){this.writeMatrices(e,t,n,i===`rows3x4`?12:r,!0,i===`rows3x4`)}writeSkinRows3x4(e,t,n=0){this.writeMatrices(e,t,n,12,!0,!0)}writeBoneMatrices(e,t,n=0,r=16,i=`columns`){this.writeMatrices(e,t,n,i===`rows3x4`?12:r,!1,i===`rows3x4`)}writeMatrices(e,t,n,r,i,a){let o=this.BQ,s=this.BP,c=this.S,l=e*fO,u=c[l+lT],d=c[l+uT],f=c[l+dT],p=e*t6*4,m=e*t6*3,h=n,g=r===16;for(let e=0;e<t6;e++,p+=4,m+=3,h+=r){let n=o[p],r=o[p+1],c=o[p+2],l=o[p+3],_=n*n,v=r*r,y=c*c,b=n*r,x=n*c,S=r*c,C=l*n,w=l*r,T=l*c,E=1-2*(v+y),D=2*(b+T),O=2*(x-w),k=2*(b-T),A=1-2*(_+y),j=2*(S+C),M=2*(x+w),N=2*(S-C),P=1-2*(_+v),F=s[m]-u,I=s[m+1]-d,L=s[m+2]-f;if(i){let t=T6[e*3],n=T6[e*3+1],r=T6[e*3+2];F-=E*t+k*n+M*r,I-=D*t+A*n+N*r,L-=O*t+j*n+P*r}a?(t[h]=E,t[h+1]=k,t[h+2]=M,t[h+3]=F,t[h+4]=D,t[h+5]=A,t[h+6]=N,t[h+7]=I,t[h+8]=O,t[h+9]=j,t[h+10]=P,t[h+11]=L):g?(t[h]=E,t[h+1]=D,t[h+2]=O,t[h+3]=0,t[h+4]=k,t[h+5]=A,t[h+6]=j,t[h+7]=0,t[h+8]=M,t[h+9]=N,t[h+10]=P,t[h+11]=0,t[h+12]=F,t[h+13]=I,t[h+14]=L,t[h+15]=1):(t[h]=E,t[h+1]=D,t[h+2]=O,t[h+3]=k,t[h+4]=A,t[h+5]=j,t[h+6]=M,t[h+7]=N,t[h+8]=P,t[h+9]=F,t[h+10]=I,t[h+11]=L)}}getPoseOrigin(e,t){let n=this.S,r=e*fO;t[0]=n[r+lT],t[1]=n[r+uT],t[2]=n[r+dT]}getPose(e,t){let n=t??{rot:new Float32Array(t6*4),pos:new Float32Array(t6*3)},r=this.BQ,i=this.BP,a=this.S,o=e*fO,s=e*t6*4,c=e*t6*3,l=e6.parents;for(let e=0;e<t6;e++){let t=l[e];t<0?(n.rot[e*4]=r[s+e*4],n.rot[e*4+1]=r[s+e*4+1],n.rot[e*4+2]=r[s+e*4+2],n.rot[e*4+3]=r[s+e*4+3],n.pos[e*3]=i[c+e*3]-a[o+lT],n.pos[e*3+1]=i[c+e*3+1]-a[o+uT],n.pos[e*3+2]=i[c+e*3+2]-a[o+dT]):(s3(Q,Tk,r,s+t*4,r,s+e*4),n.rot[e*4]=Q[Tk],n.rot[e*4+1]=Q[1],n.rot[e*4+2]=Q[2],n.rot[e*4+3]=Q[3],Y[3]=i[c+e*3]-i[c+t*3],Y[4]=i[c+e*3+1]-i[c+t*3+1],Y[5]=i[c+e*3+2]-i[c+t*3+2],g3(r,s+t*4),n.pos[e*3]=X[0],n.pos[e*3+1]=X[1],n.pos[e*3+2]=X[2])}return n}getMuzzle(e,t){let n=this.S,r=e*fO+hT;for(let e=0;e<6;e++)t[e]=n[r+e]}getBoneWorld(e,t,n){let r=e*t6*4+t*4,i=e*t6*3+t*3;n[0]=this.BP[i],n[1]=this.BP[i+1],n[2]=this.BP[i+2],n[3]=this.BQ[r],n[4]=this.BQ[r+1],n[5]=this.BQ[r+2],n[6]=this.BQ[r+3]}getFoot(e,t,n){let r=this.S,i=e*fO+dO+t*uO;return n.planted=r[i+aD]>.5,n.x=r[i+wD],n.y=r[i+TD],n.z=r[i+ED],n.ax=r[i+oD],n.ay=r[i+sD],n.az=r[i+cD],n.yaw=r[i+lD],n.pitch=r[i+uD],n.plants=r[i+xD],n.stretch=r[i+eO],n}aimError(e){return this.S[e*fO+gT]}clothLengthError(e){return T5(this.cloth,e)}clothWidthStretch(e){return E5(this.cloth,e)}idleCarry(e){return this.S[e*fO+CE]}idleWeight(e){let t=e*fO;return(1-this.S[t+iC])*(1-this.S[t+oC])}ragdollState(e){return this.rag.state[e]}gaitPhase(e){return this.S[e*fO+nC]}},gA=dS();function _A(e,t){return new hA(e,t)}function vA(e,t,n,r=1){let i=e=>Math.max(0,Math.min(255,Math.round(e*255)));return r>=1?`rgb(${i(e)},${i(t)},${i(n)})`:`rgba(${i(e)},${i(t)},${i(n)},${r})`}function yA(e){let[t,n,r]=e,i=.92/Math.max(t,n,r,.001),a=[t*i*.86+.14,n*i*.86+.14,r*i*.86+.14];return{base:vA(t,n,r),bright:vA(a[0],a[1],a[2]),deep:vA(t*.42,n*.42,r*.42),rgb:a}}var bA=n.map(yA),xA=yA([.78,.74,.66]),SA=e=>bA[e]??xA,$={panelTop:`rgba(27,28,32,0.93)`,panelBottom:`rgba(14,15,17,0.95)`,well:`rgba(7,8,9,0.72)`,raised:`#26282d`,raisedHi:`#34373d`,keyline:`rgba(0,0,0,0.72)`,line:`rgba(239,230,210,0.10)`,lineStrong:`rgba(239,230,210,0.22)`,ivory:`#efe6d2`,ivoryDim:`#b8b09e`,muted:`#8a8477`,faint:`#5d594f`,gold:`#c8a45c`,goldBright:`#ecd08a`,goldDim:`#7f6b40`,amber:`#ffb23a`,amberHot:`#ffd98a`,amberDeep:`#e2701c`,amberGlow:`rgba(255,170,50,0.55)`,danger:`#ff5a48`,dangerDeep:`#b3201c`,violet:`#b08cff`,violetDeep:`#5d3fc0`,ok:`#7fe08a`},CA={radiusPad:.12,radiusScale:1.27,thicknessPx:1.5,outlinePx:1,outlineAlpha:.72,own:[.94,.99,.8],ally:[1,.87,.45],enemy:[1,.56,.47],neutral:[.94,.9,.82],alpha:1,notches:4,notchFraction:.03,notchPhase:.125,hoverDashes:8,hoverDuty:.6,hoverAlpha:.8,facingTickLength:2.4,facingTickWidth:1.4,innerGlow:.35,innerGlowAlpha:0,popScale:1.15,popSeconds:.12,emissive:1};function wA(e){return e+CA.radiusPad}var TA=`models/rush.glb`;function EA(){let e=new URL(`./`+TA,location.href).href;return new Promise((t,n)=>{let r=new Worker(new URL(new URL(`artWorker-BPaehYUr.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>{r.terminate(),e.data.parts?t({source:`rush`,parts:e.data.parts}):n(Error(e.data.error))},r.onerror=e=>{r.terminate(),n(Error(`Rush could not be prepared: ${e.message}`))},r.postMessage({url:e})})}var ej=class{main;all=[];boneCount;paletteFloats;mirrors=[];viewCount=-1;vT;vC;vP;vB;constructor(e,t,n,r){if(t.parts.length===0)throw Error(`unit art has no parts`);for(let i of t.parts){let t=e.addModel(i.asset);if(t.boneCount!==r)throw Error(`unit part "${i.name}" has ${t.boneCount} bones, the animator drives ${r}`);this.all.push(e.createBatch(t,n))}this.main=this.all[0],this.mirrors=this.all.slice(1),this.boneCount=r,this.paletteFloats=r*12}sync(e){if(this.main.count=e,this.mirrors.length!==0){if(e!==this.viewCount){let t=this.main;this.vT=t.transforms.subarray(0,e*16),this.vC=t.teamColors.subarray(0,e*4),this.vP=t.params.subarray(0,e*4),this.vB=t.bones.subarray(0,e*this.paletteFloats),this.viewCount=e}for(let t of this.mirrors)t.count=e,t.transforms.set(this.vT),t.teamColors.set(this.vC),t.params.set(this.vP),t.bones.set(this.vB)}}},tj=class{anim;boneCount;paletteFloats;tmp=new Float64Array(8);constructor(e,t){this.anim=_A(e,{terrain:t}),this.boneCount=this.anim.boneCount,this.paletteFloats=this.boneCount*12}spawn(e,t,n,r,i,a,o){this.anim.spawn(e,t,n,r,i),this.anim.writeSkinRows3x4(e,a,o)}beginFrame(){this.anim.beginFrame()}update(e,t,n,r,i){return this.anim.update(e,t,n)?(this.anim.writeSkinRows3x4(e,r,i),!0):!1}origin(e,t,n,r){if(t)this.anim.getPoseOrigin(e,this.tmp),n[r]=this.tmp[0],n[r+1]=this.tmp[1],n[r+2]=this.tmp[2];else{let t=this.anim.origin;n[r]=t[e*3],n[r+1]=t[e*3+1],n[r+2]=t[e*3+2]}}muzzle(e,t){this.anim.getMuzzle(e,t)}lodForDistance(e){return this.anim.lodForDistance(e)}},nj={Selected:0,Hover:1,Marker:2},rj=e=>Number.isInteger(e)?e.toFixed(1):String(e),ij=CA,aj=`
${h(0)}
${g}
${b}
${x}

fn cubeVertex(vi: u32) -> vec3f {
  let face = vi / 6u; let corner = vi % 6u;
  var quad = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let q = quad[corner];
  let axis = face / 2u; let sgn = f32(face % 2u) * 2.0 - 1.0;
  if (axis == 0u) { return vec3f(sgn, q.x * sgn, q.y); }
  if (axis == 1u) { return vec3f(q.y, sgn, q.x * sgn); }
  return vec3f(q.x * sgn, q.y, sgn);
}

struct Decal { centreRadius: vec4f, color: vec4f, shape: vec4f }
@group(1) @binding(0) var<storage, read> decals: array<Decal>;
@group(2) @binding(0) var sceneDepth: texture_depth_2d;
@group(2) @binding(1) var sceneMaterial: texture_2d<f32>;
struct V { @builtin(position) pos: vec4f, @location(0) @interpolate(flat) idx: u32 }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> V {
  let d = decals[ii];
  // A box around the ring, tall enough to catch the ground on a slope.
  let r = d.centreRadius.w * 1.6 + 0.2;
  let world = d.centreRadius.xyz + cubeVertex(vi) * vec3f(r, 1.2, r);
  return V(frame.viewProj * vec4f(world, 1.0), ii);
}
struct Out { @location(0) albedo: vec4f, @location(1) emissive: vec4f }
@fragment fn fs(i: V) -> Out {
  // Ground only: units and props standing on a decal keep their own colour.
  if (u32(textureLoad(sceneMaterial, vec2i(i.pos.xy), 0).r * 255.0) != MAT_TERRAIN) { discard; }
  let depth = textureLoad(sceneDepth, vec2i(i.pos.xy), 0);
  let wp = worldFromDepth(i.pos.xy * frame.viewport.zw, depth);
  let dc = decals[i.idx];
  let d = wp - dc.centreRadius.xyz;
  if (abs(d.y) > 0.9) { discard; }
  let dist = length(d.xz);
  let rdir = d.xz / max(dist, 1e-4);
  // Metres covered by one pixel along the ring's radial direction (the ground is seen at a grazing angle, so a
  // pixel covers more ground along the view direction than across it).
  let toP = wp - frame.cameraPos.xyz;
  let range = length(toP);
  let mpp = range / frame.lodCam.w;
  let vdir = toP / range;
  let vg = normalize(vdir.xz + vec2f(1e-5, 0.0));
  let along = dot(rdir, vg);
  let foot = mpp * sqrt(sq(along / max(abs(vdir.y), 0.15)) + (1.0 - along * along));
  let ui = frame.viewport.y / 1080.0;
  let kind = dc.color.a;
  let fwd = dc.shape.xy;
  let t = dc.shape.z;
  var line = 0.0; var keyline = 0.0; var glow = 0.0;
  if (kind < 1.5) {
    let R = dc.centreRadius.w * t;
    let strokePx = max(max(${rj(ij.thicknessPx)} * ui, 1.25), dc.centreRadius.w / mpp * ${rj(.012)});
    let halfW = strokePx * 0.5 * foot;
    let e = abs(dist - R);
    // Angle around the ring in turns, measured from the facing.
    let turns = atan2(fwd.x * rdir.y - fwd.y * rdir.x, dot(fwd, rdir)) / (2.0 * PI);
    var mask = 1.0;
    if (kind < 0.5) {
      let q = fract((turns - ${rj(ij.notchPhase)}) * ${rj(ij.notches)});
      let arc = min(q, 1.0 - q) / ${rj(ij.notches)} * 2.0 * PI * R;
      let gapHalf = ${rj(ij.notchFraction*.5)} * 2.0 * PI * R;
      mask = smoothstep(gapHalf - mpp * 0.5, gapHalf + mpp * 0.5, arc);
    } else {
      let q = fract(turns * ${rj(ij.hoverDashes)});
      let aa = mpp * ${rj(ij.hoverDashes)} / (2.0 * PI * R);
      mask = smoothstep(0.0, aa, q) * (1.0 - smoothstep(${rj(ij.hoverDuty)}, ${rj(ij.hoverDuty)} + aa, q));
    }
    line = (1.0 - smoothstep(halfW - foot * 0.5, halfW + foot * 0.5, e)) * mask;
    let outW = halfW + max(${rj(ij.outlinePx)} * ui, strokePx * 0.5) * foot;
    keyline = (1.0 - smoothstep(outW - foot * 0.5, outW + foot * 0.5, e)) * mask * ${rj(ij.outlineAlpha)};
    if (kind < 0.5) {
      // Facing tick just outside the ring.
      let a = dot(d.xz, fwd); let c = abs(fwd.x * d.z - fwd.y * d.x);
      let th = halfW * 2.0;
      let a0 = R + halfW; let a1 = a0 + th * ${rj(ij.facingTickLength)};
      let tick = smoothstep(a0 - mpp, a0, a) * (1.0 - smoothstep(a1, a1 + mpp, a)) * (1.0 - smoothstep(th * ${rj(ij.facingTickWidth*.5)}, th * ${rj(ij.facingTickWidth*.5)} + mpp, c));
      let ko = outW - halfW;
      let tickKey = smoothstep(a0 - mpp, a0, a) * (1.0 - smoothstep(a1 + ko, a1 + ko + mpp, a)) * (1.0 - smoothstep(th * ${rj(ij.facingTickWidth*.5)} + ko, th * ${rj(ij.facingTickWidth*.5)} + ko + mpp, c));
      line = max(line, tick);
      keyline = max(keyline, tickKey * ${rj(ij.outlineAlpha)});
      glow = smoothstep(R * ${rj(1-ij.innerGlow)}, R, dist) * (1.0 - smoothstep(R - foot, R, dist)) * ${rj(ij.innerGlowAlpha)};
    }
  } else {
    // Order marker (used only without the interface module's own marker): four arcs closing in on the point.
    let R = dc.centreRadius.w;
    let ease = 1.0 - (1.0 - t) * (1.0 - t);
    let rr = R * mix(1.0, 0.30, ease);
    let ang = atan2(d.z, d.x) / (0.5 * PI) + 0.5 + ease * 0.5;
    let gap = smoothstep(0.10, 0.16, abs(fract(ang) - 0.5));
    let fade = 1.0 - smoothstep(0.55, 1.0, t);
    let halfW = max(2.5 * ui, 1.25) * 0.5 * foot;
    line = (1.0 - smoothstep(halfW - foot * 0.5, halfW + foot * 0.5, abs(dist - rr))) * gap * fade;
    line = max(line, (1.0 - smoothstep(0.06, 0.06 + mpp * 2.0, dist)) * fade);
    keyline = line * 0.5;
    glow = (1.0 - smoothstep(rr - foot, rr, dist)) * 0.06 * fade;
  }
  let op = dc.shape.w;
  let lit = max(line, glow) * op;
  let a = max(lit, keyline * op);
  if (a < 0.004) { discard; }
  // Albedo: the line in its colour over a dark keyline. Emissive keeps it readable in shade and at dusk, and is
  // laid over the ground's own glow (alpha = how much of that glow the line and its keyline cover).
  return Out(vec4f(dc.color.rgb * (lit / a), a), vec4f(dc.color.rgb * (line * ${rj(ij.emissive)} + glow * 0.6) * op, a));
}
`,oj=`
${h(0)}
struct Streak { tail: vec4f, head: vec4f, color: vec4f }   // tail.w = half width (m), head.w = kind (1 = flash)
@group(1) @binding(0) var<storage, read> streaks: array<Streak>;
struct V { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) idx: u32 }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> V {
  let t = streaks[ii];
  var quad = array<vec2f, 6>(vec2f(0.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(0.0, -1.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0));
  let q = quad[vi];
  // Camera-facing ribbon, never thinner than ~1.5 pixels so distant tracers do not flicker.
  let p = mix(t.tail.xyz, t.head.xyz, q.x);
  let toCam = normalize(frame.cameraPos.xyz - p);
  let axis = t.head.xyz - t.tail.xyz;
  var side = cross(axis, toCam);
  let sl = length(side);
  if (sl < 1e-5) { side = vec3f(1.0, 0.0, 0.0); } else { side = side / sl; }
  let dist = distance(frame.cameraPos.xyz, p);
  let minW = dist / frame.lodCam.w * 1.5;
  let w = max(t.tail.w, minW);
  var o: V;
  o.pos = frame.viewProj * vec4f(p + side * (q.y * w * 2.2), 1.0);
  o.uv = vec2f(q.x, q.y * 2.2);
  o.idx = ii;
  return o;
}
@fragment fn fs(i: V) -> @location(0) vec4f {
  let t = streaks[i.idx];
  let core = exp(-i.uv.y * i.uv.y * 3.2);
  var along = smoothstep(0.0, 0.75, i.uv.x) * (1.0 - smoothstep(0.93, 1.0, i.uv.x));
  if (t.head.w > 0.5) { along = sin(saturate(i.uv.x) * 3.14159); }
  let hot = exp(-i.uv.y * i.uv.y * 14.0) * along;
  let col = t.color.rgb * (core * along) + vec3f(1.0, 0.9, 0.75) * (hot * length(t.color.rgb) * 0.35);
  return vec4f(col, 0.0);
}
`;function sj(e,t,n){let r=e.device,i={data:new Float32Array(t*12),count:0,capacity:t},a={data:new Float32Array(n*12),count:0,capacity:n},o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,s=r.createBuffer({label:`app-decals`,size:i.data.byteLength,usage:o}),c=r.createBuffer({label:`app-streaks`,size:a.data.byteLength,usage:o}),l=r.createBindGroupLayout({label:`app-fx`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),u=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:s}}]}),d=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:c}}]}),f={color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}},p=r.createShaderModule({label:`app-decals`,code:aj}),m=r.createRenderPipeline({label:`app-decals`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l,e.layouts.depth]}),vertex:{module:p,entryPoint:`vs`},fragment:{module:p,entryPoint:`fs`,targets:[{format:e.formats.gbuffer[0],blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}},{format:e.formats.emissive,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{cullMode:`front`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`always`}}),h=r.createShaderModule({label:`app-streaks`,code:oj}),g=r.createRenderPipeline({label:`app-streaks`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l]}),vertex:{module:h,entryPoint:`vs`},fragment:{module:h,entryPoint:`fs`,targets:[{format:e.formats.hdr,blend:f}]},primitive:{cullMode:`none`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`greater-equal`}}),_=e.addHooks({decals(e,t){let n=Math.min(i.count,i.capacity);n!==0&&(r.queue.writeBuffer(s,0,i.data,0,n*12),e.setPipeline(m),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,u),e.setBindGroup(2,t.depthBindGroup),e.draw(36,n))},forward(e,t){let n=Math.min(a.count,a.capacity);n!==0&&(r.queue.writeBuffer(c,0,a.data,0,n*12),e.setPipeline(g),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,d),e.draw(6,n))}});return{decals:i,streaks:a,dispose(){_(),s.destroy(),c.destroy()}}}var cj={move:J.Move,attackMove:J.AttackMove,stop:J.Stop,hold:J.Hold,patrol:J.Patrol},lj=e=>e===`move`||e===`attackMove`||e===`patrol`;function uj(e,t,n,r,i,a=-1){return e===`stop`?{type:J.Stop,units:t}:e===`hold`?{type:J.Hold,units:t,queue:i}:e===`move`&&a>=0?{type:J.AttackTarget,units:t,target:a,queue:i}:{type:cj[e],units:t,x:n,z:r,queue:i}}var dj=(()=>{let e=[[bv.Idle,uS.Idle],[bv.Moving,uS.Moving],[bv.Windup,uS.Windup],[bv.Backswing,uS.Backswing],[bv.Aiming,uS.Aiming],[bv.Dead,uS.Dead]],t=new Uint8Array(16).fill(uS.Idle);for(let[n,r]of e)t[n]=r;return t})(),fj=e=>e===bv.Windup||e===bv.Backswing||e===bv.Aiming,pj=class{acc=0;alpha=0;step;maxSteps;constructor(e=t,n=5){this.step=e,this.maxSteps=n}advance(e){if(!(e>0))return this.alpha=this.acc/this.step,0;this.acc+=e;let t=Math.floor(this.acc/this.step+1e-9);return t>this.maxSteps?(t=this.maxSteps,this.acc=0):(this.acc-=t*this.step,this.acc<0&&(this.acc=0)),this.alpha=this.acc/this.step,t}reset(){this.acc=0,this.alpha=0}};function mj(e,t,n,r,i){let a=e+(n-e)*i,o=t+(r-t)*i;return a*a+o*o<1e-4?Math.atan2(n,r):Math.atan2(a,o)}function hj(e,n){return(e-1+n)*t}var gj=6,_j=1.2,vj=.1,yj=1.8,bj=48,xj=.5,Sj=.95,Cj=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,wj=class{renderer;game;cam;poser;units;batch;lights;fx;art;overlay=null;groundMarkers=!0;animMs=0;posed=0;drawn=0;flatteners=new Float32Array(128);flattenerCount=0;flatDist=new Float32Array(32);inp=dS();ringOwn=new Float32Array(3);ringEnemy=new Float32Array(3);markerColor=new Float32Array([.62,.86,.42,1,.1,.07,.1,.75,.62]);muz=new Float64Array(8);scr=new Float32Array(3);pt=new Float32Array(3);camera;frame;dirtyReset=!1;constructor(e,t,n,r){this.renderer=e,this.game=t,this.cam=n,this.art=r,this.poser=new tj(t.maxUnits,(e,n)=>t.groundY(e,n)),this.units=new ej(e,r,t.maxUnits,this.poser.boneCount),this.batch=this.units.main,this.lights=e.createPointLights(256),this.fx=sj(e,t.maxUnits+t.markers.capacity+1,t.tracers.capacity*3);for(let e=0;e<3;e++)this.ringOwn[e]=Cj(CA.own[e]),this.ringEnemy[e]=Cj(CA.enemy[e]);this.camera={eye:n.eye,target:n.target,fovY:n.fovY,near:n.near},this.frame={camera:this.camera,lighting:null,time:0,batches:this.units.all,lights:this.lights,cut:!1};for(let e=0;e<t.maxUnits;e++)this.hide(e)}restart(){let e=this.game;for(let t=0;t<e.maxUnits;t++)this.hide(t);this.units.sync(0),this.fx.decals.count=0,this.fx.streaks.count=0,this.lights.count=0,this.flattenerCount=0}hide(e){let t=this.batch.transforms,n=e*16;t[n+12]=0,t[n+13]=-1e5,t[n+14]=0}update(e,t,r,i,a){let o=performance.now(),s=this.game,c=s.view,l=this.cam,u=this.poser,d=this.inp,f=this.batch,p=f.transforms,m=f.teamColors,h=f.params,g=f.bones,_=u.paletteFloats,v=c.slotEnd,y=l.eye,b=this.fx.decals,x=b.data,S=this.overlay,C=s.sim.unitDefs,w=s.hovered,T=this.flatteners,E=this.flatDist,D=l.dist<bj,O=0,k=this.pt,A=this.scr,j=0,M=0,N=0,P=0;u.beginFrame();for(let o=0;o<v;o++){let f=s.vis[o];if(f===b4.None){this.hide(o);continue}let v=o*4,F,I,L,R=0;if(f===b4.Alive)F=c.prevX[o]+(c.x[o]-c.prevX[o])*t,I=c.prevZ[o]+(c.z[o]-c.prevZ[o])*t,L=mj(c.prevDirX[o],c.prevDirZ[o],c.dirX[o],c.dirZ[o],t);else{let e=r-s.deathTime[o];if(e>7.2){s.release(o),this.hide(o);continue}R=e>gj?(e-gj)/_j:0,F=s.deathX[o],I=s.deathZ[o],L=s.deathYaw[o]}if(s.fresh[o]?(s.fresh[o]=0,u.spawn(o,s.animSeed(o),F,I,L,g,o*_),h[v+3]=1,this.dirtyReset=!0):h[v+3]=0,d.x=F,d.z=I,d.yaw=L,d.hasAim=!1,d.hasLook=!1,f===b4.Alive){let e=c.state[o];d.state=dj[e],d.vx=c.velX[o],d.vz=c.velZ[o];let n=c.target[o];if(n>=0&&s.vis[n]===b4.Alive){let r=c.prevX[n]+(c.x[n]-c.prevX[n])*t,i=c.prevZ[n]+(c.z[n]-c.prevZ[n])*t,a=s.groundY(r,i)+x4;fj(e)?(d.hasAim=!0,d.aimX=r,d.aimY=a,d.aimZ=i):(d.hasLook=!0,d.lookX=r,d.lookY=a+.4,d.lookZ=i)}}else d.state=uS.Dead,d.vx=0,d.vz=0;d.shot=s.shot[o]===1,s.shot[o]=0,d.hit=s.hit[o]===1,s.hit[o]=0,d.hitDirX=s.hitDirX[o],d.hitDirZ=s.hitDirZ[o],d.hitStrength=1;let z=F-y[0],B=I-y[2],ee=Math.sqrt(z*z+B*B+y[1]*y[1]);d.lod=u.lodForDistance(ee),u.update(o,d,e,g,o*_)&&N++,P++;let te=o*16;p[te]=1,p[te+5]=1,p[te+10]=1,p[te+15]=1,u.origin(o,f===b4.Corpse,p,te+12);let V=s.visTeam[o],ne=n[V]??n[0];m[v]=ne[0],m[v+1]=ne[1],m[v+2]=ne[2];let re=s.hitTime[o],H=re>=0&&f===b4.Alive?1-(r-re)/vj:0,U=s.selected[o]===1,W=o===w;if(h[v]=H>0?H>1?1:H:0,h[v+1]=+!!U,h[v+2]=R,D){let e=O<32?O++:ee<E[31]?31:-1;if(e>=0){for(;e>0&&E[e-1]>ee;e--){E[e]=E[e-1];let t=e*4;T[t]=T[t-4],T[t+1]=T[t-3],T[t+2]=T[t-2],T[t+3]=T[t-1]}let t=e*4;E[e]=ee,T[t]=p[te+12],T[t+1]=p[te+13],T[t+2]=p[te+14],T[t+3]=f===b4.Alive?xj:Sj}}if(f!==b4.Alive)continue;let ie=p[te+13];if(s.rx[o]=F,s.ry[o]=ie,s.rz[o]=I,(U||W)&&j<b.capacity){let e=j++*12,t=V===0?this.ringOwn:this.ringEnemy,n=U?(r-s.selTime[o])/CA.popSeconds:1;x[e]=F,x[e+1]=ie,x[e+2]=I,x[e+3]=wA(C[c.kind[o]].radius),x[e+4]=t[0],x[e+5]=t[1],x[e+6]=t[2],x[e+7]=U?nj.Selected:nj.Hover,x[e+8]=Math.sin(L),x[e+9]=Math.cos(L),x[e+10]=n>=0&&n<1?CA.popScale+(1-CA.popScale)*(1-(1-n)*(1-n)):1,x[e+11]=U?CA.alpha:CA.hoverAlpha}S&&M<S.x.length&&(k[0]=F,k[1]=ie+yj+.12,k[2]=I,l.project(k,i,a,A)&&A[0]>-40&&A[0]<i+40&&A[1]>-20&&A[1]<a+40&&(S.x[M]=A[0],S.y[M]=A[1],S.health[M]=c.hp[o]/C[c.kind[o]].hp,S.team[M]=V,S.flags[M]=!!U|(W?2:0),S.dist[M]=ee,M++))}S&&(S.count=M),this.posed=N,this.drawn=P,this.flattenerCount=O,this.units.sync(v);let F=s.markers;if(F.prune(r),this.groundMarkers)for(let e=0;e<F.count&&j<b.capacity;e++){let t=j++*12,n=F.kind[e]===m4.Attack?3:F.kind[e]===m4.Patrol?6:0;x[t]=F.x[e],x[t+1]=F.y[e],x[t+2]=F.z[e],x[t+3]=1.15,x[t+4]=this.markerColor[n],x[t+5]=this.markerColor[n+1],x[t+6]=this.markerColor[n+2],x[t+7]=nj.Marker,x[t+8]=0,x[t+9]=1,x[t+10]=F.progress(e,r),x[t+11]=1}b.count=j;let I=s.tracers,L=this.muz;for(let e=0;e<I.count;e++)I.started[e]||(u.muzzle(I.shooter[e],L),I.start(e,L[0],L[1],L[2]));let R=this.fx.streaks,z=this.lights;R.count=0,z.count=0,I.emit(r,R,z),this.animMs=performance.now()-o}poseHash(){let e=new Uint32Array(this.batch.bones.buffer,this.batch.bones.byteOffset,this.batch.count*this.poser.paletteFloats),t=new Uint32Array(this.batch.transforms.buffer,this.batch.transforms.byteOffset,this.batch.count*16),n=0x811c9dc5;for(let t=0;t<e.length;t++)n=Math.imul(n^e[t],16777619);for(let e=0;e<t.length;e++)n=Math.imul(n^t[e],16777619);return n>>>0}hold(){if(!this.dirtyReset)return;let e=this.batch.params;for(let t=0;t<this.batch.count;t++)e[t*4+3]=0;this.units.sync(this.batch.count),this.dirtyReset=!1}syncCamera(){let e=this.camera;e.fovY=this.cam.fovY,e.near=this.cam.near}draw(e,t,n){let r=this.frame;this.syncCamera(),r.lighting=e,r.time=t,r.cut=n,this.renderer.render(r)}},Tj=class{box={active:!1,x0:0,y0:0,x1:0,y1:0};mouseX=-1;mouseY=-1;armed=null;terrain=void 0;anchor=new Float32Array(3);keys=new Set;panDrag=!1;leftDown=!1;lastGroupKey=-1;lastGroupTime=0;lastClickTime=0;lastClickX=0;lastClickY=0;cleanup=[];canvas;cam;h;constructor(e,t,n){this.canvas=e,this.cam=t,this.h=n;let r=(e,t,n,r)=>{e.addEventListener(t,n,r),this.cleanup.push(()=>e.removeEventListener(t,n,r))};r(e,`contextmenu`,e=>e.preventDefault()),r(e,`pointerdown`,e=>this.pointerDown(e)),r(window,`pointermove`,e=>this.pointerMove(e)),r(window,`pointerup`,e=>this.pointerUp(e)),r(e,`pointerleave`,()=>{!this.leftDown&&!this.panDrag&&(this.mouseX=-1,this.mouseY=-1)}),r(e,`wheel`,e=>this.wheel(e),{passive:!1}),r(window,`keydown`,e=>this.keyDown(e)),r(window,`keyup`,e=>this.keys.delete(e.code)),r(window,`blur`,()=>{this.keys.clear(),this.box.active=!1,this.leftDown=!1,this.panDrag=!1})}dispose(){for(let e of this.cleanup)e();this.cleanup.length=0}pos(e){let t=this.canvas.getBoundingClientRect();return[(e.clientX-t.left)*(this.canvas.width/t.width),(e.clientY-t.top)*(this.canvas.height/t.height)]}pointerDown(e){let[t,n]=this.pos(e);this.mouseX=t,this.mouseY=n;try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(e.button===0){if(this.armed){this.h.order(this.armed,t,n,e.shiftKey),e.shiftKey||(this.armed=null);return}this.leftDown=!0,this.box.active=!0,this.box.x0=this.box.x1=t,this.box.y0=this.box.y1=n}else if(e.button===2){if(this.armed){this.armed=null;return}this.h.order(`move`,t,n,e.shiftKey)}else e.button===1&&(this.panDrag=!0,e.preventDefault())}pointerMove(e){let[t,n]=this.pos(e);if(this.panDrag){let e=2*this.cam.dist*Math.tan(this.cam.fovY*.5)/this.canvas.height;this.cam.pan(-(t-this.mouseX)*e,(n-this.mouseY)*e*1.35)}this.mouseX=t,this.mouseY=n,this.leftDown&&(this.box.x1=t,this.box.y1=n)}pointerUp(e){if(e.button===1){this.panDrag=!1;return}if(e.button!==0||!this.leftDown)return;this.leftDown=!1,this.box.active=!1;let t=this.box,n=Math.abs(t.x1-t.x0)<5&&Math.abs(t.y1-t.y0)<5,r=performance.now();n&&r-this.lastClickTime<280&&Math.hypot(t.x1-this.lastClickX,t.y1-this.lastClickY)<8&&this.h.selectAllOfType?this.h.selectAllOfType(t.x1,t.y1):this.h.select(Math.min(t.x0,t.x1),Math.min(t.y0,t.y1),Math.max(t.x0,t.x1),Math.max(t.y0,t.y1),n,e.shiftKey),n&&(this.lastClickTime=r,this.lastClickX=t.x1,this.lastClickY=t.y1)}wheel(e){e.preventDefault();let[t,n]=this.pos(e),r=Math.exp(Math.sign(e.deltaY)*Math.min(Math.abs(e.deltaY),240)*.0016),i=this.anchor;r<1&&this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,i,this.terrain)?this.cam.zoomBy(r,i):this.cam.zoomBy(r)}keyDown(e){if(e.repeat)return;this.keys.add(e.code);let t=this.mouseX,n=this.mouseY;switch(e.code){case`KeyA`:this.armed=`attackMove`;break;case`KeyP`:this.armed=`patrol`;break;case`KeyS`:this.armed=null,this.h.order(`stop`,t,n,e.shiftKey);break;case`KeyH`:this.armed=null,this.h.order(`hold`,t,n,e.shiftKey);break;case`Escape`:this.armed=null;break;case`F1`:this.cam.setPreset(`command`),e.preventDefault();break;case`F2`:this.cam.setPreset(`tactical`),e.preventDefault();break;case`F3`:this.cam.setPreset(`macro`),e.preventDefault();break;default:if(e.code.startsWith(`Digit`)){let t=+e.code.slice(5),n=performance.now(),r=!e.ctrlKey&&this.lastGroupKey===t&&n-this.lastGroupTime<320;this.h.group(t,e.ctrlKey,r),this.lastGroupKey=t,this.lastGroupTime=n,e.ctrlKey&&e.preventDefault()}}}update(e,t=!0){let n=0,r=0;if(this.keys.has(`ArrowLeft`)&&--n,this.keys.has(`ArrowRight`)&&(n+=1),this.keys.has(`ArrowUp`)&&(r+=1),this.keys.has(`ArrowDown`)&&--r,t&&!this.panDrag&&this.mouseX>=0&&document.hasFocus()){let e=this.canvas.width,t=this.canvas.height;this.mouseX<=6?--n:this.mouseX>=e-6&&(n+=1),this.mouseY<=6?r+=1:this.mouseY>=t-6&&--r}if(n||r){let t=this.cam.dist*1.15,i=Math.hypot(n,r);this.cam.pan(n/i*t*e,r/i*t*e)}this.keys.has(`KeyQ`)&&(this.cam.goalYaw-=1.6*e),this.keys.has(`KeyE`)&&(this.cam.goalYaw+=1.6*e)}};function Ej(e){return{count:0,slot:new Int32Array(e),fx:new Float32Array(e),fy:new Float32Array(e),hx:new Float32Array(e),hy:new Float32Array(e),r:new Float32Array(e),depth:new Float32Array(e)}}function eM(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-9?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+o*l-e,d=r+s*l-t;return u*u+d*d}function tM(e,t,n,r,i,a,o,s){let c=0,l=1,u=n-e,d=r-t;for(let n=0;n<4;n++){let r=n===0?-u:n===1?u:n===2?-d:d,f=n===0?e-i:n===1?o-e:n===2?t-a:s-t;if(r===0){if(f<0)return!1;continue}let p=f/r;if(r<0){if(p>l)return!1;p>c&&(c=p)}else{if(p<c)return!1;p<l&&(l=p)}}return!0}function nM(e,t,n,r=4){let i=-1,a=1/0;for(let o=0;o<e.count;o++){let s=e.r[o]+r;eM(t,n,e.fx[o],e.fy[o],e.hx[o],e.hy[o])>s*s||e.depth[o]<a&&(a=e.depth[o],i=o)}return i}function rM(e,t,n,r,i,a){if(t>r){let e=t;t=r,r=e}if(n>i){let e=n;n=i,i=e}let o=0;for(let s=0;s<e.count&&o<a.length;s++){let c=e.fx[s]+(e.hx[s]-e.fx[s])*.66,l=e.fy[s]+(e.hy[s]-e.fy[s])*.66,u=e.r[s]*.6;tM(e.fx[s],e.fy[s],c,l,t-u,n-u,r+u,i+u)&&(a[o++]=s)}return o}function iM(e,t,n,r){let i=0;for(let a=0;a<e.count&&i<r.length;a++)e.fx[a]>=0&&e.fx[a]<=t&&e.hy[a]<=n&&e.fy[a]>=0&&(r[i++]=a);return i}var aM=class{input;onOrder=null;hoverKind=`none`;canvas;cam;game;own;foes;hits;p=new Float32Array(3);s0=new Float32Array(3);s1=new Float32Array(3);ground=new Float32Array(3);constructor(e,t,n){this.canvas=e,this.cam=t,this.game=n,this.own=Ej(n.maxUnits),this.foes=Ej(n.maxUnits),this.hits=new Int32Array(n.maxUnits),this.input=new Tj(e,t,{select:(e,t,n,r,i,a)=>this.select(e,t,n,r,i,a),order:(e,t,n,r)=>this.order(e,t,n,r),group:(e,t,n)=>this.group(e,t,n),selectAllOfType:(e,t)=>this.selectAll(e,t)}),this.input.terrain=n.hf}dispose(){this.input.dispose()}project(e,t){let n=this.game,r=this.cam,i=this.canvas.width,a=this.canvas.height,o=this.p,s=this.s0,c=this.s1,l=n.view.slotEnd,u=0;for(let d=0;d<l;d++)n.vis[d]===b4.Alive&&n.visTeam[d]===0===t&&(o[0]=n.rx[d],o[1]=n.ry[d],o[2]=n.rz[d],r.project(o,i,a,s)&&(o[1]+=yj,r.project(o,i,a,c)&&(e.slot[u]=d,e.fx[u]=s[0],e.fy[u]=s[1],e.hx[u]=c[0],e.hy[u]=c[1],e.depth[u]=s[2],e.r[u]=r.pixelsFor(.42,o,a),u++)));e.count=u}hover(e){let t=this.game,n=this.input;if(t.hovered=-1,this.hoverKind=`none`,e||n.mouseX<0||n.box.active&&(Math.abs(n.box.x1-n.box.x0)>4||Math.abs(n.box.y1-n.box.y0)>4))return;this.project(this.foes,!1);let r=nM(this.foes,n.mouseX,n.mouseY,6);r>=0?(t.hovered=this.foes.slot[r],this.hoverKind=`enemy`):(this.project(this.own,!0),(r=nM(this.own,n.mouseX,n.mouseY,6))>=0&&(t.hovered=this.own.slot[r],this.hoverKind=`own`))}select(e,t,n,r,i,a){let o=this.game,s=this.own;if(this.project(s,!0),i){let n=nM(s,e,t,6);if(n<0){a||o.clearSelection();return}let r=s.slot[n];a?o.setSelected(r,o.selected[r]===0):(o.clearSelection(),o.setSelected(r,!0));return}let c=rM(s,e,t,n,r,this.hits);if(c===0)a||o.clearSelection();else{a||o.clearSelection();for(let e=0;e<c;e++)o.setSelected(s.slot[this.hits[e]],!0)}}selectAll(e,t){let n=this.game,r=this.own;if(this.project(r,!0),nM(r,e,t,6)<0){n.clearSelection();return}let i=iM(r,this.canvas.width,this.canvas.height,this.hits);n.clearSelection();for(let e=0;e<i;e++)n.setSelected(r.slot[this.hits[e]],!0)}order(e,t,n,r){let i=this.game;if(i.selectedCount===0)return;if(!lj(e)){i.issue(uj(e,i.selectionIds(),0,0,r)),this.onOrder?.(e,-1,t,n);return}let a=-1;if(e===`move`){this.project(this.foes,!1);let e=nM(this.foes,t,n,6);e>=0&&(a=this.foes.slot[e])}let o=this.ground;if(a>=0)o[0]=i.rx[a],o[1]=i.ry[a],o[2]=i.rz[a];else if(!this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,o,i.hf))return;this.orderAt(e,o[0],o[2],r,a,t,n)}orderAt(e,t,n,r,i=-1,a=NaN,o=NaN){let s=this.game;if(s.selectedCount===0)return;let c=s.selectionIds();if(c.length===0)return;s.issue(uj(e,c,t,n,r,i>=0?s.visId[i]:-1));let l=i>=0||e===`attackMove`?m4.Attack:e===`patrol`?m4.Patrol:m4.Move;s.markers.add(t,s.groundY(t,n),n,l,s.renderT),this.onOrder?.(e,l,a,o)}command(e){let t=this.input;lj(e)?t.armed=e:(t.armed=null,this.order(e,t.mouseX,t.mouseY,!1))}group(e,t,n){let r=this.game;t?r.assignGroup(e):r.recallGroup(e)&&n&&r.selectionCentre(this.p)&&this.cam.lookAt(this.p[0],this.p[2])}},oM={main:$.ivory,accent:$.amber,shade:`rgba(0,0,0,0.34)`,team:`#12b8a2`,skin:`#e6b890`,dark:`#15130f`,gold:$.gold,light:`#4b3f37`};function sM(e){return{...oM,...e}}var cM=1;function lM(e,t,n=cM){let r=new Tc,i=new Sc;t(r,i);let a=[];r.expand(n,a);for(let e=0;e<i.d.length;e++)a.push(i.d[e]);return{role:e,d:a,p:null}}var uM=(e,...t)=>({grid:e,layers:t}),dM=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},fM=(e,t,n,r,i=1)=>{e.m(t,n-r,i).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()},pM=(e,t,n,r,i,a,o=1)=>{let s=Math.max(4,Math.ceil(Math.abs(a-i)*48));for(let c=0;c<=s;c++){let l=(i+(a-i)*c/s)*Math.PI*2,u=t+Math.sin(l)*r,d=n-Math.cos(l)*r;c===0?e.m(u,d,o):e.l(u,d)}e.caps(0,0)},mM=(e,t,n,r,i,a)=>{let o=Math.acos(a/r),s=i*Math.PI*2,c=[];for(let e=0;e<=28;e++){let i=s-o+2*o*e/28;c.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}e.poly(c)},hM=(e,t,n,r,i,a)=>{let o=[],s=a*Math.PI*2,c=t+Math.sin(s)*i,l=n-Math.cos(s)*i,u=Math.acos(i/(2*r));for(let e=0;e<=24;e++){let i=s+u+(2*Math.PI-2*u)*e/24;o.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}for(let e=1;e<24;e++){let t=s-(Math.PI-u)-2*u*e/24;o.push(c+Math.sin(t)*r,l-Math.cos(t)*r,0)}e.poly(o)},gM=uM(24,lM(`accent`,(e,t)=>{mM(t,12,12,8.6,-.1,1.5),mM(t,12,12,8.6,.4,1.5)}),lM(`main`,(e,t)=>{let n=.15*Math.PI*2,r=Math.sin(n),i=-Math.cos(n),a=12.4,o=.62;dM(t,[12-r*a,12-i*a],[12+i*o,12-r*o],[12+r*a,12+i*a],[12-i*o,12+r*o])})),_M=uM(24,lM(`main`,e=>{e.m(8,12).l(19,12),e.m(13.5,5.6).l(20,12).l(13.5,18.4)}),lM(`accent`,e=>{e.m(3,8).l(7.5,8),e.m(3,16).l(7.5,16),e.m(2,12).l(5,12)})),vM=uM(24,lM(`main`,e=>{e.m(8.2,3).l(15.8,3).l(21,8.2).l(21,15.8).l(15.8,21).l(8.2,21).l(3,15.8).l(3,8.2).z()}),lM(`accent`,(e,t)=>{t.rect(8.6,8.6,15.4,15.4)})),yM=uM(24,lM(`main`,e=>{e.m(12,2.6).l(20,5.6).l(20,12.4).l(12,21.6).l(4,12.4).l(4,5.6).z()}),lM(`accent`,(e,t)=>{dM(t,[12,7],[15.6,10.4],[12,15.6],[8.4,10.4])})),bM=uM(24,lM(`main`,e=>{fM(e,12,12,6.6),e.m(12,1.5).l(12,7.4),e.m(12,16.6).l(12,22.5),e.m(1.5,12).l(7.4,12),e.m(16.6,12).l(22.5,12)}),lM(`accent`,(e,t)=>{dM(t,[12,9.6],[14.4,12],[12,14.4],[9.6,12])})),xM=uM(24,lM(`main`,e=>{e.m(3,8).l(18.5,8),e.m(14.4,3.6).l(19.4,8).l(14.4,12.4),e.m(21,16).l(5.5,16),e.m(9.6,11.6).l(4.6,16).l(9.6,20.4)})),SM=uM(24,lM(`accent`,(e,t)=>{dM(t,[10.4,1.6],[15.6,8.6],[13.2,22],[6.6,22],[4.6,10.4]),dM(t,[18.2,9.8],[21.6,14.6],[20,22],[15,22],[15.8,13.4])}),lM(`shade`,(e,t)=>{dM(t,[10.4,1.6],[15.6,8.6],[13.2,22],[9.8,22],[10.2,10.2]),dM(t,[18.2,9.8],[21.6,14.6],[20,22],[17.8,22],[18,14.6])}),lM(`main`,(e,t)=>{dM(t,[10.4,1.6],[10.2,10.2],[4.6,10.4])})),CM=uM(24,lM(`main`,e=>{pM(e,12,12,8.8,.17,.53),pM(e,12,12,8.8,.67,1.03)}),lM(`accent`,(e,t)=>{dM(t,[15.4,1.6],[6.6,13.4],[11.3,13.4],[8.6,22.4],[17.4,10.6],[12.7,10.6])})),wM=uM(24,lM(`main`,(e,t)=>{dM(t,[8.4,3,3],[15.6,3,3],[15.6,10.6,3],[8.4,10.6,3]),dM(t,[3.6,21.5],[5.6,14.2,2.4],[18.4,14.2,2.4],[20.4,21.5])})),TM=uM(24,lM(`main`,e=>{e.m(6,2.5).l(6,21.5)}),lM(`accent`,(e,t)=>{dM(t,[7,4],[20.5,4],[16.6,9],[20.5,14],[7,14])})),EM=uM(24,lM(`main`,e=>{e.m(3.4,10).l(12,10).l(4.2,20).l(12.8,20)}),lM(`accent`,e=>{e.m(14.2,3.4).l(20.4,3.4).l(14.8,10.6).l(21,10.6)},.85)),eN=uM(24,lM(`main`,e=>{e.m(12,2.5).l(13,2.5).a(18,2.5,18,7.5).l(18,16).a(18,21.5,12,21.5).a(6,21.5,6,16).l(6,7.5).a(6,2.5,11,2.5).z(),e.m(6,10.5).l(18,10.5)},.75),lM(`accent`,(e,t)=>{dM(t,[12.4,3.2],[13.2,3.2,0],[17.3,3.2,4],[17.3,9.8],[12.4,9.8])}));lM(`main`,e=>{e.m(8,4).l(16,12).l(8,20)});var tN=(e,...t)=>{let n=t.length,r=0;for(let e=0;e<n;e++){let i=t[e],a=t[(e+1)%n];r+=i[0]*a[1]-a[0]*i[1]}let i=r>0?t.slice().reverse():t,a=e.d,o=1/6;a.push(0,i[0][0],i[0][1]);for(let e=0;e<n;e++){let t=i[(e+n-1)%n],r=i[e],s=i[(e+1)%n],c=i[(e+2)%n],l=r[2]?r[0]:r[0]+(s[0]-t[0])*o,u=r[2]?r[1]:r[1]+(s[1]-t[1])*o,d=s[2]?s[0]:s[0]-(c[0]-r[0])*o,f=s[2]?s[1]:s[1]-(c[1]-r[1])*o;a.push(3,l,u,d,f,s[0],s[1])}a.push(4)},nN=e=>dM(e,[15,30.5],[36.5,30.2],[44.2,35.6,2.5],[46.6,48],[2.4,48],[4.6,37.2,2.5]),rN=e=>tN(e,[16.4,29.6,1],[9.6,32.2],[4.4,36.4],[.4,39.6,1],[3.8,41.4],[.2,46.6,1],[2.8,48,1],[27.6,48,1],[30.6,40],[34.4,31.2,1],[27,33.8],[20.6,32.8]),iN=e=>dM(e,[34.4,31.2],[30.6,40],[27.6,48],[22.4,48],[26.8,39],[30.2,33]),aN=e=>dM(e,[36.2,31.4],[37.8,31],[42.2,48],[40.2,48]),oN=e=>dM(e,[21.4,24],[30,27.6],[30.6,33.4],[21.2,32.8]),sN=e=>dM(e,[21.4,24.6],[30,28],[30.3,31],[21.3,28.6]),cN=e=>{dM(e,[17.4,26.2,.5],[21.8,29.8],[25.8,35.8],[15.8,33.2]),dM(e,[34.6,26.4,.5],[31,30],[26.2,35.8],[36,32.8])},lN=e=>{dM(e,[17.4,26.2],[18.3,25.8],[26.4,35.2],[25.8,35.8]),dM(e,[34.6,26.4],[33.7,26],[25.6,35.2],[26.2,35.8])},uN=e=>tN(e,[20,12.4],[30.4,10.4],[33.2,13.6],[33.7,17.6],[34.1,21],[33.3,25.2],[30.9,28.7],[27.5,29.8],[22.5,26.6],[20.2,22.2],[19.4,16.6]),dN=e=>tN(e,[20,13,1],[21.5,18],[21.7,23.2],[23.8,27.6,1],[22.5,26.6],[20.2,22.2],[19.4,16.6]),fN=e=>dM(e,[31.4,18.8],[33.3,22.4],[30.7,23.1]),pN=e=>tN(e,[31.4,10.8,1],[35.2,5.2,1],[31.4,4.4],[27.6,2.2],[22,1.2],[16.4,2.6],[8.2,.5,1],[12.8,5.6],[2.4,4.6,1],[9.6,9.8],[.3,12.4,1],[8.8,14.6],[1.6,20.8,1],[9.8,19.8],[4.8,27.6,1],[12.2,24.6],[10.4,32.2,1],[16.2,28],[19.8,29.2,1],[20.5,24.4],[21.8,20.6,1],[21,15.6],[23.2,12.2,1],[25.6,15.4,1],[27.2,11.8,1],[30,14,1],[30.6,10.9,1]),mN=e=>{tN(e,[28,4.4,1],[18,4.2],[9.4,1.6,1],[17.6,6.2],[27.4,6,1]),tN(e,[18.4,9.4,1],[10.6,10.4],[2.8,6.2,1],[10.6,12.2],[18.6,11.4,1]),tN(e,[17.2,16.2,1],[10.4,16.6],[2.8,19.6,1],[10.8,19.2],[17.4,18.2,1])},hN=e=>tN(e,[18.6,15.3,1],[25.8,14.1],[34.8,13,1],[35.4,17.2,1],[31,18.9],[29.2,17.3,1],[26.4,19.8],[20.2,19.3,1]),gN=e=>{dM(e,[21.4,18.8],[24,15],[25.4,14.8],[22.8,18.9]),dM(e,[31.6,18],[33,14],[33.8,13.9],[32.5,17.6])},_N=e=>tN(e,[25,24.7,1],[28.5,25.6],[32.4,23.5,1],[31.2,26.3],[28.4,27.3],[26,26.5]),vN=e=>tN(e,[26,25.3,1],[28.6,26.1],[31.6,24.5,1],[30.7,25.9],[28.4,26.6],[26.7,26.1]),yN=e=>hM(e,12.4,40.4,4.9,3.2,.2),bN=uM(48,lM(`dark`,(e,t)=>nN(t)),lM(`gold`,(e,t)=>aN(t)),lM(`team`,(e,t)=>rN(t)),lM(`shade`,(e,t)=>iN(t)),lM(`main`,(e,t)=>yN(t)),lM(`skin`,(e,t)=>oN(t)),lM(`shade`,(e,t)=>sN(t)),lM(`dark`,(e,t)=>cN(t)),lM(`gold`,(e,t)=>lN(t)),lM(`skin`,(e,t)=>uN(t)),lM(`shade`,(e,t)=>{dN(t),fN(t)}),lM(`dark`,(e,t)=>{pN(t),_N(t)}),lM(`light`,(e,t)=>mN(t)),lM(`main`,(e,t)=>vN(t)),lM(`accent`,(e,t)=>hN(t)),lM(`main`,(e,t)=>gN(t))),xN=uM(48,lM(`dark`,(e,t)=>nN(t)),lM(`team`,(e,t)=>rN(t)),lM(`main`,(e,t)=>yN(t)),lM(`skin`,(e,t)=>{oN(t),uN(t)}),lM(`dark`,(e,t)=>{cN(t),pN(t),_N(t)}),lM(`main`,(e,t)=>vN(t)),lM(`accent`,(e,t)=>hN(t)));function SN(e,t,n,r,i,a=oM,o=1){let s=i/t.grid;e.save(),e.translate(n,r),e.scale(s,s),o<1&&(e.globalAlpha*=o);for(let n=0;n<t.layers.length;n++){let r=t.layers[n];r.p===null&&(r.p=bc(r.d)),e.fillStyle=a[r.role],e.fill(r.p)}e.restore()}function CN(e){for(let t of e.layers)t.p===null&&(t.p=bc(t.d))}var wN={emblem:gM,move:_M,stop:vM,hold:yM,attack:bM,patrol:xM,crystal:SM,flux:CM,supply:wM,group:TM,idle:EM,rmb:eN,rush:bN,rushMark:xN},TN=[`default`,`friendly`,`enemy`,`attack`,`patrol`,`move`,`invalid`],EN=32;function eP(e,t,n,r){let i=new Tc,a=new Sc;r(i,a);let o=[];i.expand(n,o);for(let e=0;e<a.d.length;e++)o.push(a.d[e]);return{d:o,fill:e,outline:t,p:null}}var tP=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},nP=(e,t,n,r)=>{e.m(t,n-r).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()};function rP(e,t,n){let r=[eP(e,!0,0,(e,t)=>tP(t,[2.5,2],[24.5,13.2,.8],[14.6,15.8],[11.2,25.6,.8])),eP(t,!1,0,(e,t)=>tP(t,[2.5,2],[14.6,15.8],[11.2,25.6,.8]))];return n&&r.push(n),{hotX:2.5,hotY:2,layers:r}}function iP(e,t,n){return{hotX:16,hotY:16,layers:[eP(e,!0,1.15,e=>{if(n)for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.m(16+t*5,16+n*11).l(16+t*11,16+n*11).l(16+t*11,16+n*5);else for(let[t,n]of[[0,-1],[1,0],[0,1],[-1,0]]){let r=-n,i=t;e.m(16+t*12.5+r*4.6,16+n*12.5+i*4.6).l(16+t*7,16+n*7).l(16+t*12.5-r*4.6,16+n*12.5-i*4.6)}}),eP(t,!0,0,(e,t)=>tP(t,[16,13.4],[18.6,16],[16,18.6],[13.4,16]))]}}var aP=vA(CA.own[0],CA.own[1],CA.own[2]),oP={default:rP($.ivory,`#b9ad94`),friendly:rP(SA(0).bright,SA(0).base,eP(aP,!0,1,e=>{nP(e,23.5,23.5,4.4)})),enemy:iP($.danger,$.amberHot,!0),attack:iP($.amber,$.danger,!1),patrol:iP(SA(0).bright,$.ivory,!1),move:iP(aP,$.ivory,!1),invalid:{hotX:16,hotY:16,layers:[eP(`#9a948a`,!0,1.3,e=>{nP(e,16,16,9.4),e.m(9.4,22.6).l(22.6,9.4)})]}},sP=`rgba(8,8,10,0.92)`;function cP(e,t,n,r,i=32){let a=oP[t],o=i/EN;e.save(),e.translate(n-a.hotX*o,r-a.hotY*o),e.scale(o,o),e.lineJoin=`round`,e.strokeStyle=sP,e.lineWidth=2.6;for(let t of a.layers)t.outline&&(t.p===null&&(t.p=bc(t.d)),e.stroke(t.p));for(let t of a.layers)t.p===null&&(t.p=bc(t.d)),e.fillStyle=t.fill,e.fill(t.p);e.restore()}function lP(e,t=32){let n=oP[e];return[n.hotX*t/EN,n.hotY*t/EN]}var uP=new Map;function dP(e,t=32){let n=e+`@`+t,r=uP.get(n);if(r===void 0){let i=document.createElement(`canvas`);i.width=i.height=t+6;let[a,o]=lP(e,t);cP(i.getContext(`2d`),e,a+3,o+3,t),r=`url(${i.toDataURL(`image/png`)}) ${Math.round(a+3)} ${Math.round(o+3)}, ${e==="default"||e===`friendly`?`default`:`crosshair`}`,uP.set(n,r)}return r}var fP=class{owner=0;held=0;down(e,t){return this.held===0&&(this.owner=t?1:2),this.held|=1<<(e&7),this.owner}up(e){let t=1<<(e&7);if((this.held&t)===0)return this.held===0?0:this.owner;let n=this.owner;return this.held&=~t,this.held===0&&(this.owner=0),n}cancel(){this.owner=0,this.held=0}},pP=()=>({x:0,y:0,w:0,h:0}),mP=(e,t,n,r,i)=>(e.x=Math.round(t),e.y=Math.round(n),e.w=Math.round(r),e.h=Math.round(i),e),hP=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h;function gP(){let e=[];for(let t=0;t<15;t++)e.push(pP());return{width:0,height:0,u:1,resources:pP(),resCrystal:pP(),resFlux:pP(),resSupply:pP(),clock:pP(),dev:pP(),minimap:pP(),map:pP(),idle:pP(),selection:pP(),portrait:pP(),tile0:pP(),tileStepX:0,tileStepY:0,group0:pP(),groupStep:0,card:pP(),buttons:e,buttonCount:0,tipX:0,tipY:0}}function _P(e,t,n=1){let r=Math.min(t/1080,e/1500)*n;return Math.max(.6,Math.min(4,r))}function vP(e,t,n,r,i=1){let a=_P(t,n,i);e.width=t,e.height=n,e.u=a;let o=Math.round(12*a),s=366*a,c=36*a;mP(e.resources,t-o-s,o,s,c);let l=e.resources.w/3;mP(e.resCrystal,e.resources.x,e.resources.y,l*1.02,e.resources.h),mP(e.resFlux,e.resources.x+l*1.02,e.resources.y,l*.9,e.resources.h),mP(e.resSupply,e.resources.x+l*1.92,e.resources.y,l*1.08,e.resources.h);let u=118*a;mP(e.clock,(t-u)/2,o,u,32*a),mP(e.dev,o,o,388*a,24*a);let d=224*a,f=7*a;mP(e.minimap,o,n-o-d,d,d),mP(e.map,e.minimap.x+f,e.minimap.y+f,e.minimap.w-Math.round(f)*2,e.minimap.h-Math.round(f)*2),mP(e.idle,e.minimap.x,e.minimap.y-34*a,62*a,26*a);let p=548*a,m=96*a;mP(e.selection,(t-p)/2,n-o-m,p,m),mP(e.portrait,e.selection.x+10*a,e.selection.y+10*a,76*a,76*a);let h=32*a,g=35*a,_=3*a;e.tileStepX=Math.round(h+_),e.tileStepY=Math.round(g+_),mP(e.tile0,e.selection.x+e.selection.w-11*a-e.tileStepX*12+_,e.selection.y+(m-(e.tileStepY*2-_))/2,h,g),e.groupStep=Math.round(54*a),mP(e.group0,e.selection.x+2*a,e.selection.y-28*a,50*a,22*a);let v=54*a,y=6*a,b=9*a,x=Math.max(0,Math.min(r,15)),S=Math.max(1,Math.ceil(x/5)),C=5*v+4*y+b*2,w=S*v+(S-1)*y+b*2;mP(e.card,t-o-C,n-o-w,C,w),e.buttonCount=x;for(let t=0;t<e.buttons.length;t++){let n=t%5,r=Math.floor(t/5);mP(e.buttons[t],e.card.x+b+n*(v+y),e.card.y+b+r*(v+y),v,v)}return e.tipX=e.card.x+e.card.w,e.tipY=e.card.y-Math.round(8*a),e}function yP(e,t,n,r){return hP(e.minimap,n,r)?`minimap`:t.commands&&hP(e.card,n,r)?`commands`:t.selection&&hP(e.selection,n,r)?`selection`:t.groupMask&&SP(e,t.groupMask,n,r)>=0?`groups`:hP(e.resources,n,r)?`resources`:hP(e.clock,n,r)?`clock`:t.idle&&hP(e.idle,n,r)?`idle`:t.dev&&hP(e.dev,n,r)?`dev`:null}function bP(e,t,n){for(let r=0;r<e.buttonCount;r++)if(hP(e.buttons[r],t,n))return r;return-1}function xP(e,t,n,r){let i=Math.floor((n-e.tile0.x)/e.tileStepX),a=Math.floor((r-e.tile0.y)/e.tileStepY);if(i<0||a<0||i>=12||a>=2||n-(e.tile0.x+i*e.tileStepX)>=e.tile0.w||r-(e.tile0.y+a*e.tileStepY)>=e.tile0.h)return-1;let o=a*12+i;return o<t?o:-1}function SP(e,t,n,r){if(r<e.group0.y||r>=e.group0.y+e.group0.h)return-1;let i=0;for(let r=0;r<10;r++){let a=(r+1)%10;if(!(t&1<<a))continue;let o=e.group0.x+i*e.groupStep;if(n>=o&&n<o+e.group0.w)return a;i++}return-1}function CP(e,t,n,r,i,a,o){let s=(i-e.map.x)/e.map.w,c=(a-e.map.y)/e.map.h;return s=s<0?0:s>1?1:s,c=c<0?0:c>1?1:c,o[0]=((n?1-s:s)-.5)*t,o[1]=((r?1-c:c)-.5)*t,o}var wP=[{id:`move`,name:`Move`,hotkey:``,icon:_M,description:`Go to the target point. Units will not stop to fight on the way.`},{id:`stop`,name:`Stop`,hotkey:`S`,icon:vM,description:`Cancel all orders. The squad stands and returns fire.`},{id:`hold`,name:`Hold`,hotkey:`H`,icon:yM,description:`Hold position. Fire at enemies in range without giving chase.`},{id:`attackMove`,name:`Attack`,hotkey:`A`,icon:bM,description:`Advance to the target point and engage everything on the way.`},{id:`patrol`,name:`Patrol`,hotkey:`P`,icon:xM,description:`March between here and the target point, engaging on contact.`}],TP={name:`Rush`,index:`01`,role:`Core infantry`,portrait:bN,mark:xN,maxHealth:45,damage:6,range:9,speed:5.6,armor:0,cooldown:.6,segments:5};function EP(e=2048,t=512){return{crystal:0,flux:0,supplyUsed:0,supplyCap:0,clock:0,selection:{count:0,type:new Uint8Array(t),health:new Float32Array(t)},groups:{count:new Uint16Array(10),active:-1},idleCount:0,commands:null,commandsDisabled:0,armed:null,units:{count:0,x:new Float32Array(e),y:new Float32Array(e),health:new Float32Array(e),team:new Uint8Array(e),flags:new Uint8Array(e),dist:new Float32Array(e)},dragBox:{active:!1,x0:0,y0:0,x1:0,y1:0},markers:{count:0,kind:new Uint8Array(16),x:new Float32Array(16),y:new Float32Array(16)},groundSquash:.67,cursor:{x:-1,y:-1,visible:!1,mode:`default`},minimap:{image:null,imageVersion:0,worldSize:256,unitCount:0,unitX:new Float32Array(e),unitZ:new Float32Array(e),unitTeam:new Uint8Array(e),view:new Float32Array(8),pings:{count:0,kind:new Uint8Array(8),x:new Float32Array(8),z:new Float32Array(8)}},dev:{visible:!1,frameMs:0,gpuMs:0,unitCount:0}}}var eF=class{c;g;x=0;y=0;w=0;h=0;dirty=!0;constructor(){this.c=document.createElement(`canvas`),this.c.width=this.c.height=1,this.g=this.c.getContext(`2d`)}place(e,t){let n=e.w+t*2,r=e.h+t*2;if(n>this.c.width||r>this.c.height){let e=Math.max(this.c.width,n),t=Math.max(this.c.height,r);this.c.width=e,this.c.height=t}this.x=e.x-t,this.y=e.y-t,this.w=n,this.h=r,this.dirty=!0}begin(){let e=this.g;return e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.c.width,this.c.height),e.setTransform(1,0,0,1,-this.x,-this.y),e.globalAlpha=1,e.shadowBlur=0,e.shadowColor=`transparent`,this.dirty=!1,e}};function tF(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i-a),e.lineTo(t+r-a,n+i),e.lineTo(t,n+i),e.lineTo(t,n+a),e.closePath()}function nF(e,t,n,r,i=!0){let{x:a,y:o,w:s,h:c}=t;e.save(),i&&(e.shadowColor=`rgba(0,0,0,0.5)`,e.shadowBlur=16*n,e.shadowOffsetY=3*n);let l=e.createLinearGradient(0,o,0,o+c);l.addColorStop(0,$.panelTop),l.addColorStop(1,$.panelBottom),e.fillStyle=l,tF(e,a,o,s,c,r),e.fill(),e.restore(),e.lineWidth=1,e.strokeStyle=$.keyline,tF(e,a-.5,o-.5,s+1,c+1,r),e.stroke(),e.strokeStyle=$.line,tF(e,a+.5,o+.5,s-1,c-1,r),e.stroke();let u=e.createLinearGradient(a,0,a+s,0);u.addColorStop(0,`rgba(236,208,138,0.95)`),u.addColorStop(.35,`rgba(200,164,92,0.75)`),u.addColorStop(1,`rgba(200,164,92,0.12)`),e.strokeStyle=u,e.lineWidth=Math.max(1,Math.round(n));let d=e.lineWidth/2;e.beginPath(),e.moveTo(a+d,o+r+d),e.lineTo(a+r+d,o+d),e.lineTo(a+s,o+d),e.stroke()}function rF(e,t,n,r,i){e.fillStyle=$.well,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,0.5)`,e.fillRect(t,n,r,1),e.fillStyle=`rgba(239,230,210,0.07)`,e.fillRect(t,n+i-1,r,1)}function iF(e,t,n,r,i,a){let o=(r-n)*.21;e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.moveTo(t-o/2,r),e.lineTo(t+o/2,n),e.stroke()}var aF=sM({accent:$.violet,main:`#eee4ff`,shade:`rgba(40,14,110,0.45)`}),oF=sM({main:$.gold,accent:$.amber}),sF=sM({main:$.ivoryDim}),cF=sM({main:$.ivory,accent:$.amber}),lF=sM({main:`#fffaf0`,accent:$.amberHot}),uF=sM({main:$.amberHot,accent:`#fff6dc`}),dF=sM({main:$.faint,accent:$.faint});sM({main:$.muted,accent:$.gold});var fF=sM({main:$.ivory,accent:$.amber}),pF=sM({main:$.goldBright,accent:$.goldBright}),mF=[`#57553f`,`#8c5c1c`,`#86291f`],hF=[`#716e52`,`#a97224`,`#a8382b`],gF=[`rgba(239,230,210,0.16)`,`rgba(255,196,96,0.85)`,`rgba(255,120,100,0.9)`],_F=vA(CA.own[0],CA.own[1],CA.own[2]),vF=[],yF=24,bF=12,xF=.5,SF=1.4,CF=8;function wF(e,t={},n={}){let r=e.getContext(`2d`),i=gP(),a=n.unitTypes??[TP],o=n.scale??1,s=n.minimapFlipX??!0,c=n.minimapFlipZ??!0,l=n.barFadeStart??105,u=n.barFadeEnd??150,d=n.barsDamagedOnly??!0,f=new fP,p=n.cursorTarget===void 0?e.parentElement:n.cursorTarget,m={cpuMs:0,maxMs:0,frames:0},h=new ol(48),g=new Float32Array(2),_=0,v=1,y=new eF,b=new eF,x=new eF,S=new eF,C=new eF,w=new eF,T=new eF,E=new eF,D=new eF,O=new eF,k=new eF,A=[y,b,x,S,C,w,T,E,D,O,k],j={size:20,fill:$.ivory,tracking:12,baseline:`middle`},M={size:16,fill:$.muted,tracking:12,baseline:`middle`},N={size:20,fill:$.amber,tracking:12,baseline:`middle`},P={size:20,fill:$.ivory,tracking:14,baseline:`middle`},F={size:10,fill:$.muted,tracking:130},I={size:10.5,fill:$.gold,tracking:150},L={size:14,fill:$.ivory},R={size:9.5,fill:$.muted,tracking:120,baseline:`middle`},z={size:12.5,fill:$.ivory,baseline:`middle`},B={size:28,fill:$.amber,tracking:10},ee={size:28,fill:$.ivory,tracking:12},te={size:22,fill:$.ivory,tracking:12,align:`right`},V={size:15,fill:$.muted,tracking:12,align:`right`},ne={size:40,fill:$.ivory,tracking:8},re={size:15,fill:$.amber,tracking:14},H={size:15,fill:$.ivory,tracking:14},U={size:12,fill:$.muted},W={size:15,fill:$.amber,baseline:`middle`},ie={size:11.5,fill:$.ivory,baseline:`middle`,align:`right`},ae={size:11.5,fill:$.goldBright},oe={size:11.5,fill:$.faint},se={size:19,fill:$.ivory,tracking:14},ce={size:12.5,fill:$.ivoryDim},le={size:11.5,fill:$.goldBright,align:`center`,baseline:`middle`},ue={size:14,fill:$.muted,align:`center`,baseline:`middle`,tracking:10},de={size:10.5,fill:$.amberHot,tracking:150,baseline:`middle`,stroke:`rgba(8,8,10,0.9)`,strokeWidth:2},fe={size:15,fill:$.ivory,baseline:`middle`,tracking:10},pe=[[j,20],[M,15],[N,20],[P,20],[F,9.5],[I,10.5],[L,14],[R,9.5],[z,12.5],[B,28],[ee,28],[te,22],[V,15],[ne,40],[re,15],[H,15],[U,12],[W,15],[ie,11.5],[ae,11.5],[oe,11.5],[se,19],[ce,12.5],[le,11.5],[ue,14],[de,10.5],[fe,15]],me=-1,he=-1,ge=-1,_e=-1,ve=-1,ye=-1,be=-1,xe=null,Se=1e9,Ce=0,we=-1,Te=-1,Ee=0,et=0,tt=new Uint16Array(24),nt=new Int16Array(24).fill(-1),rt=new Uint8Array(CF),it=new Uint16Array(CF),at=0,ot=-1,st=0,ct=-1,lt=vF,ut=vF,dt=-2,ft=null,pt=-1,mt=null,ht=``,gt=-1,_t=-1,vt=-1,yt=-1,bt=-1,xt=-1,St=!1,Ct=-1,wt=-1,Tt=-1,Et=0,en={selection:!1,commands:!1,dev:!1,idle:!1,groupMask:0},tn=null,nn=new Uint8Array(yF),rn=new Float32Array(yF),an=new Float32Array(yF),on=new Float32Array(yF).fill(9),sn=new Uint8Array(bF),cn=new Float32Array(bF),ln=new Float32Array(bF),G=new Float32Array(bF).fill(9),un=new Map,dn=32;function fn(e,t,n){vP(i,e,t,n,o),v=i.u;for(let e=0;e<pe.length;e++)pe[e][0].size=pe[e][1]*v;de.strokeWidth=Math.max(1.5,2*v);let r=Math.ceil(22*v);y.place(i.resources,r),b.place(i.clock,r),x.place(i.dev,r),S.place(i.minimap,r),C.place(i.map,0),w.place(i.selection,r),E.place(i.card,r),O.place(i.idle,r),pn.x=i.group0.x,pn.y=i.group0.y,pn.w=i.groupStep*10,pn.h=i.group0.h,T.place(pn,Math.ceil(8*v)),un.clear(),dn=Math.round(32*Math.max(1,v)),me=ve=ye=be=ot=ct=pt=-1,dt=-2,we=-1,mt=null,ht=``,Se=1e9}let pn={x:0,y:0,w:0,h:0},mn={x:0,y:0,w:0,h:0},hn={x:0,y:0,w:0,h:0};function gn(e){if(!y.dirty&&e.crystal===me&&e.flux===he&&e.supplyUsed===ge&&e.supplyCap===_e)return;me=e.crystal,he=e.flux,ge=e.supplyUsed,_e=e.supplyCap;let t=y.begin();nF(t,i.resources,v,9*v);let n=i.resources.y+i.resources.h/2,r=Math.round(19*v),a=Math.round(13*v),o=Math.round(9*v),s=i.resCrystal.x+a;SN(t,SM,s,Math.round(n-r/2),r,aF),cl(t,Tl,h.clear().int(e.crystal,1,44),s+r+o,n,j),iF(t,i.resFlux.x,i.resources.y+9*v,i.resources.y+i.resources.h-9*v,$.lineStrong,Math.max(1,v)),s=i.resFlux.x+a,SN(t,CM,s,Math.round(n-r/2),r,oF),cl(t,Tl,h.clear().int(e.flux,1,44),s+r+o,n,j),iF(t,i.resSupply.x,i.resources.y+9*v,i.resources.y+i.resources.h-9*v,$.lineStrong,Math.max(1,v)),s=i.resSupply.x+a,SN(t,wM,s,Math.round(n-r/2),r,sF);let c=e.supplyCap>0&&e.supplyUsed>=e.supplyCap;s+=r+o,s+=cl(t,Tl,h.clear().int(e.supplyUsed),s,n,c?N:j),cl(t,Tl,h.clear().ch(47).int(e.supplyCap),s+2*v,n+1.5*v,M)}function _n(e){let t=Math.floor(e.clock);if(!b.dirty&&t===ve)return;ve=t;let n=b.begin();nF(n,i.clock,v,8*v);let r=i.clock.y+i.clock.h/2,a=Math.round(18*v);h.clear().clock(t);let o=sl(Tl,h,P),s=a+9*v+o,c=Math.round(i.clock.x+(i.clock.w-s)/2);SN(n,gM,c,Math.round(r-a/2),a),cl(n,Tl,h,c+a+9*v,r,P)}function vn(e){if(!e.dev.visible||!x.dirty&&_-ye<.25)return;ye=_;let t=x.begin(),n=i.dev;t.fillStyle=`rgba(14,15,17,0.78)`,tF(t,n.x,n.y,n.w,n.h,6*v),t.fill(),t.fillStyle=$.goldDim,t.fillRect(n.x+6*v,n.y,n.w-6*v,Math.max(1,Math.round(v))),yn=t,xn=n.y+n.h/2+.5*v,bn=n.x+12*v,Sn(`FRAME`,e.dev.frameMs,2,` ms`),Sn(`GPU`,e.dev.gpuMs,2,` ms`),Sn(`UNITS`,e.dev.unitCount,0,``),Sn(`HUD`,m.cpuMs,2,` ms`)}let yn=r,bn=0,xn=0;function Sn(e,t,n,r){bn+=al(yn,tu,e,bn,xn,R)+6*v,h.clear().fixed(t,n),r&&h.str(r),cl(yn,tu,h,bn,xn,z),bn+=sl(tu,h.clear().str(n?`00.00`:`0000`).str(r),z)+12*v}function Cn(e){let t=e.minimap;if(!S.dirty&&t.imageVersion===be)return;if(t.image&&t.imageVersion!==be){xe||=document.createElement(`canvas`),xe.width=t.image.width,xe.height=t.image.height;let e=new ImageData(new Uint8ClampedArray(t.image.data),t.image.width,t.image.height);xe.getContext(`2d`).putImageData(e,0,0)}be=t.imageVersion;let n=S.begin();nF(n,i.minimap,v,11*v);let r=i.map;n.save(),tF(n,r.x,r.y,r.w,r.h,6*v),n.clip(),n.fillStyle=`#101214`,n.fillRect(r.x,r.y,r.w,r.h),t.image&&xe&&(n.imageSmoothingEnabled=!0,n.imageSmoothingQuality=`high`,n.translate(r.x+(s?r.w:0),r.y+(c?r.h:0)),n.scale(s?-1:1,c?-1:1),n.drawImage(xe,0,0,r.w,r.h),n.setTransform(1,0,0,1,-S.x,-S.y));let a=n.createRadialGradient(r.x+r.w/2,r.y+r.h/2,r.w*.38,r.x+r.w/2,r.y+r.h/2,r.w*.78);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,0.5)`),n.fillStyle=a,n.fillRect(r.x,r.y,r.w,r.h),n.restore(),n.strokeStyle=`rgba(0,0,0,0.8)`,n.lineWidth=1,tF(n,r.x+.5,r.y+.5,r.w-1,r.h-1,6*v),n.stroke()}let wn=(e,t)=>i.map.x+(s?.5-e/t:.5+e/t)*i.map.w,Tn=(e,t)=>i.map.y+(c?.5-e/t:.5+e/t)*i.map.h;function En(e,t){if((Se+=t)<.066&&!C.dirty)return;Se=0;let n=C.begin(),r=e.minimap,i=r.unitCount,a=r.worldSize,o=Math.max(2,Math.round(3.2*v)),s=o/2;n.fillStyle=`rgba(0,0,0,0.75)`;for(let e=0;e<i;e++)n.fillRect(Math.round(wn(r.unitX[e],a)-s)-1,Math.round(Tn(r.unitZ[e],a)-s)-1,o+2,o+2);for(let e=bA.length;e>=0;e--){n.fillStyle=e<bA.length?bA[e].bright:xA.bright;for(let t=0;t<i;t++)(r.unitTeam[t]<bA.length?r.unitTeam[t]:bA.length)===e&&n.fillRect(Math.round(wn(r.unitX[t],a)-s),Math.round(Tn(r.unitZ[t],a)-s),o,o)}}function er(e,t){let n=e.minimap,a=n.worldSize,o=i.map;ei(C),r.save(),r.beginPath(),r.rect(o.x,o.y,o.w,o.h),r.clip();let s=n.view;r.beginPath(),r.moveTo(wn(s[0],a),Tn(s[1],a)),r.lineTo(wn(s[2],a),Tn(s[3],a)),r.lineTo(wn(s[4],a),Tn(s[5],a)),r.lineTo(wn(s[6],a),Tn(s[7],a)),r.closePath(),r.lineJoin=`miter`,r.strokeStyle=`rgba(0,0,0,0.6)`,r.lineWidth=Math.max(2,2.6*v)+1,r.stroke(),r.strokeStyle=$.ivory,r.lineWidth=Math.max(1,1.4*v),r.stroke();for(let e=0;e<bF;e++){if(G[e]>=SF)continue;let n=G[e]/SF;G[e]+=t;let i=wn(cn[e],a),o=Tn(ln[e],a),s=sn[e]===1?$.danger:sn[e]===2?$.ivory:$.amber;r.strokeStyle=s,r.fillStyle=s;for(let e=0;e<2;e++){let t=n*2-e*.5;t<=0||t>=1||(r.globalAlpha=(1-t)*.95,r.lineWidth=Math.max(1.5,2*v),r.beginPath(),r.arc(i,o,(3+t*22)*v,0,6.2832),r.stroke())}r.globalAlpha=Math.min(1,(1-n)*3);let c=2.6*v;r.beginPath(),r.moveTo(i,o-c),r.lineTo(i+c,o),r.lineTo(i,o+c),r.lineTo(i-c,o),r.closePath(),r.fill()}r.restore()}function tr(e){if(e.idleCount<=0||!O.dirty&&e.idleCount===pt)return;pt=e.idleCount;let t=O.begin(),n=i.idle;nF(t,n,v,6*v);let r=Math.round(16*v),a=n.y+n.h/2;SN(t,EM,n.x+Math.round(9*v),Math.round(a-r/2),r,fF),cl(t,Tl,h.clear().int(e.idleCount),n.x+9*v+r+6*v,a,fe)}let nr=e=>Math.max(0,Math.min(32,Math.ceil(e*32)));function rr(e,t,n,r,a){let o=i.tile0.x+t%12*i.tileStepX,s=i.tile0.y+Math.floor(t/12)*i.tileStepY,c=i.tile0.w,l=i.tile0.h,u=r>.66?0:r>.33?1:2,d=Math.max(2,Math.round(3*v)),f=Math.round(3*v),p=s+l-d-f;e.fillStyle=a?hF[u]:mF[u],e.fillRect(o,s,c,l),e.save(),e.beginPath(),e.rect(o,s,c,p-1-s),e.clip();let m=c-Math.round(2*v);SN(e,n.mark,o+Math.round(v),s,m,ar),e.restore(),e.fillStyle=a?`rgba(255,250,235,0.85)`:gF[u],e.fillRect(o,s,c,Math.max(1,Math.round(v))),e.fillStyle=`#0b0c0d`,e.fillRect(o,p-1,c,s+l-p+1),e.fillStyle=u===0?SA(0).bright:u===1?$.amber:$.danger,e.fillRect(o+f,p,Math.max(1,Math.round((c-f*2)*r)),d)}function ir(e){let t=w.begin(),n=i.selection,r=e.selection;if(nF(t,n,v,11*v),r.count===1){let e=a[r.type[0]]??a[0],o=r.health[0],s=i.portrait,c=SA(0);t.save(),tF(t,s.x,s.y,s.w,s.h,7*v),t.clip();let l=t.createLinearGradient(s.x,s.y,s.x+s.w*.4,s.y+s.h);l.addColorStop(0,`#5a6258`),l.addColorStop(1,`#262c2c`),t.fillStyle=l,t.fillRect(s.x,s.y,s.w,s.h);let u=t.createRadialGradient(s.x+s.w*.78,s.y+s.h*.2,0,s.x+s.w*.78,s.y+s.h*.2,s.w*.8);u.addColorStop(0,`rgba(255,190,90,0.42)`),u.addColorStop(1,`rgba(255,170,50,0)`),t.fillStyle=u,t.fillRect(s.x,s.y,s.w,s.h),SN(t,e.portrait,s.x+Math.round(+v),s.y+Math.round(2*v),s.w-Math.round(+v),ar),t.restore(),t.strokeStyle=`rgba(0,0,0,0.7)`,t.lineWidth=1,tF(t,s.x-.5,s.y-.5,s.w+1,s.h+1,7*v),t.stroke(),t.strokeStyle=`rgba(200,164,92,0.55)`,tF(t,s.x+.5,s.y+.5,s.w-1,s.h-1,7*v),t.stroke();let d=s.x+s.w+Math.round(16*v),f=n.x+n.w-Math.round(16*v),p=n.y+Math.round(36*v),m=d+al(t,Tl,e.index,d,p,B)+9*v;m+=al(t,Tl,e.name.toUpperCase(),m,p,ee)+16*v,al(t,tu,e.role.toUpperCase(),m,p,I);let g=Math.max(0,Math.ceil(o*e.maxHealth-1e-6));h.clear().ch(47).int(e.maxHealth);let _=cl(t,Tl,h,f,p,V);cl(t,Tl,h.clear().int(g),f-_-3*v,p,te);let y=n.y+Math.round(46*v),b=Math.round(9*v),x=f-d;rF(t,d-1,y-1,x+2,b+2);let S=e.segments,C=Math.max(1,Math.round(1.5*v)),w=Math.round(x*Math.max(0,Math.min(1,o)));t.fillStyle=o>.66?c.bright:o>.33?$.amber:$.danger,t.fillRect(d,y,w,b),t.fillStyle=`rgba(255,255,255,0.28)`,t.fillRect(d,y,w,Math.max(1,Math.round(1.5*v))),t.fillStyle=`rgba(0,0,0,0.25)`,t.fillRect(d,y+b-Math.max(1,Math.round(2*v)),w,Math.max(1,Math.round(2*v))),t.fillStyle=`#0a0b0c`;for(let e=1;e<S;e++)t.fillRect(d+Math.round(x*e/S)-Math.floor(C/2),y,C,b);let T=n.y+Math.round(71*v),E=n.y+Math.round(87*v),D=x/5,O=(e,n,r,i,a)=>{let o=d+Math.round(D*e);e>0&&iF(t,o-10*v,T-8*v,E+1*v,$.line,Math.max(1,v)),al(t,tu,n,o,T,F),h.clear().fixed(r,i),a&&h.str(a),cl(t,tu,h,o,E,L)};O(0,`DAMAGE`,e.damage,0,``),O(1,`RANGE`,e.range,0,` m`),O(2,`SPEED`,e.speed,1,``),O(3,`ARMOR`,e.armor,0,``),O(4,`RELOAD`,e.cooldown,1,` s`);return}let o=n.x+Math.round(17*v);cl(t,Tl,h.clear().int(r.count),o,n.y+Math.round(46*v),ne);let s=n.y+Math.round(67*v);for(let e=0;e<at&&e<2;e++){let n=a[rt[e]]??a[0],r=o+al(t,Tl,n.index,o,s,re)+6*v;r+=al(t,Tl,n.name.toUpperCase(),r,s,H)+6*v,at>1&&(h.clear().ch(215).int(it[e]),cl(t,tu,h,r,s,U)),s+=Math.round(17*v)}at===1&&al(t,tu,`SELECTED`,o,s-+v,F),iF(t,i.tile0.x-13*v,n.y+16*v,n.y+n.h-16*v,$.lineStrong,Math.max(1,v));for(let e=0;e<Ee;e++){let n=tt[e],i=r.health[n];rr(t,e,a[r.type[n]]??a[0],i,e===yt),nt[e]=nr(i)}if(et>0){let e=i.tile0.x+11*i.tileStepX,n=i.tile0.y+1*i.tileStepY;t.fillStyle=`#16171a`,t.fillRect(e,n,i.tile0.w,i.tile0.h),cl(t,Tl,h.clear().ch(43).int(et),e+i.tile0.w/2-+v,n+i.tile0.h/2,ue)}}let ar=function(e){return sM({team:e.base})}(SA(0));function or(e){let t=e.selection,n=t.count;if(en.selection=n>0,n===0){we=0;return}let r=n|0;for(let e=0;e<n;e++)r=Math.imul(r,33)+t.type[e]|0;let i=w.dirty;if(n!==we||r!==Ce){we=n,Ce=r,i=!0,at=0;for(let e=0;e<n;e++){let n=t.type[e],r=0;for(;r<at&&rt[r]!==n;)r++;if(r===at){if(at>=CF)continue;rt[r]=n,it[r]=0,at++}it[r]++}for(let e=1;e<at;e++)for(let t=e;t>0&&rt[t-1]>rt[t];t--){let e=rt[t];rt[t]=rt[t-1],rt[t-1]=e;let n=it[t];it[t]=it[t-1],it[t-1]=n}Ee=n>24?23:n,et=n-Ee;let e=0;for(let r=0;r<at&&e<Ee;r++)for(let i=0;i<n&&e<Ee;i++)t.type[i]===rt[r]&&(tt[e++]=i);Te=-1}if(n===1){let n=a[t.type[0]]??a[0],r=Math.ceil(t.health[0]*n.maxHealth-1e-6);r!==Te&&(Te=r,i=!0),i&&ir(e);return}if(yt!==Ct&&(i=!0,Ct=yt),i){ir(e);return}let o=null;for(let e=0;e<Ee;e++){let n=tt[e],r=nr(t.health[n]);r!==nt[e]&&(o===null&&(o=w.g).setTransform(1,0,0,1,-w.x,-w.y),rr(o,e,a[t.type[n]]??a[0],t.health[n],e===yt),nt[e]=r)}}function sr(e){let t=e.groups.count,n=0,r=e.groups.active+2|0;for(let e=0;e<10;e++)t[e]>0&&(n|=1<<e),r=Math.imul(r,131)+t[e]|0;if(r=Math.imul(r,131)+bt+1|0,st=n,en.groupMask=n,!T.dirty&&r===ot)return;ot=r;let a=T.begin(),o=0,s=i.group0.w,c=i.group0.h,l=Math.round(5*v);for(let r=0;r<10;r++){let u=(r+1)%10;if(!(n&1<<u))continue;let d=i.group0.x+o*i.groupStep,f=i.group0.y,p=u===e.groups.active,m=u===bt;o++,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-l,f+c),a.lineTo(d,f+c),a.closePath(),a.fillStyle=p?`rgba(52,47,36,0.95)`:m?`rgba(40,42,48,0.95)`:`rgba(18,19,22,0.9)`,a.fill(),a.strokeStyle=$.keyline,a.lineWidth=1,a.stroke(),a.fillStyle=p?$.goldBright:`rgba(200,164,92,0.45)`,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-.4*v,f+Math.max(1,Math.round((p?2:1)*v))),a.lineTo(d+l-.4*v,f+Math.max(1,Math.round((p?2:1)*v))),a.closePath(),a.fill();let g=f+c/2+.5*v;cl(a,Tl,h.clear().int(u),d+l+5*v,g,W),ie.fill=p?$.ivory:$.ivoryDim,cl(a,tu,h.clear().int(t[u]),d+s-l-4*v,g,ie)}}function cr(e,t,n,r){tF(e,t.x+r,t.y+r,t.w-r*2,t.h-r*2,n)}function lr(e){if(en.commands=ut.length>0,!en.commands)return;let t=-1;if(e.armed!==null)for(let n=0;n<ut.length;n++)ut[n].id===e.armed&&(t=n);Tt>=0&&_>Et&&(Tt=-1);let n=xt>=0&&xt===vt?xt:Tt,r=(vt+1|n+1<<5|t+1<<10)^Math.imul(e.commandsDisabled+1,0x9e3779b1);if(!E.dirty&&r===ct&&ut===lt)return;ct=r,lt=ut;let a=E.begin();nF(a,i.card,v,11*v);let o=6*v,s=Math.round(30*v);for(let r=0;r<i.buttonCount&&r<ut.length;r++){let c=i.buttons[r],l=ut[r],u=!!(e.commandsDisabled&1<<r),d=r===t,f=!u&&r===n,p=!u&&r===vt,m=a.createLinearGradient(0,c.y,0,c.y+c.h);u?(m.addColorStop(0,`#191a1d`),m.addColorStop(1,`#151619`)):f?(m.addColorStop(0,`#15161a`),m.addColorStop(1,`#1f2126`)):d?(m.addColorStop(0,`#4a3415`),m.addColorStop(1,`#2a1d0e`)):p?(m.addColorStop(0,`#3c3f47`),m.addColorStop(1,`#282a30`)):(m.addColorStop(0,`#2c2e34`),m.addColorStop(1,`#1e2024`)),a.fillStyle=m,cr(a,c,o,0),a.fill(),a.lineWidth=1,a.strokeStyle=`rgba(0,0,0,0.75)`,cr(a,c,o,-.5),a.stroke(),d?(a.save(),a.shadowColor=$.amberGlow,a.shadowBlur=10*v,a.strokeStyle=$.amber,a.lineWidth=Math.max(1,Math.round(1.5*v)),cr(a,c,o,a.lineWidth/2),a.stroke(),a.restore()):u||(a.strokeStyle=p?`rgba(239,230,210,0.55)`:`rgba(239,230,210,0.13)`,cr(a,c,o,.5),a.stroke(),f||(a.fillStyle=p?`rgba(255,255,255,0.20)`:`rgba(255,255,255,0.10)`,a.fillRect(c.x+o+1,c.y+1,c.w-o-2,1)));let h=f?Math.round(v):0,g=c.x+Math.round((c.w-s)/2),_=c.y+Math.round((c.h-s)/2+3*v)+h;d&&(a.save(),a.shadowColor=$.amberGlow,a.shadowBlur=8*v),SN(a,l.icon,g,_,s,u?dF:d?uF:p?lF:cF),d&&a.restore(),l.hotkey?al(a,tu,l.hotkey,c.x+6*v,c.y+14*v+h,u?oe:ae):SN(a,eN,c.x+Math.round(3*v),c.y+Math.round(3.5*v)+h,Math.round(14*v),u?dF:pF)}}function ur(){let e=en.commands&&vt>=0&&vt<ut.length?vt:-1;if(e===dt&&ut===ft&&!D.dirty||(dt=e,ft=ut,e<0))return;let t=ut[e],n=Math.round(292*v),r=Math.round(13*v),a=Math.round(18*v),o=ll(eu,t.description,ce,n-r*2),s=Math.round(r+22*v+8*v+o.length*a+r-5*v);mn.w=n,mn.h=s,mn.x=i.tipX-n,mn.y=i.tipY-s,D.place(mn,Math.ceil(22*v));let c=D.begin();nF(c,mn,v,9*v);let l=mn.x+r,u=mn.y+r,d=al(c,Tl,t.name.toUpperCase(),l,u+15*v,se),f=Math.round(18*v),p=mn.x+n-r,m=u+Math.round(+v);if(t.hotkey){let e=Math.max(f,Math.round(nl(tu,t.hotkey,le)+12*v));c.fillStyle=`rgba(200,164,92,0.14)`,c.fillRect(p-e,m,e,f),c.strokeStyle=$.goldDim,c.lineWidth=1,c.strokeRect(p-e+.5,m+.5,e-1,f-1),al(c,tu,t.hotkey,p-e/2,m+f/2+.5,le)}else SN(c,eN,p-Math.round(18*v),m-Math.round(+v),Math.round(20*v),pF);c.fillStyle=$.line,c.fillRect(l,u+Math.round(24*v),n-r*2,1),c.fillStyle=$.amber,c.fillRect(l,u+Math.round(24*v),Math.min(d,n-r*2),Math.max(1,Math.round(v)));let h=u+Math.round(24*v)+Math.round(19*v);for(let e of o)al(c,eu,e,l,h,ce),h+=a}function dr(e){let t=un.get(e);if(t)return t;let n=Math.round(34*v),r=Math.max(3,Math.round(4.5*v)),i=n+4,a=r+4,o=bA.length+1,s=document.createElement(`canvas`);s.width=i*(n+1),s.height=a*o;let c=s.getContext(`2d`),l=Math.max(1,Math.round(v));for(let t=0;t<o;t++){let o=t<bA.length?bA[t]:xA;for(let s=0;s<=n;s++){let u=s*i,d=t*a;c.fillStyle=`rgba(0,0,0,0.9)`,c.fillRect(u+1,d+1,i-2,a-2),c.fillStyle=`rgba(0,0,0,0.35)`,c.fillRect(u,d,i,a),c.fillStyle=o.deep,c.globalAlpha=.55,c.fillRect(u+2,d+2,n,r),c.globalAlpha=1,c.fillStyle=o.bright,c.fillRect(u+2,d+2,s,r),c.fillStyle=`rgba(255,255,255,0.38)`,c.fillRect(u+2,d+2,s,1),c.fillStyle=`rgba(0,0,0,0.9)`;for(let t=1;t<e;t++)c.fillRect(u+2+Math.round(n*t/e)-(l>>1),d+2,l,r)}}return t={c:s,cw:i,ch:a,inner:n},un.set(e,t),t}function fr(e){let t=e.units,n=t.count;if(n===0)return;let{c:i,cw:o,ch:s,inner:c}=dr((a[0]??TP).segments),f=Math.round(3*v),p=1/(u-l),m=bA.length,h=d&&e.selection.count!==1?2:3;for(let e=0;e<n;e++){let n=t.health[e],a=t.flags[e];if(n<=0||n>=.999&&(a&h)===0)continue;let u=1-(t.dist[e]-l)*p;if(u<=.03)continue;u>1&&(u=1),a&3||(u*=.9);let d=Math.ceil(n*c);d>c&&(d=c),d<1&&(d=1);let g=t.team[e]<m?t.team[e]:m;r.globalAlpha=u,r.drawImage(i,d*o,g*s,o,s,Math.round(t.x[e]-o/2),Math.round(t.y[e]-s-f),o,s)}r.globalAlpha=1}function pr(e){let t=e.dragBox;if(!t.active)return;let n=Math.round(Math.min(t.x0,t.x1)),i=Math.round(Math.min(t.y0,t.y1)),a=Math.round(Math.max(t.x0,t.x1)),o=Math.round(Math.max(t.y0,t.y1)),s=a-n,c=o-i;if(s<3&&c<3)return;r.fillStyle=`rgba(230,247,184,0.075)`,r.fillRect(n,i,s,c);let l=Math.max(1,Math.round(1.25*v));r.strokeStyle=`rgba(0,0,0,0.55)`,r.lineWidth=l+2,r.strokeRect(n+.5,i+.5,s-1,c-1),r.strokeStyle=`rgba(232,246,190,0.85)`,r.lineWidth=l,r.strokeRect(n+l/2,i+l/2,s-l,c-l);let u=Math.min(Math.round(9*v),s/2,c/2),d=Math.max(2,Math.round(2.5*v));r.fillStyle=_F,r.fillRect(n,i,u,d),r.fillRect(n,i,d,u),r.fillRect(a-u,i,u,d),r.fillRect(a-d,i,d,u),r.fillRect(n,o-d,u,d),r.fillRect(n,o-u,d,u),r.fillRect(a-u,o-d,u,d),r.fillRect(a-d,o-u,d,u)}function mr(e,t,n){r.beginPath();for(let i=0;i<4;i++){let a=.7854+i*1.5708,o=Math.cos(a),s=Math.sin(a),c=-s,l=o;r.moveTo(o*(e+t)+c*n,s*(e+t)+l*n),r.lineTo(o*e,s*e),r.lineTo(o*(e+t)-c*n,s*(e+t)-l*n)}}function hr(e,t){let n=e.markers;for(let e=0;e<n.count;e++)gr(n.kind[e],n.x[e],n.y[e]);n.count=0;let i=e.groundSquash;for(let e=0;e<yF;e++){let n=on[e];if(n>=xF)continue;on[e]=n+t;let a=n/xF,o=1-(1-a)*(1-a)*(1-a),s=nn[e],c=s===1,l=a<.55?1:1-(a-.55)/.45,u=c?$.danger:s===2?SA(0).bright:_F,d=c?$.amber:$.ivory;r.save(),r.translate(Math.round(rn[e]),Math.round(an[e])),r.scale(v,v*i),r.globalAlpha=l,r.lineJoin=`miter`,r.lineCap=`butt`,mr(30-20*o,9,6.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.6,r.stroke(),r.strokeStyle=u,r.lineWidth=3,r.stroke(),r.globalAlpha=l*(1-o)*.9,r.beginPath(),r.arc(0,0,8+30*o,0,6.2832),r.strokeStyle=u,r.lineWidth=1.6,r.stroke(),r.globalAlpha=l;let f=4.2*(1-.35*o);r.beginPath(),c?(r.moveTo(-f*1.5,-f*1.5),r.lineTo(f*1.5,f*1.5),r.moveTo(f*1.5,-f*1.5),r.lineTo(-f*1.5,f*1.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.4,r.stroke(),r.strokeStyle=d,r.lineWidth=2.8,r.stroke()):(r.moveTo(0,-f*1.2),r.lineTo(f*1.2,0),r.lineTo(0,f*1.2),r.lineTo(-f*1.2,0),r.closePath(),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=2.6,r.stroke(),r.fillStyle=d,r.fill()),r.restore()}}function gr(e,t,n){let r=0,i=-1;for(let e=0;e<yF;e++){if(on[e]>=xF){r=e,i=1e9;break}on[e]>i&&(i=on[e],r=e)}nn[r]=e,rn[r]=t,an[r]=n,on[r]=0}function _r(e,t,n){let r=0,i=-1;for(let e=0;e<bF;e++){if(G[e]>=SF){r=e;break}G[e]>i&&(i=G[e],r=e)}sn[r]=e,cn[r]=t,ln[r]=n,G[r]=0}function vr(e,t){let i=e.cursor,a=i.mode;if(t?a=`default`:a!==`invalid`&&e.armed!==null&&(a=e.armed===`attackMove`?`attack`:e.armed===`patrol`?`patrol`:`move`),e.armed!==null&&!t&&i.visible){if(e.armed!==mt||k.dirty){mt=e.armed;let t=function(e){return e===`attackMove`?`ATTACK-MOVE`:e===`patrol`?`PATROL`:e===`move`?`MOVE`:e.toUpperCase()}(e.armed);de.fill=e.armed===`attackMove`?$.amberHot:$.ivory,hn.w=Math.ceil(nl(tu,t,de))+8,hn.h=Math.ceil(16*v),hn.x=0,hn.y=0,k.place(hn,0);let n=k.begin();n.setTransform(1,0,0,1,0,0),al(n,tu,t,4,hn.h/2,de)}r.drawImage(k.c,0,0,k.w,k.h,Math.round(i.x-hn.w/2),Math.round(i.y+20*v),k.w,k.h)}if(n.softwareCursor)i.visible&&cP(r,a,i.x,i.y,dn);else if(p){let e=dP(a,dn>64?64:dn);e!==ht&&(ht=e,p.style.cursor=e)}}function yr(e,t){gt=e,_t=t,vt=en.commands?bP(i,e,t):-1,yt=en.selection&&we>1?xP(i,Ee,e,t):-1,(bt=st?SP(i,st,e,t):-1)!==wt&&(wt=bt,ot=-1)}function br(e,t){return yP(i,en,e,t)}function xr(e,n,r){let a=tn?tn.minimap.worldSize:1;CP(i,a,s,c,e,n,g),r?t.onMinimapOrder?.(g[0],g[1]):t.onMinimapNavigate?.(g[0],g[1])}function Sr(){vt=yt=-1,bt!==-1&&(bt=-1,wt=-1,ot=-1)}function Cr(e,n,r,a=!1){if(f.down(r,br(e,n)!==null)===2)return gt=e,_t=n,Sr(),!1;yr(e,n);let o=br(e,n);return o===`minimap`?hP(i.map,e,n)&&(r===0?(St=!0,xr(e,n,!1)):r===2&&xr(e,n,!0)):o!==null&&r===0&&(o===`commands`?vt>=0&&!(tn&&tn.commandsDisabled&1<<vt)&&(xt=vt):o===`selection`?yt>=0&&t.onSelectTile?.(tt[yt],a):o===`groups`?bt>=0&&t.onControlGroup?.(bt):o===`idle`&&t.onIdle?.()),!0}function wr(e,t){return f.owner===2?(gt=e,_t=t,!1):(yr(e,t),St&&xr(e,t,!1),f.owner===1)}function Tr(e,n,r){if(f.up(r)!==1)return f.owner===0?yr(e,n):(gt=e,_t=n),!1;if(yr(e,n),r===0&&(St=!1,xt>=0)){let e=xt;xt=-1,e===vt&&e<ut.length&&t.onCommand?.(ut[e].id)}return!0}function Er(){f.cancel(),St=!1,xt=-1}function ei(e){r.drawImage(e.c,0,0,e.w,e.h,e.x,e.y,e.w,e.h)}function ti(t,n){let a=performance.now();tn=t,_+=n;let s=e.width,c=e.height;ut=t.commands??(t.selection.count>0?wP:vF),s!==i.width||c!==i.height?fn(s,c,ut.length):Math.min(ut.length,i.buttons.length)!==i.buttonCount&&(vP(i,s,c,ut.length,o),E.place(i.card,Math.ceil(22*v)),ct=-1,dt=-2),en.dev=t.dev.visible,en.idle=t.idleCount>0,en.commands=ut.length>0,en.selection=t.selection.count>0,t.cursor.visible&&(t.cursor.x!==gt||t.cursor.y!==_t)&&!St&&f.owner!==2&&yr(t.cursor.x,t.cursor.y);for(let e=0;e<t.minimap.pings.count;e++)_r(t.minimap.pings.kind[e],t.minimap.pings.x[e],t.minimap.pings.z[e]);t.minimap.pings.count=0,gn(t),_n(t),vn(t),Cn(t),En(t,n),tr(t),or(t),sr(t),lr(t),ur(),r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.clearRect(0,0,s,c),hr(t,n),fr(t),pr(t),ei(y),ei(b),en.dev&&ei(x),ei(S),er(t,n),en.idle&&ei(O),st&&ei(T),en.selection&&ei(w),en.commands&&(ei(E),dt>=0&&ei(D)),vr(t,t.cursor.visible&&f.owner!==2&&br(t.cursor.x,t.cursor.y)!==null);let l=performance.now()-a;m.frames++,m.cpuMs+=(l-m.cpuMs)*(m.frames<20?1/m.frames:.05),l>m.maxMs&&(m.maxMs=l)}return fn(e.width,e.height,0),{render:ti,hitTest:br,prewarm:function(t){for(let e of[Tl,El,eu,tu])il(e);for(let e in wN)CN(wN[e]);for(let e of a)CN(e.portrait),CN(e.mark);let o=e.width,s=e.height;(o!==i.width||s!==i.height)&&fn(o,s,wP.length);for(let e of TN)n.softwareCursor?cP(r,e,o/2,s/2,dn):dP(e,dn>64?64:dn);for(let e of a)dr(e.segments);let c=EP(8,32),l=t&&t.commands?[wP,t.commands]:[wP];c.crystal=1250,c.flux=480,c.supplyUsed=60,c.supplyCap=60,c.clock=4e3,c.dev.visible=!0,c.dev.frameMs=6.9,c.dev.gpuMs=3.1,c.dev.unitCount=400,c.idleCount=3,c.groundSquash=.67;for(let e=0;e<10;e++)c.groups.count[e]=e+1;t&&(c.minimap.image=t.minimap.image,c.minimap.imageVersion=t.minimap.imageVersion,c.minimap.worldSize=t.minimap.worldSize);let u=c.units;u.count=6;for(let e=0;e<6;e++)u.x[e]=o*.5+e*40,u.y[e]=s*.4,u.health[e]=.15+e*.17,u.team[e]=e%3,u.flags[e]=e&3,u.dist[e]=40;c.minimap.unitCount=6;for(let e=0;e<6;e++)c.minimap.unitX[e]=e*3,c.minimap.unitZ[e]=e*2,c.minimap.unitTeam[e]=e%3;let d=e=>{c.markers.count=3;for(let e=0;e<3;e++)c.markers.kind[e]=[0,1,2][e],c.markers.x[e]=o*.4+e*90,c.markers.y[e]=s*.5;c.minimap.pings.count=3;for(let e=0;e<3;e++)c.minimap.pings.kind[e]=[0,1,2][e],c.minimap.pings.x[e]=e*9,c.minimap.pings.z[e]=e*7;ti(c,e)};c.cursor.visible=!0,c.cursor.mode=`default`,c.cursor.x=o*.5,c.cursor.y=s*.5,c.dragBox={active:!0,x0:o*.3,y0:s*.3,x1:o*.6,y1:s*.6},d(.016);for(let e of[1,2,13,24,30]){c.selection.count=e;for(let t=0;t<e;t++)c.selection.type[t]=t%a.length,c.selection.health[t]=t*7%10/10+.05;for(let e of l)c.commands=e,d(.1);c.cursor.x=i.tile0.x+4,c.cursor.y=i.tile0.y+4,d(.1),c.cursor.x=o*.5,c.cursor.y=s*.5}for(let e of l){c.commands=e,ti(c,.016);for(let t=0;t<i.buttonCount&&t<e.length;t++)c.cursor.x=i.buttons[t].x+4,c.cursor.y=i.buttons[t].y+4,c.commandsDisabled=0,d(.1),xt=t,d(.1),xt=-1,c.commandsDisabled=1<<t,d(.1);c.commandsDisabled=0}c.cursor.x=o*.5,c.cursor.y=s*.5;for(let e of[`move`,`attackMove`,`patrol`])c.armed=e,d(.1);for(let e of TN)c.cursor.mode=e,c.armed=null,d(.1);c.cursor.x=i.group0.x+2,c.cursor.y=i.group0.y+2,d(.1),on.fill(9),G.fill(9),gt=_t=-1,Sr(),Ct=-1,xt=-1,Tt=-1,St=!1,f.cancel(),tn=null,t&&ti(t,0),r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,o,s),m.cpuMs=0,m.maxMs=0,m.frames=0},pointerDown:Cr,pointerMove:wr,pointerUp:Tr,pointerCancel:Er,attach:function(){let t=e.getBoundingClientRect(),n=()=>{t=e.getBoundingClientRect()},r=n=>(n.clientX-t.left)*e.width/(t.width||1),i=n=>(n.clientY-t.top)*e.height/(t.height||1),a=e=>{n(),Cr(r(e),i(e),e.button,e.shiftKey)&&(e.stopPropagation(),e.preventDefault())},o=e=>{e.buttons===0&&f.held!==0&&Er(),wr(r(e),i(e))&&e.stopPropagation()},s=e=>{Tr(r(e),i(e),e.button)&&e.stopPropagation()},c=e=>{let t=e;n(),(f.owner===1||br(r(t),i(t))!==null)&&e.preventDefault()};return window.addEventListener(`pointerdown`,a,!0),window.addEventListener(`pointermove`,o,!0),window.addEventListener(`pointerup`,s,!0),window.addEventListener(`pointercancel`,Er,!0),window.addEventListener(`blur`,Er),window.addEventListener(`contextmenu`,c,!0),window.addEventListener(`resize`,n),()=>{window.removeEventListener(`pointerdown`,a,!0),window.removeEventListener(`pointermove`,o,!0),window.removeEventListener(`pointerup`,s,!0),window.removeEventListener(`pointercancel`,Er,!0),window.removeEventListener(`blur`,Er),window.removeEventListener(`contextmenu`,c,!0),window.removeEventListener(`resize`,n)}},spawnMarker:gr,ping:_r,flashCommand(e){for(let t=0;t<ut.length;t++)ut[t].id===e&&(Tt=t,Et=_+.12)},setUnitTypes(e){a=e;for(let e of A)e.dirty=!0;we=-1,un.clear()},layout:i,stats:m,dispose(){p&&(p.style.cursor=``);for(let e of A)e.c.width=e.c.height=1;un.clear()}}}var TF={crystal:450,flux:125,supplyCap:60,supplyCapLarge:200},EF=[0,1,2],eI=[`move`,`attackMove`,`stop`,`hold`,`patrol`],tI=class{hud;state;shown=!1;canvas;game;cam;view;controls;minimap;wasArmed=null;ray=new Float32Array(3);detach=null;cleared=!0;constructor(e,t,n,r,i,a,o,s={}){this.canvas=e,this.game=n,this.cam=r,this.view=i,this.controls=a,this.minimap=o;let c=a.input;this.hud=wF(e,{onCommand:e=>{eI.includes(e)&&a.command(e)},onMinimapNavigate:(e,t)=>r.lookAt(e,t),onMinimapOrder:(e,t)=>a.orderAt(c.armed&&lj(c.armed)?c.armed:`move`,e,t,!1),onSelectTile:(e,t)=>this.selectTile(e,t),onControlGroup:e=>{n.recallGroup(e)},onIdle:()=>n.selectIdle(0)},{softwareCursor:s.softwareCursor??!1,cursorTarget:t});let l=this.state=EP(n.maxUnits,n.maxUnits);l.dragBox=c.box,l.minimap.worldSize=n.world.size,l.minimap.image=o.image,l.dev.visible=s.dev??!1,l.crystal=TF.crystal,l.flux=TF.flux,i.overlay=l.units,i.groundMarkers=!1,a.onOrder=(e,t,r,i)=>{this.hud.flashCommand(e),t>=0&&r===r?this.hud.spawnMarker(EF[t]??0,r,i):t>=0&&this.hud.ping(2,n.markers.x[n.markers.count-1],n.markers.z[n.markers.count-1])},this.visible=!0}get visible(){return this.shown}set visible(e){e!==this.shown&&(this.shown=e,e?this.detach=this.hud.attach():(this.detach?.(),this.detach=null,this.hud.pointerCancel()))}prewarm(){this.minimap.refresh(this.game.conversion),this.state.minimap.imageVersion=this.minimap.version,this.hud.prewarm(this.state)}dispose(){this.visible=!1,this.hud.dispose(),this.view.overlay=null,this.view.groundMarkers=!0,this.controls.onOrder=null}overInterface(){let e=this.controls.input;return this.visible&&e.mouseX>=0&&this.hud.hitTest(e.mouseX,e.mouseY)!==null}selectTile(e,t){let n=this.game,r=n.view.slotEnd,i=0;for(let a=0;a<r;a++)if(n.selected[a]&&n.vis[a]===b4.Alive&&i++===e){t?n.setSelected(a,!1):(n.clearSelection(),n.setSelected(a,!0));return}}resize(e,t){this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t)}frame(e,t,n){if(!this.visible){this.cleared||=(this.canvas.getContext(`2d`).clearRect(0,0,this.canvas.width,this.canvas.height),!0);return}this.cleared=!1;let r=this.state,i=this.game,a=i.view,o=this.cam,s=this.controls.input,c=i.sim.unitDefs,l=a.slotEnd,u=this.canvas.width,d=this.canvas.height,f=0,p=0,m=0,h=0,g=r.selection,_=r.minimap;for(let e=0;e<l;e++){if(!a.alive[e])continue;let t=a.team[e];_.unitX[h]=a.x[e],_.unitZ[h]=a.z[e],_.unitTeam[h]=t,h++,t===0&&(f++,a.state[e]===bv.Idle&&a.order[e]===J.None&&p++,i.selected[e]&&m<g.type.length&&(g.type[m]=0,g.health[m]=a.hp[e]/c[a.kind[e]].hp,m++))}_.unitCount=h,g.count=m,r.supplyUsed=f,r.supplyCap=f>TF.supplyCap?TF.supplyCapLarge:TF.supplyCap,r.clock=a.tick/60,r.idleCount=p;for(let e=0;e<10;e++)r.groups.count[e]=i.groupCount[e];r.groups.active=i.activeGroup;let v=s.armed;v!==this.wasArmed&&(v&&this.hud.flashCommand(v),this.wasArmed=v),r.armed=v,r.cursor.x=s.mouseX,r.cursor.y=s.mouseY,r.cursor.visible=s.mouseX>=0;let y=`default`;v===`attackMove`?y=`attack`:v===`patrol`?y=`patrol`:v===`move`?y=`move`:this.controls.hoverKind===`enemy`?y=i.selectedCount>0?`attack`:`enemy`:this.controls.hoverKind===`own`&&(y=`friendly`),r.cursor.mode=y,r.groundSquash=Math.sin(r4(o.dist)),this.minimap.update(i.conversion),_.imageVersion=this.minimap.version,this.corner(0,0,u,d,0),this.corner(u,0,u,d,1),this.corner(u,d,u,d,2),this.corner(0,d,u,d,3),r.dev.frameMs=t,r.dev.gpuMs=n,r.dev.unitCount=a.unitCount,this.hud.render(r,e)}corner(e,t,n,r,i){let a=this.cam,o=a.screenRay(e,t,n,r,this.ray),s=a.eye,c=this.state.minimap.view,l=s[1]-a.groundY,u=o[1]<-.03?Math.min(l/-o[1],500):500;c[i*2]=s[0]+o[0]*u,c[i*2+1]=s[2]+o[2]*u}restart(){this.minimap.refresh(this.game.conversion),this.hud.pointerCancel()}},nI=[.36,.5,.2],rI=[.22,.37,.15],iI=[.55,.56,.26],aI=[.42,.33,.22],oI=[.44,.42,.39],sI=[.5,.46,.4],cI=[.6,.5,.33],lI=[.2,.42,.5],uI=[.17,.18,.2],dI=[[.1,.62,.56],[.86,.2,.2]],fI=class{image;version=1;base;world;res;row=0;changed=!1;settle=0;sample={team:0,amount:0};constructor(e,t=256){this.world=e,this.res=t,this.base=new Uint8ClampedArray(t*t*4),this.image={width:t,height:t,data:new Uint8ClampedArray(t*t*4)},this.renderBase(),this.image.data.set(this.base)}renderBase(){let t=this.world,n=t.masks,r=n.res,i=this.res,a=t.size,o=t.height,s=this.base,c=t.walk,l=a/i;for(let t=0;t<i;t++){let u=((t+.5)/i-.5)*a,d=Math.min(r-1,Math.max(0,Math.round((u/a+.5)*(r-1))));for(let f=0;f<i;f++){let p=((f+.5)/i-.5)*a,m=d*r+Math.min(r-1,Math.max(0,Math.round((p/a+.5)*(r-1)))),h=n.grassLong[m]/255,g=n.dry[m]/255,_=nI[0]+(rI[0]-nI[0])*h,v=nI[1]+(rI[1]-nI[1])*h,y=nI[2]+(rI[2]-nI[2])*h;_+=(iI[0]-_)*g*.6,v+=(iI[1]-v)*g*.6,y+=(iI[2]-y)*g*.6;let b=n.soil[m]/255,x=n.rock[m]/255,S=n.scree[m]/255;_+=(aI[0]-_)*b,v+=(aI[1]-v)*b,y+=(aI[2]-y)*b,_+=(sI[0]-_)*S,v+=(sI[1]-v)*S,y+=(sI[2]-y)*S,_+=(oI[0]-_)*x,v+=(oI[1]-v)*x,y+=(oI[2]-y)*x;let C=Math.max(0,n.track[m]/255-.45)/.55*(1-x);_+=(cI[0]-_)*C*.8,v+=(cI[1]-v)*C*.8,y+=(cI[2]-y)*C*.8;let w=Math.min(1,Math.max(0,(n.wet[m]/255-.35)/.4));_+=(lI[0]-_)*w,v+=(lI[1]-v)*w,y+=(lI[2]-y)*w;let T=1+(e(o,p+l,u)-e(o,p-l,u)-(e(o,p,u+l)-e(o,p,u-l)))/(2*l)*.55;T=Math.min(1.45,Math.max(.45,T))*(.62+.38*(n.ao[m]/255));let E=Math.min(c.res-1,Math.floor((p+a*.5)/c.cell)),D=Math.min(c.res-1,Math.floor((u+a*.5)/c.cell));!c.data[D*c.res+E]&&w<.5&&(T*=.8);let O=(t*i+f)*4;s[O]=_*T*255,s[O+1]=v*T*255,s[O+2]=y*T*255,s[O+3]=255}}}refresh(e){for(let t=0;t<this.res;t++)this.rows(e,t,1);this.row=0,this.changed=!1,this.settle=0,this.version++}rows(e,t,n){let r=this.res,i=this.world.size,a=this.base,o=this.image.data,s=this.sample;for(let c=0;c<n;c++){let n=(t+c)%r,l=((n+.5)/r-.5)*i;for(let t=0;t<r;t++){let c=((t+.5)/r-.5)*i,u=(n*r+t)*4;e.sample(c,l,s);let d=a[u],f=a[u+1],p=a[u+2],m=s.amount;if(m>.02){let e=dI[s.team]??dI[0],t=m<.85?.75:.16,n=(uI[0]+(e[0]-uI[0])*t)*255,r=(uI[1]+(e[1]-uI[1])*t)*255,i=(uI[2]+(e[2]-uI[2])*t)*255,a=Math.min(1,m*1.6);d+=(n-d)*a,f+=(r-f)*a,p+=(i-p)*a}let h=d+.5|0,g=f+.5|0,_=p+.5|0;(o[u]!==h||o[u+1]!==g||o[u+2]!==_)&&(o[u]=h,o[u+1]=g,o[u+2]=_,this.changed=!0)}}}update(e,t=4){e.activeCount===0&&this.settle>=2||(this.rows(e,this.row,t),this.row+=t,this.row>=this.res&&(this.row=0,this.changed?(this.version++,this.changed=!1,this.settle=0):e.activeCount===0&&this.settle++))}},pI=`#7FE9FF`,mI=`
.sb-load{position:fixed;inset:0;z-index:10;background:#0b0c0e;display:flex;align-items:center;justify-content:center;
  transition:opacity .45s ease;opacity:1}
.sb-load.sb-done{opacity:0;pointer-events:none}
.sb-load canvas{position:static;display:block;width:min(46vw,620px);height:auto;inset:auto}
.sb-stack{display:flex;flex-direction:column;align-items:center}
.sb-track{position:relative;width:min(22vw,300px);height:2px;margin-top:3.2vh;background:rgba(127,233,255,.12);overflow:hidden}
.sb-fill{position:absolute;inset:0;background:${pI};transform-origin:0 50%;transform:scaleX(0);
  transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.sb-sheen{position:absolute;top:0;bottom:0;left:0;width:34%;
  background:linear-gradient(90deg,rgba(214,247,255,0),rgba(214,247,255,.9),rgba(214,247,255,0));
  animation:sb-sweep 1.25s cubic-bezier(.45,0,.55,1) infinite;will-change:transform}
@keyframes sb-sweep{from{transform:translateX(-110%)}to{transform:translateX(400%)}}
.sb-fail .sb-sheen{animation:none;opacity:0}.sb-fail .sb-fill{background:${$.danger};transform:scaleX(1)}
`,hI=[`skirmish`,`seam`,`battle`,`stress`,`meadow`,`meadowRun`,`seamBattle`,`track`,`city`,`cityRising`,`base`,`baseRising`];function gI(e,t){let[n,...r]=e.split(`-`),i=r.includes(`more`)?47:40,a=r.find(e=>/^t\d+$/.test(e)),o=a?Number(a.slice(1)):-1,s=(e,t)=>{let n=r.find(t=>t[0]===e&&/^.\d+$/.test(t));return n?Number(n.slice(1)):t},c=r.some(e=>/^[ypdh]\d+$/.test(e))?{turn:s(`y`,35),pitch:s(`p`,8),dist:s(`d`,360)/100,height:s(`h`,100)/100}:null,l=(e,n,r=!1,a=!1,s=t)=>({scenario:e,zoom:c?`macro`:n,dusk:r,hud:a,units:s,rest:i,ticks:o,closeUp:c});switch(n){case`command`:return l(`seam`,`command`);case`tactical`:return l(`seam`,`tactical`);case`macro`:return l(`seam`,`macro`);case`dusk_tactical`:return l(`seam`,`tactical`,!0);case`dusk_command`:return l(`seam`,`command`,!0);case`battle_tactical`:return l(`battle`,`tactical`);case`battle_command`:return l(`battle`,`command`);case`battle_macro`:return l(`battle`,`macro`);case`dusk_macro`:return l(`seam`,`macro`,!0);case`dusk_battle`:case`dusk_battle_tactical`:return l(`battle`,`tactical`,!0);case`meadow_squad`:return l(`meadow`,`tactical`);case`meadow_sprint`:return l(`meadowRun`,`tactical`);case`meadow_macro`:return l(`meadowRun`,`macro`);case`dusk_meadow`:return l(`meadow`,`tactical`,!0);case`track_tactical`:return l(`track`,`tactical`);case`track_command`:return l(`track`,`command`);case`track_macro`:return l(`track`,`macro`);case`seam_battle`:return l(`seamBattle`,`tactical`);case`seam_battle_command`:return l(`seamBattle`,`command`);case`dusk_seam_battle`:return l(`seamBattle`,`tactical`,!0);case`hud_seam_battle`:return l(`seamBattle`,`tactical`,!1,!0);case`stress`:return l(`stress`,`command`,!1,!1,250);case`stress_tactical`:return l(`stress`,`tactical`,!1,!1,250);case`hud_tactical`:return l(`seam`,`tactical`,!1,!0);case`hud_command`:return l(`seam`,`command`,!1,!0);case`hud_battle`:return l(`battle`,`tactical`,!1,!0);case`skirmish`:return l(`skirmish`,`tactical`);case`city_command`:return l(`city`,`command`);case`city_tactical`:return l(`city`,`tactical`);case`city_macro`:return l(`city`,`macro`);case`dusk_city_command`:return l(`city`,`command`,!0);case`dusk_city_tactical`:return l(`city`,`tactical`,!0);case`dusk_city_macro`:return l(`city`,`macro`,!0);case`hud_city`:return l(`city`,`command`,!0,!0);case`city_rising`:return l(`cityRising`,`command`);case`dusk_city_rising`:return l(`cityRising`,`command`,!0);case`base_command`:return l(`base`,`command`,!1,!1,40);case`base_tactical`:return l(`base`,`tactical`,!1,!1,40);case`base_macro`:return l(`base`,`macro`,!1,!1,40);case`dusk_base_command`:return l(`base`,`command`,!0,!1,40);case`dusk_base_tactical`:return l(`base`,`tactical`,!0,!1,40);case`dusk_base_macro`:return l(`base`,`macro`,!0,!1,40);case`hud_base`:return l(`base`,`command`,!0,!0,40);case`base_rising`:return l(`baseRising`,`command`,!1,!1,40);case`dusk_base_rising`:return l(`baseRising`,`command`,!0,!1,40);default:return null}}var _I=Math.SQRT1_2,vI=[.936,.351],yI=e=>Math.max(1,Math.min(e,Math.ceil(Math.sqrt(e*2.2))));function bI(e,t,n,r){let i=e.world,a=i.starts[0],o=wr(i);o.addSource(a.x,a.z,a.team,34);for(let e=0;e<r;e++)o.step();let s={team:0,amount:0},c=2;for(;c<40&&!(o.sample(a.x+t*c,a.z+n*c,s).amount<.5);c+=.25);return c}function xI(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=r.starts[1],o=Math.hypot(i.x,i.z)||1,s=Math.hypot(a.x,a.z)||1,c=-i.x/o,l=-i.z/o,u=-a.x/s,d=-a.z/s,f=e.spawnSquad(0,n,i.x+4,i.z-18,0,-1,yI(n),1.6),p=e.spawnSquad(1,n,a.x+u*21,a.z+d*21,u,d,yI(n)),m=t.enemyAdvance?[{tick:1200,run:e=>e.issue({type:J.AttackMove,units:p,x:i.x+c*20,z:i.z+l*20})}]:[];return{focusX:i.x,focusZ:i.z-9,yaw:.5,ticks:0,follow:-1,heroSlot:e.sim.slotOf(f[0]??-1),volley:!1,script:m,wide:{x:i.x+4,z:i.z+4,yaw:.5},building:e.buildings[0]}}function SI(e,t,n){let r=Math.max(2,t.units>>1),i=e.world,a=i.starts[0],o=i.starts[1],s=Math.hypot(o.x,o.z)||1;if(!n)for(let t=0;t<2400;t++)e.conversion.step();let c=r>>1,l=e.spawnSquad(0,c,a.x+4,a.z-17,0,-1,yI(c),1.6),u=e.spawnSquad(0,r-c,a.x-14,a.z-13,-_I,-_I,3,1.5);e.issue({type:J.Move,units:u,x:a.x-26,z:a.z-24}),e.selectIds(l),e.spawnSquad(1,Math.max(1,t.units-r),o.x-o.x/s*16,o.z-o.z/s*16,-o.x/s,-o.z/s,yI(t.units-r));let d={x:a.x+4,z:a.z+8,yaw:.5};return{focusX:a.x,focusZ:a.z-9,yaw:.5,ticks:n?620:100,follow:-1,heroSlot:e.sim.slotOf(l[yI(c)>>1]??-1),volley:!1,script:[],wide:d,building:e.buildings[0]}}function CI(e,t){let n=Math.max(2,t.units>>1),r=e.world,i=r.starts[0],a=[[_I,-_I],[.26,-.966],[.966,-.26],[_I,_I],[0,1],[1,0]],o=a[0][0],s=a[0][1],c=0;for(let t of a){let n=bI(e,t[0],t[1],590),r=i.x+t[0]*n,a=i.z+t[1]*n;if(e.open.blockedIn(r,a,13)===0&&e.open.relief(r,a,13)<1.2){o=t[0],s=t[1],c=n;break}c===0&&(o=t[0],s=t[1],c=n)}for(let t=0;t<440;t++)e.conversion.step();let l=i.x+o*c,u=i.z+s*c,d=s,f=-o,p=n>>1,m=n-p,h=e.spawnSquad(0,p,l-o*6,u-s*6,o,s,yI(p),1.6);e.issue({type:J.Move,units:h,x:l+o*.4,z:u+s*.4}),e.selectIds(h);let g=-13.5,_=4.4,v=e.spawnSquad(0,m,l+d*g-o*_,u+f*g-s*_,d,f,2,1.5);e.issue({type:J.Move,units:v,x:l+d*24-o*_,z:u+f*24-s*_});let y=r.starts[1],b=Math.hypot(y.x,y.z)||1;e.spawnSquad(1,Math.max(1,t.units-n),y.x-y.x/b*21,y.z-y.z/b*21,-y.x/b,-y.z/b,yI(t.units-n));let x=h[Math.min(h.length-1,yI(p)>>1)]??-1;return{focusX:l,focusZ:u,yaw:0,ticks:150,follow:-1,heroSlot:e.sim.slotOf(x),volley:!1,script:[]}}function wI(e,t,n,r,i,a,o){let s=EI(e.world),c=Math.atan2(t[0],t[1]),l=Math.ceil(a/2),u=1/0;for(let t=-l;t<=l;t++)for(let a=-l;a<=l;a++){let l=a*2,d=t*2,f=Math.sqrt(l*l+d*d)*.02;if(f>=u||e.open.blockedIn(l,d,n,r)>0||e.open.relief(l,d,n,r)>i)continue;let p=f+eL(s,l,d,0,-(r+22),-2,n*.7)*3+eL(s,l,d,c,-n*.6,n*.6+26,r+5);p<u&&(u=p,o[0]=l,o[1]=d)}return u<1/0}function TI(e,t,n){let r=Math.max(1,t.units>>1),i=[0,0],a=n?Math.ceil(Math.sqrt(r*1.4)):yI(r),o=Math.ceil(r/a)*1.5,s=a*1.5,c=n?13:22,l=c+o+3,u=s*.5+4;wI(e,t.sun??vI,l,u,2,128,i)||e.open.find(0,0,l,u,2,120,i)||e.open.find(0,0,l,u,6,150,i)||e.open.find(0,0,l*.7,u*.7,8,170,i)||(i[0]=0,i[1]=0);let d=i[0],f=i[1],p=c+o*.5,m=e.spawnSquad(0,r,d+p,f,-1,0,a),h=e.spawnSquad(1,r,d-p,f,1,0,a);return n?(e.issue({type:J.Move,units:m,x:d-p,z:f}),e.issue({type:J.Move,units:h,x:d+p,z:f})):(e.issue({type:J.AttackMove,units:m,x:d-4,z:f}),e.issue({type:J.AttackMove,units:h,x:d+4,z:f}),e.selectIds(m)),{focusX:d,focusZ:f,yaw:0,ticks:n?Math.round((c+o*.5)/5.6*60):440,follow:n?-1:2,heroSlot:e.sim.slotOf(m[a>>1]??-1),volley:!n,script:[]}}function EI(e){let t=e.vegetation,n=[];for(let e=0;e<t.count;e++)(t.species[e]===Sn.Pine||t.species[e]===Sn.Maple)&&n.push(t.positions[e*3],t.positions[e*3+2]);return n}function eL(e,t,n,r,i,a,o){let s=Math.sin(r),c=Math.cos(r),l=0;for(let r=0;r<e.length;r+=2){let u=e[r]-t,d=e[r+1]-n,f=u*s+d*c,p=-u*c+d*s;f>i&&f<a&&Math.abs(p)<o&&l++}return l}function tL(e,t,n){let r=e.size*.5,i=EI(e),a=e.starts[0],o=e.starts[1],s={density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0},c=-1/0;for(let l=-r+30;l<=r-30;l+=3)for(let u=-r+30;u<=r-30;u+=3){let r=Math.hypot(u-a.x,l-a.z);if(r<52||r>190||Math.hypot(u-o.x,l-o.z)<80||t.blockedIn(u,l,7,5)>0||t.blockedIn(u-7,l-1,14,6)>3||t.relief(u-5,l,14,8)>2.6)continue;let d=0,f=0,p=0,m=!1;for(let t=-2;t<=2&&!m;t++)for(let n=-5;n<=2;n++){if(ir(e,u+n*3,l+t*2.5,s),s.density<.6){m=!0;break}d+=s.height,f+=s.flowers,p++}if(m)continue;let h=eL(i,u-4,l,0,6,26,24),g=eL(i,u-4,l,0,-30,-1,18),_=1.6*(d/p-tr.heightShort)/(tr.heightLong-tr.heightShort)+.8*f/p+.3*Math.min(h,4)-2*g;_>c&&(c=_,n[0]=u,n[1]=l)}return c>-1/0}function nL(e,t,n){let r=Math.max(1,t.units>>1),i=e.world,a=[0,0];!tL(i,e.open,a)&&!e.open.find(-40,-40,17,9,3,120,a)&&(a[0]=-40,a[1]=-40);let o=a[0],s=a[1],c=Math.hypot(.42,.9),l=-.42/c,u=-.9/c,d=yI(r),f=e.spawnSquad(0,r,o-l*5,s-u*5,l,u,d,1.7);e.issue({type:J.Move,units:f,x:o,z:s}),e.selectIds(f);let p=i.starts[1],m=Math.hypot(p.x,p.z)||1;e.spawnSquad(1,Math.max(1,t.units-r),p.x-p.x/m*21,p.z-p.z/m*21,-p.x/m,-p.z/m,yI(t.units-r));let h=n?[{tick:170,run:e=>e.issue({type:J.Move,units:f,x:o-30,z:s-4})}]:[],g=f[Math.min(f.length-1,d>>1)]??-1;return{focusX:o,focusZ:s,yaw:0,ticks:n?266:170,follow:n?0:-1,heroSlot:e.sim.slotOf(g),volley:!1,script:h}}function rL(e,t,n,r){let i=e.masks,a=i.res,o=e.size/(a-1),s=e.size*.5,c=EI(e),l=Math.atan2(n[0],n[1]),u=Math.round(6/o),d=1/0;for(let e=u;e<a-u;e+=2)for(let n=u;n<a-u;n+=2){if(i.track[e*a+n]<235)continue;let f=n*o-s,p=e*o-s,m=Math.sqrt(f*f+p*p);if(m>=d||t.blockedIn(f,p,9)>0||t.relief(f,p,9)>2.5)continue;let h=0,g=0,_=0;for(let t=0;t<32;t++){let r=t*Math.PI/16,o=Math.cos(r),s=Math.sin(r),c=i.track[(e+Math.round(s*u))*a+n+Math.round(o*u)];c>h&&(h=c,g=o,_=s)}h<235||i.track[(e-Math.round(_*u))*a+n-Math.round(g*u)]<220||eL(c,f,p,l,-6,34,9)>0||eL(c,f,p,0,-30,-1,14)>0||(_>0&&(g=-g,_=-_),d=m,r[0]=f,r[1]=p,r[2]=g,r[3]=_)}return d<1/0}function iL(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=[0,0,0,-1];rL(r,e.open,t.sun??vI,i);let[a,o,s,c]=i,l=yI(n),u=e.spawnSquad(0,n,a-s*5,o-c*5,s,c,l,1.7);e.issue({type:J.Move,units:u,x:a,z:o}),e.selectIds(u);let d=r.starts[1],f=Math.hypot(d.x,d.z)||1;return e.spawnSquad(1,Math.max(1,t.units-n),d.x-d.x/f*21,d.z-d.z/f*21,-d.x/f,-d.z/f,yI(t.units-n)),{focusX:a,focusZ:o,yaw:0,ticks:170,follow:-1,heroSlot:e.sim.slotOf(u[Math.min(u.length-1,l>>1)]??-1),volley:!1,script:[]}}function aL(e,t,n){return-t*n[0]+e*n[1]>=0?Math.atan2(-t,e):Math.atan2(t,-e)}function oL(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=EI(r),o=t.sun??vI,s=0,c=1,l=0,u=1/0;for(let t=0;t<36&&u>0;t++){let n=(t+1>>1)*(t&1?-1:1)*(Math.PI/18)+Math.PI/2,d=Math.cos(n),f=Math.sin(n),p=bI(e,d,f,785),m=i.x+d*(p-2.5),h=i.z+f*(p-2.5),g=i.x+d*(p+30),_=i.z+f*(p+30);if(e.open.blockedIn(g,_,6)>2||e.open.blockedIn(i.x+d*(p-6),i.z+f*(p-6),6)>0||_4(r.walk,r.size,g,_,m,h,71.5)>56.875)continue;let v=i.x+d*(p+3),y=i.z+f*(p+3),b=2*(e.open.relief(i.x+d*(p+8),i.z+f*(p+8),14)>3.5)+3*eL(a,v,y,aL(d,f,o),-30,-1,22)+t*.01;b<u&&(u=b,s=d,c=f,l=p)}l===0&&(l=bI(e,s,c,785));for(let t=0;t<440;t++)e.conversion.step();let d=yI(n),f=e=>[i.x+s*e,i.z+c*e],[p,m]=f(l-8),[h,g]=f(l-2.5),[_,v]=f(l+30),y=e.spawnSquad(0,n,p,m,s,c,d),b=e.spawnSquad(1,n,_,v,-s,-c,d);e.issue({type:J.AttackMove,units:y,x:h,z:g}),e.issue({type:J.AttackMove,units:b,x:h,z:g}),e.selectIds(y);let[x,S]=f(l+3);return{focusX:x,focusZ:S,yaw:aL(s,c,o),ticks:345,follow:-1,heroSlot:e.sim.slotOf(y[d>>1]??-1),volley:!0,script:[]}}function sL(e,t,n,r,i,a,o){let s={team:0,amount:0},c=o=>(e.sample(n+i*o,r+a*o,s),s.team!==t||s.amount<.5);for(let e=6;e<o;e+=.5)if(c(e)&&c(e+2.5)&&c(e+5))return e;return 0}function cL(e,t,n){let r=Math.max(4,t.units>>1),i=e.world,a=i.starts[0],o=a.team,s=t.towers??[],c=t.blockers??[],l=EI(i),u=[];for(let e=0;e<i.vegetation.count;e++)i.vegetation.species[e]===Sn.Maple&&u.push(i.vegetation.positions[e*3],i.vegetation.positions[e*3+2]);let d=2400,f={team:0,amount:0},p=[],m=e=>{for(let t=0;t<p.length;t+=2)e.addSource(p[t],p[t+1],o,19.5,n?-23.2:-4)},h=()=>{let e=wr(i);for(let t of i.starts)e.addSource(t.x,t.z,t.team,34);return m(e),e},g=[],_=new Int32Array(s.length);s.forEach((e,t)=>{!e.skyline&&Math.hypot(e.ax-a.x,e.az-a.z)<58.2&&g.push(t)});let v=new Uint8Array(s.length),y=[0,0],b,x=0;for(let t=0;;t++){for(b=h(),_.fill(-1),x=0;x<d;x++){if(b.step(),!(x&3))for(let e of g)_[e]<0&&b.sample(s[e].ax,s[e].az,f).team===o&&f.amount>=.6&&(_[e]=x);if(x>120&&b.activeCount===0)break}if(t===0){let t=i.vegetation,n=[];for(let e=0;e<t.count;e++){let r=t.positions[e*3],i=t.positions[e*3+2],s=Math.hypot(r-a.x,i-a.z);t.species[e]===Sn.Maple&&s>24&&s<58&&!(b.sample(r,i,f).team===o&&f.amount>.5)&&n.push(r,i)}for(let t=0;t<12&&p.length<6;t++){let t=-1,r=0;for(let e=0;e<n.length;e+=2){let i=0,a=!0;for(let t=0;t<p.length;t+=2)Math.hypot(p[t]-n[e],p[t+1]-n[e+1])<26&&(a=!1);if(a)for(let t=0;t<n.length;t+=2)Math.hypot(n[t]-n[e],n[t+1]-n[e+1])<12&&i++;i>r&&(r=i,t=e)}if(t<0)break;let o=0,s=0,c=0;for(let e=0;e<n.length;e+=2)Math.hypot(n[e]-n[t],n[e+1]-n[t+1])<12&&(o+=n[e],s+=n[e+1],c++);o/=c,s/=c;let l=Math.hypot(a.x-o,a.z-s)||1;n[t]=1/0;for(let t=3;t<=15;t+=4)if(e.open.find(o+(a.x-o)/l*t,s+(a.z-s)/l*t,1.5,1.5,3,4,y)&&_4(i.walk,i.size,a.x,a.z,y[0],y[1],150)!==1/0){p.push(y[0],y[1]);break}}if(p.length)continue}if(p.length>=16)break;let n=-1,r=0;for(let e of g){if(_[e]>=0||v[e])continue;let t=0;for(let n of g)_[n]<0&&Math.hypot(s[n].ax-s[e].ax,s[n].az-s[e].az)<16&&t++;t>r&&(r=t,n=e)}if(n<0)break;v[n]=1;let c=s[n],l=Math.hypot(a.x-c.ax,a.z-c.az)||1,u=c.ax+(a.x-c.ax)/l*6,m=c.az+(a.z-c.az)/l*6;e.open.find(u,m,2,2,3,8,y)||(y[0]=u,y[1]=m),p.push(y[0],y[1])}m(e.conversion);let S=(e,t)=>b.sample(e,t,f).team===o?f.amount:0,C=r-Math.min(6,r>>2),w=yI(C),T=1.6,E=(w-1)*T*.5,D=(Math.ceil(C/w)-1)*T*.5,O=(e,t)=>{let n=Math.abs(e),r=Math.abs(t),i=E*r+D*n,a=E*n+D*r;return Math.max(3.5,Math.min(n>.001?i/n:1/0,r>.001?a/r:1/0)+.6)},k=-1/0,A=a.x,j=a.z+14,M=0,N=[];for(let t=-24;t<=24;t++)for(let n=-24;n<=24;n++){let r=a.x+n*2,i=a.z+t*2,o=Math.hypot(n*2,t*2);if(!(o>46.2||o<12||e.open.blockedIn(r,i,7)>0||e.open.relief(r,i,7)>1.6)&&!(S(r,i)<.99||S(r+6,i+6)<.99||S(r-6,i+6)<.99||S(r+6,i-6)<.99||S(r-6,i-6)<.99))for(let t=0;t<24;t++){let n=t*Math.PI/12,d=Math.sin(n),f=Math.cos(n),p=O(d,f);if(e.open.blockedIn(r+d*p,i+f*p,E*.75+1)>0)continue;let m=0;for(let e=0;e<c.length;e+=3){let t=c[e]-r,n=c[e+1]-i,a=c[e+2],o=t*d+n*f,s=Math.abs(-t*f+n*d);s<E+1+a&&o>-D-1-a&&o<p+D+1+a?m+=a>=.6?100:.6:a<.6&&s<E+2&&o>-14&&o<=-D-1-a&&(m+=.3)}if(m>=100)continue;let h=0,_=0;for(let e of g){let t=s[e],n=t.x-r,a=t.z-i,o=n*d+a*f,c=Math.abs(-n*f+a*d),l=Math.hypot(t.w,t.d)*.5;o>6&&o<30&&c<12?h+=Math.min(1,(32-o)/10):o>-24&&o<=6&&c<l+7&&_++}let v=0,y=0;for(let e=0;e<l.length;e+=2){let t=l[e]-r,n=l[e+1]-i,a=t*d+n*f;a>-24&&a<-1&&Math.abs(-t*f+n*d)<8&&y++}for(let e=0;e<u.length;e+=2){let t=u[e]-r,n=u[e+1]-i,a=t*d+n*f,o=Math.abs(-t*f+n*d);a>-3&&a<16&&o<12&&S(u[e],u[e+1])>.9&&v++}let b=((r-a.x)*d+(i-a.z)*f)/o,x=2*Math.min(h,4)+Math.min(v,3)+1.5*b-5*_-3*y-m;x>k&&(k=x,A=r,j=i,M=n)}}let P=Math.sin(M),F=Math.cos(M);for(let e of g){let t=s[e],n=t.x-A,r=t.z-j,i=n*P+r*F,a=Math.abs(-n*F+r*P);_[e]>=0&&i>0&&i<32&&a<14&&N.push(_[e]+(t.delay+.3*t.duration)*60)}N.sort((e,t)=>e-t);let I=b,L=x+1;if(n){let e=Math.max(190,Math.round(N.length?N[0]:900));I=h();let n=0,r=()=>{let e=1;for(let[t,n]of[[0,0],[6,6],[-6,6],[6,-6],[-6,-6]])I.sample(A+t,j+n,f),e=Math.min(e,f.team===o?f.amount:0);return e};for(;n<e||n<d&&(n&7||r()<.99);n++)I.step();L=Math.max(0,n-190-(t.trimPreroll??0))}for(let n=0;n<L;n++)e.conversion.step(),t.onPlazaStep?.();let R=.62,z=-1,B=0,ee=0;for(let e of[.62,-.62,.4,-.4]){let t=Math.sin(M+e),n=Math.cos(M+e),r=0;for(let e of g){let i=s[e],a=i.x-A,o=i.z-j,c=a*t+o*n;c>8&&c<70&&Math.abs(-a*n+o*t)<c*.42&&r++}r>z&&(z=r,R=e)}for(let e of g)B+=s[e].x/g.length,ee+=s[e].z/g.length;let te={x:A-P*7,z:j-F*7,yaw:M};if(g.length){let e=Math.hypot(B-a.x,ee-a.z)||1,t=(B-a.x)/e,n=(ee-a.z)/e;te.x=B-t*20,te.z=ee-n*20,te.yaw=Math.atan2(t,n);let r=0,i=0;for(let e=0;e<u.length;e+=2)Math.hypot(u[e]-A,u[e+1]-j)>48||S(u[e],u[e+1])<.9||(r+=-(u[e]-te.x)*n+(u[e+1]-te.z)*t,i++);if(i){let e=-(A-te.x)*n+(j-te.z)*t;r=Math.max(e-20,Math.min(e+20,Math.max(-16,Math.min(16,r/i*.6)))),te.x+=-n*r,te.z+=t*r}}let V=_I,ne=-_I,re=0,H=1/0;for(let t=0;t<72;t++){let n=t*Math.PI/36,r=Math.sin(n),i=Math.cos(n),s=sL(I,o,a.x,a.z,r,i,54.2);if(s<12)continue;let c=a.x+r*s,l=a.z+i*s;if(e.open.blockedIn(c-r*5,l-i*5,3)>0||e.open.blockedIn(c+r*4,l+i*4,2.5)>0||e.open.relief(c,l,6)>2.5)continue;let u=Math.hypot(c-A,l-j),d=(c-A)*P+(l-j)*F,f=u<13?1/0:Math.hypot(c-te.x,l-te.z)+(d<-2&&d>-26&&Math.abs(-(c-A)*F+(l-j)*P)<10?30:0);f<H&&(H=f,V=r,ne=i,re=s)}re===0&&(re=sL(I,o,a.x,a.z,V,ne,54.2)||34);let U=r-C,W=O(P,F),ie=e.spawnSquad(0,C,A+P*W,j+F*W,-P,-F,w,T);e.issue({type:J.Move,units:ie,x:A,z:j}),e.selectIds(ie);let ae=e.spawnSquad(0,U,a.x+V*(re-6.5),a.z+ne*(re-6.5),V,ne,2,1.5),oe=[{tick:122,run:e=>e.issue({type:J.Move,units:ae,x:a.x+V*(re+9),z:a.z+ne*(re+9)})}],se=i.starts[1],ce=Math.hypot(se.x,se.z)||1;e.spawnSquad(1,Math.max(1,t.units-r),se.x-se.x/ce*21,se.z-se.z/ce*21,-se.x/ce,-se.z/ce,yI(t.units-r));let le=ie[Math.min(ie.length-1,w>>1)]??-1;return{focusX:A+P*4,focusZ:j+F*4,yaw:M,ticks:190,follow:-1,heroSlot:e.sim.slotOf(le),volley:!1,script:oe,wide:te,macroTurn:R}}function lL(e,t,n,r=1){switch(e.reset(r),t){case`seam`:return CI(e,n);case`battle`:return TI(e,n,!1);case`stress`:return TI(e,n,!0);case`meadow`:return nL(e,n,!1);case`meadowRun`:return nL(e,n,!0);case`seamBattle`:return oL(e,n);case`track`:return iL(e,n);case`city`:return cL(e,n,!1);case`cityRising`:return cL(e,n,!0);case`base`:return SI(e,n,!1);case`baseRising`:return SI(e,n,!0);default:return xI(e,n)}}function uL(e,t,n){let r=e.view,i=r.slotEnd,a=0,o=0,s=0;for(let n=0;n<i;n++)e.vis[n]!==b4.Alive||t<2&&r.team[n]!==t||(o+=r.x[n],s+=r.z[n],a++);return a!==0&&(n[0]=o/a,n[1]=0,n[2]=s/a,!0)}async function dL(e){let{canvas:t,game:n,cam:r,controls:i,hud:a}=e,o=i.input,s={},c=[],l=(e,t,n)=>{s[e]=n===void 0?t:{ok:t,detail:n},t||c.push(e)},u=()=>t.getBoundingClientRect(),d=e=>u().left+e/t.width*u().width,f=e=>u().top+e/t.height*u().height,p=(e,n,r,i=0,a={})=>{(e===`pointerdown`?t:window).dispatchEvent(new PointerEvent(e,{clientX:d(n),clientY:f(r),button:i,buttons:e===`pointerup`?0:i===2?2:1,pointerId:77,pointerType:`mouse`,bubbles:!0,cancelable:!0,shiftKey:!!a.shift,ctrlKey:!!a.ctrl}))},m=(e,t={})=>{window.dispatchEvent(new KeyboardEvent(`keydown`,{code:e,bubbles:!0,cancelable:!0,ctrlKey:!!t.ctrl,shiftKey:!!t.shift})),window.dispatchEvent(new KeyboardEvent(`keyup`,{code:e,bubbles:!0,cancelable:!0}))},h=async(t=1)=>{for(let n=0;n<t;n++)e.tick();e.render(.5),await e.nextFrame()},g=new Float32Array(3),_=new Float32Array(3),v=(e,n,i)=>(_[0]=e,_[1]=n,_[2]=i,r.project(_,t.width,t.height,g),[g[0],g[1]]);await h(2);let y=n.view,b=[];for(let e=0;e<y.slotEnd;e++)n.vis[e]===b4.Alive&&y.team[e]===0&&n.selected[e]&&b.push(e);n.clearSelection(),l(`standingUnitsFound`,b.length>=2,b.length);let x=1/0,S=1/0,C=-1/0,w=-1/0;for(let e of b){let[t,r]=v(n.rx[e],n.ry[e],n.rz[e]),[,i]=v(n.rx[e],n.ry[e]+yj,n.rz[e]);x=Math.min(x,t),C=Math.max(C,t),S=Math.min(S,i),w=Math.max(w,r)}p(`pointerdown`,x-30,S-20),p(`pointermove`,(x+C)/2,(S+w)/2),l(`dragBoxActiveWhileDragging`,o.box.active),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20),l(`boxSelectsSquad`,n.selectedCount>=b.length,{selected:n.selectedCount,standing:b.length}),l(`dragBoxClearedOnRelease`,!o.box.active),e.render(.5),l(`ringsOnNextFrame`,e.hud.state.selection.count===n.selectedCount&&e.view.fx.decals.count===n.selectedCount,{rings:e.view.fx.decals.count,hudSelection:e.hud.state.selection.count}),await e.nextFrame();let T=b[0],E=b[b.length-1],[D,O]=v(n.rx[T],n.ry[T]+1,n.rz[T]);p(`pointerdown`,D,O),p(`pointerup`,D,O),l(`clickSelectsOne`,n.selectedCount===1&&n.selected[T]===1,n.selectedCount);let[k,A]=v(n.rx[E],n.ry[E]+1,n.rz[E]);p(`pointerdown`,k,A,0,{shift:!0}),p(`pointerup`,k,A,0,{shift:!0}),l(`shiftClickAdds`,n.selectedCount===2&&n.selected[E]===1,n.selectedCount),await h(1),p(`pointerdown`,x-30,S-20),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20);let j=n.selectedCount;m(`Digit1`,{ctrl:!0}),l(`groupAssigned`,n.groupCount[1]===j,n.groupCount[1]),p(`pointerdown`,40,t.height*.45),p(`pointerup`,40,t.height*.45),l(`clickOnGroundDeselects`,n.selectedCount===0,n.selectedCount),m(`Digit1`),l(`groupRecalled`,n.selectedCount===j,n.selectedCount),await h(1);let M=0,N=0;for(let e of b)M+=y.x[e],N+=y.z[e];M/=b.length,N/=b.length;let[P,F]=[t.width*.5,t.height*.3],I=new Float32Array(3);r.pickGround(P,F,t.width,t.height,I,n.hf);let L=n.pendingCommands,R=n.markers.count;p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2),l(`orderQueuedInsideEvent`,n.pendingCommands===L+1,n.pendingCommands),l(`markerPlacedInsideEvent`,n.markers.count===R+1,n.markers.count),e.tick();let z=0;for(let e of b)y.order[e]===J.Move&&z++;l(`orderObeyedOnNextTick`,z===b.length,{moving:z,of:b.length}),l(`destinationMatchesClick`,Math.hypot(y.destX[b[0]]-I[0],y.destZ[b[0]]-I[2])<6,{dest:[y.destX[b[0]],y.destZ[b[0]]],click:[I[0],I[2]]});let B=Math.hypot(M-I[0],N-I[2]);await h(1);for(let e=0;e<6;e++)await h(10);let ee=0,te=0;for(let e of b)ee+=y.x[e],te+=y.z[e];let V=Math.hypot(ee/b.length-I[0],te/b.length-I[2]);l(`unitsTravelTowardsClick`,V<B-3,{before:+B.toFixed(2),after:+V.toFixed(2)}),m(`KeyA`),l(`attackMoveArmed`,o.armed===`attackMove`),e.render(.5),l(`cursorShowsAttack`,e.hud.state.cursor.mode===`attack`||e.hud.state.armed===`attackMove`),p(`pointerdown`,t.width*.42,t.height*.36),p(`pointerup`,t.width*.42,t.height*.36),l(`armedClickDoesNotStartBox`,!o.box.active&&o.armed===null),e.tick();let ne=0;for(let e of b)y.order[e]===J.AttackMove&&ne++;l(`attackMoveObeyed`,ne===b.length,ne),l(`selectionKeptAfterOrder`,n.selectedCount===j,n.selectedCount),m(`KeyS`),e.tick();let re=0;for(let e of b)(y.order[e]===J.None||y.order[e]===J.Stop)&&re++;l(`stopObeyed`,re===b.length,re),m(`KeyH`),e.tick();let H=0;for(let e of b)y.order[e]===J.Hold&&H++;l(`holdObeyed`,H===b.length,H),await h(1);let U=a.hud.layout,W=U.buttons[1],ie=n.pendingCommands;p(`pointerdown`,W.x+W.w/2,W.y+W.h/2),l(`cardPressStartsNoBox`,!o.box.active),p(`pointerup`,W.x+W.w/2,W.y+W.h/2),l(`cardButtonIssuesItsOrder`,n.pendingCommands===ie+1,n.pendingCommands-ie),l(`cardClickKeepsSelection`,n.selectedCount===j,n.selectedCount),e.tick();let ae=U.buttons[3];p(`pointerdown`,ae.x+ae.w/2,ae.y+ae.h/2),p(`pointerup`,ae.x+ae.w/2,ae.y+ae.h/2),l(`cardAttackArmsLikeHotkey`,o.armed===`attackMove`&&n.pendingCommands===0,{armed:o.armed,pending:n.pendingCommands}),m(`Escape`);let oe=U.map,se=new Float32Array(2),ce=oe.x+oe.w*.42,le=oe.y+oe.h*.6;CP(U,n.world.size,!0,!0,ce,le,se);let ue=[r.goalX,r.goalZ];p(`pointerdown`,ce,le),p(`pointerup`,ce,le),l(`minimapClickMovesCamera`,Math.hypot(r.goalX-se[0],r.goalZ-se[1])<.5,{goal:[r.goalX,r.goalZ],expected:[se[0],se[1]]}),l(`minimapClickLeavesBattlefieldAlone`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0),r.lookAt(ue[0],ue[1],!0),r.update(0,n.hf);let de=CP(U,n.world.size,!0,!0,oe.x+oe.w*.3,oe.y+oe.h*.5,new Float32Array(2)),fe=CP(U,n.world.size,!0,!0,oe.x+oe.w*.7,oe.y+oe.h*.5,new Float32Array(2)),pe=CP(U,n.world.size,!0,!0,oe.x+oe.w*.5,oe.y+oe.h*.3,new Float32Array(2)),me=CP(U,n.world.size,!0,!0,oe.x+oe.w*.5,oe.y+oe.h*.7,new Float32Array(2)),he=Math.cos(r.yaw),ge=Math.sin(r.yaw),_e=e=>-e[0]*he+e[1]*ge,ve=e=>e[0]*ge+e[1]*he;l(`minimapOrientationMatchesCamera`,_e(fe)>_e(de)&&ve(pe)>ve(me),{rightDelta:_e(fe)-_e(de),upDelta:ve(pe)-ve(me)}),p(`pointerdown`,ce,le,2),p(`pointerup`,ce,le,2),l(`minimapRightClickOrders`,n.pendingCommands===1,n.pendingCommands),e.tick(),l(`minimapOrderDestination`,Math.hypot(y.destX[b[0]]-se[0],y.destZ[b[0]]-se[1])<8,{dest:[y.destX[b[0]],y.destZ[b[0]]],expected:[se[0],se[1]]}),m(`KeyS`),e.tick();let ye=()=>{let e=1/0,t=1/0,r=-1/0,i=-1/0;for(let a of b){if(n.vis[a]!==b4.Alive)continue;let[o,s]=v(n.rx[a],n.ry[a],n.rz[a]),[,c]=v(n.rx[a],n.ry[a]+yj,n.rz[a]);e=Math.min(e,o),r=Math.max(r,o),t=Math.min(t,c),i=Math.max(i,s)}return[e,t,r,i]},be=e=>[e.x+e.w/2,e.y+e.h/2],xe=async(t,i,a)=>{await h(1),n.clearSelection();let[s,c,u]=ye(),d=[r.goalX,r.goalZ],f=n.pendingCommands,m=o.armed,g=i>(s+u)/2?s-30:u+30;p(`pointerdown`,g,c-20),p(`pointermove`,(g+i)/2,(c+a)/2),p(`pointermove`,i,a);let _=o.box.active;e.render(.5);let v=e.hud.state.dragBox.active;p(`pointerup`,i,a),l(t,_&&v&&!o.box.active&&n.selectedCount>0&&n.pendingCommands===f&&o.armed===m&&r.goalX===d[0]&&r.goalZ===d[1],{dragging:_,hudSawBox:v,boxEnded:!o.box.active,selected:n.selectedCount,newCommands:n.pendingCommands-f,cameraMoved:r.goalX!==d[0]||r.goalZ!==d[1]}),await e.nextFrame()};await xe(`boxReleasedOverCommandCard`,...be(U.buttons[1])),await xe(`boxReleasedOverMinimap`,...be(U.map)),m(`Digit1`),e.render(.5),await xe(`boxReleasedOverSelectionPanel`,...be(U.selection)),m(`Digit1`),e.render(.5),await e.nextFrame();let Se=n.pendingCommands;p(`pointermove`,U.tile0.x+U.tile0.w/2,U.tile0.y+U.tile0.h/2),p(`pointerdown`,U.tile0.x+U.tile0.w/2,U.tile0.y+U.tile0.h/2),p(`pointerup`,U.tile0.x+U.tile0.w/2,U.tile0.y+U.tile0.h/2),l(`tileClickSelectsThatUnit`,n.selectedCount===1&&!o.box.active&&n.pendingCommands===Se,n.selectedCount),e.render(.5),await e.nextFrame();let Ce=-1;for(let e=U.group0.x;e<U.group0.x+U.groupStep*10&&Ce<0;e+=4)a.hud.hitTest(e,U.group0.y+U.group0.h/2)===`groups`&&(Ce=e+6);p(`pointermove`,Ce,U.group0.y+U.group0.h/2),p(`pointerdown`,Ce,U.group0.y+U.group0.h/2),p(`pointerup`,Ce,U.group0.y+U.group0.h/2),l(`groupTabRecallsGroup`,Ce>=0&&n.selectedCount===j&&!o.box.active,{tabX:Ce,selected:n.selectedCount}),m(`KeyS`),e.tick(),await h(2);let we=n.idleCount(0);n.clearSelection(),p(`pointermove`,...be(U.idle)),p(`pointerdown`,...be(U.idle)),p(`pointerup`,...be(U.idle)),l(`idleChipSelectsIdle`,we>0&&n.selectedCount===we&&!o.box.active,{idle:we,selected:n.selectedCount}),m(`Digit1`);let Te=[oe.x+oe.w*.4,oe.y+oe.h*.55],Ee=[oe.x+oe.w*.55,oe.y+oe.h*.45],et=CP(U,n.world.size,!0,!0,Ee[0],Ee[1],new Float32Array(2)),tt=[r.goalX,r.goalZ];p(`pointerdown`,Te[0],Te[1]),p(`pointermove`,(Te[0]+Ee[0])/2,(Te[1]+Ee[1])/2),p(`pointermove`,Ee[0],Ee[1]);let nt=o.box.active;l(`minimapDragPansCamera`,Math.hypot(r.goalX-et[0],r.goalZ-et[1])<.5&&!nt,{goal:[r.goalX,r.goalZ],expected:[et[0],et[1]]}),p(`pointermove`,t.width*.5,t.height*.4),p(`pointerup`,t.width*.5,t.height*.4),l(`minimapDragNeverBoxSelects`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0,{selected:n.selectedCount,pending:n.pendingCommands}),r.lookAt(tt[0],tt[1],!0),r.update(0,n.hf),await h(1),m(`Digit1`),p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2);for(let e=0;e<20;e++)await h(1);return s.failed=c,s.passed=c.length===0,s}var fL=t,pL=new URLSearchParams(location.search),mL=(e,t)=>pL.has(e)&&Number.isFinite(Number(pL.get(e)))?Number(pL.get(e)):t,hL=()=>new Promise(e=>requestAnimationFrame(e));function gL(e,t,n,r){let i=()=>({world:Promise.resolve(er(e)),material:Promise.resolve(null),vegetation:Promise.resolve(null),decor:Promise.resolve(null)});if(pL.get(`worker`)===`0`||typeof Worker>`u`)return i();let a;try{a=new Worker(new URL(new URL(`worldWorker-BIqw9HWF.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return i()}let o,s,c,l,u=!1,d=new Promise(e=>{o=e}),f=new Promise(e=>{s=e}),p=new Promise(e=>{c=e}),m=new Promise(e=>{l=e});return a.onmessage=e=>{let t=e.data;t.world&&(u=!0,o(t.world)),t.material!==void 0&&s(t.material),t.vegetation!==void 0&&c(t.vegetation),t.decor!==void 0&&(a.terminate(),l(t.decor))},a.onerror=()=>{try{a.terminate()}catch{}u||o(er(e)),s(null),c(null),l(null)},a.postMessage({seed:e,material:t,vegetation:t&&n,decor:t&&r}),{world:d,material:f,vegetation:p,decor:m}}function _L(e){let t=[],n=[],r=!0,i=performance.now(),a=e(),o=0,s=``,c=()=>{let n=performance.now(),c=n-i;i=n,c>o&&(o=c,s=a),c>50&&t.push({stage:a,ms:Math.round(c)}),a=e(),r&&l.port2.postMessage(0)},l=new MessageChannel;l.port1.onmessage=c,l.port2.postMessage(0);let u=performance.now(),d=e(),f=0,p=``,m=()=>{let t=performance.now(),i=t-u;u=t,i>f&&(f=i,p=d),i>50&&n.push({stage:d,ms:Math.round(i)}),d=e(),r&&requestAnimationFrame(m)};return requestAnimationFrame(m),{stop:()=>(r=!1,l.port1.onmessage=null,{longestMainThreadBlockMs:Math.round(o),longestMainThreadBlockStage:s,mainThreadBlocksOver50Ms:t,longestFrameGapMs:Math.round(f),longestFrameGapStage:p,frameGapsOver50Ms:n})}}async function vL(e){let t=T2({map:{size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},seed:99,maxUnits:128}),n=e.starts[0],r=e.starts[1],i=[],a=[];for(let e=0;e<24;e++){let o=e%6*1.5-4,s=Math.floor(e/6)*1.5+8,c=t.spawn(Tv.Rush,0,n.x+o,n.z+s),l=t.spawn(Tv.Rush,1,r.x-o,r.z-s);c>=0&&i.push(c),l>=0&&a.push(l)}t.step([{type:J.AttackMove,units:i,x:r.x,z:r.z},{type:J.Move,units:a,x:n.x,z:n.z}]);for(let e=0;e<4;e++){for(let e=0;e<90;e++)t.step();await hL()}}var yL=function(e=document.body){let t=document.createElement(`style`);t.textContent=mI,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`sb-load`;let r=document.createElement(`div`);r.className=`sb-stack`;let i=document.createElement(`canvas`),a=1240;i.width=a,i.height=420;let o=document.createElement(`div`);o.className=`sb-track`;let s=document.createElement(`div`);s.className=`sb-fill`;let c=document.createElement(`div`);c.className=`sb-sheen`,o.append(s,c),r.append(i,o),n.append(r),e.appendChild(n);let l=i.getContext(`2d`),u=(e,t)=>{l.clearRect(0,0,a,420),l.fillStyle=pI,l.shadowColor=pI,l.shadowBlur=26,l.fill(Su(`ringKoi`,a/2,112,78)),l.shadowBlur=0,al(l,Tl,`NIGHTSHIFT`,a/2,286,{size:92,fill:$.ivory,tracking:150,align:`center`}),al(l,tu,e,a/2,366,{size:22,fill:t,tracking:260,align:`center`})};return u(``,$.muted),{stage(e,t){s.style.transform=`scaleX(${Math.min(1,Math.max(0,e)).toFixed(3)})`,u(t,$.muted)},done(){n.classList.add(`sb-done`),setTimeout(()=>{n.remove(),t.remove()},520)},fail(e){n.classList.add(`sb-fail`),u(e.toUpperCase().slice(0,64),$.danger)}}}();(async function(e){let t=document.getElementById(`game`),n=document.getElementById(`hud`),r=()=>[Math.max(1,Math.round(innerWidth*devicePixelRatio)),Math.max(1,Math.round(innerHeight*devicePixelRatio))];[t.width,t.height]=r();let i=``,a=(t,n)=>{i=n,e.stage(t,n)};if(a(.06,`SURVEYING THE VALLEY`),await hL(),pL.get(`loading`)===`hold`){e.stage(.42,`SURVEYING THE VALLEY`),window.__ready=!0;return}let o=performance.now(),s=_L(()=>i),c=pL.get(`veg`)!==`0`,l=pL.get(`city`)!==`0`,u=gL(mL(`seed`,7),pL.get(`prep`)!==`main`,c,l&&pL.get(`cityprep`)!==`main`),[d,f]=await Promise.all([lt(t),EA()]);a(.2,`SURVEYING THE VALLEY`);let p=await u.world,m=performance.now()-o;a(.42,`MUSTERING`),await hL();let h=new S4(p,512);await vL(p),a(.56,`LAYING GROUND`),await hL();let g=await u.material,_=performance.now()-o;await hL();let v=performance.now(),y=Cr(p,h.conversion,g?{data:g}:{}),b=0;d.setTerrain(p.height,{wgsl:e=>y.wgsl(e),createBindGroupLayout:e=>y.createBindGroupLayout(e),createBindGroup:(e,t)=>{let n=performance.now(),r=y.createBindGroup(e,t);return b=performance.now()-n,r}});let x=performance.now()-v;a(.78,`GROWING THE MEADOW`),await hL();let S=c?await u.vegetation:null;await hL();let C=c?vs(d,p,h.conversion,S?{data:S}:{}):null;C&&d.addHooks(C.hooks),a(.84,`RAISING THE DISTRICT`),await hL();let w=l?await u.decor:null;await hL();let T=l?uh(d,p,h.conversion,w?{data:w}:{}):null;T&&d.addHooks(T.hooks);let E=[];if(T)for(let e=0;e<T.towers.length;e+=4)E.push({x:T.towers[e],z:T.towers[e+1],radius:T.towers[e+2],height:T.towers[e+3]});let D=pL.get(`holo`)===`0`?null:E1(d,p,h.conversion,{obstacles:E});D&&(d.addHooks(D.hooks),D.setEnabled(`signs`,!1)),h.onConversion=e=>{y.setConversion(e),C?.setConversion(e),T?.setConversion(e),D?.setConversion(e)},a(.9,`CALLING THE NIGHT CREW`);let O={};await hL();let k=new s4;k.bound=p.size*.5-12;let A=performance.now(),j=new wj(d,h,k,f);O.view=Math.round(performance.now()-A),A=performance.now();let M=new aM(t,k,h),N=new fI(p);O.minimap=Math.round(performance.now()-A),A=performance.now();let P={active:!1},F=new tI(n,t,h,k,j,M,N,{dev:pL.get(`dev`)===`1`}),I=pL.get(`hud`)!==`0`;F.visible=I,j.groundMarkers=!I;let L=()=>{let[e,n]=r();(t.width!==e||t.height!==n)&&d.resize(e,n),F.resize(e,n),k.aspect=e/n};addEventListener(`resize`,L),L(),O.hud=Math.round(performance.now()-A),A=performance.now(),F.prewarm(),O.hudPrewarm=Math.round(performance.now()-A),await hL();let R=pL.get(`preset`)===`dusk`?nt.dusk:nt.goldenHour,z,B=0,ee=new pj,te=new Float32Array(3),V={frameMs:0,cpuMs:0,gpuMs:0},ne={ticks:0,shots:0,maxPerTick:0},re={time:0,dt:0,camera:j.camera,lighting:R,flatteners:j.flatteners,flattenerCount:0,wetness:0},H={time:0,dt:0,camera:j.camera,wetness:0,glow:1},U={time:0,camera:j.camera,lighting:R,wetness:0,clearCount:0};function W(e){R=e?nt.dusk:nt.goldenHour,y.params.wetness=e?1:.3,y.params.glow=e?1.2:1}W(pL.get(`preset`)===`dusk`);function ie(e,t,n=0){let r=nt.goldenHour.sunDirection,i=Math.hypot(r[0],r[2])||1,a=e===`cityRising`;a&&T?.reset(),z=lL(h,e,{units:Math.max(2,Math.min(250,t)),enemyAdvance:pL.get(`enemy`)!==`hold`,sun:[r[0]/i,r[2]/i],towers:T?.layout.towers,blockers:T?.blockers,onPlazaStep:a&&T?()=>T.advance(fL):void 0,trimPreroll:n}),(e===`city`||e===`base`)&&T?.settle(),T?.clearBuildings();let o=e===`baseRising`||e===`skirmish`;if(T)for(let e of h.buildings)T.addBuilding(e,h.groundY(e.x,e.z),+!o,o);B=0,ne.ticks=0,ne.shots=0,ne.maxPerTick=0,ee.reset(),j.restart(),F.restart()}function ae(e,t,n=null){k.pose=n?{pitch:n.pitch*Math.PI/180,height:n.height}:null,k.goalYaw=t.yaw,k.lookAt(t.focusX,t.focusZ),e===`command`&&t.wide&&(k.lookAt(t.wide.x,t.wide.z),k.goalYaw=t.wide.yaw),t.follow>=0&&uL(h,t.follow,te)&&k.lookAt(te[0],te[2]);let r=t.heroSlot;if(n&&(r<0||h.vis[r]!==b4.Alive)){let e=1/0;for(let n=0;n<h.vis.length;n++)if(h.vis[n]===b4.Alive){let i=Math.hypot(h.view.x[n]-t.focusX,h.view.z[n]-t.focusZ);i<e&&(e=i,r=n)}}if(e===`macro`&&r>=0&&h.vis[r]===b4.Alive){let e=h.view,i=r;k.lookAt(e.x[i],e.z[i]),k.goalYaw=Math.atan2(e.dirX[i],e.dirZ[i])+Math.PI+(n?n.turn*Math.PI/180:t.macroTurn??.62)}n&&t.building&&(k.lookAt(t.building.x,t.building.z),k.goalYaw=t.building.yaw+Math.PI+n.turn*Math.PI/180),k.setPreset(e),n&&(k.goalDist=n.dist),k.snap(),k.update(10,p.height),k.update(0,p.height)}function oe(){for(;B<z.script.length&&z.script[B].tick<=h.sim.tick;)z.script[B++].run(h);h.step();let e=h.shotsThisTick;e>0&&(ne.ticks++,ne.shots+=e,e>ne.maxPerTick&&(ne.maxPerTick=e))}function se(e,t){C&&(re.time=t,re.dt=e,re.lighting=R,re.flattenerCount=j.flattenerCount,re.wetness=y.params.wetness,j.syncCamera(),C.update(re))}let ce=0,le=new Float32Array(96),ue=new Map,de=new Float32Array(96);function fe(){let e=h.view,t=h.vis;ue.clear();let n=0;for(let r=0;r<t.length;r++){if(t[r]!==b4.Alive)continue;let i=Math.floor(e.x[r]/10)*4096+Math.floor(e.z[r]/10),a=ue.get(i);if(a===void 0){if(n>=32)continue;a=n++,ue.set(i,a),de[a*3]=0,de[a*3+1]=0,de[a*3+2]=0}de[a*3]+=e.x[r],de[a*3+1]+=e.z[r],de[a*3+2]+=1}for(let e=0;e<n;e++){let t=de[e*3+2];le[e*3]=de[e*3]/t,le[e*3+1]=de[e*3+1]/t,le[e*3+2]=10}return n}function pe(e,t){(T||D)&&(j.syncCamera(),j.lights.count=ce,T&&(H.time=t,H.dt=e,H.wetness=y.params.wetness,H.glow=y.params.glow,T.update(H),T.writeLights(j.lights,k.eye,160)),D&&(U.time=t,U.lighting=R,U.wetness=y.params.wetness,U.clear=le,U.clearCount=fe(),D.update(U),D.writeLights(j.lights)))}let me=e=>{let t=0;if(T)for(let n=0;n<T.stats.towers;n++)e(T.progress[n])&&t++;return t},he=[0,0,0],ge=new Float32Array(3),_e=new Float32Array(3);function ve(e,n,r,i,a){if(!D)return 0;pe(0,e*fL);let o=t.width,s=t.height;he[0]=n,he[1]=h.groundY(n,r)+1,he[2]=r,k.project(he,o,s,_e);for(let t=0;t<i;t+=5){let n=hj(e+t-1,.5),r=!a,i=!1;for(let e of D.koi){let t=0;for(let r of[.05,.3,.55,.8,1.05])fg(e,ag(e,n)-r*e.length,he),k.project(he,o,s,ge)&&(Math.hypot(ge[0]-_e[0],ge[1]-_e[1])<s*.27&&(i=!0),ge[0]>o*.06&&ge[0]<o*.94&&ge[1]>s*.05&&ge[1]<s*.95&&t++);t>=3&&(r=!0)}if(r&&!i)return t}return 0}function ye(e,n,r){let i=t.width,a=t.height,o=Math.max(0,hj(h.sim.tick,n));h.renderT=o,k.update(e,p.height),M.hover(P.active||F.overInterface()),j.update(e,n,o,i,a),ce=j.lights.count;let s=y.params;s.pixelAngle=2*Math.tan(k.fovY*.5)/a;let c=s.eye??=[0,0,0];c[0]=k.eye[0],c[1]=k.eye[1],c[2]=k.eye[2],y.update(d.device),se(e,o),pe(e,o),j.draw(R,o,r),F.frame(e,V.frameMs,V.gpuMs)}let be={width:t.width,height:t.height,unitModel:f.source,unitParts:f.parts.map(e=>e.name),bones:j.units.boneCount,load:{worldMs:+m.toFixed(0),materialDataReadyMs:+_.toFixed(0),materialDataOn:g?`worker`:`main thread`,terrainMaterialMs:+x.toFixed(0),terrainTextureUploadMs:+b.toFixed(0),detailTexturesMs:+y.detailMs.toFixed(0),vegetationBuildMs:C?+C.stats.buildMs.toFixed(0):0,vegetationDataOn:S?`worker`:`main thread`,decorBuildMs:T?+T.stats.buildMs.toFixed(0):0,decorDataOn:T?w?`worker`:`main thread`:`off`,decorDataMs:w?+w.ms.total.toFixed(0):T?+T.stats.prepareDataMs.toFixed(0):0,holoBuildMs:D?+D.stats.buildMs.toFixed(0):0,lastStageMs:O},shots:{}};window.__metrics=be;let xe=0,Se=!0;window.__shot=async e=>{let r=++xe;if(Se=!1,P.active=!0,e.split(`-`)[0]===`input`){for(ie(`seam`,mL(`units`,48)),W(!1),F.visible=!0,j.groundMarkers=!1,ae(`tactical`,z);h.sim.tick<z.ticks;)oe(),h.renderT=h.sim.tick*fL,j.update(fL,1,h.renderT,t.width,t.height);F.restart(),be.input=await dL({canvas:t,hudCanvas:n,game:h,cam:k,controls:M,hud:F,view:j,tick:oe,render:e=>ye(fL,e,!1),nextFrame:hL});return}await T?.ready;let i=gI(e,mL(`units`,48));if(!i)throw Error(`unknown shot "${e}"`);ie(i.scenario,i.units),i.ticks>=0&&(z.ticks=i.ticks,z.volley=!1),W(i.dusk),F.visible=i.hud,j.groundMarkers=!i.hud,ae(i.zoom,z,i.closeUp);let a=t.width,o=t.height,s=i.scenario===`cityRising`,c=()=>{for(;h.sim.tick<Math.max(0,z.ticks-72);)oe(),h.renderT=h.sim.tick*fL,j.update(fL,1,h.renderT,a,o),(s||i.scenario===`baseRising`)&&T?.advance(fL)};if(c(),s||i.scenario===`city`){if(i.zoom!==`macro`&&i.ticks<0){let e=ve(z.ticks,z.focusX,z.focusZ,s?600:1500,!s);s&&e>0&&(ie(i.scenario,i.units,e),ae(i.zoom,z,i.closeUp)),z.ticks+=e;for(let t=B;t<z.script.length;t++)z.script[t].tick+=e;c()}s||T?.settle()}i.hud&&F.restart();let l={},u=0,f=d.stats.gpuSerial,p=0,m=0,g=0,_=0,v=0,b=0,x=0,S=0,w=0,E=0;for(let e=0;e<72||z.volley&&e<222&&h.tracers.inFlight<4;e++){if(r!==xe)return;let t=performance.now();oe(),z.follow>=0&&i.zoom!==`macro`&&uL(h,z.follow,te)?(k.lookAt(te[0],te[2]),k.snap()):i.zoom===`macro`&&ae(`macro`,z,i.closeUp),ye(fL,.5,e===0);let n=performance.now();if(w=await hL(),e===12&&(E=w),e<12)f=d.stats.gpuSerial;else if(S++,p+=n-t,m+=h.simMs,g+=j.animMs,_+=d.stats.cpuMs,v+=C?C.stats.cpuMs:0,h.simMs>b&&(b=h.simMs),n-t>x&&(x=n-t),d.stats.gpuSerial!==f){f=d.stats.gpuSerial,u++;for(let e in d.stats.gpuMs)l[e]=(l[e]??0)+d.stats.gpuMs[e]}}let O=v/Math.max(1,S),A={},N=0;for(let e in l)A[e]=+(l[e]/u).toFixed(3),N+=l[e]/u;be.shots[e]={rafIntervalMs:+((w-E)/Math.max(1,S-1)).toFixed(3),cpuFrameMs:+(p/S).toFixed(3),cpuFrameMaxMs:+x.toFixed(3),simTickMs:+(m/S).toFixed(3),simTickMaxMs:+b.toFixed(3),animMs:+(g/S).toFixed(3),renderCpuMs:+(_/S).toFixed(3),hudMs:F.visible?+F.hud.stats.cpuMs.toFixed(3):0,gpuPassMs:A,gpuTotalMs:+N.toFixed(3),gpuSamples:u,units:h.view.unitCount,drawn:j.drawn,posed:j.posed,alive:[h.aliveOf(0),h.aliveOf(1)],drawCalls:d.stats.drawCalls,triangles:d.stats.triangles,visibleInstances:d.stats.visibleInstances,tick:h.sim.tick,simHash:h.sim.hash(),poseHash:j.poseHash(),fire:{ticksWithShots:ne.ticks,shots:ne.shots,maxShotsInOneTick:ne.maxPerTick,tracersInFlight:h.tracers.inFlight},grassFlatteners:j.flattenerCount,pointLights:j.lights.count,tracerLights:ce,scene:{focusX:+z.focusX.toFixed(1),focusZ:+z.focusZ.toFixed(1),yawDeg:Math.round(z.yaw*180/Math.PI),eye:[...k.eye].map(e=>+e.toFixed(1))},city:T?{towersBuilt:me(e=>e>=1),towersRising:me(e=>e>0&&e<1),towers:T.stats.towers,furniture:T.stats.furniture,spans:T.stats.spans,built:T.stats.built,building:T.stats.building,visible:T.stats.visible,shadowCasters:T.stats.shadowCasters,triangles:T.stats.triangles,shadowTriangles:T.stats.shadowTriangles,drawCalls:T.stats.drawCalls,cpuMs:+T.stats.cpuMs.toFixed(3),prepareMs:+T.stats.prepareMs.toFixed(3)}:null,holo:D?{koi:D.stats.koi,koiPlanned:D.stats.koiPlanned,signs:D.stats.signs,signSites:D.stats.signSites,cpuMs:+D.stats.cpuMs.toFixed(3)}:null,vegetation:C?{cpuMs:+O.toFixed(3),grassComputeGpuMs:+C.stats.grassComputeMs.toFixed(3),grassCandidates:C.stats.grassCandidates,staticVisible:C.stats.staticVisible,staticTriangles:C.stats.staticTriangles,staticDrawCalls:C.stats.staticDrawCalls}:null};for(let e=0;e<i.rest;e++){if(r!==xe)return;j.hold(),y.update(d.device),se(0,h.renderT),pe(0,h.renderT),j.draw(R,h.renderT,!1),await hL()}await d.device.queue.onSubmittedWorkDone(),await hL()};let Ce=pL.get(`scenario`),we=Ce&&hI.includes(Ce)?Ce:`skirmish`;if(ie(we,mL(`units`,we===`stress`?250:48)),ae(we===`stress`||z.wide?`command`:`tactical`,z),we===`city`)for(let e=0;e<z.ticks;e++)oe();for(let e=0;e<6;e++)ye(fL,0,e===0),await hL();await d.device.queue.onSubmittedWorkDone(),Object.assign(be.load,s.stop(),{totalMs:Math.round(performance.now()-o),hudSlowestFrameMs:+F.hud.stats.maxMs.toFixed(2)}),e.stage(1,``),e.done(),window.__ready=!0;let Te=performance.now(),Ee=d.stats.gpuSerial,et=e=>{if(!Se)return;let t=Math.min(.25,Math.max(0,(e-Te)/1e3));V.frameMs+=(e-Te-V.frameMs)*.1,Te=e,M.input.update(t,document.hasFocus());let n=ee.advance(t);for(let e=0;e<n;e++)oe();z.follow===2&&h.sim.tick<z.ticks&&uL(h,2,te)&&k.lookAt(te[0],te[2]),ye(t,ee.alpha,!1),d.stats.gpuSerial!==Ee&&(Ee=d.stats.gpuSerial,V.gpuMs+=(d.stats.gpuTotalMs-V.gpuMs)*.2),requestAnimationFrame(et)};addEventListener(`keydown`,e=>{e.code===`F9`?(F.state.dev.visible=!F.state.dev.visible,e.preventDefault()):e.code===`F10`?(F.visible=!F.visible,j.groundMarkers=!F.visible,e.preventDefault()):e.code===`F6`&&(W(R!==nt.dusk),e.preventDefault())}),requestAnimationFrame(et)})(yL).catch(e=>{console.error(e),yL.fail(e instanceof Error?e.message:String(e))});