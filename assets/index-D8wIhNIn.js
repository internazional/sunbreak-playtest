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
  return vec4f(shadeDirect(s, v, d / max(dist, 1e-4), lt.color.rgb * atten, mix(1.0, ga.a, 0.5)), 1.0);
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
`;function R(){return{count:0,splits:new Float32Array(5),viewProj:new Float32Array(64),uvProj:new Float32Array(64),spheres:new Float32Array(16),info:new Float32Array(16),right:new Float32Array(3),up:new Float32Array(3)}}function z(e,t,n,r,i){for(let a=0;a<=r;a++){let o=a/r,s=t*(n/t)**+o,c=t+(n-t)*o;e[a]=i*s+(1-i)*c}return e}function B(e,t,n,r){let i=n*n*(1+r*r);if(i>=(t-e)/(t+e))return[t,t*Math.sqrt(i)];let a=.5*(t+e)*(1+i);return[a,Math.sqrt((t-a)*(t-a)+t*t*i)]}function ee(e,t=4){return 2**(Math.ceil(Math.log2(Math.max(e,1e-6))*t-1e-6)/t)}function te(e,t=4){return 2**(Math.floor(Math.log2(Math.max(e,1e-6))*t+1e-6)/t)}function ne(e,t,n){let r=n[0],i=n[1],a=n[2],o,s,c;Math.abs(a)<.95?(o=-i,s=r,c=0):(o=0,s=-a,c=i);let l=Math.hypot(o,s,c)||1;o/=l,s/=l,c/=l,e[0]=o,e[1]=s,e[2]=c,t[0]=i*c-a*s,t[1]=a*o-r*c,t[2]=r*s-i*o}function re(e,t,n,r,i,a,o,s,c,l,u,d){e.count=l,z(e.splits,a,o,l,u),ne(e.right,e.up,s);let f=e.right,p=e.up,m=s;for(let a=0;a<l;a++){let[o,s]=B(e.splits[0],e.splits[a+1],r,i);s=ee(s*1.02,8);let l=t[0]+n[0]*o,u=t[1]+n[1]*o,h=t[2]+n[2]*o,g=2*s/c,_=Math.round((l*f[0]+u*f[1]+h*f[2])/g)*g,v=Math.round((l*p[0]+u*p[1]+h*p[2])/g)*g,y=l*m[0]+u*m[1]+h*m[2],b=y+s+d,x=2*s+d,S=e.viewProj,C=a*16;S[C]=f[0]/s,S[C+4]=f[1]/s,S[C+8]=f[2]/s,S[C+12]=-_/s,S[C+1]=p[0]/s,S[C+5]=p[1]/s,S[C+9]=p[2]/s,S[C+13]=-v/s,S[C+2]=-m[0]/x,S[C+6]=-m[1]/x,S[C+10]=-m[2]/x,S[C+14]=b/x,S[C+3]=0,S[C+7]=0,S[C+11]=0,S[C+15]=1;let w=e.uvProj;for(let e=0;e<4;e++)w[C+e*4]=S[C+e*4]*.5+(e===3?.5:0),w[C+e*4+1]=-S[C+e*4+1]*.5+(e===3?.5:0),w[C+e*4+2]=S[C+e*4+2],w[C+e*4+3]=S[C+e*4+3];e.spheres[a*4]=f[0]*_+p[0]*v+m[0]*y,e.spheres[a*4+1]=f[1]*_+p[1]*v+m[1]*y,e.spheres[a*4+2]=f[2]*_+p[2]*v+m[2]*y,e.spheres[a*4+3]=s,e.info[a*4]=g,e.info[a*4+1]=x,e.info[a*4+2]=1/(2*s),e.info[a*4+3]=c}return e}function ie(e,t,n,r,i,a,o,s,c,l,u){let d=1/0,f=0,p=a,m=a*o;for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,h=n[1]+r[1]*m*a+i[1]*p*o,g,_;if(t[1]>c){if(h>=-1e-6)continue;g=(c-t[1])/h,_=(s-t[1])/h}else if(t[1]<s){if(h<=1e-6)continue;g=(s-t[1])/h,_=(c-t[1])/h}else g=l,_=h<-1e-6?(s-t[1])/h:h>1e-6?(c-t[1])/h:u;d=Math.min(d,g),f=Math.max(f,_)}d<1/0||(d=l,f=u);for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,l=n[1]+r[1]*m*a+i[1]*p*o;(t[1]>c&&l>=-1e-6||t[1]<s&&l<=1e-6)&&(f=u)}return e[0]=Math.max(l,Math.min(d,u*.5)),e[1]=Math.max(e[0]*1.5,Math.min(f,u)),e}function V(e,t,n,r){return e*n*.5*r/Math.max(t,1e-4)}function H(e,t,n=-1,r=.12){let i=0;for(let n=1;n<t.length&&e<t[n];n++)i=n;if(n>=0&&n<t.length&&i!==n){if(i>n){if(e>t[n+1]*(1-r))return n}else if(e<t[n]*(1+r))return n}return i}function U(e,t){let n=(t,n,r,i,a)=>{let o=Math.hypot(n,r,i);o<1e-9?(e[t*4]=0,e[t*4+1]=0,e[t*4+2]=0,e[t*4+3]=1):(e[t*4]=n/o,e[t*4+1]=r/o,e[t*4+2]=i/o,e[t*4+3]=a/o)};return n(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),n(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),n(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),n(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),n(4,t[2],t[6],t[10],t[14]),n(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14]),e}function ae(e,t,n,r,i,a,o){for(let s=0;s<n;s++){let n=t+s*4;if(e[n]*r+e[n+1]*i+e[n+2]*a+e[n+3]<-o)return!1}return!0}function oe(e,t,n,r,i,a,o,s,c){for(let l=0;l<n;l++){let n=t+l*4,u=e[n],d=e[n+1],f=e[n+2];if(u*(u>=0?o:r)+d*(d>=0?s:i)+f*(f>=0?c:a)+e[n+3]<0)return!1}return!0}var se=`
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
`,ce=`
${se}
@vertex fn vs(v: VIn, @builtin(instance_index) iid: u32) -> @builtin(position) vec4f {
  let slot = visible[iid];
  let inst = instances[slot];
  let w = v.weights / (v.weights.x + v.weights.y + v.weights.z + v.weights.w);
  let s = skinCur(slot * inst.info.x, v.joints, w);
  let world = xf(inst.m0, inst.m1, inst.m2, xf(s.r0, s.r1, s.r2, v.pos));
  return frame.viewProj * vec4f(world, 1.0);
}
`,le=e=>`
${se}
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
`,ue=le(!1),de=le(!0),fe=5,pe=6,me=class{model;capacity;count=0;transforms;teamColors;params;bones;prevRows;prevCount=0;instData;instF32;instU32;lod;lastLod;mask;visible;segOffset=new Uint32Array(30);segCount=new Uint32Array(30);instBuf;boneBufs;visBuf;bindGroups;parity=0;constructor(e,t,n,r){this.model=n,this.capacity=r,this.transforms=new Float32Array(r*16),this.teamColors=new Float32Array(r*4),this.params=new Float32Array(r*4),this.bones=new Float32Array(r*n.boneCount*12);for(let e=0;e<r;e++){let t=e*16;this.transforms[t]=this.transforms[t+5]=this.transforms[t+10]=this.transforms[t+15]=1}for(let e=0;e<r*n.boneCount;e++){let t=e*12;this.bones[t]=this.bones[t+5]=this.bones[t+10]=1}this.prevRows=new Float32Array(r*12),this.instData=new ArrayBuffer(r*144),this.instF32=new Float32Array(this.instData),this.instU32=new Uint32Array(this.instData),this.lod=new Uint8Array(r),this.lastLod=new Int8Array(r).fill(-1),this.mask=new Uint8Array(r),this.visible=new Uint32Array(r*fe);let i=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST;this.instBuf=e.createBuffer({label:`unit-instances`,size:this.instData.byteLength,usage:i});let a=this.bones.byteLength;this.boneBufs=[e.createBuffer({label:`unit-bones-a`,size:a,usage:i}),e.createBuffer({label:`unit-bones-b`,size:a,usage:i})],this.visBuf=e.createBuffer({label:`unit-visible`,size:this.visible.byteLength,usage:i});let o=n=>e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.instBuf}},{binding:1,resource:{buffer:this.boneBufs[n]}},{binding:2,resource:{buffer:this.boneBufs[1-n]}},{binding:3,resource:{buffer:this.visBuf}}]});this.bindGroups=[o(0),o(1)]}destroy(){this.instBuf.destroy(),this.boneBufs[0].destroy(),this.boneBufs[1].destroy(),this.visBuf.destroy()}},he=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ge=class{bgl;device;gbufferPipeline;texturedPipeline;shadowPipeline;texBgl;texSampler;drawCalls=0;triangles=0;visibleInstances=0;constructor(e,t,n,r,i){this.device=e;let a={type:`read-only-storage`};this.bgl=e.createBindGroupLayout({label:`unit-batch`,entries:[0,1,2,3].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:a}))});let o=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`unorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`uint8x4`},{shaderLocation:5,offset:36,format:`unorm8x4`}]}],s=e.createPipelineLayout({bindGroupLayouts:[t,this.bgl]}),c=e.createShaderModule({label:`unit-gbuffer`,code:ue});this.gbufferPipeline=e.createRenderPipeline({label:`unit-gbuffer`,layout:s,vertex:{module:c,entryPoint:`vs`,buffers:o},fragment:{module:c,entryPoint:`fs`,targets:n},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:r,depthWriteEnabled:!0,depthCompare:`greater`}}),this.texBgl=e.createBindGroupLayout({label:`unit-textures`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),this.texSampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:8,addressModeU:`repeat`,addressModeV:`repeat`});let l=e.createShaderModule({label:`unit-gbuffer-textured`,code:de});this.texturedPipeline=e.createRenderPipeline({label:`unit-gbuffer-textured`,layout:e.createPipelineLayout({bindGroupLayouts:[t,this.bgl,this.texBgl]}),vertex:{module:l,entryPoint:`vs`,buffers:[...o,{arrayStride:12,attributes:[{shaderLocation:6,offset:0,format:`float32x2`},{shaderLocation:7,offset:8,format:`snorm8x4`}]}]},fragment:{module:l,entryPoint:`fs`,targets:n},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:r,depthWriteEnabled:!0,depthCompare:`greater`}});let u=e.createShaderModule({label:`unit-shadow`,code:ce});this.shadowPipeline=e.createRenderPipeline({label:`unit-shadow`,layout:s,vertex:{module:u,entryPoint:`vs`,buffers:o},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:i,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:1.75}})}addModel(e){let t=this.device,n=[],r=[];for(let i of e.lods.slice(0,pe)){let a=i.positions.length/3,o=new ArrayBuffer(a*40),s=new Float32Array(o),c=new Uint8Array(o);for(let e=0;e<a;e++){let t=e*10,n=e*40;s[t]=i.positions[e*3],s[t+1]=i.positions[e*3+1],s[t+2]=i.positions[e*3+2],s[t+3]=i.normals[e*3],s[t+4]=i.normals[e*3+1],s[t+5]=i.normals[e*3+2];for(let t=0;t<4;t++)c[n+24+t]=i.albedo[e*4+t],c[n+28+t]=i.surface[e*4+t],c[n+32+t]=i.skinIndices[e*4+t],c[n+36+t]=i.skinWeights[e*4+t];c[n+36]+c[n+37]+c[n+38]+c[n+39]===0&&(c[n+36]=255)}let l=t.createBuffer({label:`${e.name}-vb`,size:o.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(l,0,o);let u=a<=65535,d=u?new Uint16Array(i.indices.length+(i.indices.length&1)):i.indices;u&&d.set(i.indices);let f=t.createBuffer({label:`${e.name}-ib`,size:d.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(f,0,d);let p=null;if(e.textures){if(!i.uvs||!i.tangents)throw Error(`textured model "${e.name}" has a LOD without UVs or tangents`);let n=new ArrayBuffer(a*12),r=new Float32Array(n),o=new Int8Array(n);for(let e=0;e<a;e++){r[e*3]=i.uvs[e*2],r[e*3+1]=i.uvs[e*2+1];for(let t=0;t<4;t++)o[e*12+8+t]=i.tangents[e*4+t]}p=t.createBuffer({label:`${e.name}-uvb`,size:n.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),t.queue.writeBuffer(p,0,n)}n.push({vb:l,uvb:p,ib:f,indexCount:i.indices.length,format:u?`uint16`:`uint32`}),r.push(i.indices.length/3)}let i=null;if(e.textures){let n=e.textures,r=(e,r,i)=>{let a=t.createTexture({label:e,size:[n.size,n.size],format:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST,mipLevelCount:r.length});return r.forEach((e,r)=>{let i=Math.max(1,n.size>>r);t.queue.writeTexture({texture:a,mipLevel:r},e,{bytesPerRow:i*4},[i,i])}),a.createView()};i=t.createBindGroup({label:`${e.name}-textures`,layout:this.texBgl,entries:[{binding:0,resource:this.texSampler},{binding:1,resource:r(`${e.name}-color`,n.color,`rgba8unorm-srgb`)},{binding:2,resource:r(`${e.name}-detail`,n.detail,`rgba8unorm`)}]})}let a=e.lods[0].boundsMin,o=e.lods[0].boundsMax;return{name:e.name,boneCount:e.skeleton.names.length,lodCount:n.length,triangles:r,lods:n,textures:i,lodPixels:e.lodPixels.slice(0,n.length),cx:(a[0]+o[0])/2,cy:(a[1]+o[1])/2,cz:(a[2]+o[2])/2,radius:.5*Math.hypot(o[0]-a[0],o[1]-a[1],o[2]-a[2])*1.35,height:o[1]-a[1]}}createBatch(e,t){return new me(this.device,this.bgl,e,t)}beginFrame(){this.drawCalls=0,this.triangles=0,this.visibleInstances=0}prepare(e,t,n,r,i,a,o,s,c){let l=Math.min(e.count,e.capacity),u=e.model,d=e.transforms,f=e.instF32,p=e.instU32,m=e.prevRows,h=e.segCount,g=e.segOffset,_=u.lodCount;h.fill(0);for(let g=0;g<l;g++){let l=g*16,v=g*36,y=g*12;f[v]=d[l],f[v+1]=d[l+4],f[v+2]=d[l+8],f[v+3]=d[l+12],f[v+4]=d[l+1],f[v+5]=d[l+5],f[v+6]=d[l+9],f[v+7]=d[l+13],f[v+8]=d[l+2],f[v+9]=d[l+6],f[v+10]=d[l+10],f[v+11]=d[l+14];let b=!s&&g<e.prevCount&&e.params[g*4+3]<.5;for(let e=0;e<12;e++)f[v+12+e]=b?m[y+e]:f[v+e],m[y+e]=f[v+e];f[v+24]=he(e.teamColors[g*4]),f[v+25]=he(e.teamColors[g*4+1]),f[v+26]=he(e.teamColors[g*4+2]),f[v+27]=1,f[v+28]=e.params[g*4],f[v+29]=e.params[g*4+1],f[v+30]=e.params[g*4+2],f[v+31]=+!!b,p[v+32]=u.boneCount,p[v+33]=0,p[v+34]=0,p[v+35]=0;let x=Math.hypot(d[l],d[l+1],d[l+2]),S=d[l]*u.cx+d[l+4]*u.cy+d[l+8]*u.cz+d[l+12],C=d[l+1]*u.cx+d[l+5]*u.cy+d[l+9]*u.cz+d[l+13],w=d[l+2]*u.cx+d[l+6]*u.cy+d[l+10]*u.cz+d[l+14],T=u.radius*x,E=(S-r[0])*i[0]+(C-r[1])*i[1]+(w-r[2])*i[2],D=H(V(u.height*x,E,a,o),u.lodPixels,e.lastLod[g]);e.lastLod[g]=D,e.lod[g]=D;let O=0;if(ae(t,0,6,S,C,w,T)&&(O|=1,h[D]++),e.params[g*4+2]<.5){let e=Math.min(D+1,_-1),r=S,i=C,a=w;if(c){let e=Math.min((C+T-c.groundY)/Math.max(c.toLight[1],.08),90);r-=c.toLight[0]*e,i-=c.toLight[1]*e,a-=c.toLight[2]*e}for(let o=1;o<n;o++)if(ae(t,o*24,6,S,C,w,T)){if(c&&o>=2){let e=(o-2)*4,t=c.spheres[e+3]*.84-T-.6;if(t>0&&Math.hypot(S-c.spheres[e],C-c.spheres[e+1],w-c.spheres[e+2])<t&&Math.hypot(r-c.spheres[e],i-c.spheres[e+1],a-c.spheres[e+2])<t)continue}O|=1<<o,h[o*pe+e]++}}e.mask[g]=O}let v=0;for(let e=0;e<30;e++)g[e]=v,v+=h[e],h[e]=0;for(let t=0;t<l;t++){let r=e.mask[t];if(r===0)continue;let i=e.lod[t],a=Math.min(i+1,_-1);r&1&&(e.visible[g[i]+h[i]++]=t);for(let i=1;i<n;i++)if(r&1<<i){let n=i*pe+a;e.visible[g[n]+h[n]++]=t}}e.prevCount=l,e.parity^=1;let y=this.device.queue;l>0&&(y.writeBuffer(e.instBuf,0,e.instData,0,l*144),y.writeBuffer(e.boneBufs[e.parity],0,e.bones,0,l*u.boneCount*12),y.writeBuffer(e.visBuf,0,e.visible,0,Math.max(v,1)))}draw(e,t,n){let r=t.model,i=!1;for(let a=0;a<r.lodCount;a++){let o=n*pe+a,s=t.segCount[o];if(s===0)continue;i||=(e.setPipeline(n===0?r.textures?this.texturedPipeline:this.gbufferPipeline:this.shadowPipeline),e.setBindGroup(1,t.bindGroups[t.parity]),n===0&&r.textures&&e.setBindGroup(2,r.textures),!0);let c=r.lods[a];e.setVertexBuffer(0,c.vb),n===0&&c.uvb&&e.setVertexBuffer(1,c.uvb),e.setIndexBuffer(c.ib,c.format),e.drawIndexed(c.indexCount,s,0,0,t.segOffset[o]),this.drawCalls++,this.triangles+=c.indexCount/3*s,n===0&&(this.visibleInstances+=s)}}},_e=`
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
`,ve=`
${_e}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(rtVertex(vi, ii), 1.0);
}
`,ye=e=>`
${_e}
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
`,be=`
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
`;function xe(){return{wgsl:()=>be,createBindGroupLayout:e=>e.createBindGroupLayout({label:`terrain-default-material`,entries:[]}),createBindGroup:(e,t)=>e.createBindGroup({layout:t,entries:[]})}}var Se=5,Ce=5,we=1536,Te=class{minY;maxY;size;device;levels;leafSize;minH=[];maxH=[];r0=32;cam=new Float32Array(3);cap=2048;nodeData=new Float32Array(this.cap*4);nodePart=new Uint8Array(this.cap);nodeMinY=new Float32Array(this.cap);nodeMaxY=new Float32Array(this.cap);nodeCount=0;visible=new Uint32Array(this.cap*Se);segOffset=new Uint32Array(25);segCount=new Uint32Array(25);nodeBuf;visBuf;paramBuf;params=new Float32Array(4);heightTex;normalTex;indexBuf;bgl;bindGroup;materialBindGroup;gbufferPipeline;shadowPipeline;sampler;constructor(e,t,n,r,i,a,o){this.device=e,this.size=t.size;let s=t.res;this.levels=Math.max(0,Math.ceil(Math.log2((s-1)/32))),this.leafSize=t.size/(1<<this.levels),this.heightTex=e.createTexture({label:`terrain-height`,size:[s,s],format:`r32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.heightTex},t.heights,{bytesPerRow:s*4},[s,s]);let c=t.size/(s-1),l=new Int8Array(s*s*4),u=t.heights,d=1/0,f=-1/0;for(let e=0;e<s;e++){let t=e>0?e-1:e,n=e<s-1?e+1:e;for(let r=0;r<s;r++){let i=r>0?r-1:r,a=r<s-1?r+1:r,o=u[e*s+r];o<d&&(d=o),o>f&&(f=o);let p=(u[e*s+a]-u[e*s+i])/((a-i)*c),m=(u[n*s+r]-u[t*s+r])/((n-t)*c),h=1/Math.hypot(p,1,m),g=(e*s+r)*4;l[g]=Math.round(-p*h*127),l[g+1]=Math.round(h*127),l[g+2]=Math.round(-m*h*127),l[g+3]=127}}this.minY=d,this.maxY=f,this.normalTex=e.createTexture({label:`terrain-normal`,size:[s,s],format:`rgba8snorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.normalTex},l,{bytesPerRow:s*4},[s,s]);let p=1<<this.levels,m=new Float32Array(p*p),h=new Float32Array(p*p),g=(s-1)/p;for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=Math.max(0,Math.floor(t*g)),r=Math.min(s-1,Math.ceil((t+1)*g)),i=Math.max(0,Math.floor(e*g)),a=Math.min(s-1,Math.ceil((e+1)*g)),o=1/0,c=-1/0;for(let e=i;e<=a;e++)for(let t=n;t<=r;t++){let n=u[e*s+t];n<o&&(o=n),n>c&&(c=n)}m[e*p+t]=o,h[e*p+t]=c}this.minH.push(m),this.maxH.push(h);for(let e=1;e<=this.levels;e++){let t=1<<this.levels-e,n=t*2,r=new Float32Array(t*t),i=new Float32Array(t*t);for(let e=0;e<t;e++)for(let a=0;a<t;a++){let o=e*2*n+a*2;r[e*t+a]=Math.min(m[o],m[o+1],m[o+n],m[o+n+1]),i[e*t+a]=Math.max(h[o],h[o+1],h[o+n],h[o+n+1])}this.minH.push(r),this.maxH.push(i),m=r,h=i}let _=new Uint16Array(6144),v=0;for(let e=0;e<4;e++){let t=(e&1)*16,n=(e>>1)*16;for(let e=n;e<n+16;e++)for(let n=t;n<t+16;n++){let t=e*33+n,r=t+33,i=t+1,a=r+1;_[v++]=t,_[v++]=r,_[v++]=i,_[v++]=i,_[v++]=r,_[v++]=a}}this.indexBuf=e.createBuffer({label:`terrain-index`,size:_.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.indexBuf,0,_),this.paramBuf=e.createBuffer({label:`terrain-params`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.params[0]=t.size,this.params[1]=s,this.params[2]=this.r0,this.params[3]=32,this.sampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});let y=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT;this.bgl=e.createBindGroupLayout({label:`terrain`,entries:[{binding:0,visibility:y,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.VERTEX,texture:{sampleType:`unfilterable-float`}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:3,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),this.allocNodeBuffers();let b=n.createBindGroupLayout(e);this.materialBindGroup=n.createBindGroup(e,b);let x=e.createShaderModule({label:`terrain-gbuffer`,code:ye(n.wgsl(2))});this.gbufferPipeline=e.createRenderPipeline({label:`terrain-gbuffer`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl,b]}),vertex:{module:x,entryPoint:`rtVs`},fragment:{module:x,entryPoint:`rtFs`,targets:i},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:a,depthWriteEnabled:!0,depthCompare:`greater`}});let S=e.createShaderModule({label:`terrain-shadow`,code:ve});this.shadowPipeline=e.createRenderPipeline({label:`terrain-shadow`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl]}),vertex:{module:S,entryPoint:`vs`},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:o,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:2}})}allocNodeBuffers(){let e=this.device;this.nodeBuf?.destroy(),this.visBuf?.destroy(),this.nodeBuf=e.createBuffer({label:`terrain-nodes`,size:this.cap*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.visBuf=e.createBuffer({label:`terrain-visible`,size:this.cap*Se*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bindGroup=e.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.paramBuf}},{binding:1,resource:this.heightTex.createView()},{binding:2,resource:{buffer:this.nodeBuf}},{binding:3,resource:{buffer:this.visBuf}},{binding:4,resource:this.normalTex.createView()},{binding:5,resource:this.sampler}]})}addNode(e,t,n,r,i,a){if(this.nodeCount>=this.cap)return;let o=this.leafSize*(1<<e),s=this.nodeCount*4;this.nodeData[s]=-this.size*.5+t*o,this.nodeData[s+1]=-this.size*.5+n*o,this.nodeData[s+2]=o,this.nodeData[s+3]=e,this.nodePart[this.nodeCount]=r,this.nodeMinY[this.nodeCount]=i,this.nodeMaxY[this.nodeCount]=a,this.nodeCount++}overflow=0;dist2(e,t,n){let r=this.leafSize*(1<<e),i=1<<this.levels-e,a=-this.size*.5+t*r,o=-this.size*.5+n*r,s=this.minH[e][n*i+t],c=this.maxH[e][n*i+t],l=this.cam,u=l[0]<a?a-l[0]:l[0]>a+r?l[0]-a-r:0,d=l[2]<o?o-l[2]:l[2]>o+r?l[2]-o-r:0,f=l[1]<s?s-l[1]:l[1]>c?l[1]-c:0;return u*u+f*f+d*d}selectNode(e,t,n){let r=this.dist2(e,t,n),i=this.r0*(1<<e);if(e<this.levels&&r>i*i)return!1;let a=1<<this.levels-e,o=i*.5;if(e===0||r>o*o)return this.addNode(e,t,n,4,this.minH[e][n*a+t],this.maxH[e][n*a+t]),!0;let s=a*2;for(let r=0;r<4;r++){let i=t*2+(r&1),a=n*2+(r>>1);this.selectNode(e-1,i,a)||this.addNode(e,t,n,r,this.minH[e-1][a*s+i],this.maxH[e-1][a*s+i])}return!0}prepare(e,t,n,r,i=14){let a=this.leafSize/32,o=this.maxY-this.minY;this.r0=Math.max(a*r/i,this.leafSize*3.6+Math.min(o,this.leafSize)*.5),this.params[2]=this.r0,this.device.queue.writeBuffer(this.paramBuf,0,this.params),this.cam[0]=e[0],this.cam[1]=e[1],this.cam[2]=e[2],this.nodeCount=0,this.selectNode(this.levels,0,0),this.nodeCount>=this.cap&&this.overflow++;let s=this.segCount,c=this.segOffset;s.fill(0);let l=e=>this.leafSize*(1<<e)*.5;for(let e=0;e<2;e++){if(e===1){let e=0;for(let t=0;t<25;t++)c[t]=e,e+=s[t],s[t]=0}for(let r=0;r<this.nodeCount;r++){let i=this.nodePart[r],a=r*4,o=this.nodeData[a],u=this.nodeData[a+1],d=this.nodeData[a+2];if(i<4){let e=l(this.nodeData[a+3]);o+=(i&1)*e,u+=(i>>1)*e,d=e}for(let a=0;a<n;a++){if(!oe(t,a*24,6,o,this.nodeMinY[r],u,o+d,this.nodeMaxY[r],u+d))continue;let n=a*Ce+i;e===1&&(this.visible[c[n]+s[n]]=r),s[n]++}}}let u=0;for(let e=0;e<25;e++)u+=s[e];this.device.queue.writeBuffer(this.nodeBuf,0,this.nodeData,0,Math.max(this.nodeCount,1)*4),this.device.queue.writeBuffer(this.visBuf,0,this.visible,0,Math.max(u,1)),this.overflow>0&&(this.overflow=0,this.cap*=2,this.nodeData=new Float32Array(this.cap*4),this.nodePart=new Uint8Array(this.cap),this.nodeMinY=new Float32Array(this.cap),this.nodeMaxY=new Float32Array(this.cap),this.visible=new Uint32Array(this.cap*Se),this.allocNodeBuffers())}draw(e,t,n){e.setPipeline(n?this.shadowPipeline:this.gbufferPipeline),e.setBindGroup(1,this.bindGroup),n||e.setBindGroup(2,this.materialBindGroup),e.setIndexBuffer(this.indexBuf,`uint16`);let r=0;for(let n=0;n<Ce;n++){let i=t*Ce+n,a=this.segCount[i];if(a===0)continue;let o=n===4?we*4:we;e.drawIndexed(o,a,n===4?0:n*we,0,this.segOffset[i]),r+=o/3*a}return r}drawCount(e){let t=0;for(let n=0;n<Ce;n++)this.segCount[e*Ce+n]>0&&t++;return t}destroy(){this.heightTex.destroy(),this.normalTex.destroy(),this.nodeBuf.destroy(),this.visBuf.destroy(),this.indexBuf.destroy(),this.paramBuf.destroy()}},Ee=`rgba16float`;function et(e){let t=6460,n=6360.05,r=Math.max(e,-.05),i=-6360.05*r+Math.sqrt(Math.max(n*n*(r*r-1)+t*t,0)),a=0,o=0,s=0;for(let e=0;e<48;e++){let t=i*(e+.5)/48,c=Math.max(Math.sqrt(n*n+t*t+2*n*t*r)-6360,0);a+=Math.exp(-c/8),o+=Math.exp(-c/1.2),s+=Math.max(0,1-Math.abs(c-25)/15)}let c=i/48;return a*=c,o*=c,s*=c,[Math.exp(-(.005802*a+.00444*o+65e-5*s)),Math.exp(-(.013558*a+.00444*o+.001881*s)),Math.exp(-(.0331*a+.00444*o+85e-6*s))]}var tt=class{envView;shBuffer;device;skyTex;envTex;params=new Float32Array(12);paramBuf;skyPipeline;downPipeline;prePipeline;shPipeline;skyBG;downBGs=[];preBG;shBG;skyFaceViews=[];envFaceViews=[];skyMips;key=``;constructor(e){this.device=e,this.skyMips=Math.log2(256)+1;let t=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;this.skyTex=e.createTexture({label:`sky-cube`,size:[256,256,6],format:Ee,usage:t,mipLevelCount:this.skyMips}),this.envTex=e.createTexture({label:`env-cube`,size:[256,256,6],format:Ee,usage:t,mipLevelCount:7}),this.envView=this.envTex.createView({dimension:`cube`}),this.shBuffer=e.createBuffer({label:`env-sh`,size:144,usage:GPUBufferUsage.STORAGE}),this.paramBuf=e.createBuffer({label:`sky-params`,size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let n=(e,t)=>{let n=[];for(let r=0;r<t;r++)n.push([0,1,2,3,4,5].map(t=>e.createView({dimension:`2d`,baseMipLevel:r,mipLevelCount:1,baseArrayLayer:t,arrayLayerCount:1})));return n};this.skyFaceViews=n(this.skyTex,this.skyMips),this.envFaceViews=n(this.envTex,7);let r=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`}),i=(t,n)=>{let r=e.createShaderModule({label:t,code:n});return e.createRenderPipeline({label:t,layout:`auto`,vertex:{module:r,entryPoint:`vsFace`},fragment:{module:r,entryPoint:`fs`,targets:[{format:Ee}]}})};this.skyPipeline=i(`sky-face`,w),this.downPipeline=i(`sky-downsample`,T),this.prePipeline=i(`env-prefilter`,E),this.skyBG=e.createBindGroup({layout:this.skyPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.paramBuf}}]});for(let t=1;t<this.skyMips;t++)this.downBGs.push(e.createBindGroup({layout:this.downPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`,baseMipLevel:t-1,mipLevelCount:1})},{binding:1,resource:r}]}));this.preBG=e.createBindGroup({layout:this.prePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`})},{binding:1,resource:r}]}),this.shPipeline=e.createComputePipeline({label:`sh-project`,layout:`auto`,compute:{module:e.createShaderModule({code:D}),entryPoint:`main`}}),this.shBG=e.createBindGroup({layout:this.shPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`2d-array`,baseMipLevel:4,mipLevelCount:1})},{binding:1,resource:{buffer:this.shBuffer}}]})}update(e,t,n,r,i){let a=this.params;a[0]=t[0],a[1]=t[1],a[2]=t[2],a[3]=i,a[4]=n[0],a[5]=n[1],a[6]=n[2],a[7]=0,a[8]=r[0],a[9]=r[1],a[10]=r[2],a[11]=0;let o=``;for(let e=0;e<12;e++)o+=a[e].toFixed(4)+`,`;if(o===this.key)return!1;this.key=o,this.device.queue.writeBuffer(this.paramBuf,0,a);let s=(t,n,r,i)=>{let a=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}]});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3,1,0,i),a.end()};for(let e=0;e<6;e++)s(this.skyFaceViews[0][e],this.skyPipeline,this.skyBG,e);for(let e=1;e<this.skyMips;e++)for(let t=0;t<6;t++)s(this.skyFaceViews[e][t],this.downPipeline,this.downBGs[e-1],t);for(let e=0;e<7;e++)for(let t=0;t<6;t++)s(this.envFaceViews[e][t],this.prePipeline,this.preBG,t+8*e);let c=e.beginComputePass();return c.setPipeline(this.shPipeline),c.setBindGroup(0,this.shBG),c.dispatchWorkgroups(1),c.end(),!0}},nt=(e,t,n)=>{let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]},rt={goldenHour:{sunDirection:nt(.8,.37,.3),sunIntensity:4.6,keyColor:[4.9,3.25,1.75],skyIntensity:1.35,skyTint:[1,.95,.9],groundAlbedo:[.13,.12,.06],cloudCoverage:.42,sunDisc:1,exposure:.56,bloom:.05,fog:{density:9e-4,heightFalloff:.05,baseHeight:0,sunScatter:.55,patchiness:0,startDistance:20,maxOpacity:.7}},dusk:{sunDirection:nt(-.75,-.035,.65),sunIntensity:4.6,keyDirection:nt(.45,.8,.35),keyColor:[.085,.125,.18],skyIntensity:3.2,skyTint:[.78,.96,1.08],groundAlbedo:[.05,.06,.05],cloudCoverage:.6,sunDisc:0,exposure:1.15,bloom:.09,fog:{density:.01,heightFalloff:.22,baseHeight:0,sunScatter:.6,patchiness:.8,startDistance:6,maxOpacity:.7}}},it=`rgba16float`,at=`depth32float`,ot=`depth32float`,st=6,ct={taa:!0,sharpen:.7,aoRadius:.7,aoStrength:1,shadowDistance:260,shadowSoftness:.05,shadowMaxPenumbra:.22,contactShadows:.9,ssr:1,tonemapper:`agx`,saturation:1.22,contrast:1.12,vignette:.12,terrainTrianglePx:14,debugView:0},lt=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r};async function ut(e,t={}){if(!navigator.gpu)throw Error(`WebGPU is not available`);let n=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!n)throw Error(`No WebGPU adapter`);let r=[];for(let e of[`timestamp-query`,`rg11b10ufloat-renderable`,`float32-filterable`,`indirect-first-instance`])n.features.has(e)&&r.push(e);let i=await n.requestDevice({requiredFeatures:r,requiredLimits:{maxColorAttachmentBytesPerSample:Math.min(n.limits.maxColorAttachmentBytesPerSample,64)}});return i.addEventListener(`uncapturederror`,e=>console.error(`[webgpu]`,e.error.message)),new dt(e,i,t)}var dt=class{device;canvas;settings;stats={cpuMs:0,gpuMs:{},gpuTotalMs:0,gpuSerial:0,drawCalls:0,triangles:0,visibleInstances:0};formats;layouts;features;context;canvasFormat;timer;units;terrain=null;sky;hooks=[];width=0;height=0;frameIndex=0;historyValid=!1;parity=0;gbufferTargets;frameData=new Float32Array(112);frameBufs=[];frameBGs=[];csmData=new Float32Array(104);csmBuf;envData=new Float32Array(20);envBuf;postData=new Float32Array(8);postBuf;aoData=new Float32Array(4);aoBuf;lightBuf;maxLights;emptyLights;view=i.create();proj=i.create();projJ=i.create();viewProj=i.create();viewProjNJ=i.create();prevViewProjNJ=i.create();invViewProj=i.create();fwd=new Float32Array(3);right=new Float32Array(3);upv=new Float32Array(3);planes=new Float32Array(120);cascades=R();depthRange=[0,0];prevJitter=[0,0];keyDir=new Float32Array(3);keyColor=new Float32Array(3);e0=new Float32Array(3);shadowCull={spheres:this.cascades.spheres,toLight:this.keyDir,groundY:0};linear;linearMip;shadowSampler;shadowMapSize;shadowTex;shadowLayerViews=[];shadowArrayView;gtaoPipe;aoBlurPipe;lightingPipe;lightVolPipe;taaPipe;bloomFirstPipe;bloomDownPipe;bloomUpPipe;finalPipe;tDepth;tAlbedo;tNormal;tMaterial;tEmissive;tMotion;tHdr;tHistory=[];tAoRaw;tAoBlur;tBloomDown;tBloomUp;vDepth;vAlbedo;vNormal;vMaterial;vEmissive;vMotion;vHdr;vHistory=[];vAoRaw;vAoBlur;vBloomDown=[];vBloomUp=[];bgGtao;bgAoBlur;bgLighting=[];bgLightVol;bgTaa=[];bgBloomDown=[];bgBloomUp=[];bgFinal=[];bgDepth;ctx;decalSurfacePipe;tDecalDepth=null;tDecalId=null;vDecalDepth;vDecalId;bgDecalResolve;bgDecalSurface;tAlbedoBefore=null;vAlbedoBefore;bgTaaDecal=[];cascadeInfo;constructor(e,t,n){this.canvas=e,this.device=t,this.settings={...ct,...n.settings},this.shadowMapSize=n.shadowMapSize??2048,this.maxLights=n.maxLights??1024,this.context=e.getContext(`webgpu`),this.canvasFormat=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:t,format:this.canvasFormat,alphaMode:`opaque`}),this.timer=new p(t),this.features={timestampQuery:t.features.has(`timestamp-query`),float32Filterable:t.features.has(`float32-filterable`),indirectFirstInstance:t.features.has(`indirect-first-instance`)};let r=t.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:it;this.formats={gbuffer:[`rgba8unorm-srgb`,`rgba16float`,`rgba8unorm`,r,`rg16float`],depth:at,hdr:it,emissive:r,shadow:ot},this.gbufferTargets=this.formats.gbuffer.map(e=>({format:e}));let i=t.createBindGroupLayout({label:`frame`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,buffer:{type:`uniform`}}]}),a=t.createBindGroupLayout({label:`scene-depth`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`depth`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]});this.layouts={frame:i,depth:a};let o=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST;for(let e=0;e<5;e++){let n=t.createBuffer({label:`frame-${e}`,size:448,usage:o});this.frameBufs.push(n),this.frameBGs.push(t.createBindGroup({layout:i,entries:[{binding:0,resource:{buffer:n}}]}))}this.csmBuf=t.createBuffer({label:`csm`,size:416,usage:o}),this.envBuf=t.createBuffer({label:`env`,size:80,usage:o}),this.postBuf=t.createBuffer({label:`post`,size:32,usage:o}),this.aoBuf=t.createBuffer({label:`ao`,size:16,usage:o}),this.lightBuf=t.createBuffer({label:`lights`,size:this.maxLights*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.emptyLights={count:0,capacity:0,data:new Float32Array(8)},this.linear=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.linearMip=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.shadowSampler=t.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`}),this.shadowTex=t.createTexture({label:`shadow-cascades`,size:[this.shadowMapSize,this.shadowMapSize,4],format:ot,usage:u});for(let e=0;e<4;e++)this.shadowLayerViews.push(this.shadowTex.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1}));this.shadowArrayView=this.shadowTex.createView({dimension:`2d-array`}),this.units=new ge(t,i,this.gbufferTargets,at,ot),this.sky=new tt(t),this.gtaoPipe=d(t,`gtao`,A,[{format:`rg16float`}]),this.aoBlurPipe=d(t,`ao-blur`,j,[{format:`rg16float`}]),this.lightingPipe=d(t,`lighting`,O,[{format:it}]);let s=t.createShaderModule({label:`light-volumes`,code:k});this.lightVolPipe=t.createRenderPipeline({label:`light-volumes`,layout:`auto`,vertex:{module:s,entryPoint:`vs`},fragment:{module:s,entryPoint:`fs`,targets:[{format:it,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`,cullMode:`front`},depthStencil:{format:at,depthWriteEnabled:!1,depthCompare:`less`}}),this.taaPipe=d(t,`taa`,N,[{format:it}]),this.bloomFirstPipe=d(t,`bloom-down-first`,F,[{format:it}],`fsDownFirst`),this.bloomDownPipe=d(t,`bloom-down`,F,[{format:it}],`fsDown`),this.bloomUpPipe=d(t,`bloom-up`,I,[{format:it}]),this.finalPipe=d(t,`final`,L,[{format:this.canvasFormat}]),this.decalSurfacePipe=d(t,`decal-surface`,M,[{format:`r8unorm`},{format:`rgba8unorm-srgb`}],`fs`,{format:at,depthWriteEnabled:!0,depthCompare:`always`});let c=this.cascades;this.cascadeInfo={count:0,splits:c.splits,viewProj:c.viewProj,uvProj:c.uvProj,spheres:c.spheres,info:c.info,mapSize:this.shadowMapSize,toLight:this.keyDir,lightRight:c.right,lightUp:c.up,shadowView:this.shadowArrayView,shadowSampler:this.shadowSampler},this.ctx={device:t,frameBindGroup:this.frameBGs[0],depthBindGroup:null,time:0,cascades:this.cascadeInfo,frustumPlanes:this.planes.subarray(0,24)},this.resize(e.width,e.height)}resize(e,t){if(e=Math.max(8,Math.floor(e)),t=Math.max(8,Math.floor(t)),e===this.width&&t===this.height)return;this.width=e,this.height=t,this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t);let n=this.device;for(let e of[this.tDepth,this.tAlbedo,this.tNormal,this.tMaterial,this.tEmissive,this.tMotion,this.tHdr,this.tAoRaw,this.tAoBlur,this.tBloomDown,this.tBloomUp,...this.tHistory])e?.destroy();this.tDecalDepth?.destroy(),this.tDecalId?.destroy(),this.tAlbedoBefore?.destroy(),this.tDecalDepth=null,this.tDecalId=null,this.tAlbedoBefore=null;let r=this.formats.gbuffer;this.tDepth=l(n,`depth`,e,t,at,u),this.tAlbedo=l(n,`g-albedo`,e,t,r[0],u),this.tNormal=l(n,`g-normal`,e,t,r[1],u),this.tMaterial=l(n,`g-material`,e,t,r[2],u),this.tEmissive=l(n,`g-emissive`,e,t,r[3],u),this.tMotion=l(n,`g-motion`,e,t,r[4],u),this.tHdr=l(n,`hdr`,e,t,it,u|GPUTextureUsage.COPY_SRC),this.tHistory=[0,1].map(r=>l(n,`history-${r}`,e,t,it,u|GPUTextureUsage.COPY_DST));let i=Math.ceil(e/2),a=Math.ceil(t/2);this.tAoRaw=l(n,`ao-raw`,i,a,`rg16float`,u),this.tAoBlur=l(n,`ao-blur`,i,a,`rg16float`,u),this.tBloomDown=l(n,`bloom-down`,i,a,it,u,st),this.tBloomUp=l(n,`bloom-up`,i,a,it,u,5),this.vDepth=this.tDepth.createView(),this.vAlbedo=this.tAlbedo.createView(),this.vNormal=this.tNormal.createView(),this.vMaterial=this.tMaterial.createView(),this.vEmissive=this.tEmissive.createView(),this.vMotion=this.tMotion.createView(),this.vHdr=this.tHdr.createView(),this.vHistory=this.tHistory.map(e=>e.createView()),this.vAoRaw=this.tAoRaw.createView(),this.vAoBlur=this.tAoBlur.createView();let o=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1});this.vBloomDown=[],this.vBloomUp=[];for(let e=0;e<st;e++)this.vBloomDown.push(o(this.tBloomDown,e));for(let e=0;e<5;e++)this.vBloomUp.push(o(this.tBloomUp,e));let s={buffer:this.frameBufs[0]};this.bgGtao=f(n,this.gtaoPipe,[s,this.vDepth,this.vNormal,{buffer:this.aoBuf}]),this.bgAoBlur=f(n,this.aoBlurPipe,[this.vAoRaw]);let c=this.tBloomDown.createView();this.bgLighting=[0,1].map(e=>f(n,this.lightingPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,this.vEmissive,this.vAoBlur,this.shadowArrayView,this.shadowSampler,{buffer:this.csmBuf},this.sky.envView,this.linearMip,{buffer:this.sky.shBuffer},{buffer:this.envBuf},this.vHistory[1-e],c,this.vMotion])),this.bgLightVol=f(n,this.lightVolPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,{buffer:this.lightBuf}]),this.bgTaa=[0,1].map(e=>f(n,this.taaPipe,[s,this.vHdr,this.vHistory[1-e],this.vMotion,this.vDepth,this.linear,this.vMaterial,this.vAlbedo,this.vAlbedo])),this.bgBloomDown=[0,1].map(e=>{let t=[f(n,this.bloomFirstPipe,[this.vHistory[e],this.linear])];for(let e=1;e<st;e++)t.push(f(n,this.bloomDownPipe,[this.vBloomDown[e-1],this.linear]));return t}),this.bgBloomUp=[];for(let e=0;e<5;e++){let t=e===4?this.vBloomDown[5]:this.vBloomUp[e+1];this.bgBloomUp.push(f(n,this.bloomUpPipe,[t,this.linear,this.vBloomDown[e]]))}this.bgFinal=[0,1].map(e=>f(n,this.finalPipe,[s,this.vHistory[e],this.vBloomUp[0],this.linear,{buffer:this.postBuf}])),this.bgDepth=n.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDepth},{binding:1,resource:this.vMaterial}]}),this.ctx.depthBindGroup=this.bgDepth,this.historyValid=!1}ensureDecalSurface(){if(this.tDecalDepth)return;let e=this.device;this.tDecalDepth=l(e,`decal-depth`,this.width,this.height,at,u),this.tDecalId=l(e,`decal-id`,this.width,this.height,`r8unorm`,u),this.vDecalDepth=this.tDecalDepth.createView(),this.vDecalId=this.tDecalId.createView(),this.tAlbedoBefore=l(e,`albedo-before-decals`,this.width,this.height,`rgba8unorm-srgb`,u),this.vAlbedoBefore=this.tAlbedoBefore.createView(),this.bgDecalResolve=f(e,this.decalSurfacePipe,[this.vDepth,this.vMaterial,this.vAlbedo]),this.bgTaaDecal=[0,1].map(t=>f(e,this.taaPipe,[{buffer:this.frameBufs[0]},this.vHdr,this.vHistory[1-t],this.vMotion,this.vDepth,this.linear,this.vMaterial,this.vAlbedoBefore,this.vAlbedo])),this.bgDecalSurface=e.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDecalDepth},{binding:1,resource:this.vDecalId}]})}addModel(e){return this.units.addModel(e)}createBatch(e,t){return this.units.createBatch(e,t)}createPointLights(e){return{count:0,capacity:e,data:new Float32Array(e*8)}}setTerrain(e,t){this.terrain?.destroy(),this.terrain=new Te(this.device,e,t??xe(),this.layouts.frame,this.gbufferTargets,at,ot)}addHooks(e){return this.hooks.push(e),()=>{let t=this.hooks.indexOf(e);t>=0&&this.hooks.splice(t,1)}}writeFrame(e,t){let n=this.frameData;n.set(t,0),this.device.queue.writeBuffer(this.frameBufs[e],0,n)}render(e){let t=performance.now(),n=this.device,r=n.queue,a=this.settings,o=e.lighting,s=e.camera,c=this.width,l=this.height;this.timer.beginFrame(),e.cut&&(this.historyValid=!1),this.parity^=1;let u=this.parity,d=s.up??[0,1,0];i.lookAt(this.view,s.eye,s.target,d),i.perspectiveReverseZ(this.proj,s.fovY,c/l,s.near),i.copy(this.projJ,this.proj);let f=0,p=0;if(a.taa){let e=this.frameIndex%16+1;f=(lt(e,2)-.5)*2/c,p=(lt(e,3)-.5)*2/l,this.projJ[8]=-f,this.projJ[9]=-p}i.mul(this.viewProjNJ,this.proj,this.view),i.mul(this.viewProj,this.projJ,this.view),i.invert(this.invViewProj,this.viewProj),this.historyValid||i.copy(this.prevViewProjNJ,this.viewProjNJ);let m=this.view;this.right[0]=m[0],this.right[1]=m[4],this.right[2]=m[8],this.upv[0]=m[1],this.upv[1]=m[5],this.upv[2]=m[9],this.fwd[0]=-m[2],this.fwd[1]=-m[6],this.fwd[2]=-m[10];let h=Math.tan(s.fovY*.5),g=c/l,_=l/(2*h),v=o.sunDirection,y=o.keyDirection??v,b=Math.hypot(y[0],y[1],y[2])||1;this.keyDir[0]=y[0]/b,this.keyDir[1]=y[1]/b,this.keyDir[2]=y[2]/b;let x=et(v[1]);if(o.keyColor)this.keyColor[0]=o.keyColor[0],this.keyColor[1]=o.keyColor[1],this.keyColor[2]=o.keyColor[2];else{let e=o.sunIntensity*Math.min(1,Math.max(0,v[1]*12+.6));this.keyColor[0]=e*x[0],this.keyColor[1]=e*x[1],this.keyColor[2]=e*x[2]}for(let e=0;e<3;e++)this.e0[e]=Math.PI*o.sunIntensity*o.skyIntensity*o.skyTint[e];let S=n.createCommandEncoder();this.sky.update(S,v,this.e0,o.groundAlbedo,o.cloudCoverage);let C=this.terrain?this.terrain.minY-.5:-1,w=this.terrain?this.terrain.maxY+4:6;ie(this.depthRange,s.eye,this.fwd,this.right,this.upv,h,g,C,w,s.near,a.shadowDistance);let T=Math.max(s.near,te(this.depthRange[0],4)),E=Math.min(a.shadowDistance,ee(this.depthRange[1],4)),D=Math.max(60,(w-C)/Math.max(this.keyDir[1],.08)+20),O=re(this.cascades,s.eye,this.fwd,h,g,T,Math.max(E,T*1.5),this.keyDir,this.shadowMapSize,4,.8,D);U(this.planes,this.viewProjNJ);for(let e=0;e<O.count;e++)U(this.planes.subarray((e+1)*24,(e+2)*24),O.viewProj.subarray(e*16,e*16+16));let k=this.frameData;k.set(this.viewProjNJ,16),k.set(this.prevViewProjNJ,32),k.set(this.invViewProj,48),k.set(this.view,64),k[80]=s.eye[0],k[81]=s.eye[1],k[82]=s.eye[2],k[83]=e.time,k[84]=this.keyDir[0],k[85]=this.keyDir[1],k[86]=this.keyDir[2],k[87]=0,k[88]=this.keyColor[0],k[89]=this.keyColor[1],k[90]=this.keyColor[2],k[91]=0,k[92]=c,k[93]=l,k[94]=1/c,k[95]=1/l,k[96]=f,k[97]=p,k[98]=this.prevJitter[0],k[99]=this.prevJitter[1],k[100]=this.frameIndex,k[101]=s.near,k[102]=o.exposure,k[103]=+!!this.historyValid,k[104]=this.proj[0],k[105]=this.proj[5],k[106]=+!!a.taa,k[107]=a.debugView,k[108]=s.eye[0],k[109]=s.eye[1],k[110]=s.eye[2],k[111]=_,this.writeFrame(0,this.viewProj);for(let e=0;e<O.count;e++)this.writeFrame(e+1,O.viewProj.subarray(e*16,e*16+16));let A=this.csmData;A.set(O.uvProj,0),A.set(O.spheres,64),A.set(O.info,80),A[96]=O.right[0],A[97]=O.right[1],A[98]=O.right[2],A[99]=O.count,A[100]=O.up[0],A[101]=O.up[1],A[102]=O.up[2],A[103]=0,r.writeBuffer(this.csmBuf,0,A);let j=this.envData,M=o.fog;j[0]=v[0],j[1]=v[1],j[2]=v[2],j[3]=o.sunDisc,j[4]=o.sunIntensity*x[0]*60,j[5]=o.sunIntensity*x[1]*60,j[6]=o.sunIntensity*x[2]*60,j[7]=0,j[8]=M.density,j[9]=M.heightFalloff,j[10]=M.baseHeight,j[11]=M.sunScatter,j[12]=M.patchiness,j[13]=M.startDistance,j[14]=M.maxOpacity,j[15]=a.ssr,j[16]=a.shadowMaxPenumbra,j[17]=a.contactShadows,j[18]=a.aoStrength,j[19]=a.shadowSoftness,r.writeBuffer(this.envBuf,0,j);let N=this.postData,F=0;for(let e=0,t=1;e<st;e++,t*=P)F+=t;N[0]=a.taa?a.sharpen:a.sharpen*.4,N[1]=o.bloom,N[2]=1/F,N[3]=+(a.tonemapper===`aces`),N[4]=a.vignette,N[5]=a.saturation,N[6]=a.contrast,N[7]=0,r.writeBuffer(this.postBuf,0,N),this.aoData[0]=a.aoRadius,this.aoData[1]=.615,this.aoData[2]=l/1440*220,this.aoData[3]=1.35,r.writeBuffer(this.aoBuf,0,this.aoData);let I=e.lights??this.emptyLights,L=Math.min(I.count,this.maxLights);L>0&&r.writeBuffer(this.lightBuf,0,I.data,0,L*8);let R=1+O.count;this.units.beginFrame(),this.shadowCull.groundY=this.terrain?this.terrain.minY:-1e3;for(let t of e.batches)this.units.prepare(t,this.planes,R,s.eye,this.fwd,this.proj[5],l,!this.historyValid,this.shadowCull);this.terrain?.prepare(s.eye,this.planes,R,_,a.terrainTrianglePx);let z=0,B=0,ne=this.ctx;ne.time=e.time,ne.frameBindGroup=this.frameBGs[0],ne.depthBindGroup=this.bgDepth,this.cascadeInfo.count=O.count;for(let e of this.hooks)e.prepare?.(ne);for(let t=0;t<O.count;t++){let n=S.beginRenderPass({label:`shadow-${t}`,colorAttachments:[],depthStencilAttachment:{view:this.shadowLayerViews[t],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`shadows`)});n.setBindGroup(0,this.frameBGs[t+1]);for(let r of e.batches)this.units.draw(n,r,t+1);this.terrain&&(z+=this.terrain.draw(n,t+1,!0),B+=this.terrain.drawCount(t+1)),ne.frameBindGroup=this.frameBGs[t+1];for(let e of this.hooks)e.shadow?.(n,ne,t);n.end()}ne.frameBindGroup=this.frameBGs[0];{let t={r:0,g:0,b:0,a:0},n=e=>({view:e,clearValue:t,loadOp:`clear`,storeOp:`store`}),r=S.beginRenderPass({label:`gbuffer`,colorAttachments:[n(this.vAlbedo),n(this.vNormal),n(this.vMaterial),n(this.vEmissive),n(this.vMotion)],depthStencilAttachment:{view:this.vDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`gbuffer`)});r.setBindGroup(0,this.frameBGs[0]);for(let t of e.batches)this.units.draw(r,t,0);for(let e of this.hooks)e.gbuffer?.(r,ne);this.terrain&&(r.setBindGroup(0,this.frameBGs[0]),z+=this.terrain.draw(r,0,!1),B+=this.terrain.drawCount(0)),r.end()}let V=this.hooks.some(e=>e.decals);if(V){{this.ensureDecalSurface();let e=S.beginRenderPass({label:`decal-surface`,colorAttachments:[{view:this.vDecalId,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]},{view:this.vAlbedoBefore,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}],depthStencilAttachment:{view:this.vDecalDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`decals`)});e.setPipeline(this.decalSurfacePipe),e.setBindGroup(0,this.bgDecalResolve),e.draw(3),e.end(),ne.depthBindGroup=this.bgDecalSurface}let e=S.beginRenderPass({label:`decals`,colorAttachments:[{view:this.vAlbedo,loadOp:`load`,storeOp:`store`},{view:this.vEmissive,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`decals`)});e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.decals?.(e,ne);e.end(),ne.depthBindGroup=this.bgDepth}let H=(e,t,n,r,i=e)=>{let a=S.beginRenderPass({label:e,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}],timestampWrites:this.timer.pass(i)});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3),a.end()};if(H(`gtao`,this.vAoRaw,this.gtaoPipe,this.bgGtao,`ao`),H(`ao-blur`,this.vAoBlur,this.aoBlurPipe,this.bgAoBlur,`ao`),H(`lighting`,this.vHdr,this.lightingPipe,this.bgLighting[u]),L>0||this.hooks.some(e=>e.forward)){let e=S.beginRenderPass({label:`forward`,colorAttachments:[{view:this.vHdr,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`lights+forward`)});L>0&&(e.setPipeline(this.lightVolPipe),e.setBindGroup(0,this.bgLightVol),e.draw(36,L)),e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.forward?.(e,ne);e.end()}a.taa?H(`taa`,this.vHistory[u],this.taaPipe,V?this.bgTaaDecal[u]:this.bgTaa[u]):S.copyTextureToTexture({texture:this.tHdr},{texture:this.tHistory[u]},[c,l]);for(let e=0;e<st;e++)H(`bloom-down`,this.vBloomDown[e],e===0?this.bloomFirstPipe:this.bloomDownPipe,this.bgBloomDown[u][e],`bloom`);for(let e=4;e>=0;e--)H(`bloom-up`,this.vBloomUp[e],this.bloomUpPipe,this.bgBloomUp[e],`bloom`);H(`final`,this.context.getCurrentTexture().createView(),this.finalPipe,this.bgFinal[u],`post`);let ae=this.timer.resolve(S);r.submit([S.finish()]),ae?.(),i.copy(this.prevViewProjNJ,this.viewProjNJ),this.prevJitter[0]=f,this.prevJitter[1]=p,this.historyValid=!0,this.frameIndex++;let oe=this.stats;oe.drawCalls=this.units.drawCalls+B+9+12,oe.triangles=this.units.triangles+z,oe.visibleInstances=this.units.visibleInstances,oe.gpuMs=this.timer.ms,oe.gpuTotalMs=this.timer.totalMs,oe.gpuSerial=this.timer.serial,oe.cpuMs=performance.now()-t}};function ft(e){return e=Math.imul(e^e>>>16,0x7feb352d),((e=Math.imul(e^e>>>15,0x846ca68b))^e>>>16)>>>0}var pt=(e,t)=>ft((Math.imul(e|0,0x9e3779b1)^ft(t|0))>>>0),mt=(e,t,n)=>pt(pt(e,t),n),ht=e=>(e>>>8)/16777216;function gt(e){let t=ft(e>>>0),n=ft(t^0x68bc21eb),r=ft(n^48610963),i=1,a=()=>{let e=(t+n|0)+i|0;return i=i+1|0,t=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+e|0,e>>>0};for(let e=0;e<12;e++)a();let o=()=>(a()>>>8)/16777216;return{u32:a,float:o,range:(e,t)=>e+(t-e)*o(),int:e=>Math.floor(o()*e),fork:()=>gt(a())}}function _t(e,t){let n=gt(e),r=t;if(r<=64){let e=new Float64Array(r*r),t=new Float64Array(r*r);for(let i=0;i<r*r;i++){let r=0,a=0,o=0;do r=n.range(-1,1),a=n.range(-1,1),o=r*r+a*a;while(o>1||o<.01);o=1/Math.sqrt(o),e[i]=r*o,t[i]=a*o}return{P:r,small:!0,tx:e,ty:t,perm:new Uint16Array}}let i=new Uint16Array(r*2+2),a=new Uint16Array(r);for(let e=0;e<r;e++)a[e]=e;for(let e=r-1;e>0;e--){let t=n.int(e+1),r=a[e];a[e]=a[t],a[t]=r}for(let e=0;e<r*2+2;e++)i[e]=a[e%r];let o=new Float64Array(r),s=new Float64Array(r);for(let e=0;e<r;e++){let t=0,r=0,i=0;do t=n.range(-1,1),r=n.range(-1,1),i=t*t+r*r;while(i>1||i<.01);i=1/Math.sqrt(i),o[e]=t*i,s[e]=r*i}return{P:r,small:!1,tx:o,ty:s,perm:i}}function vt(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=_t(e,t);if(r)return(e,t)=>{let r=Math.floor(e),o=Math.floor(t),s=r%n,c=o%n;s<0&&(s+=n),c<0&&(c+=n);let l=s+1===n?0:s+1,u=c+1===n?0:c+1,d=e-r,f=t-o,p=d*d*d*(d*(d*6-15)+10),m=f*f*f*(f*(f*6-15)+10),h=c*n+s,g=c*n+l,_=u*n+s,v=u*n+l,y=i[h]*d+a[h]*f,b=i[g]*(d-1)+a[g]*f,x=i[_]*d+a[_]*(f-1),S=i[v]*(d-1)+a[v]*(f-1),C=y+(b-y)*p;return(C+(x+(S-x)*p-C)*m)*1.5};let s=i,c=a;return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=r%n,l=i%n;a<0&&(a+=n),l<0&&(l+=n);let u=e-r,d=t-i,f=u*u*u*(u*(u*6-15)+10),p=d*d*d*(d*(d*6-15)+10),m=o[a],h=o[a+1],g=o[m+l],_=o[h+l],v=o[m+l+1],y=o[h+l+1],b=s[g]*u+c[g]*d,x=s[_]*(u-1)+c[_]*d,S=s[v]*u+c[v]*(d-1),C=s[y]*(u-1)+c[y]*(d-1),w=b+(x-b)*f;return(w+(S+(C-S)*f-w)*p)*1.5}}var yt=4096,bt=new Int32Array(yt),xt=new Int32Array(yt),St=new Float64Array(yt),Ct=new Float64Array(yt);function wt(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=_t(e,t);return(e,t,s,c,l,u)=>{for(let e=0;e<t;e++){let t=c[e],i=Math.floor(t),a=i%n;a<0&&(a+=n);let s=t-i;St[e]=s,Ct[e]=s*s*s*(s*(s*6-15)+10),r?(bt[e]=a,xt[e]=a+1===n?0:a+1):(bt[e]=o[a],xt[e]=o[a+1])}for(let c=0;c<s;c++){let s=l[c],d=Math.floor(s),f=d%n;f<0&&(f+=n);let p=s-d,m=p-1,h=p*p*p*(p*(p*6-15)+10),g=c*t;if(r){let r=f*n,o=(f+1===n?0:f+1)*n;for(let n=0;n<t;n++){let t=St[n],s=t-1,c=Ct[n],l=r+bt[n],d=r+xt[n],f=o+bt[n],_=o+xt[n],v=i[l]*t+a[l]*p,y=i[d]*s+a[d]*p,b=i[f]*t+a[f]*m,x=i[_]*s+a[_]*m,S=v+(y-v)*c,C=b+(x-b)*c;e[g+n]+=u*((S+(C-S)*h)*1.5)}}else for(let n=0;n<t;n++){let t=St[n],r=t-1,s=Ct[n],c=bt[n],l=xt[n],d=o[c+f],_=o[l+f],v=o[c+f+1],y=o[l+f+1],b=i[d]*t+a[d]*p,x=i[_]*r+a[_]*p,S=i[v]*t+a[v]*m,C=i[y]*r+a[y]*m,w=b+(x-b)*s,T=S+(C-S)*s;e[g+n]+=u*((w+(T-w)*h)*1.5)}}}}function Tt(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1;for(let u=0;u<r;u++)s+=o*e(t*l+u*17.31,n*l-u*9.73),c+=o,o*=a,l*=i;return s/c}function Et(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1,u=1;for(let d=0;d<r;d++){let r=e(t*l+d*31.7,n*l+d*12.9);r=1-(r<0?-r:r),r*=r,s+=o*r*u,c+=o,u=r,o*=a,l*=i}return s/c}function en(e,t){let n=gt(e),r=new Float32Array(t*t),i=new Float32Array(t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)r[e]=n.float(),i[e]=n.float(),a[e]=n.float();return{px:r,py:i,ph:a}}function tn(e,t){let{px:n,py:r,ph:i}=en(e,t);return(e,a,o)=>{let s=Math.floor(e),c=Math.floor(a),l=s%t,u=c%t;l<0&&(l+=t),u<0&&(u+=t);let d=(l===0?t:l)-1,f=l+1===t?0:l+1,p=1e9,m=1e9,h=0;for(let o=-1;o<=1;o++){let g=u+o;g<0?g+=t:g>=t&&(g-=t);let _=g*t,v=c+o;for(let t=-1;t<=1;t++){let o=_+(t<0?d:t>0?f:l),c=s+t+n[o]-e,u=v+r[o]-a,g=c*c+u*u;g<p?(m=p,p=g,h=i[o]):g<m&&(m=g)}}o[0]=Math.sqrt(p),o[1]=Math.sqrt(m),o[2]=h}}var nn=new Int32Array(yt),rn=new Int32Array(yt),an=new Int32Array(yt),on=new Float64Array(yt);function sn(e,t){let{px:n,py:r,ph:i}=en(e,t);return(e,a,o,s,c,l,u)=>{for(let e=0;e<s;e++){let n=Math.floor(l[e]),r=n%t;r<0&&(r+=t),on[e]=n,rn[e]=r,nn[e]=(r===0?t:r)-1,an[e]=r+1===t?0:r+1}for(let d=0;d<c;d++){let c=u[d],f=Math.floor(c),p=f%t;p<0&&(p+=t);let m=((p===0?t:p)-1)*t,h=p*t,g=(p+1===t?0:p+1)*t,_=d*s;for(let t=0;t<s;t++){let s=l[t],u=on[t],d=nn[t],p=rn[t],v=an[t],y=1e9,b=1e9,x=0;for(let e=-1;e<=1;e++){let t=e<0?m:e>0?g:h,a=f+e,o=t+d,l=u-1+n[o]-s,_=a+r[o]-c,S=l*l+_*_;S<y?(b=y,y=S,x=i[o]):S<b&&(b=S),o=t+p,l=u+0+n[o]-s,_=a+r[o]-c,(S=l*l+_*_)<y?(b=y,y=S,x=i[o]):S<b&&(b=S),o=t+v,l=u+1+n[o]-s,_=a+r[o]-c,(S=l*l+_*_)<y?(b=y,y=S,x=i[o]):S<b&&(b=S)}e[_+t]=Math.sqrt(y),a[_+t]=Math.sqrt(b),o[_+t]=x}}}}var W=(e,t,n)=>{let r=(n-e)/(t-e);return(r=r<0?0:r>1?1:r)*r*(3-2*r)},cn=e=>e<0?0:e>1?1:e,ln=(e,t,n)=>e+(t-e)*n,un=2.6,dn={Free:0,Growing:1,Settled:2,Receding:3},fn=8,pn=new Int32Array,mn=new Float32Array;function hn(e){let t=e*.3;return t<5?5:t>12?12:t}function gn(e){let n=e.size,r=e.cell??1,i=Math.round(n/r),a=i*i,o=n*.5,s=(e.growSpeed??2.4)*t,c=(e.recedeSpeed??3.2)*t,l=new Float32Array(a),u=new Float32Array(a);{let t=e.seed??1,n=vt(t*2+101),a=vt(t*2+202),s=e.resistance;for(let e=0;e<i;e++)for(let t=0;t<i;t++){let c=-o+(t+.5)*r,d=-o+(e+.5)*r,f=e*i+t,p=Tt(n,c/19,d/19,3)*1.25;p=p<-1?-1:p>1?1:p;let m=Tt(a,c/5.5,d/5.5,2)*1.25;m=m<-1?-1:m>1?1:m;let h=1+.3*p;s&&(h*=1+s[f]),l[f]=h,u[f]=2*m}}let d=new Float32Array(a*2).fill(-8),f=new Uint8Array(a*4).fill(255),p=new Float32Array(a*2).fill(-8),m=new Uint8Array(a*2).fill(255),h=new Float32Array(2048),g=Array(255).fill(null),_=[],v={x0:0,z0:0,x1:-1,z1:-1,empty:!0},y={x0:0,z0:0,x1:-1,z1:-1,empty:!0},b=0,x=new Float32Array,S=(e,t)=>{e.empty?(e.x0=t.x0,e.z0=t.z0,e.x1=t.x1,e.z1=t.z1,e.empty=!1):(t.x0<e.x0&&(e.x0=t.x0),t.z0<e.z0&&(e.z0=t.z0),t.x1>e.x1&&(e.x1=t.x1),t.z1>e.z1&&(e.z1=t.z1))},C=e=>{S(v,e),S(y,e)},w=e.height,T=e.stepHeight??1.6,E=e.heightPenalty??5,D=(e,t,n,i,a,s)=>{let c=-o+(t+.5)*r-i,d=-o+(n+.5)*r-a,f=Math.sqrt(c*c+d*d)*l[e]+u[e];if(w){let t=w[e]-s;t<0&&(t=-t),t>T&&(f+=(t-T)*E)}return f},O=(e,t)=>{if(!w)return 0;let n=Math.floor((e+o)/r),a=Math.floor((t+o)/r);return n=n<0?0:n>i-1?i-1:n,a=a<0?0:a>i-1?i-1:a,w[a*i+n]},k=(e,t)=>{let n=t*fn|0;return t<0?0:(n>=e.bucketEnd.length&&(n=e.bucketEnd.length-1),e.bucketEnd[n])};function A(e){let t=e*8,n=h[t],a=h[t+1],s=hn(h[t+2])+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);if(c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1),!(l<c||d<u)){for(let t=u;t<=d;t++)for(let u=c;u<=l;u++){let c=-o+(u+.5)*r,l=-o+(t+.5)*r,d=c-n,p=l-a,m=d*d+p*p;if(m>s*s)continue;let g=(t*i+u)*4+2,_=f[g];if(_!==255&&_!==e){let e=_*8,t=c-h[e],n=l-h[e+1];if(t*t+n*n<=m)continue}f[g]=e}C({cells:pn,dist:mn,bucketEnd:pn,x0:c,z0:u,x1:l,z1:d,nPrev:0,minDist:0})}}function j(e){let t=e*8,n=h[t],a=h[t+1],s=hn(h[t+2])+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1);for(let t=u;t<=d;t++)for(let n=c;n<=l;n++){let r=(t*i+n)*4+2;f[r]===e&&(f[r]=255)}for(let t=0;t<255;t++)t!==e&&g[t]&&A(t)}function M(e){let t=0;for(;t<_.length&&_[t]<e;)t++;_[t]!==e&&_.splice(t,0,e)}let N={team:-1,amount:0};return{size:n,cell:r,res:i,margin:d,owner:f,sources:h,dirty:v,get tick(){return b},get activeCount(){return _.length},addSource:function(e,t,n,a,s=-4){let c=-1;for(let e=0;e<255;e++)if(g[e]===null){c=e;break}if(c<0)return-1;n=+!!n;let l=a+8,u=(l+2)/.7+r,d=Math.floor((e-u+o)/r),f=Math.floor((e+u+o)/r),p=Math.floor((t-u+o)/r),m=Math.floor((t+u+o)/r);d<0&&(d=0),p<0&&(p=0),f>i-1&&(f=i-1),m>i-1&&(m=i-1);let _=(l*fn|0)+2,v=new Int32Array(_),y=0,S=1e9,C=O(e,t),w=f-d+1,T=w*(m-p+1);x.length<T&&(x=new Float32Array(T));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let a=D(n*i+r,r,n,e,t,C);x[(n-p)*w+r-d]=a,a>=l||(v[a<=0?0:a*fn|0]++,y++,a<S&&(S=a))}let E=new Int32Array(_),k=0;for(let e=0;e<_;e++){let t=v[e];v[e]=k,k+=t,E[e]=k}let j=new Int32Array(y),N=new Float32Array(y),P=i,F=i,I=-1,L=-1;for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*i+t,r=x[(e-p)*w+t-d];if(r>=l)continue;let a=v[r<=0?0:r*fn|0]++;j[a]=n,N[a]=r,t<P&&(P=t),t>I&&(I=t),e<F&&(F=e),e>L&&(L=e)}g[c]={cells:j,dist:N,bucketEnd:E,x0:P,z0:F,x1:I,z1:L,nPrev:0,minDist:y?S:0};let R=c*8;return h[R]=e,h[R+1]=t,h[R+2]=a,h[R+3]=s<a?s:a,h[R+4]=n,h[R+5]=dn.Growing,h[R+6]=b,h[R+7]=b,M(c),A(c),c},removeSource:function(e){let t=g[e];if(!t)return;let n=e*8,r=h[n+5];if(r!==dn.Receding){if(r===dn.Settled){let r=h[n+4],a=h[n],o=h[n+1],s=h[n+2]+8,c=[];for(let t=0;t<255;t++){if(t===e||!g[t])continue;let n=t*8;if(h[n+5]!==dn.Settled||h[n+4]!==r)continue;let i=h[n]-a,l=h[n+1]-o,u=(s+h[n+2]+8+4)/.7+2;i*i+l*l<u*u&&c.push(t)}let l=t.cells;for(let e=0;e<l.length;e++){let t=l[e],n=t%i,a=(t-n)/i,o=-8,s=255;for(let e=0;e<c.length;e++){let r=c[e]*8,i=h[r+2]-D(t,n,a,h[r],h[r+1],O(h[r],h[r+1]));i>o&&(o=i,s=c[e])}p[t*2+r]=o,m[t*2+r]=s}t.nPrev=l.length,M(e)}h[n+5]=dn.Receding,h[n+7]=b}},step:function(){b++,v.empty=!0,v.x1=-1,v.z1=-1;let e=_.length;if(e===0)return;for(let t=0;t<e;t++){let e=_[t],n=g[e],r=h[e*8+4],i=n.cells,a=n.nPrev;for(let e=0;e<a;e++){let t=i[e],n=t*2+r;d[n]=p[n],f[t*4+r]=m[n]}C(n)}let t=0;for(let n=0;n<e;n++){let e=_[n],r=g[e],i=e*8,a=h[i+4],o=h[i+3];h[i+5]===dn.Growing?(o+=s)>=h[i+2]&&(o=h[i+2],t++):(o-=c)<=r.minDist-8&&t++,h[i+3]=o;let l=r.cells,u=r.dist,p=k(r,o+8);for(let t=0;t<p;t++){let n=o-u[t],r=l[t],i=r*2+a;n>d[i]&&(d[i]=n,f[r*4+a]=e)}r.nPrev=p}if(t>0)for(let e=_.length-1;e>=0;e--){let t=_[e],n=g[t],r=t*8,i=h[r+4];if(h[r+5]===dn.Growing){if(h[r+3]<h[r+2])continue;let e=h[r+2],a=n.cells,o=n.dist;for(let n=0;n<a.length;n++){let r=e-o[n],s=a[n]*2+i;r>p[s]&&(p[s]=r,m[s]=t)}h[r+5]=dn.Settled,h[r+7]=b,n.nPrev=0}else{if(h[r+3]>n.minDist-8)continue;h[r+5]=dn.Free,h[r+7]=b,g[t]=null,j(t)}_.splice(e,1)}},sample:function(e,t,n=N){let a=(e+o)/r-.5,s=(t+o)/r-.5,c=i-1;a=a<0?0:a>c?c:a,s=s<0?0:s>c?c:s;let l=a|0,u=s|0;l>=c&&(l=c-1),u>=c&&(u=c-1);let f=a-l,p=s-u,m=(u*i+l)*2,h=i*2,g=(1-f)*(1-p),_=f*(1-p),v=(1-f)*p,y=f*p,b=d[m]*g+d[m+2]*_+d[m+h]*v+d[m+h+2]*y,x=d[m+1]*g+d[m+3]*_+d[m+h+1]*v+d[m+h+3]*y,S=x+un,C=b+un,w=b-(S>0?S:0),T=x-(C>0?C:0),E=(w>=T?w:T)/1;return n.amount=E<0?0:E>1?1:E,n.team=E>0?w>=T?0:1:-1,n},takeDirty:function(e){return y.empty?(e.empty=!0,!1):(e.x0=y.x0,e.z0=y.z0,e.x1=y.x1,e.z1=y.z1,e.empty=!1,y.empty=!0,!0)},hash:function(){let e=0x811c9dc5,t=new Uint32Array(d.buffer,d.byteOffset,d.length);for(let n=0;n<t.length;n++)e=Math.imul(e^t[n],16777619)>>>0;for(let t=0;t<f.length;t++)e=Math.imul(e^f[t],16777619)>>>0;let n=new Uint32Array(h.buffer,h.byteOffset,h.length);for(let t=0;t<n.length;t++)e=Math.imul(e^n[t],16777619)>>>0;return e}}}var _n={droplets:22e4,maxLife:72,inertia:.08,capacity:.22,minCapacity:.004,erodeSpeed:.3,depositSpeed:.28,evaporate:.018,gravity:5,radius:2.4,maxErode:.12,maxSpeed:7};function vn(e,t,n,r,i,a,o){let s=Math.ceil(o.radius),c=[],l=[],u=0;for(let e=-s;e<=s;e++)for(let n=-s;n<=s;n++){let r=Math.sqrt(n*n+e*e);if(r<o.radius){let i=o.radius-r;c.push(e*t+n),l.push(i),u+=i}}let d=new Int32Array(c),f=new Float32Array(l.map(e=>e/u)),p=d.length,m=s+1,h=t-s-2,g=1/n,{eroded:_,deposited:v,flow:y}=i,b=(n,i)=>{let s=n,c=i,l=0,u=0,b=1,x=1,S=0;for(let n=0;n<o.maxLife;n++){let n=Math.floor(s),i=Math.floor(c),C=s-n,w=c-i,T=i*t+n,E=e[T],D=e[T+1],O=e[T+t],k=e[T+t+1],A=(D-E)*(1-w)+(k-O)*w,j=(O-E)*(1-C)+(k-D)*C,M=(E*(1-C)+D*C)*(1-w)+(O*(1-C)+k*C)*w;l=l*o.inertia-A*(1-o.inertia),u=u*o.inertia-j*(1-o.inertia);let N=l*l+u*u;if(N<1e-14&&(l=a.range(-1,1),u=a.range(-1,1),N=l*l+u*u+1e-9),N=1/Math.sqrt(N),l*=N,u*=N,s+=l,c+=u,s<m||s>=h||c<m||c>=h)break;let P=Math.floor(s),F=Math.floor(c),I=s-P,L=c-F,R=F*t+P,z=(e[R]*(1-I)+e[R+1]*I)*(1-L)+(e[R+t]*(1-I)+e[R+t+1]*I)*L-M,B=-z*g*b*x*o.capacity;if(B<o.minCapacity&&(B=o.minCapacity),S>B||z>0){let n=z>0?z<S?z:S:(S-B)*o.depositSpeed;S-=n,e[T]+=n*(1-C)*(1-w),e[T+1]+=n*C*(1-w),e[T+t]+=n*(1-C)*w,e[T+t+1]+=n*C*w,v[T]+=n}else{let t=(B-S)*o.erodeSpeed;t>-z&&(t=-z),t>o.maxErode&&(t=o.maxErode);let n=0;for(let i=0;i<p;i++){let a=T+d[i],o=t*f[i]*(1-r[a]);e[a]-=o,n+=o}S+=n,_[T]+=n}let ee=b*b-z*o.gravity;(b=ee>0?Math.sqrt(ee):0)>o.maxSpeed&&(b=o.maxSpeed),x*=1-o.evaporate,y[R]+=x}},x=h-m-1,S=o.droplets>>1,C=t-1;for(let r=0;r<S;r++){let r=0,i=0;for(let o=0;o<4;o++){r=m+a.float()*x,i=m+a.float()*x;let o=Math.floor(i)*t+Math.floor(r),s=e[o+1]-e[o-1],c=e[o+t]-e[o-t];if(s*s+c*c>.02*n*n*4||a.float()<.25)break}b(r,i),b(C-r,C-i)}}function yn(e,t,n,r,i,a,o,s=.45){let c=[-1,1,-t,t,-t-1,-t+1,t-1,t+1],l=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2].map(e=>e*n),u=a.talus;for(let n=0;n<o;n++){let a=!(n&1);for(let n=1;n<t-1;n++){let o=a?n:t-1-n;for(let n=1;n<t-1;n++){let d=a?n:t-1-n,f=o*t+d,p=e[f],m=0,h=-1,g=1;for(let t=0;t<8;t++){let n=f+c[t],r=(p-e[n])/l[t];r>m&&(m=r,h=n,g=l[t])}if(h<0)continue;let _=r(f,p);if(m<=_)continue;let v=(m-_)*g*.5*s*(1-i[f]);e[f]=p-v,e[h]+=v,u[h]+=v}}}}var bn={GrassClump:0,FlowerDrift:1,Shrub:2,Boulder:3,Pine:4,Maple:5},xn=.7071067811865476,Sn=1.25,Cn=.03;function wn(e,t,n,r){let i=Math.floor((n+t*.5)/e.cell),a=Math.floor((r+t*.5)/e.cell);return i<0||a<0||i>=e.res||a>=e.res?!1:e.data[a*e.res+i]===1}function Tn(t,n={}){let r=performance.now(),i={},a=r,o=e=>{let t=performance.now();i[e]=Math.round((t-a)*10)/10,a=t},s=n.size??384,c=n.spacing??.25,l=n.erosion??1,u=n.vegetation??1,d=Math.round(s/c)+1,f=Math.max(1,Math.round(.5/c));for(;f>1&&(d-1)%f!=0;)f--;let p=(d-1)/f+1,m=c*f,h=s/384,g=h<1?h:1,_=s*.5,v=gt(t),y=vt(v.u32()),b=vt(v.u32()),x=vt(v.u32()),S=vt(v.u32()),C=vt(v.u32()),w=vt(v.u32()),T=(e,t,n)=>(e(t,n)+e(-t,-n))*xn,E=(e,t,n,r)=>(Tt(e,t,n,r)+Tt(e,-t,-n,r))*xn,D={x:-118,z:-118,ox:-.7071067811865476,oz:-.7071067811865476,r:40,h:9,w:3.2,wob:5,und:.3},O={x:-124,z:-36,ox:-1,oz:0,r:35,h:4.5,w:2.4,wob:4,und:.3},k=[O,D,{x:-30,z:-12,ox:0,oz:0,r:15,h:7.5,w:2.6,wob:6,und:1.2},{x:-80,z:24,ox:0,oz:0,r:9,h:5.5,w:2.2,wob:4,und:1},{x:-6,z:-92,ox:0,oz:0,r:10,h:6,w:2.2,wob:4,und:1},{x:72,z:-112,ox:0,oz:0,r:8,h:5,w:2,wob:3.5,und:.9}],A=(e,t)=>{let n=1/Math.sqrt(e*e+t*t);return[e*n,t*n]},[j,M]=A(O.x-D.x,O.z-D.z),[N,P]=A(1,.32),F=[{ax:D.x+j*31,az:D.z+M*31,bx:D.x+j*52,bz:D.z+M*52,ha:D.h,hb:O.h,hw:6.5},{ax:O.x+N*27,az:O.z+P*27,bx:O.x+N*55,bz:O.z+P*55,ha:O.h,hb:.3,hw:9.5}],I=[[`main`,D.x-4,D.z-4,-.7071067811865476,-.7071067811865476],[`natural`,O.x+2,O.z+2,-1,0],[`third`,-36,-130,0,-1],[`pocket`,-126,80,-1,0],[`mid`,34,-56,.35,-.94]],L=I.filter(e=>e[0]!==`main`&&e[0]!==`natural`),R=e=>15*(y(e/75+9.1,3.7)-y(-e/75+9.1,3.7))+5*(b(e/24+2.3,7.9)-b(-e/24+2.3,7.9)),[z,B]=[F[0],F[1]],ee=[[D.x-4,D.z-4,z.ax,z.az,z.bx,z.bz,O.x+4,O.z+2,B.ax,B.az,B.bx+4,B.bz+1,-50,-31,-19,-35,0,0],[B.bx+4,B.bz+1,-57,-60,-45,-100,-36,-126],[B.bx+4,B.bz+1,-97,18,-117,54,-126,78],[-19,-35,10,-53,34,-56]],te=[];for(let e of ee)for(let t=0;t+3<e.length;t+=2)te.push(e[t],e[t+1],e[t+2],e[t+3]);let ne=(e,t)=>{let n=1e9;for(let r=0;r<te.length;r+=4){let i=te[r],a=te[r+1],o=te[r+2]-i,s=te[r+3]-a,c=((e-i)*o+(t-a)*s)/(o*o+s*s);c=c<0?0:c>1?1:c;let l=e-i-o*c,u=t-a-s*c,d=l*l+u*u;d<n&&(n=d)}return Math.sqrt(n)},re=tn(v.u32(),64),ie=new Float64Array(3),V=p*p,H=new Float32Array(V),U=new Float32Array(V),ae=new Float32Array(V),oe=new Float32Array(V),se=new Float32Array(V),ce=(e,t)=>1.8*E(y,e/105,t/105,3)+.34*E(b,e/26,t/26,2),le=e=>{let t=R(e);return ce((e+t)*xn,(t-e)*xn)-1.3-.5},ue=e=>2.7+.8*(b(e/17+3.3,5.1)+b(-e/17+3.3,5.1)),de=e=>W(.12,.42,(b(e/13+8.8,2.2)+b(-e/13+8.8,2.2))*xn),fe=new Float32Array(V),pe=new Float32Array(V),me=new Float32Array(V),he=1/h;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*he;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*he,i=e*p+n,a=1.8*E(y,r/105,t/105,3)+.34*E(b,r/26,t/26,2),o=(r-t)*xn,c=(r+t)*xn-R(o),l=Math.abs(c);oe[i]=l,a-=1.3*(1-W(3,40,l));let u=0,d=0,f=99;for(let e=0;e<L.length;e++){let n=L[e];for(let e=1;e>=-1;e-=2){let i=r*e-n[1],o=t*e-n[2],s=i*i+o*o;if(s>784)continue;let c=1-W(13,27,Math.sqrt(s));a=ln(a,.35,c*.7),c*.7>u&&(u=c*.7)}}if(l<14){let e=le(o),n=ue(o),s=de(o),u=l+.55*T(x,r/3.1+7,t/3.1+2);a=ln(a,e+.42+.2*T(x,r/6.5,t/6.5),(1-W(n+1,n+7.5,l))*.85);let d=(c-.45*n*(b(o/21+4.2,1.7)-b(-o/21+4.2,1.7))*1.6)/n,f=.55+.5*(1-(d*d>1?1:d*d)),p=W(.05,.5,T(x,r/5.3+31,t/5.3+13))*W(.25,.9,d*d);f-=.55*p,f=ln(f,.16+.12*T(x,r/1.9,t/1.9),s*.85);let m=1-W(n-.1,n+.75,u);a=ln(a,e-f,m),se[i]=m}if(l<13){let e=o>=0?1:-1;re(r*e/4.2+300,t*e/4.2+300,ie);let n=.26*(1-W(3,13,l))*(.75+.25*W(.5,3.5,l));if(ie[2]<n){let e=ie[2]/n,t=.11+.36*e*e,r=ie[0]/t;if(r<1){let e=Math.sqrt(1-r*r);a+=(.45+1.9*t)*e,H[i]=W(0,.35,e),u=1}}}for(let e=0;e<k.length;e++){let n=k[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=i-n.x,c=o-n.z,l=s*n.ox+c*n.oz;l=l<0?0:l>70?70:l,s-=n.ox*l,c-=n.oz*l;let d=s*s+c*c,f=n.r+n.wob+n.w+1;if(d>f*f)continue;let p=Math.sqrt(d)-n.r+n.wob*Tt(S,i/21+n.x,o/21+n.z,2),m=W(n.w,-n.w,p);m=m*(2-m)*.6+m*.4;let h=n.h+n.und*Tt(b,i/17+7.7,o/17+3.1,2);if(a=ln(a,h,m),n.und<.5){let e=W(2,-6,p)*.55;e>u&&(u=e)}}}for(let e=0;e<F.length;e++){let n=F[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=n.bx-n.ax,c=n.bz-n.az,l=Math.sqrt(s*s+c*c);s/=l,c/=l;let d=(i-n.ax)*s+(o-n.az)*c;if(d<-8||d>l+8)continue;let f=Math.abs((i-n.ax)*-c+(o-n.az)*s),p=1.2*S(i/9+4.4,o/9+1.3);if(f>n.hw+6)continue;let m=(1-W(n.hw-1+p,n.hw+4.5+p,f))*W(-7,-1,d)*(1-W(l+1,l+7,d)),h=cn(d/l),g=ln(n.ha,n.hb,ln(h,h*h*(3-2*h),.35));a=ln(a,g,m),m>u&&(u=m)}}{let e=2.3*(b(r/23+5.5,t/23+1.5)-b(-r/23+5.5,-t/23+1.5)),n=2.3*(b(r/23+9.5,t/23+7.5)-b(-r/23+9.5,-t/23+7.5)),i=Math.min(ne(r+e,t+n),ne(-r-e,-t-n));if(f=i,i<8){let e=.9*x(r/4.1+20,t/4.1)+.5*x(r/1.3,t/1.3+20),n=.55+.45*W(-.1,.35,b(r/6+3,t/6+8)),o=i+.5*e-.95*n;o<0&&(o=-o*(.4+.6*n)),d=(1-W(.3,1.05,o))*(.8+.2*W(-.4,.2,b(r/9,t/9))),a-=.1*(1-W(.5,3,i))}}let m=r*r,h=t*t,_=m*m,v=h*h,w=Math.sqrt(Math.sqrt(Math.sqrt(_*_+v*v)))-161+15*E(S,r/47,t/47,3);if(w>-1){let e=W(4.5,19,l),n=W(-1,15,w),i=cn(w/34),o=(Et(C,r/52,t/52,4)+Et(C,-r/52,-t/52,4))*.5;a+=(12.5*n+i*(7+24*o)+n*1.6*E(b,r/13,t/13,2))*e}U[i]=a*g,ae[i]=u,fe[i]=d,pe[i]=f,me[i]=.5*y(r/37+1.1,t/37+8.2)+.12*x(r/6,t/6)}}o(`layout`);let ge={eroded:new Float32Array(V),deposited:new Float32Array(V),flow:new Float32Array(V),talus:new Float32Array(V)},_e=(e,t)=>{let n=t*.42+me[e];return n-=Math.floor(n),.72+1.5*W(.3,.7,n<.5?n*2:2-n*2)},ve=U.slice();if(l>0){let e=gt(t^5352254);yn(U,p,m,_e,ae,ge,5);let n={..._n};n.droplets=Math.round(_n.droplets*(V/591361)*l),vn(U,p,m,ae,ge,e,n),o(`hydraulic`),yn(U,p,m,_e,ae,ge,10),o(`thermal`)}for(let e=0;e<V;e++){let t=H[e]>se[e]*.9?H[e]:se[e]*.9;t>0&&(U[e]=ln(U[e],ve[e],t))}let ye=e=>{let t=e.length;for(let n=0,r=t-1;n<r;n++,r--){let t=(e[n]+e[r])*.5;e[n]=t,e[r]=t}};ye(U),ye(H),ye(se),ye(pe),ye(ge.flow),ye(ge.deposited),ye(ge.talus),ye(ge.eroded);{let e=new Float32Array(V);for(let t=0;t<2;t++){e.set(U);for(let t=1;t<p-1;t++)for(let n=1;n<p-1;n++){let r=t*p+n,i=e[r+1]-e[r-1],a=e[r+p]-e[r-p],o=(1-W(.12,.45,Math.sqrt(i*i+a*a)/(2*m)))*.7*(1-se[r]);if(o<=0)continue;let s=(e[r-1]+e[r+1]+e[r-p]+e[r+p])*.25;U[r]=ln(e[r],s,o)}}}o(`symmetrize`);let be=new Float32Array(V),xe=new Float32Array(V);for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=e*p+t,r=t>0?n-1:n,i=t<p-1?n+1:n,a=e>0?n-p:n,o=e<p-1?n+p:n,s=(U[i]-U[r])/((i-r)*m||m),c=(U[o]-U[a])/((o-a)/p*m||m);be[n]=Math.sqrt(s*s+c*c);let l=t>=3?n-3:n,u=t<p-3?n+3:n,d=e>=3?n-3*p:n,f=e<p-3?n+3*p:n;xe[n]=(U[l]+U[u]+U[d]+U[f])*.25-U[n]}let Se=1e-6;for(let e=0;e<V;e++)ge.flow[e]>Se&&(Se=ge.flow[e]);let Ce={res:p,grass:new Uint8Array(V),soil:new Uint8Array(V),rock:new Uint8Array(V),scree:new Uint8Array(V),wet:new Uint8Array(V),ao:new Uint8Array(V),cavity:new Uint8Array(V),flow:new Uint8Array(V),track:new Uint8Array(V),flower:new Uint8Array(V),grassLong:new Uint8Array(V),dry:new Uint8Array(V),flowerHue:new Uint8Array(V),clover:new Uint8Array(V)},we=e=>(e=e*255+.5)<0?0:e>255?255:e|0;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*he;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*he,i=e*p+n,a=be[i],o=U[i]/g,c=T(x,r/7.3,t/7.3),l=E(b,r/31,t/31,3),u=T(x,r/2.9+40,t/2.9),d=Math.sqrt(ge.flow[i]/Se),f=ge.talus[i],m=ge.deposited[i],h=W(.62,.98,a+.14*c+.06*u);h=Math.max(h,W(19,30,o+5*l)*.85),h=Math.max(h,W(.25,.9,ge.eroded[i]*2.2)*W(.3,.6,a)*.8),h=Math.max(h,H[i]);let _=oe[i],v=1-W(7,10,_);h=ln(h,H[i],v);let S=Math.max(W(.36,.6,a+.1*u)*(.35+.65*W(.02,.35,f)),W(.15,.9,f)*.9);S=Math.max(S,W(.25,1,m*2)*W(.12,.3,a)*.7),S*=(1-h)*(1-.85*v);let C=1-W(1.3,5.2,_+1.5*c);C=Math.max(C,W(.3,.75,d)*(1-W(.1,.4,a))*.8),C*=1-W(8,13,o);let D=(1-W(2.4,6,_+2.5*c))*.9,O=cn(1-pe[i]/4)*(1-h),k=W(.4,.56,T(x,r/2.6+9,t/2.6+4))*W(.2,.5,l+.3*c);D=Math.max(D,k*.6),D=Math.max(D,W(.22,.4,a)*.6),D=Math.max(D,W(.12,.55,m)*.5),D=Math.max(D,W(14,22,o+4*l)*.7),D*=(1-h)*(1-S)*(1-C);let A=cn((1-h)*(1-S)*(1-C)-D);Ce.rock[i]=we(h),Ce.scree[i]=we(S),Ce.wet[i]=we(C),Ce.soil[i]=we(D),Ce.grass[i]=we(A),Ce.track[i]=we(O);{let e=1-W(4,22,_),n=E(y,r/61+17,t/61+5,3),a=cn(W(-.12,.3,n+.45*E(b,r/23+41,t/23+9,2))*.85+.5*e+.9*W(128,86,xe[i]*300+128)-.7*W(.3,.9,1-pe[i]/6)),o=cn(W(.02,.4,E(b,r/39+70,t/39+23,3)-.3*n)*(1-.75*a)*(1-e));Ce.grassLong[i]=we(a),Ce.dry[i]=we(o),Ce.clover[i]=we(W(.3,.5,T(x,r/9.5+3,t/9.5+77))*(1-o)*(1-.6*a)),Ce.flowerHue[i]=we(.5+.9*E(w,r/44+3.3,t/44+8.1,2))}{let e=W(-.08,.36,Tt(w,r/21+11,t/21+4,2))*W(-.3,.25,w(r/5.5+60,t/5.5+13));Ce.flower[i]=we(e*W(.7,.95,A)*(1-W(.02,.2,fe[i])))}Ce.cavity[i]=we(.5-xe[i]*1.4),Ce.flow[i]=we(d)}}o(`masks`);{let e=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],t=[1,2,4,6,9,13,18,25,34,46],n=Ce.ao;for(let r=0;r<p;r++)for(let i=0;i<p;i++){let a=r*p+i,o=U[a],s=0;for(let n=0;n<8;n++){let a=e[n][0],c=e[n][1],l=(n<4?1:Math.SQRT2)*m,u=0;for(let e=0;e<t.length;e++){let n=i+a*t[e],s=r+c*t[e];if(n<0||s<0||n>=p||s>=p)break;let d=(U[s*p+n]-o)/(t[e]*l);d>u&&(u=d)}s+=u*u/(1+u*u)}n[a]=we(1-s/8)}}o(`ao`);let Te=new Float32Array(d*d);{let e=new Int32Array(d),t=new Float32Array(d*4);for(let n=0;n<d;n++){let r=n/f,i=Math.min(p-2,Math.floor(r)),a=r-i;e[n]=i,t[n*4]=((-a+2)*a-1)*a*.5,t[n*4+1]=((3*a-5)*a*a+2)*.5,t[n*4+2]=((-3*a+4)*a+1)*a*.5,t[n*4+3]=(a-1)*a*a*.5}let n=new Float32Array(p*d);for(let r=0;r<p;r++){let i=r*p;for(let a=0;a<d;a++){let o=e[a],s=a*4,c=U[i+(o>0?o-1:0)],l=U[i+o],u=U[i+o+1],f=U[i+(o+2<p?o+2:p-1)];n[r*d+a]=c*t[s]+l*t[s+1]+u*t[s+2]+f*t[s+3]}}for(let r=0;r<d;r++){let i=e[r],a=r*4,o=(i>0?i-1:0)*d,c=i*d,l=(i+1)*d,u=(i+2<p?i+2:p-1)*d,m=t[a],_=t[a+1],v=t[a+2],y=t[a+3],b=(r/(d-1)-.5)*s*he,S=Math.min(p-1,Math.round(r/f))*p;for(let e=0;e<d;e++){let t=(e/(d-1)-.5)*s*he,i=S+Math.min(p-1,Math.round(e/f)),a=Ce.rock[i]/255,w=Ce.scree[i]/255,T=ae[i],E=(.035+.2*a+.07*w)*(1-.8*T)*(x(t/2.3,b/2.3)*.65+x(t/.9+31,b/.9+17)*.35);a>.02&&(E+=a*(1-T)*.3*(Et(C,t/7.5+3,b/7.5+9,3)-.45));let D=n[o+e]*m+n[c+e]*_+n[l+e]*v+n[u+e]*y+E*g;if(a>.05&&T<.5){let e=Cn*Math.abs(t+b)*xn*h,n=(D+e)/Sn,r=Math.floor(n),i=r%5;i<0&&(i+=5);let o=i===1||i===4?r-1:r,s=i===2?1:2,c=(o+s*W(.38,.62,(n-o)/s+.3*x(t/8.5+13,b/8.5+o*1.7)))*Sn-e;D=ln(D,c,a*.6)}Te[r*d+e]=D}}ye(Te)}let Ee={size:s,res:d,heights:Te};o(`upsample`);let et=Math.round(+s),tt=new Uint8Array(et*et);{let e=1/m;for(let t=0;t<et;t++)for(let n=0;n<et;n++){let r=(-_+(n+.5)*1)*he,i=(-_+(t+.5)*1)*he,a=r*r,o=i*i,s=a*a,c=o*o;if(Math.sqrt(Math.sqrt(Math.sqrt(s*s+c*c)))>176)continue;let l=Math.floor(n*e),u=Math.floor(t*e),d=Math.min(p-1,Math.ceil((n+1)*e)),f=Math.min(p-1,Math.ceil((t+1)*e)),m=0;for(let e=u;e<=f;e++)for(let t=l;t<=d;t++){let n=e*p+t,r=oe[n]<6.5&&H[n]<.2?be[n]*.3:be[n];r>m&&(m=r)}m<.52&&(tt[t*et+n]=1)}let t=et*et;for(let e=0,n=t-1;e<n;e++,n--){let t=tt[e]&tt[n];tt[e]=t,tt[n]=t}}let nt=new Uint8Array(et*et);{let e=Math.floor((I[0][1]*h+_)/1),t=Math.floor((I[0][2]*h+_)/1),n=new Int32Array(et*et),r=0,i=t*et+e;for(tt[i]&&(n[r++]=i,nt[i]=1);r>0;){let e=n[--r],t=e%et,i=(e-t)/et;t>0&&tt[e-1]&&!nt[e-1]&&(nt[e-1]=1,n[r++]=e-1),t<et-1&&tt[e+1]&&!nt[e+1]&&(nt[e+1]=1,n[r++]=e+1),i>0&&tt[e-et]&&!nt[e-et]&&(nt[e-et]=1,n[r++]=e-et),i<et-1&&tt[e+et]&&!nt[e+et]&&(nt[e+et]=1,n[r++]=e+et)}}let rt={res:et,cell:1,data:nt};o(`walk`);let it=[],at=[],ot=[],st=.9702957262759965,ct=.24192189559966773;for(let t=1;t>=-1;t-=2){let n=t===1?0:1;for(let r of I){let i=r[1]*h*t,a=r[2]*h*t,o=it.length;it.push({kind:r[0],team:n,x:i,y:e(Ee,i,a),z:a}),r[0]===`main`&&ot.push({team:n,x:i,y:e(Ee,i,a),z:a});let s=1/Math.sqrt(r[3]*r[3]+r[4]*r[4]),c=r[3]*s*t,l=r[4]*s*t,u=.992546151641322,d=.12186934340514748,f=c,p=l;for(let e=0;e<7;e++){let e=f*u+p*d,t=-f*d+p*u;f=e,p=t}let m=12.5*h;for(let t=0;t<8;t++){let n=m+(t&1?1.4*h:0),r=i+f*n,s=a+p*n;at.push({kind:`crystal`,base:o,x:r,y:e(Ee,r,s),z:s});let c=f*st-p*ct,l=f*ct+p*st;f=c,p=l}let g=r[0]===`main`||r[0]===`mid`?2:1;for(let t=0;t<g;t++){let n=t===0?1:-1,r=i+(-l*n*.92+c*.38)*m*1.08,s=a+(c*n*.92+l*.38)*m*1.08;at.push({kind:`flux`,base:o,x:r,y:e(Ee,r,s),z:s})}}}o(`sites`);let lt=function(){let n=gt(t^8298106),r=[],i=[],a=[],o=[],c=(e,t,n)=>{let r=Math.round((t/s+.5)*(p-1)),i=Math.round((n/s+.5)*(p-1));return e[Math.min(p-1,Math.max(0,i))*p+Math.min(p-1,Math.max(0,r))]/255},l=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return be[Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))]},d=(e,t,n)=>{for(let r of it){let i=e-r.x,a=t-r.z;if(i*i+a*a<n*n)return!0}for(let n of at){let r=e-n.x,i=t-n.z;if(r*r+i*i<9)return!0}return!1},f=(t,s,c,l)=>{r.push(t,e(Ee,t,s),s),i.push(c),a.push(n.float()*6.283185307179586),o.push(l)},m=(e,t)=>{let r=Math.floor(s/e);for(let i=0;i<r;i++)for(let a=0;a<r;a++)t(-_+(a+n.float())*e,-_+(i+n.float())*e)};return m(4.2/Math.sqrt(u),(t,r)=>{let i=n.float(),a=n.float();if(wn(rt,s,t,r)||Math.abs(t)>_-3||Math.abs(r)>_-3)return;let o=l(t,r);if(o>.75||c(Ce.rock,t,r)>.45||c(Ce.wet,t,r)>.3)return;let u=e(Ee,t,r)/g,d=Tt(w,t*he/34,r*he/34,2);if(i>cn(.55+d*1.3)*(1-W(20,31,u)))return;let p=u+d*7>12||o>.42;f(t,r,.75+a*.6,p?bn.Pine:bn.Maple)}),m(3/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,20*h))return;let a=c(Ce.scree,e,t);if(c(Ce.rock,e,t)>.4||c(Ce.wet,e,t)>.4||l(e,t)>.8||c(Ce.track,e,t)>.15)return;let o=Math.round((e/s+.5)*(p-1)),u=Math.round((t/s+.5)*(p-1)),m=Math.min(p-1,Math.max(0,u))*p+Math.min(p-1,Math.max(0,o));if(ae[m]>.3)return;let g=wn(rt,s,e,t)?0:.3,_=Tt(w,e*he/19+50,t*he/19,2);r>cn(.05+g+_*.45+a*.25)||f(e,t,.6+i*.8,bn.Shrub)}),m(3.6/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,17*h)||c(Ce.track,e,t)>.1)return;let a=Math.round((e/s+.5)*(p-1)),o=Math.round((t/s+.5)*(p-1)),l=Math.min(p-1,Math.max(0,o))*p+Math.min(p-1,Math.max(0,a));ae[l]>.3&&H[l]<.5||r>cn(c(Ce.scree,e,t)*.55+H[l]*.9+(c(Ce.wet,e,t)>.2?.12:0)+.012)||f(e,t,.35+i*i*1.1,bn.Boulder)}),m(2.2/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();r>c(Ce.flower,e,t)*.9||f(e,t,.6+i*.9,bn.FlowerDrift)}),m(1.5/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float(),a=c(Ce.grass,e,t);if(a<.45)return;let o=Tt(w,e*he/12+20,t*he/12+70,2);r>cn((a-.35)*1.1*(.6+o*.8))||f(e,t,.7+i*.7,bn.GrassClump)}),mt(r,i,a,o),{count:i.length,positions:new Float32Array(r),scales:new Float32Array(i),rotations:new Float32Array(a),species:new Uint8Array(o)}}();o(`vegetation`),i.total=Math.round((performance.now()-r)*10)/10;let ut=1024,dt=s*xn+2,ft=2*dt/1023,pt=new Float32Array(ut*4);for(let e=0;e<ut;e++){let t=(-dt+e*ft)*he;pt[e*4]=R(t)*h,pt[e*4+1]=ue(t)*h,pt[e*4+2]=le(t)*g,pt[e*4+3]=de(t)}return{seed:t,size:s,height:Ee,walk:rt,masks:Ce,starts:ot,bases:it,resources:at,vegetation:lt,stream:{n:ut,sMin:-dt,step:ft,data:pt},timings:i};function mt(n,r,i,a){let o=gt(t^335591),c=et,l=nt,d=l.slice(),f=new Uint8Array(c*c),m=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))},g=[B.bx+4,B.bz+1,-19,-35],v=(e,t)=>{if(e<3||t<3||e>=c-3||t>=c-3)return!1;let n=c-1-e,r=c-1-t;if(Math.abs(n-e)<4&&Math.abs(r-t)<4)return!1;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++){let i=(t+n)*c+e+r;if(f[i]||r>=-2&&r<=2&&n>=-2&&n<=2&&!d[i])return!1}let i=-_+(e+.5)*1,a=-_+(t+.5)*1,o=i*he,s=a*he;if(o*o+s*s<576)return!1;let l=m(i,a);if(pe[l]<7.5||ae[l]>.15||oe[l]<6.5||be[l]>.3||Ce.rock[l]>70||Ce.scree[l]>90)return!1;for(let e of it){let t=i-e.x,n=a-e.z,r=(e.kind===`main`||e.kind===`natural`?46:31)*h;if(t*t+n*n<r*r)return!1}for(let e of at){let t=i-e.x,n=a-e.z;if(t*t+n*n<144*h*h)return!1}return!0},y=(t,s,u,d)=>{for(let p=0;p<2;p++){let m=p?c-1-t:t,h=p?c-1-s:s,g=(o.float()-.5)*.16,v=(o.float()-.5)*.16,y=-_+(m+.5)*1+g,b=-_+(h+.5)*1+v;n.push(y,e(Ee,y,b),b),r.push(u*(.94+.12*o.float())),i.push(o.float()*6.283185307179586),a.push(d),f[h*c+m]=1,l[h*c+m]=0}},b=(e,t)=>{let n=99;for(let r=-16;r<=16;r+=2)for(let i=-16;i<=16;i+=2){let a=e+i,o=t+r;if(a<0||o<0||a>=c||o>=c||d[o*c+a])continue;let s=-_+(a+.5)*1,l=-_+(o+.5)*1;if(oe[m(s,l)]<13)continue;let u=Math.sqrt(i*i+r*r);u<n&&(n=u)}return n},x=15*h/Math.sqrt(u),S=Math.floor(s/x);for(let e=0;e<S;e++)for(let t=0;t<S;t++){let n=o.float(),r=o.float(),i=o.float(),a=o.float(),s=o.float(),l=-_+(t+n)*x,u=-_+(e+r)*x,f=l*he,p=u*he;if(f+p>=0)continue;let h=Math.floor((l+_)/1),S=Math.floor((u+_)/1);if(h<3||S<3||h>=c-3||S>=c-3||!d[S*c+h])continue;let C=m(l,u),T=oe[C],E=1e9;for(let e=0;e<g.length;e+=2){let t=f-g[e],n=p-g[e+1],r=Math.sqrt(t*t+n*n);r<E&&(E=r)}let D=Tt(w,f/40+90,p/40+30,2),O=bn.Maple,k=0,A=1,j=6;T<24?i<.62&&(k=1+Math.floor(a*2.6),A=.95+.3*s,j=6):E<22?i<.85&&(k=1+Math.floor(a*1.8),A=1.05+.3*s,j=5):b(h,S)<15?i<cn(.42+D*.9)&&(O=bn.Pine,k=2+Math.floor(a*3.4),A=.85+.4*s,j=7):i<.16&&(O=a<.6?bn.Maple:bn.Pine,k=1,A=1.3+.25*s);for(let e=0;e<k;e++)for(let t=0;t<4;t++){let n=e===0&&t===0?0:Math.round((o.float()*2-1)*j),r=e===0&&t===0?0:Math.round((o.float()*2-1)*j);if(v(h+n,S+r)){y(h+n,S+r,e===0?A:A*(.7+.25*o.float()),O);break}}}{let e=new Uint8Array(c*c),t=new Int32Array(c*c),n=0,r=Math.floor((I[0][2]*h+_)/1)*c+Math.floor((I[0][1]*h+_)/1);for(l[r]&&(t[n++]=r,e[r]=1);n>0;){let r=t[--n],i=r%c;i>0&&l[r-1]&&!e[r-1]&&(e[r-1]=1,t[n++]=r-1),i<c-1&&l[r+1]&&!e[r+1]&&(e[r+1]=1,t[n++]=r+1),r>=c&&l[r-c]&&!e[r-c]&&(e[r-c]=1,t[n++]=r-c),r<c*(c-1)&&l[r+c]&&!e[r+c]&&(e[r+c]=1,t[n++]=r+c)}for(let t=0;t<c*c;t++)l[t]&&!e[t]&&(l[t]=0)}}}var En={short:[.082,.118,.026],long:[.036,.074,.021],dry:[.185,.165,.052],clover:[.03,.098,.028],thatch:[.075,.058,.028],flowers:[[.8,.78,.7],[.78,.25,.42],[.38,.22,.7]],heightShort:.09,heightLong:.42},er=(e,t,n)=>e+(t-e)*n;function tr(e,t=[0,0,0]){let n=En.flowers,r=e<0?0:e>1?1:e,i=r<.5?n[0]:n[1],a=r<.5?n[1]:n[2],o=(r<.5?r:r-.5)*2;return o=(o-.3)/.4,o=o<0?0:o>1?1:o,t[0]=er(i[0],a[0],o),t[1]=er(i[1],a[1],o),t[2]=er(i[2],a[2],o),t}function nr(e,t,n,r){let i=e.masks,a=i.res,o=(t/e.size+.5)*(a-1),s=(n/e.size+.5)*(a-1);o=o<0?0:o>a-1.001?a-1.001:o,s=s<0?0:s>a-1.001?a-1.001:s;let c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*a+c,p=e=>er(er(e[f],e[f+1],u),er(e[f+a],e[f+a+1],u),d)/255,m=r??{density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0},h=p(i.grassLong),g=p(i.dry)*.75,_=p(i.clover),v=1-p(i.track)*4/1.9;v=v<0?0:v>1?1:v,m.density=p(i.grass)*v,m.height=er(En.heightShort,En.heightLong,h)*(1-.45*g);for(let e=0;e<3;e++)m.tint[e]=er(er(er(En.short[e],En.long[e],h),En.dry[e],g),En.clover[e],_*.5);return m.flowers=p(i.flower)*v,tr(p(i.flowerHue),m.flowerColor),m.clover=_,m}var rr=[1.7,2.6,4.5,3.2,1.4],ir=32;function ar(e,t,n,r=.5){let i=[],a=[],o=t;for(let t=0;t<n;t++)i.push(wt(e+t*7919,Math.min(o,256))),a.push(o),o*=2;let s=0,c=1;for(let e=0;e<n;e++)s+=c,c*=r;return{rasters:i,fr:a,gain:r,norm:s}}var or=new Float64Array(4096),sr=new Float64Array(4096);function cr(e,t,n,r,i,a){let o=n*r;t.fill(0,0,o);let s=1;for(let o=0;o<e.rasters.length;o++){let c=e.fr[o];for(let e=0;e<n;e++)or[e]=i[e]*c;for(let e=0;e<r;e++)sr[e]=a[e]*c;e.rasters[o](t,n,r,or,sr,s),s*=e.gain}let c=e.norm;for(let e=0;e<o;e++)t[e]=t[e]/c}function lr(e,t,n,r,i,a,o,s=0,c=0){if(t.fill(0,0,n*r),s===0&&c===0){for(let e=0;e<n;e++)or[e]=i[e]*o;for(let e=0;e<r;e++)sr[e]=a[e]*o}else{for(let e=0;e<n;e++)or[e]=i[e]*o+s;for(let e=0;e<r;e++)sr[e]=a[e]*o+c}e(t,n,r,or,sr,1)}function ur(e,t,n,r,i,a,o,s,c){for(let e=0;e<i;e++)or[e]=o[e]*c;for(let e=0;e<a;e++)sr[e]=s[e]*c;e(t,n,r,i,a,or,sr)}function dr(e,t,n,r){for(let i=0;i<n;i++){let a=(i+n-1)%n*n,o=(i+1)%n*n,s=i*n;for(let i=0;i<n;i++){let c=(i+n-1)%n,l=(t[s+(i+1)%n]-t[s+c])*r,u=(t[o+i]-t[a+i])*r,d=1/Math.sqrt(l*l+u*u+1);l*=-d,u*=-d;let f=(s+i)*4;e[f]=Math.max(0,Math.min(255,Math.round(l*127.5+127.5))),e[f+1]=Math.max(0,Math.min(255,Math.round(u*127.5+127.5)))}}}var fr=e=>e<=0?0:e>=1?255:Math.round(e*255);function pr(e,t=1024){let n=performance.now(),r={},i=n,a=e=>{let t=performance.now();r[e]=Math.round(t-i),i=t},o=t,s=o*o,c=gt(e^0xde7a11),l=[],u=new Float32Array(s),d=new Float32Array(s),f=new Float64Array(3),p=new Float64Array(3),m=[];for(let e=0;e<12;e++)m.push(new Float64Array(o*ir));let h=new Float64Array(o),g=new Float64Array(ir),_=new Float64Array(o),v=new Float64Array(ir);for(let e=0;e<o;e++)h[e]=e/o;let y=(e,t)=>{for(let n=0;n<e;n+=ir){let r=Math.min(ir,e-n);for(let t=0;t<r;t++)g[t]=(n+t)/e;t(n,r)}};{let e=new Uint8Array(s*4),t=ar(c.u32(),16,4),n=ar(c.u32(),128,2);y(o,(e,r)=>{cr(t,m[0],o,r,h,g),cr(n,m[1],o,r,h,g);for(let t=0,n=e*o;t<r*o;t++,n++)u[n]=.12+.1*m[0][t]+.05*m[1][t],d[n]=0});let r=o/1024,i=o/21,f=(e,t,n,i,a,s,c,l,f)=>{let p=Math.ceil(a/.8);for(let m=0;m<=p;m++){let h=m/p,g=e+n*a*h-i*c*a*h*h,_=t+i*a*h+n*c*a*h*h,v=s*(1-.9*h*h*h)*(.55+.45*Math.min(1,h*6))+.4*r,y=f+(1-f)*(h*(2-h)),b=Math.ceil(v),x=Math.round(g),S=Math.round(_),C=v*v;for(let e=-b;e<=b;e++){let t=S+e-_,n=t*t;if(n/C>=1)continue;let r=((S+e)%o+o)%o*o;for(let e=-b;e<=b;e++){let t=x+e-g,i=(t*t+n)/C;if(i>=1)continue;let a=y*(1-i*.55),s=x+e;(s<0||s>=o)&&(s=(s%o+o)%o);let c=r+s;a>u[c]&&(u[c]=a,d[c]=l)}}}};for(let e=0;e<21;e++)for(let t=0;t<21;t++){let n=(t+c.float())*i,a=(e+c.float())*i,o=c.float(),s=11+c.int(8),l=.3+.5*c.float(),u=0,d=0,p=2;for(;p>1||p<.05;)u=c.range(-1,1),d=c.range(-1,1),p=u*u+d*d;p=1/Math.sqrt(p),u*=p,d*=p;for(let e=0;e<s;e++){let t=u*-.7373688780783197-d*.6754902942615238,i=u*.6754902942615238+d*-.7373688780783197;u=t,d=i;let p=u+c.range(-.3,.3),m=d+c.range(-.3,.3),h=1/Math.sqrt(p*p+m*m+1e-6),g=e<s*.45,_=(g?16+22*c.float():34+46*c.float()*(.6+.7*o))*r,v=Math.min(1,Math.max(.12,l+c.range(-.2,.2)+(g?.12:0)));f(n+c.range(-4,4)*r,a+c.range(-4,4)*r,p*h,m*h,_,(3.6+2.4*c.float())*r,c.range(-.5,.5),v,g?.55:.28+.2*c.float())}}dr(e,u,o,5.5/r);for(let t=0;t<s;t++)e[t*4+2]=fr(u[t]),e[t*4+3]=fr(d[t]);l.push(e),a(`grass`)}{let e=new Uint8Array(s*4),t=ar(c.u32(),6,6,.55),n=ar(c.u32(),96,3,.6),r=sn(c.u32(),22),i=sn(c.u32(),70);y(o,(e,a)=>{cr(t,m[0],o,a,h,g),cr(n,m[1],o,a,h,g),ur(r,m[2],m[3],m[4],o,a,h,g,22),ur(i,m[5],m[6],m[7],o,a,h,g,70);for(let t=0,n=e*o;t<a*o;t++,n++){let e=.42+.3*m[0][t]+.07*m[1][t],r=0,i=m[4][t];if(i<.15){let n=.16+i*1.7,a=m[2][t]/n;if(a<1){let t=Math.sqrt(1-a*a);e=Math.max(e,e*.5+.25+.42*t),r=Math.max(r,W(0,.25,t))}}let a=m[7][t];if(a<.28){let n=.2+a*.9,i=m[5][t]/n;if(i<1){let t=Math.sqrt(1-i*i);e+=.12*t,r=Math.max(r,.6*W(0,.3,t))}}u[n]=e,d[n]=r}}),dr(e,u,o,6*o/1024);for(let t=0;t<s;t++)e[t*4+2]=fr(u[t]),e[t*4+3]=fr(d[t]);l.push(e),a(`soil`)}{let e=new Uint8Array(s*4),t=ar(c.u32(),3,6,.55),n=ar(c.u32(),5,3),r=ar(c.u32(),64,3,.6),i=[],b=[4,8,16,32,64];for(let e of b)i.push(wt(c.u32(),e));let x=tn(c.u32(),5),S=tn(c.u32(),13);for(let e=0;e<o;e++)_[e]=h[e]+.31;let C=new Float64Array(o),w=new Float64Array(ir);for(let e=0;e<o;e++)C[e]=h[e]+.11;y(o,(e,a)=>{for(let e=0;e<a;e++)v[e]=g[e]+.67,w[e]=g[e]+.37;cr(t,m[0],o,a,h,g),cr(t,m[1],o,a,_,v),cr(n,m[2],o,a,h,g),cr(n,m[3],a,o,w,C),cr(r,m[4],o,a,h,g);for(let e=0;e<5;e++)lr(i[e],m[5+e],o,a,h,g,b[e]);for(let t=0;t<a;t++){let n=g[t];for(let r=0;r<o;r++){let i=t*o+r,s=(e+t)*o+r,c=h[r],l=0,g=1,_=0,v=1;for(let e=0;e<5;e++){let t=m[5+e][i];t=1-Math.abs(t),t*=t,l+=g*t*v,_+=g,v=t,g*=.5}l/=_;let y=m[2][i]*.05,b=m[3][r*a+t]*.05;x((c+y)*5,(n+b)*5,f),S((c-b)*13,(n+y)*13,p);let C=1-W(0,.05,f[1]-f[0]),w=1-W(0,.06,p[1]-p[0]),T=f[2]*.12*W(0,.14,f[1]-f[0]),E=W(-.05,.25,m[1][i]),D=C*(.25+.75*E),O=w*(1-E)*.6,k=.3+.24*m[0][i]+.4*l+T*1.4+.06*m[4][i]-.16*D-.07*O;u[s]=k,d[s]=Math.max(D,O*.6)}}}),dr(e,u,o,7*o/1024);for(let t=0;t<s;t++)e[t*4+2]=fr(u[t]),e[t*4+3]=fr(d[t]);l.push(e),a(`rock`)}{let e=new Uint8Array(s*4),t=sn(c.u32(),11),n=sn(c.u32(),34),r=sn(c.u32(),90),i=ar(c.u32(),4,4),f=ar(c.u32(),48,3,.6),p=ar(c.u32(),5,3);y(o,(e,a)=>{ur(t,m[0],m[1],m[2],o,a,h,g,11),ur(n,m[3],m[4],m[5],o,a,h,g,34),ur(r,m[6],m[7],m[8],o,a,h,g,90),cr(i,m[9],o,a,h,g),cr(f,m[10],o,a,h,g),cr(p,m[11],o,a,h,g);for(let t=0,n=e*o;t<a*o;t++,n++){let e=W(-.05,.25,m[11][t]),r=W(.02,.3,m[1][t]-m[0][t])*(.55+.45*m[2][t])*e,i=m[2][t],a=W(.03,.34,m[4][t]-m[3][t])*(.28+.3*m[5][t]);a>r&&(r=a,i=m[5][t]);let o=W(.03,.4,m[7][t]-m[6][t])*(.1+.12*m[8][t]);o>r&&(r=o,i=m[8][t]*.6+.2),u[n]=r+.08*m[9][t]+.035*m[10][t]*W(.1,.3,r),d[n]=i}}),dr(e,u,o,7*o/1024);for(let t=0;t<s;t++)e[t*4+2]=fr(u[t]),e[t*4+3]=fr(d[t]);l.push(e),a(`scree`)}{let e=new Uint8Array(s*4),t=[],n=[64,128,256];for(let e of n)t.push(vt(c.u32(),e));let r=wt(c.u32(),4),i=ar(c.u32(),4,6,.55),f=sn(c.u32(),96),p=new Float32Array(s);y(o,(e,a)=>{lr(r,m[0],o,a,h,g,4),lr(r,m[1],o,a,h,g,4,1.7,2.2),cr(i,m[2],o,a,h,g),ur(f,m[3],m[4],m[5],o,a,h,g,96);for(let r=0;r<a;r++){let i=g[r],a=0,s=0;for(let e=0;e<3;e++)a+=t[e](.5+e*3.1,i*n[e])/(1+e),s+=t[e](17.5+e*3.1,i*n[e])/(1+e);for(let t=0;t<o;t++){let n=r*o+t,i=(e+r)*o+t,c=.5+.9*m[0][n],l=c<0?0:c>1?1:c,f=(a*(1-l)+s*l)*(.8+.2*m[1][n]),h=m[5][n]<.1?1-W(.05,.2,m[3][n]):0;u[i]=.5+.16*f-.35*h,p[i]=h,d[i]=.5+.5*m[2][n]}}});for(let e=0;e<o/1024*170*(o/1024);e++){let e=0,t=0,n=2;for(;n>1||n<.05;)e=c.range(-1,1),t=c.range(-1,1),n=e*e+t*t;n=1/Math.sqrt(n),e*=n,t*=n;let r=40+c.float()*c.float()*520,i=.1+.3*c.float(),a=c.float()*o,s=c.float()*o,l=.6+c.float()*.7;for(let n=0;n<r;n+=.5){let c=a+e*n,d=s+t*n,f=Math.min(1,n/12,(r-n)/12),m=Math.floor(c),h=Math.floor(d);for(let e=-1;e<=2;e++)for(let t=-1;t<=2;t++){let n=m+t-c,r=h+e-d,a=Math.sqrt(n*n+r*r)/l;if(a>=1)continue;let s=((m+t)%o+o)%o,g=((h+e)%o+o)%o*o+s,_=i*f*(1-a);_>p[g]&&(u[g]-=_-p[g]>0?(_-p[g])*.5:0,p[g]=_)}}}dr(e,u,o,5*o/1024);for(let t=0;t<s;t++)e[t*4+2]=fr(p[t]),e[t*4+3]=fr(d[t]);l.push(e),a(`metal`)}let b=t>>1,x=new Uint8Array(b*b*4);{let e=ar(c.u32(),4,6,.55),t=ar(c.u32(),6,5,.5),n=ar(c.u32(),6,3),r=tn(c.u32(),10),i=[],a=[3,6,12,24,48];for(let e of a)i.push(wt(c.u32(),e));let o=new Float64Array(b),s=new Float64Array(ir);for(let e=0;e<b;e++)o[e]=e/b;y(b,(c,l)=>{for(let e=0;e<l;e++)s[e]=g[e]+.5;cr(e,m[0],b,l,o,g),cr(t,m[1],b,l,o,g),cr(n,m[2],b,l,o,g),cr(n,m[3],l,b,s,o);for(let e=0;e<5;e++)lr(i[e],m[4+e],b,l,o,g,a[e]);for(let e=0;e<l;e++){let t=g[e];for(let n=0;n<b;n++){let i=e*b+n,a=((c+e)*b+n)*4,s=o[n];x[a]=fr(.5+.62*m[0][i]),x[a+1]=fr(.5+.62*m[1][i]),r((s+.04*m[2][i])*10,(t+.04*m[3][n*l+e])*10,f),x[a+2]=fr(W(0,.22,f[1]-f[0]));let u=0,d=1,p=0;for(let e=0;e<5;e++){let t=m[4+e][i];t=1-Math.abs(t),u+=d*t*t,p+=d,d*=.5}x[a+3]=fr(u/p)}}})}return a(`noise`),{size:o,layers:l,noiseSize:b,noise:x,ms:performance.now()-n,timings:r}}function mr(e,t){let n=[e],r=t,i=e;for(;r>1;){let e=r>>1,t=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=(n*2*r+a*2)*4,s=o+4,c=o+r*4,l=c+4,u=(n*e+a)*4;for(let e=0;e<4;e++)t[u+e]=i[o+e]+i[s+e]+i[c+e]+i[l+e]+2>>2}n.push(t),i=t,r=e}return n}var hr=new Float32Array(1),gr=new Uint32Array(hr.buffer);function _r(e){hr[0]=e;let t=gr[0],n=t>>>16&32768,r=(t>>>23&255)-112,i=t&8388607;return r<=0?r<-10?n:(i=(i|8388608)>>1-r,n|i+4096>>13):r>=31?n|31744:(n|r<<10|i>>13)+(i&4096?1:0)}function vr(e,t={}){let n=performance.now(),r=pr(t.detailSeed??e.seed,t.detailSize??1024),i=r.layers.map(e=>mr(e,r.size)),a=mr(r.noise,r.noiseSize),o=performance.now()-n,s=e.height,c=s.res,l=s.size/(c-1),u=new Uint16Array(c*c*4),d=s.heights,f=1/(2*l);for(let e=0;e<c;e++){let t=e>0?e-1:e,n=e<c-1?e+1:e,r=n-t===2?f:f*2;for(let i=0;i<c;i++){let a=i>0?i-1:i,o=i<c-1?i+1:i,s=o-a===2?f:f*2,l=(e*c+i)*4;u[l]=_r((d[e*c+o]-d[e*c+a])*s),u[l+1]=_r((d[n*c+i]-d[t*c+i])*r),u[l+2]=_r(d[e*c+i]),u[l+3]=15360}}let p=e.masks,m=p.res,h=new Uint8Array(m*m*4),g=new Uint8Array(m*m*4),_=new Uint8Array(m*m*4);for(let e=0;e<m*m;e++)h[e*4]=p.flower[e],h[e*4+1]=p.soil[e],h[e*4+2]=p.rock[e],h[e*4+3]=p.scree[e],g[e*4]=p.wet[e],g[e*4+1]=p.ao[e],g[e*4+2]=p.cavity[e],g[e*4+3]=p.track[e],_[e*4]=p.grassLong[e],_[e*4+1]=p.dry[e],_[e*4+2]=p.flowerHue[e],_[e*4+3]=p.clover[e];let v=e.stream,y=new Uint16Array(v.n*4);for(let e=0;e<v.n*4;e++)y[e]=_r(v.data[e]);return{detailSize:r.size,detailMips:i,noiseSize:r.noiseSize,noiseMips:a,heightRes:c,heightSlope:u,maskRes:m,maskA:h,maskB:g,maskC:_,streamN:v.n,stream:y,detailMs:o,ms:performance.now()-n}}function yr(e,t){let n=`@group(${e})`,r=e=>Number.isInteger(e)?e.toFixed(1):String(e),i=e=>`vec3f(${e.map(r).join(`, `)})`;return`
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

const TER_GRASS_SHORT = ${i(En.short)};
const TER_GRASS_LONG = ${i(En.long)};
const TER_GRASS_DRY = ${i(En.dry)};
const TER_CLOVER = ${i(En.clover)};
const TER_THATCH = ${i(En.thatch)};
const TER_FLOWER0 = ${i(En.flowers[0])};
const TER_FLOWER1 = ${i(En.flowers[1])};
const TER_FLOWER2 = ${i(En.flowers[2])};

const TER_AMBER = vec3f(1.0, 0.50, 0.11);
const TER_GAP = ${r(un)};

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
  kind: f32,     // 0 slab, 1 light band, 3 node, 4 forecourt rim, 5 forecourt slab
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
const TER_BLOCK = 16.0;
const TER_BAND = 0.42;
fn terSlabGrid(p: vec2f) -> TerSlab {
  let B = TER_BLOCK; let hb = TER_BAND;
  let bi = floor(p / B); let bp = p - bi * B;
  let lo = bp < vec2f(hb); let hi = bp > vec2f(B - hb);
  let inX = lo.x || hi.x; let inZ = lo.y || hi.y;
  let line = (bi + select(vec2f(0.0), vec2f(1.0), hi)) * B;
  if (inX && inZ) { return terRect(p, line - hb, line + hb, 3.0); }
  let o = bi * B + hb; let L = B - 2.0 * hb;
  if (inX || inZ) {
    // light band: 8 segments between nodes; kept in a frame where x is across the band
    let n = 8.0; let sl = L / n;
    if (inX) {
      let kz = clamp(floor((p.y - o.y) / sl), 0.0, n - 1.0);
      return terRect(p, vec2f(line.x - hb, o.y + kz * sl), vec2f(line.x + hb, o.y + (kz + 1.0) * sl), 1.0);
    }
    let kx = clamp(floor((p.x - o.x) / sl), 0.0, n - 1.0);
    var s = terRect(p, vec2f(o.x + kx * sl, line.y - hb), vec2f(o.x + (kx + 1.0) * sl, line.y + hb), 1.0);
    s.l = s.l.yx; s.hs = s.hs.yx;
    return s;
  }
  var q = p - o;
  let bh = terHash2(vec2i(bi) + vec2i(91, 37));
  let rot = bh.x < 0.5;
  if (rot) { q = q.yx; }
  let rows = 7.0; let rh = L / rows;
  let r = min(floor(q.y / rh), rows - 1.0);
  let W = L / 4.0;
  let rr = terHash2(vec2i(i32(r) + 3, i32(bi.x) * 7 + i32(bi.y) * 13));
  let shift = W * (select(0.0, 0.5, (i32(r) & 1) == 1) + 0.16 * (rr.x - 0.5));
  let c = floor((q.x + shift) / W);
  var x0 = c * W - shift; var x1 = x0 + W;
  let ch = terHash2(vec2i(i32(c) + i32(bi.x) * 31 + 5, i32(r) + i32(bi.y) * 57 + 11));
  if (ch.x < 0.5) { let sp = x0 + W * (0.36 + 0.28 * ch.y); if (q.x < sp) { x1 = sp; } else { x0 = sp; } }
  x0 = max(x0, 0.0); x1 = min(x1, L);
  var mn = vec2f(x0, r * rh); var mx = vec2f(x1, (r + 1.0) * rh);
  if (rot) { mn = mn.yx; mx = mx.yx; }
  var s = terRect(p, o + mn, o + mx, 0.0);
  if (rot) { s.l = s.l.yx; s.hs = s.hs.yx; }
  return s;
}
/** Radial paving around a source: rings of trapezoid slabs inside a lit metal rim. */
fn terForecourt(p: vec2f, src: vec2f, Rm: f32) -> TerSlab {
  let v = p - src; let r = max(length(v), 1e-4);
  let ang = atan2(v.y, v.x) + 3.14159265;
  let rim = 0.46;
  var s: TerSlab;
  var r0: f32; var r1: f32; var n: f32; var off = 0.0;
  let inner = Rm - rim;
  let hub = 1.15;
  if (r < hub) {
    // hub plate under the building: one machined disc with a ground light
    s.kind = 3.0; s.c = src; s.hs = vec2f(hub); s.l = v; s.d = hub - r; s.en = v / r;
    s.h = terHash2(vec2i(i32(src.x * 4.0), i32(src.y * 4.0)));
    return s;
  }
  if (r > inner) { r0 = inner; r1 = Rm; n = floor(6.2832 * Rm / 1.9); s.kind = 4.0; }
  else {
    let rings = max(2.0, floor(inner / 1.75 + 0.5)); let rw = inner / rings;
    let kr = min(floor(r / rw), rings - 1.0);
    r0 = kr * rw; r1 = r0 + rw;
    n = max(6.0, floor(6.2832 * (r0 + r1) * 0.5 / 2.3));
    off = fract(kr * 0.5) * 6.2832 / n + kr * 0.37;
    s.kind = 5.0;
  }
  let da = 6.2832 / n;
  let ka = floor((ang - off) / da);
  let a0 = ka * da + off; let ac = a0 + 0.5 * da;
  let rc = 0.5 * (r0 + r1);
  s.c = src + rc * vec2f(-cos(ac), -sin(ac));
  s.hs = vec2f(0.5 * da * rc, 0.5 * (r1 - r0));
  s.l = vec2f((ang - ac) * r, r - rc);
  let rad = v / r; let tan = vec2f(-rad.y, rad.x);
  let dr = min(r - max(r0, hub), r1 - r); let dt = (0.5 * da - abs(ang - ac)) * r;
  if (dr < dt) { s.d = dr; s.en = rad * sign(s.l.y); } else { s.d = dt; s.en = tan * sign(s.l.x); }
  let kh = ka - n * floor(ka / n);     // same slab either side of the angle wrap
  s.h = terHash2(vec2i(i32(kh) + i32(r0 * 16.0) * 37, i32(src.x * 4.0) + i32(src.y * 4.0) * 113));
  return s;
}

struct TerLayer { albedo: vec3f, rough: f32, metal: f32, emis: vec3f, dn: vec2f, ao: f32, dy: f32, flat: f32 }

/** Shade one paving slab (dark slate or gunmetal), with joints, bevel, inset lights. wet in 0..1. */
fn terShadeSlab(s: TerSlab, p: vec2f, px: f32, wet: f32, team: vec3f, time: f32, pulse: f32) -> TerLayer {
  var o: TerLayer;
  let amber = TER_AMBER * terU.glow;
  let jw = 0.011;
  let joint = 1.0 - terAA(s.d - jw, px);
  let bevel = (1.0 - smoothstep(jw, jw + 0.045, s.d)) * (1.0 - joint);
  // surface texture: cleft slate from the rock layer, brushed streaks for metal parts
  let cleft = terDetail(2, p * 0.55 + s.h * 7.0, ${r(rr[2])}, px);
  let grain = terNoise(p + s.h.yx * 31.0, 5.3, px);
  let speck = terNoise(p * 1.0 + s.h * 3.0, 0.43, px);
  let metalSlab = step(s.h.y, 0.05) * step(s.kind, 0.5);
  let tone = 0.66 + 0.75 * s.h.x * s.h.x + 0.24 * (grain.r - 0.5);
  var alb = vec3f(0.030, 0.033, 0.040) * tone;
  alb = mix(alb, alb * vec3f(1.14, 1.02, 0.88), terSat(grain.g * 1.6 - 0.5));     // faint warm mineral staining
  alb *= 0.86 + 0.28 * speck.g;
  let fleck = terNoise(p * 1.0 + s.h.yx * 9.0, 0.13, px);
  alb += vec3f(0.05, 0.05, 0.055) * smoothstep(0.7, 0.82, fleck.r) * (1.0 - smoothstep(0.002, 0.008, px));   // mica flecks, macro only
  var rough = mix(0.2, 0.5, s.h.x) + 0.16 * (grain.a - 0.5) + 0.1 * (speck.r - 0.5);
  var metal = 0.0;
  var dn = (cleft.rg * 2.0 - 1.0) * 0.07 + (s.h - 0.5) * 0.02;
  var ao = 1.0;
  var emis = vec3f(0.0);
  // gunmetal accent slabs and utility covers
  if (metalSlab > 0.5) {
    let br = terDetail(4, select(p, p.yx, s.h.x < 0.5), ${r(rr[4])}, px);
    alb = vec3f(0.125, 0.12, 0.115) * (0.8 + 0.3 * br.a); metal = 1.0; rough = 0.42 + 0.25 * br.a;
    dn = (br.rg * 2.0 - 1.0) * 0.22;
    // drain slots across the cover
    let pitch = 0.085;
    let sl = abs(fract(s.l.x / pitch + 0.5) - 0.5) * pitch;
    let inset = terAA(min(s.hs.x - abs(s.l.x), s.hs.y - abs(s.l.y)) - 0.16, px);
    let slot = terLine(sl, 0.014, px) * inset * step(s.h.x, 0.5) * step(s.hs.x, 1.4);
    alb *= 1.0 - 0.9 * slot; ao *= 1.0 - 0.7 * slot; rough = mix(rough, 0.8, slot);
  }
  if (s.kind == 1.0) {
    // light band: small square pavers either side of a metal channel with an amber strip
    let across = s.l.x; let along = s.l.y;
    let ch = 0.085;
    let trim = terAA(ch - abs(across), px);
    let sub = abs(fract(along / 0.47 + 0.5) - 0.5) * 0.47;
    let subJ = terLine(sub, 0.006, px) * (1.0 - trim);
    alb *= 0.9;
    alb = mix(alb, vec3f(0.006), subJ * 0.85);
    let br = terDetail(4, vec2f(along, across), ${r(rr[4])}, px);
    alb = mix(alb, vec3f(0.20, 0.19, 0.185) * (0.75 + 0.4 * br.a), trim);
    metal = trim; rough = mix(rough, 0.28 + 0.2 * br.a, trim);
    dn = mix(dn, (br.rg * 2.0 - 1.0) * 0.15, trim);
    let strip = terLine(across, 0.02, px);
    let seg = terAA(0.47 * 0.5 - 0.03 - sub, px);       // strip is segmented like the pavers
    emis = amber * (5.0 + 9.0 * pulse) * strip * (0.35 + 0.65 * seg);
    emis += amber * 0.55 * exp(-abs(across) * 9.0) * (1.0 - strip) * (0.6 + 0.4 * pulse); // glow spilling on the trim
    alb = mix(alb, vec3f(0.02), strip);
  } else if (s.kind == 3.0) {
    // node plate with a recessed ground light
    let br = terDetail(4, p, ${r(rr[4])}, px);
    alb = vec3f(0.19, 0.185, 0.18) * (0.75 + 0.4 * br.a); metal = 1.0; rough = 0.26 + 0.25 * br.a;
    dn = (br.rg * 2.0 - 1.0) * 0.18;
    let r = length(s.l);
    let lens = terAA(0.085 - r, px);
    let ring = terLine(r - 0.27, 0.014, px) * step(s.h.x, 0.34);
    let groove = terLine(r - 0.135, 0.01, px);
    alb *= 1.0 - 0.8 * groove; ao *= 1.0 - 0.5 * groove;
    emis = amber * (16.0 + 10.0 * pulse) * lens + team * 7.0 * ring + amber * 1.3 * exp(-r * 7.0) * (1.0 - lens);
    alb = mix(alb, vec3f(0.02), max(lens, ring));
  } else if (s.kind == 4.0) {
    // forecourt rim: curved gunmetal band with a continuous amber line and sparse team-colour dashes
    let br = terDetail(4, s.l, ${r(rr[4])}, px);
    alb = vec3f(0.18, 0.18, 0.185) * (0.75 + 0.4 * br.a); metal = 1.0; rough = 0.27 + 0.25 * br.a;
    dn = (br.rg * 2.0 - 1.0) * 0.15;
    let strip = terLine(s.l.y - 0.05, 0.022, px);
    let dash = terLine(s.l.y + 0.12, 0.012, px) * terAA(s.hs.x * 0.45 - abs(s.l.x), px) * step(s.h.x, 0.3);
    emis = amber * (6.0 + 9.0 * pulse) * strip + team * 6.0 * dash + amber * 0.5 * exp(-abs(s.l.y - 0.05) * 9.0) * (1.0 - strip);
    alb = mix(alb, vec3f(0.02), max(strip, dash));
  } else if (metalSlab < 0.5) {
    // plain slab: a few carry a small inset corner light or a short guide strip
    if (s.h.y > 0.962) {
      let cp = s.l * sign(s.h.x - 0.5) - (s.hs - vec2f(0.22));
      let r = length(cp);
      let lens = terAA(0.035 - r, px);
      emis = amber * 14.0 * lens * (0.8 + 0.2 * pulse) + amber * 0.9 * exp(-r * 11.0) * (1.0 - lens);
      alb = mix(alb, vec3f(0.02), lens);
    } else if (s.h.y > 0.925 && s.hs.x > 1.2) {
      let strip = terLine(s.l.y + s.hs.y - 0.16, 0.012, px) * terAA(s.hs.x - 0.3 - abs(s.l.x), px);
      emis = amber * (4.0 + 7.0 * pulse) * strip + amber * 0.4 * exp(-abs(s.l.y + s.hs.y - 0.16) * 12.0) * (1.0 - strip) * terSat((s.hs.x - 0.3 - abs(s.l.x)) * 6.0);
      alb = mix(alb, vec3f(0.02), strip);
    }
  }
  // water: rain film on everything, standing water in the hollows of the big noise field
  let pudN = terNoise(p, 7.3, px).g * 0.65 + terNoise(p + 11.0, 2.1, px).r * 0.35;   // world-space, so puddles cross joints
  let pud = smoothstep(0.56, 0.68, pudN + 0.22 * wet) * wet * (1.0 - metal * 0.5);
  rough = mix(rough, rough * 0.32 + 0.02, wet);
  rough = mix(rough, 0.03, pud);
  dn *= 1.0 - 0.85 * pud;
  alb *= 1.0 - 0.3 * wet;
  // restrained wear: dirt gathered along the joints, faint tide marks where rain water dried
  let grime = exp(-s.d * 9.0) * (0.3 + 0.7 * grain.b) * (1.0 - metal * 0.5);
  alb = mix(alb, vec3f(0.017, 0.015, 0.013), grime * 0.5); rough += grime * 0.22;
  let tide = terNoise(p + s.h * 17.0, 3.7, px);
  let ring = (1.0 - smoothstep(0.0, 0.025, abs(tide.g - 0.55))) * (1.0 - smoothstep(0.004, 0.03, px)) * (1.0 - metal);
  alb *= 1.0 + 0.16 * ring; rough += 0.07 * ring;
  // bevel + joint
  dn += s.en * bevel * 0.55;
  alb = mix(alb, vec3f(0.008, 0.008, 0.009), joint);
  rough = mix(rough, 0.6 - 0.45 * wet, joint);
  metal *= 1.0 - joint;
  ao *= 1.0 - 0.55 * joint - 0.12 * bevel;
  emis *= 1.0 - joint;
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
    let T0 = ${r(rr[0])};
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
    let sd = terDetail(1, p, ${r(rr[1])}, px);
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
    let T = ${r(rr[2]*1.6)};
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
    let sy = (y + ${r(Cn)} * abs(sc)) / ${r(Sn)} + (nM.r - 0.5) * 0.22 + (nL.g - 0.5) * 0.5;
    let b0 = floor(sy); let bm5 = b0 - 5.0 * floor(b0 / 5.0);
    let bi = select(b0, b0 - 1.0, bm5 == 1.0 || bm5 == 4.0);
    let bth = select(2.0, 1.0, bm5 == 2.0);
    let bt = (sy - bi) / bth;                                             // 0 at the bed's base, 1 at its top
    let bedM = bth * ${r(Sn)};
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
    let sc = terDetail(3, p, ${r(rr[3])}, px);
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
      let gv = terDetail(3, p + 1.9, ${r(rr[3]*.85)}, px);            // cobbles
      let gs = terDetail(1, p + 4.4, ${r(rr[1])}, px);                   // sand and pebbles between them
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
    // nearest forecourt among the four surrounding cells (exact per-pixel choice, so its outline is smooth)
    let cf = (p + 0.5 * terU.size) / terU.convCell - 0.5;
    let c0 = vec2i(floor(cf));
    var bestD = 1e9; var fSrc = vec2f(0.0); var fR = 0.0;
    for (var i = 0; i < 4; i++) {
      let cc = clamp(c0 + vec2i(i & 1, i >> 1), vec2i(0), vec2i(i32(terU.convRes) - 1));
      let ns = textureLoad(terConvOwner, cc, 0).b;
      if (ns != 255u) {
        let rec = textureLoad(terConvSrc, vec2i(i32(ns) * 2, 0), 0);
        let rm = clamp(rec.z * 0.3, 5.0, 12.0);
        let dd = distance(p, rec.xy) - rm;
        if (dd < bestD) { bestD = dd; fSrc = rec.xy; fR = rm; }
      }
    }
    var slab = terSlabGrid(p);
    if (bestD < 0.0) { slab = terForecourt(p, fSrc, fR); }
    else if (bestD < slab.d) { slab.d = bestD; slab.en = -normalize(p - fSrc); }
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
      let kt = terDetail(2, p * 0.9 + kh * 5.0, ${r(rr[2])}, px);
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
      pave.emis = TER_AMBER * terU.glow * act * (0.035 + 2.6 * kj + 0.5 * exp(-(e - K0) * 9.0));
      pave.dy = 0.0; pave.flat = 0.0;
      cover = inK;
    }
    // 2. inside the kerb: a raked bedding course with the slab layout scribed on it, waiting for its slabs
    let interior = terAA(e - K1, px);
    if (interior > 0.0) {
      let bn = terDetail(1, p + 2.2, ${r(rr[1]*.7)}, px);                // raked grit
      pave.albedo = mix(pave.albedo, vec3f(0.050, 0.045, 0.040) * (0.55 + 0.7 * bn.b), interior);
      pave.rough = mix(pave.rough, 0.92, interior); pave.dn = mix(pave.dn, (bn.rg * 2.0 - 1.0) * 0.5, interior);
      pave.ao = mix(pave.ao, 0.7 + 0.3 * bn.b, interior);
      pave.emis = mix(pave.emis, TER_AMBER * terU.glow * act * 1.4 * terLine(slab.d, 0.014, px), interior);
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
        em += TER_AMBER * terU.glow * (hot * hot * (0.12 + 2.6 * exp(-slab.d * 7.0)) + 10.0 * exp(-max(front, 0.0) * slab.hs.x * 14.0) * step(T, 0.999) * act);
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
        emisExtra += TER_AMBER * terU.glow * terLine(slab.d, 0.016, px) * etch * scan * 3.0;
        etch *= terLine(slab.d, 0.035, px);                                // the groove itself: scorched bare soil
      }
    }
    let crawl = 0.7 + 0.6 * terNoise(p + vec2f(time * 0.7, -time * 0.4), 3.3, px).r;
    emisExtra += TER_AMBER * terU.glow * act * buildable * crawl * (9.0 * terLine(e - 0.03, 0.04, px) + 0.7 * exp(-abs(e) * select(2.2, 9.0, e > 0.0)));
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
`}var br=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function xr(e,t,r={}){let i=r.data?r.data.detailSize:r.detailSize??1024,a=r.data,o={detailSize:i,noiseSize:i>>1},s={pixelAngle:2*Math.tan(35*Math.PI/360)/1440,wetness:.25,glow:1,teamColors:n.map(e=>[br(e[0]),br(e[1]),br(e[2])]),eye:null},c=t,l=null,u=null,d=null,f=null,p=!0,m=new Float32Array(24),h={x0:0,z0:0,x1:-1,z1:-1,empty:!0},g={params:s,detailMs:0,wgsl:e=>yr(e,o),createBindGroupLayout(e){let t=(e,t=`float`,n=`2d`)=>({binding:e,visibility:GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE,texture:{sampleType:t,viewDimension:n}}),n=GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE;return e.createBindGroupLayout({label:`terrain material`,entries:[{binding:0,visibility:n,buffer:{type:`uniform`}},t(1),t(2),t(3),t(4,`float`,`2d-array`),t(5),t(6,`unfilterable-float`),t(7,`uint`),t(8,`unfilterable-float`),{binding:9,visibility:n,sampler:{type:`filtering`}},{binding:10,visibility:n,sampler:{type:`filtering`}},t(11),t(12)]})},createBindGroup(t,n){let i=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST;l=t.createBuffer({label:`terrain material uniforms`,size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let o=a??vr(e,r);a=void 0,g.detailMs=o.detailMs;let s=o.heightRes,m=o.maskRes,h=t.createTexture({label:`terrain height+slope`,size:[s,s],format:`rgba16float`,usage:i});t.queue.writeTexture({texture:h},o.heightSlope,{bytesPerRow:s*8},[s,s]);let _=(e,n)=>{let r=t.createTexture({label:e,size:[m,m],format:`rgba8unorm`,usage:i});return t.queue.writeTexture({texture:r},n,{bytesPerRow:m*4},[m,m]),r},v=_(`terrain masks A`,o.maskA),y=_(`terrain masks B`,o.maskB),b=_(`terrain masks C`,o.maskC),x=t.createTexture({label:`terrain stream profile`,size:[o.streamN,1],format:`rgba16float`,usage:i});t.queue.writeTexture({texture:x},o.stream,{bytesPerRow:o.streamN*8},[o.streamN,1]);let S=t.createTexture({label:`terrain detail`,size:[o.detailSize,o.detailSize,5],format:`rgba8unorm`,mipLevelCount:o.detailMips[0].length,usage:i});o.detailMips.forEach((e,n)=>e.forEach((e,r)=>{let i=o.detailSize>>r;t.queue.writeTexture({texture:S,mipLevel:r,origin:[0,0,n]},e,{bytesPerRow:i*4},[i,i,1])}));let C=t.createTexture({label:`terrain noise`,size:[o.noiseSize,o.noiseSize],format:`rgba8unorm`,mipLevelCount:o.noiseMips.length,usage:i});o.noiseMips.forEach((e,n)=>{let r=o.noiseSize>>n;t.queue.writeTexture({texture:C,mipLevel:n},e,{bytesPerRow:r*4},[r,r])});let w=c.res;u=t.createTexture({label:`conversion margin`,size:[w,w],format:`rg32float`,usage:i}),d=t.createTexture({label:`conversion owner`,size:[w,w],format:`rgba8uint`,usage:i}),f=t.createTexture({label:`conversion sources`,size:[512,1],format:`rgba32float`,usage:i}),p=!0;let T=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),E=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`});return t.createBindGroup({label:`terrain material`,layout:n,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:h.createView()},{binding:2,resource:v.createView()},{binding:3,resource:y.createView()},{binding:4,resource:S.createView({dimension:`2d-array`})},{binding:5,resource:C.createView()},{binding:6,resource:u.createView()},{binding:7,resource:d.createView()},{binding:8,resource:f.createView()},{binding:9,resource:T},{binding:10,resource:E},{binding:11,resource:b.createView()},{binding:12,resource:x.createView()}]})},update(t){if(!l||!u||!d||!f)return;let n=s.teamColors[0],r=s.teamColors[1]??s.teamColors[0];m[0]=e.size,m[1]=1/e.size,m[2]=c.res,m[3]=c.cell,m[4]=s.pixelAngle,m[5]=s.wetness,m[6]=c.tick,m[7]=s.glow,m[8]=n[0],m[9]=n[1],m[10]=n[2],m[11]=1,m[12]=r[0],m[13]=r[1],m[14]=r[2],m[15]=1;let i=s.eye;m[16]=i?i[0]:0,m[17]=i?i[1]:0,m[18]=i?i[2]:0,m[19]=+!!i,m[20]=e.stream.sMin,m[21]=1/(e.stream.step*e.stream.n),m[22]=e.stream.step,m[23]=0,t.queue.writeBuffer(l,0,m);let a=c.res,o=c.takeDirty(h);if(p&&=(h.x0=0,h.z0=0,h.x1=a-1,h.z1=a-1,o=!0,!1),o){let e=h.x1-h.x0+1,n=h.z1-h.z0+1;t.queue.writeTexture({texture:u,origin:[h.x0,h.z0]},c.margin,{offset:(h.z0*a+h.x0)*8,bytesPerRow:a*8},[e,n]),t.queue.writeTexture({texture:d,origin:[h.x0,h.z0]},c.owner,{offset:(h.z0*a+h.x0)*4,bytesPerRow:a*4},[e,n])}t.queue.writeTexture({texture:f},c.sources,{bytesPerRow:8192},[512,1])},setConversion(e){c=e,p=!0}};return g}function Sr(e,t={}){let n=t.cell??1,r=Math.round(e.size/n),i=e.masks,a=new Float32Array(r*r),o=new Float32Array(r*r),s=e.height;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=Math.min(i.res-1,Math.round((t+.5)/r*(i.res-1))),c=Math.min(i.res-1,Math.round((e+.5)/r*(i.res-1)))*i.res+n,l=i.rock[c]/255,u=i.scree[c]/255,d=i.wet[c]/255;a[e*r+t]=2.2*l+.9*u+(d>.55?1.6*(d-.55)/.45:0);let f=Math.min(s.res-1,Math.round((t+.5)/r*(s.res-1))),p=Math.min(s.res-1,Math.round((e+.5)/r*(s.res-1)));o[e*r+t]=s.heights[p*s.res+f]}return gn({size:e.size,cell:n,seed:e.seed,resistance:a,height:o,...t})}var Cr={Wild:255,Sun:200,Bloom:215,Petal:150,Bud:230},wr=e=>e&63,Tr=e=>64+(e&63);function Er(e,t){let n=Math.round(Math.min(1,Math.max(0,e/t))*126);return{pivot:[0,n/126*t,0],nw:1+n}}var ei={Common:0,WildOnly:1,SunOnly:2,Moss:3,Sheath:4},ti=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ni=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ri=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ii=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],ai=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],oi=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],si=e=>Math.hypot(e[0],e[1],e[2]),ci=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},li=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function ui(e){return ci(oi(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e))}function di(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=ai(t,e)*(1-r),o=oi(t,e);return[e[0]*r+o[0]*i+t[0]*a,e[1]*r+o[1]*i+t[1]*a,e[2]*r+o[2]*i+t[2]*a]}var fi=e=>e<0?0:e>1?1:e,pi=class{cap=4096;buf=new ArrayBuffer(this.cap*36);f32=new Float32Array(this.buf);u8=new Uint8Array(this.buf);i8=new Int8Array(this.buf);icap=8192;idx=new Uint32Array(this.icap);vertexCount=0;indexCount=0;minY=1/0;maxY=-1/0;maxR=0;grow(){this.cap*=2;let e=new ArrayBuffer(this.cap*36);new Uint8Array(e).set(this.u8),this.buf=e,this.f32=new Float32Array(e),this.u8=new Uint8Array(e),this.i8=new Int8Array(e)}vertex(e,t,n,r,i,a,o,s=0){return this.vertexRaw(e,t,n,r,i,a,Math.round(fi(o)*255),Math.round(fi(s)*65535))}vertexRaw(e,t,n,r,i,a,o,s,c=0){this.vertexCount>=this.cap&&this.grow();let l=this.vertexCount++,u=l*36,d=u>>2;this.f32[d]=e[0],this.f32[d+1]=e[1],this.f32[d+2]=e[2],this.f32[d+3]=t[0],this.f32[d+4]=t[1],this.f32[d+5]=t[2];let f=Math.hypot(n[0],n[1],n[2])||1;this.i8[u+24]=Math.round(n[0]/f*127),this.i8[u+25]=Math.round(n[1]/f*127),this.i8[u+26]=Math.round(n[2]/f*127),this.i8[u+27]=c,this.u8[u+28]=Math.round(fi(r[0])*255),this.u8[u+29]=Math.round(fi(r[1])*255),this.u8[u+30]=Math.round(fi(r[2])*255),this.u8[u+31]=Math.round(fi(i)*255),this.u8[u+32]=Math.round(fi(a)*255),this.u8[u+33]=o,this.u8[u+34]=s>>8,this.u8[u+35]=s&255,e[1]<this.minY&&(this.minY=e[1]),e[1]>this.maxY&&(this.maxY=e[1]);let p=Math.hypot(e[0],e[2]);return p>this.maxR&&(this.maxR=p),l}tri(e,t,n){if(this.indexCount+3>this.icap){this.icap*=2;let e=new Uint32Array(this.icap);e.set(this.idx),this.idx=e}this.idx[this.indexCount++]=e,this.idx[this.indexCount++]=t,this.idx[this.indexCount++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}finish(e,t,n,r,i=null,a=0,o){let s=Math.min(this.minY,0),c=this.maxY,l=(s+c)*.5,u=(c-s)*.5;return{name:e,vertices:this.buf.slice(0,this.vertexCount*36),vertexCount:this.vertexCount,indices:this.idx.slice(0,this.indexCount),solid:t,foliage:n,foliageSun:i,radius:Math.hypot(this.maxR,u),centerY:l,height:Math.max(o??c,.01),solidKind:r,form:a}}},mi=e=>`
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
`,hi=`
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
`,gi={None:0,Maple:1,Pine:2,Shrub:3},_i=[null,{shift:.2,spread:3,climb:1.6,wild:[-1.2,.8],sun:[-.2,1.8],ground:[-.6,1.8]},{shift:.4,spread:3,climb:2,wild:[-.2,1.4],sun:[-.6,1.4],ground:[-.6,1.8]},{shift:-.2,spread:1.6,climb:.4,wild:[0,1],sun:[-.5,.9],ground:[-.6,1.4]}];function vi(e,t,n){let[r,i]=[e.shift-e.spread*.5,e.shift+e.spread*.5+e.climb];return{wild:t-i<e.wild[1],sun:n-r>e.sun[0]}}function yi(e,t,n,r,i){let a=e.res,o=a-1,s=e.margin,c=(n+e.size*.5)/e.cell-.5,l=(r+e.size*.5)/e.cell-.5;c=c<0?0:c>o?o:c,l=l<0?0:l>o?o:l;let u=Math.min(Math.floor(c),o-1),d=Math.min(Math.floor(l),o-1),f=c-u,p=l-d,m=(d*a+u)*2,h=m+2,g=m+a*2,_=g+2,v=(1-f)*(1-p),y=f*(1-p),b=(1-f)*p,x=f*p,S=s[m]*v+s[h]*y+s[g]*b+s[_]*x,C=s[m+1]*v+s[h+1]*y+s[g+1]*b+s[_+1]*x;return i.team=S-Math.max(0,C+t)>=C-Math.max(0,S+t)?0:1,i.cell=Math.round(l)*a+Math.round(c),i.margin=function(e,t,n){return Math.max(e-Math.max(0,t+n),t-Math.max(0,e+n))}(S,C,t),i}var bi=1.5;function xi(e,t,n,r,i,a){let o=bi,s=yi(e,t,n+o,r,a).margin,c=yi(e,t,n-o,r,a).margin,l=yi(e,t,n,r+o,a).margin,u=yi(e,t,n,r-o,a).margin;return yi(e,t,n,r,a),i[0]=a.margin,i[1]=(s-c)/(2*o),i[2]=(l-u)/(2*o),a}var Si=e=>Number.isInteger(e)?e.toFixed(1):String(e),Ci=`-50.0`,wi={Wild:0,Sun:1,Bloom:2,Petal:3,Moss:4,Wood:5},Ti=`
${h(0)}
${g}
${_}
${mi(1)}
${hi}

struct FormC { thr: vec4f, ranges: vec4f, ground: vec2f }
fn formCurve(form: u32) -> FormC {
${_i.map((e,t)=>e?`  if (form == ${t}u) { return FormC(vec4f(${Si(e.shift)}, ${Si(e.spread)}, ${Si(e.climb)}, 0.0), vec4f(${Si(e.wild[0])}, ${Si(e.wild[1])}, ${Si(e.sun[0])}, ${Si(e.sun[1])}), vec2f(${Si(e.ground[0])}, ${Si(e.ground[1])})); }`:``).filter(Boolean).join(`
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
  return saturate((f32(group) + 0.5) / ${Si(64)} + (own - 0.5) * 0.16);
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
  var role = ${wi.Wood}.0;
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
    role = ${wi.Wild}.0;
    local = v.aux + (v.pos - v.aux) * k;
    // A plant no plaza has reached (only its wild set is drawn) skips the turning maths.
    if (TURNING && inst.conv.x > ${Ci}) {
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
      if (kind == ${Cr.Wild}u || kind < 64u) {
        role = ${wi.Wild}.0; prog = 1.0 - cs.x;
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
      } else if (kind == ${Cr.Petal}u) {
        // A loose petal: let go from the turned crown, it tumbles down and drifts with the wind, then a new one falls.
        let dd = driftDown(hr, t, max(pw.y - 0.05, 0.2));
        let u = dd.w;
        k *= cs.y * smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.88, 1.0, u));
        drop = dd.xyz;
        let ax = normalize(vec3f(sin(hr * 41.0), 0.7, cos(hr * 41.0)));
        let a = u * 20.0 + hr * 6.2831853;
        local = v.aux + rotAxis(v.pos - v.aux, ax, a) * k;
        nrm = rotAxis(nrm, ax, a);
        role = ${wi.Petal}.0; prog = cs.y; swayK = 0.0;
      } else if (kind == ${Cr.Bud}u) {
        // Buds come out first ...
        let kb = smoothstep(0.0, 0.4, cs.y);
        k *= kb; prog = 0.1 * kb; role = ${wi.Bloom}.0;
        local = v.aux + (v.pos - v.aux) * k;
      } else {
        // ... and the flowers open after them, from deep-coloured buds (fragment) to full size.
        let isBloom = kind == ${Cr.Bloom}u;
        k *= select(cs.y, smoothstep(0.15, 1.0, cs.y), isBloom); prog = cs.y;
        role = select(${wi.Sun}.0, ${wi.Bloom}.0, isBloom);
        local = v.aux + (v.pos - v.aux) * k;
      }
    }
  } else if (form != 0u) {
    let piece = u32(v.par.z * 255.0 + 0.5);
    if (!TURNING || inst.conv.x <= ${Ci}) {
      // No plaza near: the wild plant as it grew, its Sunbreak-only wood and its moss cushion folded away.
      if (piece == ${ei.Moss}u || piece == ${ei.SunOnly}u || piece == ${ei.Sheath}u) { local = v.aux; }
    } else if (piece == ${ei.Moss}u) {
      // The moss cushion of a planted tree swells out of the ground as the front passes the trunk.
      let g = formCurve(form).ground;
      let k = smoothstep(g.x, g.y, inst.conv.x);
      local = v.aux + (v.pos - v.aux) * k;
      role = ${wi.Moss}.0; prog = k;
    } else {
      // Bark takes on its garden look with the crown above it.
      let pw = yawRot(v.pos, inst.rot) * s;
      prog = smoothstep(-1.0, 2.5, marginAt(inst, pw.xz) - formCurve(form).thr.x - 0.5 * formCurve(form).thr.z * saturate(pw.y / hgt));
      if (piece == ${ei.Sheath}u) {
        // The garden form's sturdier trunk swells out of the wild one's axis, ring by ring, with the plant as a whole.
        let g = formCurve(form).ground;
        local = v.aux + (v.pos - v.aux) * smoothstep(g.x, g.y + 1.2, inst.conv.x);
      } else if (piece != ${ei.Common}u) {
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
          k = select(cs.y, cs.x, piece == ${ei.WildOnly}u);
        }
        local = v.aux + (v.pos - v.aux) * k;
      }
    }
  }
  if (TURNING && form == 2u && inst.conv.x > ${Ci}) {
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
`,Ei=`
${Ti}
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
  if (!foliage && piece == ${ei.Sheath}u) { o.axis = vec3f(0.0, 1.0, 0.0); }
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
  if (TURNING && i.turn.y > ${wi.Moss-.5} && i.turn.y < ${wi.Moss+.5}) {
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
  if (TURNING && role > ${wi.Wild+.5}) {
    // Sunbreak foliage keeps only a hint of the wild plant's per-tree tint (meant for its autumn reds).
    c = i.colour.rgb * mix(vec3f(1.0), inst.tint.rgb, 0.25);
    if (role < ${wi.Sun+.5}) {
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
  if (TURNING && role > ${wi.Bloom-.5} && role < ${wi.Petal+.5}) {
    // Petals are thinner still: lit from behind they pale and glow (light through a petal is nearly white).
    c = mix(c, c * 0.35 + vec3f(0.6, 0.52, 0.55), 0.45 * back) * (1.0 + 0.45 * back);
  } else {
    c = c * (1.0 + 0.55 * back) + c * c * vec3f(0.5, 0.35, 0.1) * back;
  }
  // After dark, the plaza's lights catch the crowns that stand over it: most on the undersides, some round the lower
  // half, fading with height above the paving (so it reads from the game camera, which sees crowns from above).
  let turned = select(i.turn.x, 1.0, role > ${wi.Wild+.5});
  let hf = saturate((i.world.y - inst.posScale.y) / max(inst.misc.x, 0.5));
  let under = saturate(0.5 - n.y * 0.75) + 0.4 * (1.0 - smoothstep(0.25, 0.8, hf));
  var emis = vec3f(0.0);
  if (TURNING) { emis = c * PLAZA_GLOW * (PLAZA_GLOW_K * nightK() * under * turned * smoothstep(-2.0, 2.0, inst.conv.x) * mix(0.4, 1.0, i.colour.a)); }
  // Cloth BRDF: wrapped diffuse, soft sheen, and sunlight carried through the leaf when it is backlit.
  return packGBuffer(saturate(c), n, rough, 0.0, emis, i.colour.a, MAT_CLOTH, sheen, i.curClip, i.prevClip);
}
`,ea=`
${Ti}
@vertex fn vsSolid(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(placeVertex(v, insts[ii], false, vegU.times.x).pos, 1.0);
}
@vertex fn vsFoliage(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(placeVertex(v, insts[ii], true, vegU.times.x).pos, 1.0);
}
`,ta=(e,t,n)=>e*n/Math.max(t,.5);function na(e,t,n=18,r=.004){let i=Math.min(n,.2*t);if(i<=e)return 1;let a=e/i,o=a*a;return o<r?r:o}function ra(e){let t=0;for(;t<7&&e<=1/(2<<t);)t++;return t}function ia(e,t,n,r,i=.09){let a=n-1;r.b=-1,r.fadeB=1,r.fadeA=1;for(let n=0;n<t.length;n++){let o=t[n],s=o*(1-i),c=o*(1+i);if(e>=c)return r.a=Math.min(n,a),r;if(e>s){let t=Math.min(n,a),i=Math.min(n+1,a);if(r.a=t,t!==i){let t=(e-s)/(c-s);r.fadeA=t,r.b=i,r.fadeB=-t}return r}}return r.a=Math.min(t.length,a),r}function aa(e,t,n,r,i,a){for(let o=0;o<6;o++){let s=t+o*4;if(e[s]*n+e[s+1]*r+e[s+2]*i+e[s+3]<-a)return!1}return!0}function oa(e,t,n,r,i,a,o,s){for(let c=0;c<6;c++){let l=t+c*4,u=e[l],d=e[l+1],f=e[l+2];if(u*(u>=0?a:n)+d*(d>=0?o:r)+f*(f>=0?s:i)+e[l+3]<0)return!1}return!0}function sa(e,t,n,r,i,a,o){let s=i[a]-e,c=i[a+1]-t,l=i[a+2]-n,u=-(s*o[0]+c*o[1]+l*o[2]);u<0&&(u=0);let d=s+o[0]*u,f=c+o[1]*u,p=l+o[2]*u,m=i[a+3]+r;return d*d+f*f+p*p<=m*m}function ca(e,t,n,r,i=1.25){return(e<=t?1:(t/e)**+i)*(e<=n?1:e>=r?0:1-(e-n)/(r-n))}var la=5,ua=4,da=ua,fa=ua+8,pa=ua+16,ma=pa-da,ha=pa+8,ga=20,_a=32,va=.4,ya=-100,ba=class{stats={instances:0,shadowInstances:0,triangles:0,shadowTriangles:0,drawCalls:0,turning:0};device;infos;vb;ib;baseVertex=[];baseIndex=[];instBuf;instData;cap;bgl;bg;pipeSolid;pipeSolidShadow;pipeFoliage;pipeFoliageShadow;n=0;px=new Float32Array;py=new Float32Array;pz=new Float32Array;scale=new Float32Array;cosY=new Float32Array;sinY=new Float32Array;tint=new Float32Array;meshOf=new Uint16Array;damp=new Float32Array;cells=[];mask=new Uint8Array;keepW=new Float32Array;keepS=new Float32Array;scaleK=new Float32Array;lodA=new Int8Array;lodB=new Int8Array;fadeA=new Float32Array;marg=new Float32Array;sets=new Uint8Array;rootM=new Float32Array;rootEpoch=new Int32Array;epoch=0;lastConv=null;wasActive=!1;lastTick=-1;segCount;segOffset;pick={a:0,fadeA:1,b:-1,fadeB:1};ms={margin:0,team:0,cell:0};root=new Float32Array(3);constructor(e,t,n){let r=this.device=e.device;this.infos=n;let i=0,a=0;for(let e of n)this.baseVertex.push(i/36),this.baseIndex.push(a),i+=e.mesh.vertices.byteLength,a+=e.mesh.indices.length;this.vb=r.createBuffer({label:`veg-static-vb`,size:Math.max(i,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.ib=r.createBuffer({label:`veg-static-ib`,size:Math.max(a*4,4),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),n.forEach((e,t)=>{r.queue.writeBuffer(this.vb,this.baseVertex[t]*36,e.mesh.vertices),r.queue.writeBuffer(this.ib,this.baseIndex[t]*4,e.mesh.indices)}),this.cap=4096,this.instData=new Float32Array(this.cap*ga),this.instBuf=r.createBuffer({label:`veg-static-instances`,size:this.cap*80,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bgl=r.createBindGroupLayout({label:`veg-static`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),this.makeBindGroup(),this.segCount=new Uint32Array(la*n.length*ha),this.segOffset=new Uint32Array(la*n.length*ha);let o=r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,this.bgl]}),s=[{arrayStride:36,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`snorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`unorm8x4`}]}],c=r.createShaderModule({label:`veg-static-gbuffer`,code:Ei}),l=r.createShaderModule({label:`veg-static-shadow`,code:ea}),u=e.formats.gbuffer.map(e=>({format:e})),d=(t,n,r,i)=>({label:`veg-${t}${i?`-plain`:``}`,layout:o,vertex:{module:c,entryPoint:t,buffers:s,constants:{TURNING:+!i}},fragment:{module:c,entryPoint:n,targets:u,constants:{TURNING:+!i}},primitive:{cullMode:r},depthStencil:{format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}}),f=(t,n,r,i,a)=>({label:`veg-${t}-shadow${a?`-plain`:``}`,layout:o,vertex:{module:l,entryPoint:t,buffers:s,constants:{TURNING:+!a}},primitive:{cullMode:n},depthStencil:{format:e.formats.shadow,depthWriteEnabled:!0,depthCompare:`less`,depthBias:r,depthBiasSlopeScale:i}});this.pipeSolid=r.createRenderPipeline(d(`vsSolid`,`fsSolid`,`back`,!1)),this.pipeSolidShadow=r.createRenderPipeline(f(`vsSolid`,`back`,1,2,!1));let p=r.createRenderPipeline(d(`vsFoliage`,`fsFoliage`,`none`,!1)),m=r.createRenderPipeline(f(`vsFoliage`,`none`,2,2.5,!1));this.pipeFoliage=[p,p],this.pipeFoliageShadow=[m,m],r.createRenderPipelineAsync(d(`vsFoliage`,`fsFoliage`,`none`,!0)).then(e=>{this.pipeFoliage[1]=e},()=>{}),r.createRenderPipelineAsync(f(`vsFoliage`,`none`,2,2.5,!0)).then(e=>{this.pipeFoliageShadow[1]=e},()=>{})}makeBindGroup(){this.bg=this.device.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.instBuf}}]})}setInstances(e,t,n,r,i,a,o){let s=Math.ceil(a/_a),c=a*.5,l=new Int32Array(e),u=new Uint32Array(e),d=new Int32Array(s*s+1);for(let n=0;n<e;n++){let e=Math.min(s-1,Math.max(0,Math.floor((t[n*4]+c)/_a))),r=Math.min(s-1,Math.max(0,Math.floor((t[n*4+2]+c)/_a)));l[n]=r*s+e,d[l[n]+1]++}for(let e=0;e<s*s;e++)d[e+1]+=d[e];let f=d.slice();for(let t=0;t<e;t++)u[f[l[t]]++]=t;this.n=e,this.px=new Float32Array(e),this.py=new Float32Array(e),this.pz=new Float32Array(e),this.scale=new Float32Array(e),this.cosY=new Float32Array(e),this.sinY=new Float32Array(e),this.tint=new Float32Array(e*4),this.meshOf=new Uint16Array(e),this.damp=new Float32Array(e),this.mask=new Uint8Array(e),this.keepW=new Float32Array(e),this.keepS=new Float32Array(e),this.scaleK=new Float32Array(e),this.lodA=new Int8Array(e),this.lodB=new Int8Array(e),this.fadeA=new Float32Array(e),this.marg=new Float32Array(e*4),this.sets=new Uint8Array(e),this.rootM=new Float32Array(e),this.rootEpoch=new Int32Array(e).fill(-1);for(let a=0;a<e;a++){let e=u[a];this.px[a]=t[e*4],this.py[a]=t[e*4+1],this.pz[a]=t[e*4+2],this.scale[a]=t[e*4+3],this.cosY[a]=Math.cos(n[e]),this.sinY[a]=Math.sin(n[e]),this.tint.set(r.subarray(e*4,e*4+4),a*4),this.meshOf[a]=i[e],this.damp[a]=o?o[e]:0}this.cells=[];for(let e=0;e<s*s;e++){let t=d[e],n=d[e+1];if(n===t)continue;let r=1e9,i=1e9,a=1e9,o=-1e9,s=-1e9,c=-1e9;for(let e=t;e<n;e++){let t=this.infos[this.meshOf[e]].mesh,n=this.scale[e],l=t.radius*n,u=this.py[e]+t.centerY*n;r=Math.min(r,this.px[e]-l),o=Math.max(o,this.px[e]+l),i=Math.min(i,u-l),s=Math.max(s,u+l),a=Math.min(a,this.pz[e]-l),c=Math.max(c,this.pz[e]+l)}this.cells.push({start:t,end:n,x0:r,y0:i,z0:a,x1:o,y1:s,z1:c})}}prepare(e){let t=this.infos,n=t.length,r=this.segCount,i=this.segOffset;r.fill(0);let a=e.eye,o=e.planes,s=this.pick,c=this.mask,l=this.marg,u=this.sets,d=this.stats;d.instances=0,d.shadowInstances=0,d.triangles=0,d.shadowTriangles=0,d.drawCalls=0,d.turning=0;let f=[1,.6,.34,.2],p=e.conversion??null,m=e.conversionGap??2.6;if(p){let e=p.activeCount>0,t=!p.dirty.empty&&p.tick!==this.lastTick;(p!==this.lastConv||e||this.wasActive||t)&&this.epoch++,this.lastConv=p,this.wasActive=e,this.lastTick=p.tick}else this.lastConv=null;let h=this.rootM,g=this.rootEpoch,_=this.epoch,v=(e,t,r)=>(e*n+t)*ha+r;for(let n of this.cells){let i=+!!oa(o,0,n.x0,n.y0,n.z0,n.x1,n.y1,n.z1),y=(n.x0+n.x1)*.5,b=(n.y0+n.y1)*.5,x=(n.z0+n.z1)*.5,S=Math.hypot(n.x1-n.x0,n.y1-n.y0,n.z1-n.z0)*.5;for(let t=0;t<e.cascadeCount;t++)sa(y,b,x,S,e.cascadeSpheres,t*4,e.toLight)&&(i|=2<<t);if(i===0)for(let e=n.start;e<n.end;e++)c[e]=0;else for(let y=n.start;y<n.end;y++){let n=t[this.meshOf[y]],b=n.mesh,x=this.scale[y],S=this.px[y],C=this.py[y]+b.centerY*x,w=this.pz[y],T=b.radius*x,E=Math.hypot(S-a[0],C-a[1],w-a[2]),D=ta(b.height*x,E,e.pxPerRad),O=0;if(D>=n.minPx&&(i&1&&aa(o,0,S,C,w,T)&&(O=1),n.shadows&&D>=5))for(let t=0;t<e.cascadeCount;t++)i&2<<t&&sa(S,C,w,T,e.cascadeSpheres,t*4,e.toLight)&&(O|=2<<t);if(c[y]=O,O===0)continue;let k=(D-n.minPx)/(n.minPx*1.5),A=k>=1?1:k*k*(3-2*k),j=_i[b.form]??null;if(p&&(j||n.dieback)){if(g[y]!==_){g[y]=_;let e=this.root;xi(p,m,S,w,e,this.ms);let t=e[0],n=e[1],r=e[2];h[y]=t;let i=1;if(l[y*4]=ya,l[y*4+1]=0,l[y*4+2]=0,l[y*4+3]=0,j){let e=Math.hypot(n,r)*T,a=vi(j,t-e,t+e);i=+!!a.wild|(a.sun?2:0),t+e>=-4&&(l[y*4]=t,l[y*4+1]=n,l[y*4+2]=r)}u[y]=i|(l[y*4]===ya?4:0)}if(n.dieback){let e=h[y];if(e>-2.4){let t=e>=-.6?0:(-.6-e)/1.8;if((A*=t*t*(3-2*t))<=.01){c[y]=0;continue}}}}else u[y]=5,l[y*4]=ya,l[y*4+1]=0,l[y*4+2]=0,l[y*4+3]=0;this.scaleK[y]=A;let M=u[y];(M&3)==3&&d.turning++;let N=this.meshOf[y],P=M&4?ma:0;b.solid.length&&(ia(D,n.thresholds,b.solid.length,s),this.lodA[y]=s.a,this.lodB[y]=s.b,this.fadeA[y]=s.fadeA);let F=b.foliage&&M&1?na(ta(b.foliage.leafSpan*x,E,e.pxPerRad),D):0,I=b.foliageSun&&M&2?na(ta(b.foliageSun.leafSpan*x,E,e.pxPerRad),D):0;this.keepW[y]=F,this.keepS[y]=I,O&1&&(d.instances++,b.solid.length&&(r[v(0,N,s.a)]++,s.b>=0&&r[v(0,N,s.b)]++),F>0&&r[v(0,N,P+da+ra(F))]++,I>0&&r[v(0,N,fa+ra(I))]++);for(let t=0;t<e.cascadeCount;t++)O&2<<t&&(d.shadowInstances++,b.solid.length&&r[v(t+1,N,Math.min(b.solid.length-1,Math.max(s.a,s.b)+ +(t>=2)))]++,F>0&&r[v(t+1,N,P+da+ra(Math.max(F*f[t],.004)))]++,I>0&&r[v(t+1,N,fa+ra(Math.max(I*f[t]*va,.004)))]++)}}let y=0;for(let e=0;e<r.length;e++)i[e]=y,y+=r[e],r[e]=0;if(y>this.cap){for(;this.cap<y;)this.cap*=2;this.instData=new Float32Array(this.cap*ga),this.instBuf.destroy(),this.instBuf=this.device.createBuffer({label:`veg-static-instances`,size:this.cap*80,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.makeBindGroup()}let b=this.instData,x=(n,a,o,s)=>{let c=t[this.meshOf[a]],u=(i[n]+r[n]++)*ga,d=this.scale[a]*this.scaleK[a];b[u]=this.px[a],b[u+1]=this.py[a],b[u+2]=this.pz[a],b[u+3]=d,b[u+4]=this.cosY[a],b[u+5]=this.sinY[a],b[u+6]=o,b[u+7]=s,b[u+8]=this.tint[a*4],b[u+9]=this.tint[a*4+1],b[u+10]=this.tint[a*4+2],b[u+11]=this.tint[a*4+3],b[u+12]=c.mesh.height*d,b[u+13]=c.mesh.form||c.mesh.solidKind,b[u+14]=e.wetness,b[u+15]=this.damp[a],b[u+16]=l[a*4],b[u+17]=l[a*4+1],b[u+18]=l[a*4+2],b[u+19]=l[a*4+3]};for(let n=0;n<this.n;n++){let r=c[n];if(r===0)continue;let i=this.meshOf[n],a=t[i].mesh,o=this.keepW[n],s=this.keepS[n],l=u[n]&4?ma:0;r&1&&(a.solid.length&&(x(v(0,i,this.lodA[n]),n,1,this.fadeA[n]),this.lodB[n]>=0&&x(v(0,i,this.lodB[n]),n,1,-this.fadeA[n])),o>0&&x(v(0,i,l+da+ra(o)),n,o,1),s>0&&x(v(0,i,fa+ra(s)),n,s,1));for(let t=0;t<e.cascadeCount;t++)if(r&2<<t){if(a.solid.length&&x(v(t+1,i,Math.min(a.solid.length-1,Math.max(this.lodA[n],this.lodB[n])+ +(t>=2))),n,1,1),o>0){let e=Math.max(o*f[t],.004);x(v(t+1,i,l+da+ra(e)),n,e,1)}if(s>0){let e=Math.max(s*f[t]*va,.004);x(v(t+1,i,fa+ra(e)),n,e,1)}}}y>0&&this.device.queue.writeBuffer(this.instBuf,0,b,0,y*ga)}draw(e,t,n,r){let i=this.infos.length,a=r>0,o=this.stats;e.setBindGroup(0,t),e.setBindGroup(1,n),e.setBindGroup(2,this.bg),e.setVertexBuffer(0,this.vb),e.setIndexBuffer(this.ib,`uint32`);let s=0;for(let t=0;t<3;t++){let n=t===0?0:1,c=+(t===2),l=t===0?0:t===1?da:pa,u=t===0?ua:t===1?pa:ha,d=n===0?a?this.pipeSolidShadow:this.pipeSolid:(a?this.pipeFoliageShadow:this.pipeFoliage)[c],f=!1;for(let t=0;t<i;t++){let a=this.infos[t].mesh;for(let p=l;p<u;p++){let l=(r*i+t)*ha+p,u=this.segCount[l];if(u===0)continue;let m=p-(c?ma:0),h,g;if(n===0){let e=a.solid[m];if(!e)continue;h=e.first,g=e.count}else{let e=m<fa?a.foliage:a.foliageSun;if(!e)continue;h=e.first,g=e.prefix[m-(m<fa?da:fa)]}g!==0&&(f||=(e.setPipeline(d),!0),e.drawIndexed(g,u,this.baseIndex[t]+h,this.baseVertex[t],this.segOffset[l]),s+=g/3*u,o.drawCalls++)}}}a?o.shadowTriangles+=s:o.triangles+=s}dispose(){this.vb.destroy(),this.ib.destroy(),this.instBuf.destroy()}};function xa(e,t,n,r,i,a=.2,o=2){let s=[],c=()=>[e.range(-1,1),e.range(-1,1),e.range(-1,1)],l=e=>ci([r[0][0]*e[0]+r[1][0]*e[1]+r[2][0]*e[2],r[0][1]*e[0]+r[1][1]*e[1]+r[2][1]*e[2],r[0][2]*e[0]+r[1][2]*e[1]+r[2][2]*e[2]]),u=e=>Math.abs(ai(e,r[0]))*n[0]+Math.abs(ai(e,r[1]))*n[1]+Math.abs(ai(e,r[2]))*n[2];for(let t=0;t<3;t++)for(let i=-1;i<=1;i+=2){let o=c(),l=ci([r[t][0]*i+o[0]*a,r[t][1]*i+o[1]*a,r[t][2]*i+o[2]*a]);s.push({n:l,d:n[t]*e.range(.84,1),tone:e.range(.88,1.08),rank:0})}for(let t=0;t<3;t++)for(let r=-1;r<=1;r+=2){let i=1+e.int(2);for(let a=0;a<i;a++){let i=[e.range(-.34,.34)/n[0],e.range(-.34,.34)/n[1],e.range(-.34,.34)/n[2]],a=Math.max(n[0],n[1],n[2]);i[0]*=a,i[1]*=a,i[2]*=a,i[t]=r;let o=l(i);s.push({n:o,d:u(o)*e.range(.86,.95),tone:e.range(.86,1.1),rank:1})}}let d=Math.min(1,.55+a);for(let t=0;t<3;t++)for(let r=-1;r<=1;r+=2)for(let i=-1;i<=1;i+=2){let a=[0,0,0],o=(t+1)%3;a[t]=r*e.range(.6,1),a[o]=i*e.range(.6,1),a[(t+2)%3]=e.range(-.22,.22);let c=l([a[0]/n[0],a[1]/n[1],a[2]/n[2]]);s.push({n:c,d:u(c)*(1-e.range(.09,.24)*d),tone:e.range(.86,1.1),rank:2})}for(let t=0;t<8;t++){let r=l([(t&1?1:-1)*e.range(.6,1)/n[0],(t&2?1:-1)*e.range(.6,1)/n[1],(t&4?1:-1)*e.range(.6,1)/n[2]]);s.push({n:r,d:u(r)*(1-e.range(.14,.3)*d),tone:e.range(.86,1.1),rank:2})}for(let t=0;t<o;t++){let t=l([e.range(.35,1)*(e.float()<.5?-1:1),e.range(.25,1)*(e.float()<.22?-1:1),e.range(.35,1)*(e.float()<.5?-1:1)]);s.push({n:t,d:u(t)*e.range(.52,.7),tone:e.range(.84,1.1),rank:1})}let f=(t,n,r)=>{let i=[e.range(.3,1),e.range(.3,1),e.range(.3,1)];e.float()<.6&&(i[e.int(3)]=e.range(0,.1)),i[0]*=e.float()<.5?-1:1,i[1]*=e.float()<.3?-1:1,i[2]*=e.float()<.5?-1:1;let a=l(i);s.push({n:a,d:u(a)*e.range(t,n),tone:e.range(.82,1.14),rank:r})};for(let e=0;e<i;e++)f(.7,.86,2);for(let e=0;e<i*3;e++)f(.86,.95,3);return{c:t,planes:s,bed:r[1],reach:Math.hypot(n[0],n[1],n[2])}}function Sa(e,t,n,r=2){let i=t[0]-e.c[0],a=t[1]-e.c[1],o=t[2]-e.c[2];for(let t of e.planes)if(t.rank<=r&&t.n[0]*i+t.n[1]*a+t.n[2]*o>t.d*n)return!1;return!0}function Ca(e,t){let n=e.reach*3+1,r=e.c,i=e=>[r[0]+(e&1?n:-n),r[1]+(e&2?n:-n),r[2]+(e&4?n:-n)],a=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].map(e=>({pts:e.map(i),plane:-1})),o=1e-7;for(let n=0;n<e.planes.length;n++){let i=e.planes[n];if(i.rank>t)continue;let s=[],c=[],l=e=>i.n[0]*(e[0]-r[0])+i.n[1]*(e[1]-r[1])+i.n[2]*(e[2]-r[2])-i.d,u=!1;for(let e of a){let t=[],n=e.pts.length;for(let r=0;r<n;r++){let i=e.pts[r],a=e.pts[(r+1)%n],s=l(i),d=l(a);if(s<=o&&(t.push(i),s>=-1e-7&&c.push(i)),s<-1e-7&&d>o||s>o&&d<-1e-7){let e=s/(s-d),n=[i[0]+(a[0]-i[0])*e,i[1]+(a[1]-i[1])*e,i[2]+(a[2]-i[2])*e];t.push(n),c.push(n),u=!0}}t.length>=3&&s.push({pts:t,plane:e.plane})}if(u&&c.length>=3){let e=[0,0,0];for(let t of c)e[0]+=t[0]/c.length,e[1]+=t[1]/c.length,e[2]+=t[2]/c.length;let t=ui(i.n),r=oi(i.n,t),a=c.map(n=>Math.atan2(ai(ni(n,e),r),ai(ni(n,e),t))),o=c.map((e,t)=>t).sort((e,t)=>a[e]-a[t]),l=[];for(let e of o){let t=c[e],n=l[l.length-1];(!n||si(ni(t,n))>1e-5)&&l.push(t)}l.length>2&&si(ni(l[0],l[l.length-1]))<=1e-5&&l.pop(),l.length>=3&&s.push({pts:l,plane:n})}a=s}return a.filter(e=>e.plane>=0)}function wa(e,t,n,r){let i=e.indexCount;for(let i=0;i<t.length;i++){let a=t[i],o=Ca(a,n),s=new Map,c=e=>Math.round(e[0]*2e4)+`,`+Math.round(e[1]*2e4)+`,`+Math.round(e[2]*2e4);for(let e of o){let t=a.planes[e.plane].n;for(let n of e.pts){let e=c(n),r=s.get(e);r?(r[0]+=t[0],r[1]+=t[1],r[2]+=t[2]):s.set(e,[t[0],t[1],t[2]])}}for(let l of o){let o=a.planes[l.plane],u=l.pts.length,d=!0,f=!0;for(let e of l.pts){e[1]>=r&&(d=!1);let a=!1;for(let r=0;r<t.length&&!a;r++)r!==i&&Sa(t[r],e,.98,n)&&(a=!0);a||(f=!1)}if(d||f)continue;let p=[0,0,0];for(let e of l.pts)p[0]+=e[0]/u,p[1]+=e[1]/u,p[2]+=e[2]/u;let m=ai(oi(ni(l.pts[1],l.pts[0]),ni(l.pts[2],l.pts[0])),o.n)<0?l.pts.slice().reverse():l.pts,h=1e9;for(let e=0;e<u;e++){let t=m[e],n=ni(m[(e+1)%u],t),r=si(n)||1,i=ni(p,t);h=Math.min(h,si(oi(n,i))/r)}let g=.34*o.tone,_=[g*.975,g,g*1.05],v=e=>{let n=1;for(let r=0;r<t.length;r++)r!==i&&Sa(t[r],e,1.22)&&(n=.42);return n},y=e.vertex(p,a.bed,o.n,_,v(p),0,Math.min(1,h/.5),0),b=m.map(t=>e.vertex(t,a.bed,ci(s.get(c(t))??o.n),_,v(t),0,0,0));for(let t=0;t<u;t++)e.tri(y,b[t],b[(t+1)%u])}}return{first:i,count:e.indexCount-i}}function Ta(e,t){let n=e.range(0,Math.PI*2),r=[Math.cos(n),0,Math.sin(n)],i=di([0,1,0],r,t);return[r,i,ci(oi(r,i))]}function Ea(e,t,n){let r=ci([t.range(-1,1),t.range(-1,1),t.range(-1,1)]),i=t.range(-n,n);return[di(e[0],r,i),di(e[1],r,i),di(e[2],r,i)]}function eo(e,t,n){let r=[],i=(e,t,n,r)=>ti(ti(ri(e[0],t),ri(e[1],n)),ri(e[2],r)),a=(e,n,a,o,s,c,l)=>{let u=[0];for(let e=1;e<o;e++)u.push(e/o+t.range(-.12,.12)/o*2);u.push(1);for(let d=0;d<o;d++){let f=(u[d]*2-1)*n[1],p=(u[d+1]*2-1)*n[1],m=d/Math.max(1,o-1),h=[n[0]*t.range(.86,1)*(1-.12*m),(p-f)*.5+.03,n[2]*t.range(.86,1)*(1-.12*m)],g=i(a,t.range(-.09,.09)*n[0],(f+p)*.5,t.range(-.09,.09)*n[2]);r.push(xa(t,ti(e,g),h,o>1?Ea(a,t,.07):a,s,c,d===o-1?l:Math.min(l,1)))}};if(e===`boulder`){let e=Ta(t,t.range(.12,.5)),n=[t.range(.62,.84),t.range(.5,.84),t.range(.5,.74)];a([0,n[1]*t.range(.4,.58),0],n,e,2+t.int(2),5+t.int(3),.3,1+t.int(2));let i=1+t.int(2),o=t.range(0,Math.PI*2);for(let r=0;r<i;r++){let i=o+r*t.range(1.7,2.6),s=t.range(.5,.74),c=t.range(.5,.72),l=[n[0]*s,n[1]*t.range(.5,.85),n[2]*s*t.range(.9,1.2)];a([Math.cos(i)*c,l[1]*t.range(.3,.5),Math.sin(i)*c],l,Ea(e,t,.28),1+t.int(2),4+t.int(3),.28,1+t.int(2))}let s=2+t.int(3);for(let n=0;n<s;n++){let n=t.range(0,Math.PI*2),i=t.range(.66,.98),a=[t.range(.26,.5),t.range(.18,.4),t.range(.22,.42)];r.push(xa(t,[Math.cos(n)*i,a[1]*.35,Math.sin(n)*i],a,Ea(e,t,.5),3+t.int(2),.26,1+t.int(2)))}}else if(e===`outcrop`){let e=Ta(t,t.range(.3,.7)),n=3+t.int(3),a=-.85;for(let o=0;o<n;o++){let s=t.range(.24,.42),c=t.range(.45,1.1)*(.65+.55*Math.sin((o+.5)/n*Math.PI)),l=[s,c,t.range(.4,.72)];a+=s*.9;let u=i(e,a*.92,0,t.range(-.2,.2));r.push(xa(t,[u[0],c*t.range(.3,.5)+u[1]*.3,u[2]],l,Ea(e,t,.14),6+t.int(4),.14,1+t.int(2))),a+=s*.9}}else if(e===`slab`){let e=Ta(t,t.range(.06,.3)),n=[t.range(.82,1),t.range(.2,.3),t.range(.6,.8)];r.push(xa(t,[0,n[1]*.4,0],n,e,6+t.int(3),.12,1));let i=[n[0]*t.range(.5,.75),t.range(.17,.26),n[2]*t.range(.55,.8)];if(r.push(xa(t,[t.range(-.28,.28),n[1]*1.25+i[1]*.55,t.range(-.18,.18)],i,Ea(e,t,.2),6+t.int(3),.14,1+t.int(2))),t.float()<.7){let n=[t.range(.28,.45),t.range(.18,.32),t.range(.26,.4)],i=t.range(0,Math.PI*2);r.push(xa(t,[Math.cos(i)*.85,n[1]*.4,Math.sin(i)*.7],n,Ea(e,t,.6),5,.24,2))}}else if(e===`spire`){let e=Ta(t,t.range(.9,1.25)),n=[t.range(.48,.66),t.range(.36,.52),t.range(.9,1.3)];r.push(xa(t,[0,n[2]*.62,0],n,e,8+t.int(3),.16,2+t.int(2)));for(let n=0;n<2+t.int(2);n++){let n=t.range(0,Math.PI*2),i=t.range(.55,.9),a=[t.range(.28,.5),t.range(.22,.4),t.range(.35,.7)];r.push(xa(t,[Math.cos(n)*i,a[2]*.4,Math.sin(n)*i],a,Ea(e,t,.3),6+t.int(3),.2,1+t.int(2)))}}else{let e=Ta(t,t.range(0,.9)),n=[t.range(.72,1),t.range(.38,.7),t.range(.55,.9)];r.push(xa(t,[0,n[1]*.45,0],n,e,4+t.int(3),.28,2+t.int(2)))}let o=new pi,s=(e===`stone`?[2,1]:[3,2,1]).map(e=>wa(o,r,e,-.42));return o.finish(n,s,null,0)}var to=e=>e<0?0:e>1?1:e,no=(e,t,n)=>e+(t-e)*n,ro=Math.PI*2;function io(e,t,n,r,i,a,o,s){let c=[t],l=ci(n),u=t,d=r/i;for(let t=0;t<i;t++){let t=[e.range(-1,1),e.range(-1,1),e.range(-1,1)];l=ci(ti(ti(l,ri(a,o)),ri(t,s))),u=ii(u,l,d),c.push(u)}return c}function ao(e,t){let n=to(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return li(e[r],e[r+1],n-r)}function oo(e,t){let n=to(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return ci(ni(e[r+1],e[r]))}var so=(e,t,n,r=1)=>Array.from({length:n},(i,a)=>no(e,t,(a/(n-1))**r));function co(e,t,n,r,i,a){let o=e.indexCount;for(let o of t){if(o.level>3-n)continue;let t=n===0?1:o.pts.length>4?2:1,s=[];for(let e=0;e<o.pts.length;e+=t)s.push(e);s[s.length-1]!==o.pts.length-1&&s.push(o.pts.length-1);let c=o.radii[0],l=Math.max(3,Math.round((c>.14?12:c>.06?8:5)/(1+n*.8))),u=null,d=[1,0,0],f=[],p=0;for(let t=0;t<s.length;t++){let n=s[t],c=o.pts[n],m=o.pts[Math.max(0,n-1)],h=ci(ni(o.pts[Math.min(o.pts.length-1,n+1)],m));if(!u)d=ui(h);else{let e=oi(u,h),t=si(e);t>1e-5&&(d=di(d,ri(e,1/t),Math.asin(Math.min(1,t)))),d=ci(ni(d,ri(h,ai(d,h))))}u=h;let g=oi(h,d);t>0&&(p+=si(ni(c,o.pts[s[t-1]])));let _=[],v=to(c[1]/r)**1.5,y=to(Math.hypot(c[0],c[2])/i);for(let t=0;t<l;t++){let r=t/l*ro,i=o.radii[n];if(o.flare){let e=Math.exp(-Math.max(c[1],-.2)/.32)*o.flare;i*=1+e*(.55+.45*Math.cos(r*4+o.pts[0][0]*9))}let s=ti(ri(d,Math.cos(r)),ri(g,Math.sin(r))),u=(.55+.45*to((c[1]+.1)/.6))*(o.level===0?1:.86);_.push(o.piece?e.vertexRaw(ii(c,s,i),o.ringPivot?c:o.pivot,s,a,u,v,Math.round(to(y*.6)*255),o.piece<<8|(o.group===void 0?0:o.group+1)):e.vertex(ii(c,s,i),h,s,a,u,v,y*.6,0))}f.push(_)}for(let t=0;t+1<f.length;t++){let n=f[t],r=f[t+1];for(let t=0;t<l;t++){let i=(t+1)%l;e.quad(n[t],n[i],r[i],r[t])}}}return{first:o,count:e.indexCount-o}}function lo(e,t,n,r,i,a){let o=[0,-.2,0],s=[.17,.25,.085],c=[[1.04,-.32,.7,.7,.35],[.97,.1,.78,.62,.5],[.84,.5,.62,.78,.72],[.6,.86,.36,.93,.9],[.3,1,.12,1,1]],l=[];for(let[t,u,d,f,p]of c){let c=[];for(let l=0;l<i;l++){let m=l/i*ro,h=1+.13*Math.sin(m*3+a)+.07*Math.sin(m*5+a*2.3),g=n*t*h,_=u<0?u:r*u*(.8+.2*h);c.push(e.vertexRaw([Math.cos(m)*g,_,Math.sin(m)*g],o,[Math.cos(m)*d,f,Math.sin(m)*d],s,p,0,0,ei.Moss<<8))}l.push(c)}for(let t=0;t+1<l.length;t++)for(let n=0;n<i;n++){let r=(n+1)%i;e.quad(l[t][n],l[t+1][n],l[t+1][r],l[t][r])}let u=e.vertexRaw([0,r*1.02,0],o,[0,1,0],s,1,0,0,ei.Moss<<8),d=l[l.length-1];for(let t=0;t<i;t++)e.tri(d[t],u,d[(t+1)%i]);t.count=e.indexCount-t.first}function uo(e,t,n,r){let i=ci(t.n),a=ni(t.fwd,ri(i,ai(t.fwd,i)));a=si(a)<1e-4?ui(i):ci(a);let o=oi(i,a),s=to(t.p[1]/r)**1.5,c=t.size,l=t.shape===`bloom`||t.shape===`bunch`?.6:.25,u=(r,u,d,f,p=1)=>{let m=[t.p[0]+(o[0]*r+i[0]*u+a[0]*d)*c,t.p[1]+(o[1]*r+i[1]*u+a[1]*d)*c,t.p[2]+(o[2]*r+i[2]*u+a[2]*d)*c],h=li(t.colA,t.colB,f),g=ci([t.shade[0]+i[0]*.35+(o[0]*r+a[0]*d)*l,t.shade[1]+i[1]*.35+(o[1]*r+a[1]*d)*l,t.shade[2]+i[2]*.35+(o[2]*r+a[2]*d)*l]);return e.vertexRaw(m,t.p,g,h,t.ao*p,s,t.kind??Cr.Wild,Math.round(to(n)*65535),t.ride??0)};if(t.shape===`maple`){let t=[[0,1],[.95,.86],[-.95,.86],[2,.58],[-2,.58]],n=[4,2,0,1,3],r=u(0,.06,0,.1,.8),i=[];for(let e=0;e<n.length;e++){let[r,a]=t[n[e]];if(e===0){let e=r-.5;i.push(u(Math.sin(e)*.3,0,Math.cos(e)*.3,.3))}i.push(u(Math.sin(r)*a,-.16*a*a,Math.cos(r)*a,1));let o=e+1<n.length?(r+t[n[e+1]][0])*.5:r+.5;i.push(u(Math.sin(o)*.36,.02,Math.cos(o)*.36,.35))}for(let t=0;t+1<i.length;t++)e.tri(r,i[t],i[t+1])}else if(t.shape===`frond`){let t=[];for(let e=0;e<=5;e++){let n=.84*e/5;t.push(u(0,.05-.14*n*n,n,.15+.5*n,e===0?.7:.9))}for(let n=0;n<5;n++){let r=.84*(n+1)/5+.13,i=.32*(1-.5*n/5);for(let a of[-1,1])e.tri(t[n],u(a*i,-.03-.14*r*r,r,1),t[n+1])}e.tri(u(-.035,-.05,.8,.6),u(.035,-.05,.8,.6),u(0,-.16,1.06,1))}else if(t.shape===`spray`)for(let t=-1;t<=1;t++){let n=t*.85,r=Math.cos(n),i=Math.sin(n),a=t===0?1:.82,o=(e,t)=>[e*r+t*i,-e*i+t*r],s=o(0,.04),c=o(-.27,.45*a),l=o(.27,.45*a),d=o(0,a),f=t===0?.1:0,p=u(s[0],0,s[1],.1,.8),m=u(c[0],f-.05,c[1],.6),h=u(d[0],f-.2,d[1],1),g=u(l[0],f-.05,l[1],.6);e.tri(p,g,h),e.tri(p,h,m)}else if(t.shape===`bloom`){let t=u(0,.02,0,0,.85),n=[];for(let e=0;e<5;e++){let t=e/5*ro;n.push(u(Math.sin(t-ro/10)*.56,.12,Math.cos(t-ro/10)*.56,.55,.9)),n.push(u(Math.sin(t-.42)*.9,.24,Math.cos(t-.42)*.9,.9)),n.push(u(+Math.sin(t),.3,+Math.cos(t),1)),n.push(u(Math.sin(t+.42)*.9,.24,Math.cos(t+.42)*.9,.9))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}else if(t.shape===`bunch`){let n=e=>{let n=Math.sin(t.p[0]*127.1+t.p[1]*311.7+t.p[2]*74.7+e*19.19)*43758.5453;return n-Math.floor(n)},r=n(0)*ro;for(let t=0;t<2;t++){let i=r+t*Math.PI+(n(t+1)-.5)*1.2,a=.42+.16*n(t+4),o=.56*(.82+.36*n(t+7)),s=[Math.sin(i)*a,.04+.1*n(t+10),Math.cos(i)*a],c=ci([Math.sin(i)*.5,1,Math.cos(i)*.5]),l=ci([c[1],-c[0],0]),d=oi(l,c),f=(e,t,n)=>[s[0]+(l[0]*e+c[0]*t+d[0]*n)*o,s[1]+(l[1]*e+c[1]*t+d[1]*n)*o,s[2]+(l[2]*e+c[2]*t+d[2]*n)*o],p=f(0,0,0),m=u(p[0],p[1],p[2],0,.85),h=[],g=n(t+13)*ro;for(let e=0;e<5;e++){let t=g+e/5*ro,n=f(Math.sin(t-ro/10)*.6,.14,Math.cos(t-ro/10)*.6),r=f(Math.sin(t-.3)*.97,.28,Math.cos(t-.3)*.97),i=f(Math.sin(t+.3)*.97,.28,Math.cos(t+.3)*.97);h.push(u(n[0],n[1],n[2],.5,.92)),h.push(u(r[0],r[1],r[2],1)),h.push(u(i[0],i[1],i[2],1))}for(let t=0;t<h.length;t++)e.tri(m,h[t],h[(t+1)%h.length])}}else if(t.shape===`bud`){let t=u(.04,.95,.06,1),n=[];for(let e=0;e<3;e++){let t=e/3*ro;n.push(u(Math.sin(t)*.32,0,Math.cos(t)*.32,.2,.8))}for(let r=0;r<3;r++)e.tri(n[r],n[(r+1)%3],t)}else if(t.shape===`clump`){let t=u(0,.4,0,.25,.9),n=[];for(let e=0;e<8;e++){let t=e/8*ro,r=e%2==0?1:.7;n.push(u(Math.sin(t)*r,e%2==0?0:.06,Math.cos(t)*r,e%2==0?1:.6))}for(let r=0;r<8;r++)e.tri(t,n[r],n[(r+1)%8])}else if(t.shape===`rosette`){let t=u(0,.03,0,.05,.7),n=[];for(let e=0;e<7;e++){let t=e/7*ro,r=e%2==0?1:.78;n.push(u(Math.sin(t-ro/14)*.17,.07,Math.cos(t-ro/14)*.17,.25,.8)),n.push(u(Math.sin(t)*r,.46*r,Math.cos(t)*r,1))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}else if(t.shape===`petal`)e.quad(u(0,0,-.5,.2),u(.42,.08,.05,1),u(0,0,.6,1),u(-.42,.08,.05,1));else{let t=u(0,0,0,0,.9),n=[];for(let e=0;e<5;e++){let t=e/5*ro;n.push(u(Math.sin(t-.42)*.72,.16,Math.cos(t-.42)*.72,.8)),n.push(u(+Math.sin(t),.24,+Math.cos(t),1)),n.push(u(Math.sin(t+.42)*.72,.16,Math.cos(t+.42)*.72,.8)),n.push(u(Math.sin(t+ro/10)*.3,.05,Math.cos(t+ro/10)*.3,.25))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}}function fo(e,t,n,r,i,a=[]){for(let e=t.length-1;e>0;e--){let r=n.int(e+1),i=t[e];t[e]=t[r],t[r]=i}a.length&&(t=t.concat(a));let o=e.indexCount,s=new Uint32Array(t.length);for(let n=0;n<t.length;n++)uo(e,t[n],(n+.5)/t.length,r),s[n]=e.indexCount-o;let c=[];for(let e=0;e<8;e++){let n=Math.max(1,Math.ceil(t.length/(1<<e)));c.push(t.length?s[Math.min(t.length,n)-1]:0)}return{first:o,count:e.indexCount-o,clusters:t.length,prefix:c,leafSpan:i}}var po=(e,t,n)=>{let r=(e[0]-t.c[0])/(t.r[0]*n),i=(e[1]-t.c[1])/(t.r[1]*n),a=(e[2]-t.c[2])/(t.r[2]*n);return r*r+i*i+a*a<1};function mo(e,t,n,r,i,a,o,s,c,l={}){let u=l.under??.22,d=l.droop??.35,f=l.up??.45,p=l.kind??Cr.Wild,m=l.minUp??-2,h=.62+.3*(l.own??0),g=.5*(1-(l.own??0));for(let _=0;_<t.length;_++){let v=t[_],y=l.kindOf?l.kindOf(_):p,b=2*Math.PI*(v.r[0]*v.r[2]+v.r[1]*(v.r[0]+v.r[2])*.5),x=Math.round(b*i*v.weight/(a*a));for(let i=0;i<x;i++){let i;for(;;){let t=e.range(-1,1),n=e.range(0,ro),r=Math.sqrt(1-t*t);if(i=[r*Math.cos(n),t,r*Math.sin(n)],!(i[1]<m)&&(i[1]>-.15||e.float()<u))break}let p=l.tight?1-.1*e.float()*e.float():e.float()<.3?e.range(.45,.9):1-.25*e.float()*e.float(),b=[v.c[0]+i[0]*v.r[0]*p,v.c[1]+i[1]*v.r[1]*p,v.c[2]+i[2]*v.r[2]*p],x=!1;for(let e=0;e<t.length&&!x;e++)e!==_&&po(b,t[e],.86)&&(x=!0);if(x)continue;let S=ci([i[0]/v.r[0],i[1]/v.r[1],i[2]/v.r[2]]),C=ci([(b[0]-n[0])/r[0],(b[1]-n[1])/r[1]+.25,(b[2]-n[2])/r[2]]),w=ci([S[0]*.6+e.range(-.4,.4),S[1]*.6+f+e.range(-.2,.3),S[2]*.6+e.range(-.4,.4)]),T=ci([i[0]+e.range(-.7,.7),-d+e.range(-.3,.3),i[2]+e.range(-.7,.7)]),E=to(Math.hypot((b[0]-n[0])/r[0],(b[1]-n[1])/r[1],(b[2]-n[2])/r[2])*1.05),D=to(.5+.5*S[1]),O=no(.26,1,D*D)*no(.5,1,E)*no(.45,1,to((p-.45)/.5)),k=to((.2+.65*D+e.range(-.25,.25))*no(.35,1,to((p-.45)/.5))),[A,j]=s(v.hue+e.range(-.18,.18),k);c.push({p:b,n:w,fwd:T,size:a*e.range(.8,1.25),ao:O,colA:A,colB:j,shape:o,kind:y,shade:ci([S[0]*h+C[0]*g,S[1]*h+C[1]*g,S[2]*h+C[2]*g])})}let S=Math.round(x*(l.fill??0));for(let i=0;i<S;i++){let i=e.range(0,ro),u=Math.sqrt(e.float())*.86,d=e.range(-.1,.5)*Math.sqrt(1-u*u),f=[v.c[0]+Math.cos(i)*u*v.r[0],v.c[1]+d*v.r[1],v.c[2]+Math.sin(i)*u*v.r[2]],p=!1;for(let e=0;e<t.length&&!p;e++)e!==_&&po(f,t[e],.7)&&(p=!0);if(p)continue;let[m,h]=l.fillPalette?l.fillPalette(v.hue+e.range(-.15,.15)):s(v.hue+e.range(-.15,.15),.12),g=ci([(f[0]-n[0])/r[0],(f[1]-n[1])/r[1]+.6,(f[2]-n[2])/r[2]]);c.push({p:f,n:ci([e.range(-.35,.35),1,e.range(-.35,.35)]),fwd:[Math.cos(i+e.range(-1,1)),0,Math.sin(i+e.range(-1,1))],size:a*e.range(.85,1.15)*(l.fillSize??2),ao:no(.3,.5,u),colA:ri(m,.6),colB:ri(h,.72),shape:l.fillShape??o,kind:y,shade:ci([g[0]*.6,g[1]*.6+.5,g[2]*.6])})}}}var ho=(e,t)=>{let n=to(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return li(e[r],e[r+1],n-r)};function go(e,t,n,r){let i={c:[0,n*.3,0],r:[t,n,t],weight:1,hue:e.float()},a=[[.022,.06,.03],[.045,.115,.045],[.09,.2,.065],[.19,.31,.1]];mo(e,[i],i.c,i.r,.75,.068,`spray`,(e,t)=>{let n=to(.04+e*.25+t*.66);return[ho(a,n-.25),ho(a,n+.1)]},r,{under:0,droop:.15,up:.55,minUp:0,kind:Cr.Sun,tight:!0,own:1})}function _o(e,t,n){let r=[],i=[],a=e.range(0,ro),o=[Math.cos(a),0,Math.sin(a)],s=e.range(2.3,3),c=[];for(let t=0;t<=8;t++){let n=t/8,r=-.4+(s+.4)*n,i=.7*n*n-.22*Math.sin(n*Math.PI);c.push([o[0]*i+e.range(-.04,.04),r,o[2]*i+e.range(-.04,.04)])}r.push({pts:c,radii:so(.36,.25,9,.7),level:0,flare:.8});let l=c[8],u=(t,n,r,a=1)=>{i.push({c:[t[0],t[1]+n*r*.35,t[2]],r:[n*e.range(.9,1.12),n*r,n*e.range(.9,1.12)],weight:a,hue:e.float()})},d=(t,n,i,a)=>{let o=io(e,t,n,i,3,[0,1,0],.25,.3);return r.push({pts:o,radii:so(a,a*.3,4),level:3}),o[3]},f=4+e.int(2),p=e.range(0,ro);for(let t=0;t<f;t++){let n=p+t/f*ro+e.range(-.3,.3),i=e.range(.6,1.05),a=[Math.cos(n)*Math.cos(i),Math.sin(i),Math.sin(n)*Math.cos(i)],o=e.range(2.7,3.7),s=io(e,ao(c,e.range(.72,.98)),a,o,7,[Math.cos(n),0,Math.sin(n)],.2,.2);r.push({pts:s,radii:so(.19,.05,8,.8),level:1}),u(s[7],e.range(1.1,1.45),e.range(.5,.62));let l=2+e.int(2);for(let t=0;t<l;t++){let n=.34+.52*(t+e.float()*.6)/l,i=ao(s,n),a=oo(s,n),o=(t%2==0?1:-1)*e.range(.75,1.3),c=t===l-1&&e.float()<.6?e.range(-.45,-.1):e.range(.1,.7),f=ci(ti(di(a,[0,1,0],o),[0,c,0])),p=io(e,i,f,e.range(1.2,2),5,[f[0],c<0?-.15:.05,f[2]],.25,.22);r.push({pts:p,radii:so(.085,.026,6),level:2}),u(p[5],e.range(.8,1.15),e.range(.5,.66)),d(p[3],ci([f[0]+e.range(-.5,.5),.8,f[2]+e.range(-.5,.5)]),.6,.03)}d(s[5],[e.range(-.3,.3),1,e.range(-.3,.3)],.7,.035)}{let t=io(e,l,ci([-o[0]*.3+e.range(-.15,.15),1,-o[2]*.3+e.range(-.15,.15)]),e.range(3,3.8),6,[0,1,0],.15,.22);r.push({pts:t,radii:so(.2,.05,7,.8),level:1}),u(t[6],e.range(1.05,1.35),e.range(.55,.68));let n=4+e.int(2),i=e.range(0,ro);for(let a=0;a<n;a++){let o=.25+a/n*.6,s=i+a/n*ro*1.4+e.range(-.4,.4),c=e.range(.15,.6),l=[Math.cos(s)*Math.cos(c),Math.sin(c),Math.sin(s)*Math.cos(c)],d=io(e,ao(t,o),l,e.range(1.3,2.1),5,[l[0],0,l[2]],.3,.2);r.push({pts:d,radii:so(.09,.03,6),level:2}),u(d[5],e.range(.85,1.2),e.range(.5,.66))}}let m=0,h=0;for(let e of i)m=Math.max(m,e.c[1]+e.r[1]),h=Math.max(h,Math.hypot(e.c[0],e.c[2])+e.r[0]);let g=[o[0]*.3,s+(m-s)*.3,o[2]*.3],_=[h,(m-s)*.9,h],v=[[.27,.05,.05],[.47,.085,.045],[.68,.17,.05],[.82,.3,.06],[.9,.46,.1],[.94,.6,.17]],y=(e,t)=>{let r=to(.1+n*.24+e*.38+t*.34);return[ho(v,r-.22),ho(v,r+.1)]},b=[];mo(e,i,g,_,1,.128,`maple`,y,b,{under:.3,droop:.4,fill:.2});let x=[[.44,.25,.33],[.64,.4,.49],[.79,.55,.64],[.87,.69,.75],[.91,.8,.83]],S=[.76,.36,.5],C=(e,t)=>{let n=to(.04+e*.24+t*.7);return[li(ho(x,n-.3),S,.32),ho(x,n+.04)]},w=i.map(t=>({c:[t.c[0],t.c[1]+t.r[1]*.08,t.c[2]],r:[t.r[0]*1.03,t.r[1]*1.14,t.r[2]*1.03],weight:1,hue:e.float()})),T=[],E=[];mo(e,w,g,_,.14,.085,`bunch`,C,E,{under:.32,droop:.05,up:.55,fill:.4,kind:Cr.Bloom,fillSize:1.4,fillPalette:e=>[[.7+e*.06,.42,.53],[.88,.7+e*.04,.76]]});for(let t of E){if(T.push(t),t.shape!==`bunch`||e.float()>.45)continue;let n=ci([e.range(-1,1),e.range(0,.7),e.range(-1,1)]);T.push({...t,p:ii(t.p,n,t.size*.7),n:ci(ti(t.n,n)),size:t.size*e.range(.3,.38),shape:`bud`,kind:Cr.Bud,colA:[.6,.15,.28],colB:[.84,.4,.54]})}mo(e,w,g,_,.025,.055,`spray`,e=>[[.3+e*.08,.27,.11],[.5+e*.06,.53,.24]],T,{under:.25,droop:.2,kind:Cr.Sun});let D=[];for(let t=0;t<36;t++){let t=w[e.int(w.length)],n=e.range(0,ro),r=e.range(.2,.9),[i,a]=C(e.float(),e.range(.55,1));D.push({p:[t.c[0]+Math.cos(n)*t.r[0]*r,t.c[1]-t.r[1]*e.range(.1,.6),t.c[2]+Math.sin(n)*t.r[2]*r],n:ci([e.range(-.5,.5),1,e.range(-.5,.5)]),fwd:[Math.cos(n+1),0,Math.sin(n+1)],size:e.range(.06,.075),ao:.95,colA:i,colB:a,shape:`petal`,kind:Cr.Petal,shade:[0,1,0]})}let O=new pi,k=m,A=[.27,.215,.18],j=e.range(0,ro),M=[0,1,2].map(e=>{let t=co(O,r,e,k,h,A);return lo(O,t,1.3,.15,[22,14,9][e],j),t}),N=fo(O,b,e,k,.26);go(e,1.22,.15,T);let P=fo(O,T,e,k,.24,D);return O.finish(t,M,N,1,P,gi.Maple,k)}function vo(e,t){let n=[],r=[],i=e.range(9.5,12.5),a=e.range(2.4,3),o=e.range(1.2,1.9),s=e.range(0,ro),c=[];for(let e=0;e<=10;e++){let t=e/10,n=-.4+(i+.4)*t,r=.25*t*t+.05*Math.sin(t*7+s);c.push([Math.cos(s)*r,n,Math.sin(s)*r])}n.push({pts:c,radii:so(.25,.02,11,.85),level:0,flare:.5}),n.push({pts:c,radii:so(.25,.02,11,.85).map((e,t)=>e*1.45+.05*(1-t/10)),level:0,flare:.65,piece:ei.Sheath,ringPivot:!0});let l=e=>ao(c,(e+.4)/(i+.4)),u=[.028,.085,.066],d=[.045,.135,.088],f=[.105,.235,.12],p=.31,m=0x5bd1e995;for(let e=0;e<t.length;e++)m=ft(m^t.charCodeAt(e));let h=0,g=0,_=0,v=gt(ft(m^625341585)),y=()=>h=ft(m+g++)%64,b=(t,n,i,a,o,s,c)=>{let l=to(s*.8+e.range(-.22,.22)),p=li(u,d,to(l+.1)),m=li(d,f,to(l*1.25-.3+o*.12)),g=ci([c[0]+e.range(-.3,.3),c[1],c[2]+e.range(-.3,.3)]);r.push({p:t,n:g,fwd:n,size:i,shape:`frond`,colA:p,colB:m,kind:wr(h),ride:_,ao:no(.28,1,s**.7)*no(.7,1,o),shade:ci([a[0]*.7,.7,a[2]*.7])})},x=[],S=[],C=o+e.range(1.5,2.1),w=o,T=0,E=0;for(;w<i-.8;){let t=(w-o)/(i-o),r=a*(1-t)**.85*e.range(.9,1.08)+.35,s=Math.max(4,Math.round(no(6.5,4,t)+e.range(-.5,.5))),c=T*.9+e.range(0,1),u=w>=C&&E++%3==0;for(let a=0;a<s;a++){let o=c+a/s*ro+e.range(-.22,.22),d=[Math.cos(o),0,Math.sin(o)],f=[-d[2],0,d[0]],m=r*e.range(.8,1.12),g=u&&a%2==0;y();let C=l(w+e.range(-.12,.12)),T=Er(C[1],i);_=g?0:T.nw;let E=[C],D=no(.36,.1,t),O=no(.12,.3,t);for(let e=1;e<=6;e++){let t=e/6;E.push([C[0]+d[0]*m*t,C[1]-D*m*Math.sin(t*Math.PI*.6)+O*m*t*t*t,C[2]+d[2]*m*t])}if(n.push({pts:E,radii:so(no(.07,.03,t),.012,7),level:2,...g?{}:{piece:ei.WildOnly,pivot:T.pivot,group:h}}),g){let t=ao(E,.8),n=.29*m+.34,r=.13+.035*m,i=[t[0],t[1]+.1+.03*m,t[2]];x.push({c:i,r:[n*e.range(.95,1.08),r,n*e.range(.95,1.08)],weight:1,hue:e.float()}),S.push(h);let a=1+v.int(2);for(let e=0;e<a;e++){let e=o+Math.PI+v.range(-1.3,1.3),t=n*v.range(.15,.4),a=n*v.range(.5,.66);x.push({c:[i[0]+Math.cos(e)*t,i[1]+r*v.range(.75,1),i[2]+Math.sin(e)*t],r:[a,r*.85,a*v.range(.9,1.1)],weight:.85,hue:v.float()}),S.push(h)}}let k=Math.max(2,Math.round(m/.24));for(let r=0;r<k;r++){let i=.14+.82*(r+.5)/k,a=ao(E,i),o=oo(E,i),s=ci(oi(f,o)),c=s[1]<0?[-s[0],-s[1],-s[2]]:s,l=m*(.1+.34*Math.sin(Math.min(1,i*1.15+.1)*Math.PI)*(1-.35*i))*e.range(.85,1.15);for(let r of[-1,1]){let s=ci([o[0]*.72+f[0]*r,o[1]*.72-.16,o[2]*.72+f[2]*r]),u=ii(a,s,l);l>.3&&n.push({pts:[a,ii(a,s,l*.5),u],radii:[.014,.01,.006],level:3,piece:ei.WildOnly,pivot:g?a:T.pivot,group:h});let m=ci(oi(c,s)),_=Math.max(1,Math.round(l/.115));for(let n=0;n<_;n++){let r=(n+.6)/_,o=ii(a,s,l*r),u=to(i*.55+r*.55),f=p*e.range(.85,1.2)*no(1,.8,t),h=n%2==0?1:-1;b(o,ci([s[0]*.8+m[0]*h*.75,s[1]*.8-.1,s[2]*.8+m[2]*h*.75]),f,d,t,u,c),n%2==1?b([o[0],o[1]+.02,o[2]],ci([s[0],s[1]+.25,s[2]]),f*.85,d,t,u,c):b([o[0],o[1]-.03,o[2]],ci([s[0]*.6+d[0]*.25,-.75,s[2]*.6+d[2]*.25]),f*.95,d,t,u*.7,ci([d[0],.35,d[2]]))}b(u,s,p*1.15,d,t,to(i*.55+.6),c)}b([a[0],a[1]+.03,a[2]],ci([o[0],o[1]+.3,o[2]]),p*e.range(.8,1.05),d,t,i*.6,c)}b(E[6],ci([d[0],.25,d[2]]),p*1.3,d,t,1,[0,1,0])}w+=no(.66,.4,t)*e.range(.9,1.15),T++}y(),_=0;for(let e=0;e<40;e++){let t=e/40,n=i-.95+t*.9,r=e*2.4,a=[Math.cos(r),0,Math.sin(r)];b(l(n),ci([a[0],.45+1.6*t,a[2]]),p*no(1.25,.8,t),a,1,.75,ci([a[0]*.5,1,a[2]*.5]))}{let t=l(i-.6);x.push({c:[t[0],t[1],t[2]],r:[.74,.32,.74],weight:1.2,hue:e.float()}),S.push(h),x.push({c:[t[0]+.08,t[1]+.26,t[2]-.06],r:[.46,.26,.46],weight:1,hue:v.float()}),S.push(h)}let D=0,O=0;for(let e of x)D=Math.max(D,e.c[1]+e.r[1]),O=Math.max(O,Math.hypot(e.c[0],e.c[2])+e.r[0]);let k=[0,(C+D)*.5,0],A=[O,(D-C)*.6,O],j=[[.02,.06,.05],[.035,.11,.075],[.07,.19,.1],[.17,.31,.13],[.29,.42,.16]],M=(e,t)=>{let n=to(.05+e*.22+t*.7);return[ho(j,n-.32),ho(j,n+.08)]},N=[];mo(e,x,k,A,.85,.135,`rosette`,M,N,{under:.8,droop:-.2,up:.9,fill:.3,kind:Cr.Sun,tight:!0,own:.8,kindOf:e=>Tr(S[e])});let P=new pi,F=e.range(0,ro),I=[0,1,2].map(e=>{let t=co(P,n,e,i,a,[.21,.155,.125]);return lo(P,t,1.05,.14,[20,12,8][e],F),t}),L=fo(P,r,e,i,p*1.1);go(e,.98,.14,N);let R=fo(P,N,e,i,.3);return P.finish(t,I,L,1,R,gi.Pine,i)}function yo(e,t,n,r){let i=[],a=[],o=5+e.int(4),s=e.range(0,ro),c=e.range(.85,1.15);for(let t=0;t<o;t++){let n=s+t/o*ro+e.range(-.4,.4),r=t===0?1.35:e.range(.6,1.1),l=[Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r)],u=(t===0?e.range(.85,1.1):e.range(.6,.95))*c,d=io(e,[Math.cos(n)*.06,-.15,Math.sin(n)*.06],l,u+.15,4,[l[0],.2,l[2]],.2,.25);i.push({pts:d,radii:so(.035,.012,5),level:2});let f=(t===0?e.range(.42,.52):e.range(.3,.44))*c;a.push({c:[d[4][0],d[4][1]+f*.2,d[4][2]],r:[f,f*e.range(.62,.8),f],weight:1,hue:e.float()})}let l=0,u=0;for(let e of a)l=Math.max(l,e.c[1]+e.r[1]),u=Math.max(u,Math.hypot(e.c[0],e.c[2])+e.r[0]);let d=[0,l*.3,0],f=[u,l*.8,u],p=[[.055,.14,.05],[.1,.23,.07],[.2,.36,.1],[.36,.47,.14]],m=(e,t)=>{let n=to(.1+r*.3+e*.25+t*.4);return[ho(p,n-.2),ho(p,n+.12)]},h=[];if(mo(e,a,d,f,n>0?.6:1.1,.078,`spray`,m,h,{under:.35,droop:.2,fill:.16}),n>0){let t=[[.8,.3,.5],[.93,.5,.68],[.98,.72,.82],[1,.9,.92]];mo(e,a.map(e=>({...e,r:[e.r[0]*1.06,e.r[1]*1.08,e.r[2]*1.06],weight:n})),d,f,.9,.06,`blossom`,(e,n)=>{let r=to(.15+e*.45+n*.4);return[ho(t,r-.3),ho(t,r+.1)]},h,{under:.06,droop:0,up:.75})}let g=[{c:[0,l*.36,0],r:[u*.74,l*.5,u*.74],weight:1,hue:e.float()}],_=5+e.int(3);for(let t=0;t<_;t++){let n=s+t/_*ro+e.range(-.35,.35),r=u*e.range(.38,.56),i=u*e.range(.36,.5);g.push({c:[Math.cos(n)*r,l*e.range(.18,.4),Math.sin(n)*r],r:[i,l*e.range(.28,.4),i],weight:1,hue:e.float()})}let v=[0,l*.3,0],y=[u*.98,l*.6,u*.98],b=n>0?1:r<.3?2:0,x=[[.03,.085,.04],[.055,.14,.05],[.11,.24,.075],[.22,.36,.11]],S=(e,t)=>{let n=to(.05+e*.2+t*.72);return[ho(x,n-.25),ho(x,n+.1)]},C=[];if(mo(e,g,v,y,b?.95:1.15,.07,`spray`,S,C,{under:.4,droop:.1,up:.35,fill:.1,kind:Cr.Sun,tight:!0,own:.6}),b){let t=[[[.7,.31,.44],[.84,.48,.6],[.9,.65,.73],[.92,.79,.82]],[[.75,.52,.56],[.87,.69,.72],[.91,.8,.81],[.93,.86,.86]]][b-1];mo(e,g.map(e=>({...e,r:[e.r[0]*1.05,e.r[1]*1.06,e.r[2]*1.05]})),v,y,.15,.052,`bloom`,(e,n)=>{let r=to(.12+e*.4+n*.45);return[ho(t,r-.3),ho(t,r+.1)]},C,{under:.02,droop:0,up:.8,minUp:-.25,kind:Cr.Bloom,tight:!0})}let w=new pi,T=[0,1].map(e=>co(w,i,e===0?0:1,l,u,[.22,.17,.13])),E=fo(w,h,e,l,.16),D=fo(w,C,e,l,.16);return w.finish(t,T,E,1,D,gi.Shrub)}var bo={Maple:0,Pine:1,Shrub:2,Blossom:3,Boulder:4,Outcrop:5,Slab:6,Spire:7,Stone:8},xo=.7071067811865476;function So(e,t,n){let r=e.stream,i=(t-n)*xo,a=(t+n)*xo,o=(i-r.sMin)/r.step;o=o<0?0:o>r.n-1.001?r.n-1.001:o;let s=Math.floor(o),c=o-s,l=r.data[s*4]*(1-c)+r.data[s*4+4]*c;return Math.abs(a-l)}function Co(t,n=9){let r=t.masks,i=r.res,a=t.size,o=a/(i-1),s=new Uint8Array(i*i),c=[],l=[],u=e=>r.rock[e]>118;for(let r=1;r<i-1;r++)for(let d=1;d<i-1;d++){let f=r*i+d;if(s[f]||!u(f)||So(t,(d/(i-1)-.5)*a,(r/(i-1)-.5)*a)>n)continue;let p=0,m=0,h=0,g=-1e9,_=0,v=0,y=!0;for(l.length=0,l.push(f),s[f]=1;l.length;){let n=l.pop(),r=n%i,o=(n-r)/i;if(p++,m+=r,h+=o,p>420){y=!1;continue}let c=e(t.height,(r/(i-1)-.5)*a,(o/(i-1)-.5)*a);c>g&&(g=c);for(let n=0;n<4;n++){let c=r+(n===0?1:n===1?-1:0),d=o+(n===2?1:n===3?-1:0);if(c<1||d<1||c>=i-1||d>=i-1)continue;let f=d*i+c;u(f)?s[f]||(s[f]=1,l.push(f)):(_+=e(t.height,(c/(i-1)-.5)*a,(d/(i-1)-.5)*a),v++)}}if(!y||p<3||v===0)continue;let b=m/p,x=h/p,S=Math.sqrt(p*o*o/Math.PI);g-_/v<.12*S||c.push({x:(b/(i-1)-.5)*a,z:(x/(i-1)-.5)*a,radius:Math.sqrt(p*o*o/Math.PI),base:_/v,top:g})}return c}function wo(t,n={}){let r=n.extras??1,i=t.vegetation,a=t.height,o=t.seed,s=[],c=[],l=[],u=[],d=[],f=[],p=(e,n,r,i,a,o,p,h,g,_,v)=>{s.push(r,i,a,o),c.push(p),l.push(h,g,_,v),u.push(e),d.push(n&255);let y=0;if(e>=bo.Boulder){let e=So(t,r,a),n=Math.min(1,Math.max(0,(7.5-e)/5));y=Math.max(n*n*(3-2*n)*.85,m(t.masks.wet,r,a))}f.push(y)},m=(e,n,r)=>{let i=t.masks.res,a=Math.min(i-1,Math.max(0,Math.round((n/t.size+.5)*(i-1))));return e[Math.min(i-1,Math.max(0,Math.round((r/t.size+.5)*(i-1))))*i+a]/255},h=gt(o^99538926),g=e=>e<.5?bo.Boulder:e<.72?bo.Outcrop:e<.88?bo.Slab:bo.Spire,_=e=>{let t=.9+.2*e;return[t,t,t*(.985+.03*e)]},v=Co(t);for(let e=0;e<v.length;e++){let t=v[e],n=ht(mt(o,e,81)),r=ht(mt(o,e,82)),i=Math.max(.55,t.radius*1.32),a=n<.62?bo.Boulder:n<.86?bo.Slab:bo.Outcrop,s=Math.max(0,t.top+.06-(t.base+i*.86)),c=_(r);p(a,mt(o,e,83),t.x,t.base-.1*i+s,t.z,i,r*6.2831853,c[0],c[1],c[2],r)}let y=(e,t)=>{for(let n of v){let r=e-n.x,i=t-n.z,a=n.radius*1.5+.4;if(r*r+i*i<a*a)return!0}return!1};for(let n=0;n<i.count;n++){let s=i.species[n],c=i.positions[n*3],l=i.positions[n*3+1],u=i.positions[n*3+2],d=i.scales[n],f=i.rotations[n],v=ht(mt(o,n,161)),b=ht(mt(o,n,162)),x=ht(mt(o,n,163));if(s===bn.Maple){if(p(bo.Maple,mt(o,n,164),c,l-.05,u,d,f,.92+.16*v,.85+.3*b,.9+.2*x,v),b<.7*r){let t=2+Math.floor(x*3);for(let n=0;n<t;n++){let r=v*6.283+n/t*6.283+h.range(-.5,.5),i=h.range(1,2.3)*d,o=c+Math.cos(r)*i,s=u+Math.sin(r)*i,l=h.range(.55,1.25)*d,f=h.float(),m=_(f);p(g(h.float()),h.int(64),o,e(a,o,s)-.12*l,s,l,h.range(0,6.283),m[0],m[1],m[2],f)}}}else if(s===bn.Pine){let e=.88+.2*v;p(bo.Pine,mt(o,n,164),c,l-.05,u,d,f,e,e*(.95+.1*b),e*(.92+.14*x),v)}else if(s===bn.Shrub){let e=v<.3,t=.88+.22*b;p(e?bo.Blossom:bo.Shrub,mt(o,n,164),c,l-.03,u,d,f,t,t*(.94+.12*x),t,b)}else if(s===bn.Boulder){if(y(c,u))continue;let i=_(b);p(g(v),mt(o,n,164),c,l-.12*d,u,d,f,i[0],i[1],i[2],x);let s=Math.floor(x*4*r);for(let n=0;n<s;n++){let n=h.range(0,6.283),r=d*h.range(1,2.4),o=c+Math.cos(n)*r,s=u+Math.sin(n)*r,l=h.range(.14,.36);m(t.masks.wet,o,s)>.6||p(bo.Stone,h.int(64),o,e(a,o,s)-.2*l,s,l,h.range(0,6.283),i[0],i[1],i[2],h.float())}}}if(r>0){let n=1.7/Math.sqrt(r),i=Math.floor(t.size/n),s=t.size*.5;for(let r=0;r<i;r++)for(let c=0;c<i;c++){let i=mt(o^87,c,r),l=-s+(c+ht(i))*n,u=-s+(r+ht(pt(i,1)))*n,d=m(t.masks.scree,l,u);if(d<.3||ht(pt(i,2))>d*.75||m(t.masks.track,l,u)>.1)continue;let f=ht(pt(i,3)),h=.12+.42*f*f,g=ht(pt(i,4)),v=_(g);p(bo.Stone,i>>>8,l,e(a,l,u)-.22*h,u,h,g*6.283,v[0],v[1],v[2],g)}}return{count:c.length,posScale:new Float32Array(s),yaw:new Float32Array(c),tint:new Float32Array(l),family:new Uint8Array(u),variant:new Uint8Array(d),damp:new Float32Array(f)}}var To=e=>e<0?0:e>1?1:e;function Eo(e,t=.25){let n=e.masks,r=n.res,i=e.size,a=new Uint8Array(r*r*4),o=new Uint8Array(r*r*4),s={density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0};for(let t=0;t<r;t++)for(let c=0;c<r;c++){let l=t*r+c;nr(e,(c/(r-1)-.5)*i,(t/(r-1)-.5)*i,s);let u=n.wet[l]/255,d=n.rock[l]/255,f=n.scree[l]/255,p=s.density*(1-To((u-.45)/.3))*(1-To((d-.25)/.35))*(1-.7*To((f-.3)/.5));p=To(p),a[l*4]=Math.round(p*255),a[l*4+1]=Math.round(To(s.height/.5)*255),a[l*4+2]=Math.round(To(s.flowers)*255),a[l*4+3]=n.flowerHue[l];for(let e=0;e<3;e++)o[l*4+e]=Math.round(To(Math.sqrt(s.tint[e]/.25))*255);o[l*4+3]=n.dry[l]}let c=Math.round(i/t),l=new Uint8Array(c*c*2),u=new Float32Array(c*c*2),d=e.vegetation;for(let e=0;e<d.count;e++){let n=d.species[e];if(n!==bn.GrassClump&&n!==bn.FlowerDrift)continue;let r=n===bn.GrassClump?0:1,a=d.positions[e*3],o=d.positions[e*3+2],s=d.scales[e],l=r===0?.42*s+.12:1.5*s+.4,f=(a/i+.5)*c-.5,p=(o/i+.5)*c-.5,m=l/t,h=Math.max(0,Math.floor(f-m)),g=Math.min(c-1,Math.ceil(f+m)),_=Math.max(0,Math.floor(p-m)),v=Math.min(c-1,Math.ceil(p+m));for(let e=_;e<=v;e++)for(let t=h;t<=g;t++){let n=Math.hypot(t-f,e-p)/m;if(n>=1)continue;let i=(1-n*n)*(1-n*n),a=(e*c+t)*2+r;u[a]=r===0?Math.max(u[a],i):Math.min(1,u[a]+i*.7)}}for(let e=0;e<u.length;e++)l[e]=Math.round(To(u[e])*255);return{res:r,a,b:o,fineRes:c,c:l}}function es(t,n,r){let i=t.size,a=Math.ceil(i/r),o=n.res,s=new Float32Array(a*a),c=new Float32Array(a*a),l=new Float32Array(a*a);for(let u=0;u<a;u++)for(let d=0;d<a;d++){let f=-i/2+d*r,p=-i/2+u*r,m=Math.max(0,Math.floor((f/i+.5)*(o-1))-1),h=Math.min(o-1,Math.ceil(((f+r)/i+.5)*(o-1))+1),g=Math.max(0,Math.floor((p/i+.5)*(o-1))-1),_=Math.min(o-1,Math.ceil(((p+r)/i+.5)*(o-1))+1),v=0;for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let r=n.a[(e*o+t)*4];r>v&&(v=r)}let y=1/0,b=-1/0;for(let n=0;n<=6;n++)for(let i=0;i<=6;i++){let a=e(t.height,f+i/6*r,p+n/6*r);a<y&&(y=a),a>b&&(b=a)}let x=u*a+d,S=To((v/255-.1)/.45);s[x]=S<=0?0:Math.min(1,S*S*(3-2*S)+.25),c[x]=y-.3,l[x]=b+1.2}return{n:a,tile:r,maxDensity:s,minY:c,maxY:l}}var ts=[null,null,null,null,`boulder`,`outcrop`,`slab`,`spire`,`stone`];function ns(e,t=4){let n=[],r=[],i=[],a=Math.max(1,t);for(let t=0;t<9;t++){r.push(n.length);let o=t===bo.Stone?Math.max(3,a):t===bo.Boulder?a+1:a;for(let r=0;r<o;r++){let i=gt((e^32485)+t*7919+r*104729),a=`f${t}v${r}`,s,c,l=3,u=!0,d=!1;t===bo.Maple?(s=_o(i,a,r/Math.max(1,o-1)),c=[420,130]):t===bo.Pine?(s=vo(i,a),c=[520,150]):t===bo.Shrub?(s=yo(i,a,0,r/Math.max(1,o-1)),c=[170]):t===bo.Blossom?(s=yo(i,a,.55+.35*i.float(),.5),c=[170]):(s=eo(ts[t],i,a),t===bo.Stone?(c=[42],l=3.5,u=!1,d=!0):(c=[150,50],l=2.5)),n.push({mesh:s,thresholds:c,minPx:l,shadows:u,dieback:d})}i.push(o)}return{infos:n,first:r,count:i}}function rs(e,t={}){let n=performance.now(),r=t.variants??4,i=t.extras??1,a=ns(e.seed,r),o=wo(e,{extras:i}),s=new Uint16Array(o.count);for(let e=0;e<o.count;e++)s[e]=a.first[o.family[e]]+o.variant[e]%a.count[o.family[e]];let c=Eo(e),l=es(e,c,6);return{seed:e.seed,worldSize:e.size,variants:r,extras:i,catalogue:a,placements:o,meshIndex:s,grassFields:c,grassTiles:l,ms:performance.now()-n}}var is=[6,3,1,0],as=e=>Number.isInteger(e)?e.toFixed(1):String(e),os=e=>`vec3f(${e.map(as).join(`, `)})`,ss=`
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
`,cs=`
${g}
${_}
${mi(0)}
${hi}
${ss}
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

const FLOWER0 = ${os(En.flowers[0])};
const FLOWER1 = ${os(En.flowers[1])};
const FLOWER2 = ${os(En.flowers[2])};
const CONV_GAP = ${as(un)};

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
`,ls=`
${h(0)}
${g}
${_}
${mi(1)}
${ss}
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
`,us=`
${ls}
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
`,ds=`
${ls}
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
`,fs={fullDistance:10,fadeStart:105,fadeEnd:150,density:1,flowers:1,capacity:[262144,524288,786432,131072]},ps=24576,ms=256,hs=class{stats={tiles:0,chunks:0,candidates:0,computeMs:0,capacity:0};opts;device;world;conversion;tiles;tileSeed;cullBuf;cullData=new ArrayBuffer(160);chunkBuf;chunkData=new ArrayBuffer(ps*16);bladeBuf;argsBuf;argsInit=new Uint32Array(16);convTex;ownerTex;srcBuf;textures=[];computeBG;computePipe;finalizePipe;bladeBGs=[];pipes=[];base=[];chunkCount=0;lastTick=-1;uploadedAll=!1;srcF32=new Float32Array(ms*8);querySet=null;resolveBuf=null;readBuf=null;readPending=!1;constructor(e,t,n,r,i,a={},o){let s=this.device=e.device;this.world=r,this.conversion=i,this.opts={...fs,...a};let c=o?o.fields:Eo(r);this.tiles=o?o.tiles:es(r,c,6);let l=this.tiles.n;this.tileSeed=new Uint32Array(l*l);for(let e=0;e<l;e++)for(let t=0;t<l;t++)this.tileSeed[e*l+t]=mt(r.seed^27221,t,e);let u=(e,t,n,r,i,a)=>{let o=s.createTexture({label:e,format:t,size:[n,r],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return s.queue.writeTexture({texture:o},i,{bytesPerRow:n*a,rowsPerImage:r},[n,r]),this.textures.push(o),o},d=r.height,f=u(`veg-height`,`r32float`,d.res,d.res,d.heights,4),p=u(`veg-field-a`,`rgba8unorm`,c.res,c.res,c.a,4),m=u(`veg-field-b`,`rgba8unorm`,c.res,c.res,c.b,4),h=u(`veg-field-c`,`rg8unorm`,c.fineRes,c.fineRes,c.c,2),g=i?i.res:1;this.convTex=s.createTexture({label:`veg-conv`,format:`rg32float`,size:[g,g],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this.ownerTex=s.createTexture({label:`veg-conv-owner`,format:`rgba8uint`,size:[g,g],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this.textures.push(this.convTex,this.ownerTex),this.srcBuf=s.createBuffer({label:`veg-conv-sources`,size:ms*8*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let _=this.opts.capacity,v=0;for(let e=0;e<4;e++)this.base.push(v),v+=_[e];this.stats.capacity=v,this.bladeBuf=s.createBuffer({label:`veg-blades`,size:v*48,usage:GPUBufferUsage.STORAGE}),this.argsBuf=s.createBuffer({label:`veg-grass-args`,size:64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});for(let e=0;e<4;e++)this.argsInit[e*4]=e===3?66:is[e]*2+1;this.cullBuf=s.createBuffer({label:`veg-grass-cull`,size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.chunkBuf=s.createBuffer({label:`veg-grass-chunks`,size:ps*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let y=GPUShaderStage.COMPUTE,b=s.createBindGroupLayout({label:`veg-grass-compute`,entries:[{binding:0,visibility:y,buffer:{type:`uniform`}},{binding:1,visibility:y,buffer:{type:`uniform`}},{binding:2,visibility:y,buffer:{type:`read-only-storage`}},{binding:3,visibility:y,buffer:{type:`storage`}},{binding:4,visibility:y,buffer:{type:`storage`}},{binding:5,visibility:y,texture:{sampleType:`unfilterable-float`}},{binding:6,visibility:y,texture:{sampleType:`float`}},{binding:7,visibility:y,texture:{sampleType:`float`}},{binding:8,visibility:y,texture:{sampleType:`float`}},{binding:9,visibility:y,sampler:{type:`filtering`}},{binding:10,visibility:y,texture:{sampleType:`unfilterable-float`}},{binding:11,visibility:y,texture:{sampleType:`uint`}},{binding:12,visibility:y,buffer:{type:`read-only-storage`}}]}),x=s.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});this.computeBG=s.createBindGroup({layout:b,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:{buffer:this.cullBuf}},{binding:2,resource:{buffer:this.chunkBuf}},{binding:3,resource:{buffer:this.bladeBuf}},{binding:4,resource:{buffer:this.argsBuf}},{binding:5,resource:f.createView()},{binding:6,resource:p.createView()},{binding:7,resource:m.createView()},{binding:8,resource:h.createView()},{binding:9,resource:x},{binding:10,resource:this.convTex.createView()},{binding:11,resource:this.ownerTex.createView()},{binding:12,resource:{buffer:this.srcBuf}}]});let S=s.createShaderModule({label:`veg-grass-compute`,code:cs}),C=s.createPipelineLayout({bindGroupLayouts:[b]});this.computePipe=s.createComputePipeline({label:`veg-grass-compute`,layout:C,compute:{module:S,entryPoint:`main`}}),this.finalizePipe=s.createComputePipeline({label:`veg-grass-finalize`,layout:C,compute:{module:S,entryPoint:`finalize`}});let w=s.createBindGroupLayout({label:`veg-blades`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}}]});for(let e=0;e<4;e++)this.bladeBGs.push(s.createBindGroup({layout:w,entries:[{binding:0,resource:{buffer:this.bladeBuf,offset:this.base[e]*48,size:_[e]*48}}]}));let T=s.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,w]}),E=e.formats.gbuffer.map(e=>({format:e})),D=s.createShaderModule({label:`veg-grass`,code:us}),O=s.createShaderModule({label:`veg-flowers`,code:ds}),k={format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`};for(let e=0;e<3;e++)this.pipes.push(s.createRenderPipeline({label:`veg-grass-${e}`,layout:T,vertex:{module:D,entryPoint:`vs`,constants:{SEGMENTS:is[e]}},fragment:{module:D,entryPoint:`fs`,targets:E},primitive:{topology:`triangle-strip`,cullMode:`none`},depthStencil:k}));this.pipes.push(s.createRenderPipeline({label:`veg-flowers`,layout:T,vertex:{module:O,entryPoint:`vs`},fragment:{module:O,entryPoint:`fs`,targets:E},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:k})),s.features.has(`timestamp-query`)&&(this.querySet=s.createQuerySet({type:`timestamp`,count:2}),this.resolveBuf=s.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.readBuf=s.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}get conversionInfo(){let e=this.conversion;return e?[e.res,e.cell,e.tick,1]:[1,1,0,0]}get fieldInfo(){return[this.world.height.res,this.world.masks.res,0,0]}setConversion(e){this.conversion=e,this.uploadedAll=!1,this.lastTick=-1}uploadConversion(){let e=this.conversion;if(!e||e.tick===this.lastTick&&this.uploadedAll)return;let t=this.device.queue,n=e.res,r=n,i=-1;if(!this.uploadedAll)r=0,i=n-1,this.uploadedAll=!0;else{let t=e.sources,a=Math.min(ms,Math.floor(t.length/8));for(let n=0;n<a;n++){let a=n*8,o=t[a+5];if(o!==dn.Growing&&o!==dn.Receding&&!(t[a+7]>=this.lastTick)&&(o!==dn.Free||this.srcF32[a+5]===dn.Free))continue;let s=(o===dn.Free?this.srcF32[a+2]:t[a+2])+8+3,c=o===dn.Free?this.srcF32[a+1]:t[a+1];r=Math.min(r,Math.floor((c-s+e.size*.5)/e.cell)),i=Math.max(i,Math.ceil((c+s+e.size*.5)/e.cell))}r=Math.max(0,r),i=Math.min(n-1,i)}if(i>=r){let a=i-r+1;t.writeTexture({texture:this.convTex,origin:[0,r]},e.margin,{offset:r*n*8,bytesPerRow:n*8,rowsPerImage:a},[n,a]),t.writeTexture({texture:this.ownerTex,origin:[0,r]},e.owner,{offset:r*n*4,bytesPerRow:n*4,rowsPerImage:a},[n,a])}this.srcF32.fill(0),this.srcF32.set(e.sources.subarray(0,Math.min(e.sources.length,this.srcF32.length))),t.writeBuffer(this.srcBuf,0,this.srcF32),this.lastTick=e.tick}prepare(e,t,n,r){let i=this.opts,a=this.tiles,o=a.n,s=this.world.size*.5,c=this.device.queue;this.uploadConversion();let l=r/2687,u=i.fullDistance*l,d=i.fadeStart*Math.max(l,.6),f=i.fadeEnd*Math.max(l,.6),p=new DataView(this.chunkData),m=32768,h=0,g=0,_=Math.max(0,Math.floor((t[0]-f+s)/6)),v=Math.min(o-1,Math.floor((t[0]+f+s)/6)),y=Math.max(0,Math.floor((t[2]-f+s)/6)),b=Math.min(o-1,Math.floor((t[2]+f+s)/6));for(let e=y;e<=b&&h<ps;e++)for(let r=_;r<=v;r++){let c=e*o+r,l=a.maxDensity[c];if(l<=0)continue;let _=-s+r*6,v=-s+e*6,y=_+6,b=v+6,x=t[0]<_?_-t[0]:t[0]>y?t[0]-y:0,S=t[2]<v?v-t[2]:t[2]>b?t[2]-b:0,C=t[1]<a.minY[c]?a.minY[c]-t[1]:t[1]>a.maxY[c]?t[1]-a.maxY[c]:0,w=Math.hypot(x,C,S);if(w>=f||!oa(n,0,_-.7,a.minY[c],v-.7,y+.7,a.maxY[c],b+.7))continue;let T=Math.min(1,ca(w,u,d,f)*i.density),E=Math.min(128,Math.ceil(T*l*m/256));if(!(E<=0)){g++;for(let e=0;e<E&&h<ps;e++,h++){let t=h*16;p.setFloat32(t,_,!0),p.setFloat32(t+4,v,!0),p.setUint32(t+8,e*256,!0),p.setUint32(t+12,this.tileSeed[c],!0)}}}this.chunkCount=h,this.stats.tiles=g,this.stats.chunks=h,this.stats.candidates=h*256,h>0&&c.writeBuffer(this.chunkBuf,0,this.chunkData,0,h*16);let x=new DataView(this.cullData);for(let e=0;e<24;e++)x.setFloat32(e*4,n[e],!0);for(let e=0;e<4;e++)x.setUint32(96+e*4,this.base[e],!0),x.setUint32(112+e*4,i.capacity[e],!0);x.setFloat32(128,7.5*l,!0),x.setFloat32(132,30*l,!0),x.setFloat32(136,i.density,!0),x.setFloat32(140,i.flowers,!0),x.setFloat32(144,6,!0),x.setFloat32(148,m,!0),x.setFloat32(152,.62,!0),x.setFloat32(156,0,!0),c.writeBuffer(this.cullBuf,0,this.cullData),c.writeBuffer(this.argsBuf,0,this.argsInit),this.grassU[0]=u,this.grassU[1]=d,this.grassU[2]=f,this.grassU[3]=i.density;let S=this.querySet&&!this.readPending,C=e.beginComputePass(S?{timestampWrites:{querySet:this.querySet,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}:void 0);C.setBindGroup(0,this.computeBG),h>0&&(C.setPipeline(this.computePipe),C.dispatchWorkgroups(h)),C.setPipeline(this.finalizePipe),C.dispatchWorkgroups(1),C.end(),S&&(e.resolveQuerySet(this.querySet,0,2,this.resolveBuf,0),e.copyBufferToBuffer(this.resolveBuf,0,this.readBuf,0,16)),this.timedThisFrame=!!S}grassU=new Float32Array(4);timedThisFrame=!1;distances(e){let t=this.opts,n=e/2687;return[t.fullDistance*n,t.fadeStart*Math.max(n,.6),t.fadeEnd*Math.max(n,.6),t.density]}afterSubmit(){if(!this.timedThisFrame||!this.readBuf)return;this.readPending=!0;let e=this.readBuf;e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigInt64Array(e.getMappedRange()),n=Number(t[1]-t[0])/1e6;n>=0&&n<100&&(this.stats.computeMs=this.stats.computeMs===0?n:this.stats.computeMs*.9+n*.1),e.unmap(),this.readPending=!1}).catch(()=>{this.readPending=!1})}draw(e,t,n){if(this.chunkCount!==0){e.setBindGroup(0,t),e.setBindGroup(1,n);for(let t=0;t<4;t++)e.setPipeline(this.pipes[t]),e.setBindGroup(2,this.bladeBGs[t]),e.drawIndirect(this.argsBuf,t*16)}}dispose(){for(let e of this.textures)e.destroy();this.bladeBuf.destroy(),this.argsBuf.destroy(),this.cullBuf.destroy(),this.chunkBuf.destroy(),this.srcBuf.destroy(),this.querySet?.destroy(),this.resolveBuf?.destroy(),this.readBuf?.destroy()}};function gs(e,t,n,r={}){let a=performance.now(),o=e.device,s=o.createBindGroupLayout({label:`veg-uniforms`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),c=o.createBuffer({label:`veg-uniforms`,size:608,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=o.createBindGroup({layout:s,entries:[{binding:0,resource:{buffer:c}}]}),u=new Float32Array(152),d=r.data??rs(t,{variants:r.variants,extras:r.extras});if(d.seed!==t.seed||d.worldSize!==t.size||d.variants!==(r.variants??4)||d.extras!==(r.extras??1))throw Error(`createVegetation: opts.data was prepared for another world or with other variants / extras`);let f=d.catalogue,p=d.placements,m=d.meshIndex,h=new ba(e,s,f.infos);h.setInstances(p.count,p.posScale,p.yaw,p.tint,m,t.size,p.damp);let g=0;for(let e of f.infos)g+=e.mesh.indices.length/3;let _=new hs(e,s,c,t,n,r.grass,{fields:d.grassFields,tiles:d.grassTiles}),v=r.grassEnabled??!0,y=r.staticsEnabled??!0,b={staticInstances:p.count,staticVisible:0,staticShadowCasters:0,staticTriangles:0,staticShadowTriangles:0,staticDrawCalls:0,staticTurning:0,grassTiles:0,grassCandidates:0,grassComputeMs:0,cpuMs:0,buildMs:performance.now()-a,catalogueTriangles:g},x=new Float32Array(16),S=new Float32Array(16),C=new Float32Array(16),w=new Float32Array(24),T=new Float32Array(16),E=new Float32Array(3),D={x:.8,z:.6,strength:1,speed:5.5},O=-1,k=0,A=0,j=!1;return{hooks:{get groundCover(){return v},prepare(e){if(!y||!j)return;let t=e.cascades,r=Math.min(t.count,4);for(let e=0;e<r;e++)T[e*4]=t.spheres[e*4],T[e*4+1]=t.spheres[e*4+1],T[e*4+2]=t.spheres[e*4+2],T[e*4+3]=t.spheres[e*4+3]*1.03+.5;h.prepare({eye:E,planes:w,pxPerRad:k,cascadeSpheres:T,cascadeCount:r,toLight:t.toLight,wetness:A,conversion:n,conversionGap:un});let i=h.stats;b.staticVisible=i.instances,b.staticShadowCasters=i.shadowInstances,b.staticTurning=i.turning},gbuffer(e,t){y&&(h.draw(e,t.frameBindGroup,l,0),b.staticTriangles=h.stats.triangles,b.staticShadowTriangles=h.stats.shadowTriangles,b.staticDrawCalls=h.stats.drawCalls),v&&_.draw(e,t.frameBindGroup,l)},shadow(e,t,n){y&&h.draw(e,t.frameBindGroup,l,n+1)}},update:function(n){let r=performance.now(),a=n.camera,s=e.canvas.width,l=e.canvas.height,d=s/l;i.lookAt(x,a.eye,a.target,a.up??[0,1,0]),i.perspectiveReverseZ(S,a.fovY,d,a.near),i.mul(C,S,x),U(w,C);let f=l/(2*Math.tan(a.fovY*.5));if(E[0]=a.eye[0],E[1]=a.eye[1],E[2]=a.eye[2],k=f,A=n.wetness??0,j=!0,n.wind){let e=Math.hypot(n.wind.direction[0],n.wind.direction[1])||1;D.x=n.wind.direction[0]/e,D.z=n.wind.direction[1]/e,D.strength=n.wind.strength,D.speed=n.wind.gustSpeed??5.5}let p=n.time,m=O<0||Math.abs(p-O)>.25?p:O;O=p;let h=Math.min(32,n.flatteners?n.flattenerCount??Math.floor(n.flatteners.length/4):0),g=_.distances(f),y=_.conversionInfo,T=_.fieldInfo;u[0]=D.x,u[1]=D.z,u[2]=D.strength,u[3]=D.speed,u[4]=p,u[5]=m,u[6]=t.size,u[7]=h,u[8]=g[0],u[9]=g[1],u[10]=g[2],u[11]=g[3],u[12]=y[0],u[13]=y[1],u[14]=y[2],u[15]=y[3],u[16]=a.eye[0],u[17]=a.eye[1],u[18]=a.eye[2],u[19]=f,u[20]=T[0],u[21]=T[1],u[22]=T[2],u[23]=T[3];for(let e=0;e<h*4;e++)u[24+e]=n.flatteners[e];if(o.queue.writeBuffer(c,0,u),v){let e=o.createCommandEncoder({label:`veg-grass`});_.prepare(e,a.eye,w,f),o.queue.submit([e.finish()]),_.afterSubmit(),b.grassTiles=_.stats.tiles,b.grassCandidates=_.stats.candidates,b.grassComputeMs=_.stats.computeMs}b.cpuMs=performance.now()-r},stats:b,setEnabled(e,t){e===`grass`?v=t:y=t},setConversion(e){n=e,_.setConversion(e)},dispose(){h.dispose(),_.dispose(),c.destroy()}}}var G={Ivory:0,Gunmetal:1,Gold:2,Roof:3,Emit:4,Facade:5,Sign:6,Glass:7,Slate:8,Cloth:9,Foliage:10,Rubber:11,Steel:12},_s={Frame:0,Shell:1,Extrude:2,Rise:3,Arm:4,Span:5,Head:6,Step:7},vs=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ys=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],bs=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],xs=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Ss=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Cs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ws=e=>Math.hypot(e[0],e[1],e[2]),Ts=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},Es=e=>e<0?0:e>1?1:e,ec=e=>Math.max(-127,Math.min(127,Math.round(e*127))),tc=e=>Math.max(0,Math.min(255,Math.round(e))),nc={x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,0,0]},rc=(e,t)=>[e.x[0]*t[0]+e.y[0]*t[1]+e.z[0]*t[2]+e.t[0],e.x[1]*t[0]+e.y[1]*t[1]+e.z[1]*t[2]+e.t[1],e.x[2]*t[0]+e.y[2]*t[1]+e.z[2]*t[2]+e.t[2]],ic=(e,t)=>[e.x[0]*t[0]+e.y[0]*t[1]+e.z[0]*t[2],e.x[1]*t[0]+e.y[1]*t[1]+e.z[1]*t[2],e.x[2]*t[0]+e.y[2]*t[1]+e.z[2]*t[2]];function ac(e,t){return{x:ic(e,t.x),y:ic(e,t.y),z:ic(e,t.z),t:rc(e,t.t)}}var oc=class{cap=8192;buf=new ArrayBuffer(this.cap*36);f32=new Float32Array(this.buf);u8a=new Uint8Array(this.buf);i8a=new Int8Array(this.buf);vertexCount=0;frameIdx=[[]];shellIdx=[[]];lod=0;minY=1/0;maxY=-1/0;maxR=0;mtl=G.Gunmetal;stage=_s.Shell;reveal=0;seed=0;par=[0,0,0,0];col=[1,1,1];ao=1;xf=nc;detail=0;beginLod(e){for(this.lod=e,this.detail=e;this.frameIdx.length<=e;)this.frameIdx.push([]),this.shellIdx.push([]);this.xf=nc}set(e,t,n=[0,0,0,0]){return this.mtl=e,this.col=t,this.par=n,this}with(e,t){let n=this.xf;this.xf=ac(n,e),t(),this.xf=n}grow(){this.cap*=2;let e=new ArrayBuffer(this.cap*36);new Uint8Array(e).set(this.u8a),this.buf=e,this.f32=new Float32Array(e),this.u8a=new Uint8Array(e),this.i8a=new Int8Array(e)}v(e,t,n=0,r=0,i=0,a=this.ao){this.vertexCount>=this.cap&&this.grow();let o=rc(this.xf,e),s=Ts(ic(this.xf,t)),c=this.vertexCount++,l=c*36,u=l>>2;this.f32[u]=o[0],this.f32[u+1]=o[1],this.f32[u+2]=o[2],this.f32[u+3]=n,this.f32[u+4]=r,this.i8a[l+20]=ec(s[0]),this.i8a[l+21]=ec(s[1]),this.i8a[l+22]=ec(s[2]),this.i8a[l+23]=ec(i),this.u8a[l+24]=tc(Es(this.col[0])*255),this.u8a[l+25]=tc(Es(this.col[1])*255),this.u8a[l+26]=tc(Es(this.col[2])*255),this.u8a[l+27]=tc(Es(a)*255),this.u8a[l+28]=this.mtl,this.u8a[l+29]=this.stage,this.u8a[l+30]=tc((this.reveal+32)*2),this.u8a[l+31]=tc(this.seed),this.u8a[l+32]=tc(this.par[0]),this.u8a[l+33]=tc(this.par[1]),this.u8a[l+34]=tc(this.par[2]),this.u8a[l+35]=tc(this.par[3]),o[1]<this.minY&&(this.minY=o[1]),o[1]>this.maxY&&(this.maxY=o[1]);let d=Math.hypot(o[0],o[2]);return d>this.maxR&&(this.maxR=d),c}pos(e){let t=e*36>>2;return[this.f32[t],this.f32[t+1],this.f32[t+2]]}nrm(e){let t=e*36;return[this.i8a[t+20],this.i8a[t+21],this.i8a[t+22]]}tri(e,t,n){let r=this.pos(e),i=Cs(ys(this.pos(t),r),ys(this.pos(n),r)),a=vs(vs(this.nrm(e),this.nrm(t)),this.nrm(n)),o=this.stage===_s.Frame?this.frameIdx[this.lod]:this.shellIdx[this.lod];Ss(i,a)>=0?o.push(e,t,n):o.push(e,n,t)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}face(e,t,n=[[0,0],[1,0],[1,1],[0,1]],r=0){let i=e.map((e,i)=>this.v(e,t,n[i][0],n[i][1],r));this.quad(i[0],i[1],i[2],i[3])}box(e,t,n={}){let r=this.detail===0?Math.min(n.bevel??0,t[0]*.5,t[1]*.5,t[2]*.5):0,i=n.top??!0,a=n.bottom??!1,o=n.skip??0,s=n.uvOrigin??[0,0],c=(e,t)=>e===1?t>0?i:a:!(o>>(e===0?0:2)+(t>0?0:1)&1),l=(n,r,i)=>n===1?[i[0]-e[0]+t[0]+s[0],i[2]-e[2]+t[2]+s[1]]:[(n===0?(i[2]-e[2])*-r:(i[0]-e[0])*r)+(n===0?t[2]:t[0])+s[0],i[1]-e[1]+t[1]+s[1]],u=(e,t)=>e===0?[t,0,0]:e===1?[0,t,0]:[0,0,t],d=(n,i)=>[0,1,2].map(a=>e[a]+n[a]*(t[a]-(a===i?0:r)));for(let e=0;e<3;e++)for(let t of[1,-1]){if(!c(e,t))continue;let n=(e+1)%3,r=(e+2)%3,i=u(e,t),a=(i,a)=>{let o=[0,0,0];return o[e]=t,o[n]=i,o[r]=a,d(o,e)},o=[a(-1,-1),a(1,-1),a(1,1),a(-1,1)].map(n=>{let r=l(e,t,n);return this.v(n,i,r[0],r[1],0)});this.quad(o[0],o[1],o[2],o[3])}if(!(r<=0)){for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[1,-1])for(let i of[1,-1]){if(!c(e,r)&&!c(t,i))continue;let a=(a,o,s)=>{let c=[0,0,0];c[e]=r,c[t]=i,c[n]=a;let f=d(c,o),p=l(o,s,f);return this.v(f,u(o,s),p[0],p[1],1)},o=a(-1,e,r),s=a(1,e,r),f=a(1,t,i),p=a(-1,t,i);this.quad(o,s,f,p)}}for(let e of[1,-1])for(let t of[1,-1])for(let n of[1,-1]){if(t<0&&!a)continue;let r=[e,t,n],i=[0,1,2].map(e=>{let t=d(r,e),n=l(e,r[e],t);return this.v(t,u(e,r[e]),n[0],n[1],1)});this.tri(i[0],i[1],i[2])}}}tube(e,t,n,r={}){let i=e.length;if(i<2)return;n=Math.max(3,this.detail>=2?Math.min(n,4):this.detail===1?Math.min(n,6):n);let a=e=>typeof t==`number`?t:t[e],o=t=>Ts(ys(e[Math.min(i-1,t+1)],e[Math.max(0,t-1)])),s=o(0),c=Ts(Cs(Math.abs(s[1])<.9?[0,1,0]:[1,0,0],s)),l=[],u=0;for(let t=0;t<i;t++){let i=o(t);c=Ts(ys(c,bs(i,Ss(c,i))));let d=Cs(i,c);t>0&&(u+=ws(ys(e[t],e[t-1])));let f=[],p=a(t);for(let i=0;i<=n;i++){let a=i/n*Math.PI*2,o=vs(bs(c,Math.cos(a)),bs(d,Math.sin(a)));f.push(this.v(xs(e[t],o,p),o,i/n*2*Math.PI*p,u,r.edge??0))}l.push(f),s=i}for(let e=0;e<i-1;e++)for(let t=0;t<n;t++)this.quad(l[e][t],l[e][t+1],l[e+1][t+1],l[e+1][t]);let d=(t,i)=>{let s=bs(o(t),i),c=this.v(e[t],s,0,0,r.edge??0),u=a(t),d=[];for(let e=0;e<=n;e++)d.push(this.vRaw(this.rawPos(l[t][e]),ic(this.xf,s),0,u,r.edge??0));for(let e=0;e<n;e++)this.tri(c,d[e],d[e+1])};r.capStart&&d(0,-1),r.capEnd&&d(i-1,1)}rawPos(e){return this.pos(e)}vRaw(e,t,n,r,i){let a=this.xf;this.xf=nc;let o=this.v(e,t,n,r,i);return this.xf=a,o}lathe(e,t,n={}){t=Math.max(4,this.detail>=2?Math.min(t,6):this.detail===1?Math.min(t,10):t);let r=e.length,i=t=>{if(t<0||t>=r-1)return null;let n=e[t+1][0]-e[t][0],i=e[t+1][1]-e[t][1],a=Math.hypot(n,i);return a<1e-6?null:[i/a,-n/a]},a=[],o=0;for(let s=0;s<r;s++){let r=i(s-1),c=i(s),l=(r?r[0]:0)+(c?c[0]:0),u=(r?r[1]:0)+(c?c[1]:0),d=Math.hypot(l,u)||1;l/=d,u/=d,s>0&&(o+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]));let f=[],p=+!!n.edgeAt?.includes(s);for(let n=0;n<=t;n++){let r=n/t*Math.PI*2,i=Math.cos(r),a=Math.sin(r),c=e[s][0];f.push(this.v([i*c,e[s][1],a*c],[i*l,u,a*l],n/t*2*Math.PI*Math.max(c,.05),o,p))}a.push(f)}for(let e=0;e<r-1;e++)if(i(e))for(let n=0;n<t;n++)this.quad(a[e][n],a[e][n+1],a[e+1][n+1],a[e+1][n])}slab(e,t,n,r,i={}){let a=e.length,o=e=>Ts(typeof n[0]==`number`?n:n[e]),s=o(0),c=this.detail===0?Math.min(r*.45,.03):0,l=0,u=[];for(let n=0;n<a;n++){n>0&&(l+=ws(ys(e[n],e[n-1]))),s=o(n);let i=ys(e[n],t[n]),a=ws(i),d=Ts(i),f=[],p=(e,t,n,r,i,a)=>f.push(this.v(xs(e,s,t),n,r,i,a)),m=xs(e[n],d,-c),h=xs(t[n],d,c);p(h,r,s,l,0,0),p(m,r,s,l,a,0),p(e[n],r-c,d,l,0,0),p(e[n],-r+c,d,l,r*2,0),p(m,-r,bs(s,-1),l,a,0),p(h,-r,bs(s,-1),l,0,0),p(t[n],-r+c,bs(d,-1),l,0,0),p(t[n],r-c,bs(d,-1),l,r*2,0),c>0&&(p(m,r,s,l,a,1),p(e[n],r-c,d,l,0,1),p(e[n],-r+c,d,l,0,1),p(m,-r,bs(s,-1),l,a,1),p(h,-r,bs(s,-1),l,0,1),p(t[n],-r+c,bs(d,-1),l,0,1),p(t[n],r-c,bs(d,-1),l,0,1),p(h,r,s,l,0,1)),u.push(f)}let d=c>0?8:4;for(let e=0;e<a-1;e++)for(let t=0;t<d;t++)this.quad(u[e][t*2],u[e][t*2+1],u[e+1][t*2+1],u[e+1][t*2]);if(i.capEnds??!0)for(let[n,i]of[[0,-1],[a-1,1]]){let i=n===0?1:a-2;s=o(n);let c=bs(Ts(ys(e[n],e[i])),1),l=ws(ys(e[n],t[n]));this.face([xs(t[n],s,r),xs(e[n],s,r),xs(e[n],s,-r),xs(t[n],s,-r)],c,[[0,0],[l,0],[l,r*2],[0,r*2]],0)}}patch(e,t,n,r,i=!1,a=!1,o){let s=[],c=.001;for(let l=0;l<=t;l++){let u=[];for(let s=0;s<=e;s++){let d=s/e,f=l/t,p=n(d,f),m=ys(n(Math.min(1,d+c),f),n(Math.max(0,d-c),f)),h=Ts(Cs(ys(n(d,Math.min(1,f+c)),n(d,Math.max(0,f-c))),m));(o?Ss(h,o(p))<0:h[1]<0)&&(h=bs(h,-1)),i&&(h=bs(h,-1));let g=r(d,f,p);u.push(this.v(p,h,g[0],g[1],a&&l===t?1:0))}s.push(u)}for(let n=0;n<t;n++)for(let t=0;t<e;t++)this.quad(s[n][t],s[n][t+1],s[n+1][t+1],s[n+1][t])}lights=[];finish(e,t){let n=[],r=[];for(let e=0;e<this.frameIdx.length;e++){let t=n.length;for(let t of this.frameIdx[e])n.push(t);for(let t of this.shellIdx[e])n.push(t);r.push({first:t,frameCount:this.frameIdx[e].length,count:n.length-t})}let i=Math.min(this.minY,0),a=Math.max(this.maxY,.01),o=(i+a)*.5;return{name:e,vertices:this.buf.slice(0,this.vertexCount*36),vertexCount:this.vertexCount,indices:new Uint32Array(n),lods:r,lodPx:t,radius:Math.hypot(this.maxR,(a-i)*.5),centerY:o,height:a,minY:i,reach:this.maxR,lights:this.lights}}};function sc(e,t,n,r,i,a,o){let s=[];for(let c=0;c<=o;c++){let l=i+(a-i)*c/o;s.push(vs(e,vs(bs(t,Math.cos(l)*r),bs(n,Math.sin(l)*r))))}return s}var cc=`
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
`,lc=`
${cc}
${x}
${v}
@group(2) @binding(1) var atlasTex: texture_2d<f32>;
@group(2) @binding(2) var atlasSamp: sampler;

const M_IVORY = 0u; const M_GUNMETAL = 1u; const M_GOLD = 2u; const M_ROOF = 3u; const M_EMIT = 4u; const M_FACADE = 5u;
const M_SIGN = 6u; const M_GLASS = 7u; const M_SLATE = 8u; const M_CLOTH = 9u; const M_FOLIAGE = 10u; const M_RUBBER = 11u;
const M_STEEL = 12u;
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
const EDGE_WHITE = vec3f(1.0, 0.80, 0.52);
const EDGE_AMBER = vec3f(1.0, 0.43, 0.085);
const EDGE_RED = vec3f(0.85, 0.13, 0.025);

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
      // satin lacquered plate: panels with a raised field, recessed joints with a gold inlay in every third one,
      // flush fasteners, the odd louvred vent, dirt run-off, splash grime at the foot, chipped edges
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
      // the gold inlay: a brushed strip set into every third horizontal joint
      let jy = (fract(uv.y / cs.y + 0.5) - 0.5) * cs.y;
      let jk = i32(floor(uv.y / cs.y + 0.5));
      let inlay = aaLine(jy, 0.016, px) * select(0.0, 1.0, (jk % 3) == 1);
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
      c = mix(c, vec3f(0.80, 0.58, 0.26), inlay);
      c = mix(c, vec3f(0.085, 0.082, 0.08), wear * 0.75);                            // lacquer chipped to the metal
      m.albedo = c;
      m.rough = mix(0.36 + 0.10 * nMid + 0.12 * streak + 0.2 * wear + 0.06 * nFine + 0.25 * foot, 0.28, inlay);
      m.metal = max(wear * 0.7, inlay);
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
        base = mix(base * 0.85, vec3f(0.80, 0.58, 0.26), g * lodT);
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
        base = mix(base * 0.85, vec3f(0.80, 0.58, 0.26), g * lodT);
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
      let sill = aaLine(sillD - 0.03, 0.022, px) * aaStep(min(wp.x, 1.0 - wp.x) * ws.x + 0.05, px);
      wall = mix(wall, vec3f(0.78, 0.55, 0.22), sill * 0.9); rough = mix(rough, 0.3, sill); metal = mix(metal, 1.0, sill);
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
      c = mix(c, vec3f(0.80, 0.58, 0.26), pull); rough = mix(rough, 0.28, pull); metal = mix(metal, 1.0, pull);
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
      if (style == 0u) {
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
      c = mix(c, vec3f(0.62, 0.42, 0.14), smoothstep(0.5, 0.9, i.edge));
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
`,uc=`
${cc}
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
`,dc=5,fc=4,pc=16;function mc(e,t,n,r,i){for(let a=0;a<6;a++){let o=a*4;if(e[o]*t+e[o+1]*n+e[o+2]*r+e[o+3]<-i)return!1}return!0}function hc(e,t,n,r,i,a,o){let s=i[a]-e,c=i[a+1]-t,l=i[a+2]-n,u=-(s*o[0]+c*o[1]+l*o[2]);u<0&&(u=0);let d=s+o[0]*u,f=c+o[1]*u,p=l+o[2]*u,m=i[a+3]+r;return d*d+f*f+p*p<=m*m}function gc(e,t,n){let r=0;for(;r<t.length&&r<n-1&&e<t[r];)r++;return r}var _c=class{stats={instances:0,shadowInstances:0,triangles:0,shadowTriangles:0,drawCalls:0};device;infos;vb;ib;baseVertex=[];baseIndex=[];instBuf;instData;cap;bgl;bg;atlasView;sampler;pipe;pipeShadow;pipeBuild;pipeShadowBuild;ready;isReady=!1;segCount;segOffset;mask=new Uint8Array;lodOf=new Uint8Array;constructor(e,t,n,r){let i=this.device=e.device;this.infos=n,this.atlasView=r;let a=0,o=0;for(let e of n)this.baseVertex.push(a/36),this.baseIndex.push(o),a+=e.mesh.vertices.byteLength,o+=e.mesh.indices.length;this.vb=i.createBuffer({label:`decor-vb`,size:Math.max(a,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.ib=i.createBuffer({label:`decor-ib`,size:Math.max(o*4,4),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),n.forEach((e,t)=>{i.queue.writeBuffer(this.vb,this.baseVertex[t]*36,e.mesh.vertices),i.queue.writeBuffer(this.ib,this.baseIndex[t]*4,e.mesh.indices)}),this.cap=2048,this.instData=new Float32Array(this.cap*pc),this.instBuf=i.createBuffer({label:`decor-instances`,size:this.cap*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bgl=i.createBindGroupLayout({label:`decor`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),this.sampler=i.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:8}),this.makeBindGroup(),this.segCount=new Uint32Array(dc*n.length*fc*2),this.segOffset=new Uint32Array(dc*n.length*fc*2);let s=i.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,this.bgl]}),c=[{arrayStride:36,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x2`},{shaderLocation:2,offset:20,format:`snorm8x4`},{shaderLocation:3,offset:24,format:`unorm8x4`},{shaderLocation:4,offset:28,format:`unorm8x4`},{shaderLocation:5,offset:32,format:`unorm8x4`}]}],l=i.createShaderModule({label:`decor-gbuffer`,code:lc}),u=i.createShaderModule({label:`decor-shadow`,code:uc}),d=t=>i.createRenderPipelineAsync({label:t?`decor-gbuffer-build`:`decor-gbuffer`,layout:s,vertex:{module:l,entryPoint:`vs`,buffers:c},fragment:{module:l,entryPoint:t?`fsPrint`:`fs`,targets:e.formats.gbuffer.map(e=>({format:e})),constants:{BUILDING:+!!t}},primitive:{cullMode:t?`none`:`back`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}}),f={format:e.formats.shadow,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:2};this.ready=Promise.all([d(!1),d(!0),i.createRenderPipelineAsync({label:`decor-shadow`,layout:s,vertex:{module:u,entryPoint:`vs`,buffers:c},primitive:{cullMode:`none`},depthStencil:f}),i.createRenderPipelineAsync({label:`decor-shadow-build`,layout:s,vertex:{module:u,entryPoint:`vsBuild`,buffers:c},fragment:{module:u,entryPoint:`fsBuild`,targets:[]},primitive:{cullMode:`none`},depthStencil:f})]).then(([e,t,n,r])=>{this.pipe=e,this.pipeBuild=t,this.pipeShadow=n,this.pipeShadowBuild=r,this.isReady=!0},e=>{console.error(`decor: pipeline creation failed`,e)})}makeBindGroup(){this.bg=this.device.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.instBuf}},{binding:1,resource:this.atlasView},{binding:2,resource:this.sampler}]})}prepare(e,t,n,r,i,a){let o=this.infos,s=o.length,c=this.segCount,l=this.segOffset;c.fill(0),this.mask.length<n&&(this.mask=new Uint8Array(n*2+64),this.lodOf=new Uint8Array(n*2+64));let u=this.mask,d=this.lodOf,f=this.stats,p=e.eye;f.instances=0,f.shadowInstances=0,f.triangles=0,f.shadowTriangles=0,f.drawCalls=0;let m=(e,t,n,r)=>(e*s+t)*fc+n<<1|r;for(let s=0;s<n;s++){let n=t[s],l=n*pc,h=i[n],g=o[h],_=g.mesh,v=r[l],y=r[l+1]+_.centerY,b=r[l+2],x=_.radius,S=Math.hypot(v-p[0],y-p[1],b-p[2]),C=_.height*e.pxPerRad/Math.max(S,.5),w=0;if(C>=g.minPx&&(mc(e.planes,v,y,b,x)&&(w=1),g.shadows&&C>=6))for(let t=0;t<e.cascadeCount;t++)hc(v,y,b,x,e.cascadeSpheres,t*4,e.toLight)&&(w|=2<<t);if(u[s]=w,w===0)continue;let T=gc(C,_.lodPx,_.lods.length),E=a[n];d[s]=T,w&1&&(f.instances++,c[m(0,h,T,E)]++);for(let t=0;t<e.cascadeCount;t++)w&2<<t&&(f.shadowInstances++,c[m(t+1,h,Math.min(_.lods.length-1,T+ +(t>=2)),E)]++)}let h=0;for(let e=0;e<c.length;e++)l[e]=h,h+=c[e],c[e]=0;if(h>this.cap){for(;this.cap<h;)this.cap*=2;this.instData=new Float32Array(this.cap*pc),this.instBuf.destroy(),this.instBuf=this.device.createBuffer({label:`decor-instances`,size:this.cap*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.makeBindGroup()}let g=this.instData;for(let s=0;s<n;s++){let n=u[s];if(n===0)continue;let f=t[s],p=i[f],h=d[s],_=a[f],v=o[p].mesh.lods.length,y=f*pc;for(let t=0;t<1+e.cascadeCount;t++){if(!(n&1<<t))continue;let e=m(t,p,t===0?h:Math.min(v-1,h+ +(t>=3)),_),i=(l[e]+c[e]++)*pc;for(let e=0;e<pc;e++)g[i+e]=r[y+e]}}h>0&&this.device.queue.writeBuffer(this.instBuf,0,g,0,h*pc)}draw(e,t,n,r){if(!this.isReady)return;let i=this.infos.length,a=r>0,o=this.stats,s=!1,c=0;for(let l=1;l>=0;l--){let u=!1;for(let d=0;d<i;d++){let f=this.infos[d].mesh;for(let p=0;p<f.lods.length;p++){let m=(r*i+d)*fc+p<<1|l,h=this.segCount[m];if(h===0)continue;let g=f.lods[p],_=l?g.first+g.frameCount:g.first,v=l?g.count-g.frameCount:g.count;v!==0&&(u||=(e.setPipeline(a?l?this.pipeShadow:this.pipeShadowBuild:l?this.pipe:this.pipeBuild),!0),s||=(e.setBindGroup(0,t),e.setBindGroup(1,n),e.setBindGroup(2,this.bg),e.setVertexBuffer(0,this.vb),e.setIndexBuffer(this.ib,`uint32`),!0),e.drawIndexed(v,h,this.baseIndex[d]+_,this.baseVertex[d],this.segOffset[m]),c+=v/3*h,o.drawCalls++)}}}a?o.shadowTriangles+=c:o.triangles+=c}dispose(){this.vb.destroy(),this.ib.destroy(),this.instBuf.destroy()}},vc=.5523;function yc(e,t=1,n=1,r=0,i=0){let a=new Path2D,o=0,s=e.length;for(;o<s;)switch(e[o]){case 0:a.moveTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 1:a.lineTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 2:a.quadraticCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i),o+=5;break;case 3:a.bezierCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i,e[o+5]*t+r,e[o+6]*n+i),o+=7;break;default:a.closePath(),o+=1}return a}function bc(e,t,n,r,i,a,o){let s=0,c=e.length;for(;s<c;){let c=e[s],l=c===0||c===1?1:c===2?2:c===3?3:0;for(let c=0;c<l;c++){let l=e[s+1+c*2],u=e[s+2+c*2];e[s+1+c*2]=t*l+r*u+a,e[s+2+c*2]=n*l+i*u+o}s+=1+l*2}return e}var xc=class{d=[];k;constructor(e=vc){this.k=e}poly(e,t=!1){let n=e.length/3;if(n<3)return this;let r=0;for(let t=0;t<n;t++){let i=(t+1)%n;r+=e[t*3]*e[i*3+1]-e[i*3]*e[t*3+1]}let i=r>0!==t,a=this.d,o=this.k;for(let t=0;t<n;t++){let r=i?n-1-t:t,s=i?(r+1)%n:(r+n-1)%n,c=i?(r+n-1)%n:(r+1)%n,l=e[r*3],u=e[r*3+1],d=e[r*3+2];if(d>0){let n=e[s*3]-l,r=e[s*3+1]-u,i=e[c*3]-l,f=e[c*3+1]-u,p=Math.hypot(n,r),m=Math.hypot(i,f),h=e[s*3+2]>0?p*.5:p,g=e[c*3+2]>0?m*.5:m;d=Math.min(d,h,g),n/=p,r/=p,i/=m,f/=m;let _=l+n*d,v=u+r*d,y=l+i*d,b=u+f*d;a.push(t===0?0:1,_,v),a.push(3,_+(l-_)*o,v+(u-v)*o,y+(l-y)*o,b+(u-b)*o,y,b)}else a.push(t===0?0:1,l,u)}return a.push(4),this}rect(e,t,n,r,i=0,a=!1){return this.poly([e,t,i,n,t,i,n,r,i,e,r,i],a)}ellipse(e,t,n,r,i=!1,a=vc){let o=this.d,s=i?-1:1;return o.push(0,e,t+r),o.push(3,e+s*n*a,t+r,e+s*n,t+r*a,e+s*n,t),o.push(3,e+s*n,t-r*a,e+s*n*a,t-r,e,t-r),o.push(3,e-s*n*a,t-r,e-s*n,t-r*a,e-s*n,t),o.push(3,e-s*n,t+r*a,e-s*n*a,t+r,e,t+r),o.push(4),this}},Sc=16,Cc=3.2,wc=class{subs=[];cur=null;x=0;y=0;w=1;k;constructor(e=vc){this.k=e}m(e,t,n=1){return this.cur={pts:[e,t,n],closed:!1,cap0:0,cap1:0},this.subs.push(this.cur),this.x=e,this.y=t,this.w=n,this}l(e,t,n=this.w){return this.cur.pts.push(e,t,n),this.x=e,this.y=t,this.w=n,this}c(e,t,n,r,i,a,o=this.w){let s=this.cur.pts,c=this.x,l=this.y,u=this.w;for(let d=1;d<=Sc;d++){let f=d/Sc,p=1-f,m=p*p*p,h=3*p*p*f,g=3*p*f*f,_=f*f*f;s.push(m*c+h*e+g*n+_*i,m*l+h*t+g*r+_*a,u+(o-u)*f)}return this.x=i,this.y=a,this.w=o,this}a(e,t,n,r,i=this.w,a=this.k){let o=this.x,s=this.y;return this.c(o+(e-o)*a,s+(t-s)*a,n+(e-n)*a,r+(t-r)*a,n,r,i)}ap(e,t,n,r,i,a,o,s,c=!1,l=this.w,u=this.k){let d=e+(n-e)*u,f=t+(r-t)*u,p=i+(n-i)*u,m=a+(r-a)*u,h=this.w;for(let n=0;n<=Sc;n++){let r=n/Sc,u=o+(s-o)*r,g=1-u,_=g*g*g,v=3*g*g*u,y=3*g*u*u,b=u*u*u,x=_*e+v*d+y*p+b*i,S=_*t+v*f+y*m+b*a;n===0?c&&this.m(x,S,l):(this.cur.pts.push(x,S,c?l:h+(l-h)*r),this.x=x,this.y=S)}return this.w=l,this}z(){return this.cur.closed=!0,this}caps(e,t){return this.cur.cap0=e,this.cur.cap1=t,this}map(e){for(let t of this.subs)for(let n=0;n<t.pts.length;n+=3){let r=e(t.pts[n],t.pts[n+1]);t.pts[n]=r[0],t.pts[n+1]=r[1]}return this}expand(e,t){for(let n of this.subs)Tc(n,e,t);return t}};function Tc(e,t,n){let r=e.pts,i=[];for(let e=0;e<r.length;e+=3){let t=i.length;t&&Math.abs(i[t-3]-r[e])<1e-4&&Math.abs(i[t-2]-r[e+1])<1e-4||i.push(r[e],r[e+1],r[e+2])}let a=i.length/3;if(e.closed&&a>2&&Math.abs(i[0]-i[a*3-3])<1e-4&&Math.abs(i[1]-i[a*3-2])<1e-4&&(i.length-=3,a--),a<2)return;let o=[],s=[],c=(e,t)=>{let n=i[t*3]-i[e*3],r=i[t*3+1]-i[e*3+1],a=Math.hypot(n,r)||1;return[n/a,r/a]};for(let n=0;n<a;n++){let r=i[n*3],l=i[n*3+1],u=t*i[n*3+2],d=n===0,f=n===a-1;if(!e.closed&&(d||f)){let[t,n]=d?c(0,1):c(a-2,a-1),i=-n,f=t,p=d?e.cap0:e.cap1,m=0,h=0;p===1&&Math.abs(n)>.05?(m=-(f*u)/n,h=f*u/n):p===2&&Math.abs(t)>.05&&(m=-(i*u)/t,h=i*u/t),o.push(r+i*u+t*m,l+f*u+n*m),s.push(r-i*u+t*h,l-f*u+n*h);continue}let[p,m]=c((n+a-1)%a,n),[h,g]=c(n,(n+1)%a),_=-m,v=p,y=-g,b=h,x=_+y,S=v+b,C=x*x+S*S;if(C<1e-5)o.push(r+y*u,l+b*u),s.push(r-y*u,l-b*u);else if(2/Math.sqrt(C)<=Cc){let e=2*u/C;o.push(r+x*e,l+S*e),s.push(r-x*e,l-S*e)}else{let e=Cc*u/Math.sqrt(C);p*g-m*h>0?(o.push(r+x*e,l+S*e),s.push(r-_*u,l-v*u,r-y*u,l-b*u)):(o.push(r+_*u,l+v*u,r+y*u,l+b*u),s.push(r-x*e,l-S*e))}}if(e.closed){n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);n.push(4),n.push(0,s[s.length-2],s[s.length-1]);for(let e=s.length-4;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}else{n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);for(let e=s.length-2;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}}function Ec(e,t){let n=t.size/1e3;return t.hint===!1||t.size>28?n:Math.max(1,Math.round(e.cap*n))/e.cap}function el(e,t,n,r,i){let a=i.tracking??0,o=i.kerning!==!1,s=0,c=0;for(let i=0;i<r;i++){let l=t===null?n[i]:t.charCodeAt(i),u=e.glyphs.get(l)??e.missing;o&&c&&(s+=e.kern.get(c<<16|l)??0),s+=u.adv,i<r-1&&(s+=a),c=l}return s}function tl(e,t,n){return el(e,t,null,t.length,n)*Ec(e,n)}function nl(e,t,n,r,i,a,o,s){let c=Ec(t,s),l=el(t,n,r,i,s)*c;if(i===0)return 0;let u=s.hint!==!1&&s.size<=28;s.align===`center`?a-=l*.5:s.align===`right`&&(a-=l),s.baseline===`middle`?o+=t.cap*c*.5:s.baseline===`top`&&(o+=t.cap*c),u&&(a=Math.round(a),o=Math.round(o));let d=s.tracking??0,f=s.kerning!==!1,p=t.glyphs,m=t.kern,h=t.missing,g=s.stroke&&s.strokeWidth?2:1;e.save(),e.translate(a,o),e.scale(c,-c);for(let t=0;t<g;t++){let a=g===2&&t===0;if(a)e.strokeStyle=s.stroke,e.lineWidth=s.strokeWidth*2/c,e.lineJoin=`round`;else{if(s.fill===null)break;s.fill!==void 0&&(e.fillStyle=s.fill),s.glow&&(e.shadowColor=s.glow,e.shadowBlur=s.glowBlur??8)}let o=0,l=0,u=0;for(let t=0;t<i;t++){let i=n===null?r[t]:n.charCodeAt(t),s=p.get(i)??h;f&&u&&(o+=m.get(u<<16|i)??0),s.d.length&&(s.p===null&&(s.p=yc(s.d)),o!==l&&(e.translate(o-l,0),l=o),a?e.stroke(s.p):e.fill(s.p)),o+=s.adv+d,u=i}t===0&&g===2&&e.translate(-l,0)}return e.restore(),l}function rl(e){for(let t of e.glyphs.values())t.p===null&&(t.p=yc(t.d));e.missing.p===null&&(e.missing.p=yc(e.missing.d))}function il(e,t,n,r,i,a){return nl(e,t,n,null,n.length,r,i,a)}var al=class{codes;len=0;constructor(e=48){this.codes=new Uint16Array(e)}clear(){return this.len=0,this}ch(e){return this.len<this.codes.length&&(this.codes[this.len++]=e),this}str(e){for(let t=0;t<e.length;t++)this.ch(e.charCodeAt(t));return this}int(e,t=1,n=0){e=Math.max(0,Math.floor(e+1e-6));let r=1;for(let t=e;t>=10;t=Math.floor(t/10))r++;r<t&&(r=t);let i=this.len,a=n?Math.floor((r-1)/3):0,o=r+a;if(i+o>this.codes.length)return this;let s=i+o-1;for(let t=0;t<r;t++)n&&t>0&&t%3==0&&(this.codes[s--]=n),this.codes[s--]=48+e%10,e=Math.floor(e/10);return this.len=i+o,this}fixed(e,t){let n=1;for(let e=0;e<t;e++)n*=10;let r=Math.max(0,Math.round(e*n));return this.int(Math.floor(r/n)),t>0&&(this.ch(46),this.int(r%n,t)),this}clock(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?this.int(n).ch(58).int(r,2):this.int(r,2),this.ch(58).int(i,2)}toString(){return String.fromCharCode(...this.codes.subarray(0,this.len))}};function ol(e,t,n){return el(e,null,t.codes,t.len,n)*Ec(e,n)}function sl(e,t,n,r,i,a){return nl(e,t,null,n.codes,n.len,r,i,a)}function cl(e,t,n,r){let i=[];for(let a of t.split(`
`)){let t=``;for(let o of a.split(` `)){let a=t?t+` `+o:o;t&&tl(e,a,n)>r?(i.push(t),t=o):t=a}i.push(t)}return i}function ll(e,t,n,r,i){return{name:e,cap:t,xh:n,asc:r,desc:i,glyphs:new Map,kern:new Map,missing:{adv:500,d:[],p:null}}}function ul(e,t,n,r){for(let i=0;i<t.length;i++)for(let a=0;a<n.length;a++)e.kern.set(t.charCodeAt(i)<<16|n.charCodeAt(a),r)}var dl=700,fl=548,pl=.205,ml=-.205*dl*.36,hl=class{o=new xc(.6);put(e,t){let n=[];for(let t of e)n.push(t[0],t[1],t[2]??0);this.o.poly(n,t)}solid(...e){return this.put(e,!1),this}hole(...e){return this.put(e,!0),this}bar(e,t,n,r,i){return this.solid([e,t],[e+i,t],[n+i,r],[n,r])}box(e,t,n,r,i=0){return this.solid([e,t,i],[n,t,i],[n,r,i],[e,r,i])}},gl=700,_l=510,vl=736,yl=-190,bl=10,xl=.61,Sl=570;function Cl(e,t){let n=ll(e,gl,_l,vl,yl),r=t,i=r/2,a=i,o=_l-i,s=gl-i,c=yl+i,l=s+bl,u=a-bl,d=o+bl,f=.8,p=r*1.24,m=(e,t,r,a,o)=>{let s=new wc(xl),c=new xc;o(s,c,r,r+t);let l=[];s.expand(i,l);for(let e=0;e<c.d.length;e++)l.push(c.d[e]);for(let i=0;i<e.length;i++)n.glyphs.set(e.charCodeAt(i),{adv:r+t+a,d:l,p:null})},h=(e,t,n,r=0)=>{let i=(Sl-t)/2+r;m(e,t,i,Sl-t-i,n)},g=(e,t,n,r,a,o=0,s=0,c=1,l=1,u=1)=>{let d=t,f=r;for(let e=0;e<4;e++){let e=f-d,c=a-n,l=Math.hypot(e,c),p=i*u*l/Math.abs(c);d=t-o*p,f=r-s*p}e.m(d,n,u).l(f,a).caps(c,l)},_=(e,t,n,r,i,a=1)=>{let o=(t+r)/2,s=(n+i)/2;e.m(o,i,a).a(r,i,r,s).a(r,n,o,n).a(t,n,t,s).a(t,i,o,i).z()},v=(e,t,n,r=p)=>e.rect(t-r/2,n,t+r/2,n+r);n.glyphs.set(32,{adv:248,d:[],p:null}),n.glyphs.set(160,{adv:248,d:[],p:null}),n.glyphs.set(8199,{adv:Sl,d:[],p:null}),n.glyphs.set(8201,{adv:120,d:[],p:null}),m(`A`,604,16,16,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,0,i,gl,-1,0),g(e,r,0,i,gl,1,0);let a=196/gl,o=n+52+(i-n-52)*a;e.m(o,196).l(n+r-o,196)}),m(`B`,492,74,40,(e,t,n,r)=>{let o=n+i,c=r-i,l=c-34,u=o+(l-o)*.44,d=o+(c-o)*.44;e.m(o,366).l(o,s).l(u,s).a(l,s,l,(s+366)/2).a(l,366,u,366).z(),e.m(o,a).l(o,366).l(d,366).a(c,366,c,(366+a)/2).a(c,a,d,a).z()}),m(`C`,520,46,28,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+10,c=(l+u)/2;e.ap(o,c,o,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.62)}),m(`D`,540,74,46,(e,t,n,r)=>{let o=n+i,c=r-i,l=o+(c-o)*.3;e.m(o,a).l(o,s).l(l,s).a(c,s,c,gl/2).a(c,a,l,a).z()}),m(`E`,424,74,38,(e,t,n,r)=>{let o=n+i;e.m(r,s).l(o,s).l(o,a).l(r,a),e.m(o,358).l(r-36,358)}),m(`F`,408,74,28,(e,t,n,r)=>{let a=n+i;e.m(r,s).l(a,s).l(a,0),e.m(a,344).l(r-44,344)}),m(`G`,548,46,62,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+6,c=(l+u)/2;e.ap(o-6,c,o-6,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).a(o,u,o,212).l(o,322).l(s+30,322)}),m(`H`,524,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,gl),e.m(o,0).l(o,gl),e.m(a,358).l(o,358)}),m(`I`,r,78,78,(e,t,n)=>{e.m(n+i,0).l(n+i,gl)}),m(`J`,336,6,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,gl).l(o,206).a(o,u,s,u).ap(s,u,a,u,a,206,0,.6)}),m(`K`,524,74,14,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,gl),g(e,a,262,r,gl,0,1,0,1);let o=438/(r-60-a),s=a+142,c=262+142*o;g(e,s,c,r+6,0,0,1,0,1)}),m(`L`,396,74,22,(e,t,n,r)=>{e.m(n+i,gl).l(n+i,a).l(r,a)}),m(`M`,684,74,74,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,0).l(a,gl),e.m(o,0).l(o,gl),g(e,n,gl,s,130,-1,0),g(e,r,gl,s,130,1,0)}),m(`N`,544,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,gl),e.m(o,0).l(o,gl),g(e,n,gl,r,0,-1,1)}),m(`O`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),m(`P`,476,74,34,(e,t,n,r)=>{let a=n+i,o=r-i,c=a+(o-a)*.44;e.m(a,316).l(a,s).l(c,s).a(o,s,o,(s+316)/2).a(o,316,c,316).z(),e.m(a,0).l(a,316)}),m(`Q`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l),e.m((n+r)/2+44,196).l(r-2,-52)}),m(`R`,500,74,28,(e,t,n,r)=>{let a=n+i,o=r-i-22,c=a+(o-a)*.44;e.m(a,338).l(a,s).l(c,s).a(o,s,o,(s+338)/2).a(o,338,c,338).z(),e.m(a,0).l(a,338),g(e,c+26,338,r,0,0,1,0,1)}),m(`S`,484,40,42,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+10,d=o-14,f=(l+360)/2,p=(360+u)/2;e.ap(d,f,d,l,s,l,.36,1,!0).a(c,l,c,f).a(c,360,s,360).a(o,360,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.64)}),m(`T`,504,22,22,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,s).l(r,s),e.m(i,0).l(i,s)}),m(`U`,520,70,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,gl).l(a,236).a(a,u,s,u).a(o,u,o,236).l(o,gl)}),m(`V`,560,14,14,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,gl,i,0,-1,0),g(e,r,gl,i,0,1,0)}),m(`W`,836,16,16,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.272,o=r-(r-n)*.272;g(e,n,gl,a,0,-1,0),g(e,i,gl,a,0,0,0),g(e,i,gl,o,0,0,0),g(e,r,gl,o,0,1,0)}),m(`X`,540,18,18,(e,t,n,r)=>{g(e,n,gl,r,0,-1,1),g(e,r,gl,n,0,1,-1)}),m(`Y`,540,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,gl,i,296,-1,0,1,0),g(e,r,gl,i,296,1,0,1,0),e.m(i,0).l(i,316)}),m(`Z`,480,34,34,(e,t,n,r)=>{e.m(n+10,s).l(r,s),e.m(n,a).l(r+4,a),g(e,r,gl,n,0,1,-1)}),m(`a`,416,42,66,(e,t,n,r)=>{let a=n+i,s=r-i,c=(n+r)/2;e.m(a+22,o-92).c(a+62,o-18,c-70,d,c+2,d).a(s,d,s,o-172).l(s,0),e.m(s,300,f).l(c-6,300,1).a(a,300,a,(300+u)/2).a(a,u,c-14,u).a(s,u,s,186,f)});let y=(e,t,n)=>{let r=(t+n)/2+6,i=(d+u)/2;e.m(t,o-150,f).a(t,d,r,d,1).a(n,d,n,i).a(n,u,r,u).a(t,u,t,150,f)},b=(e,t,n)=>{let r=(t+n)/2-6,i=(d+u)/2;e.m(n,o-150,f).a(n,d,r,d,1).a(t,d,t,i).a(t,u,r,u).a(n,u,n,150,f)};m(`b`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,vl),y(e,a,o)}),m(`c`,410,44,24,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+8,c=(d+u)/2;e.ap(o,c,o,d,s,d,.4,1,!0).a(a,d,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.6)}),m(`d`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,0).l(o,vl),b(e,a,o)}),m(`e`,444,44,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=(d+u)/2;e.m(a,268).l(o,268).a(o,d,s,d).a(a,d,a,c).a(a,u,s+4,u).ap(s+4,u,o,u,o,c-20,0,.6)}),m(`f`,296,22,4,(e,t,n,r)=>{let a=n+86+i,s=vl-i;e.m(r,s).l(a+122,s).a(a,s,a,s-136).l(a,0),e.m(n,o).l(r-24,o)}),m(`g`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,_l).l(o,c+138).a(o,c-bl,s,c-bl).ap(s,c-bl,a,c-bl,a,c+138,0,.58),b(e,a,o)});let x=(e,t,n)=>{let r=(t+n)/2+8;e.m(t,o-156,f).a(t,d,r,d,1).a(n,d,n,o-166).l(n,0)};m(`h`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,vl),x(e,a,o)}),m(`i`,r,68,68,(e,t,n)=>{e.m(n+i,0).l(n+i,_l),v(t,n+i,602)}),m(`j`,196,-40,68,(e,t,n,r)=>{let a=r-i;e.m(a,_l).l(a,c+122).a(a,c,a-118,c).l(n,c),v(t,a,602)}),m(`k`,428,68,10,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,vl),g(e,a,196,r-8,_l,0,1,0,1);let o=314/(r-62-a),s=a+118,c=196+118*o;g(e,s,c,r+4,0,0,1,0,1)}),m(`l`,186,68,26,(e,t,n,r)=>{let o=n+i;e.m(o,vl).l(o,132).a(o,a,o+112,a).l(r,a)}),m(`m`,692,68,64,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2;e.m(a,0).l(a,_l),x(e,a,s),x(e,s,o)}),m(`n`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,_l),x(e,a,o)}),m(`o`,470,44,44,(e,t,n,r)=>{_(e,n+i,u,r-i,d)}),m(`p`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,yl).l(a,_l),y(e,a,o)}),m(`q`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,yl).l(o,_l),b(e,a,o)}),m(`r`,276,68,16,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,_l),e.m(a,o-156,f).a(a,o+4,r-36,o+4,1).l(r,o+4)}),m(`s`,384,36,36,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+6,l=o-10,f=(d+258)/2,p=(258+u)/2;e.ap(l,f,l,d,s,d,.3,1,!0).a(c,d,c,f).a(c,258,s,258).a(o,258,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.7)}),m(`t`,292,16,22,(e,t,n,r)=>{let s=n+84+i;e.m(s,660).l(s,136).a(s,a,s+112,a).l(r,a),e.m(n,o).l(r-12,o)}),m(`u`,432,64,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2-8;e.m(a,_l).l(a,166).a(a,u,s,u).a(o,u,o,156,f),e.m(o,0).l(o,_l)}),m(`v`,444,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,_l,i,0,-1,0),g(e,r,_l,i,0,1,0)}),m(`w`,680,14,14,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.268,o=r-(r-n)*.268;g(e,n,_l,a,0,-1,0),g(e,i,_l,a,0,0,0),g(e,i,_l,o,0,0,0),g(e,r,_l,o,0,1,0)}),m(`x`,424,16,16,(e,t,n,r)=>{g(e,n,_l,r,0,-1,1),g(e,r,_l,n,0,1,-1)}),m(`y`,444,12,12,(e,t,n,r)=>{let a=(n+r)/2,o=a-(r-i*1.1-a)*(190/_l);g(e,r,_l,o,yl,1,0),g(e,n,_l,a+4,6,-1,0,1,0)}),m(`z`,384,34,34,(e,t,n,r)=>{e.m(n+8,o).l(r,o),e.m(n,a).l(r+4,a),g(e,r,_l,n,0,1,-1)}),h(`0`,452,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),h(`1`,268,(e,t,n,r)=>{let a=r-i;e.m(a,0).l(a,gl),g(e,n+24,532,r,gl,0,1,0,1)},-34),h(`2`,436,(e,t,n,r)=>{let o=n+i,s=r-i,c=(n+r)/2;e.ap(o+4,500,o+4,l,c,l,.42,1,!0).a(s,l,s,506).c(s,372,o+170,196,o+18,0).caps(0,1),e.m(n,a).l(r,a)}),h(`3`,436,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=o-14;e.ap(a+12,520,a+12,l,s-4,l,.44,1,!0).a(c,l,c,(l+374)/2).a(c,374,s-28,374),e.m(s-28,374).a(o,374,o,(374+u)/2).a(o,u,s-4,u).ap(s-4,u,a,u,a,(374+u)/2-10,0,.6)}),h(`4`,476,(e,t,n,r)=>{let a=r-104-i;e.m(a,0).l(a,gl),g(e,a+i,gl,n,184-i,1,-1),e.m(n,184).l(r,184)}),h(`5`,436,(e,t,n,r)=>{let a=n+i,o=r-i,c=(n+r)/2;e.m(r-22,s).l(a+28,s).l(a+12,352),e.m(a+10,356).c(a+76,420,c-78,452,c-4,452).a(o,452,o,(452+u)/2).a(o,u,c-4,u).ap(c-4,u,a,u,a,(452+u)/2-10,0,.6)});let S=(e,t,n)=>{let r=t+i,a=n-i,o=(t+n)/2,s=(446+u)/2;e.ap(a-8,520,a-8,l,o+8,l,.42,1,!0).a(r,l,r,330).l(r,s).a(r,u,o,u).a(a,u,a,s).a(a,446,o,446).a(r,446,r,s-10,f)};h(`6`,448,(e,t,n,r)=>{S(e,n,r)}),h(`7`,432,(e,t,n,r)=>{e.m(n,s).l(r,s),g(e,r,gl,(n+r)/2-76,0,1,0)}),h(`8`,452,(e,t,n,r)=>{let a=n+i,o=r-i;_(e,a+18,374,o-18,l),_(e,a,u,o,374)}),h(`9`,448,(e,t,n,r)=>{S(e,n,r),e.map((e,t)=>[n+r-e,gl-t])}),m(`.`,p,62,62,(e,t,n)=>{v(t,n+p/2,0)});let C=(e,t)=>{e.m(t+10,p,1.22).l(t-36,-126,.9).caps(1,0)};m(`,`,p,62,62,(e,t,n)=>{C(e,n+p/2)}),m(`:`,p,70,70,(e,t,n)=>{v(t,n+p/2,0),v(t,n+p/2,_l-p-30)}),m(`;`,p,70,70,(e,t,n)=>{C(e,n+p/2),v(t,n+p/2,_l-p-30)}),m(`!`,p,82,82,(e,t,n)=>{let r=n+p/2;e.m(r,gl).l(r,208),v(t,r,0)}),m(`?`,388,36,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.ap(a+4,520,a+4,l,s,l,.42,1,!0).a(o,l,o,528).c(o,424,s-6,420,s-6,300).l(s-6,212),v(t,s-6,0)}),m(`/`,330,14,14,(e,t,n,r)=>{g(e,r,740,n,-110,1,-1)}),m(`\\`,330,14,14,(e,t,n,r)=>{g(e,n,740,r,-110,-1,1)}),m(`|`,r,100,100,(e,t,n)=>{e.m(n+i,-150).l(n+i,760)}),m(`_`,460,0,0,(e,t,n,r)=>{e.m(n,-90).l(r,-90)}),h(`+`,420,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,330).l(r,330),e.m(i,120).l(i,540)}),h(`=`,420,(e,t,n,r)=>{e.m(n,422).l(r,422),e.m(n,238).l(r,238)}),h(`<`,400,(e,t,n,r)=>{e.m(r,566).l(n+i*1.5,330).l(r,94).caps(2,2)}),h(`>`,400,(e,t,n,r)=>{e.m(n,566).l(r-i*1.5,330).l(n,94).caps(2,2)}),h(`×`,380,(e,t,n,r)=>{e.m(n+30,490).l(r-30,170),e.m(r-30,490).l(n+30,170)}),m(`-`,268,50,50,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`–`,500,40,40,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`·`,p,90,90,(e,t,n)=>{v(t,n+p/2,268-p/2)}),m(`•`,p*1.5,80,80,(e,t,n)=>{v(t,n+p*.75,268-p*.75,p*1.5)}),m(`%`,720,40,40,(e,t,n,r)=>{let a=.86,o=i*a;_(e,n+o,384+o,n+236-o,s+bl-(i-o),a),_(e,r-236+o,u+(i-o),r-o,316-o,a),g(e,r-150,gl,n+150,0,1,-1,1,1,a)}),m(`(`,236,56,22,(e,t,n,r)=>{let a=n+i;e.m(r-20,770).c(a-26,560,a-26,60,r-20,-150)}),m(`)`,236,22,56,(e,t,n,r)=>{let a=r-i;e.m(n+20,770).c(a+26,560,a+26,60,n+20,-150)}),m(`[`,220,78,26,(e,t,n,r)=>{let a=n+i;e.m(r,760-i).l(a,760-i).l(a,-150+i).l(r,-150+i)}),m(`]`,220,26,78,(e,t,n,r)=>{let a=r-i;e.m(n,760-i).l(a,760-i).l(a,-150+i).l(n,-150+i)}),m(`'`,r,64,64,(e,t,n)=>{e.m(n+i,710).l(n+i,484)}),m(`"`,r+170,64,64,(e,t,n,r)=>{e.m(n+i,710).l(n+i,484),e.m(r-i,710).l(r-i,484)}),m(`#`,580,30,30,(e,t,n,r)=>{let i=.9;g(e,n+220,gl,n+130,0,0,0,1,1,i),g(e,r-130,gl,r-220,0,0,0,1,1,i),e.m(n+26,470,i).l(r,470),e.m(n,230,i).l(r-26,230)}),m(`&`,612,40,14,(e,t,n,r)=>{let a=n+i,o=r-i-44,s=a+56,c=o-110,d=(s+c)/2;e.m(r-8,0).l(s+46,478).c(s+6,536,s,560,s,572).a(s,l,d,l).a(c,l,c,566).c(c,452,a,388,a,196).a(a,u,(a+o)/2-20,u).c((a+o)/2+110,u,o-6,150,o+6,340).caps(1,0)}),m(`*`,330,40,40,(e,t,n,r)=>{let i=(n+r)/2,a=.86;e.m(i,390,a).l(i,690),e.m(i-129.9,465,a).l(i+129.9,615),e.m(i-129.9,615,a).l(i+129.9,465)}),m(`@`,800,50,50,(e,t,n,r)=>{let a=.84,o=i*a,s=n+o,c=r-o,l=(n+r)/2,u=-120,d=l-150,f=l+110;_(e,d,110,f,450,a),e.m(f,480,a).l(f,170).a(f,100,f+80,100).a(c,100,c,288).a(c,656,l,656).a(s,656,s,268).a(s,u,l,u).ap(l,u,c,u,c,268,0,.42)}),m(`→`,620,50,50,(e,t,n,r)=>{e.m(n,320).l(r-i,320),e.m(r-190,498).l(r-i*1.3,320).l(r-190,142)}),m(`←`,620,50,50,(e,t,n,r)=>{e.m(r,320).l(n+i,320),e.m(n+190,498).l(n+i*1.3,320).l(n+190,142)}),m(`↑`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,10).l(a,630-i),e.m(n+32,440).l(a,630-i*1.3).l(r-32,440)}),m(`↓`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,630).l(a,10+i),e.m(n+32,200).l(a,10+i*1.3).l(r-32,200)});{let e=new wc(xl),t=[];e.m(60+i,a).l(60+i,s).l(440-i,s).l(440-i,a).z(),e.expand(i*.7,t),n.missing={adv:500,d:t,p:null}}let w=(e,t,r)=>ul(n,e,t,r),T=`acdegoqs`,E=`mnprux`,D=`CGOQ`;return w(`A`,`TY`,-72),w(`A`,`VW`,-52),w(`A`,`vwy`,-30),w(`A`,`CGOQU`,-14),w(`A`,`'"`,-70),w(`TY`,`A`,-72),w(`VW`,`A`,-52),w(`CGOQD`,`AVWXY`,-14),w(`D`,`T`,-10),w(`L`,`TVWY`,-74),w(`L`,`vwy`,-40),w(`L`,D,-24),w(`L`,`'"`,-90),w(`T`,T,-88),w(`T`,`mnpruxvwyz`,-62),w(`T`,`.,`,-84),w(`T`,`:;`,-40),w(`T`,`-–`,-60),w(`T`,D,-16),w(`Y`,T,-80),w(`Y`,`mnpruxvwyz`,-46),w(`Y`,`.,`,-100),w(`Y`,`-–`,-56),w(`Y`,D,-20),w(`V`,T,-46),w(`V`,E,-28),w(`V`,`.,`,-92),w(`V`,`-–`,-30),w(`W`,T,-30),w(`W`,E,-16),w(`W`,`.,`,-60),w(`F`,`A`,-54),w(`F`,`.,`,-104),w(`F`,T,-22),w(`F`,`J`,-60),w(`P`,`A`,-58),w(`P`,`.,`,-116),w(`P`,T,-12),w(`P`,`J`,-70),w(`K`,T+D,-26),w(`K`,`vwy`,-36),w(`X`,T+D,-22),w(`X`,`vwy`,-24),w(`R`,`TVWY`,-22),w(`R`,T,-8),w(`r`,`.,`,-76),w(`r`,T,-10),w(`f`,`.,`,-50),w(`f`,T,-8),w(`vwy`,`.,`,-62),w(`vwy`,T,-10),w(T+`bp`,`vwyx`,-10),w(`k`,T,-22),w(`x`,T,-14),w(`/`,`/`,-60),w(`-–`,`TVWY`,-50),w(`.,`,`'"`,-60),n}var wl=function(e){let t=ll(e,dl,fl,dl,-150),n=(e,n,r,i,a)=>{let o=new hl;a(o);let s=bc(o.o.d,1,0,pl,1,r+ml,0);for(let a=0;a<e.length;a++)t.glyphs.set(e.charCodeAt(a),{adv:r+n+i,d:s,p:null})};t.glyphs.set(32,{adv:200,d:[],p:null}),t.glyphs.set(160,{adv:200,d:[],p:null}),t.glyphs.set(8201,{adv:90,d:[],p:null});let r=(e,t)=>{let{H:r,S:i,T:a,W:o,rA:s,rB:c,RI:l,bs:u,br:d,bd:f}=e,p=e=>t?e.toLowerCase():e,m=a*.4,h=i*.34,g=r/2-a/2+4,_=g+a;n(p(`A`),o+44,f,f,e=>{let t=o+44,n=t/2,s=i*.97,c=n-i*.5,l=e=>s+c*e/r,u=(n-s)*r/c,d=r*.19,f=d+a*.9;e.solid([0,0],[c,r],[t-c,r],[t,0],[t-s,0],[t-l(d),d],[l(d),d],[s,0]),e.hole([l(f),f],[t-l(f),f],[n,Math.min(u,r-a*.9)])}),n(p(`B`),o,u,d,e=>{let t=o-16,n=r/2+8;e.solid([0,0],[o,0,s],[o,n-36,34],[o-26,n],[t,n+36,34],[t,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,n-a/2,l],[i,n-a/2]),e.hole([i,n+a/2],[t-i,n+a/2,l],[t-i,r-a,l],[i,r-a])}),n(p(`C`),o-8,d,d-4,e=>{let t=o-8,n=r*.32,u=r-n;e.solid([t,0,s],[t,n],[t-i,n-h],[t-i,a,l],[i,a,l],[i,r-a,l],[t-i,r-a,l],[t-i,u],[t,u+h],[t,r,c],[0,r,s],[0,0,c])}),n(p(`D`),o,u,d,e=>{e.solid([0,0],[o,0,s],[o,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,r-a,l],[i,r-a])}),n(p(`E`),o*.88,u,d-8,e=>{let t=o*.88,n=t-34;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,g],[n-m,g],[n,_],[i,_],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`F`),o*.86,u,d-14,e=>{let t=o*.86,n=t-40,s=g-14,c=s+a;e.solid([0,0],[i,0],[i,s],[n-m,s],[n,c],[i,c],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`G`),o,d,d,e=>{let t=r*.53,n=r-r*.3,u=o*.5;e.solid([o,0,s],[o,t],[u,t],[u,t-a*.86],[o-i,t-a*.86],[o-i,a,l],[i,a,l],[i,r-a,l],[o-i,r-a,l],[o-i,n],[o,n+h],[o,r,c],[0,r,s],[0,0,c])}),n(p(`H`),o+6,u,u,e=>{let t=o+6;e.solid([0,0],[i,0],[i,g],[t-i,g],[t-i,0],[t,0],[t,r],[t-i,r],[t-i,_],[i,_],[i,r],[0,r])}),n(p(`I`),i,u,u,e=>{e.box(0,0,i,r)}),n(p(`J`),o*.84,d-8,u,e=>{let t=o*.84,n=r*.36;e.solid([t-i,r],[t,r],[t,0,s],[0,0,c],[0,n-h],[i,n],[i,a,l],[t-i,a,l])}),n(p(`K`),o+26,u,f-6,e=>{let t=o+26,n=i*.98,a=i*1.04,s=r*.26,c=r*.5;e.box(0,0,i,r),e.bar(i-n,s,t-n,r,n),e.bar(t+8-a,0,(e=>i-n+(t-i)*(e-s)/(r-s))(c),c,a)}),n(p(`L`),o*.82,u,d-12,e=>{let t=o*.82;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,r],[0,r])}),n(p(`M`),o*1.36,u,u,e=>{let t=o*1.36,n=t/2,a=i+30,s=r*.4,c=i*.9,l=(n-a)/(r-s),u=r-(c-(a-i))/l,d=Math.max(34,n-i-u*l);e.solid([0,0],[0,r],[a,r],[n,s],[t-a,r],[t,r],[t,0],[t-i,0],[t-i,u],[n+d,0],[n-d,0],[i,u],[i,0])}),n(p(`N`),o+20,u,u,e=>{let t=o+20,n=i+36,a=r*.39;e.solid([0,0],[0,r],[n,r],[t-i,a],[t-i,r],[t,r],[t,0],[t-n,0],[i,r-a],[i,0])}),n(p(`O`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l])}),n(p(`P`),o-6,u,d-6,e=>{let t=o-6,n=r*.36;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a])}),n(p(`Q`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l]),e.bar(o-96,-r*.11,o*.5,r*.25,i*.84)}),n(p(`R`),o,u,d-6,e=>{let t=o-8,n=r*.39,u=i*1.03;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a]),e.bar(o+10-u,0,o*.36,n+a*.5,u)}),n(p(`S`),o-10,d,d,e=>{let t=o-10,n=r*.115,u=r-a-n,d=a+n;e.solid([0,r,s],[t,r,c],[t,u+h],[t-i,u],[t-i,r-a,l],[i,r-a,l],[i,_,l],[t,_,c],[t,0,s],[0,0,c],[0,d-h],[i,d],[i,a,l],[t-i,a,l],[t-i,g,l],[0,g,c])}),n(p(`T`),o*.98,d-10,d-10,e=>{let t=o*.98,n=t/2;e.solid([0,r-a],[0,r],[t,r],[t-m,r-a],[n+i/2,r-a],[n+i/2,0],[n-i/2,0],[n-i/2,r-a])}),n(p(`U`),o+2,u,u-2,e=>{let t=o+2;e.solid([0,r],[i,r],[i,a,l],[t-i,a,l],[t-i,r],[t,r],[t,0,s],[0,0,c])});let v=(e,t,n,i,a)=>{let o=n/2,s=(o-a)/r,c=r-(o-i)/s;e.solid([t,r],[t+i,r],[t+o,c],[t+n-i,r],[t+n,r],[t+o+a,0],[t+o-a,0])};n(p(`V`),o+40,f,f,e=>{v(e,0,o+40,i*.96,i*.37)}),n(p(`W`),o*1.56,f,f,e=>{let t=o*1.56,n=i*.88,r=(t+n*.86)/4;v(e,0,r*2,n,n*.36),v(e,t-r*2,r*2,n,n*.36)}),n(p(`X`),o+36,f,f,e=>{let t=o+36,n=t/2,a=+i,s=r*n/(t-a);e.solid([0,r],[a,r],[n,s],[t-a,r],[t,r],[n+a/2,r/2],[t,0],[t-a,0],[n,r-s],[a,0],[0,0],[n-a/2,r/2])}),n(p(`Y`),o+36,f,f,e=>{let t=o+36,n=t/2,a=i*.98,s=r*.4,c=(n-i/2)/(r-s),l=r-(n-a)/c;e.solid([0,r],[a,r],[n,l],[t-a,r],[t,r],[n+i/2,s],[n+i/2,0],[n-i/2,0],[n-i/2,s])}),n(p(`Z`),o-6,d,d,e=>{let t=o-6,n=i*1.08;e.solid([0,r-a],[0,r],[t,r],[t,r-a],[n,a],[t,a],[t-m,0],[0,0],[0,a],[t-n,r-a])})};r({H:dl,S:150,T:122,W:452,rA:122,rB:122,RI:36,bs:34,br:27,bd:10},!1),r({H:fl,S:140,T:110,W:408,rA:104,rB:104,RI:30,bs:32,br:26,bd:10},!0);{let e=dl,t=499.5,r=200.5,i=(e,t)=>n(e,436,30,30,t);i(`0`,t=>{t.solid([0,0,118],[436,0,118],[436,e,118],[0,e,118]),t.hole([146,120,34],[290,120,34],[290,580,34],[146,580,34])}),i(`1`,t=>{let n=174.4;t.solid([320.4,0],[320.4,e],[208.4,e],[38.400000000000006,572],[38.400000000000006,450],[n,504],[n,0])}),i(`2`,n=>{n.solid([0,e,118],[436,e,118],[436,294,118],[146,294,34],[146,120],[436,120],[388,0],[0,0],[0,414,118],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`3`,n=>{let i=148.24;n.solid([0,e,118],[436,e,118],[436,390,34],[412,354],[436,318,34],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,294,34],[i-48*.6,294],[i,414],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`4`,t=>{let n=e*.2;t.solid([228,0],[374,0],[374,n],[436,n],[436,260],[374,260],[374,e],[204,e],[0,284],[0,n],[228,n]),t.hole([134.23076923076923,260],[228,260],[228,451.21568627450984])}),i(`5`,t=>{t.solid([0,e],[422,e],[374,580],[146,580],[146,440],[436,440,118],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,320,34],[0,320])});let a=(n,r)=>{let i=t=>r?t.map(t=>[436-t[0],e-t[1],t[2]]):t;n.solid(...i([[0,0,118],[436,0,118],[436,432,118],[146,432,34],[146,580,34],[290,580,34],[290,t],[436,549.14],[436,e,118],[0,e,118]])),n.hole(...i([[146,120,34],[290,120,34],[290,312,34],[146,312,34]]))};i(`6`,e=>a(e,!1)),i(`7`,t=>{t.solid([0,580],[0,e],[436,e],[436,574],[224.52000000000004,0],[69.76,0],[277.24,580])}),i(`8`,t=>{t.solid([0,0,118],[436,0,118],[436,326,32],[409,360],[426,394,32],[426,e,118],[10,e,118],[10,394,32],[27,360],[0,326,32]),t.hole([146,120,34],[290,120,34],[290,300,34],[146,300,34]),t.hole([156,420,34],[280,420,34],[280,580,34],[156,580,34])}),i(`9`,e=>a(e,!0));let o=e/2,s=(e,t)=>e.solid([t,146],[t+146,146],[t+146,6],[t+67.16,-150],[t-8,-150],[t+49.64,0],[t,0]);n(`.`,146,28,28,e=>{e.box(0,0,146,146)}),n(`,`,146,28,28,e=>{s(e,0)}),n(`:`,146,32,32,e=>{e.box(0,0,146,146),e.box(0,330,146,476)}),n(`;`,146,32,32,e=>{s(e,0),e.box(0,330,146,476)}),n(`!`,146,36,36,t=>{t.solid([0,222],[146,222],[146,e],[0,e]),t.box(0,0,146,146)}),n(`?`,406,26,26,n=>{let r=e*.36,i=121.8;n.solid([0,e,118],[406,e,118],[406,r,118],[267.8,r],[267.8,222],[i,222],[i,372,34],[260,372,34],[260,580,34],[146,580,34],[146,t],[0,449.86]),n.box(i,0,267.8,146)}),n(`/`,300,4,4,e=>{e.bar(0,-70,176,750,124)}),n(`\\`,300,4,4,e=>{e.bar(176,-70,0,750,124)}),n(`|`,116,40,40,e=>{e.box(0,-90,116,760)}),n(`_`,420,0,0,e=>{e.box(0,-150,420,-54)});let c=110.4,l=(e,t)=>n(e,356,70,70,t);l(`+`,e=>{e.solid([0,294.8],[122.8,294.8],[122.8,172],[233.2,172],[233.2,294.8],[356,294.8],[356,405.2],[233.2,405.2],[233.2,528],[122.8,528],[122.8,405.2],[0,405.2])}),l(`=`,e=>{e.box(0,384,356,494.4),e.box(0,205.6,356,316)}),l(`<`,e=>{e.solid([356,600],[356,450],[176,o],[356,250],[356,100],[0,298],[0,402])}),l(`>`,e=>{e.solid([0,600],[0,450],[180,o],[0,250],[0,100],[356,298],[356,402])}),l(`×`,e=>{e.solid([13,520],[133,520],[178,447.14285714285717],[223,520],[343,520],[238,o],[343,180],[223,180],[178,252.85714285714283],[133,180],[13,180],[118,o])}),n(`-`,250,30,30,e=>{e.solid([0,o-c/2],[202,o-c/2],[250,405.2],[48,405.2])}),n(`–`,420,30,30,e=>{e.solid([0,o-c/2],[372,o-c/2],[420,405.2],[48,405.2])}),n(`·`,146,40,40,e=>{e.box(0,o-73,146,423)}),n(`•`,189.8,40,40,e=>{e.box(0,o-94.9,189.8,444.9)}),n(`%`,690,24,24,t=>{let n=(e,n)=>{t.solid([e,n,70],[e+250,n,70],[e+250,n+318,70],[e,n+318,70]),t.hole([e+82,n+74,14],[e+250-82,n+74,14],[e+250-82,n+318-74,14],[e+82,n+318-74,14])};n(0,382),n(440,0),t.bar(145,0,435,e,110)});let u=(e,t)=>{let n=-100,r=[[216,n],[0,n,150],[0,760,150],[216,760],[216,668],[128,668,46],[128,-8,46],[216,-8]];e.solid(...t?r.map(e=>[216-e[0],e[1],e[2]]):r)};n(`(`,216,30,14,e=>u(e,!1)),n(`)`,216,14,30,e=>u(e,!0)),n(`[`,216,34,14,e=>{let t=-100;e.solid([200,t],[0,t],[0,760],[200,760],[200,668],[125.56,668],[125.56,-8],[200,-8])}),n(`]`,216,14,34,e=>{let t=-100;e.solid([0,t],[200,t],[200,760],[0,760],[0,668],[74.44,668],[74.44,-8],[0,-8])}),n(`'`,120,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460])}),n(`"`,290,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460]),t.solid([170,e],[290,e],[268,460],[184,460])}),n(`#`,520,24,24,t=>{t.box(96,0,192,e),t.box(328,0,424,e),t.box(0,180,520,276),t.box(0,424,520,520)}),n(`&`,540,26,10,t=>{t.solid([0,0,118],[392,0,20],[392,354,30],[340,384],[344,414,30],[344,e,118],[44,e,118],[44,414,30],[64,384],[0,354,30]),t.hole([146,120,34],[246,120,34],[246,324,34],[146,324,34]),t.hole([182,444,34],[206,444,34],[206,580,34],[182,580,34]),t.solid([296,196],[414,196],[540,0],[408,0]),t.solid([332,150],[436,150],[540,356],[428,356])}),n(`*`,340,30,30,e=>{for(let t=0;t<3;t++){let n=t*Math.PI/3,r=Math.cos(n),i=Math.sin(n);e.solid([170-i*172-r*52,520+r*172-i*52],[170-i*172+r*52,520+r*172+i*52],[170+i*172+r*52,520-r*172+i*52],[170+i*172-r*52,520-r*172-i*52])}}),n(`@`,760,28,28,e=>{let t=-130;e.solid([760,60,60],[760,680,190],[0,680,190],[0,t,190],[670,t,30],[644,-38],[152,-38,110],[92,22,0],[92,588,110],[668,588,110],[668,96,0],[524,96,0],[524,0,60]),e.solid([236,96,40],[534,96,0],[534,470,0],[236,470,40]),e.hole([340,184,10],[428,184,10],[428,382,10],[340,382,10])});let d=(e,t)=>{let n=[[0,o-59],[370,o-59],[370,o-59-150],[600,o],[370,559],[370,409],[0,409]];e.solid(...n.map(e=>{let n=e[0]-300,r=e[1]-o;return t===0?[300+n,o+r]:t===1?[300-r,o+n]:t===2?[300-n,o-r]:[300+r,o-n]}))};n(`→`,600,30,30,e=>d(e,0)),n(`↑`,600,30,30,e=>d(e,1)),n(`←`,600,30,30,e=>d(e,2)),n(`↓`,600,30,30,e=>d(e,3))}{let e=new hl;e.box(0,0,380,dl),e.hole([70,70],[310,70],[310,630],[70,630]),t.missing={adv:440,d:bc(e.o.d,1,0,pl,1,-21.659999999999997,0),p:null}}let i=(e,n,r)=>{ul(t,e,n,r),ul(t,e.toLowerCase(),n.toLowerCase(),Math.round(r*.8)),ul(t,e,n.toLowerCase(),Math.round(r*.6))};return i(`A`,`TVWY`,-58),i(`TVWY`,`A`,-58),i(`L`,`TVWY`,-62),i(`L`,`OCGQU`,-12),i(`T`,`OCGQS`,-10),i(`FP`,`A`,-52),i(`K`,`OCGQ`,-18),i(`R`,`TVWY`,-14),i(`A`,`OCGQU`,-8),i(`OCGQD`,`AVWXY`,-10),i(`T`,`J`,-40),i(`Y`,`OCGQS`,-22),i(`V`,`OCGQS`,-12),ul(t,`FPTVWY`,`.,`,-70),ul(t,`fptvwy`,`.,`,-56),ul(t,`L`,`'"`,-60),ul(t,`A`,`'"`,-44),t}(`Sunbreak Display`),Tl=Cl(`Sunbreak Text`,84),El=Cl(`Sunbreak Text Medium`,98),eu=Cl(`Sunbreak Text Bold`,118),tu=2048,nu=[[`SOL`,`sun`],[`KORA`,`crescent`],[`FLUX`,`runeA`],[`HELIA`,`orbit`],[`ORBIT`,`chevrons`],[`WRAITH`,`runeB`],[`JACKAL`,`wave`],[`AMBER`,`koi`]],ru=[[`SUNBREAK`,`SOLAR CORE DISTRICT`,`sun`],[`KESTREL`,`AIR DECK 05`,`chevrons`],[`HABITAT 7`,`OPEN ALL NIGHT`,`crescent`],[`FLUX TAP`,`COLD LIGHT 24`,`runeA`],[`NINE SUNS`,`NOODLE HOUSE`,`koi`],[`RUSH & BRICK`,`FIELD OUTFITTERS`,`runeB`]],iu=[[`SUNBREAK`,`sun`],[`HELIA TOWER`,`orbit`]],au=[`sun`,`crescent`,`chevrons`,`koi`,`runeA`,`runeB`,`orbit`,`wave`],ou=function(){let e=[];return nu.forEach(([t,n],r)=>e.push({kind:`blade`,x:r*192,y:0,w:192,h:768,text:t,mark:n})),ru.forEach(([t,n,r],i)=>e.push({kind:`board`,x:i%3*640,y:768+Math.floor(i/3)*256,w:640,h:256,text:t,sub:n,mark:r})),au.forEach((t,n)=>e.push({kind:`mark`,x:n*256,y:1280,w:256,h:256,mark:t})),iu.forEach(([t,n],r)=>e.push({kind:`wide`,x:r*1024,y:1536,w:1024,h:256,text:t,mark:n})),e}();nu.length,ru.length,iu.length,au.length;var su=(e,t)=>{let n=ou.filter(t=>t.kind===e);return n[(t%n.length+n.length)%n.length]},cu=e=>su(`blade`,e),lu=e=>su(`board`,e),uu=e=>su(`wide`,e),du=e=>ou.find(t=>t.kind===`mark`&&t.mark===e);function fu(e){return[e.x/tu,e.y/tu,(e.x+e.w)/tu,(e.y+e.h)/tu]}var pu=[[1,.56,.16],[1,.16,.56],[.2,.86,1],[1,.84,.62]];function mu(e,t,n){let r=0,i=0;for(let a=0;a<t.length;a++){let o=t.charCodeAt(a),s=e.glyphs.get(o)??e.missing;i&&(r+=e.kern.get(i<<16|o)??0),r+=s.adv+(a<t.length-1?n:0),i=o}return r}function hu(e,t,n,r,i,a,o,s,c=!1){let l=a/t.cap,u=0,d=0;e.save(),c&&e.transform(1,0,pl,1,-pl*i,0);for(let e=0;e<n.length;e++){let a=n.charCodeAt(e),c=t.glyphs.get(a)??t.missing;d&&(u+=t.kern.get(d<<16|a)??0),c.d.length&&s(yc(c.d,l,-l,r+u*l,i)),u+=c.adv+o,d=a}return e.restore(),u*l}function gu(e,t,n,r){let i=new Path2D,a=(e,r,a=0,o=Math.PI*2)=>{i.moveTo(t+Math.cos(a)*e,n+Math.sin(a)*e),i.arc(t,n,e,a,o),i.lineTo(t+Math.cos(o)*r,n+Math.sin(o)*r),i.arc(t,n,r,o,a,!0),i.closePath()},o=e=>{i.moveTo(t+e[0]*r,n+e[1]*r);for(let a=2;a<e.length;a+=2)i.lineTo(t+e[a]*r,n+e[a+1]*r);i.closePath()};switch(e){case`sun`:{let e=-.62,a=Math.asin(.105);for(let o of[0,1]){let s=e+o*Math.PI+a,c=e+(o+1)*Math.PI-a;i.moveTo(t+Math.cos(s)*r,n+Math.sin(s)*r),i.arc(t,n,r,s,c),i.closePath()}break}case`crescent`:{let e=.45,i=.8,a=-.28,o=Math.acos((1.2025000000000001-i*i)/(2*e)),s=Math.acos(-.15749999999999986/(2*e*i)),c=new Path2D;return c.arc(t,n,r,a+o,a-o+Math.PI*2,!1),c.arc(t+Math.cos(a)*e*r,n+Math.sin(a)*e*r,i*r,a-s+Math.PI*2,a+s,!0),c.closePath(),c}case`chevrons`:for(let e=0;e<3;e++){let t=-.72+e*.56;o([-.8,t+.42,0,t,.8,t+.42,.8,t+.68,0,t+.26,-.8,t+.68])}break;case`koi`:{i.moveTo(t-r*.95,n+r*.05),i.bezierCurveTo(t-r*.6,n-r*.62,t+r*.15,n-r*.55,t+r*.45,n-r*.05),i.bezierCurveTo(t+r*.15,n+r*.5,t-r*.6,n+r*.55,t-r*.95,n+r*.05),i.closePath(),o([.42,-.05,.98,-.62,.8,-.02,.98,.58]),o([-.3,-.42,.02,-.92,.12,-.4]);let e=new Path2D(i);return e.arc(t-r*.62,n-r*.06,r*.085,0,Math.PI*2,!0),e}case`runeA`:o([0,-.95,.9,.7,.62,.7,0,-.42,-.62,.7,-.9,.7]),o([-.5,.22,.5,.22,.6,.44,-.6,.44]);break;case`runeB`:o([0,-.95,.72,0,0,.95,-.72,0]),o([0,-.58,-.44,0,0,.58,.44,0]),i.moveTo(t+r*.16,n),i.arc(t,n,r*.16,0,Math.PI*2),i.closePath();break;case`orbit`:a(r,r*.8,.5,Math.PI*2-.3),i.moveTo(t+r*.42,n),i.arc(t,n,r*.42,0,Math.PI*2),i.closePath();break;case`wave`:for(let e=0;e<3;e++){let a=n+(e-1)*r*.55,o=r*.11;i.moveTo(t-r*.9,a+o),i.bezierCurveTo(t-r*.45,a-r*.5+o,t+r*.45,a+r*.5+o,t+r*.9,a+o),i.lineTo(t+r*.9,a-o),i.bezierCurveTo(t+r*.45,a+r*.5-o,t-r*.45,a-r*.5-o,t-r*.9,a-o),i.closePath()}}return i}function _u(e,t,n){if(e.save(),e.beginPath(),e.rect(t.x+4,t.y+4,t.w-8,t.h-8),e.clip(),t.kind===`mark`)n(gu(t.mark,t.x+t.w/2,t.y+t.h/2,t.w/2-14-18),!1);else if(t.kind===`blade`){let r=t.text,i=t.w*.3;n(gu(t.mark,t.x+t.w/2,t.y+14+i+10,i),!1);let a=t.y+14+i*2+44,o=r.length,s=(t.y+t.h-14-a)/o,c=Math.min(s*.74,t.w*.62);for(let i=0;i<o;i++){let o=r[i],l=mu(wl,o,0)*c/wl.cap;hu(e,wl,o,t.x+(t.w-l)/2,a+s*i+(s+c)/2,c,0,e=>n(e,!1),!0)}let l=new Path2D;l.rect(t.x+14+10,a-22,t.w-28-20,7),n(l,!0)}else{let r=t.text,i=!!t.sub,a=t.h*(i?.3:.32),o=t.x+14+a+12;n(gu(t.mark,o,t.y+t.h/2,a),!1);let s=o+a+30,c=t.x+t.w-14-10-s,l=t.h*(i?.4:.5),u=mu(wl,r,14);if(l=Math.min(l,c*wl.cap/u),hu(e,wl,r,s,t.y+t.h*(i?.56:.5)+l*(i?0:.5),l,14,e=>n(e,!1)),i){let r=t.sub,i=t.h*.115;i=Math.min(i,c*wl.cap/mu(wl,r,150)),hu(e,wl,r,s+4,t.y+t.h*.56+26+i,i,150,e=>n(e,!0));let a=new Path2D;a.rect(s+2,t.y+t.h*.56+11,Math.min(c,u*l/wl.cap)-4,5),n(a,!0)}}e.restore()}function vu(){let e=tu,t=()=>{let t=new OffscreenCanvas(e,e),n=t.getContext(`2d`,{willReadFrequently:!0});return n.fillStyle=`#000`,n.fillRect(0,0,e,e),[t,n]},[n,r]=t(),[i,a]=t(),[,o]=t();r.fillStyle=`#fff`,a.strokeStyle=`#fff`,a.fillStyle=`#fff`,a.lineJoin=`round`,a.lineCap=`round`;for(let e of ou)_u(r,e,e=>r.fill(e)),_u(a,e,(e,t)=>{t?a.fill(e):(a.lineWidth=6.5,a.stroke(e))});o.globalCompositeOperation=`lighter`,o.filter=`blur(14px)`,o.drawImage(i,0,0),o.drawImage(n,0,0),o.filter=`blur(36px)`,o.drawImage(i,0,0);let s=r.getImageData(0,0,e,e).data,c=a.getImageData(0,0,e,e).data,l=o.getImageData(0,0,e,e).data,u=new Uint8Array(e*e*4);for(let t=0;t<e*e;t++)u[t*4]=s[t*4],u[t*4+1]=c[t*4],u[t*4+2]=l[t*4],u[t*4+3]=255;let d=[u];for(let t=e>>1;t>=1;t>>=1){let e=u,n=t*2,r=new Uint8Array(t*t*4);for(let i=0;i<t;i++)for(let a=0;a<t;a++)for(let o=0;o<4;o++){let s=(i*2*n+a*2)*4+o;r[(i*t+a)*4+o]=e[s]+e[s+4]+e[s+n*4]+e[s+n*4+4]+2>>2}d.push(r),u=r}return d}function yu(e,t){let n=t??vu(),r=e.createTexture({label:`decor sign atlas`,size:[tu,tu],format:`rgba8unorm`,mipLevelCount:n.length,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return n.forEach((t,n)=>{let i=tu>>n;e.queue.writeTexture({texture:r,mipLevel:n},t,{bytesPerRow:i*4},[i,i])}),r}var K={ivory:[.8,.745,.635],ivoryWarm:[.84,.76,.62],gunmetal:[.165,.17,.18],gunmetalDark:[.095,.1,.108],wall:[.13,.135,.145],wallWarm:[.15,.135,.125],gold:[.86,.64,.31],slate:[.2,.205,.215],steel:[.46,.45,.43],rubber:[.045,.045,.05],soil:[.11,.085,.065],white:[1,1,1],glass:[.05,.06,.07]},bu=[5.2,2.6,.75],xu=e=>Math.max(0,Math.min(255,Math.round((e+32)*2))),Su=(e,t,n)=>e<t?t:e>n?n:e,Cu=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,wu=(e,t=0,n=0)=>[Su(e*16,0,255),t?255:0,n?255:0,0];function q(e,t,n,r,i,a,o,s=0,c={}){e.box([(t+i)/2,(n+a)/2,(r+o)/2],[(i-t)/2,(a-n)/2,(o-r)/2],{bevel:s,...c})}function Tu(e,t,n,r,i,a,o,s){let c=(e,i)=>[t[0]+n[0]*e*a*.5+r[0]*i*o*.5,t[1]+n[1]*e*a*.5+r[1]*i*o*.5,t[2]+n[2]*e*a*.5+r[2]*i*o*.5];e.face([c(-1,-1),c(1,-1),c(1,1),c(-1,1)],i,[[s[0],s[3]],[s[2],s[3]],[s[2],s[1]],[s[0],s[1]]])}function Eu(e,t,n,r,i,a,o,s,c,l,u,d,f=15){let p=a+d,m=o+d,h=(t,n,r,i,d)=>{if(!(f&t))return;let h=d/Math.max(1,Math.round(d/l));e.set(G.Facade,u,[h*32,c*32,s,0]),e.face([[n[0],a,n[2]],[r[0],a,r[2]],[r[0],o,r[2]],[n[0],o,n[2]]],i,[[0,p],[d,p],[d,m],[0,m]])};h(1,[t,0,i],[n,0,i],[0,0,1],n-t),h(2,[n,0,r],[t,0,r],[0,0,-1],n-t),h(4,[n,0,i],[n,0,r],[1,0,0],i-r),h(8,[t,0,r],[t,0,i],[-1,0,0],i-r)}var ed=.34,td=.066,nd=[0,0,0,0],rd=[0,0,0,128],id=[0,0,0,255],ad=[0,0,0,200],od=[0,0,0,160],sd=e=>(e-Math.floor(e/ed)*ed)/2;function cd(e,t,n,r,i){let a=typeof r==`number`?e=>(1-e)*r:r,o=ed,s=td,c=Math.floor(n/o),l=sd(n),u=.03;for(let n=0;n<c;n++){let r=l+(n+.5)*o,c=[],d=-1;for(let e=0;e<=i;e++){let n=e/i;if(!t(r,n))d=n;else{if(d>=0&&c.length===0){let e=d,i=n;for(let n=0;n<14;n++){let n=(e+i)/2;t(r,n)?i=n:e=n}n-i>.015&&c.push(i)}c.push(n)}}if(c.length<2)continue;let f=null,p=[],m=null;for(let n of c){let i=t(r,n),o=Ts(ys(t(r,Math.min(1,n+.01))??i,t(r,Math.max(c[0],n-.01))??i)),d=t(r+u,n),h=t(r-u,n),g=d&&h?ys(d,h):d?ys(d,i):h?ys(i,h):[o[2],0,-o[0]],_=Ts(Cs(g,o));_[1]<0&&(_=bs(_,-1)),g=Ts(Cs(o,_)),f&&Ss(g,f)<0&&(g=bs(g,-1)),f=g;let v=[];for(let t=0;t<=3;t++){let o=Math.PI*t/3,c=Math.cos(o),u=Math.sin(o),d=Ts(vs(bs(g,c),bs(_,u*1.15))),f=vs(i,vs(bs(g,c*s),bs(_,u*s*.92-.006)));v.push(e.v(f,d,r-(.5-t/3)*.1-l,a(n),0))}p.push(v),m={p:i,d:o,n:_,x:g}}e.set(G.Roof,K.white,id);for(let t=0;t<p.length-1;t++)for(let n=0;n<3;n++)e.quad(p[t][n],p[t][n+1],p[t+1][n+1],p[t+1][n]);if(m&&c[c.length-1]>.999){let t=Ts(vs(m.d,bs(m.n,-.25))),n=Ts(Cs(t,m.x)),r=n[1]<0?bs(n,-1):n,i=vs(m.p,vs(bs(m.n,s*.3),bs(t,.012))),a=s*1.28;e.set(G.Roof,K.white,ad);let o=e.v(i,t,0,0,0),c=[],l=[],u=[];for(let n=0;n<=10;n++){let o=Math.PI*2*n/10,s=Math.cos(o),d=Math.sin(o),f=vs(i,vs(bs(m.x,s*a),bs(r,d*a)));c.push(e.v(f,t,s*a,d*a,1));let p=vs(bs(m.x,s),bs(r,d));u.push(e.v(f,p,s*a,d*a,1)),l.push(e.v(vs(f,bs(t,-.03)),p,s*a,d*a,0))}for(let t=0;t<10;t++)e.tri(o,c[t],c[t+1]),e.quad(u[t],u[t+1],l[t+1],l[t])}}}function ld(e,t,n){let r=ed,i=td,a=sd(n),o=Math.floor(n/r),s=.03,c=i*1.28;if(o<1)return;let l=a,u=a+o*r,d=Math.max(2,Math.ceil((u-l)/.7));e.set(G.Roof,K.white,od);let f=null;for(let n=0;n<=d;n++){let r=l+(u-l)*n/d,o=t(r,1),p=t(r,.99);if(!o||!p){f=null;continue}let m=Ts(ys(o,p)),h=t(r+s,1),g=t(r-s,1),_=Ts(Cs(h&&g?ys(h,g):h?ys(h,o):g?ys(o,g):[m[2],0,-m[0]],m));_[1]<0&&(_=bs(_,-1));let v=Ts(Cs(m,_)),y=Ts(vs(m,bs(_,-.25))),b=Ts(Cs(y,v)),x=b[1]<0?bs(b,-1):b,S=vs(o,vs(bs(_,i*.3),bs(y,.012))),C=e.v(vs(S,bs(x,-.08448)),y,r-a,-.08448,0),w=e.v(vs(S,bs(x,c)),y,r-a,c,0);f&&e.quad(f[0],C,w,f[1]),f=[C,w]}}function ud(e,t,n,r,i,a,o){let s=o===0?14:o===1?6:2,c=o===0?6:o===1?3:1,[l,u,d,f]=t,[p,,m,h]=n,g=u,_=[{a:[l,f],b:[d,f],A:[p,h],B:[m,h],ha:!0,hb:!0,n:[0,0,1]},{a:[d,f],b:[d,g],A:[m,h],B:[m,g],ha:!0,hb:!1,n:[1,0,0]},{a:[l,g],b:[l,f],A:[p,g],B:[p,h],ha:!1,hb:!0,n:[-1,0,0]}],v=r-i,y=(e,t)=>e>=t?0:(1-e/t)*(1-e/t),b=(e,t,n,i)=>{let o=e.a[0]+(e.A[0]-e.a[0])*n,s=e.a[1]+(e.A[1]-e.a[1])*n,c=e.b[0]+(e.B[0]-e.b[0])*n,l=e.b[1]+(e.B[1]-e.b[1])*n,u=o+(c-o)*t,d=s+(l-s)*t,f=Math.hypot(c-o,l-s),p=Math.min(3.2,f*.45),m=Math.max(e.ha?y(t*f,p):0,e.hb?y((1-t)*f,p):0);return[u,r-v*(1-(1-n)*(1-n))+a*n*n*n*m+.12*n*n*n*n-i,d]},x=e=>Math.hypot(Math.hypot(e.A[0]-e.a[0],e.A[1]-e.a[1]),v),S=.16;for(let t of _){let n=x(t),r=Math.hypot(t.B[0]-t.A[0],t.B[1]-t.A[1]),i=(t.B[0]-t.A[0])/r,a=(t.B[1]-t.A[1])/r,l=(e,n)=>(e-t.A[0])*i+(n-t.A[1])*a,u=sd(r);if(e.set(G.Roof,K.white,o===0?rd:nd),e.patch(s,c,(e,n)=>b(t,e,n,0),(e,t,r)=>[l(r[0],r[2])-u,(1-t)*n],!1,!0),o===0?cd(e,(e,n)=>{let r=l(t.a[0]+(t.A[0]-t.a[0])*n,t.a[1]+(t.A[1]-t.a[1])*n),i=l(t.b[0]+(t.B[0]-t.b[0])*n,t.b[1]+(t.B[1]-t.b[1])*n);return e<r-1e-6||e>i+1e-6?null:b(t,(e-r)/Math.max(i-r,1e-6),n,0)},r,n,c):o===1&&ld(e,(e,n)=>{let r=l(t.a[0]+(t.A[0]-t.a[0])*n,t.a[1]+(t.A[1]-t.a[1])*n),i=l(t.b[0]+(t.B[0]-t.b[0])*n,t.b[1]+(t.B[1]-t.b[1])*n);return e<r-1e-6||e>i+1e-6?null:b(t,(e-r)/Math.max(i-r,1e-6),n,0)},r),e.set(G.Gunmetal,K.gunmetalDark),e.patch(s,Math.max(1,c>>1),(e,n)=>b(t,e,.45+.55*n,S),(e,t,n)=>[n[0]+n[2],t*2],!0),o<2){e.set(G.Gold,K.gold);let n=[];for(let e=0;e<=s;e++)n.push(b(t,e/s,1,S*.45));e.tube(n,S*.55,o===0?6:4)}if(!t.hb&&t.n[2]===0){let n=[0,0,-1],r=o===0?6:2;e.set(G.Gunmetal,K.gunmetalDark);for(let i=0;i<r;i++){let a=i/r,o=(i+1)/r,s=b(t,1,a,0),c=b(t,1,o,0),l=b(t,1,a,.41000000000000003),u=b(t,1,o,S);e.face([l,u,c,s],n)}}if(!t.ha&&t.n[2]===0){let n=[0,0,-1],r=o===0?6:2;e.set(G.Gunmetal,K.gunmetalDark);for(let i=0;i<r;i++){let a=i/r,o=(i+1)/r,s=b(t,0,a,0),c=b(t,0,o,0),l=b(t,0,a,.41000000000000003),u=b(t,0,o,S);e.face([l,u,c,s],n)}}}if(o<2){for(let t of[_[0]])for(let n of[0,1]){let r=[];for(let e=0;e<=c;e++){let i=b(t,n,e/c,-.07);r.push(i)}e.set(G.Ivory,K.ivory),e.tube(r,.1,o===0?7:4,{capStart:!0});let i=r[r.length-1],a=r[r.length-2],s=i[0]-a[0],l=i[2]-a[2],u=Math.hypot(s,l)||1;e.set(G.Gold,K.gold),e.tube([i,[i[0]+s/u*.28,i[1]+.16,i[2]+l/u*.28],[i[0]+s/u*.42,i[1]+.42,i[2]+l/u*.42]],[.1,.075,.02],o===0?7:4,{capEnd:!0})}e.set(G.Gunmetal,K.gunmetal),q(e,l-.05,r-.1,f-.02,d+.05,r+.12,f+.12),q(e,d-.02,r-.1,g,d+.12,r+.12,f+.12),q(e,l-.12,r-.1,g,l+.02,r+.12,f+.12)}}function dd(e,t,n,r,i){let[a,o,s,c]=t,l=.16;if(e.set(G.Gunmetal,K.gunmetalDark),q(e,a-l,n,c-.3,s+l,r,c+l,i===0?.03:0),q(e,s-.3,n,o,s+l,r,c-.3,i===0?.03:0),q(e,a-l,n,o,a+.3,r,c-.3,i===0?.03:0),i<2){e.set(G.Gold,K.gold);let t=n+(r-n)*.62;q(e,a-l-.02,t-.035,c+l-.01,s+l+.02,t+.035,c+l+.02),e.set(G.Emit,[1,.6,.24],wu(9)),q(e,a-l+.05,n-.06,c+l-.05,s+l-.05,n+0,c+l+.01)}}function fd(e,t,n,r,i,a,o,s,c){let l=c===0?10:5,u=[],d=[];for(let e=0;e<=l;e++){let c=e/l,f=c*Math.PI/2,p=s*(1-Math.cos(f)),m=a+(o-a)*Math.sin(f),h=.12+.42*(1-c)*(1-c);u.push([t+r*p,m,n+i*p]),d.push([t+r*Math.max(0,p-h*.8),m-h*.6,n+i*Math.max(0,p-h*.8)])}e.set(G.Ivory,K.ivory),e.slab(u,d,[-i,0,r],.09),c===0&&(e.set(G.Gold,K.gold),e.tube(u.map(e=>[e[0],e[1]+.02,e[2]]),.03,4))}function pd(e,t,n,r=[1,0,0],i=[0,1,0]){return sc(e,r,i,t,0,Math.PI*2,n)}function md(e,t,n,r,i,a){let o=r+.42,s=.42,c=r+s+.55,l=1.05,u=n+l,d=a===0?40:a===1?20:12,f=(e,n)=>pd([t,o,n],e,d);e.set(G.Gunmetal,K.gunmetalDark),q(e,t-c,-.3,n-.05,t+c,i,u,a===0?.04:0,{skip:4});{let n=[];for(let e=0;e<d;e++)n.push(e/d*Math.PI*2);for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let r=Math.atan2(t>0?i-o:-(o+.3),e*c);n.push(r<0?r+Math.PI*2:r)}n.sort((e,t)=>e-t),n.push(n[0]+Math.PI*2);let a=r+s*.5,l=e=>{let n=Math.cos(e),r=Math.sin(e),a=Math.abs(n)>1e-6?c/Math.abs(n):1/0,s=r>1e-6?(i-o)/r:1/0,l=r<-1e-6?(o+.3)/-r:1/0,d=Math.min(a,s,l);return[t+n*d,o+r*d,u]},f=e=>[t+Math.cos(e)*a,o+Math.sin(e)*a,u];for(let r=0;r<n.length-1;r++){let i=[f(n[r]),f(n[r+1]),l(n[r+1]),l(n[r])];e.face(i,[0,0,1],i.map(e=>[e[0]-t+c,e[1]]))}}e.set(G.Ivory,K.ivory),e.slab(f(r+s,u+.14),f(r,u+.14),[0,0,1],.14,{capEnds:!1}),a<2&&(e.set(G.Gold,K.gold),e.tube(f(r+s+.01,u+.2),.045,5),e.tube(f(r-.01,u+.2),.04,5)),e.set(G.Ivory,K.ivoryWarm),e.patch(d,a===0?3:1,(e,n)=>{let i=e*Math.PI*2;return[t+Math.cos(i)*r,o+Math.sin(i)*r,u+.28-n*1.23]},(e,t)=>[e*Math.PI*2*r,t*l],!1,!1,e=>[t-e[0],o-e[1],0]);let p=n+.07;e.set(G.Gunmetal,K.gunmetal);{let n=f(r,p),i=e.v([t,o,p],[0,0,1],r,r),a=n.map(n=>e.v(n,[0,0,1],n[0]-t+r,n[1]-o+r));for(let t=0;t<d;t++)e.tri(i,a[t],a[t+1])}if(e.set(G.Emit,[1,.62,.3],wu(13)),q(e,t-.025,o-r+.02,p,t+.025,o+r-.02,p+.02),e.tube(f(r-.06,p+.12),.05,a===0?5:3),a<2&&(e.set(G.Gold,K.gold),e.tube(f(r*.72,p+.03),.025,4),a===0))for(let n of[-1,1])e.with({x:[1,0,0],y:[0,0,1],z:[0,-1,0],t:[t+n*.22,o,p]},()=>e.lathe([[.07,0],[.08,.05],[.03,.1],[0,.12]],8));return e.set(G.Slate,K.slate),q(e,t-r*.8,-.4,u-.1,t+r*.8,.16,u+.6,a===0?.02:0),a===0&&e.lights.push({p:[t,o,u+1.4],c:[3.2,1.8,.7],r:6,late:0}),c}function hd(e,t,n,r,i,a,o,s,c,l){let u=t+o,d=n+o,f=l===0?10:l===1?5:1,p=l===0?6:l===1?3:1,m=Math.max(0,u-d),h=e=>[u-e*(u-m),d*(1-e)],g=(e,t)=>{let n=Math.min(e,1-e)*t,r=2.6;return n>=r?0:(1-n/r)*(1-n/r)},_=e=>a+s*(.3*e+.7*e*e),v=(e,t,n,a=0)=>{let[o,s]=h(n),l=e&1?2*s:2*o,u=0,d=0;e===0?(u=-o+t*2*o,d=s):e===1?(u=o,d=s-t*2*s):e===2?(u=o-t*2*o,d=-s):(u=-o,d=-s+t*2*s);let f=_(n)+c*(1-n)*(1-n)*g(t,Math.max(l,.01))-a;return[r+u,f,i+d]},y=Math.hypot(d,s);for(let t=0;t<4;t++){let n=t&1?d:u,r=sd(2*n);e.set(G.Roof,K.white,l===0?rd:nd),e.patch(f,p,(e,n)=>v(t,e,n),(e,i)=>{let[a,o]=h(i),s=t&1?2*o:2*a;return[(e-.5)*s+n-r,i*y]}),l===0?cd(e,(e,r)=>{let i=1-r,[a,o]=h(i),s=t&1?o:a,c=e-n;return Math.abs(c)>s+1e-6||s<1e-4?null:v(t,(c+s)/(2*s),i)},2*n,y,p):l===1&&ld(e,(e,r)=>{let i=1-r,[a,o]=h(i),s=t&1?o:a,c=e-n;return Math.abs(c)>s+1e-6||s<1e-4?null:v(t,(c+s)/(2*s),i)},2*n);let i=o/(d+1e-4)*.9;e.set(G.Gunmetal,K.gunmetalDark),e.patch(f,1,(e,n)=>v(t,e,n*i,.16),(e,t,n)=>[n[0]+n[2],t],!0)}if(l<2){e.set(G.Gold,K.gold);for(let[t,n]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let a=[];for(let e=0;e<=p;e++){let o=e/p,[s,l]=h(o);a.push([r+t*s,_(o)+c*(1-o)*(1-o)+.06,i+n*l])}e.tube(a,.09,l===0?6:4)}let t=_(1)+.08;e.tube([[r-m-.1,t,i],[r+m+.1,t,i]],.13,l===0?8:4,{capStart:!0,capEnd:!0});for(let n of m>.3?[-1,1]:[0])e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[r+n*m,t,i]},()=>{e.lathe([[.16,0],[.2,.12],[.1,.3],[.13,.5],[.04,.9],[0,1.25]],l===0?10:6)})}}function gd(e,t,n,r,i,a,o,s,c,l){let u=t+o*.55,d=n+o,f=l===0?16:l===1?7:3,p=l===0?12:l===1?6:3,m=(e,t)=>{let n=Math.sin(Math.PI*t),r=Math.abs(2*e-1);return a+s*n**.7+c*r*r*r*(.35+.65*n)},h=(e,t,n)=>[r-u+2*u*e,m(e,t)-n,i-d+2*d*t],g=e=>{let t=0,n=m(.5,.5),r=.5,i=Math.abs(e-.5);for(let a=1;a<=12;a++){let o=.5+i*a/12*Math.sign(e-.5||1),s=m(.5,o);t+=Math.hypot((o-r)*2*d,s-n),n=s,r=o}return t},_=g(1),v=sd(2*u);if(e.set(G.Roof,K.white,l===0?rd:nd),e.patch(f,p,(e,t)=>h(e,t,0),(e,t)=>[e*2*u-v,_-g(t)],!1),l===0)for(let t of[1,-1])cd(e,(e,n)=>e<0||e>2*u?null:h(e/(2*u),.5+.5*t*n,0),2*u,e=>_-g(.5+.5*t*e),p>>1);else if(l===1)for(let t of[1,-1])ld(e,(e,n)=>e<0||e>2*u?null:h(e/(2*u),.5+.5*t*n,0),2*u);e.set(G.Gunmetal,K.gunmetalDark),e.patch(f,p,(e,t)=>h(e,t,.2),(e,t,n)=>[n[0],n[2]],!0);let y=l===0?16:l===1?8:4;for(let t of[0,1]){let n=[],r=[];for(let e=0;e<=y;e++){let i=e/y,a=h(t,i,-.06),o=.22+.3*Math.sin(Math.PI*i);n.push(a),r.push([a[0],a[1]-o,a[2]])}e.set(G.Ivory,K.ivory),e.slab(n,r,[1,0,0],.13),l<2&&(e.set(G.Gold,K.gold),e.tube(n.map(e=>[e[0],e[1]+.03,e[2]]),.045,5))}if(l<2){e.set(G.Gold,K.gold);let t=[];for(let e=0;e<=f;e++)t.push(h(e/f,.5,-.05));e.tube(t,.08,l===0?6:4)}}function _d(e,t,n,r,i,a,o,s,c,l){let u=l===0?22:l===1?11:6,d=[],f=[];for(let e=0;e<=u;e++){let c=e/u,l=n+(r-n)*c,p=i+(a-i)*c+o*Math.sin(Math.PI*c);p=Math.max(p,s(l)+.35);let m=.12+.62*Math.sin(Math.PI*Math.min(1,c*1.08))**.85;d.push([t,l,p]),f.push([t,l-m*.25,p-m])}e.set(G.Ivory,K.ivory),e.slab(d,f,[1,0,0],.16),l<2&&(e.set(G.Gold,K.gold),e.tube(d.map(e=>[e[0]+c*.17,e[1],e[2]-.02]),.035,4),e.set(G.Emit,[1,.6,.22],wu(10)),e.tube(f.map((e,t)=>[e[0]-c*0,e[1]+.04,e[2]+.06+0*t]),.03,4))}function vd(e,t=`tower`,n=0){let r=new oc,i={tiers:[],roof:`pagoda`,signs:[]};for(let t=0;t<3;t++)r.beginLod(t),r.detail=Math.max(t,n),i=yd(r,e,Math.max(t,n));return{mesh:r.finish(t,[520,170]),info:i}}function yd(e,t,n){let r=gt(t.seed),i=[],a=t.w,o=t.d,s=t.height,c=Math.min(-.6,t.foot),l=t.loud??r.float(),u=a/2,d=o/2,f=4.6,p=5.05,m=r.range(3.3,3.7),h=r.range(1.6,2.3),g=Math.ceil(-c/m+1)*m,_=r.float()<.4?K.wallWarm:K.wall,v=r.float(),y=v<.48?`pagoda`:v<.7?`barrel`:v<.85?`crown`:`deck`,b=Su(Math.min(a,o)*.3,2.2,4.6),x=y===`barrel`?2.6:y===`deck`?3.2:b+.8,S=Math.max(1,Math.round((s-p-x)/m)),C=S>=8?3:S>=4?2:1,w=C===3?[.42,.33]:C===2?[.58]:[],T=[];{let e=S;for(let t=0;t<C-1;t++){let n=Math.max(2,Math.round(S*w[t]));T.push(n),e-=n}T.push(Math.max(1,e))}let E=l>.55?1:r.float()<.5?0:2,D=r.float(),O=pu[r.int(pu.length)],k=r.range(1.35,1.75),A=r.range(.75,1.15),j=[],M=-u+r.range(.9,1.4),N=u-r.range(.9,1.4),P=-d+r.range(.6,1.2),F=d-r.range(1.3,1.9),I=p;for(let e=0;e<C;e++){if(e>0){if(M+=r.range(1.1,1.8),N-=r.range(1.1,1.8),F-=r.range(1.4,2.2),P+=r.range(.5,1.4),N-M<4.6){let e=(M+N)/2;M=e-2.3,N=e+2.3}if(F-P<4.6){let e=(P+F)/2;P=e-2.3,F=e+2.3}}let t=e===0||r.float()<.5?E:(E+1+r.int(2))%3,n=I+T[e]*m;j.push({x0:M,x1:N,z0:P,z1:F,y0:I,y1:n,style:t,fh:m,bay:h,col:_}),I=n}let L=j[j.length-1];e.stage=_s.Frame,e.reveal=0,e.seed=1,e.set(G.Steel,K.steel);let R=(t,r,i,a,o,s)=>{let c=.22,l=.32,u=[[t+c,i+c],[r-c,i+c],[t+c,a-c],[r-c,a-c]];if(n<2){let e=Math.floor((r-t)/4.2),n=Math.floor((a-i)/4.2);for(let n=1;n<=e;n++){let o=t+(r-t)*n/(e+1);u.push([o,i+c],[o,a-c])}for(let e=1;e<=n;e++){let o=i+(a-i)*e/(n+1);u.push([t+c,o],[r-c,o])}}for(let[t,r]of u)q(e,t-l/2,o,r-l/2,t+l/2,s,r+l/2,n===0?.03:0);for(let n=o;n<s-.5;n+=m)q(e,t+.12,n-.12,i+.12,r-.12,n+.12,a-.12,0,{bottom:!0})};R(-u,u,-d,d,c,f);for(let e of j)R(e.x0,e.x1,e.z0,e.z1,e.y0,e.y1);if(n<2){e.stage=_s.Head,e.reveal=0;let t=(t,n,r,i,a,o)=>{e.set(G.Steel,K.steel,[0,0,xu(a),xu(o)]);let s=.55,c=.22,l=.1,u=.55;q(e,t-s-c,l,i+s-c,n+s+c,u,i+s+c,.04,{bottom:!0}),q(e,t-s-c,l,r-s-c,n+s+c,u,r-s+c,.04,{bottom:!0}),q(e,t-s-c,l,r-s+c,t-s+c,u,i+s-c,.04,{bottom:!0}),q(e,n+s-c,l,r-s+c,n+s+c,u,i+s-c,.04,{bottom:!0});for(let[a,o]of[[t-s,r-s],[n+s,r-s],[t-s,i+s],[n+s,i+s]])q(e,a-.16,u,o-.16,a+.16,2.1500000000000004,o+.16)};t(-u,u,-d,d,c,5);for(let e of j)t(e.x0,e.x1,e.z0,e.z1,e.y0-.4,e.y1+.4)}e.stage=_s.Shell,e.seed=2;let z=2.37,B=Su(r.range(-.22,.22)*a,-u+z+.6,u-z-.6),ee=a>=6.34;{Eu(e,-u,u,-d,d,c,f,0,m,h*1.1,K.wallWarm,g,14),e.set(G.Slate,K.slate),e.face([[-u,c,d],[u,c,d],[u,0,d],[-u,0,d]],[0,0,1],[[0,0],[a,0],[a,-c],[0,-c]]);let t=a/Math.max(1,Math.round(a/3.1));e.set(G.Facade,K.gunmetal,[t*32,f*32,3,0]),e.face([[-u,0,d],[u,0,d],[u,f,d],[-u,f,d]],[0,0,1],[[0,0],[a,0],[a,f],[0,f]]),e.set(G.Slate,K.slate),q(e,-u,f,-d,u,p,d,0,{bottom:!1}),e.set(G.Slate,K.slate);let r=Math.max(c,-1.2);if(q(e,-u-.2,r,-d-.2,-u+.02,.55,d+.02,n===0?.03:0),q(e,u-.02,r,-d-.2,u+.2,.55,d+.02,n===0?.03:0),q(e,-u-.02,r,-d-.2,u+.02,.55,-d+.02,n===0?.03:0),-c>3&&n<2){e.set(G.Gunmetal,K.gunmetal);let t=Math.max(1,Math.round(a/5));for(let n=0;n<=t;n++){let r=-u+a*n/t;q(e,r-.35,c,-d-.7,r+.35,4.3,-d+.05,.05)}let n=Math.max(1,Math.round(o/5));for(let t=1;t<n;t++){let r=-d+o*t/n;for(let t of[-1,1])q(e,t>0?u-.05:-u-.7,c,r-.35,t>0?u+.7:-u+.05,4.3,r+.35,.05)}}}for(let t=0;t<j.length;t++){let r=j[t];e.seed=3+t,Eu(e,r.x0,r.x1,r.z0,r.z1,r.y0,r.y1,r.style,r.fh,r.bay,r.col,g),e.set(G.Ivory,K.ivory);let i=.5,a=r.y0+(t===0?m*.75:m)-.25,o=r.y1;for(let[t,n]of[[r.x0,r.z0],[r.x1,r.z0],[r.x0,r.z1],[r.x1,r.z1]])q(e,t-i/2,n<r.z1?r.y0:a,n-i/2,t+i/2,o,n+i/2,.07);if(r.x1-r.x0>9&&n<2){let t=(r.x0+r.x1)/2;q(e,t-.2,a,r.z1-.05,t+.2,o,r.z1+.22,.05)}if(r.style===1&&n<2){e.set(G.Gunmetal,K.gunmetal);let t=Math.max(1,Math.round((r.x1-r.x0)/r.bay));for(let i=1;i<t;i+=2){let s=r.x0+(r.x1-r.x0)*i/t;q(e,s-.05,a+.2,r.z1,s+.05,o-.1,r.z1+.42,n===0?.02:0)}}}for(let t=1;t<j.length;t++){let n=j[t-1];e.set(G.Slate,K.gunmetalDark),q(e,n.x0,n.y1-.25,n.z0,n.x1,n.y1+.02,n.z1,0)}let te=[[-u,-d,u,d],...j.map(e=>[e.x0,e.z0,e.x1,e.z1])],ne=[f,...j.map(e=>e.y1)],re=e=>e===0?k*.85:k;if(j.length>=2&&r.float()<0){let t=e=>{let t=e<p?d:L.z1;for(let n of j)e>=n.y0&&e<=n.y1&&(t=n.z1);for(let n=0;n<j.length;n++)e>ne[n]-.8&&e<j[n].y0+m+.6&&(t=Math.max(t,te[n][3]+re(n)+.5));return e>L.y1-.5&&(t=Math.max(t,L.z1+k+.6)),t},i=L.y1+(y===`pagoda`||y===`crown`?b*.7:1.4)+r.range(1.6,3.2),a=r.range(1,1.8);e.reveal=f;for(let r of[-1,1])_d(e,r<0?L.x0-.5:L.x1+.5,p,i,t(6.05),L.z1-.4,a,t,r,n)}if((t.apron??0)>.5){let r=t.apron,i=-u-.3,a=u+.3,o=t.ground??(()=>0),s=e=>{let t=-1/0;for(let n=0;n<=8;n++)t=Math.max(t,o(i+(a-i)*n/8,e));return t},l=(e,t)=>{let n=1/0;for(let r=0;r<=8;r++)for(let s of[e,t])n=Math.min(n,o(i+(a-i)*r/8,s));return n},f=.16,p=.42,m=d+r,h=[],g=d-.05,_=.05,v=d+1.3;for(;g<m-.05;){let e=Math.max(v,g+p);for(;e<m&&s(e+p)+.05>=_-f*.5;)e+=p;e=Math.min(e,m),h.push([g,e,_]),g=e,v=0;let t=s(Math.min(m,g+p))+.05;_=Math.max(t,_-f)}e.stage=_s.Step;let y=Math.max(c,-30)+.5,b=n===2?[[h[0][0],h[h.length-1][1],h[0][2]]]:h;for(let t=0;t<b.length;t++){let[r,o,s]=b[t];e.reveal=y+Math.min(t,60)*.5;let c=Math.min(s-.3,l(r,o)-.35);if(e.set(G.Slate,K.slate),q(e,i,c,r,a,s,o,n===0?.02:0),n===0&&t>0&&(e.set(G.Gunmetal,K.gunmetalDark),q(e,i+.14,s-.03,r-.008,a-.14,s+.004,r+.04)),n<2)for(let t of[i-.02,a-.2])e.set(G.Ivory,K.ivory),q(e,t,c,r,t+.22,s+.14,o,n===0?.02:0),e.set(G.Gold,K.gold),q(e,t+.03,s+.14,r,t+.19,s+.16,o)}if(n<2){let[,t,n]=h[h.length-1];e.set(G.Emit,[1,.6,.22],wu(10)),q(e,i+.25,n-.01,t-.34,a-.25,n+.012,t-.29)}e.stage=_s.Shell}else e.set(G.Slate,K.slate),q(e,-u-.25,Math.max(c,-1.5),d-.05,u+.25,.12,d+.75,n===0?.02:0),n<2&&(e.set(G.Gold,K.gold),q(e,-u-.25,.12,d+.6,u+.25,.15,d+.75));y===`deck`&&(e.set(G.Slate,K.gunmetalDark),e.face([[L.x0,L.y1,L.z1],[L.x1,L.y1,L.z1],[L.x1,L.y1,L.z0],[L.x0,L.y1,L.z0]],[0,1,0],[[L.x0,L.z1],[L.x1,L.z1],[L.x1,L.z0],[L.x0,L.z0]])),e.stage=_s.Extrude,e.reveal=2.8,e.seed=10;{let o=a-1.2,s=ee?B-z-.05:1/0,c=ee?B+z+.05:-1/0,l=ee?[[-o/2,s],[c,o/2]]:[[-o/2,o/2]];for(let[t,n]of l)n-t<.8||(e.set(G.Gunmetal,K.gunmetal),q(e,t,3.35,d,n,3.55,d+1.35,.04,{bottom:!0}),e.set(G.Emit,[1,.82,.55],wu(7)),q(e,t+.2,3.3,d+1.1,n-.2,3.36,d+1.25),e.set(G.Gold,K.gold),q(e,t,3.55,d+1.3,n,3.62,d+1.38));n===0&&e.lights.push({p:[ee?B>0?-u*.5:u*.5:0,2.6,d+2.2],c:bu,r:9,late:0});let f=ee?[[-u+.8,s-.25],[c+.25,u-.8]]:[[-u+.8,u-.8]],p=0;for(let[n,a]of f){let o=a-n;if(o<1.6)continue;let s=Math.max(1,Math.round(o/5));for(let a=0;a<s;a++,p++){let c=Math.min(4.2,o/s-.4),l=n+o*(a+.5)/s;if(c<1.2)continue;let u=lu(t.seed+p*3),f=pu[(r.int(pu.length)+p)%pu.length];e.set(G.Gunmetal,K.gunmetalDark),q(e,l-c/2-.06,3.68,d+.02,l+c/2+.06,4.42,d+.16),e.set(G.Sign,f,[192,1,0,0]),Tu(e,[l,4.05,d+.165],[1,0,0],[0,1,0],[0,0,1],Math.min(c,.68*4.2),Math.min(.68,c/4.2*.68*1.6),fu(u)),i.push({c:[l,4.05,d+.165],n:[0,0,1],w:Math.min(c,.68*4.2),h:Math.min(.68,c/4.2*.68*1.6),kind:`shop`})}}}ee&&(e.reveal=.5,md(e,B,d,1.4,4.5,n));for(let t=0;t<j.length;t++){let r=j[t],i=te[t],a=ne[t];e.seed=20+t,e.reveal=a-.5;let o=re(t),s=r.y0+(t===0?m*.75:m)+.1,c=a-.25;if(dd(e,i,a,a+.55+(t===0?.35:0),n),ud(e,[r.x0,r.z0,r.x1,r.z1],[i[0]-o,i[1],i[2]+o,i[3]+o],s,c,t===0?A*.8:A,n),n<2)for(let t of[-1,1])fd(e,t<0?i[0]:i[2],i[3],t*.7071,.7071,a-2,a-.25,o*.85,n)}let ie=D>.35;for(let t of j){e.reveal=t.y0,e.set(G.Emit,ie?[.4,1,.9]:O,wu(ie?12:10,1,+!!ie));for(let n of[t.x0,t.x1])q(e,n-.04,t.y0+.2,t.z1+.25,n+.04,t.y1-.1,t.z1+.29)}e.seed=40;let V=L.y1,H=(L.x1-L.x0)/2,U=(L.z1-L.z0)/2,ae=(L.x0+L.x1)/2,oe=(L.z0+L.z1)/2;if(e.reveal=V-.3,dd(e,[L.x0,L.z0,L.x1,L.z1],V,V+(y===`deck`?.5:.8),n),y===`pagoda`||y===`crown`)hd(e,H+.15,U+.15,ae,oe,V+.3,k+.1,b,A*1.1,n);else if(y===`barrel`)gd(e,H+.15,U+.15,ae,oe,V+.4,1.2,Su(U*.45,1.5,2.8),Su(H*.18,.6,1.4),n);else{e.set(G.Gunmetal,K.gunmetal);let t=.22;q(e,L.x0-.1,V,L.z1-t,L.x1+.1,V+1,L.z1+.1,.04),q(e,L.x0-.1,V,L.z0-.1,L.x1+.1,V+1,L.z0+t,.04),q(e,L.x0-.1,V,L.z0+t,L.x0+t,V+1,L.z1-t,.04),q(e,L.x1-t,V,L.z0+t,L.x1+.1,V+1,L.z1-t,.04),e.set(G.Gold,K.gold),q(e,L.x0-.14,V+1,L.z1-t-.02,L.x1+.14,V+1+.07,L.z1+.14);let r=ae-H*.15,i=L.x1-.7,a=L.z0+.7,o=oe+U*.35;e.set(G.Facade,_,[h*32,m*32,2,0]),Eu(e,r,i,a,o,V,V+2.6,2,m,h,_,g),hd(e,(i-r)/2,(o-a)/2,(r+i)/2,(a+o)/2,V+2.7,1,Su(Math.min(i-r,o-a)*.3,1.2,2.4),.6,n)}if(y===`crown`){e.reveal=V+.5;let t=Su(U*1.3,3.5,7.5)+b*.5,r=n===0?18:8;for(let i of[-1,1]){let a=ae+i*(H+.35),o=[],s=[];for(let e=0;e<=r;e++){let n=e/r,i=n*Math.PI*.92,c=oe-U*1.05+Math.sin(i*.5)*2*U*1.15,l=V+.3+Math.sin(i)*t;o.push([a,l,c]);let u=.25+.75*Math.sin(n*Math.PI);s.push([a,l-u*.9,c+Math.cos(i)*.2*u])}e.set(G.Ivory,K.ivory),e.slab(o,s,[1,0,0],.22),n<2&&(e.set(G.Gold,K.gold),e.tube(o.map(e=>[e[0]+i*.24,e[1]-.12,e[2]]),.05,5),e.set(G.Emit,[1,.6,.2],wu(12,1)),e.tube(o.map(e=>[e[0]-i*.24,e[1]-.14,e[2]]),.04,4))}}{e.reveal=f;let a=n===0?1:n===1?.5:0,o=[];for(let e=0;e<j.length;e++){let t=te[e],n=j[e];n.z0-t[1]>1.3&&o.push([t[0]+.4,t[2]-.4,t[1]+.2,n.z0-.2,ne[e]+(e===0?.45:0)])}if(y===`deck`&&o.push([L.x0+.5,ae-H*.15-.4,L.z0+.5,L.z1-.6,V]),a>0)for(let[t,i,a,s,c]of o){let o=s-a,l=i-t;if(l<2)continue;let u=Math.max(1,Math.floor(l/2.6));for(let i=0;i<u;i++){let d=t+(i+.5)*l/u,f=r.float();if(e.reveal=c,f<.55||o<1.6){let t=Math.min(.8,o*.45);if(e.set(G.Gunmetal,[.2,.2,.21]),q(e,d-.85,c,(a+s)/2-t,d+.85,c+.95,(a+s)/2+t,.05),n===0){e.set(G.Rubber,K.rubber);for(let n of[-.42,.42])e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[d+n,c+.95,(a+s)/2]},()=>e.lathe([[Math.min(.34,t*.85),0],[Math.min(.34,t*.85),.05],[0,.03]],10))}}else{let t=Math.min(.95,o*.42),i=r.range(1.6,2.4),l=(a+s)/2;e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[d,c+.7,l]},()=>{e.set(G.Gunmetal,K.gunmetal),e.lathe([[0,-.02],[t,-.02],[t,0],[t,i],[t*.55,i+.4],[.1,i+.5],[0,i+.5]],n===0?14:8),e.set(G.Ivory,K.ivory);for(let r of[.3,i-.3])e.lathe([[t+.05,r-.06],[t+.05,r+.06]],n===0?14:8)}),e.set(G.Steel,K.gunmetalDark);for(let[n,r]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])q(e,d+n*t-.06,c,l+r*t-.06,d+n*t+.06,c+.7,l+r*t+.06)}}if(n===0){e.set(G.Gunmetal,K.gunmetal);let n=a+.15;e.tube([[t,c+.35,n],[i,c+.35,n]],.07,6,{capStart:!0,capEnd:!0});for(let r=t+.4;r<i;r+=1.6)q(e,r-.04,c,n-.04,r+.04,c+.3,n+.04)}}if(s>20&&n<2){let t=L.x1-.6,n=L.z0+.6,i=r.range(4,8)+s*.06,a=V+(y===`deck`?0:.4);e.reveal=V,e.set(G.Gunmetal,K.gunmetal),e.tube([[t,a,n],[t,V+i,n]],[.1,.05],6,{capEnd:!0});for(let r of[.5,.75])e.tube([[t-.5,V+i*r,n],[t+.5,V+i*r,n]],.03,4);e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[t,V+i,n]},()=>{e.set(G.Gunmetal,K.gunmetalDark),e.lathe([[.09,-.06],[.09,0],[0,0]],12),e.set(G.Emit,[1,.1,.06],wu(9,1)),e.lathe([[.06,0],[.065,.05],[.05,.11],[0,.14]],12),e.set(G.Gunmetal,K.gunmetalDark);for(let t=0;t<4;t++){let n=t*Math.PI/2;e.tube([[Math.cos(n)*.075,0,Math.sin(n)*.075],[Math.cos(n)*.075,.1,Math.sin(n)*.075],[0,.17,0]],.008,3)}})}if(y===`deck`&&a>.9&&r.float()<.7){let t=ae+H*.45,i=L.z1-1;e.set(G.Ivory,K.ivory),q(e,t-1,V,i-.55,t+1,V+.55,i+.55,.05),e.set(G.Rubber,K.soil),q(e,t-.9,V+.5,i-.45,t+.9,V+.57,i+.45),bd(e,[t,V+.55,i],.9,r,n,r.float()<.6)}if(s>18&&r.float()<.6){e.reveal=V+1;let r=V+(y===`deck`?0:y===`barrel`?.4+Su(U*.45,1.5,2.8):.3+b),a=uu(t.seed),o=Su(H*2-.6,5,10),s=o/4,c=r+(y===`deck`?1.6:.9)+s/2,l=y===`deck`?L.z1-.9:oe+.25;if(y!==`crown`){e.set(G.Steel,K.gunmetalDark);for(let t of[-.35,.35])q(e,ae+t*o-.08,r-1.2,l-.5,ae+t*o+.08,c,l-.34);q(e,ae-o/2-.1,c-s/2-.1,l-.3,ae+o/2+.1,c+s/2+.1,l-.05,.03);let u=D>.6?[.4,1,.9]:pu[(t.seed>>>3)%pu.length];e.set(G.Sign,u,[255,0,D>.6?255:0,0]),Tu(e,[ae,c,l],[1,0,0],[0,1,0],[0,0,1],o,s,fu(a)),i.push({c:[ae,c,l],n:[0,0,1],w:o,h:s,kind:`roof`}),n===0&&e.lights.push({p:[ae,c,l+2.5],c:[u[0]*3,u[1]*3,u[2]*3],r:12,late:1})}}}if(n<2){e.seed=50;for(let t of j){if(t.style===1)continue;let i=Math.round((t.y1-t.y0)/m);for(let a of[-1,1]){if(r.float()<.35)continue;let o=a<0?t.x0:t.x1,s=1+r.int(Math.max(1,i-1)),c=t.y0+s*m-.02;if(c+1.1>t.y1)continue;let l=r.range(t.z0+1.4,Math.max(t.z0+1.5,t.z1-1.4)),u=Math.min(2*t.bay,t.z1-t.z0-1.2)/2;e.reveal=c;let d=o+a*.95;e.set(G.Slate,K.gunmetal),q(e,Math.min(o,d),c-.14,l-u,Math.max(o,d),c+.02,l+u,n===0?.02:0,{bottom:!0}),e.set(G.Ivory,K.ivory),q(e,Math.min(d,d-a*.08),c,l-u,Math.max(d,d-a*.08),c+.95,l+u,n===0?.02:0);for(let t of[l-u,l+u-.08])q(e,Math.min(o,d),c,t,Math.max(o,d),c+.95,t+.08,0);e.set(G.Gold,K.gold),q(e,Math.min(d,d-a*.12)-.01,c+.95,l-u,Math.max(d,d-a*.12)+.01,c+1,l+u)}}if(n===0){let t=r.float()<.5?-1:1,n=j[0],i=(t<0?n.x0:n.x1)+t*.14;e.reveal=f,e.set(G.Gunmetal,K.gunmetal);for(let r of[0,.22]){let a=n.z0+.7+r;e.tube([[i+t*r*.3,n.y0,a],[i+t*r*.3,n.y1-.3,a]],.065-r*.1,6)}for(let r=n.y0+.6;r<n.y1-.3;r+=m)q(e,Math.min(i-t*.12,i+t*.16),r-.05,n.z0+.55,Math.max(i-t*.12,i+t*.16),r+.05,n.z0+1.1);let a=u+.12,o=-d+.6;e.stage=_s.Shell,e.tube([[a,c,o],[a,f,o]],.09,6),e.stage=_s.Extrude}e.reveal=2.4;for(let t of[-1,1]){if(r.float()<.4)continue;let n=t*u,i=r.range(-d+2,d-2.2),a=Math.min(2.4,d-.8);e.set(G.Cloth,K.white,[0,2,0,0]);let o=[n,3.15,i-a/2],s=[n,3.15,i+a/2],c=[n+t*1.1,2.6,i+a/2],l=[n+t*1.1,2.6,i-a/2],f=Ts([t*.45,.9,0]);e.face([o,s,c,l],f,[[20,20],[20+a,20],[20+a,21.1],[20,21.1]]),e.face([o,s,c,l],[-f[0],-f[1],-f[2]],[[20,20],[20+a,20],[20+a,21.1],[20,21.1]]),e.face([l,c,[c[0],2.35,c[2]],[l[0],2.35,l[2]]],[t,0,0],[[20,20],[20+a,20],[20+a,20.25],[20,20.25]],1),e.set(G.Gold,K.gold),e.tube([l,c],.03,4)}}e.seed=60;for(let a=0;a<Math.min(j.length,s>24?2:1);a++){let o=j[a],s=o.y0+m*1.05+.3;if(o.y1-.6-s<3.2)continue;let c=(r.float()<.5?-1:1)*(a?-1:1),l=cu(t.seed+1+a*5),u=1.35,d=Math.min(u*4,o.y1-.6-s),f=c>0?o.x1+.25:o.x0-.25,p=f+c*1.025,h=o.z1-.85,g=s+d/2;e.reveal=s,e.set(G.Gunmetal,K.gunmetalDark),q(e,p-u/2-.08,g-d/2-.08,h-.17,p+u/2+.08,g+d/2+.08,h+.17,.03);for(let t of[g-d*.35,g+d*.35])q(e,Math.min(f,p-c*u/2),t-.09,h-.07,Math.max(f,p-c*u/2),t+.09,h+.07);let _=pu[((t.seed>>>5)+a*3)%pu.length];e.set(G.Sign,_,[255,0,0,0]),Tu(e,[p,g,h+.175],[1,0,0],[0,1,0],[0,0,1],u,d,fu(l)),i.push({c:[p,g,h+.175],n:[0,0,1],w:u,h:d,kind:`blade`}),Tu(e,[p,g,h-.175],[-1,0,0],[0,1,0],[0,0,-1],u,d,fu(l)),e.set(G.Emit,_,wu(9,1)),q(e,p-u/2-.1,g-d/2-.1,h-.03,p+u/2+.1,g-d/2-.06,h+.03),n===0&&e.lights.push({p:[p,g-d*.25,h+3.2],c:[Cu(_[0])*4,Cu(_[1])*4,Cu(_[2])*4],r:10,late:1})}{let n=Math.min(j.length+ +(l>.5),3);for(let a=0;a<n;a++){let n=j[Math.min(a,j.length-1)],o=n.x1-n.x0;if(o<5||n.y1-n.y0-m<3.2)continue;let s=lu(t.seed+7+a*5),c=Math.min(o*.62,6.2),l=c/2.5,u=a+(t.seed&1)&1?n.x0+.6+c/2:n.x1-.6-c/2,d=n.y0+m*1.05+l/2+.3,f=n.y1-l/2-.5;if(f<d)continue;let p=d+(f-d)*r.float(),h=n.z1+.42;e.reveal=p-l/2,e.set(G.Gunmetal,K.gunmetalDark),q(e,u-c/2-.08,p-l/2-.08,n.z1,u+c/2+.08,p+l/2+.08,h-.01,.03);let g=a===0&&D>.5?[.4,1,.9]:pu[(t.seed+a*7)%pu.length];e.set(G.Sign,g,[220,1,a===0&&D>.5?255:0,0]),Tu(e,[u,p,h],[1,0,0],[0,1,0],[0,0,1],c,l,fu(s)),i.push({c:[u,p,h],n:[0,0,1],w:c,h:l,kind:`board`})}}if(j.length>1&&n<2){let n=j[1],i=r.float()<.5?-1:1,a=Math.min(3.2,(n.z1-n.z0)*.6,(n.y1-n.y0-m)*.6);if(a>1.8&&(n.y0+n.y1)/2-a/2>n.y0+m+.2){let r=[`sun`,`crescent`,`koi`,`orbit`,`runeA`,`wave`],o=du(r[(t.seed>>>7)%r.length]),s=i>0?n.x1+.12:n.x0-.12,c=(n.y0+n.y1)/2,l=(n.z0+n.z1)/2;e.reveal=c-a/2,e.set(G.Gunmetal,K.gunmetalDark),e.with({x:[0,0,-i],y:[0,1,0],z:[i,0,0],t:[s,c,l]},()=>e.lathe([[a/2+.12,-0],[a/2+.12,.1],[0,.1]],24)),e.set(G.Sign,[.4,1,.9],[255,0,255,0]),Tu(e,[s+i*.11,c,l],[0,0,-i],[0,1,0],[i,0,0],a,a,fu(o))}}if(n===0){e.seed=70;let t=6+r.int(10);for(let n=0;n<t;n++){let t=j[r.int(j.length)],n=1+r.int(Math.max(1,Math.round((t.y1-t.y0)/m)-1)),i=t.y0+n*m+.25,a=r.int(3);if(!(i+.6>t.y1)){if(e.reveal=i,e.set(G.Gunmetal,[.2,.2,.21]),a<2){let n=a?1:-1,o=n>0?t.x1:t.x0,s=r.range(t.z0+.8,t.z1-.8);q(e,Math.min(o,o+n*.5),i,s-.42,Math.max(o,o+n*.5),i+.55,s+.42,.03)}else{let n=r.range(t.x0+.8,t.x1-.8),a=t.z0;q(e,n-.42,i,a-.5,n+.42,i+.55,a,.03)}}}}return{tiers:j.map(e=>[e.x0,e.z0,e.x1,e.z1,e.y0,e.y1]),roof:y,signs:i}}function bd(e,t,n,r,i,a){let o=[],s=t[0],c=t[2],l=i===0?6:3;for(let e=0;e<=l;e++){let i=e/l;o.push([s,t[1]+i*1.15*n,c]),s+=r.range(-.1,.1)*n,c+=r.range(-.1,.1)*n}e.set(G.Rubber,[.19,.13,.095]),e.tube(o,o.map((e,t)=>(.1-t*.011)*n),i===0?7:4);let u=i===2?2:3,d=[];for(let t=0;t<u;t++){let a=o[Math.min(o.length-1,2+t)],s=t/u*Math.PI*2+r.range(-.5,.5),c=r.range(.35,.6)*n,l=[a[0]+Math.cos(s)*c,a[1]+r.range(.05,.3)*n,a[2]+Math.sin(s)*c];i<2&&e.tube([a,[(a[0]+l[0])/2,(a[1]+l[1])/2+.05*n,(a[2]+l[2])/2],l],[.05*n,.035*n,.025*n],i===0?5:3),d.push(l)}d.push(o[o.length-1]);let f=i===0?12:i===1?4:1,p=i===0?9:5;for(let t of d)for(let i=0;i<f;i++){let i=r.range(0,Math.PI*2),o=f>1?Math.sqrt(r.float())*.3*n:0,s=(f>1?r.range(.085,.15):.34)*n,c=f>1?r.range(-.08,.1)*n:0,l=r.float(),u=a?[.96-.06*l,.62+.26*l*l,.7+.16*l]:[.13+.05*l,.23+.08*l,.12];e.set(G.Foliage,u),e.ao=f>1?Su(.62+(c/n+.08)*1.6+o/n*.6,.55,1):.85;let d=[t[0]+Math.cos(i)*o,t[1]+c,t[2]+Math.sin(i)*o],m=r.range(.62,.8);e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:d},()=>e.lathe([[0,-s*m],[s*.72,-s*.78*m],[s,-.1*s*m],[s*.86,s*.5*m],[s*.45,s*.9*m],[0,s*m]],p))}e.ao=1}function xd(){let e=new oc;for(let t=0;t<3;t++){e.beginLod(t),e.stage=_s.Rise,e.seed=1;let n=t===0?12:t===1?8:5;e.set(G.Ivory,K.ivory),e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,0,0]},()=>e.lathe([[.3,-.3],[.3,0],[.28,.42],[.2,.55],[.11,.62]],n,{edgeAt:[1,3]})),e.set(G.Gunmetal,K.gunmetal),e.tube([[0,.55,0],[0,4.6,0]],[.085,.065],t===0?10:6),e.set(G.Gold,K.gold);for(let t of[.66,2.2,4.55])e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,t,0]},()=>e.lathe([[.1,-.05],[.11,0],[.11,.06],[.09,.09]],n));e.stage=_s.Arm;let r=t===0?14:6,i=sc([0,3.55,1],[0,0,1],[0,1,0],1.25,Math.PI*1.02,Math.PI*.12,r).map(e=>[e[0],e[1],e[2]]),a=i.map((e,t)=>{let n=t/r,i=.08+.12*Math.sin(n*Math.PI);return[e[0],e[1]-i,e[2]+0]});e.set(G.Ivory,K.ivory),e.slab(i,a,[1,0,0],.055),t<2&&(e.set(G.Gold,K.gold),e.tube(i.map(e=>[e[0],e[1]+.012,e[2]]),.022,4));let o=i[r];e.set(G.Gunmetal,K.gunmetal),e.tube([[o[0],o[1],o[2]],[o[0],o[1]-.35,o[2]]],.015,4),e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[o[0],o[1]-.35,o[2]]},()=>{let r=t===0?24:n;e.set(G.Gold,K.gold),e.lathe([[0,.1],[.06,.085],[.16,.03],[.215,-.005],[.225,-.035],[.15,-.06]],r,{edgeAt:[4]}),e.set(G.Emit,[1,.64,.28],wu(13));let i=[];for(let e=0;e<=(t===0?8:3);e++){let n=e/(t===0?8:3);i.push([.15+.045*Math.sin(Math.PI*n**.8)-.05*n,-.06-.44*n])}if(e.lathe(i,r),t===0){e.set(G.Gold,K.gold);for(let t=0;t<4;t++){let n=t/4*Math.PI*2+Math.PI/4;e.tube(i.map(([e,t])=>[Math.cos(n)*(e+.008),t,Math.sin(n)*(e+.008)]),.009,4)}}e.set(G.Gold,K.gold),e.lathe([[.1,-.5],[.12,-.53],[.08,-.57],[.03,-.6],[0,-.63]],r)}),t===0&&e.lights.push({p:[o[0],o[1]-.7,o[2]],c:bu,r:8,late:0})}return e.finish(`street-light`,[90,30])}function Sd(){let e=new oc;for(let t=0;t<2;t++){e.beginLod(t),e.stage=_s.Rise,e.seed=2;let n=t===0?10:6;e.set(G.Gunmetal,K.gunmetal),e.lathe([[.13,-.2],[.13,.04],[.1,.07],[.085,.1],[.085,.66],[0,.66]],n,{edgeAt:[1,2]}),e.set(G.Ivory,K.ivory),e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,.6,0]},()=>e.lathe([[0,.14],[.11,.12],[.115,.08],[.095,0]],n)),e.set(G.Gold,K.gold),e.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,.14,0]},()=>e.lathe([[.092,0],[.095,.025],[.092,.05]],n)),e.set(G.Emit,[1,.6,.24],wu(10)),q(e,-.035,.36,.078,.035,.56,.092),q(e,-.035,.36,-.092,.035,.56,-.078)}return e.finish(`bollard`,[18])}function Cd(e=0){let t=new oc;for(let n=0;n<3;n++){t.beginLod(n),t.stage=_s.Rise,t.seed=3;let r=n===0?10:6;t.set(G.Ivory,K.ivory),t.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,0,0]},()=>t.lathe([[.24,-.3],[.24,0],[.2,.3],[.1,.36]],r,{edgeAt:[1]})),t.set(G.Gunmetal,K.gunmetal),t.tube([[0,.3,0],[0,6.2,0]],[.07,.05],r),t.set(G.Gold,K.gold),t.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,6.2,0]},()=>t.lathe([[.07,0],[.1,.08],[.05,.2],[.07,.3],[0,.55]],r)),t.stage=_s.Arm,t.tube([[-.62,5.95,.08],[.62,5.95,.08]],.035,6,{capStart:!0,capEnd:!0});let i=1.1,a=2.6,o=n===0?8:3,s=n===0?4:2,c=(e,t,n)=>[(e-.5)*i,5.9-t*3.3000000000000003,.1+n*.012+.05*Math.sin(t*2.2)*t];for(let n of[1,-1]){let r=[];for(let a=0;a<=o;a++){let l=[];for(let r=0;r<=s;r++){let u=r/s,d=a/o,f=c(u,d,n),p=+(a===o||r===0||r===s);t.set(G.Cloth,K.white,[255*d,e*255,0,0]),l.push(t.v(f,[0,0,n],(u-.5)*i*n,d*3.3000000000000003,p))}r.push(l)}for(let e=0;e<o;e++)for(let n=0;n<s;n++)t.quad(r[e][n],r[e][n+1],r[e+1][n+1],r[e+1][n]);t.set(G.Cloth,K.white,[255,e*255,0,0]);let l=c(0,1,n)[2],u=3.3000000000000003,d=t.v([-.55,a,l],[0,0,n],-.55*n,u,1),f=t.v([0,2.95,l],[0,0,n],0,2.95,1),p=t.v([-.55,2.15,l],[0,0,n],-.55*n,3.7500000000000004,1);t.tri(d,f,p);let m=t.v([i/2,a,l],[0,0,n],i/2*n,u,1),h=t.v([i/2,2.15,l],[0,0,n],i/2*n,3.7500000000000004,1);t.tri(m,h,f)}}return t.finish(`banner-pole`,[110,35])}var wd;function Td(){if(wd!==void 0)return wd;try{let e=_o;if(typeof e!=`function`)return wd=null,null;let t=e(gt(23232),`planter-cherry`,.55);wd=t&&t.vertices instanceof ArrayBuffer&&t.indices instanceof Uint32Array&&Array.isArray(t.solid)&&t.solid.length>0&&t.foliageSun&&Array.isArray(t.foliageSun.prefix)&&t.foliageSun.prefix.length>=8&&t.height>1&&t.vertices.byteLength%36==0?t:null}catch{wd=null}return wd}var Ed=150;function ef(e,t,n,r,i){let a=Td();if(!a)return!1;let o=n/a.height,s=Math.cos(r),c=Math.sin(r),l=new DataView(a.vertices),u=a.vertices.byteLength/36,d=(n,r,i,d,f)=>{let p=[new Map,new Map];e.set(i,K.white);for(let m=0;m+2<r;m+=3){let r=[a.indices[n+m],a.indices[n+m+1],a.indices[n+m+2]];if(!r.some(e=>e>=u)&&(i!==G.Foliage||l.getUint8(r[0]*36+33)!==Ed))for(let n=0;n<(f?2:1);n++){let i=r.map(r=>{let i=p[n].get(r);if(i!==void 0)return i;let a=r*36,u=l.getFloat32(a,!0),f=l.getFloat32(a+4,!0),m=l.getFloat32(a+8,!0);if(d!==1){let e=l.getFloat32(a+12,!0),t=l.getFloat32(a+16,!0),n=l.getFloat32(a+20,!0);u=e+(u-e)*d,f=t+(f-t)*d,m=n+(m-n)*d}let h=l.getInt8(a+24)/127,g=l.getInt8(a+25)/127,_=l.getInt8(a+26)/127,v=n?-1:1;return e.col=[l.getUint8(a+28)/255,l.getUint8(a+29)/255,l.getUint8(a+30)/255],i=e.v([t[0]+(u*s+m*c)*o,t[1]+f*o,t[2]+(-u*c+m*s)*o],[v*(h*s+_*c),v*g,v*(-h*c+_*s)],0,0,0,l.getUint8(a+31)/255),p[n].set(r,i),i});e.tri(i[0],i[1],i[2])}}},f=a.solid[Math.min(i,a.solid.length-1)];d(f.first,f.count,G.Rubber,1,!1);let p=a.foliageSun,m=i===0?3:i===1?5:7;return d(p.first,p.prefix[m],G.Foliage,2**(m/2)*.85,!0),!0}function tf(e,t=!0){let n=new oc;for(let r=0;r<3;r++){n.beginLod(r);let i=gt(e);n.stage=_s.Rise,n.seed=4,n.set(G.Gunmetal,K.gunmetal),q(n,-.86,-.2,-.86,.86,.1,.86,r===0?.03:0),n.set(G.Ivory,K.ivory),q(n,-.8,.1,-.8,.8,.6,.8,r===0?.05:0,{top:!1}),n.set(G.Gold,K.gold),q(n,-.84,.6,-.84,.84,.66,-.7,0),q(n,-.84,.6,.7,.84,.66,.84,0),q(n,-.84,.6,-.7,-.7,.66,.7,0),q(n,.7,.6,-.7,.84,.66,.7,0),n.set(G.Rubber,K.soil),q(n,-.7,.5,-.7,.7,.56,.7),n.stage=_s.Arm,ef(n,[0,.5,0],t?2.9:2.5,e%7*.9,r)||bd(n,[0,.56,0],1.25,i,r,t)}return n.finish(`planter`,[70,22])}function nf(e=1.25){let t=new oc;for(let n=0;n<2;n++)t.beginLod(n),t.stage=_s.Rise,t.seed=5,t.set(G.Ivory,K.ivory),t.lathe([[e,-.2],[e,.16],[e-.18,.16],[e-.18,-.2]],8,{edgeAt:[1,2]}),t.set(G.Gunmetal,K.gunmetalDark),t.lathe([[e-.18,.06],[.45,.06],[.45,-.2]],8),t.set(G.Gold,K.gold),t.lathe([[e+.01,.1],[e+.01,.13]],8);return t.finish(`tree-grate`,[25])}function rf(e,t){let n=new oc;for(let r=0;r<2;r++){n.beginLod(r),n.stage=_s.Span,n.seed=6;let i=2.7,a=n=>t*n/e,o=(e,t,n)=>[e,t+a(n),n],s=r===0?Math.max(6,Math.round(e/1.5)):4,c=t=>-.45-Math.min(.9,e*.04)*Math.sin(Math.PI*t/e);n.set(G.Ivory,K.ivory);let l=1.45;n.patch(1,s,(t,n)=>o(-1.45+2*l*t,0,n*e),(t,n)=>[t*2*l,n*e]),n.patch(1,s,(t,n)=>o(l-2*l*t,c(n*e),n*e),(t,n)=>[t*2*l,n*e],!0);for(let t of[1,-1])n.patch(1,s,(n,r)=>o(t*l,n*c(r*e),r*e),(t,n,r)=>[n*e,r[1]-a(n*e)+2],!1,!1,()=>[t,0,0]);if(r===0){n.set(G.Gold,K.gold);for(let t of[1,-1]){let r=[];for(let n=0;n<=s;n++){let i=e*n/s;r.push(o(t*1.46,c(i)*.55,i))}n.tube(r,.03,4)}n.set(G.Emit,[1,.6,.22],wu(10));for(let t of[1,-1])n.tube([o(t*1.3499999999999999,-.12,.3),o(t*1.3499999999999999,-.12,e-.3)],.025,4)}n.set(G.Glass,K.glass);for(let t of[1,-1]){let r=t*2.6/2,a=t>0?[o(r,0,0),o(r,0,e),o(r,i,e),o(r,i,0)]:[o(r,0,e),o(r,0,0),o(r,i,0),o(r,i,e)];n.face(a,[t,0,0],t>0?[[0,0],[e,0],[e,i],[0,i]]:[[e,0],[0,0],[0,i],[e,i]])}n.set(G.Ivory,K.ivory);let u=Math.max(2,Math.round(e/2.2));for(let t=0;t<=u;t++){let a=e*t/u;for(let e of[1,-1]){let t=o(e*1.36,i/2,a);q(n,t[0]-.09,t[1]-i/2,t[2]-.12,t[0]+.09,t[1]+i/2,t[2]+.12,r===0?.03:0)}}let d=.75,f=1.75,p=(e,t,n)=>o(e*f*n,2.85+d*(1-n)-.12*n*n,t),m=Math.hypot(f,d);for(let t of[1,-1]){n.set(G.Roof,K.white,r===0?rd:nd);let i=sd(e);n.patch(s,2,(n,r)=>p(t,n*e,r),(t,n)=>[t*e-i,(1-n)*m],!1,!0),r===0?cd(n,(n,r)=>n<0||n>e?null:p(t,n,r),e,m,2):r===1&&ld(n,(n,r)=>n<0||n>e?null:p(t,n,r),e),n.set(G.Gunmetal,K.gunmetalDark),n.patch(s,1,(n,r)=>{let i=p(t,n*e,.7+.3*r);return[i[0],i[1]-.14,i[2]]},(e,t,n)=>[n[2],t],!0),r===0&&(n.set(G.Gold,K.gold),n.tube([p(t,0,1),p(t,e,1)].map(e=>[e[0],e[1]-.06,e[2]]),.045,5))}n.set(G.Ivory,K.ivory),n.tube([o(0,3.64,-.2),o(0,3.64,e+.2)],.12,r===0?7:4,{capStart:!0,capEnd:!0}),r===0&&(n.set(G.Gold,K.gold),n.tube([o(0,3.77,-.2),o(0,3.77,e+.2)],.025,4))}return n.finish(`skybridge`,[40])}function af(e,t,n,r){let i=[];for(let a=0;a<=r;a++){let o=a/r;i.push([0,t*o-n*4*o*(1-o),e*o])}return i}function of(e,t,n,r=.035){let i=new oc;for(let a=0;a<2;a++)i.beginLod(a),i.stage=_s.Span,i.seed=7,i.set(G.Rubber,K.rubber),i.tube(af(e,t,n,a===0?Math.max(8,Math.round(e/1.2)):6),r,a===0?5:3);return i.finish(`cable`,[12])}function sf(e,t,n,r,i=!1){let a=new oc,o=Math.max(3,Math.round(e/(i?2.2:1.5)));for(let s=0;s<2;s++){a.beginLod(s);let c=gt(r);a.stage=_s.Span,a.seed=8,a.set(G.Rubber,K.rubber);let l=af(e,t,n,s===0?Math.max(10,o*2):6);a.tube(l,.022,s===0?4:3);for(let l=1;l<o;l++){let u=l/o,d=t*u-n*4*u*(1-u),f=e*u,p=c.float();if(i&&(l&1)==1){let e=lu(r+l*13),t=.9+.3*c.float(),n=t/2.5,i=d-.35-n/2,o=pu[(r+l*5)%pu.length];if(s===0){a.set(G.Rubber,K.rubber);for(let e of[-.3,.3])a.tube([[0,d,f+e*t],[0,i+n/2+.05,f+e*t]],.008,3)}a.set(G.Gunmetal,K.gunmetalDark),q(a,-.05,i-n/2-.05,f-t/2-.05,.05,i+n/2+.05,f+t/2+.05,s===0?.015:0),a.set(G.Sign,o,[200,1,0,0]),Tu(a,[.052,i,f],[0,0,-1],[0,1,0],[1,0,0],t,n,fu(e)),Tu(a,[-.052,i,f],[0,0,1],[0,1,0],[-1,0,0],t,n,fu(e));continue}let m=p<.3,h=m?[.4,1,.9]:p<.42?pu[1]:[1,.58,.22],g=.85+.3*c.float();a.set(G.Emit,h,[...wu(m?9:11,0,+!!m).slice(0,3),Math.round(Su(g*.42/.52,.5,1)*255)]),a.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,d-.12,f]},()=>a.lathe([[.05*g,0],[.11*g,-.03*g],[.15*g,-.08*g],[.172*g,-.16*g],[.17*g,-.24*g],[.15*g,-.32*g],[.11*g,-.38*g],[.04*g,-.42*g]],s===0?14:6)),s===0&&a.with({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:[0,d-.12,f]},()=>{a.set(G.Gold,K.gold),a.lathe([[0,.035],[.065*g,0],[.065*g,-.025],[.04*g,-.03]],12),a.lathe([[.045*g,-.41*g],[.07*g,-.42*g],[.07*g,-.445*g],[0,-.45*g]],12),a.set(G.Cloth,K.white),a.tube([[0,-.45*g,0],[0,-.62*g,0]],[.018,.03],5,{capEnd:!0})})}}return a.finish(i?`sign-string`:`lantern-string`,[16])}var cf={Light:0,Bollard:1,Banner:2,Planter:3,Grate:4,Mast:5},lf={main:34,natural:30,third:26,pocket:26,mid:26},uf=e=>e*1.3+2,df=.7071067811865476,ff=class{world;half;obstacles;obstacleCount;obstacleRock;grid=new Map;edgeDist;constructor(e){this.world=e,this.half=e.size/2;let t=e.vegetation,n=[],r=[];for(let e=0;e<t.count;e++){let i=t.species[e],a=t.scales[e],o=0;if(i===bn.Maple)o=2*a+.3;else if(i===bn.Pine)o=1.3*a+.2;else if(i===bn.Shrub)o=.8*a+.1;else if(i===bn.Boulder)o=a*1.05+.25;else continue;n.push(t.positions[e*3],t.positions[e*3+2],o),r.push(+(i===bn.Boulder))}this.obstacles=new Float32Array(n),this.obstacleCount=n.length/3,this.obstacleRock=new Uint8Array(r);let i=e.walk,a=i.res,o=new Uint8Array(a*a).fill(255),s=[];for(let e=0;e<a*a;e++)i.data[e]!==1&&(o[e]=0,s.push(e));for(let e=0;e<s.length;e++){let t=s[e],n=t%a,r=(t-n)/a,i=o[t]+1;if(!(i>12))for(let e of[n>0?t-1:-1,n<a-1?t+1:-1,r>0?t-a:-1,r<a-1?t+a:-1])e>=0&&o[e]>i&&(o[e]=i,s.push(e))}this.edgeDist=o;for(let e=0;e<this.obstacleCount;e++){let t=this.key(this.obstacles[e*3],this.obstacles[e*3+1]),n=this.grid.get(t);n||(n=[],this.grid.set(t,n)),n.push(e)}}key(e,t){return Math.floor((e+this.half)/8)<<8|Math.floor((t+this.half)/8)}walkable(e,t){let n=this.world.walk,r=Math.floor((e+this.half)/n.cell),i=Math.floor((t+this.half)/n.cell);return r<0||i<0||r>=n.res||i>=n.res?!1:n.data[i*n.res+r]===1}height(t,n){return e(this.world.height,t,n)}resist(e,t){let n=this.world.masks,r=Math.round((e+this.half)/this.world.size*(n.res-1)),i=Math.round((t+this.half)/this.world.size*(n.res-1));if(r<0||i<0||r>=n.res||i>=n.res)return 9;let a=i*n.res+r;return(2.2*n.rock[a]+.9*n.scree[a])/255}edge(e,t){let n=this.world.walk,r=Math.floor((e+this.half)/n.cell),i=Math.floor((t+this.half)/n.cell);return r<0||i<0||r>=n.res||i>=n.res?0:this.edgeDist[i*n.res+r]}streamGap(e,t){let n=this.world.stream,r=(e-t)*df,i=(e+t)*df,a=(r-n.sMin)/n.step;a=a<0?0:a>n.n-1.001?n.n-1.001:a;let o=Math.floor(a),s=a-o,c=n.data[o*4]*(1-s)+n.data[o*4+4]*s,l=n.data[o*4+1]*(1-s)+n.data[o*4+5]*s;return Math.abs(i-c)-l}obstacleNear(e,t,n,r=!1){let i=Math.floor((e+this.half)/8),a=Math.floor((t+this.half)/8),o=Math.ceil((n+5)/8);for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let o=this.grid.get(i+c<<8|a+s);if(o)for(let i of o){if(r&&!this.obstacleRock[i])continue;let a=this.obstacles[i*3]-e,o=this.obstacles[i*3+1]-t,s=this.obstacles[i*3+2]+n;if(a*a+o*o<s*s)return!0}}return!1}rockNear(e,t,n){return this.obstacleNear(e,t,n,!0)}},pf=6;function mf(e,t){let n=Sr(e);for(let e of t)n.addSource(e.x,e.z,0,e.radius,e.radius);n.step();let r=n.res,i=n.cell,a=n.size/2,o=new Float32Array(r*r);for(let e=0;e<r*r;e++)o[e]=n.margin[e*2];return{res:r,cell:i,half:a,margin:o,at:(e,t)=>{let n=(e+a)/i-.5,s=(t+a)/i-.5;if(n<0||s<0||n>r-1||s>r-1)return-8;let c=Math.min(r-2,Math.floor(n)),l=Math.min(r-2,Math.floor(s)),u=n-c,d=s-l,f=l*r+c;return(o[f]*(1-u)+o[f+1]*u)*(1-d)+(o[f+r]*(1-u)+o[f+r+1]*u)*d}}}function hf(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(n+o*l-e,r+s*l-t)}function gf(e,t){let{x0:n,z0:r,n:i,mask:a}=t,o=[],s=(e,t)=>e>=0&&t>=0&&e<i&&t<i&&a[t*i+e]===1;for(let t=0;t<i;t++)for(let c=0;c<i;c++){if(!a[t*i+c])continue;let l=n+c+.5,u=r+t+.5,d=!1;for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]])!s(c+n,t+r)&&e.walkable(l+n,u+r)&&(d=!0);d&&o.push(l,u)}return o}function _f(e,t,n,r){let i=gf(t,r),a=[];for(let e=0;e<i.length;e+=2)a.push({x:i[e],z:i[e+1],a:Math.atan2(i[e+1]-n.z,i[e]-n.x)});if(!a.length)return[];a.sort((e,t)=>e.a-t.a||e.x-t.x||e.z-t.z);let o=[[a[0]]];for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e];Math.hypot(n.x-t.x,n.z-t.z)>3&&o.push([]),o[o.length-1].push(n)}if(o.length>1){let e=o[0][0],t=o[o.length-1].at(-1);Math.hypot(e.x-t.x,e.z-t.z)<=3&&(o[0]=o.pop().concat(o[0]))}let s=[];for(let e of o){if(e.length<4)continue;let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.min(3,Math.hypot(e[n].x-e[n-1].x,e[n].z-e[n-1].z)));let n=0;for(;n<e.length-1&&t[n]<t[t.length-1]/2;)n++;s.push([e[n].x,e[n].z])}return s}var vf=e=>{let t=Math.sin(e.yaw),n=Math.cos(e.yaw);return{x:e.x,z:e.z,hw:e.w/2,hd:e.d/2,rx:n,rz:-t,fx:t,fz:n}};function yf(e,t,n){let r=t-e.x,i=n-e.z,a=Math.abs(r*e.rx+i*e.rz)-e.hw,o=Math.abs(r*e.fx+i*e.fz)-e.hd;return Math.hypot(Math.max(a,0),Math.max(o,0))+Math.min(Math.max(a,o),0)}function bf(e,t,n){let r=[[e.rx,e.rz],[e.fx,e.fz],[t.rx,t.rz],[t.fx,t.fz]],i=t.x-e.x,a=t.z-e.z;for(let[o,s]of r){let r=e.hw*Math.abs(e.rx*o+e.rz*s)+e.hd*Math.abs(e.fx*o+e.fz*s),c=t.hw*Math.abs(t.rx*o+t.rz*s)+t.hd*Math.abs(t.fx*o+t.fz*s);if(Math.abs(i*o+a*s)>r+c+n)return!1}return!0}function xf(e,t,n,r){let i=Math.max(1,Math.ceil((e.hw+t)*2/n)),a=Math.max(1,Math.ceil((e.hd+t)*2/n));for(let n=0;n<=a;n++)for(let o=0;o<=i;o++){let s=-e.hw-t+(e.hw+t)*2*o/i,c=-e.hd-t+(e.hd+t)*2*n/a;r(e.x+e.rx*s+e.fx*c,e.z+e.rz*s+e.fz*c)}}function Sf(e,t={}){let n=new ff(e),r=t.sites??e.bases.map((e,t)=>({x:e.x,z:e.z,y:e.y,radius:lf[e.kind]??26,base:t})),i=t.viewYaw??0,a=t.viewPitch??40*Math.PI/180,o=[Math.sin(i),Math.cos(i)],s=1/Math.tan(a),c=t.maxHeight??34,l=t.minHeight??9.5,u=e=>{let t=globalThis;if(t.__why){let n=t.__row===0?`r0-`+e:e;t.__why[n]=(t.__why[n]??0)+1}},d=[],f=[],p=[],m=[],h=[],g=[],_=0,v=e.size/2,y=e.resources,b=new Uint8Array(Math.ceil(e.size)*Math.ceil(e.size)),x=Math.ceil(e.size),S=(t,n)=>{let r=Math.floor(t+e.size/2),i=Math.floor(n+e.size/2);if(r<0||i<0||r>=x||i>=x)return!1;let a=i*x+r;return b[a]||(b[a]=C(r-e.size/2+.5,i-e.size/2+.5,2.7)?2:1),b[a]===2},C=(t,n,r)=>{for(let i of y){let a=t-i.x,o=n-i.z;if(a*a+o*o<(2.6+r)*(2.6+r))return!0;let s=e.bases[i.base];if(!s)continue;let c=i.x-s.x,l=i.z-s.z,u=c*c+l*l,d=Math.max(0,Math.min(1,((t-s.x)*c+(n-s.z)*l)/u)),f=s.x+c*d-t,p=s.z+l*d-n;if(f*f+p*p<(2.2+r)*(2.2+r))return!0}return!1},w=[];r.forEach((e,t)=>{let r=uf(e.radius),i=Math.ceil(r+1),a=i*2+1,o=Math.floor(e.x)-i,s=Math.floor(e.z)-i,c=new Uint8Array(a*a),l=(t,i)=>{let a=o+t+.5,c=s+i+.5,l=a-e.x,u=c-e.z;return l*l+u*u>r*r?!1:n.walkable(a,c)&&Math.abs(n.height(a,c)-e.y)<1.7},u=Math.floor(e.x)-o,d=Math.floor(e.z)-s,f=[],m=!1;for(let e=0;e<6&&!m;e++)for(let t=-e;t<=e&&!m;t++)for(let n=-e;n<=e&&!m;n++){let e=u+n,r=d+t;e>=0&&r>=0&&e<a&&r<a&&l(e,r)&&(c[r*a+e]=1,f.push(r*a+e),m=!0)}for(;f.length;){let e=f.pop(),t=e%a,n=(e-t)/a;for(let[e,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let i=t+e,o=n+r;if(i<0||o<0||i>=a||o>=a)continue;let s=o*a+i;!c[s]&&l(i,o)&&(c[s]=1,f.push(s))}}p.push({x0:o,z0:s,n:a,mask:c}),w.push((e,t)=>{let n=Math.floor(e-o),r=Math.floor(t-s);return n>=0&&r>=0&&n<a&&r<a&&c[r*a+n]===1})});let T=(e,t)=>{for(let n of w)if(n(e,t))return!0;return!1},E=(e,t,r)=>n.walkable(e,t)?T(e,t)?!0:!(n.height(e,t)>r+.6&&n.edge(e,t)<=7):!1,D=new Map,O=Math.ceil(e.size),k=(e,t,n)=>{let r=Math.floor(e+v),i=Math.floor(t+v);if(r<0||i<0||r>=O||i>=O)return!1;let a=D.get(n);a||(a=new Uint8Array(O*O),D.set(n,a));let o=i*O+r;return a[o]||(a[o]=E(r-v+.5,i-v+.5,n)?2:1),a[o]===2},A=mf(e,r),j=r.map(()=>[]);for(let e=0;e<A.res;e++)for(let t=0;t<A.res;t++){let n=A.margin[e*A.res+t];if(n<1.5||n>2.5)continue;let i=-A.half+(t+.5)*A.cell,a=-A.half+(e+.5)*A.cell,o=-1,s=1/0;r.forEach((e,t)=>{let n=Math.hypot(i-e.x,a-e.z);n<uf(e.radius)+6&&n<s&&(s=n,o=t)}),o>=0&&j[o].push(i,a)}let M=(e,t,n)=>{let i=j[e],a=r[e].x,o=r[e].z,s=1/0;for(let e=0;e<i.length;e+=2){let r=(i[e]-t)*(i[e]-t)+(i[e+1]-n)*(i[e+1]-n);r<s&&(s=r,a=i[e],o=i[e+1])}return[a,o]},N=[],P=()=>(N.push(0),_++),F=(t,i,a,f,p,_,y,b,x,w,E=!1)=>{let D=r[t];globalThis.__row=w;let O=vf({x:i,z:a,w:p,d:_,yaw:f}),j=Math.abs(O.hw*O.rx)+Math.abs(O.hd*O.fx),P=Math.abs(O.hw*O.rz)+Math.abs(O.hd*O.fz);if(!E&&(Math.abs(i)>v-j-.5||Math.abs(a)>v-P-.5))return u(`edge`),-1;for(let e=0;e<m.length;e++){if(bf(m[e],O,E?2.5:1.5))return u(`overlap`),-1;if(!E&&w<=1&&g[e]!==y&&!d[e].skyline&&d[e].row<=1&&bf(m[e],O,9))return u(`corridor`),-1}for(let e of h)if(bf(e,O,.3))return u(`apron`),-1;if(!E){let e=!1,t=!1;if(xf(O,0,1.5,(r,i)=>{!e&&n.rockNear(r,i,.6)&&(e=!0),!t&&!e&&S(r,i)&&(t=!0)}),e)return u(`obstacle`),-1;if(t)return u(`resource`),-1}let F=1/0,I=-1/0;if(E)xf(O,0,3,(e,t)=>{let r=n.height(Math.max(-v,Math.min(v,e)),Math.max(-v,Math.min(v,t)));r<F&&(F=r),r>I&&(I=r)});else{let e=0,t=0,r=!1;if(xf(O,w?.3:0,.9,(i,a)=>{t++,k(i,a,D.y)&&e++,n.streamGap(i,a)<2.5&&(r=!0);let o=n.height(i,a);o<F&&(F=o),o>I&&(I=o)}),r)return u(`stream`),-1;if(e>t*(w?.01:.06))return u(`walk`),-1}let L=-1/0;if(w===0)for(let e=0;e<=12;e++)for(let t of[.2,.9]){let r=(e/12-.5)*p,o=_/2+t;L=Math.max(L,n.height(i+O.rx*r+O.fx*o,a+O.rz*r+O.fz*o))}let R=E?I+.5:w===0?Math.max(D.y,L+.05):Math.max(D.y,F+.4);if(!E&&(F<R-24||I>R+20||w===0&&R>D.y+3.5))return u(`height`),-1;if(!E&&w>0){let e=1/0;for(let t=0;t<=8;t++)for(let r of[.5,1.6]){let o=(t/8-.5)*p*.9,s=_/2+r;e=Math.min(e,n.height(i+O.rx*o+O.fx*s,a+O.rz*o+O.fz*s))}if(e<R-1.5)return u(`ledge`),-1}let z=R-D.y,B=E?x:Math.min(x,c+(w?10+8*Math.min(w,3):0)-z);if(!E){let e=(B+z)*s+Math.hypot(p,_)+30,t=m.filter(t=>Math.abs(t.x-O.x)<e&&Math.abs(t.z-O.z)<e);for(w>0&&(B=Math.floor(B/pf)*pf);B>=l;B-=w>0?pf:2){let e=(B+z)*s,n=0,r=0,i=0,a=Math.max(2,Math.ceil(e/1.5));for(let s=1;s<=a;s++){let c=s/a*e;xf({...O,x:O.x+o[0]*c,z:O.z+o[1]*c},0,1.5,(e,a)=>{if(i++,yf(O,e,a)<0||!k(e,a,D.y))return;let o=A.at(e,a);if(!(o>-4&&o<3&&T(e,a))){for(let n of t){let t=e-n.x,r=a-n.z;if(t*t+r*r<n.hw*n.hw+n.hd*n.hd&&yf(n,e,a)<0)return}T(e,a)?n++:r++}})}if(n<=i*.05+2&&r<=i*.3)break}if(B<l)return u(`occlusion`),-1}let ee=0,te=b??M(t,i,a);if(w===0){let e=-1;for(let t=0;t<=7&&e<0;t+=.25){let n=!0;for(let e of[-.85,-.45,0,.45,.85]){let r=O.hw*e;if(A.at(O.x+O.fx*(O.hd+t)+O.rx*r,O.z+O.fz*(O.hd+t)+O.rz*r)<1.2){n=!1;break}}n&&(e=t)}if(e<0)return u(`apron-reach`),-1;let t=Math.max(1.4,e+.8),r={...O,x:O.x+O.fx*(O.hd+t/2),z:O.z+O.fz*(O.hd+t/2),hw:O.hw+.3,hd:t/2},i=!0;xf(r,0,1,(e,t)=>{i&&(n.rockNear(e,t,.25)||C(e,t,.5)||n.streamGap(e,t)<1)&&(i=!1)});for(let e of m)i&&bf(e,r,.3)&&(i=!1);for(let e of h)i&&bf(e,r,.15)&&(i=!1);if(!i)return u(`apron`),-1;ee=t,h.push(r),te=[O.x+O.fx*(O.hd+t-.3),O.z+O.fz*(O.hd+t-.3)]}let ne=mt(e.seed,t,d.length*31+7),re=F-R-.9;(w>0||E)&&(ne=mt(e.seed,1308,pt(Math.round(p*2),Math.round(_*2))%3),re=re>-11?-12:-24);let ie=Math.hypot(te[0]-i,te[1]-a);return d.push({x:i,y:R,z:a,yaw:f,w:p,d:_,foot:E?-42:re,height:B,seed:ne,loud:ht(pt(ne,3)),ax:te[0],az:te[1],delay:E?4+ie*.05+ht(pt(ne,d.length))*5:.4+w*1.8+ht(pt(ne,5+d.length))*3,duration:9+B*.12,site:t,cluster:y,row:w,apron:ee,skyline:E}),m.push(O),g.push(y),N[y]++,d.length-1},I=e=>Math.max(8,Math.min(12,Math.round(e/2)*2)),L=e=>e<9?8:10,R=e=>Math.round(e/pf)*pf,z=[[1,1],[.8,.9],[.62,.8]],B=[];if(r.forEach((t,r)=>{let{x0:i,z0:a,n:s,mask:u}=p[r],f=gt(mt(e.seed,r,28903)),m=hn(t.radius),h=Math.hypot(t.x,t.z)>1?[-t.x/Math.hypot(t.x,t.z),-t.z/Math.hypot(t.x,t.z)]:[0,0],g=[];for(let r=1;r<s-1;r++)for(let c=1;c<s-1;c++){if(!u[r*s+c])continue;let l=i+c+.5,d=a+r+.5,f=l-t.x,p=d-t.z;if(Math.hypot(f,p)<m+4)continue;let _=0,v=0,y=0;for(let e=-3;e<=3;e++)for(let o=-3;o<=3;o++){let l=c+o,d=r+e;if(o*o+e*e>9||l>=0&&d>=0&&l<s&&d<s&&u[d*s+l]===1)continue;let f=i+l+.5,p=a+d+.5,m=f-t.x,h=p-t.z,g=m*m+h*h>(uf(t.radius)-.5)*(uf(t.radius)-.5);(!n.walkable(f,p)||Math.abs(n.height(f,p)-t.y)>=1.7)&&!g&&(_+=o,v+=e,y++)}if(y<4||u[r*s+c+1]&&u[r*s+c-1]&&u[(r+1)*s+c]&&u[(r-1)*s+c])continue;let b=Math.hypot(_,v);if(b<.001)continue;let x=_/b,S=v/b,C=x*o[0]+S*o[1],w=-(x*h[0]+S*h[1]);g.push({x:l,z:d,nx:x,nz:S,score:C*.9+w*.6+ht(mt(e.seed,c+i*7,r+a*13))*.8})}B.push(g),g.sort((e,n)=>Math.atan2(e.z-t.z,e.x-t.x)-Math.atan2(n.z-t.z,n.x-t.x)||e.x-n.x);let _=[0];for(let e=1;e<g.length;e++)_.push(_[e-1]+Math.min(4,Math.hypot(g[e].x-g[e-1].x,g[e].z-g[e-1].z)));let v=g.length?_[_.length-1]:0,y=e=>{let t=0,n=g.length-1;for(;t<n;){let r=t+n+1>>1;_[r]<=e?t=r:n=r-1}let r=0,i=0,a=0,o=0;for(let e=t;e>=0&&_[t]-_[e]<3.5;e--)r+=g[e].nx,i+=g[e].nz,a+=g[e].score,o++;for(let e=t+1;e<g.length&&_[e]-_[t]<3.5;e++)r+=g[e].nx,i+=g[e].nz,a+=g[e].score,o++;let s=Math.hypot(r,i)||1;return{x:g[t].x,z:g[t].z,nx:r/s,nz:i/s,score:a/o}},b=[];if(v>10){let e=0,t=0,n=4+f.int(4),i=P(),a=f.int(n);for(;e<v-3;){let o=f.range(8.5,12.5),s=f.range(8.5,12),u=f.float(),d=-1,p=0;for(let[n,f]of z){for(let m of[.7,1.6,2.6]){let h=Math.max(6.5,o*n),g=Math.max(7,s*f),_=y(Math.min(v,e+h/2)),b=_.x+_.nx*(m+g/2),x=_.z+_.nz*(m+g/2),S=l+(c-l)*Math.min(1,.25+.4*Math.max(0,_.score)+.35*u)+(t===a?10:0);if((d=F(r,b,x,Math.atan2(-_.nx,-_.nz),h,g,i,null,S,0))>=0){p=h;break}}if(d>=0)break}d>=0?(b.push(d),e+=p+f.range(1.6,2.3),++t>=n&&(t=0,n=4+f.int(4),a=f.int(n),i=P(),e+=8.5)):e+=1}}let x=b.slice();for(let e=1;e<=4&&x.length;e++){let t=[];for(let n of x){let i=d[n],a=Math.sin(i.yaw),o=Math.cos(i.yaw),s=Math.cos(i.yaw),l=-Math.sin(i.yaw);for(let n of[-.5,.5]){let u=f.range(7.5,12.5),d=f.range(7.5,11),p=(n+f.range(-.2,.2))*i.w,m=f.range(1.7,2.8),h=R(Math.min(c+10+8*e,i.height+f.range(6,14)));for(let[n,c]of z){let g=I(u*n),_=L(d*c),v=i.x-a*(i.d/2+m+_/2)+s*p,y=i.z-o*(i.d/2+m+_/2)+l*p,b=F(r,v,y,i.yaw+f.range(-.1,.1),g,_,i.cluster,[i.ax,i.az],h,e);if(b>=0){t.push(b);break}}}}x=t}}),r.forEach((t,r)=>{if(!j[r].length)return;let i=gt(mt(e.seed,r,61713)),a=uf(t.radius)-4,o=uf(t.radius)+46,s=[];for(let r=t.z-o;r<=t.z+o;r+=3.5)for(let i=t.x-o;i<=t.x+o;i+=3.5){let c=i+(ht(mt(e.seed,Math.round(i),Math.round(r)))-.5)*2.5,l=r+(ht(mt(e.seed+1,Math.round(i),Math.round(r)))-.5)*2.5,u=Math.hypot(c-t.x,l-t.z);u<a||u>o||k(c,l,t.y)||Math.abs(c)>v-3||Math.abs(l)>v-3||n.rockNear(c,l,1.2)||n.streamGap(c,l)<4||s.push([c,l,u])}s.sort((e,t)=>e[2]-t[2]);for(let[e,t,n]of s){let n=M(r,e,t),a=Math.hypot(n[0]-e,n[1]-t);if(a>58)continue;let o=Math.atan2(n[0]-e,n[1]-t),s=i.range(7.5,12.5),u=i.range(7.5,11),f=1+Math.min(3,Math.floor(Math.max(0,a-6)/11)),p=R(l+8+i.float()*(c-l+22*Math.min(1,a/36)));for(let[i,a]of z){let c=I(s*i),l=L(u*a),h=vf({x:e,z:t,w:c,d:l,yaw:o}),v=-1;for(let e=0;e<m.length;e++)if(!d[e].skyline&&d[e].site===r&&bf(m[e],h,4)&&N[g[e]]<9){v=g[e];break}let y=v<0;y&&(v=P());let b=n;if(!y){for(let e=0;e<d.length;e++)if(g[e]===v){b=[d[e].ax,d[e].az];break}}let x=F(r,e,t,o,c,l,v,b,p,f);if(x<0&&y&&(_--,N.pop()),x>=0)break}}}),t.skyline??!0){let t=[[1,0],[-1,0],[0,1],[0,-1]],n=r.map((e,t)=>t).sort((e,t)=>r[t].radius-r[e].radius||e-t);for(let i of n){let n=r[i];if(!j[i].length)continue;let a=gt(mt(e.seed,i,23665));for(let[e,r]of t){if(e*o[0]+r*o[1]<-.2)continue;let t=v-(e?e*n.x:r*n.z);if(t>100)continue;let s=e?n.z:n.x,c=62+n.radius*.6-t*.25;for(let t=0;t<3;t++){let n=P(),o=0;for(let l=s-c+a.range(0,6);l<s+c;){let u=2*Math.round((t?a.range(12,17):a.range(10,14))/2),d=2*Math.round(a.range(10,14)/2);if(Math.abs(l)>v+40){l+=u;continue}let f=v+9+t*17+d/2-5+a.range(-2.5,2.5),p=e?e*f:l,m=r?r*f:l,h=Math.abs(l-s)/c,g=Math.round((40+t*16+(1-h)*14+a.range(-6,10)+(a.float()<.15?18:0))/8)*8,_=F(i,p,m,Math.atan2(-e,-r),u,d,n,null,g,1,!0);l+=(_>=0?u:3)+a.range(2.5,6),_>=0&&++o>=6&&(n=P(),o=0)}}}}}let ee=[];t.plazaBlocks&&r.forEach((t,i)=>{let a=_f(e,n,t,p[i]).map(([e,n])=>{let r=e-t.x,a=n-t.z,o=Math.hypot(r,a)||1;return{site:i,x0:t.x,z0:t.z,x1:e+r/o*4,z1:n+a/o*4,halfWidth:6}});ee.push(...a);let c=(e,t)=>{let n=1/0;for(let r of a)n=Math.min(n,hf(e,t,r.x0,r.z0,r.x1,r.z1));return n},l=w[i],f=hn(t.radius),_=gt(mt(e.seed,i,45324)),v=e=>{let n=Math.cos(e),r=Math.sin(e),i=f;for(let e=f;e<uf(t.radius)&&e-i<=4;e+=.5)l(t.x+n*e,t.z+r*e)&&A.at(t.x+n*e,t.z+r*e)>=1.7999999999999998&&(i=e);return i},y=2*Math.PI*(t.radius*.85);for(let a=_.range(0,6);a<y;){let p=a/y*2*Math.PI,b=Math.cos(p),x=Math.sin(p),S=[7,8.5,10][_.int(3)],w=_.float()<.5?6.5:7.5,T=v(p),E=!1;for(let p of[1.2,2.4,3.6]){let v=T-p-w/2;if(v-w/2<Math.max(T*.55,f+4)){u(`b-inner`);continue}let y=t.x+b*v,D=t.z+x*v,O=Math.atan2(-b,-x),k=vf({x:y,z:D,w:S,d:w,yaw:O}),j=!0,M=1/0,F=-1/0;if(xf(k,.5,1,(e,t)=>{if(!j)return;if(!l(e,t)){u(`b-pad`),j=!1;return}if(A.at(e,t)<1.7999999999999998){u(`b-paved`),j=!1;return}if(c(e,t)<7){u(`b-lane`),j=!1;return}if(n.rockNear(e,t,.4)||C(e,t,1.5)||n.streamGap(e,t)<2){u(`b-obst`),j=!1;return}let r=n.height(e,t);r<M&&(M=r),r>F&&(F=r)}),!j)continue;for(let e=1.5;j&&e<=12.5*s;e+=1.5)xf({...k,x:k.x+o[0]*e,z:k.z+o[1]*e},0,1.5,(e,t)=>{j&&c(e,t)<6.5&&(u(`b-hides`),j=!1)});if(!j)continue;if(F-M>.8){u(`b-slope`);continue}for(let e of m)j&&bf(e,k,5)&&(j=!1,u(`b-tower`));for(let e of h)j&&bf(e,k,6)&&(j=!1,u(`b-apron`));for(let e of r)j&&e!==t&&Math.hypot(y-e.x,D-e.z)<hn(e.radius)+6&&(j=!1);if(!j)continue;let I=mt(e.seed,45324,pt(S*2+w,_.int(3))),L=F+.03;d.push({x:y,y:L,z:D,yaw:O,w:S,d:w,foot:M-L-.5,height:9,seed:I,loud:ht(pt(I,3)),ax:y,az:D,delay:.8+_.float()*2.5,duration:8,site:i,cluster:P(),row:0,apron:0,skyline:!1,block:!0}),m.push(k),g.push(d[d.length-1].cluster),N[d[d.length-1].cluster]++,E=!0,a+=S+_.range(4.5,7);break}E||(a+=2)}});let te=(e,t,n)=>{for(let r of m)if(yf(r,e,t)<n)return!0;for(let r of h)if(yf(r,e,t)<n-.4)return!0;return!1},ne=[],re=(e,t,n)=>{for(let r=0;r<ne.length;r+=3){let i=ne[r]-e,a=ne[r+1]-t,o=ne[r+2]+n;if(i*i+a*a<o*o)return!1}return!0},ie=(t,r,i,a,o,s,c)=>{f.push({kind:t,x:r,y:n.height(r,i),z:i,yaw:a,seed:mt(e.seed,Math.floor(r*8),Math.floor(i*8)),delay:c,site:o}),ne.push(r,i,s)};r.forEach((t,i)=>{let a=w[i],o=hn(t.radius),s=(e,i,s,c=.9)=>{if(!a(e,i))return!1;for(let[t,n]of[[s,0],[-s,0],[0,s],[0,-s]])if(!a(e+t,i+n))return!1;if(Math.hypot(e-t.x,i-t.z)<o+.9||n.obstacleNear(e,i,c)||C(e,i,s)||n.streamGap(e,i)<s+.8||te(e,i,s+.8)||!re(e,i,s))return!1;for(let n of r)if(n!==t&&Math.hypot(e-n.x,i-n.z)<hn(n.radius)+.9)return!1;return!0},c=(e,t)=>.2+ht(pt(Math.floor(e*4)+9e3,Math.floor(t*4)))*1.2,l=t.radius+2,u=Math.ceil((t.x-l)/16),f=Math.floor((t.x+l)/16),p=Math.ceil((t.z-l)/16),h=Math.floor((t.z+l)/16);for(let t=p;t<=h;t++)for(let n=u;n<=f;n++){let r=n*16,a=t*16,o=!(n+t&1),l=o?1:-1,u=o?1:-1,d=r+l*1.05,f=a+u*1.05;if(s(d,f,.35)&&ie(cf.Light,d,f,Math.atan2(-l,0),i,.35,c(d,f)),ht(mt(e.seed,n,t))<.4){let e=r-l*1.9,t=a-u*1.9;s(e,t,1,1.4)&&ie(cf.Planter,e,t,0,i,.95,c(e,t)+.3)}}for(let e=p-1;e<=h+1;e++)for(let t=u-1;t<=f+1;t++){let n=t*16,r=e*16,a=t+e&1?1:-1,o=n+2.6,l=r+a*.9;s(o,l,.15,.5)&&ie(cf.Bollard,o,l,a>0?0:Math.PI,i,.15,c(o,l));let u=n-a*.9,d=r+2.6;s(u,d,.15,.5)&&ie(cf.Bollard,u,d,Math.PI/2,i,.15,c(u,d))}for(let n=p-1;n<=h+1;n++)for(let r=u-1;r<=f+1;r++){let a=r*16,l=n*16,u=r+n&1?-1:1,f=a+u*1.15,p=l-u*1.15,h=A.at(f,p);if(h<2||Math.hypot(f-t.x,p-t.z)<o+3)continue;let g=1/0;for(let e=0;e<d.length;e++)!d[e].skyline&&!d[e].block&&(g=Math.min(g,yf(m[e],f,p)));let _=g<22?1:g>62?.3:1-.7*(g-22)/40;h<6&&(_*=.6),ht(mt(e.seed^14935,r,n))>=_||s(f,p,.4,1)&&ie(cf.Mast,f,p,0,i,.35,c(f,p)+.2)}{let e=[],n=Math.floor((t.x-uf(t.radius)+A.half)/A.cell),r=Math.ceil((t.x+uf(t.radius)+A.half)/A.cell),o=Math.floor((t.z-uf(t.radius)+A.half)/A.cell),l=Math.ceil((t.z+uf(t.radius)+A.half)/A.cell);for(let i=Math.max(0,o);i<=Math.min(A.res-1,l);i++)for(let o=Math.max(0,n);o<=Math.min(A.res-1,r);o++){let n=A.margin[i*A.res+o];if(n<2.6||n>3.6)continue;let r=-A.half+(o+.5)*A.cell,s=-A.half+(i+.5)*A.cell;a(r,s)&&e.push({x:r,z:s,a:Math.atan2(s-t.z,r-t.x)})}e.sort((e,t)=>e.a-t.a||e.x-t.x||e.z-t.z);let u=12,f=0;for(let t=0;t<e.length;t++){if(t>0&&(u+=Math.min(3,Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z))),u<12)continue;let{x:n,z:r}=e[t],a=1/0;for(let e=0;e<d.length;e++)!d[e].skyline&&!d[e].block&&(a=Math.min(a,yf(m[e],n,r)));a>30&&f++&1?u=6:s(n,r,.4,1)&&(ie(cf.Mast,n,r,0,i,.35,c(n,r)+.2),u=0)}}let g=o+1.15,_=Math.max(6,Math.round(2*Math.PI*g/6.5)),v=ht(pt(e.seed,i))*6.283;for(let e=0;e<_;e++){let r=v+e/_*6.2831853,o=t.x+Math.cos(r)*g,s=t.z+Math.sin(r)*g;!a(o,s)||n.obstacleNear(o,s,.6)||C(o,s,.5)||te(o,s,1)||!re(o,s,.3)||ie(cf.Banner,o,s,Math.atan2(Math.cos(r),Math.sin(r))+Math.PI/2,i,.3,.6+e/_*1.5)}});{let t=e.vegetation;for(let e=0;e<t.count;e++){let n=t.species[e];if(n!==bn.Maple&&n!==bn.Pine)continue;let i=t.positions[e*3],a=t.positions[e*3+2];for(let n=0;n<r.length;n++){let o=0;for(let[e,t]of[[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])w[n](i+e,a+t)&&o++;if(o>=3&&Math.hypot(i-r[n].x,a-r[n].z)>hn(r[n].radius)+1.5&&!te(i,a,1.6)){f.push({kind:cf.Grate,x:i,y:t.positions[e*3+1],z:a,yaw:0,seed:e,delay:.5,site:n});break}}}}return t.plazaBlocks?{sites:r,towers:d,furniture:f,pads:p,lanes:ee}:{sites:r,towers:d,furniture:f,pads:p}}var Cf={0:.3,1:.15,2:.24,3:.85,4:1.25,5:.3};function wf(e,t,n,r,i,a,o,s){let c=Math.cos(r),l=Math.sin(r),u=Math.max(1,Math.ceil((a-i)/3)),d=Math.max(1,Math.ceil((s-o)/3)),f=(a-i)/u,p=(s-o)/d,m=Math.hypot(f,p)/2;for(let r=0;r<d;r++)for(let a=0;a<u;a++){let s=i+(a+.5)*f,u=o+(r+.5)*p;e.push(t+s*c+u*l,n-s*l+u*c,m)}}function Tf(e){let t=[];for(let n of e.towers)n.skyline||(wf(t,n.x,n.z,n.yaw,-n.w/2,n.w/2,-n.d/2,n.d/2),n.apron>0&&wf(t,n.x,n.z,n.yaw,-n.w/2-.3,n.w/2+.3,n.d/2,n.d/2+n.apron));for(let n of e.furniture){let e=Cf[n.kind];e>0&&t.push(n.x,n.z,e)}return new Float32Array(t)}function Ef(e){let t=[];for(let n of e.towers)n.skyline||(wf(t,n.x,n.z,n.yaw,-n.w/2-1,n.w/2+1,-n.d/2-1,n.d/2+1),n.apron>0&&wf(t,n.x,n.z,n.yaw,-n.w/2-.8,n.w/2+.8,n.d/2+1,n.d/2+n.apron+.5));return new Float32Array(t)}var ep={Bridge:0,Cable:1,Lanterns:2,Signs:3};function tp(e,t,n,r=6){let i=t.towers,a=[],o=new ff(e),s=i.map(e=>vf(e)),c=(e,t,n)=>{let r=Math.sin(e.yaw),i=Math.cos(e.yaw);return[e.x+t*i+n*r,e.z-t*r+n*i]},l=(e,t,n)=>{let r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=t-e.x,o=n-e.z;return[a*i-o*r,a*r+o*i]},u=(e,t,r)=>n[e].find(e=>t>=e[4]+r&&t<=e[5]-r),d=(e,t,n,r,a,o)=>{let s=i[e],[u,d]=l(s,n,r),[f,p]=l(s,a,o),m=f-u,h=p-d,g=1/0;return m>1e-6?g=Math.min(g,(t[2]-u)/m):m<-1e-6&&(g=Math.min(g,(t[0]-u)/m)),h>1e-6?g=Math.min(g,(t[3]-d)/h):h<-1e-6&&(g=Math.min(g,(t[1]-d)/h)),g>0&&g<1?c(s,u+m*g,d+h*g):null},f=(e,t,r,a)=>{let o=i[e],[s,c]=l(o,t,r),u=a-o.y;if(Math.abs(s)<o.w/2+.6&&Math.abs(c)<o.d/2+.6&&u<6)return!0;let d=n[e];for(let e=0;e<d.length;e++){let t=d[e][5]+(e===d.length-1?6:1);if(s>d[e][0]-2&&s<d[e][2]+2&&c>d[e][1]-2&&c<d[e][3]+2&&u>d[e][4]-1.5&&u<t)return!0}return!1},p=(e,n,r)=>{if(!o.walkable(e,n))return!1;for(let i of t.sites)if(Math.abs(r-i.y)<1.5&&Math.hypot(e-i.x,n-i.z)<uf(i.radius))return!0;return!1},m=(e,t,n,i,a,c,l,u,d)=>{let m=Math.hypot(i-e,a-t),h=Math.max(2,Math.ceil(+m));for(let m=1;m<h;m++){let g=m/h,_=e+(i-e)*g,v=t+(a-t)*g,y=n+(c-n)*g-d*4*g*(1-g),b=o.height(_,v);if(y-b<r||y-b>12.5&&p(_,v,b))return!1;for(let e=0;e<s.length;e++)if(e!==l&&e!==u&&yf(s[e],_,v)<2.2&&f(e,_,v,y))return!1}return!0},h=(e,t,n,r,i,o,s,c,l)=>{let u=o[0]-r[0],d=o[1]-r[1],f=Math.hypot(u,d);a.push({kind:e,a:t,b:n,x:r[0],y:i,z:r[1],yaw:Math.atan2(u,d),len:f,dy:s-i,sag:c,seed:l})},g=(e,t,n,r,i)=>{let a=c(e,t[0],t[3]),o=c(e,t[2],t[3]);return Math.hypot(a[0]-n,a[1]-r)<Math.hypot(o[0]-n,o[1]-r)===i?o:a},_=(e,n)=>{for(let r of t.sites){let t=n[0]-e[0],i=n[1]-e[1],a=t*t+i*i||1,o=Math.max(0,Math.min(1,((r.x-e[0])*t+(r.z-e[1])*i)/a));if(Math.hypot(e[0]+t*o-r.x,e[1]+i*o-r.z)<hn(r.radius)+5)return!0}return!1},v=new Uint8Array(i.length),y=new Uint8Array(i.length);for(let t=0;t<i.length;t++)for(let r=t+1;r<i.length;r++){let a=i[t],o=i[r];if(a.skyline||o.skyline||a.block||o.block)continue;let s=a.cluster===o.cluster,l=Math.hypot(a.x-o.x,a.z-o.z);if(l>54)continue;let f=gt(mt(e.seed,t*977+r,23463)),p=!1;if(s&&a.height>=14&&o.height>=14){let n=Math.max(a.y,o.y)+8,i=Math.min(a.y+a.height,o.y+o.height)-4.5;for(let s=0;s<6&&!p&&i>n;s++){let l=n+(i-n)*(.35+.12*s)%(i-n+1e-6),f=u(t,l-a.y,.4),g=u(r,l-o.y,.4);if(!f||!g||l+3.2-a.y>f[5]||l+3.2-o.y>g[5])continue;let _=c(a,(f[0]+f[2])/2,(f[1]+f[3])/2),v=c(o,(g[0]+g[2])/2,(g[1]+g[3])/2),y=d(t,f,_[0],_[1],v[0],v[1]),b=d(r,g,v[0],v[1],_[0],_[1]);if(!y||!b)continue;let x=Math.hypot(b[0]-y[0],b[1]-y[1]);if(x<3||x>16||!m(y[0],y[1],l,b[0],b[1],l,t,r,0))continue;let S=(b[0]-y[0])/x,C=(b[1]-y[1])/x;h(ep.Bridge,t,r,[y[0]-S*.3,y[1]-C*.3],l,[b[0]+S*.3,b[1]+C*.3],l,0,mt(e.seed,t,r)),p=!0}}if(s&&v[t]<4&&v[r]<4){let i=1+ +(f.float()<.6);for(let s=0;s<i;s++){let i=n[t][n[t].length-1],l=n[r][n[r].length-1],u=a.y+i[5]-.6-f.float()*3,p=o.y+l[5]-.6-f.float()*3,g=c(a,(i[0]+i[2])/2+f.range(-1,1),(i[1]+i[3])/2+f.range(-1,1)),_=c(o,(l[0]+l[2])/2+f.range(-1,1),(l[1]+l[3])/2+f.range(-1,1)),y=d(t,i,g[0],g[1],_[0],_[1]),b=d(r,l,_[0],_[1],g[0],g[1]);if(!y||!b)continue;let x=Math.hypot(b[0]-y[0],b[1]-y[1]);if(x<2||x>24)continue;let S=.25+x*f.range(.03,.07);m(y[0],y[1],u,b[0],b[1],p,t,r,S)&&(h(ep.Cable,t,r,y,u,b,p,S,mt(e.seed,t,r*3+s)),v[t]++,v[r]++)}}if((s?l>15&&a.row===0&&o.row===0:(a.cluster+o.cluster)%3!=0)&&a.row<=1&&o.row<=1&&l>9&&l<54&&y[t]<3&&y[r]<3){let i=(o.x-a.x)/l,c=(o.z-a.z)/l,u=Math.sin(a.yaw)*i+Math.cos(a.yaw)*c,d=-(Math.sin(o.yaw)*i+Math.cos(o.yaw)*c),p=s?.12:-.1;if(u>p&&d>p){let i=n[t][0],s=n[r][0];for(let n=0;n<(l<30?2:1);n++){let c=g(a,i,o.x,o.z,n===1),l=g(o,s,a.x,a.z,n===1),u=Math.hypot(l[0]-c[0],l[1]-c[1]);if(u<8||u>48||_(c,l))continue;let d=.5+u*.035,p=Math.max(a.y,o.y),v=Math.max(p+8.4+n*2.4+f.range(0,1.2),p+6.7+d+n*1.6);v-a.y>i[5]-.3||v-o.y>s[5]-.3||v-a.y<i[4]+1||v-o.y<s[4]+1||v-p>12.5||m(c[0],c[1],v,l[0],l[1],v,t,r,d)&&(h(f.float()<.45?ep.Signs:ep.Lanterns,t,r,c,v,l,v,d,mt(e.seed,t*7+n,r)),y[t]++,y[r]++)}}}if(s&&a.row<=1&&o.row<=1&&l<24){let i=n[t][0],s=n[r][0],c=Math.max(a.y,o.y)+8.3+f.range(0,1.4);if(c-a.y>i[5]-.3||c-o.y>s[5]-.3||c-a.y<i[4]||c-o.y<s[4])continue;let l=g(a,i,o.x,o.z,!1),u=g(o,s,a.x,a.z,!1),d=Math.hypot(u[0]-l[0],u[1]-l[1]);if(d<4||d>22)continue;let p=.5+d*.06;if(!m(l[0],l[1],c,u[0],u[1],c,t,r,p))continue;h(ep.Lanterns,t,r,l,c,u,c,p,mt(e.seed,r,t*5+1))}}let b=[];t.furniture.forEach((e,t)=>{e.kind===cf.Mast&&b.push(t)});let x=[8.6,9.8,11],S=new Uint8Array(t.furniture.length),C=(e,n,r,i)=>{for(let a of b){if(a===r||a===i)continue;let o=t.furniture[a];if((o.x-e)*(o.x-e)+(o.z-n)*(o.z-n)<.25)return!0}return!1},w=(e,t,n,r,i,a,s,c,l,u,d)=>{if(!m(e,t,n,r,i,a,s,c,d))return!1;let f=Math.hypot(r-e,i-t),p=Math.max(2,Math.ceil(+f));for(let s=1;s<p;s++){let c=s/p,f=e+(r-e)*c,m=t+(i-t)*c;if(n+(a-n)*c-d*4*c*(1-c)-o.height(f,m)<7||o.obstacleNear(f,m,1.2)||C(f,m,l,u))return!1}return!0},T=(e,t)=>{let n=1/0;for(let r=0;r<i.length;r++)!i[r].skyline&&!i[r].block&&(n=Math.min(n,yf(s[r],e,t)));return n},E=e=>e<.6?ep.Lanterns:e<.78?ep.Signs:ep.Cable,D=(e,t,n,r,i,o,s,c,l,u)=>{h(e,t,o,r,i,s,c,l,u);let d=a[a.length-1];n&&(d.aFurniture=!0),d.bFurniture=!0},O=[];for(let e=0;e<b.length;e++)for(let n=e+1;n<b.length;n++){let r=t.furniture[b[e]],i=t.furniture[b[n]],a=Math.hypot(i.x-r.x,i.z-r.z);r.site===i.site&&a>=10&&a<=32&&O.push([b[e],b[n],a])}O.sort((e,t)=>e[2]-t[2]||e[0]-t[0]||e[1]-t[1]);for(let[n,r,i]of O){let a=t.furniture[n],o=t.furniture[r];if(S[n]>=4||S[r]>=4)continue;let s=T((a.x+o.x)/2,(a.z+o.z)/2),c=ht(mt(e.seed^30699,n,r)),l=s<26?.85:s>70?.25:.85-.6*(s-26)/44;if(ht(mt(e.seed^81,r,n))>=l)continue;let u=x[Math.floor(c*7)%3],d=a.y+u,f=o.y+u,p=E(c),m=p===ep.Cable?.3+i*.035:.35+i*.03;Math.max(d,f)-Math.min(a.y,o.y)>12.2||w(a.x,a.z,d,o.x,o.z,f,-1,-1,n,r,m)&&(D(p,n,!0,[a.x,a.z],d,r,[o.x,o.z],f,m,mt(e.seed,n,r)%4+1),S[n]++,S[r]++)}for(let r=0;r<i.length;r++){let a=i[r];if(a.skyline||a.block||a.row!==0)continue;let o=n[r][0],s=Math.sin(a.yaw),c=Math.cos(a.yaw),l=b.filter(e=>t.furniture[e].site===a.site&&S[e]<5).map(e=>{let n=t.furniture[e],r=n.x-a.x,i=n.z-a.z,o=Math.hypot(r,i);return{k:e,L:o,face:(r*s+i*c)/(o||1)}}).filter(e=>e.L>8&&e.L<30&&e.face>.3).sort((e,t)=>e.L-t.L),u=0;for(let n of l){if(u>=2)break;let i=t.furniture[n.k],s=g(a,o,i.x,i.z,u===1),c=ht(mt(e.seed^705,r,n.k)),l=x[1+Math.floor(c*5)%2],d=i.y+l,f=Math.min(a.y+o[5]-.4,Math.max(a.y+o[4]+1.2,d+(c-.5)));if(f-a.y>11.6||Math.abs(f-d)>2.5)continue;let p=Math.hypot(i.x-s[0],i.z-s[1]);if(p<6||p>30)continue;let m=E(c*.9),h=m===ep.Cable?.3+p*.035:.35+p*.03;w(s[0],s[1],f,i.x,i.z,d,r,-1,n.k,-1,h)&&(D(m,r,!1,s,f,n.k,[i.x,i.z],d,h,mt(e.seed,r,n.k)%4+1),S[n.k]++,u++)}}return a}var np=[8.6,9.8,11],rp=e=>[Math.max(0,Math.min(255,e*16)),0,0,0],ip=e=>({x:[1,0,0],y:[0,1,0],z:[0,0,1],t:e});function ap(){let e=new oc;for(let t=0;t<3;t++){e.beginLod(t),e.stage=_s.Rise,e.seed=7;let n=t===0?10:t===1?7:5;e.set(G.Ivory,K.ivory),e.with(ip([0,0,0]),()=>e.lathe([[.3,-.3],[.3,0],[.26,.38],[.16,.5],[.1,.56]],n,{edgeAt:[1,3]})),e.set(G.Gunmetal,K.gunmetal),e.tube([[0,.5,0],[0,11.75,0]],[.1,.06],n),e.set(G.Gold,K.gold);for(let t of[.62,4.2,...np]){let r=t>8?.11:.12;e.with(ip([0,t,0]),()=>e.lathe([[r-.02,-.06],[r,-.03],[r,.03],[r-.02,.06]],n))}e.stage=_s.Arm,e.with(ip([0,11.75,0]),()=>{e.set(G.Gold,K.gold),e.lathe([[.07,0],[.13,.04],[.13,.08],[.1,.1]],n),e.set(G.Emit,[1,.64,.28],rp(12)),e.lathe([[.1,.1],[.13,.25],[.12,.42],[.08,.5]],t===0?12:n),e.set(G.Gold,K.gold),e.lathe([[.1,.48],[.16,.54],[.1,.6],[.04,.72],[0,.85]],n)}),t===0&&e.lights.push({p:[0,12.05,0],c:[3.2,1.6,.5],r:6,late:0})}return e.finish(`lantern-mast`,[110,35])}var op={Tower:0,Furniture:1,Span:2},sp=-7.5,cp=e=>e<0?0:e>1?1:e;function lp(e,t,n,r){let i=e.res,a=e.size/2,o=(t+a)/e.cell-.5,s=(n+a)/e.cell-.5;o=o<0?0:o>i-1.001?i-1.001:o,s=s<0?0:s>i-1.001?i-1.001:s;let c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=e.margin,p=(l*i+c)*2+r,m=p+2,h=p+i*2,g=h+2;return(f[p]*(1-u)+f[m]*u)*(1-d)+(f[h]*(1-u)+f[g]*u)*d}var up=-1.8,dp=.6,fp=.3,pp=3.4,mp=1,hp=.8,gp=.84,_p=.5;function vp(e,t){let n=(e,t,n)=>t>e?(t-e)*n:0;return n(Math.max(e,-1e9),Math.min(t,up),fp)+n(Math.max(e,up),Math.min(t,dp),pp)+n(Math.max(e,dp),t,mp)}function yp(e,t){let n=e,r=(e,r)=>{if(t<=0||n>=e)return;let i=(e-n)*r;t<=i?(n+=t/r,t=0):(n=e,t-=i)};return r(up,fp),r(dp,pp),r(1/0,mp),n}function bp(e,t,n,r,i){let a=function(e,t,n){let r=t-.3,i=vp(r,n+hp),a=cp(e/gp);return yp(r,(a+.22*a*(1-a))*i)}(e,t,n);r[i]=a,r[i+1]=a,r[i+2]=cp((e-_p)/.5),r[i+3]=e<=0?0:cp(e/.01)*cp((.94-e)/.1)}function xp(e,t,n){t[n]=cp(e/.55),t[n+1]=cp((e-.5)/.3),t[n+2]=cp((e-.8)/.2),t[n+3]=e<=0?0:cp(e/.02)*cp((.9-e)/.1)}var Sp=.72,Cp=.92;function wp(e,t,n,r){let i=Math.min(e,t),a=cp((i-Sp)/.20000000000000007);n[r]=1,n[r+1]=a,n[r+2]=cp((i-Cp)/.07999999999999996),n[r+3]=a<=0?0:cp((.9700000000000001-i)/.05)}var Tp=class{items;progress;team;age;reached;constructor(e){this.items=e;let t=e.length;this.progress=new Float32Array(t),this.team=new Uint8Array(t),this.age=new Float32Array(t).fill(-1),this.reached=new Uint8Array(t)}reachMargin(e,t,n){let r=lp(e,t.ax,t.az,n);if(t.reach>0){let i=r>sp?r:-1/0;for(let r=1;r<=4;r++){let a=t.reach*r/4,o=lp(e,t.ax+t.ix*a,t.az+t.iz*a,n);o>sp&&o-a>i&&(i=o-a)}r=i+t.reach}return r}update(e,t,n=.6){let r=this.items,i=this.progress,a=this.age,o=this.team,s=this.reached;for(let c=0;c<r.length;c++){let l=r[c];if(l.kind===op.Span)continue;let u=!1;if(t){let e=this.reachMargin(t,l,0),r=this.reachMargin(t,l,1),i=+(r>e);(i?r:e)>=n&&(u=!0,o[c]=i)}s[c]=+!!u,u?(a[c]=a[c]<0?e:a[c]+e,a[c]>l.delay&&(i[c]=Math.min(1,i[c]+e/l.duration))):(a[c]=-1,i[c]=Math.max(0,i[c]-e/(l.duration*.6)))}for(let e=0;e<r.length;e++){let t=r[e];if(t.kind!==op.Span)continue;let n=i[t.a],a=i[t.b];i[e]=Math.min(n,a),o[e]=o[t.a],s[e]=s[t.a]&s[t.b]}}settle(e,t=.6){this.update(0,e,t);for(let e=0;e<this.items.length;e++)this.items[e].kind!==op.Span&&(this.progress[e]=+!!this.reached[e],this.age[e]=this.reached[e]?1e6:-1);this.update(0,e,t)}};function Ep(e,t,n,r,i,a=6){let o=t.items,s=t.progress,c=[];for(let e=0;e<o.length;e++){let t=o[e];if(t.kind!==op.Tower||s[e]<=0||s[e]>=1)continue;let a=e*r;if(n[a+15]<.02)continue;let l=n[a]*.35+t.ax*.65,u=n[a+2]*.35+t.az*.65;c.push(Math.hypot(l-i[0],n[a+1]-i[1],u-i[2]),e,l,u)}let l=[];for(let e=0;e<c.length;e+=4)l.push(e);l.sort((e,t)=>c[e]-c[t]);let u=0;for(let t of l){if(u>=a||e.count>=e.capacity)break;let i=c[t+1]*r,o=n[i+13],s=n[i+15],l=Math.min(Math.max(o,1.6),6),d=s*Math.min(1,Math.max(0,o+2)/2)/(1+Math.max(0,o-6)/6)*.35;if(d<.01)continue;let f=e.data,p=e.count*8;f[p]=c[t+2],f[p+1]=n[i+1]+l,f[p+2]=c[t+3],f[p+3]=9,f[p+4]=+d,f[p+5]=.45*d,f[p+6]=.11*d,f[p+7]=0,e.count++,u++}return u}var em=16,tm=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function nm(t,n={}){let r=performance.now(),i=Sf(t,n.layout),a=performance.now(),o=[],s=e=>(o.push(e),o.length-1),c=new Int32Array(i.towers.length),l=[],u=new Map,d=new Map;i.towers.forEach((n,r)=>{let i=n.skyline?2:+(n.row>=1),a=n.row>0||n.skyline||n.block?[n.w,n.d,n.height,n.foot,n.seed,i].join(`|`):``,o=a?u.get(a):void 0;if(o===void 0){let r=Math.cos(n.yaw),c=Math.sin(n.yaw),l=n.row===0?(i,a)=>e(t.height,n.x+i*r+a*c,n.z-i*c+a*r)-n.y:void 0,{mesh:f,info:p}=vd({seed:n.seed,w:n.w,d:n.d,foot:n.foot,height:n.height,loud:n.loud,apron:n.apron,ground:l},n.skyline?`skyline`:`tower`,i);o=s(f),d.set(o,p.tiers),a&&u.set(a,o)}c[r]=o,l.push(d.get(o))});let f=tp(t,i,l),p={light:s(xd()),bollard:s(Sd()),banner:[s(Cd(0)),s(Cd(1))],planter:[s(tf(11,!0)),s(tf(23,!0)),s(tf(37,!1))],grate:s(nf(1.25)),mast:s(ap())},m=new Map,h=new Int32Array(f.map(e=>{let t=e.bFurniture?5:10,n=Math.round(e.len*t)/t,r=Math.round(e.dy*t)/t,i=Math.round(e.sag*t)/t,a=[e.kind,n,r,i,e.kind===ep.Bridge||e.kind===ep.Cable?0:e.seed].join(`|`),o=m.get(a);return o===void 0&&(o=s(e.kind===ep.Bridge?rf(n,r):e.kind===ep.Cable?of(n,r,i):sf(n,r,i,e.seed,e.kind===ep.Signs)),m.set(a,o)),o})),g=performance.now(),_=typeof OffscreenCanvas<`u`?vu():null,v=performance.now();return{seed:t.seed,worldSize:t.size,layout:i,spans:f,meshes:o,towerMesh:c,spanMesh:h,furnitureMesh:p,clearings:Ef(i),atlas:_,ms:{layout:a-r,meshes:g-a,atlas:v-g,total:v-r}}}function rm(e,t,r,a={}){let o=performance.now(),s=e.device,c=a.timeScale??1,l=a.threshold??.6,u=a.data;u&&(u.seed!==t.seed||u.worldSize!==t.size)&&(console.warn(`decor: prepared data is for another world; preparing again`),u=void 0),u||=nm(t,{layout:a.layout});let{layout:d,spans:f,meshes:p,towerMesh:m,spanMesh:h}=u,g=u.furnitureMesh,_=p.map(e=>({mesh:e,shadows:!0,minPx:3}));for(let e of m)_[e].minPx=2;_[g.bollard].shadows=!1,_[g.grate].shadows=!1,f.forEach((e,t)=>{_[h[t]].shadows=e.kind===ep.Bridge,_[h[t]].minPx=2});let v=g.light,y=g.bollard,b=g.banner,x=g.planter,S=g.grate,C=g.mast??g.light,w=[],T=[],E=[];d.towers.forEach((e,t)=>{let n=d.sites[e.site],r=n.x-e.ax,i=n.z-e.az,a=Math.hypot(r,i)||1;r/=a,i/=a,w.push({kind:op.Tower,ax:e.ax,az:e.az,ix:r,iz:i,reach:0,delay:e.delay*c,duration:e.duration*c}),T.push(m[t]),E.push(e.x,e.y,e.z,e.yaw)});let D=w.length;for(let e of d.furniture){let t=e.kind===cf.Light?v:e.kind===cf.Bollard?y:e.kind===cf.Banner?b[e.site&1]:e.kind===cf.Planter?x[e.seed%3]:e.kind===cf.Mast?C:S;w.push({kind:op.Furniture,ax:e.x,az:e.z,ix:0,iz:0,reach:0,delay:(.6+e.delay)*c,duration:(e.kind===cf.Bollard?1.1:1.9)*c}),T.push(t),E.push(e.x,e.y,e.z,e.yaw)}let O=w.length-D;f.forEach((e,t)=>{w.push({kind:op.Span,ax:e.x,az:e.z,ix:0,iz:0,reach:0,delay:0,duration:1,a:e.aFurniture?D+e.a:e.a,b:e.bFurniture?D+e.b:e.b}),T.push(h[t]),E.push(e.x,e.y,e.z,e.yaw)});let k=w.length,A=new Tp(w),j=new Float32Array(k*em),M=new Uint16Array(T),N=new Uint8Array(k),P=new Uint32Array(k);for(let e=0;e<k;e++){let t=e*em,n=p[T[e]],r=E[e*4+3];j[t]=E[e*4],j[t+1]=E[e*4+1],j[t+2]=E[e*4+2],j[t+3]=e*.6180339887%1,j[t+4]=Math.cos(r),j[t+5]=Math.sin(r),j[t+6]=w[e].kind===op.Span?f[e-D-O].len:n.height,j[t+11]=1}let F=n.map(e=>[tm(e[0]),tm(e[1]),tm(e[2])]),I=[];d.towers.forEach((e,t)=>I.push(e.x,e.z,Math.hypot(e.w,e.d)/2,p[m[t]].height));let L=Tf(d),R=new Float32Array(I),z=u.clearings??Ef(d),B=s.createBindGroupLayout({label:`decor-uniforms`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),ee=s.createBuffer({label:`decor-uniforms`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),te=s.createBindGroup({layout:B,entries:[{binding:0,resource:{buffer:ee}}]}),ne=new Float32Array(8),re=yu(s,u.atlas??void 0),ie=new _c(e,B,_,re.createView()),V=0;for(let e of p)V+=e.indices.length/3;let H={towers:d.towers.length,furniture:O,spans:f.length,built:0,building:0,standing:0,visible:0,shadowCasters:0,triangles:0,shadowTriangles:0,drawCalls:0,cpuMs:0,prepareMs:0,buildMs:0,prepareDataMs:0,catalogueTriangles:V};a.prebuilt&&A.settle(r,l);let ae=new Float32Array(16),oe=new Float32Array(16),se=new Float32Array(16),ce=new Float32Array(24),le=new Float32Array(16),ue=new Float32Array(3),de=1e3,fe=0,pe=!0,me=!1,he=A.progress;function ge(){fe=0;let e=0,t=0;for(let n=0;n<k;n++){let r=w[n],i=he[n],a=n*em;if(r.kind===op.Span?i<.72:i<=0){N[n]=0;continue}P[fe++]=n,i>=1?e++:t++,N[n]=+(i>=1);let o=F[A.team[n]]??F[0];if(j[a+8]=o[0],j[a+9]=o[1],j[a+10]=o[2],r.kind===op.Tower){let e=p[T[n]];bp(i,e.minY,e.height,j,a+12)}else r.kind===op.Furniture?xp(i,j,a+12):wp(he[r.a],he[r.b],j,a+12)}H.built=e,H.building=t,H.standing=fe}let _e={prepare(e){if(!pe||!me)return;let t=performance.now(),n=e.cascades,r=Math.min(n.count,4);for(let e=0;e<r;e++)le[e*4]=n.spheres[e*4],le[e*4+1]=n.spheres[e*4+1],le[e*4+2]=n.spheres[e*4+2],le[e*4+3]=n.spheres[e*4+3]*1.03+.5;ie.prepare({eye:ue,planes:ce,pxPerRad:de,cascadeSpheres:le,cascadeCount:r,toLight:n.toLight},P,fe,j,M,N),H.visible=ie.stats.instances,H.shadowCasters=ie.stats.shadowInstances,H.prepareMs=performance.now()-t},gbuffer(e,t){pe&&me&&(ie.draw(e,t.frameBindGroup,te,0),H.triangles=ie.stats.triangles,H.shadowTriangles=ie.stats.shadowTriangles,H.drawCalls=ie.stats.drawCalls)},shadow(e,t,n){pe&&me&&(ie.draw(e,t.frameBindGroup,te,n+1),H.shadowTriangles=ie.stats.shadowTriangles,H.drawCalls=ie.stats.drawCalls)}},ve=[];return H.buildMs=performance.now()-o,H.prepareDataMs=a.data?0:u.ms.total,{hooks:_e,update:function(t){let n=performance.now(),a=t.camera,o=e.canvas.width,c=e.canvas.height;i.lookAt(ae,a.eye,a.target,a.up??[0,1,0]),i.perspectiveReverseZ(oe,a.fovY,o/c,a.near),i.mul(se,oe,ae),U(ce,se),de=c/(2*Math.tan(a.fovY*.5)),ue[0]=a.eye[0],ue[1]=a.eye[1],ue[2]=a.eye[2],A.update(Math.max(0,t.dt),r,l),ge(),ne[0]=t.time,ne[1]=t.wetness??0,ne[2]=t.glow??1,ne[3]=t.wind??1,ne[4]=.8,ne[5]=.6,s.queue.writeBuffer(ee,0,ne),me=!0,H.cpuMs=performance.now()-n},stats:H,blockers:L,clearings:z,towers:R,writeLights:function(e,t,n=48){ve.length=0;for(let e=0;e<fe;e++){let n=P[e],r=n*em;if(j[r+14]<=.02)continue;let i=p[T[n]];for(let e=0;e<i.lights.length;e++){let a=i.lights[e],o=j[r+4],s=j[r+5],c=j[r]+a.p[0]*o+a.p[2]*s,l=j[r+1]+a.p[1],u=j[r+2]-a.p[0]*s+a.p[2]*o,d=Math.hypot(c-t[0],l-t[1],u-t[2]);ve.push(d,n,e,c,l,u)}}let r=[];for(let e=0;e<ve.length;e+=6)r.push(e);r.sort((e,t)=>ve[e]-ve[t]);let i=Ep(e,A,j,em,t);for(let t of r){if(i>=n||e.count>=e.capacity)break;let r=ve[t+1],a=p[T[r]].lights[ve[t+2]],o=j[r*em+14],s=a.late?Math.max(0,(o-.72)/.28):Math.min(1,o/.6);if(s<=0)continue;let c=e.data,l=e.count*8;c[l]=ve[t+3],c[l+1]=ve[t+4],c[l+2]=ve[t+5],c[l+3]=a.r,c[l+4]=a.c[0]*s,c[l+5]=a.c[1]*s,c[l+6]=a.c[2]*s,c[l+7]=0,e.count++,i++}return i},ready:ie.ready,layout:{...d,spans:f},progress:A.progress,setConversion(e){r=e},settle(){A.settle(r,l),ge()},advance(e){A.update(e,r,l),ge()},reset(){A.progress.fill(0),A.age.fill(-1),ge()},setEnabled(e){pe=e},dispose(){ie.dispose(),ee.destroy(),re.destroy()}}}var im={Body:0,Caudal:1,Dorsal:2,Pectoral:3,Pelvic:4,Anal:5,Barbel:6};function am(e){let t=e.length,n=e.map((n,r)=>{if(r===0||r===t-1)return 0;let[i,a]=e[r-1],[o,s]=e[r+1];return(s-a)/(o-i)});return r=>{if(r<=e[0][0])return e[0][1];if(r>=e[t-1][0])return e[t-1][1];let i=0;for(;r>e[i+1][0];)i++;let[a,o]=e[i],[s,c]=e[i+1],l=s-a,u=(r-a)/l,d=u*u,f=d*u;return(2*f-3*d+1)*o+(f-2*d+u)*l*n[i]+(-2*f+3*d)*c+(f-d)*l*n[i+1]}}var om=(e,t)=>e>=t?1:Math.sqrt(Math.max(0,1-(1-e/t)*(1-e/t))),sm=am([[0,.05],[.08,.066],[.2,.08],[.3,.082],[.45,.074],[.62,.058],[.78,.04],[.9,.024],[.96,.019],[1,.018]]),cm=am([[0,.058],[.06,.09],[.15,.118],[.27,.138],[.4,.145],[.55,.126],[.72,.088],[.86,.054],[.94,.042],[1,.044]]),lm=am([[0,.054],[.08,.08],[.22,.1],[.4,.113],[.55,.104],[.7,.078],[.84,.05],[.94,.04],[1,.043]]),um=e=>sm(e)*om(e,.07),dm=e=>cm(e)*om(e,.06),fm=e=>lm(e)*om(e,.05);function pm(){let e=[],t=[],n=[0,0,0],r=[0,0,0],i=[0,0,0],a=[0,0,0],o=[0,0,0],s=(e,t,n,s)=>{let c=.001;e(t+c,n,r),e(t-c,n,i),e(t,n+c,a),e(t,n-c,o);let l=r[0]-i[0],u=r[1]-i[1],d=r[2]-i[2],f=a[0]-o[0],p=a[1]-o[1],m=a[2]-o[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v,s[0]=h,s[1]=g,s[2]=_},c=[0,0,0],l=(r,i,a,o,l,u,d=1)=>{let f=e.length/12;for(let t=0;t<=i;t++)for(let f=0;f<=a;f++){let p=t/i,m=(f/a)**+d;r(p,m,n),s(r,Math.min(Math.max(p,.001),.999),Math.min(Math.max(m,.001),.999),c),e.push(n[0],n[1],n[2],c[0],c[1],c[2],m,p,o,m,l,u)}for(let e=0;e<i;e++)for(let n=0;n<a;n++){let r=f+e*(a+1)+n;t.push(r,r+a+1,r+1,r+1,r+a+1,r+a+2)}};{let s=(e,t,n)=>{let r=Math.cos(e),i=Math.sin(e),a=-.022*(1-Math.min(1,t/.12))**2;n[0]=t,n[1]=um(t)*r,n[2]=(i>=0?dm(t):fm(t))*i+a};for(let t=0;t<=72;t++){let l=t/72,u=l<.15?.15*(l/.15)**1.6:l;for(let l=0;l<=32;l++){let d=l/32-.5,f=Math.PI*.5+d*Math.PI*2;if(s(f,u,n),t===0)c[0]=-1,c[1]=0,c[2]=0;else{let e=.001,t=Math.max(u,.002);s(f+e,t,r),s(f-e,t,i),s(f,t+e,a),s(f,t-e,o);let l=r[0]-i[0],d=r[1]-i[1],p=r[2]-i[2],m=a[0]-o[0],h=a[1]-o[1],g=a[2]-o[2],_=d*g-p*h,v=p*m-l*g,y=l*h-d*m;v*n[1]+y*n[2]<0&&(_=-_,v=-v,y=-y);let b=Math.hypot(_,v,y)||1;c[0]=_/b,c[1]=v/b,c[2]=y/b}e.push(n[0],n[1],n[2],c[0],c[1],c[2],u,d,im.Body,um(u),dm(u),fm(u))}}for(let e=0;e<72;e++)for(let n=0;n<32;n++){let r=0+e*33+n;t.push(r,r+32+1,r+1,r+1,r+32+1,r+32+2)}}l((e,t,n)=>{let r=e*2-1,i=Math.abs(r),a=.4*(.38+.62*(Math.min(1,i/.8)**1.5*(1-.25*Math.max(0,(i-.85)/.15)))),o=r*.62*(1-.3*t),s=t*t*.05;n[0]=.955+t*a*Math.cos(o),n[1]=0,n[2]=r*.03+t*a*Math.sin(o)-s},30,12,im.Caudal,0,26),l((e,t,n)=>{let r=.37+.36*e,i=.55+.55*e,a=.15*(.25+.75*Math.max(0,Math.sin(Math.PI*Math.min(1,.12+e*1)))**.6)*(1-.55*e);n[0]=r+t*a*Math.sin(i),n[1]=0,n[2]=dm(r)*.96+t*a*Math.cos(i)},22,6,im.Dorsal,0,20);let u=(e,t,n,r,i,a,o,s,c,u,d,f)=>{l((c,l,u)=>{let d=(i+(a-i)*c)*(1-.12*l),f=o*(.5+.5*Math.sin(Math.PI*(.1+.8*c))**.7),p=l*f*Math.sin(d),m=l*f*Math.cos(d);u[0]=t-.03*c+m,u[1]=e*(n+p*Math.cos(s)),u[2]=r-p*Math.sin(s)-.015*l*l},d,f,c,e,u)};for(let e of[1,-1])u(e,.22,.07,-.06,.35,1.55,.22,.32,im.Pectoral,14,16,9),u(e,.5,.035,-.095,.25,1.1,.12,.85,im.Pelvic,8,9,5);l((e,t,n)=>{let r=.74+.08*e,i=.8+.4*e,a=.085*(.5+.5*Math.sin(Math.PI*(.2+.7*e)));n[0]=r+t*a*Math.sin(i),n[1]=0,n[2]=-fm(r)*.94-t*a*Math.cos(i)},8,5,im.Anal,0,8);let d=(e,t,n,r,i)=>{let a=.35,o=.6*e,s=-.55,c=Math.hypot(a,o,s);a/=c,o/=c,s/=c;for(let c of[0,1]){let u=c?-o:0,d=c?a:-s,f=c?0:o,p=Math.hypot(u,d,f)||1;u/=p,d/=p,f/=p,l((c,l,p)=>{let m=(c-.5)*.006*(1-.8*l),h=l*l*i;p[0]=t+a*l*i+.9*h+u*m,p[1]=n*e+o*l*i-.3*e*h+d*m,p[2]=r+s*l*i+.25*h+f*m},1,8,im.Barbel,e,0)}};for(let e of[1,-1])d(e,.03,.026,-.045,.04),d(e,.014,.018,-.046,.022);let f=new Float32Array(e),p=new Uint32Array(t);return{vertices:f,indices:p,vertexCount:f.length/12,triangleCount:p.length/3}}function mm(e,t=320){let n=Math.floor(e.length/3),r=n*20,i=new Float64Array((r+1)*3),a=new Float64Array(r+1);for(let t=0;t<=r;t++){let r=Math.floor(t/20)%n,o=t%20/20,s=(r-1+n)%n*3,c=r*3,l=(r+1)%n*3,u=(r+2)%n*3,d=o*o,f=d*o,p=-.5*f+d-.5*o,m=1.5*f-2.5*d+1,h=-1.5*f+2*d+.5*o,g=.5*f-.5*d;for(let n=0;n<3;n++)i[t*3+n]=e[s+n]*p+e[c+n]*m+e[l+n]*h+e[u+n]*g;t>0&&(a[t]=a[t-1]+Math.hypot(i[t*3]-i[t*3-3],i[t*3+1]-i[t*3-2],i[t*3+2]-i[t*3-1]))}let o=a[r],s=o/t,c=new Float32Array(t*3),l=0;for(let e=0;e<t;e++){let t=e*s;for(;l<r-1&&a[l+1]<t;)l++;let n=a[l+1]-a[l],o=n>1e-9?(t-a[l])/n:0;for(let t=0;t<3;t++)c[e*3+t]=i[l*3+t]+(i[l*3+3+t]-i[l*3+t])*o}return{n:t,pos:c,length:o,step:s}}function hm(e,t,n,r=0){let i=t/e.length%1;i<0&&(i+=1),i*=e.n;let a=Math.floor(i);a>=e.n&&(a=e.n-1);let o=i-a,s=a*3,c=(a+1)%e.n*3,l=e.pos;n[r]=l[s]+(l[c]-l[s])*o,n[r+1]=l[s+1]+(l[c+1]-l[s+1])*o,n[r+2]=l[s+2]+(l[c+2]-l[s+2])*o}var gm=1.42,_m=.6,vm=Math.PI*2,ym=.21,bm=.32,xm=e=>ht(e.seed^12129)*vm;function Sm(e,t){let n=xm(e);return e.speed*(t+bm/ym*(Math.sin(ym*t+n)-Math.sin(n)))}function Cm(e,t){return 1+bm*Math.cos(ym*t+xm(e))}function wm(e,t){return vm*Sm(e,t)/(_m*e.length)}function Tm(e,t){return e.offset+Sm(e,t)}function Em(e){return e<=1?.018+.035*e+.06*e*e:.113+.18*(e-1)}var eh=new Float64Array(108),th=new Float64Array(36),nh=[0,0,0],rh=[0,0,0],ih=[0,0,0];function ah(e,t,n,r){hm(e.loop,t,n),r&&r.k!==1&&(n[0]=r.cx+r.k*(n[0]-r.cx),n[2]=r.cz+r.k*(n[2]-r.cz))}function oh(e,t,n,r=0,i){let a=e.length,o=Tm(e,t),s=wm(e,t),c=.72+.28*Cm(e,t),l=i?1/i.k:1,u=.1*a*l,d=.3*a*l,f=.3*a,p=(t,n)=>ah(e,t,n,i);for(let e=0;e<36;e++){let t=e/35*gm,n=o-t*a*l;p(n,nh),p(n+u,rh),p(n-u,ih);let r=rh[0]-ih[0],i=rh[2]-ih[2],m=Math.hypot(r,i)||1;r/=m,i/=m;let h=Em(t)*a*c*Math.sin(s-vm*t/1);eh[e*3]=nh[0]+i*h,eh[e*3+1]=nh[1],eh[e*3+2]=nh[2]-r*h,p(n+2*d,rh),p(n-2*d,ih);let g=rh[0]-nh[0],_=rh[2]-nh[2],v=nh[0]-ih[0],y=nh[2]-ih[2],b=Math.hypot(g,_)||1,x=Math.hypot(v,y)||1;g/=b,_/=b,v/=x,y/=x;let S=(y*g-v*_)/(2*f)*a*1.25;th[e]=S<-.5?-.5:S>.5?.5:S}for(let e=0;e<36;e++){let t=e>0?e-1:0,i=e<35?e+1:35,a=eh[t*3]-eh[i*3],o=eh[t*3+1]-eh[i*3+1],s=eh[t*3+2]-eh[i*3+2],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=s,u=-a,d=Math.hypot(l,u)||1;l/=d,u/=d;let f=o*u,p=s*l-a*u,m=-o*l,h=Math.cos(th[e]),g=Math.sin(th[e]),_=r+e*12;n[_]=eh[e*3],n[_+1]=eh[e*3+1],n[_+2]=eh[e*3+2],n[_+3]=0,n[_+4]=l*h-f*g,n[_+5]=-p*g,n[_+6]=u*h-m*g,n[_+7]=0,n[_+8]=f*h+l*g,n[_+9]=p*h,n[_+10]=m*h+u*g,n[_+11]=0}}function sh(e,t,n,r){let i=e.size*.5,a=e.res,o=a-1;if(t<-i||t>i||n<-i||n>i)return r.team=-1,r.margin=-8,r;let s=(t+i)/e.cell-.5,c=(n+i)/e.cell-.5;s=s<0?0:s>o?o:s,c=c<0?0:c>o?o:c;let l=Math.floor(s),u=Math.floor(c);l>=o&&(l=o-1),u>=o&&(u=o-1);let d=s-l,f=c-u,p=(u*a+l)*2,m=a*2,h=e.margin,g=(1-d)*(1-f),_=d*(1-f),v=(1-d)*f,y=d*f,b=h[p]*g+h[p+2]*_+h[p+m]*v+h[p+m+2]*y,x=h[p+1]*g+h[p+3]*_+h[p+m+1]*v+h[p+m+3]*y,S=x+un,C=b+un,w=b-(S>0?S:0),T=x-(C>0?C:0);return w>=T?(r.team=w>0?0:-1,r.margin=w):(r.team=T>0?1:-1,r.margin=T),r}function ch(e,t,n,r){let i=e.size*.5,a=e.res,o=a-1;if(t<-i||t>i||n<-i||n>i)return-8;let s=(t+i)/e.cell-.5,c=(n+i)/e.cell-.5;s=s<0?0:s>o?o:s,c=c<0?0:c>o?o:c;let l=Math.floor(s),u=Math.floor(c);l>=o&&(l=o-1),u>=o&&(u=o-1);let d=s-l,f=c-u,p=(u*a+l)*2+ +!!r,m=(u*a+l)*2+ +!r,h=a*2,g=e.margin,_=(1-d)*(1-f),v=d*(1-f),y=(1-d)*f,b=d*f,x=g[p]*_+g[p+2]*v+g[p+h]*y+g[p+h+2]*b,S=g[m]*_+g[m+2]*v+g[m+h]*y+g[m+h+2]*b+un;return x-(S>0?S:0)}function lh(e,t){let n=e.sources,r=t*8,i=n[r],a=n[r+1],o=n[r+2],s=n[r+4];for(let e=0;e<255;e++){if(e===t)continue;let r=e*8;if(n[r+5]!==dn.Free&&n[r+4]===s&&!(Math.hypot(n[r]-i,n[r+1]-a)>90)&&(n[r+2]>o||n[r+2]===o&&e<t))return!1}return!0}function uh(e,t,n,r){let i=0,a=0;for(let o of r){let r=o.x-e,s=o.z-t,c=Math.hypot(r,s);if(c<4||c>n+14)continue;let l=o.height*(.5+c/n);i+=r/c*l,a+=s/c*l}return Math.hypot(i,a)<1e-6?null:Math.atan2(a,i)}var dh=.5,fh=.16;function ph(e,t){let n=t*8,r=e.sources;if(r[n+5]===dn.Free)return 0;let i=r[n+2],a=(r[n+3]-dh*i)/(fh*i);return a<0?0:a>1?1:a}function mh(e,t){let n=t*8,r=e.sources;if(r[n+5]!==dn.Growing)return 0;let i=r[n+2]-r[n+3];return i>0?i:0}var hh=.6,gh=1.11;function _h(e,t,n){let r=t.slot*8,i=e.sources,a=i[r],o=i[r+1],s=i[r+2],c=i[r+3],l=t.edge+hh*.5*t.height,u=(c-l)/Math.max(1,Math.min(t.reach,s-l));n.cx=a,n.cz=o,n.k=u>=1?1:u<.5?.5:u,n.fit=u<=.4?0:u>=.55?1:(u-.4)/.15}var vh=Math.PI*2;function yh(e){return e>=32?2:+(e>=20)}function bh(t,n,r,i,a,o=mh(n,r)){let s=r*8,c=n.sources,l=c[s],u=c[s+1],d=c[s+2],f=c[s+4],p=mt(t.seed,Math.round(l*8)+7919*i,Math.round(u*8)),m=gt(p),h=i===0&&a.primary!==!1,g=h?Math.min(Sh,Math.max(8,d*.38)):Math.min(Ch,Math.max(4.6,d*.17)),_=d*(h?.66:.5),v=h?Math.max(a.minHeight,14)+m.float()*2.5:a.minHeight+.6+m.float()*1.2,y=h?1:-1,b=(h?.15:.22)*(.9+.2*m.float()),x=m.float(),S=a.obstacles.filter(e=>Math.hypot(e.x-l,e.z-u)<d+e.radius+.16*g+6),C={minHeight:a.minHeight,obstacles:S},w=uh(l,u,d,S)??-Math.PI/2+(m.float()-.5)*1.2,T=h?{bearing:w+(m.float()-.5)*.5,out:.5*d,along:.55*d,across:.25*d}:{bearing:w+(i===0?0:1)*(m.float()-.5)*.5,out:.92*d,along:.5*d,across:Math.max(.11*d,.6*g+.5)};for(let[a,s,c,d,m]of[[1,0,10,1,1],[.82,0,10,1,.6],[.66,0,10,1,.3],[1,0,10,0,1],[.82,0,10,0,.6],[1,7,10,0,1],[.82,14,12,0,1],[.82,7,1/0,0,.6],[.66,7,1/0,0,.3]]){let S=g*a;if(S<4.5)continue;let w=2.2+.12*S+hh*.5*(v+s),E={...T,out:T.out*m},D=wh(t,n,f,l,u,_,v+s,S,w,C,gt(pt(p,77)),y,o,c,d>0,E);if(!D)continue;let O=0,k=0;for(let n=0;n<D.n;n++){let r=D.pos[n*3],i=D.pos[n*3+2];O+=(D.pos[n*3+1]-e(t.height,r,i))/D.n,k=Math.max(k,Math.hypot(r-l,i-u))}return{slot:r,index:i,team:f,seed:p,length:S,loop:D,edge:w,speed:S*b,offset:x*D.length,variant:+!h,height:O,reach:k}}return null}var xh=e=>e>-6.5,Sh=12.5,Ch=6.5;function wh(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){let _=t.height,v=i,y=a;if(g){let e=Math.cos(g.bearing),t=Math.sin(g.bearing),o=g.out;for(;o>0;--o){let s=ch(n,i+e*o,a+t*o,r);if(xh(s)&&s+p>=l+g.across)break}v=i+e*Math.max(0,o),y=a+t*Math.max(0,o)}h&&(y-=.5*gh*s);let b=new Float64Array(10),x=new Float64Array(10),S=new Float64Array(10),C=new Float64Array(10),w=new Float64Array(10),T=d.float()*vh,E=d.float()*vh,D=e(_,v,y);for(let t=0;t<10;t++){b[t]=T+f*(t+(d.float()-.5)*.45)*vh/10;let i=Math.cos(b[t]),a=Math.sin(b[t]),c=0;for(let t=1;t<=o*1.3;t+=1){let o=ch(n,v+i*t,y+a*t,r);if(!xh(o)||o+p<l)break;if(h){let e=ch(n,v+i*t,y+a*t+gh*s,r);if(!xh(e)||e+p<2.5)break}c=t;let u=e(_,v+i*t,y+a*t);u>D&&(D=u)}S[t]=c;let u=o*(.72+.4*d.float());if(g){let e=b[t]-g.bearing,n=Math.abs(Math.cos(e)),r=Math.abs(Math.sin(e)),i=Math.min(g.across,g.along),a=g.along-i;u=(i*r/Math.max(n,1e-6)<=a?i/Math.max(n,1e-6):a*r+Math.sqrt(Math.max(0,i*i-a*a*n*n)))*(.95+.1*d.float())}x[t]=Math.min(u,c),w[t]=Math.sin(t/10*2*vh+E)*.9+Math.sin(t/10*3*vh+E*1.7)*.5}let O=u.obstacles,k=.16*c+1.2,A=.2*c+1.5,j=D+s,M=new Float64Array(30),N=(e,t)=>{let n=e-v,r=t-y,i=Math.hypot(n,r)||1,a=0,o=-2;for(let e=0;e<10;e++){let t=(Math.cos(b[e])*n+Math.sin(b[e])*r)/i;t>o&&(o=t,a=e)}return a},P=null,F=new Uint8Array(10);for(let t=0;t<220;t++){for(let e=0;e<10;e++)M[e*3]=v+Math.cos(b[e])*x[e],M[e*3+2]=y+Math.sin(b[e])*x[e],M[e*3+1]=j+w[e]+C[e];P=mm(M,256);let i=!0;F.fill(0);let a=P.pos;for(let o=0;o<P.n;o++){let u=a[o*3],d=a[o*3+1],f=a[o*3+2],g=ch(n,u,f,r),b=h?ch(n,u,f+gh*Math.min(d-e(_,u,f),s+4),r):l;if(!xh(g)||g+p<l*.85||!xh(b)||b+p<1.5){i=!1;let e=N(u,f);F[e]||(F[e]=1,x[e]*=.93,x[(e+1)%10]*=.985,x[(e+10-1)%10]*=.985)}else for(let n=0;n<O.length;n++){let r=O[n],a=u-r.x,o=f-r.z,s=r.radius+k;if(a*a+o*o>=s*s)continue;let l=e(_,r.x,r.z)+r.height+A;if(d>=l)continue;i=!1;let p=N(u,f);if(F[p])break;F[p]=1;let h=Math.hypot(r.x-v,r.z-y),g=h+s+.6,b=h-s-.6,T=x[p];if(t<70&&x[p]>=h&&g<=S[p]?x[p]=Math.max(x[p],Math.min(g,x[p]+2)):t<70&&x[p]<h&&b>=Math.max(4,.45*c)?x[p]=Math.min(x[p],Math.max(b,x[p]-2)):t<70&&g<=S[p]&&(x[p]=Math.min(g,x[p]+2)),x[p]===T){let e=l+.5-(j+w[p]);e<=m?(C[p]=Math.max(C[p]+.5,Math.min(e,C[p]+Math.max(3,e*.25))),C[(p+1)%10]=Math.max(C[(p+1)%10],C[p]*.6),C[(p+10-1)%10]=Math.max(C[(p+10-1)%10],C[p]*.6)):x[p]*=.94}break}}if(i){let e=Math.max(1,Math.round(.3*c/P.step)),n=-1,r=.5*c;for(let t=0;t<P.n;t++){let i=(t-e+P.n)%P.n*3,o=t*3,s=(t+e)%P.n*3,c=a[o]-a[i],l=a[o+2]-a[i+2],u=a[s]-a[o],d=a[s+2]-a[o+2],f=a[s]-a[i],p=a[s+2]-a[i+2],m=Math.abs(c*d-l*u);if(m<1e-6)continue;let h=Math.hypot(c,l)*Math.hypot(u,d)*Math.hypot(f,p)/(2*m);h<r&&(r=h,n=t)}if(n>=0&&t<219){i=!1;let e=N(a[n*3],a[n*3+2]),t=(e+1)%10,r=(e+10-1)%10;x[e]>.5*(x[t]+x[r])?x[e]*=.95:(x[t]=Math.max(x[e],x[t]*.95),x[r]=Math.max(x[e],x[r]*.95))}}if(i)break;if(t===219)return null}if(!P)return null;let I=0;for(let e=0;e<10;e++)I+=x[e]/10;if(I<.62*c||P.length<4.2*c)return null;let L=0;for(let t=0;t<P.n;t++){let n=u.minHeight-(P.pos[t*3+1]-e(_,P.pos[t*3],P.pos[t*3+2]));n>L&&(L=n)}if(L>0){for(let e=0;e<10;e++)M[e*3+1]+=L+.05;P=mm(M,256)}return P}var Th={Banner:0,Panel:1,Emblem:2,Ticker:3,Ribbon:4,Crest:5},Eh=[[1.3,4.4,3.8],[3.6,2,4.3],[2.6,2.6,4],[5.2,.62,4.6],[.62,6.4,3.6],[2.5,2.5,4.4]];function eg(e,t,n){let r=e.masks;if(!r||!r.track)return!1;let i=e.size*.5,a=e.size/(r.res-1);for(let[e,o]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){let s=Math.round((t+e+i)/a),c=Math.round((n+o+i)/a);if(s<0||c<0||s>=r.res||c>=r.res)continue;let l=r.track[c*r.res+s];if(l>0&&(1-l/255)*4+Math.hypot(e,o)<4.5)return!0}return!1}var tg=[6,6,3,4,4,2],ng=8.6,rg=[[Th.Banner,.32],[Th.Emblem,.26],[Th.Panel,.24],[Th.Crest,.18]];function ig(t,n){let r=[],i=t.height,a=t.size*.5,o=n.spacing>0?n.spacing:16,s=Math.ceil((-a+6)/o),c=Math.floor((a-6)/o),l=(e,n)=>{let r=ht(pt(mt(t.seed^20976,e,n),3)),i=0;for(let[e,t]of rg)if(i+=t,r<i)return e;return Th.Banner},u=new Map;for(let a=s;a<=c;a++)for(let d=s;d<=c;d++){let s=mt(t.seed^20976,d,a);if(ht(s)>.55)continue;let c=d*o,f=a*o,p=e(i,c,f);if(Math.abs(e(i,c+1.5,f)-e(i,c-1.5,f))+Math.abs(e(i,c,f+1.5)-e(i,c,f-1.5))>.8||eg(t,c,f))continue;let m=u.get(`${d-1},${a}`),h=u.get(`${d},${a-1}`),g=l(d,a);if(g===m||g===h){for(let[e]of rg)if(e!==m&&e!==h){g=e;break}}let _=Eh[g],v=Math.min(1.6,(ng-_[2])/_[1])*(.86+.14*ht(pt(s,6))),y=_[0]*v*.5,b=!1;for(let e of n.obstacles)if(Math.hypot(c-e.x,f-e.z)<e.radius+y+1.2){b=!0;break}if(b)continue;let x=(ht(pt(s,5))-.5)*.4;u.set(`${d},${a}`,g),r.push({x:c,y:p,z:f,kind:g,yaw:x,size:v,variant:pt(s,7)%tg[g],seed:pt(s,8)})}return r}var ag=3.5;function og(e,t){t.length=0;let n=e.sources;for(let e=0;e<255;e++){let r=e*8;n[r+5]!==dn.Free&&t.push(n[r],n[r+1],hn(n[r+2])+2.5)}return t}var sg=2048,cg=2048,lg=[[224,768],[448,248],[0,0],[1024,120],[96,1024],[320,320]],ug=[6,6,0,4,4,2],dg=16;function fg(e,t){switch(e){case 0:return[dg+t*(lg[0][0]+dg),dg];case 1:return[dg+t%4*(lg[1][0]+dg),1392+Math.floor(t/4)*(lg[1][1]+dg)];case 3:return[dg,800+t*(lg[3][1]+dg)];case 4:return[1472+t*(lg[4][0]+dg),dg];case 5:return[1056+t*(lg[5][0]+dg),1056];default:return[0,0]}}function pg(e,t){let n=ug[e]??0;if(!n)return[0,0,0,0];let[r,i]=fg(e,t%n),[a,o]=lg[e];return[r/sg,i/cg,(r+a)/sg,(i+o)/cg]}var mg=`rgb(255,0,0)`,hg=`rgb(0,255,0)`,gg=`rgb(0,0,255)`,_g=[`SUNBREAK`,`DAWN WARD`,`KOI GATE`,`SECTOR 07`,`ORVEN 3`,`TALSA LINE`,`MIRREN 22`,`SOLAR CORE`,`KESTREL DECK`,`AMBER RUN`,`HALO MARKET`,`VESSA 9`];function vg(e,t,n,r,i,a,o){let s=gt(pt(27679,t)),c=e=>n+e/4*i,l=e=>r+e/6*a;e.lineWidth=o,e.lineCap=`square`,e.lineJoin=`miter`,e.beginPath();let u=1+s.int(3);if(s.float()<.7)e.moveTo(c(u)+i*.08,l(0)),e.lineTo(c(u),l(6));else{let t=1+s.int(5);e.moveTo(c(0),l(t)),e.lineTo(c(4),l(t))}let d=1+s.int(3);for(let t=0;t<d;t++){let t=s.int(5);if(t===0){let t=s.int(7),n=s.int(2),r=2+s.int(3);e.moveTo(c(n),l(t)),e.lineTo(c(r),l(t))}else if(t===1){let t=s.int(5),n=s.int(3),r=n+2+s.int(7-n-2);e.moveTo(c(t),l(n)),e.lineTo(c(t),l(Math.min(6,r)))}else if(t===2){let t=s.int(3);e.moveTo(c(0),l(t)),e.lineTo(c(3+s.int(2)),l(t+2+s.int(3)))}else if(t===3){let t=s.int(4),n=1+s.int(4);e.moveTo(c(t),l(n)),e.lineTo(c(t),l(n+2)),e.lineTo(c(t+1+s.int(2)),l(n+2))}else{let t=c(1+s.int(3)),n=l(1+s.int(5)),r=i*(.18+.12*s.float());e.moveTo(t+r,n),e.arc(t,n,r,0,Math.PI*(1+s.float()))}}e.stroke(),s.float()<.35&&(e.beginPath(),e.arc(c(3.5),l(.6),o*.75,0,Math.PI*2),e.fill())}function yg(e,t,n,r,i,a){e.save(),e.translate(t,n),e.fillStyle=i,e.beginPath(),e.arc(0,0,r*.55,0,Math.PI*2),e.fill(),e.globalCompositeOperation=`destination-out`,e.rotate(-.4),e.fillRect(-r,-r*.05,r*2,r*.1),e.restore(),e.save(),e.translate(t,n),e.strokeStyle=a,e.lineWidth=Math.max(2,r*.09),e.lineCap=`butt`,e.beginPath(),e.arc(0,0,r*.82,-.3,2.3),e.stroke(),e.beginPath(),e.arc(0,0,r*.82,2.84,5.4),e.stroke(),e.restore()}var bg=e=>{let t=[[0,.03],[.06,.07],[.2,.095],[.35,.098],[.55,.075],[.75,.045],[.9,.025],[1,.02]],n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let r=Math.min(1,Math.max(0,(e-t[n][0])/(t[n+1][0]-t[n][0]))),i=r*r*(3-2*r);return t[n][1]+(t[n+1][1]-t[n][1])*i};function xg(e,t,n,r,i,a){let o=[],s=[];for(let e=0;e<=40;e++){let r=e/40,[i,a,c]=t(r),l=bg(r)*n,u=-Math.sin(c),d=Math.cos(c);o.push([i+u*l,a+d*l]),s.push([i-u*l,a-d*l])}let c=()=>{e.beginPath(),e.moveTo(o[0][0],o[0][1]);for(let t of o)e.lineTo(t[0],t[1]);for(let t=s.length-1;t>=0;t--)e.lineTo(s[t][0],s[t][1]);e.closePath()};e.fillStyle=i,c(),e.fill(),e.strokeStyle=r,e.lineWidth=Math.max(2.5,n*.022),e.lineJoin=`round`,c(),e.stroke();for(let r of[1,-1]){let[o,s,c]=t(.24),l=-Math.sin(c)*r,u=Math.cos(c)*r,d=bg(.24)*n,f=o+l*d,p=s+u*d,m=Math.cos(c),h=Math.sin(c);e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(f+l*n*.16+m*n*.02,p+u*n*.16+h*n*.02,f+l*n*.1+m*n*.14,p+u*n*.1+h*n*.14),e.quadraticCurveTo(f+l*n*.03+m*n*.08,p+u*n*.03+h*n*.08,f+m*n*.07,p+h*n*.07),e.fillStyle=i,e.fill(),e.strokeStyle=a,e.lineWidth=Math.max(2,n*.014),e.stroke()}let[l,u,d]=t(1),f=Math.cos(d),p=Math.sin(d),m=-p,h=f;e.beginPath(),e.moveTo(l,u);for(let t of[1,-1])e.moveTo(l,u),e.bezierCurveTo(l+f*n*.12+m*t*n*.03,u+p*n*.12+h*t*n*.03,l+f*n*.3+m*t*n*.16,u+p*n*.3+h*t*n*.16,l+f*n*.36+m*t*n*.2,u+p*n*.36+h*t*n*.2),e.quadraticCurveTo(l+f*n*.22+m*t*n*.05,u+p*n*.22+h*t*n*.05,l+f*n*.16,u+p*n*.16);e.strokeStyle=a,e.lineWidth=Math.max(2,n*.016),e.stroke();let[g,_,v]=t(.08);e.fillStyle=r;for(let t of[1,-1])e.beginPath(),e.arc(g-Math.sin(v)*t*n*.045,_+Math.cos(v)*t*n*.045,n*.012,0,Math.PI*2),e.fill();let[y,b]=t(.14);e.fillStyle=a,e.beginPath(),e.arc(y,b,n*.035,0,Math.PI*2),e.fill()}function Sg(e,t,n,r,i,a){e.strokeStyle=gg,e.lineWidth=3,e.beginPath(),e.moveTo(t+2,n+a),e.lineTo(t+2,n+2),e.lineTo(t+a,n+2),e.moveTo(t+r-a,n+2),e.lineTo(t+r-2,n+2),e.lineTo(t+r-2,n+a),e.moveTo(t+2,n+i-a),e.lineTo(t+2,n+i-2),e.lineTo(t+a,n+i-2),e.moveTo(t+r-a,n+i-2),e.lineTo(t+r-2,n+i-2),e.lineTo(t+r-2,n+i-a),e.stroke()}function Cg(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),a%3==2?(e.fillStyle=gg,e.beginPath(),e.arc(t+r*.5,n+r*.5,r*.28,0,Math.PI*2),e.fill(),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(t+r*.6,n+r*.43,r*.24,0,Math.PI*2),e.fill()):yg(e,t+r*.5,n+r*.5,r*.36,mg,hg),e.globalCompositeOperation=`lighter`,e.fillStyle=hg,e.fillRect(t+r*.18,n+r*1,r*.64,4);let o=r*.5,s=o*1.25,c=3+a%2,l=n+r*1.12,u=s*.32;e.strokeStyle=mg,e.fillStyle=mg;for(let n=0;n<c;n++)vg(e,a*11+n,t+r*.2,l+n*(s+u),o,s,r*.07);let d=_g[(a*3+1)%_g.length];e.save(),e.translate(t+r*.88,n+i*.97),e.rotate(-Math.PI/2),il(e,eu,d,0,0,{size:r*.115,fill:gg,tracking:160,hint:!1}),e.restore();let f=n+i-r*.42;e.fillStyle=hg,e.fillRect(t+r*.16,f,r*.5,r*.06),e.strokeStyle=mg,e.lineWidth=r*.04;for(let n=0;n<3;n++){let i=t+r*(.22+n*.16),a=f+r*.2;e.beginPath(),e.moveTo(i,a-r*.06),e.lineTo(i+r*.06,a),e.lineTo(i,a+r*.06),e.stroke()}Sg(e,t,n,r,i,r*.12),e.restore()}function wg(e,t,n,r,i,a){let o=gt(pt(16827,a));e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`,e.fillStyle=hg,e.fillRect(t+4,n,3,i),e.fillRect(t+r-7,n,3,i);let s=i/8;for(let i=0;i<8;i++){let c=n+i*s;if((i+a)%4==3){let n=t+r*.5,i=c+s*.5,a=r*.26;e.fillStyle=hg,e.beginPath(),e.moveTo(n,i-a),e.lineTo(n+a,i),e.lineTo(n,i+a),e.lineTo(n-a,i),e.closePath(),e.fill(),e.fillStyle=gg,e.beginPath(),e.arc(n,i,a*.28,0,Math.PI*2),e.fill()}else e.strokeStyle=mg,e.fillStyle=mg,vg(e,400+a*17+i*3+o.int(3),t+r*.2,c+s*.12,r*.6,s*.72,r*.085);e.fillStyle=gg,e.fillRect(t+r*.42,c+s-3,r*.16,3)}e.restore()}function Tg(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`,e.fillStyle=hg,e.fillRect(t,n+6,r,3),e.fillRect(t,n+i-9,r,3);let o={size:i*.5,fill:mg,tracking:60,hint:!1},s=[],c=0;for(let e=0;c<r*.8&&e<6;e++){let t=_g[(a*5+e*3+2)%_g.length],n=tl(wl,t,o)+i*.9;if(c+n>r)break;s.push(t),c+=n}let l=(r-c)/Math.max(1,s.length),u=t+l*.5;for(let t of s)yg(e,u+i*.3,n+i*.5,i*.28,gg,hg),e.globalCompositeOperation=`lighter`,il(e,wl,t,u+i*.65,n+i*.5,{...o,baseline:`middle`}),u+=tl(wl,t,o)+i*.9+l;e.restore()}function Eg(e,t,n,r,i,a){let o=gt(pt(39550,a));e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`,yg(e,t+i*.14,n+i*.15,i*.1,mg,hg),e.globalCompositeOperation=`lighter`,il(e,wl,_g[(a*7+2)%_g.length],t+i*.28,n+i*.2,{size:i*.15,fill:gg,tracking:40,hint:!1}),il(e,eu,`${String(10+o.int(89))}-${String(100+o.int(899))}`,t+r-i*.08,n+i*.19,{size:i*.075,fill:hg,align:`right`,tracking:120,hint:!1}),e.fillStyle=mg,e.fillRect(t+i*.06,n+i*.29,r-i*.12,3),e.fillStyle=hg,e.fillRect(t+i*.06,n+i*.29,r*.22,5);let s=n+i*.36,c=i*.56,l=a%3;if(l===0){xg(e,e=>[t+r*.08+e*r*.36,s+c*.5+Math.sin(e*4.5)*c*.1,Math.atan2(Math.cos(e*4.5)*c*.45,r*.36)],r*.36,mg,`rgba(255,0,0,0.22)`,hg);for(let n=0;n<7;n++){let i=c*(.25+.7*o.float());e.fillStyle=n===4?hg:mg,e.fillRect(t+r*.58+n*r*.052,s+c-i,r*.032,i)}}else if(l===1){e.strokeStyle=mg,e.fillStyle=mg;for(let n=0;n<2;n++)vg(e,200+a*5+n,t+i*.1+n*c*.72,s,c*.55,c*.9,c*.065);e.strokeStyle=hg,e.lineWidth=4,e.beginPath();let n=t+r*.5,l=t+r-i*.08,u=s+c*.45;for(let t=0;t<=64;t++){let r=n+(l-n)*(t/64),i=t/64*Math.PI*6,o=u+Math.sin(i)*c*.18*(.4+.6*Math.sin(i*.37+a))+Math.sin(i*3.1)*c*.05;t===0?e.moveTo(r,o):e.lineTo(r,o)}e.stroke(),il(e,eu,`${(o.float()*99).toFixed(1)}%`,l,s+c*.98,{size:c*.22,fill:mg,align:`right`,hint:!1})}else{il(e,wl,String(10+o.int(89)),t+i*.08,s+c*.9,{size:c*.95,fill:mg,hint:!1});let n=t+r*.74,l=s+c*.5,u=c*.42;e.strokeStyle=mg,e.lineWidth=4,e.beginPath(),e.arc(n,l,u,0,Math.PI*2),e.stroke(),e.strokeStyle=hg,e.lineWidth=10,e.beginPath(),e.arc(n,l,u-10,-Math.PI/2,-Math.PI/2+Math.PI*2*(.3+.6*o.float())),e.stroke(),il(e,eu,_g[(a+5)%_g.length],t+r*.5,s+c*1.02,{size:c*.12,fill:gg,tracking:140,hint:!1})}Sg(e,t,n,r,i,i*.12),e.restore()}function e_(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.globalCompositeOperation=`lighter`;let o=t+r*.5,s=n+i*.5,c=r*.47;e.strokeStyle=mg,e.lineWidth=4,e.beginPath(),e.arc(o,s,c,0,Math.PI*2),e.stroke(),e.strokeStyle=hg,e.lineWidth=3,e.setLineDash([10,8]),e.beginPath(),e.arc(o,s,c*.9,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle=gg,e.fillStyle=gg;for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.save(),e.translate(o+Math.cos(n)*c*.8,s+Math.sin(n)*c*.8),e.rotate(n+Math.PI/2),vg(e,700+a*31+t,-r*.018,-r*.03,r*.036,r*.06,2),e.restore()}yg(e,o,s,r*.13,gg,mg),e.globalCompositeOperation=`lighter`;let l=c*.52,u=c*1.05,d=e=>t=>{let n=e-u/l*t;return[o+Math.cos(n)*l,s+Math.sin(n)*l,n-Math.PI/2]};a===0?(xg(e,d(.3),u*.95,mg,`rgba(255,0,0,0.25)`,hg),xg(e,d(.3+Math.PI),u*.95,gg,`rgba(0,0,255,0.2)`,hg)):xg(e,d(1.2),u*1.5,mg,`rgba(255,0,0,0.25)`,hg),e.restore()}function t_(){let e=new OffscreenCanvas(sg,cg),t=e.getContext(`2d`);t.fillStyle=`black`,t.fillRect(0,0,sg,cg),t.globalCompositeOperation=`lighter`;let n=[Cg,Eg,null,Tg,wg,e_];for(let e=0;e<n.length;e++){let r=n[e];if(r)for(let n=0;n<ug[e];n++){let[i,a]=fg(e,n),[o,s]=lg[e];r(t,i,a,o,s,n),t.globalCompositeOperation=`lighter`}}return e}var n_=.4,r_=4.4,i_=()=>`fn dimsOf(kind: u32) -> vec3f {
  var d = array<vec3f, ${Eh.length}>(${Eh.map(e=>`vec3f(${e.join(`, `)})`).join(`, `)});
  return d[min(kind, ${Eh.length-1}u)];
}`,a_=`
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
`,o_=`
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
`,s_=`
${o_}
${a_}
const J = 36u;
const U_MAX = ${gm};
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
  let life = ${(r_*.55).toFixed(3)} + ${(r_*.45).toFixed(3)} * h21(vec2f(fm, fk));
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
`,c_=`
${o_}
${a_}
${i_()}
const ATLAS = ${sg}.0;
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
`,l_=`
${o_}
${a_}
${i_()}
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
`,u_=[[.36,-.04],[.36,.012],[.335,.024],[.27,.028],[.215,.022],[.13,.026],[0,.028]],d_=20*(u_.length-1)*6,f_=`
${a_}
${v}
const SEG = 20u;
const NP = ${u_.length}u;
fn profAt(i: u32) -> vec2f {
  var d = array<vec2f, ${u_.length}>(${u_.map(e=>`vec2f(${e[0]}, ${e[1]})`).join(`, `)});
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
`,p_=`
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
`,m_=2.4,h_=2,g_=24,__=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function v_(e){let t=e.map(__),n=Math.max(t[0],t[1],t[2],1e-4);return[t[0]/n*.92+.08,t[1]/n*.92+.08,t[2]/n*.92+.08]}function y_(t,r,a,o={}){let s=performance.now(),c=t.device,l=o.maxKoi??16,u=o.maxSigns??160,d=o.minHeight??9,f=o.signSpacing??16,p=o.obstacles??[],m=a,h=!0,g=!0,_=!0,v=pm(),y=c.createBuffer({label:`holo-koi-vb`,size:v.vertices.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});c.queue.writeBuffer(y,0,v.vertices);let b=c.createBuffer({label:`holo-koi-ib`,size:v.indices.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});c.queue.writeBuffer(b,0,v.indices);let x=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,S=new Float32Array(l*36*12),C=c.createBuffer({label:`holo-joints`,size:S.byteLength,usage:x}),w=new Float32Array(l*16),T=c.createBuffer({label:`holo-koi`,size:w.byteLength,usage:x}),E=new Float32Array(l*16*4),D=c.createBuffer({label:`holo-koi-trail`,size:E.byteLength,usage:x}),O=new Float32Array(u*16),k=c.createBuffer({label:`holo-signs`,size:O.byteLength,usage:x}),A=new Float32Array(40),j=c.createBuffer({label:`holo-uniforms`,size:A.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),M=new Float32Array(132),N=c.createBuffer({label:`holo-clear`,size:M.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),P=Math.floor(Math.log2(Math.max(sg,cg)))+1,F=c.createTexture({label:`holo-atlas`,size:[sg,cg],format:`rgba8unorm`,mipLevelCount:P,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),I=performance.now();c.queue.copyExternalImageToTexture({source:t_()},{texture:F},[sg,cg]);let L=performance.now()-I;{let e=c.createShaderModule({label:`holo-atlas-mips`,code:p_}),t=c.createRenderPipeline({label:`holo-atlas-mips`,layout:`auto`,vertex:{module:e,entryPoint:`vsMip`},fragment:{module:e,entryPoint:`fsMip`,targets:[{format:`rgba8unorm`}]},primitive:{topology:`triangle-list`}}),n=c.createSampler({magFilter:`linear`,minFilter:`linear`}),r=c.createCommandEncoder({label:`holo-atlas-mips`});for(let e=1;e<P;e++){let i=c.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:F.createView({baseMipLevel:e-1,mipLevelCount:1})},{binding:1,resource:n}]}),a=r.beginRenderPass({colorAttachments:[{view:F.createView({baseMipLevel:e,mipLevelCount:1}),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}]});a.setPipeline(t),a.setBindGroup(0,i),a.draw(3),a.end()}c.queue.submit([r.finish()])}let R=Math.max(8,Math.round(r.size/h_)),z=new Uint8Array(R*R*2),B=c.createTexture({label:`holo-plaza-mask`,size:[R,R],format:`rg8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),ee=0,te=-1,ne=!0,re=c.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:8}),ie=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,V=c.createBindGroupLayout({label:`holo`,entries:[{binding:0,visibility:ie,buffer:{type:`uniform`}},{binding:1,visibility:ie,buffer:{type:`read-only-storage`}},{binding:2,visibility:ie,buffer:{type:`read-only-storage`}},{binding:3,visibility:ie,buffer:{type:`read-only-storage`}},{binding:4,visibility:ie,texture:{sampleType:`float`}},{binding:5,visibility:ie,sampler:{type:`filtering`}},{binding:6,visibility:ie,texture:{sampleType:`float`}},{binding:7,visibility:ie,buffer:{type:`read-only-storage`}},{binding:8,visibility:ie,buffer:{type:`uniform`}}]}),H=c.createBindGroup({label:`holo`,layout:V,entries:[{binding:0,resource:{buffer:j}},{binding:1,resource:{buffer:C}},{binding:2,resource:{buffer:T}},{binding:3,resource:{buffer:k}},{binding:4,resource:F.createView()},{binding:5,resource:re},{binding:6,resource:B.createView()},{binding:7,resource:{buffer:D}},{binding:8,resource:{buffer:N}}]}),ae=c.createPipelineLayout({bindGroupLayouts:[t.layouts.frame,V,t.layouts.depth]}),oe=c.createPipelineLayout({bindGroupLayouts:[t.layouts.frame,V]}),se={format:t.formats.hdr,blend:{color:{srcFactor:`one`,dstFactor:`one`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}}},ce={format:t.formats.hdr,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}}},le=e=>({format:t.formats.depth,depthWriteEnabled:!1,depthCompare:e}),ue=c.createShaderModule({label:`holo-koi`,code:s_}),de=c.createShaderModule({label:`holo-signs`,code:c_}),fe=c.createShaderModule({label:`holo-beams`,code:l_}),pe=c.createShaderModule({label:`holo-projectors`,code:f_}),me={arrayStride:48,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x2`},{shaderLocation:3,offset:32,format:`float32x4`}]},he=[],ge=(e,t,n,r,i,a,o=[],s=se)=>{let l=c.createRenderPipelineAsync({label:e,layout:ae,vertex:{module:t,entryPoint:n,buffers:o},fragment:{module:t,entryPoint:r,targets:[s]},primitive:{topology:`triangle-list`,cullMode:a},depthStencil:le(i)});return he.push(l),l},_e={koi:ge(`holo-koi`,ue,`vsKoi`,`fsKoi`,`greater`,`none`,[me],ce),koiMirror:ge(`holo-koi-mirror`,ue,`vsKoiMirror`,`fsKoiMirror`,`always`,`none`,[me]),koiGlow:ge(`holo-koi-glow`,ue,`vsKoiGlow`,`fsKoiGlow`,`always`,`front`),motes:ge(`holo-koi-motes`,ue,`vsMote`,`fsMote`,`greater`,`none`),sign:ge(`holo-signs`,de,`vsSign`,`fsSign`,`greater`,`none`),signMirror:ge(`holo-signs-mirror`,de,`vsSignMirror`,`fsSignMirror`,`always`,`none`),beam:ge(`holo-beams`,fe,`vsBeam`,`fsBeam`,`greater`,`none`),pool:ge(`holo-pools`,fe,`vsPoolSign`,`fsPool`,`always`,`front`)},ve=c.createRenderPipelineAsync({label:`holo-projectors`,layout:oe,vertex:{module:pe,entryPoint:`vsProj`},fragment:{module:pe,entryPoint:`fsProj`,targets:t.formats.gbuffer.map(e=>({format:e}))},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:t.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}});he.push(ve);let ye=null,be=null;Promise.all(he).then(async()=>{let e=Object.keys(_e),t=await Promise.all(e.map(e=>_e[e])),n={};e.forEach((e,r)=>{n[e]=t[r]}),ye=n,be=await ve}).catch(e=>console.error(`holo: pipeline creation failed:`,e));let xe={seed:r.seed,size:r.size,height:r.height,masks:r.masks},Se=[],Ce=new Float32Array,we=new Float32Array,Te=()=>{Se=ig(xe,{spacing:f,obstacles:p}),Ce=new Float32Array(Se.length*4),Se.forEach((e,t)=>Ce.set(pg(e.kind,e.variant),t*4)),we=new Float32Array(Se.length).fill(-1e9)};Te();let Ee=new Map,et=[],tt=[],nt={team:-1,margin:0},rt=0,it={koi:0,koiPlanned:0,signSites:Se.length,signs:0,signsBooting:0,cpuMs:0,planMs:0,koiTriangles:v.triangleCount,buildMs:0,atlasMs:0},at=0,ot=0,st=new Float32Array(l*8),ct=new Float32Array(16),lt=new Float32Array(16),ut=new Float32Array(16),dt=new Float32Array(24),ft=[0,0,0],pt={cx:0,cz:0,k:1,fit:1};function mt(){if(!m||!ne&&te===m.tick&&ee===0)return;let e=ne?R:Math.min(g_,R-ee),t=ne?0:ee,n=r.size*.5;for(let r=t;r<t+e;r++){let e=-n+(r+.5)*h_;for(let t=0;t<R;t++){sh(m,-n+(t+.5)*h_,e,nt);let i=nt.margin/1.5,a=i<0?0:i>1?1:i,o=(r*R+t)*2;z[o]=Math.round(a*255),z[o+1]=nt.team===1?255:0}}c.queue.writeTexture({texture:B,origin:[0,t]},z,{offset:t*R*2,bytesPerRow:R*2},[R,e]),ne?(ne=!1,ee=0,te=m.tick):(ee+=e)>=R&&(ee=0,te=m.tick)}function ht(t){if(at=0,et.length=0,it.planMs=0,!m||!h){Ee.clear();return}let n=m.sources;for(let i=0;i<255;i++){let a=i*8,o=n[a+5];for(let s=0;s<2;s++){let c=i*2+s,u=n[a+2];if(o===dn.Free||s>=yh(u)){Ee.delete(c);continue}let f=n[a],h=n[a+1],g=n[a+4],_=lh(m,i),v=Ee.get(c);v&&v.x===f&&v.z===h&&v.radius===u&&v.team===g&&v.primary===_||(v={x:f,z:h,radius:u,team:g,primary:_,plan:null,failedAt:-1e9},Ee.set(c,v));let y=ph(m,i);if(y<=0)continue;if(!v.plan&&rt-v.failedAt>90){let e=performance.now();v.plan=bh(xe,m,i,s,{minHeight:d,obstacles:p,primary:_}),it.planMs+=performance.now()-e,v.plan||(v.failedAt=rt)}let b=v.plan;if(!b||(et.push(b),at>=l))continue;let x=Tm(b,t);_h(m,b,pt);let C=pt.k<1?pt:void 0,T=1/pt.k,D=pt.fit??1;for(let t of[0,.5,1]){ah(b,x-t*b.length*T,ft,C);let n=ch(m,ft[0],ft[2],b.team),i=ch(m,ft[0],ft[2]+gh*(ft[1]-e(r.height,ft[0],ft[2])),b.team)+1,a=Math.min(n,i)/2.5;D=Math.min(D,a<0?0:a>1?1:a)}let O=y*D;if(O<=.001)continue;let k=at++;oh(b,t,S,k*36*12,C);let A=+(o===dn.Receding||D<1&&(pt.fit??1)>=1),j=k*16;w[j]=b.length,w[j+1]=O,w[j+2]=b.variant,w[j+3]=b.team,w[j+4]=wm(b,t)%(Math.PI*2e3),w[j+5]=Cm(b,t),w[j+6]=(b.seed>>>8)%4096/4096,w[j+7]=Math.max(1-Math.min(1,O*1.4),A*(1-O)*1.5)*.9,w[j+8]=e(r.height,f,h),w[j+9]=A,w[j+10]=Cm(b,t),w[j+11]=0;let M=b.length,N=b.speed*Cm(b,t),P=n_*M,F=((gm-n_)*M+b.speed*1.4*r_+1)/15;w[j+12]=N,w[j+13]=F,w[j+14]=P,w[j+15]=0;for(let e=0;e<16;e++){ah(b,x-(P+e*F)*T,ft,C);let t=(k*16+e)*4;E[t]=ft[0],E[t+1]=ft[1],E[t+2]=ft[2],E[t+3]=0}let I=(k*36+12)*12;st[k*8]=S[I],st[k*8+1]=S[I+1],st[k*8+2]=S[I+2],st[k*8+3]=O,st[k*8+4]=b.variant,st[k*8+5]=b.length,st[k*8+6]=w[j+8]}}it.koiPlanned=et.length,at>0&&(c.queue.writeBuffer(C,0,S,0,at*36*12),c.queue.writeBuffer(T,0,w,0,at*16),c.queue.writeBuffer(D,0,E,0,at*16*4))}function gt(e){ot=0;let n=0;if(!m||!g){it.signs=0,it.signsBooting=0;return}og(m,tt);let r=!1;if(e){let n=t.canvas.width,a=t.canvas.height;i.lookAt(ct,e.eye,e.target,e.up??[0,1,0]),i.perspectiveReverseZ(lt,e.fovY,n/a,e.near),i.mul(ut,lt,ct),U(dt,ut),r=!0}for(let e=0;e<Se.length;e++){let t=Se[e];sh(m,t.x,t.z,nt);let i=nt.team<0?-1e3:nt.margin;for(let e=0;e<tt.length;e+=3){let n=t.x-tt[e],r=t.z-tt[e+1],a=tt[e+2];if(n*n+r*r<a*a){i=-1e3;break}}let a=we[e];we[e]=i;let o=(i-ag)/m_;if(o<=-.4||ot>=u)continue;if(r){let e=t.x,n=t.y+3,r=t.z,i=!0;for(let t=0;t<6;t++)if(dt[t*4]*e+dt[t*4+1]*n+dt[t*4+2]*r+dt[t*4+3]<-6){i=!1;break}if(!i)continue}o>0&&o<1.6&&n++;let s=ot++*16;O[s]=t.x,O[s+1]=t.y,O[s+2]=t.z,O[s+3]=t.yaw,O[s+4]=t.kind,O[s+5]=t.variant,O[s+6]=t.size,O[s+7]=nt.team<0?0:nt.team,O[s+8]=Math.min(o,30),O[s+9]=+(i<a-1e-4),O[s+10]=(t.seed>>>8)%4096/4096,O[s+11]=0,O[s+12]=Ce[e*4],O[s+13]=Ce[e*4+1],O[s+14]=Ce[e*4+2],O[s+15]=Ce[e*4+3]}it.signs=ot,it.signsBooting=n,ot>0&&c.queue.writeBuffer(k,0,O,0,ot*16)}let _t=v_(n[0]),vt=v_(n[1]??n[0]);return it.buildMs=performance.now()-s,it.atlasMs=L,{hooks:{gbuffer(e,t){ot&&be&&(e.setPipeline(be),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,H),e.draw(d_,ot))},forward(e,t){(at||ot)&&ye&&(e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,H),e.setBindGroup(2,t.depthBindGroup),ot&&(e.setPipeline(ye.pool),e.draw(36,ot),_&&(e.setPipeline(ye.signMirror),e.draw(12,ot)),e.setPipeline(ye.beam),e.draw(120,ot),e.setPipeline(ye.sign),e.draw(12,ot)),at&&(e.setVertexBuffer(0,y),e.setIndexBuffer(b,`uint32`),e.setPipeline(ye.koiGlow),e.draw(36,at),_&&(e.setPipeline(ye.koiMirror),e.drawIndexed(v.indices.length,at)),e.setPipeline(ye.koi),e.drawIndexed(v.indices.length,at*2),e.setPipeline(ye.motes),e.draw(6,at*56)))}},update:function(e){let t=performance.now();rt++,mt(),ht(e.time),gt(e.camera);let n=e.lighting,i=0;if(n){let e=n.keyColor??[n.sunIntensity,n.sunIntensity,n.sunIntensity],t=.2126*e[0]+.7152*e[1]+.0722*e[2];i=Math.min(1,Math.max(0,(t-.3)/2.5))}let a=(o.intensity??1)*(1+.9*i);A[0]=e.time%4096,A[1]=i,A[2]=a,A[3]=e.wetness??.35,A.set(_t,4),A[7]=1,A.set(vt,8),A[11]=1,A[12]=r.size,A[13]=1/h_,A[14]=at,A[15]=ot;let s=n?.fog;A[16]=s?s.density:0,A[17]=s?s.heightFalloff:0,A[18]=s?s.baseHeight:0,A[19]=s?s.maxOpacity:0,A[20]=s?s.startDistance:0,A[21]=0,A[22]=0,A[23]=0,A[24]=1,A[25]=.42,A[26]=.09,A[27]=1,A[28]=1,A[29]=.66,A[30]=.26,A[31]=1,A[32]=1,A[33]=.86,A[34]=.66,A[35]=1,c.queue.writeBuffer(j,0,A);let l=e.clear,u=l?Math.min(32,e.clearCount??Math.floor(l.length/3),Math.floor(l.length/3)):0,d=e.clearSoft??3;M[0]=u,M[1]=d,M[2]=0,M[3]=0;for(let e=0;e<u;e++)M[4+e*4]=l[e*3],M[5+e*4]=l[e*3+1],M[6+e*4]=l[e*3+2],M[7+e*4]=d;c.queue.writeBuffer(N,0,M,0,4+Math.max(u,1)*4),it.koi=at,it.cpuMs=performance.now()-t},stats:it,get koi(){return et},writeLights(e){let t=0;for(let n=0;n<at&&e.count<e.capacity;n++){let r=st[n*8+3];if(r<=.05)continue;st[n*8+6];let i=st[n*8+1],a=st[n*8+5],s=e.count++*8,c=st[n*8+4]>.5?[1,.86,.66]:[1,.62,.22],l=.025*a*a*r*(o.intensity??1);e.data[s]=st[n*8],e.data[s+1]=i,e.data[s+2]=st[n*8+2],e.data[s+3]=Math.min(.6*a+3,10),e.data[s+4]=c[0]*l,e.data[s+5]=c[1]*l,e.data[s+6]=c[2]*l,e.data[s+7]=0,t++}return t},setConversion(e){m=e,Ee.clear(),ne=!0,we.fill(-1e9)},setObstacles(e){p=e,Ee.clear(),Te(),it.signSites=Se.length},setEnabled(e,t){e===`koi`?h=t:e===`signs`?g=t:_=t},dispose(){N.destroy(),y.destroy(),b.destroy(),C.destroy(),T.destroy(),D.destroy(),k.destroy(),j.destroy(),F.destroy(),B.destroy()}}}var b_=3.141592653589793,x_=6.283185307179586,S_=1.5707963267948966;function C_(e){let t=Math.floor(e/x_+.5);(e-=t*x_)>S_?e=b_-e:e<-1.5707963267948966&&(e=-3.141592653589793-e);let n=e*e;return e*(1+n*(-1/6+n*(1/120+n*(-1/5040+n*(1/362880+n*(-1/39916800+n*(1/6227020800+-1/1307674368e3*n)))))))}function w_(e){return C_(e+S_)}var T_=1.4142135623730951,E_=4;function e1(e,t,n){let r=Math.round(e/t);if(r<1||n.length<r*r)throw Error(`SimMap: walkable grid smaller than size / cellSize squared`);let i=r*r,a=new Uint8Array(i);for(let e=0;e<i;e++)a[e]=+!n[e];let o=new Float32Array(i),s=Math.ceil(E_/t);for(let e=0;e<r;e++)for(let n=0;n<r;n++){let i=e*r+n;if(a[i]){o[i]=0;continue}let s=Math.min(n+.5,r-n-.5,e+.5,r-e-.5)*t;s>E_&&(s=E_),o[i]=s}for(let e=0;e<r;e++)for(let n=0;n<r;n++){if(!a[e*r+n])continue;let i=!1;for(let t=-1;t<=1&&!i;t++)for(let o=-1;o<=1;o++){let s=n+o,c=e+t;if(s>=0&&c>=0&&s<r&&c<r&&!a[c*r+s]){i=!0;break}}if(!i)continue;let c=Math.max(0,e-s),l=Math.min(r-1,e+s),u=Math.max(0,n-s),d=Math.min(r-1,n+s);for(let i=c;i<=l;i++){let s=Math.max(Math.abs(i-e)-.5,0);for(let e=u;e<=d;e++){let c=i*r+e;if(a[c])continue;let l=Math.max(Math.abs(e-n)-.5,0),u=Math.sqrt(l*l+s*s)*t;u<o[c]&&(o[c]=u)}}}return{res:r,cs:t,invCs:1/t,half:e*.5,blocked:a,clearance:o,layers:[]}}var t1=.3;function n1(e,t){for(let n=0;n<e.layers.length;n++)if(e.layers[n].radius===t)return e.layers[n];let{res:n}=e,r=n*n,i=2*t+t1,a=new Uint8Array(r);for(let t=0;t<r;t++)a[t]=+!e.blocked[t];if(e.cs<i){let t=new Uint8Array(r);for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[o*n+r-1]&&a[o*n+r])){o++;continue}let s=o;for(;s<n&&a[s*n+r-1]&&a[s*n+r];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[e*n+r-1]=1,t[e*n+r]=1;o=s}for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[(r-1)*n+o]&&a[r*n+o])){o++;continue}let s=o;for(;s<n&&a[(r-1)*n+s]&&a[r*n+s];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[(r-1)*n+e]=1,t[r*n+e]=1;o=s}for(let e=0;e<r;e++)t[e]&&(a[e]=0)}let o=e1(n*e.cs,e.cs,a),s=new Uint8Array(r),c=new Int32Array(r).fill(-1),l=new Int32Array(r),u=0;for(let e=0;e<r;e++)!o.blocked[e]&&o.clearance[e]>=t-1e-6&&(s[e]=1,c[e]=e,l[u++]=e);for(let e=0;e<u;e++){let t=l[e],r=t%n,i=(t-r)/n;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let o=r+a,s=i+e;if(o<0||s<0||o>=n||s>=n)continue;let d=s*n+o;c[d]<0&&(c[d]=c[t],l[u++]=d)}}let d={grid:o,radius:t,rCheck:t*.9,nav:s,nearest:c,fields:[],maxFields:24};return e.layers.push(d),d}function r1(e,t,n){let r=Math.floor((t+e.half)*e.invCs),i=Math.floor((n+e.half)*e.invCs),a=e.res-1;return r<0?r=0:r>a&&(r=a),i<0?i=0:i>a&&(i=a),i*e.res+r}function i1(e,t){return-e.half+(t%e.res+.5)*e.cs}function a1(e,t){return-e.half+(Math.floor(t/e.res)+.5)*e.cs}function o1(e,t,n,r){let i=Math.floor((t[r]+e.half)*e.invCs),a=Math.floor((n[r]+e.half)*e.invCs),o=e.res-1;return i<0?i=0:i>o&&(i=o),a<0?a=0:a>o&&(a=o),a*e.res+i}var s1=new Float64Array(5);function c1(e,t,n,r,i,a){return s1[0]=t,s1[1]=n,s1[2]=r,s1[3]=i,s1[4]=a,l1(e)}function l1(e){let t=s1[0],n=s1[1],r=s1[2],i=s1[3],a=s1[4],o=e.invCs,s=e.half,c=e.res,l=e.blocked,u=e.clearance,d=(t+s)*o,f=(n+s)*o,p=(r+s)*o,m=(i+s)*o,h=Math.floor(d),g=Math.floor(f),_=Math.floor(p),v=Math.floor(m),y=p-d,b=m-f,x=y>0?1:-1,S=b>0?1:-1,C=y>0?y:-y,w=b>0?b:-b,T=C>1e-12?1/C:1/0,E=w>1e-12?1/w:1/0,D=C>1e-12?(x>0?h+1-d:d-h)*T:1/0,O=w>1e-12?(S>0?g+1-f:f-g)*E:1/0,k=a+.7072*e.cs,A=a*o,j=A*A,M=Math.floor(A)+1,N=y*y+b*b,P=N>1e-18?1/N:0,F=(_>h?_-h:h-_)+(v>g?v-g:g-v);for(;;){if(h<0||g<0||h>=c||g>=c)return!1;let e=g*c+h;if(l[e])return!1;if(u[e]<k)for(let e=g-M;e<=g+M;e++)for(let t=h-M;t<=h+M;t++){if(t>=0&&e>=0&&t<c&&e<c&&!l[e*c+t])continue;let n=t-d;n<0&&(n=d-t-1)<0&&(n=0);let r=e-f;if(r<0&&(r=f-e-1)<0&&(r=0),n*n+r*r<j||((n=t-p)<0&&(n=p-t-1)<0&&(n=0),(r=e-m)<0&&(r=m-e-1)<0&&(r=0),n*n+r*r<j))return!1;for(let n=0;n<4;n++){let r=t+(n&1),i=e+(n>>1),a=((r-d)*y+(i-f)*b)*P;a<0?a=0:a>1&&(a=1);let o=d+y*a-r,s=f+b*a-i;if(o*o+s*s<j)return!1}}if(F<=0)return!0;F--,D<O?(h+=x,D+=T):(g+=S,O+=E)}}function u1(e,t,n){let r=e.g[t],i=e.g[n];return r<i||r===i&&t<n}function d1(e,t){let n=e.heap,r=e.heapPos,i=n[t];for(;t>0;){let a=t-1>>1,o=n[a];if(!u1(e,i,o))break;n[t]=o,r[o]=t,t=a}n[t]=i,r[i]=t}function f1(e,t){let n=e.heap,r=e.heapPos,i=e.heapSize,a=n[t];for(;;){let o=t*2+1;if(o>=i)break;o+1<i&&u1(e,n[o+1],n[o])&&o++;let s=n[o];if(!u1(e,s,a))break;n[t]=s,r[s]=t,t=o}n[t]=a,r[a]=t}var p1=[1,-1,0,0,1,-1,1,-1],m1=[0,0,1,-1,1,1,-1,-1];function h1(e,t){let n=e.grid,r=n.res,i=e.nav,a=t.g,o=t.parent,s=t.state,c=t.heap,l=c[0];t.heapSize--,t.heapSize>0&&(c[0]=c[t.heapSize],t.heapPos[c[0]]=0,f1(t,0));let u=l%r,d=(l-u)/r;if(l!==t.goalCell){let t=o[l];if(!c1(n,i1(n,l),a1(n,l),i1(n,t),a1(n,t),e.rCheck)){let e=1/0,t=-1;for(let n=0;n<8;n++){let o=u+p1[n],c=d+m1[n];if(o<0||c<0||o>=r||c>=r)continue;let l=c*r+o;if(s[l]!==2||n>=4&&(!i[d*r+o]||!i[c*r+u]))continue;let f=a[l]+(n<4?1:T_);f<e&&(e=f,t=l)}t>=0&&(o[l]=t,a[l]=e)}}s[l]=2,a[l]>t.frontier&&(t.frontier=a[l]);let f=o[l],p=f%r,m=(f-p)/r,h=a[f];for(let e=0;e<8;e++){let n=u+p1[e],l=d+m1[e];if(n<0||l<0||n>=r||l>=r)continue;let g=l*r+n;if(!i[g]||s[g]===2||e>=4&&(!i[d*r+n]||!i[l*r+u]))continue;let _=n-p,v=l-m,y=h+Math.sqrt(_*_+v*v);s[g]===0?(a[g]=y,o[g]=f,s[g]=1,c[t.heapSize]=g,t.heapPos[g]=t.heapSize,t.heapSize++,d1(t,t.heapSize-1)):y<a[g]&&(a[g]=y,o[g]=f,d1(t,t.heapPos[g]))}}function g1(e,t,n){if(t.state[n]===2)return!0;for(;t.heapSize>0&&t.state[n]!==2;)h1(e,t);if(t.state[n]!==2)return!1;let r=t.g[n]+6;for(;t.heapSize>0&&t.g[t.heap[0]]<=r;)h1(e,t);return!0}function _1(e,t,n){var r;let i=e.fields,a=-1,o=n,s;for(let e=0;e<i.length;e++){let r=i[e];if(r.goalCell===t)return r.lastUsed=n,r;r.lastUsed<o&&(o=r.lastUsed,a=e)}return i.length<e.maxFields||a<0?(s=(r=e.nav.length,{goalCell:-1,lastUsed:-1,g:new Float32Array(r),parent:new Int32Array(r),state:new Uint8Array(r),heap:new Int32Array(r),heapPos:new Int32Array(r),heapSize:0,frontier:0}),i.push(s)):(s=i[a]).state.fill(0),s.goalCell=t,s.lastUsed=n,s.heapSize=0,s.frontier=0,s.g[t]=0,s.parent[t]=t,s.state[t]=1,s.heap[0]=t,s.heapPos[t]=0,s.heapSize=1,s}var v1=48,y1=1e-5,b1=new Float64Array(v1),x1=new Float64Array(v1),S1=new Float64Array(v1),C1=new Float64Array(v1),w1=new Float64Array(v1),T1=new Float64Array(v1),E1=new Float64Array(v1),e0=new Float64Array(v1),t0=0,n0=0,r0=new Float64Array(2),i0=new Float64Array(10);function a0(){n0=t0=0}function o0(){if(t0>=v1)return;let e=i0[0],t=i0[1],n=i0[2];b1[t0]=e*n,x1[t0]=t*n,S1[t0]=t,C1[t0]=-e,t0++,n0=t0}function s0(e,t){if(t0>=v1)return;let n=i0[0],r=i0[1],i=i0[2],a=i0[3],o=i0[4],s=i0[5],c=i0[6],l=i0[7],u=i0[8],d=i-o,f=a-s,p=n*n+r*r,m=c*c,h,g,_,v;if(p>m){let e=d-l*n,t=f-l*r,i=e*e+t*t,a=e*n+t*r;if(a<0&&a*a>m*i){let n=Math.sqrt(i),r=e/n,a=t/n;h=a,g=-r;let o=c*l-n;_=o*r,v=o*a}else{let i=Math.sqrt(p-m);n*t-r*e>0?(h=(n*i-r*c)/p,g=(n*c+r*i)/p):(h=-(n*i+r*c)/p,g=-(-n*c+r*i)/p);let a=d*h+f*g;_=a*h-d,v=a*g-f}}else{p<1e-12&&(n=t>0?.001:-.001,r=.001,p=n*n+r*r);let i=d-e*n,a=f-e*r,o=Math.sqrt(i*i+a*a);o<1e-9&&(o=1e-9);let s=i/o,l=a/o;h=l,g=-s;let u=c*e-o;_=u*s,v=u*l}b1[t0]=i+u*_,x1[t0]=a+u*v,S1[t0]=h,C1[t0]=g,t0++}var c0=new Float64Array(3);function l0(e,t,n,r,i,a){let o=c0[0],s=c0[1],c=c0[2],l=e[i],u=t[i],d=n[i],f=r[i],p=l*d+u*f,m=p*p+o*o-(l*l+u*u);if(m<0)return!1;let h=Math.sqrt(m),g=-p-h,_=-p+h,v;for(let a=0;a<i;a++){let i=d*r[a]-f*n[a],o=n[a]*(u-t[a])-r[a]*(l-e[a]);if(i<=y1&&i>=-1e-5){if(o<0)return!1;continue}let s=o/i;if(i>=0?s<_&&(_=s):s>g&&(g=s),g>_)return!1}return a?v=s*d+c*f>0?_:g:(v=d*(s-l)+f*(c-u))<g?v=g:v>_&&(v=_),r0[0]=l+v*d,r0[1]=u+v*f,!0}function u0(e,t,n,r,i,a){let o=c0[0],s=c0[1],c=c0[2];if(a)r0[0]=s*o,r0[1]=c*o;else{let e=s*s+c*c;if(e>o*o){let t=o/Math.sqrt(e);r0[0]=s*t,r0[1]=c*t}else r0[0]=s,r0[1]=c}for(let o=0;o<i;o++)if(n[o]*(t[o]-r0[1])-r[o]*(e[o]-r0[0])>0){let i=r0[0],s=r0[1];if(!l0(e,t,n,r,o,a))return r0[0]=i,r0[1]=s,o}return i}function d0(e){let t=0;for(let n=e;n<t0;n++)if(S1[n]*(x1[n]-r0[1])-C1[n]*(b1[n]-r0[0])>t){let e=0;for(let t=0;t<n0;t++)w1[e]=b1[t],T1[e]=x1[t],E1[e]=S1[t],e0[e]=C1[t],e++;for(let t=n0;t<n;t++){let r=S1[n]*C1[t]-C1[n]*S1[t];if(r<=y1&&r>=-1e-5){if(S1[n]*S1[t]+C1[n]*C1[t]>0)continue;w1[e]=.5*(b1[n]+b1[t]),T1[e]=.5*(x1[n]+x1[t])}else{let i=(S1[t]*(x1[n]-x1[t])-C1[t]*(b1[n]-b1[t]))/r;w1[e]=b1[n]+i*S1[n],T1[e]=x1[n]+i*C1[n]}let i=S1[t]-S1[n],a=C1[t]-C1[n],o=Math.sqrt(i*i+a*a);o>1e-12&&(i/=o,a/=o),E1[e]=i,e0[e]=a,e++}let r=r0[0],i=r0[1];c0[1]=-C1[n],c0[2]=S1[n],u0(w1,T1,E1,e0,e,!0)<e&&(r0[0]=r,r0[1]=i),t=S1[n]*(x1[n]-r0[1])-C1[n]*(b1[n]-r0[0])}}function f0(){let e=i0[0],t=i0[1];c0[0]=i0[2],c0[1]=e,c0[2]=t;let n=u0(b1,x1,S1,C1,t0,!1);n<t0&&d0(n)}var p0={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5},J={None:0,Move:1,AttackMove:2,AttackTarget:3,Stop:4,Hold:5,Patrol:6,Spawn:7},m0={Spawn:1,OrderAck:2,AttackStart:3,Shot:4,Hit:5,Death:6},h0={Hitscan:0,Projectile:1},g0={Ground:0,Air:1},_0={Ground:1,Air:2,Both:3},v0={Rush:0},y0=[{name:`rush`,radius:.45,layer:g0.Ground,speed:5.6,accel:1/0,turnRate:30,hp:45,shield:0,armor:0,pushable:!0,immobile:!1,weapon:{range:9,cooldown:.6,damagePoint:.05,backswing:.2,damage:6,delivery:h0.Hitscan,projectileSpeed:0,splashRadius:0,splashFalloff:0,splashFriendly:!1,acquireBonus:2,aimCos:-1,targets:_0.Both},abilities:[]}],b0=60,x0=t,S0=12,C0=2,w0=4.5,T0=10,E0=.7,ev=.35,tv=.5,nv=.2,rv=.5,iv=.3,av=.02,ov=.14,sv=.01,cv=6,lv=24,uv=360,dv=1800,fv=4,pv=0,mv=1,hv=2,gv=0,_v=1,vv=2,yv=3,bv=4,xv=5,Sv=6,Cv=7,wv=8,Tv=30,Ev=4,ey=0,ty=1,ny=2,ry=6,iy=.002,ay=0,oy=1,sy=2,cy=0,ly=1,uy=2,dy=3,fy=8192,py=2048,my=2401,hy=new Float64Array(my),gy=new Float64Array(my);{let e=[],t=0;for(let n=-24;n<=24;n++)for(let r=-24;r<=24;r++){let i=r+n*.5,a=n*.8660254037844386;e.push({x:i,z:a,d:i*i+a*a,i:t++})}e.sort((e,t)=>e.d===t.d?e.i-t.i:e.d-t.d);for(let t=0;t<my;t++)hy[t]=e[t].x,gy[t]=e[t].z}var _y=class{map;seed;capacity;unitDefs;grid;view;events;tick=0;slotEnd=0;unitCount=0;freeCount=0;deadCount=0;projCount=0;randCounter=0;nextGroup=1;evBase=0;alive;id;gen;kind;team;px;pz;ppx;ppz;vx;vz;fx;fz;pfx;pfz;hp;state;stateTick;target;targetId;attackStart;fired;cooldownReady;lastShot;oType;oTarget;destX;destZ;goalX;goalZ;auxX;auxZ;auxGX;auxGZ;goalCell;arriveR;directOK;directTick;chaseOK;chaseTick;bestRemain;stuck;anchorX;anchorZ;forceScan;kick;cmdTick;owesDelay;fpState;fpX;fpZ;fpTick;fpUsed;fpStuck;fpFails;group;qGroup;soft;settle;returning;resigned;jamTick;swaps;patience;calmTick;mob;qHead;qLen;qType;qTarget;qArrive;qX;qZ;qGX;qGZ;qAX;qAZ;qAGX;qAGZ;freeSlots;deadList;jX;jZ;jTX;jTZ;jSX;jSZ;jTarget;jTargetId;jOwner;jOwnerId;jKind;jTeam;stateArrays=[];stateStride=[];hashViews=[];pvx;pvz;nvx;nvz;wfx;wfz;wantFace;following;remainNow;finalStep;remT;softWant;jam;polite;homing;offPost;gridRes;gStart;gItems;gCell;gFill;wake;nbc;nbcN;nbcTick;nbIdx=new Int32Array(T0);nbD2=new Float64Array(T0);nbKey=new Float64Array(T0);sel;orgX;orgZ;slotX;slotZ;slot2X;slot2Z;claimX;claimZ;claimMov;inSel;candX;candZ;used;taken;keyD;planGX=0;planGZ=0;planArrive=0;scr=new Float64Array(8);fpEn=new Int32Array(128);fpAl=new Int32Array(256);fpBudget=0;latX;latZ;latD;dqN=0;dqTarget;dqOwner;dqOwnerId;dqKind;dqTeam;dqX;dqZ;dqSX;dqSZ;kRadius;kSpeed;kAccelDt;kTurnCos;kTurnSin;kTurnInstant;kHp;kArmor;kPushable;kImmobile;kWeapon;wRange;wAcq;wCd;wDp;wBs;wDamage;wDelivery;wProjStep;wSplashR;wSplashFall;wSplashFriendly;wAimCos;kAir;wTargets;kLayer=[];maxRadius=0;constructor(e){this.map=e.map,this.seed=e.seed>>>0;let t=this.capacity=e.maxUnits??1024;this.unitDefs=e.unitDefs??y0,this.grid=e1(e.map.size,e.map.cellSize,e.map.walkable);let n=(e,t=1)=>(this.stateArrays.push(e),this.stateStride.push(t),e),r=(e=t)=>new Float64Array(e),i=(e=t)=>new Int32Array(e),a=(e=t)=>new Uint8Array(e),o=(e=t)=>new Float32Array(e);this.alive=n(a()),this.id=n(i()),this.gen=n(i()),this.kind=n(a()),this.team=n(a()),this.px=n(r()),this.pz=n(r()),this.ppx=n(r()),this.ppz=n(r()),this.vx=n(r()),this.vz=n(r()),this.fx=n(r()),this.fz=n(r()),this.pfx=n(r()),this.pfz=n(r()),this.hp=n(o()),this.state=n(a()),this.stateTick=n(i()),this.target=n(i()),this.targetId=n(i()),this.attackStart=n(i()),this.fired=n(a()),this.cooldownReady=n(i()),this.lastShot=n(i()),this.oType=n(a()),this.oTarget=n(i()),this.destX=n(r()),this.destZ=n(r()),this.goalX=n(r()),this.goalZ=n(r()),this.auxX=n(r()),this.auxZ=n(r()),this.auxGX=n(r()),this.auxGZ=n(r()),this.goalCell=n(i()),this.arriveR=n(o()),this.nbc=n(i(t*T0),T0),this.nbcN=n(a()),this.nbcTick=n(i()),this.directOK=n(a()),this.directTick=n(i()),this.chaseOK=n(a()),this.chaseTick=n(i()),this.bestRemain=n(r()),this.stuck=n(i()),this.anchorX=n(r()),this.anchorZ=n(r()),this.forceScan=n(a()),this.kick=n(a()),this.mob=n(a()),this.cmdTick=n(i()),this.owesDelay=n(a()),this.fpState=n(a()),this.fpX=n(r()),this.fpZ=n(r()),this.fpTick=n(i()),this.fpUsed=n(i()),this.fpStuck=n(a()),this.fpFails=n(a()),this.group=n(i()),this.soft=n(o()),this.settle=n(a()),this.returning=n(a()),this.resigned=n(a()),this.jamTick=n(i()),this.swaps=n(a()),this.patience=n(a()),this.calmTick=n(i()),this.qHead=n(a()),this.qLen=n(a());let s=t*S0;this.qGroup=n(i(s),S0),this.qType=n(a(s),S0),this.qTarget=n(i(s),S0),this.qArrive=n(o(s),S0),this.qX=n(r(s),S0),this.qZ=n(r(s),S0),this.qGX=n(r(s),S0),this.qGZ=n(r(s),S0),this.qAX=n(r(s),S0),this.qAZ=n(r(s),S0),this.qAGX=n(r(s),S0),this.qAGZ=n(r(s),S0),this.freeSlots=n(i()),this.deadList=n(i());let c=py;this.jX=n(r(c),0),this.jZ=n(r(c),0),this.jTX=n(r(c),0),this.jTZ=n(r(c),0),this.jSX=n(r(c),0),this.jSZ=n(r(c),0),this.jTarget=n(i(c),0),this.jTargetId=n(i(c),0),this.jOwner=n(i(c),0),this.jOwnerId=n(i(c),0),this.jKind=n(a(c),0),this.jTeam=n(a(c),0);for(let e of this.stateArrays)this.hashViews.push(e instanceof Uint8Array?e:new Uint32Array(e.buffer));this.pvx=r(),this.pvz=r(),this.nvx=r(),this.nvz=r(),this.wfx=r(),this.wfz=r(),this.wantFace=a(),this.following=a(),this.remainNow=r(),this.finalStep=a(),this.remT=r(),this.softWant=a(),this.jam=a(),this.polite=a(),this.homing=a(),this.offPost=a(),this.gridRes=Math.max(1,Math.ceil(e.map.size/C0)),this.gStart=new Int32Array(this.gridRes*this.gridRes+1),this.gFill=new Int32Array(this.gridRes*this.gridRes),this.wake=new Uint8Array(this.gridRes*this.gridRes),this.gItems=i(),this.gCell=i(),this.sel=i(),this.orgX=r(),this.orgZ=r(),this.slotX=r(),this.slotZ=r(),this.slot2X=r(),this.slot2Z=r(),this.claimX=r(),this.claimZ=r(),this.claimMov=a(),this.inSel=a(),this.candX=r(),this.candZ=r(),this.used=a(),this.taken=a(),this.keyD=r();let l=t*4;this.dqTarget=i(l),this.dqOwner=i(l),this.dqOwnerId=i(l),this.dqKind=a(l),this.dqTeam=a(l),this.dqX=r(l),this.dqZ=r(l),this.dqSX=r(l),this.dqSZ=r(l);{let e=[];for(let t=-16;t<=16;t++)for(let n=-24;n<=24;n++){if(n===0&&t===0)continue;let r=n+t*.5,i=t*.8660254037844386,a=Math.sqrt(r*r+i*i);a<=14&&e.push({x:r,z:i,d:a,n:e.length})}e.sort((e,t)=>e.d-t.d||e.n-t.n),this.latX=Float64Array.from(e,e=>e.x),this.latZ=Float64Array.from(e,e=>e.z),this.latD=Float64Array.from(e,e=>e.d)}let u=this.unitDefs.length;this.kRadius=r(u),this.kSpeed=r(u),this.kAccelDt=r(u),this.kTurnCos=r(u),this.kTurnSin=r(u),this.kTurnInstant=a(u),this.kHp=o(u),this.kArmor=o(u),this.kPushable=a(u),this.kImmobile=a(u),this.kWeapon=a(u),this.wRange=r(u),this.wAcq=r(u),this.wCd=i(u),this.wDp=i(u),this.wBs=i(u),this.wDamage=o(u),this.wDelivery=a(u),this.wProjStep=r(u),this.wSplashR=r(u),this.wSplashFall=r(u),this.wSplashFriendly=a(u),this.wAimCos=r(u),this.kAir=a(u),this.wTargets=a(u);for(let e=0;e<u;e++){let t=this.unitDefs[e];this.kRadius[e]=t.radius,this.kSpeed[e]=t.speed,this.kAccelDt[e]=t.accel===1/0?1/0:t.accel*x0;let n=t.turnRate*x0;t.turnRate===1/0||n>=3.14?this.kTurnInstant[e]=1:(this.kTurnCos[e]=w_(n),this.kTurnSin[e]=C_(n)),this.kHp[e]=t.hp,this.kArmor[e]=t.armor,this.kAir[e]=+(t.layer===g0.Air),this.kPushable[e]=t.pushable&&!t.immobile?1:0,this.kImmobile[e]=+!!t.immobile,t.radius>this.maxRadius&&(this.maxRadius=t.radius),this.kLayer.push(n1(this.grid,t.radius));let r=t.weapon;r&&(this.kWeapon[e]=1,this.wRange[e]=r.range,this.wAcq[e]=r.acquireBonus,this.wCd[e]=Math.max(1,Math.round(r.cooldown*b0)),this.wDp[e]=Math.max(0,Math.round(r.damagePoint*b0)),this.wBs[e]=Math.max(0,Math.round(r.backswing*b0)),this.wDamage[e]=r.damage,this.wDelivery[e]=r.delivery,this.wProjStep[e]=r.projectileSpeed*x0,this.wSplashR[e]=r.splashRadius,this.wSplashFall[e]=r.splashFalloff,this.wSplashFriendly[e]=+!!r.splashFriendly,this.wAimCos[e]=r.aimCos,this.wTargets[e]=r.targets)}let d=fy;this.events={count:0,dropped:0,type:new Uint8Array(d),unit:new Int32Array(d),unitSlot:new Int32Array(d),other:new Int32Array(d),otherSlot:new Int32Array(d),x0:new Float32Array(d),z0:new Float32Array(d),x1:new Float32Array(d),z1:new Float32Array(d),value:new Float32Array(d)};let f=this;this.view={get tick(){return f.tick},get slotEnd(){return f.slotEnd},get unitCount(){return f.unitCount},alive:this.alive,id:this.id,kind:this.kind,team:this.team,prevX:this.ppx,prevZ:this.ppz,x:this.px,z:this.pz,dirX:this.fx,dirZ:this.fz,prevDirX:this.pfx,prevDirZ:this.pfz,velX:this.vx,velZ:this.vz,hp:this.hp,state:this.state,stateTick:this.stateTick,target:this.target,lastShotTick:this.lastShot,order:this.oType,destX:this.destX,destZ:this.destZ}}step(e){let t=this.tick,n=this.events,r=this.evBase,i=n.count-r;if(i>0&&r>0){let e=n.count;n.type.copyWithin(0,r,e),n.unit.copyWithin(0,r,e),n.unitSlot.copyWithin(0,r,e),n.other.copyWithin(0,r,e),n.otherSlot.copyWithin(0,r,e),n.x0.copyWithin(0,r,e),n.z0.copyWithin(0,r,e),n.x1.copyWithin(0,r,e),n.z1.copyWithin(0,r,e),n.value.copyWithin(0,r,e)}n.count=i>0?i:0,n.dropped=0;for(let e=0;e<this.deadCount;e++){let t=this.deadList[e];this.state[t]=p0.Idle,this.freeSlots[this.freeCount++]=t}if(this.deadCount=0,e)for(let n=0;n<e.length;n++)this.applyCommand(e[n],t);let a=this.slotEnd,{alive:o,px:s,pz:c,ppx:l,ppz:u,fx:d,fz:f,pfx:p,pfz:m}=this;for(let e=0;e<a;e++)o[e]&&(l[e]=s[e],u[e]=c[e],p[e]=d[e],m[e]=f[e]);this.buildGrid(),this.tradeSlots(t),this.fpBudget=Ev,this.dqN=0;for(let e=0;e<a;e++)o[e]&&this.think(e,t);this.stepProjectiles(),this.applyDamage(t),this.markAwake();for(let e=0;e<a;e++)o[e]&&this.steer(e);this.integrate();for(let e=0;e<a;e++)o[e]&&this.post(e,t);this.tick=t+1,this.evBase=n.count}spawn(e,t,n,r){let i;if(this.freeCount>0)i=this.freeSlots[--this.freeCount];else if(this.slotEnd<this.capacity)i=this.slotEnd++;else return-1;let a=++this.gen[i]*this.capacity+i;return this.alive[i]=1,this.id[i]=a,this.kind[i]=e,this.team[i]=t,this.px[i]=n,this.pz[i]=r,this.ppx[i]=n,this.ppz[i]=r,this.vx[i]=0,this.vz[i]=0,this.fx[i]=0,this.fz[i]=t===0?1:-1,this.pfx[i]=0,this.pfz[i]=this.fz[i],this.hp[i]=this.kHp[e],this.state[i]=p0.Idle,this.stateTick[i]=this.tick,this.target[i]=-1,this.targetId[i]=-1,this.attackStart[i]=-1,this.fired[i]=0,this.cooldownReady[i]=-1e6,this.lastShot[i]=-1,this.cmdTick[i]=-1e6,this.owesDelay[i]=0,this.fpState[i]=ey,this.fpUsed[i]=-1e6,this.fpStuck[i]=0,this.fpTick[i]=0,this.fpFails[i]=0,this.oType[i]=J.None,this.oTarget[i]=-1,this.destX[i]=n,this.destZ[i]=r,this.goalX[i]=n,this.goalZ[i]=r,this.goalCell[i]=-1,this.directOK[i]=0,this.directTick[i]=0,this.chaseOK[i]=0,this.chaseTick[i]=0,this.bestRemain[i]=1/0,this.stuck[i]=0,this.anchorX[i]=n,this.anchorZ[i]=r,this.forceScan[i]=1,this.kick[i]=0,this.group[i]=0,this.soft[i]=1,this.settle[i]=0,this.returning[i]=0,this.resigned[i]=0,this.patience[i]=0,this.calmTick[i]=0,this.jamTick[i]=-1e5,this.nbcTick[i]=-1e5,this.nbcN[i]=0,this.swaps[i]=0,this.mob[i]=this.kPushable[e]?ay:sy,this.qHead[i]=0,this.qLen[i]=0,this.unitCount++,this.emit(m0.Spawn,i,-1,e),a}slotOf(e){if(e<0)return-1;let t=e%this.capacity;return this.alive[t]&&this.id[t]===e?t:-1}hash(){let e=pt(this.tick,this.slotEnd);e=pt(e,this.unitCount),e=pt(e,this.freeCount),e=pt(e,this.deadCount),e=pt(e,this.projCount),e=pt(e,this.randCounter),e=pt(e,this.nextGroup);let t=this.slotEnd;for(let n=0;n<this.stateArrays.length;n++){let r=this.stateArrays[n],i=this.hashViews[n],a=this.stateStride[n],o=a===0?this.projCount:t*a,s=r instanceof Uint8Array?o:o*(r.BYTES_PER_ELEMENT>>2),c=n+1;for(let e=0;e<s;e++)c=Math.imul(c^i[e],0x9e3779b1)+0x7f4a7c15|0,c^=c>>>15;e=ft(e^c)}return e>>>0}save(){return{buffers:this.stateArrays.map(e=>e.buffer.slice(0)),meta:Int32Array.of(this.tick,this.slotEnd,this.unitCount,this.freeCount,this.deadCount,this.projCount,this.randCounter,this.nextGroup)}}restore(e){for(let t=0;t<this.stateArrays.length;t++){let n=this.stateArrays[t];new Uint8Array(n.buffer).set(new Uint8Array(e.buffers[t]))}let t=e.meta;this.tick=t[0],this.slotEnd=t[1],this.unitCount=t[2],this.freeCount=t[3],this.deadCount=t[4],this.projCount=t[5],this.randCounter=t[6],this.nextGroup=t[7],this.events.count=0,this.evBase=0}applyCommand(e,t){if(e.type===J.Spawn){this.spawn(e.kind??0,e.team??0,e.x??0,e.z??0);return}let n=e.units;if(!n)return;let r=0,i=this.sel;for(let e=0;e<n.length&&r<this.capacity;e++){let a=this.slotOf(n[e]);a>=0&&!this.kImmobile[this.kind[a]]&&(i[r++]=a,this.cmdTick[a]=t)}if(r===0)return;let a=!!e.queue;switch(e.type){case J.Stop:for(let e=0;e<r;e++){let n=i[e];this.qLen[n]=0,this.beginOrder(n,J.None,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(m0.OrderAck,n,-1,J.Stop)}break;case J.Hold:for(let e=0;e<r;e++){let n=i[e];this.giveOrder(n,a,J.Hold,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(m0.OrderAck,n,-1,J.Hold)}break;case J.AttackTarget:{let n=e.target??-1,o=this.slotOf(n);if(o<0)break;for(let e=0;e<r;e++){let r=i[e];r!==o&&(this.giveOrder(r,a,J.AttackTarget,this.px[o],this.pz[o],this.px[o],this.pz[o],0,0,0,0,n,0,0,t),this.emit(m0.OrderAck,r,o,J.AttackTarget))}break}case J.Move:case J.AttackMove:case J.Patrol:{let n=e.x??0,o=e.z??0;for(let e=0;e<r;e++){let t=i[e],n=this.px[t],r=this.pz[t];if(a){let e=this.qLen[t];if(e>0){let i=t*S0+(this.qHead[t]+e-1)%S0,a=this.qType[i];(a===J.Move||a===J.AttackMove)&&(n=this.qX[i],r=this.qZ[i])}else{let e=this.oType[t];(e===J.Move||e===J.AttackMove)&&(n=this.destX[t],r=this.destZ[t])}}this.orgX[e]=n,this.orgZ[e]=r}if(e.type===J.Patrol){this.planGroup(r,n,o,!1);let e=this.planGX,s=this.planGZ,c=this.planArrive;for(let e=0;e<r;e++)this.slot2X[e]=this.slotX[e],this.slot2Z[e]=this.slotZ[e];let l=0,u=0;for(let e=0;e<r;e++)l+=this.orgX[e],u+=this.orgZ[e];this.planGroup(r,l/r,u/r,!0);for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,J.Patrol,this.slot2X[n],this.slot2Z[n],e,s,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,-1,Math.max(c,this.planArrive),0,t);{let t=this.emit(m0.OrderAck,r,-1,J.Patrol);t>=0&&(this.events.x1[t]=e,this.events.z1[t]=s)}}}else{this.planGroup(r,n,o,!1);let s=this.nextGroup++;for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,e.type,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,0,0,0,0,-1,this.planArrive,s,t);{let t=this.emit(m0.OrderAck,r,-1,e.type);t>=0&&(this.events.x1[t]=this.planGX,this.events.z1[t]=this.planGZ)}}}}}}planGroup(e,t,n,r){let i=this.sel,a=this.orgX,o=this.orgZ,s=this.slotX,c=this.slotZ,l=this.kLayer[this.kind[i[0]]],u=0,d=!1;for(let t=0;t<e;t++){let e=this.kind[i[t]];this.kRadius[e]>u&&(u=this.kRadius[e],l=this.kLayer[e]),this.kAir[e]||(d=!0)}let f=l.grid,p=r1(f,t,n),m=l.nearest[p],h=t,g=n;d&&m>=0&&(m!==p||!this.inMap(t,n))&&(h=i1(f,m),g=a1(f,m)),this.planGX=h,this.planGZ=g;let _=0,v=0,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let t=0;t<e;t++){let e=a[t],n=o[t];_+=e,v+=n,e<y&&(y=e),e>b&&(b=e),n<x&&(x=n),n>S&&(S=n)}_/=e,v/=e;let C=0;for(let t=0;t<e;t++){let e=a[t]-_,n=o[t]-v,r=e*e+n*n;r>C&&(C=r)}let w=2*u+ov,T=w*Math.sqrt(.2757*e),E=T*1.7+2,D=r||C<=E*E&&!(h>=y&&h<=b&&g>=x&&g<=S),O=this.claimX,k=this.claimZ,A=this.claimMov,j=r?0:this.collectClaims(e,h,g,w*Math.sqrt(.2757*(e+this.unitCount))+2*w+E,d),M=.81*w*w;if(e===1&&!r){let e=!0;for(let t=0;t<j;t++){let n=O[t]-h,r=k[t]-g;if(n*n+r*r<M){e=!1;break}}if(e){s[0]=h,c[0]=g,this.planArrive=1;return}D=!1}if(D){for(let t=0;t<e&&D;t++){let e=h+a[t]-_,n=g+o[t]-v;if(!this.inMap(e,n)||d&&!c1(f,h,g,e,n,l.radius+.01)){D=!1;break}for(let t=0;t<j;t++){if(!A[t])continue;let r=O[t]-e,i=k[t]-n;if(r*r+i*i<M){D=!1;break}}s[t]=e,c[t]=n}if(D){this.planArrive=1.5;return}}let N=this.candX,P=this.candZ,F=this.used,I=this.taken,L=this.keyD,R=0;for(let t=0;t<my&&R<e;t++){let e=h+hy[t]*w,n=g+gy[t]*w;if(!this.inMap(e,n)||d&&!c1(f,h,g,e,n,l.radius+.01))continue;let r=!0;for(let t=0;t<j;t++){let i=O[t]-e,a=k[t]-n;if(i*i+a*a<M){r=!1;break}}r&&(N[R]=e,P[R]=n,F[R]=0,R++)}for(let t=0;t<e;t++){let e=a[t]-h,n=o[t]-g;L[t]=e*e+n*n,I[t]=0}for(let t=0;t<e;t++){let t=-1,n=-1;for(let r=0;r<e;r++)!I[r]&&L[r]>n&&(n=L[r],t=r);I[t]=1;let r=-1,i=1/0,l=a[t],u=o[t];for(let e=0;e<R;e++){if(F[e])continue;let t=N[e]-l,n=P[e]-u,a=t*t+n*n;a<i&&(i=a,r=e)}r>=0?(F[r]=1,s[t]=N[r],c[t]=P[r]):(s[t]=h,c[t]=g)}this.planArrive=1.2+.4*T}collectClaims(e,t,n,r,i){let a=this.sel,o=this.inSel,s=this.oType,c=this.team[a[0]],l=r*r;for(let t=0;t<e;t++)o[a[t]]=1;let u=0;for(let e=0,r=this.slotEnd;e<r;e++){if(!this.alive[e]||o[e]||this.team[e]!==c||this.kAir[this.kind[e]]===1===i)continue;let r=s[e],a,d,f=0;if(r===J.None||r===J.Hold)a=this.anchorX[e],d=this.anchorZ[e];else if((r===J.Move||r===J.AttackMove)&&this.qLen[e]===0)a=this.destX[e],d=this.destZ[e],f=1;else continue;let p=a-t,m=d-n;p*p+m*m>l||(this.claimX[u]=a,this.claimZ[u]=d,this.claimMov[u]=f,u++)}for(let t=0;t<e;t++)o[a[t]]=0;return u}inMap(e,t){let n=this.grid.half;return e>-n&&e<n&&t>-n&&t<n}tradeSlots(e){let t=this.slotEnd,{alive:n,oType:r,group:i,kind:a,px:o,pz:s,destX:c,destZ:l,nbIdx:u}=this;for(let d=e%3;d<t;d+=3){if(!n[d])continue;let t=r[d],f=i[d];if(t===J.None){if(f===0||this.settle[d]===0||this.attackStart[d]>=0||this.swaps[d]>=fv)continue;let e=this.gather(d,pv);for(let t=0;t<e;t++){let e=u[t];if(i[e]!==f||a[e]!==a[d]||r[e]!==J.None||this.mob[e]===sy||this.attackStart[e]>=0||this.swaps[e]>=fv)continue;let n=o[d],c=s[d],l=o[e],p=s[e],m=this.anchorX[d],h=this.anchorZ[d],g=this.anchorX[e],_=this.anchorZ[e],v=(m-n)*(m-n)+(h-c)*(h-c)+(g-l)*(g-l)+(_-p)*(_-p);if((g-n)*(g-n)+(_-c)*(_-c)+(m-l)*(m-l)+(h-p)*(h-p)<v*.92-.02){if(this.anchorX[d]=g,this.anchorZ[d]=_,this.anchorX[e]=m,this.anchorZ[e]=h,this.returning[d]=0,this.returning[e]=0,this.swaps[d]++,this.swaps[e]++,this.swaps[d]>=fv)break;this.settle[e]===0&&(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.calmTick[d])}}continue}if(f===0||t!==J.Move&&t!==J.AttackMove)continue;let p=this.gather(d,pv);for(let n=0;n<p;n++){let p=u[n];if(a[p]!==a[d])continue;if(i[p]!==f){if(r[p]!==t||this.team[p]!==this.team[d]||this.qLen[d]!==0||this.qLen[p]!==0)continue;let e=this.goalX[p]-this.goalX[d],n=this.goalZ[p]-this.goalZ[d];if(e*e+n*n>4)continue}let m=o[d],h=s[d],g=o[p],_=s[p],v=c[d],y=l[d],b=(v-m)*(v-m)+(y-h)*(y-h);if(r[p]===t){let e=c[p],t=l[p],n=b+(e-g)*(e-g)+(t-_)*(t-_);(e-m)*(e-m)+(t-h)*(t-h)+(v-g)*(v-g)+(y-_)*(y-_)<n*.92-.02&&(c[d]=e,l[d]=t,c[p]=v,l[p]=y,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.directTick[p]=0,this.bestRemain[p]=1/0,this.stuck[p]=0)}else if(r[p]===J.None&&this.mob[p]===ay&&this.attackStart[p]<0&&this.qLen[p]===0&&!this.resigned[p]){let n=this.anchorX[p],r=this.anchorZ[p];(n-m)*(n-m)+(r-h)*(r-h)+(v-g)*(v-g)+(y-_)*(y-_)<b*.92-.02&&(c[d]=n,l[d]=r,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.beginOrder(p,t,v,y,this.goalX[d],this.goalZ[d],0,0,0,0,-1,this.arriveR[d],f,e))}}}}giveOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=this.oType[e];if(t&&h!==J.None&&h!==J.Hold){let t=this.qLen[e];if(t>=S0)return;let m=e*S0+(this.qHead[e]+t)%S0;this.qType[m]=n,this.qTarget[m]=d,this.qArrive[m]=f,this.qGroup[m]=p,this.qX[m]=r,this.qZ[m]=i,this.qGX[m]=a,this.qGZ[m]=o,this.qAX[m]=s,this.qAZ[m]=c,this.qAGX[m]=l,this.qAGZ[m]=u,this.qLen[e]=t+1}else this.qLen[e]=0,this.beginOrder(e,n,r,i,a,o,s,c,l,u,d,f,p,m)}beginOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p){this.attackStart[e]=-1,this.fired[e]=0;let m=this.kind[e],h=this.lastShot[e]>=0?this.lastShot[e]-this.wDp[m]+this.wCd[m]:-1e6;this.cooldownReady[e]>h&&(this.cooldownReady[e]=h),this.oType[e]=t,this.oTarget[e]=u,this.group[e]=f,this.destX[e]=n,this.destZ[e]=r,this.goalX[e]=i,this.goalZ[e]=a,this.auxX[e]=o,this.auxZ[e]=s,this.auxGX[e]=c,this.auxGZ[e]=l,this.arriveR[e]=d,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[r1(this.grid,i,a)],this.directTick[e]=0,this.chaseTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.forceScan[e]=1,this.kick[e]=1,this.settle[e]=0,this.returning[e]=0,this.resigned[e]=0,this.jamTick[e]=-1e5,this.swaps[e]=0,this.target[e]=-1,this.targetId[e]=-1,t===J.None||t===J.Hold?(this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.setState(e,p0.Idle,p)):this.setState(e,p0.Moving,p)}finishOrder(e,t){if(this.oType[e]===J.Patrol){let t=this.destX[e],n=this.destZ[e],r=this.goalX[e],i=this.goalZ[e];this.destX[e]=this.auxX[e],this.destZ[e]=this.auxZ[e],this.goalX[e]=this.auxGX[e],this.goalZ[e]=this.auxGZ[e],this.auxX[e]=t,this.auxZ[e]=n,this.auxGX[e]=r,this.auxGZ[e]=i,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[r1(this.grid,this.goalX[e],this.goalZ[e])],this.directTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1;return}let n=this.qLen[e];if(n>0){let r=e*S0+this.qHead[e];this.qHead[e]=(this.qHead[e]+1)%S0,this.qLen[e]=n-1,this.beginOrder(e,this.qType[r],this.qX[r],this.qZ[r],this.qGX[r],this.qGZ[r],this.qAX[r],this.qAZ[r],this.qAGX[r],this.qAGZ[r],this.qTarget[r],this.qArrive[r],this.qGroup[r],t)}else this.oType[e]=J.None,this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.forceScan[e]=1,this.setState(e,p0.Idle,t)}setState(e,t,n){this.state[e]!==t&&(this.state[e]=t,this.stateTick[e]=n)}emit(e,t,n,r){let i=this.events,a=i.count;if(a>=fy)return i.dropped++,-1;let o=n>=0?n:t;return i.type[a]=e,i.unit[a]=this.id[t],i.unitSlot[a]=t,i.other[a]=n>=0?this.id[n]:-1,i.otherSlot[a]=n,i.x0[a]=this.px[t],i.z0[a]=this.pz[t],i.x1[a]=this.px[o],i.z1[a]=this.pz[o],i.value[a]=r,i.count=a+1,a}think(e,t){let n=this.mob[e];this.decide(e,t),this.mob[e]===oy?(this.kick[e]||n!==oy)&&(this.vx[e]=this.pvx[e],this.vz[e]=this.pvz[e]):n===oy&&(this.vx[e]=0,this.vz[e]=0),this.kick[e]=0}decide(e,t){let n=this.kind[e];this.pvx[e]=0,this.pvz[e]=0,this.wantFace[e]=0,this.following[e]=0,this.finalStep[e]=0,this.remT[e]=1/0,this.polite[e]=0,this.homing[e]=0,this.offPost[e]=0;let r=this.target[e];if(r>=0&&(!this.alive[r]||this.id[r]!==this.targetId[e])&&(r=-1,this.target[e]=-1,this.targetId[e]=-1,this.forceScan[e]=1),this.attackStart[e]>=0){let i=t-this.attackStart[e];if(this.fired[e]||(r<0?this.attackStart[e]=-1:i>=this.wDp[n]&&this.fire(e,r,t)),this.fired[e]&&i>=this.wDp[n]+this.wBs[n]&&(this.attackStart[e]=-1,this.fired[e]=0),this.attackStart[e]>=0){this.mob[e]=sy,this.setState(e,this.fired[e]?p0.Backswing:p0.Windup,t),r>=0&&this.faceUnit(e,r);return}}let i=this.kWeapon[n]===1;switch(this.oType[e]){case J.Move:this.follow(e,t);return;case J.AttackMove:case J.Patrol:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,ly))return;if(this.follow(e,t),i&&this.following[e]){let n=Math.sqrt(this.pvx[e]*this.pvx[e]+this.pvz[e]*this.pvz[e]);n>1e-6&&(this.scr[Sv]=this.pvx[e]/n,this.scr[Cv]=this.pvz[e]/n,this.fireSpot(e,t,0,1)&&(this.following[e]=0,this.finalStep[e]=0))}return;case J.AttackTarget:{let r=this.slotOf(this.oTarget[e]);if(r<0||!i||!(this.wTargets[n]&1<<this.kAir[this.kind[r]])){this.finishOrder(e,t),this.standIdle(e,n);return}this.target[e]!==r&&(this.target[e]=r,this.targetId[e]=this.id[r],this.chaseTick[e]=0),this.engage(e,r,t,uy)||this.standIdle(e,n);return}case J.Hold:if(this.mob[e]=sy,i&&(r=this.acquire(e,r,t,0))>=0&&this.engage(e,r,t,cy))return;this.setState(e,p0.Idle,t);return;default:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,dy)){this.returning[e]=0,this.mob[e]===oy&&this.unsettle(e,t);return}if(this.settle[e]>0&&(this.offPost[e]=1,this.goHome(e,n,t)))return;this.standIdle(e,n)}}unsettle(e,t){this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=t-30,this.resigned[e]=0}goHome(e,t,n){let r=this.anchorX[e]-this.px[e],i=this.anchorZ[e]-this.pz[e],a=r*r+i*i;if(a<=sv*sv)return this.settle[e]=0,this.returning[e]=0,!1;let o=this.kSpeed[t];if(o<=0)return this.settle[e]=0,!1;if(!this.returning[e]){if(n-this.calmTick[e]<30||(n+e)%8!=0)return!1;let r=this.occupant(e);if(r>=0){if(this.team[r]===this.team[e]&&this.kind[r]===t&&this.oType[r]===J.None&&this.mob[r]===ay&&!this.returning[r]){let t=this.anchorX[r]-this.px[r],i=this.anchorZ[r]-this.pz[r];if(t*t+i*i>.06&&this.swaps[e]<fv&&this.swaps[r]<fv){this.swaps[e]++,this.swaps[r]++;let t=this.anchorX[r],i=this.anchorZ[r];return this.anchorX[r]=this.anchorX[e],this.anchorZ[r]=this.anchorZ[e],this.settle[r]=1,this.patience[r]=30,this.resigned[r]=0,this.calmTick[r]=n-30,this.anchorX[e]=t,this.anchorZ[e]=i,this.settle[e]=3,this.patience[e]=30,this.resigned[e]=0,!1}}return this.oType[r]===J.None&&!this.returning[r]&&(this.settle[r]===0||this.team[r]!==this.team[e])?this.stayPut(e):--this.patience[e]===0&&this.resign(e),!1}if(s1[0]=this.px[e],s1[1]=this.pz[e],s1[2]=this.anchorX[e],s1[3]=this.anchorZ[e],s1[4]=this.kLayer[t].rCheck,!this.kAir[t]&&!l1(this.kLayer[t].grid))return this.stayPut(e),!1;this.returning[e]=1,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1}let s=Math.sqrt(a);return s<=o*x0?(this.pvx[e]=r*b0,this.pvz[e]=i*b0):(this.pvx[e]=r/s*o,this.pvz[e]=i/s*o),this.remT[e]=s/o,this.remainNow[e]=s,this.mob[e]=oy,this.polite[e]=1,this.homing[e]=1,this.setState(e,p0.Moving,n),!0}resign(e){this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}stayPut(e){this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}claimed(e,t,n){let r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=this.team[e],o=this.grid.half,s=this.gridRes,c=1/C0,l=Math.floor((t-3+o)*c),u=Math.floor((t+3+o)*c),d=Math.floor((n-3+o)*c),f=Math.floor((n+3+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let o=d;o<=f;o++)for(let c=l;c<=u;c++){let l=o*s+c;for(let o=this.gStart[l],s=this.gStart[l+1];o<s;o++){let s=this.gItems[o];if(s===e||!this.alive[s]||this.team[s]!==a||this.oType[s]!==J.None||this.kAir[this.kind[s]]!==i)continue;let c=this.anchorX[s]-t,l=this.anchorZ[s]-n,u=(r+this.kRadius[this.kind[s]])*.9;if(c*c+l*l<u*u)return!0}}return!1}occupant(e){let t=this.anchorX[e],n=this.anchorZ[e],r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=r+this.maxRadius,o=this.grid.half,s=this.gridRes,c=1/C0,l=Math.floor((t-a+o)*c),u=Math.floor((t+a+o)*c),d=Math.floor((n-a+o)*c),f=Math.floor((n+a+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let a=d;a<=f;a++)for(let o=l;o<=u;o++){let c=a*s+o;for(let a=this.gStart[c],o=this.gStart[c+1];a<o;a++){let o=this.gItems[a];if(o===e||!this.alive[o]||this.kAir[this.kind[o]]!==i||this.team[o]===this.team[e]&&this.oType[o]===J.None&&this.settle[o]>0&&!this.returning[o]&&this.attackStart[o]<0)continue;let s=this.px[o]-t,c=this.pz[o]-n,l=(r+this.kRadius[this.kind[o]])*.9;if(s*s+c*c<l*l)return o}}return-1}standIdle(e,t){this.mob[e]=this.kPushable[t]?ay:sy}faceUnit(e,t){let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e],i=Math.sqrt(n*n+r*r);i>1e-6&&(this.wfx[e]=n/i,this.wfz[e]=r/i,this.wantFace[e]=1)}acquire(e,t,n,r){let i=this.kind[e],a=r?this.wRange[i]+this.wAcq[i]:this.wRange[i],o=this.kRadius[i],s=1/0;if(t>=0){if(this.team[t]===this.team[e])t=-1;else{let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e];if((s=Math.sqrt(n*n+r*r)-o-this.kRadius[this.kind[t]])<=this.wRange[i]+.3)return t;s>a+1.5&&(t=-1,s=1/0)}}if(this.forceScan[e]||(n+e)%cv===0){this.forceScan[e]=0;let n=this.scanEnemy(e,r);n>=0&&(t=n)}return t!==this.target[e]&&(this.target[e]=t,this.targetId[e]=t>=0?this.id[t]:-1,this.chaseTick[e]=0),t}scanEnemy(e,t){let n=t?this.wRange[this.kind[e]]+this.wAcq[this.kind[e]]:this.wRange[this.kind[e]],r=this.px[e],i=this.pz[e],a=this.team[e],o=this.kRadius[this.kind[e]],s=n+o+this.maxRadius,c=this.grid.half,l=this.gridRes,u=1/C0,d=Math.floor((r-s+c)*u),f=Math.floor((r+s+c)*u),p=Math.floor((i-s+c)*u),m=Math.floor((i+s+c)*u);d<0&&(d=0),p<0&&(p=0),f>=l&&(f=l-1),m>=l&&(m=l-1);let h=-1,g=n,{gStart:_,gItems:v,alive:y,px:b,pz:x,kRadius:S,kind:C,kAir:w}=this,T=this.wTargets[this.kind[e]];for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*l+t;for(let e=_[n],t=_[n+1];e<t;e++){let t=v[e];if(this.team[t]===a||!y[t]||!(T&1<<w[C[t]]))continue;let n=b[t]-r,s=x[t]-i,c=Math.sqrt(n*n+s*s)-o-S[C[t]];c<g&&(g=c,h=t)}}return h}engage(e,t,n,r){let i=this.kind[e],a=this.px[t]-this.px[e],o=this.pz[t]-this.pz[e],s=Math.sqrt(a*a+o*o),c=this.state[e],l=c===p0.Aiming||c===p0.Windup||c===p0.Backswing;if(s<=this.wRange[i]+this.kRadius[i]+this.kRadius[this.kind[t]]+(l?.3:0)){this.mob[e]=sy;let r=s>1e-6?a/s:this.fx[e],c=s>1e-6?o/s:this.fz[e];this.wfx[e]=r,this.wfz[e]=c,this.wantFace[e]=1;let l=this.wAimCos[i],u=n>=this.cooldownReady[e]&&(l<=-1||this.fx[e]*r+this.fz[e]*c>=l),d=0;return u&&(n-this.cooldownReady[e]>=this.wCd[i]?n-this.cmdTick[e]>2?(d=pt(this.seed,this.id[e])%ry,this.owesDelay[e]=0):this.owesDelay[e]=1:this.owesDelay[e]&&this.cmdTick[e]<=this.lastShot[e]&&(d=pt(this.seed,this.id[e])%ry,this.owesDelay[e]=0)),d>0?(this.cooldownReady[e]=n+d,this.setState(e,p0.Aiming,n)):u?(this.attackStart[e]=n,this.fired[e]=0,l<=-1&&(this.fx[e]=r,this.fz[e]=c),this.setState(e,p0.Windup,n),this.emit(m0.AttackStart,e,t,0),this.wDp[i]===0&&this.fire(e,t,n)):this.setState(e,p0.Aiming,n),!0}if(r===cy)return!1;if(r===dy){let t=this.px[e]-this.anchorX[e],n=this.pz[e]-this.anchorZ[e];if(t*t+n*n>36)return!1}let u=this.kSpeed[i];if(u<=0)return!1;if(r!==uy&&(this.scr[Sv]=a/s,this.scr[Cv]=o/s,this.fireSpot(e,n,+(r===dy),0)))return!0;if(n>=this.chaseTick[e]&&(s1[0]=this.px[e],s1[1]=this.pz[e],s1[2]=this.px[t],s1[3]=this.pz[t],s1[4]=this.kLayer[i].rCheck,this.chaseOK[e]=this.kAir[i]||l1(this.kLayer[i].grid)?1:0,this.chaseTick[e]=n+6),this.chaseOK[e])this.pvx[e]=a/s*u,this.pvz[e]=o/s*u;else{if(r!==uy)return!1;let a=this.kLayer[i],o=a.nearest[o1(this.grid,this.px,this.pz,t)];if(this.scr[yv]=this.px[t],this.scr[bv]=this.pz[t],o<0||!this.steerField(e,a,o,n))return!1;let s=this.scr[gv]-this.px[e],c=this.scr[_v]-this.pz[e],l=Math.sqrt(s*s+c*c);if(l<1e-6)return!1;this.pvx[e]=s/l*u,this.pvz[e]=c/l*u}return this.mob[e]=oy,this.setState(e,p0.Moving,n),!0}fireSpot(e,t,n,r){let i=this.kSpeed[this.kind[e]];this.fpUsed[e]!==t-1&&(this.fpState[e]=ey,this.fpStuck[e]=0,this.fpFails[e]=0),this.fpUsed[e]=t;let a=this.vx[e]*this.vx[e]+this.vz[e]*this.vz[e]<.1225*i*i,o=this.fpState[e];if(o===ny?t>=this.fpTick[e]&&(o=this.seekSpot(e,t,n)):o===ey&&(a?++this.fpStuck[e]>8&&(this.fpStuck[e]=0,!r||this.lineAhead(e,t))&&(o=this.seekSpot(e,t,n)):this.fpStuck[e]=0),o===ty){let n=this.fpX[e]-this.px[e],r=this.fpZ[e]-this.pz[e],s=Math.sqrt(n*n+r*r);if(a||(this.fpStuck[e]=0),s<=sv||a&&++this.fpStuck[e]>14)o=ny,this.fpState[e]=ny,this.fpTick[e]=t+(s<=sv?Tv:90),this.forceScan[e]=1,this.fpStuck[e]=0;else return s<=i*x0?(this.pvx[e]=n*b0,this.pvz[e]=r*b0):(this.pvx[e]=n/s*i,this.pvz[e]=r/s*i),this.remT[e]=s/i,this.mob[e]=oy,this.setState(e,p0.Moving,t),!0}return o===ny&&(this.pvx[e]=0,this.pvz[e]=0,this.mob[e]=sy,this.wfx[e]=this.scr[Sv],this.wfz[e]=this.scr[Cv],this.wantFace[e]=1,this.setState(e,p0.Idle,t),!0)}wakeReserves(e,t){let n=this.px[e],r=this.pz[e],i=this.grid.half,a=this.gridRes,o=1/C0,s=Math.floor((n-wv+i)*o),c=Math.floor((n+wv+i)*o),l=Math.floor((r-wv+i)*o),u=Math.floor((r+wv+i)*o);s<0&&(s=0),l<0&&(l=0),c>=a&&(c=a-1),u>=a&&(u=a-1);let{gStart:d,gItems:f,fpState:p,fpTick:m,fpFails:h}=this;for(let e=l;e<=u;e++)for(let n=s;n<=c;n++){let r=e*a+n;for(let e=d[r],n=d[r+1];e<n;e++){let n=f[e];if(p[n]!==ny)continue;let r=t+2+(n&7);m[n]>r&&(m[n]=r),h[n]=0}}}lineAhead(e,t){let n=this.gather(e,pv),r=this.team[e],i=this.nbIdx;for(let e=0;e<n;e++){let n=i[e];if(this.team[n]!==r)continue;let a=this.state[n];if(a===p0.Aiming||a===p0.Windup||a===p0.Backswing||this.fpState[n]!==ey&&this.fpUsed[n]>=t-1)return!0}return!1}seekSpot(e,t,n){if(this.fpStuck[e]=0,this.fpState[e]=ny,this.fpBudget<=0)return this.fpTick[e]=t+1,ny;this.fpBudget--;let r=this.fpFails[e];this.fpTick[e]=t+Tv*(r<3?r+1:4),r<3&&(this.fpFails[e]=r+1);let i=this.kind[e],a=this.kRadius[i],o=this.team[e],s=this.kAir[i],c=this.wTargets[i],l=this.px[e],u=this.pz[e],d=this.wRange[i],{gStart:f,gItems:p,alive:m,px:h,pz:g,kRadius:_,kind:v,kAir:y,fpEn:b,fpAl:x,mob:S,latX:C,latZ:w,latD:T,fpX:E,fpZ:D}=this,O=this.grid.half,k=this.gridRes,A=1/C0,j=wv+d+a+this.maxRadius,M=Math.floor((l-j+O)*A),N=Math.floor((l+j+O)*A),P=Math.floor((u-j+O)*A),F=Math.floor((u+j+O)*A);M<0&&(M=0),P<0&&(P=0),N>=k&&(N=k-1),F>=k&&(F=k-1);let I=wv+a+this.maxRadius+.1,L=this.scr[Sv],R=this.scr[Cv],z=0,B=0,ee=!1;for(let n=P;n<=F;n++)for(let r=M;r<=N;r++){let i=n*k+r;for(let n=f[i],r=f[i+1];n<r;n++){let r=p[n];if(r===e||!m[r])continue;let i=this.team[r]===o;if(!i&&c&1<<y[v[r]]&&z<b.length&&(b[z++]=r),y[v[r]]!==s)continue;let d=this.fpState[r]===ty&&this.fpUsed[r]>=t-1;if(i&&S[r]===oy&&!d)continue;let f=(d?E[r]:h[r])-l,C=(d?D[r]:g[r])-u;if(!(f*f+C*C>=I*I)&&(B<x.length&&(x[B++]=d?-1-r:r),i&&!d)){let e=f*L+C*R,t=f*R-C*L,n=a+_[v[r]]+.1;e>0&&e<2&&t<n&&t>-n&&(ee=!0)}}}let te=ee?ny:ey;if(z===0)return this.fpState[e]=te,te;let ne=1/0;for(let e=0;e<z;e++){let t=b[e],n=h[t]-l,r=g[t]-u,i=Math.sqrt(n*n+r*r)-(d+a+_[v[t]]-.3);i<ne&&(ne=i)}let re=this.kLayer[i],ie=2*a+ov,V=E[e],H=D[e];for(let t=0,r=C.length;t<r;t++){let r=T[t]*ie;if(r>wv)break;if(r<ne)continue;let i=l+C[t]*ie,o=u+w[t]*ie,c=!1,f=!0;for(let e=0;e<z;e++){let t=b[e],n=h[t]-i,r=g[t]-o,s=n*n+r*r,l=a+_[v[t]];if(s<(l+1)*(l+1)){f=!1;break}let u=d+l-.3;s<=u*u&&(c=!0)}if(!c||!f)continue;let p=(i-l)/r,m=(o-u)/r;for(let e=0;e<B;e++){let t=x[e],n=t<0?-1-t:t,s=(t<0?E[n]:h[n])-l,c=(t<0?D[n]:g[n])-u,d=a+_[v[n]],y=s-(i-l),b=c-(o-u);if(y*y+b*b<(d+.04)*(d+.04)){f=!1;break}let S=s*p+c*m,C=s*m-c*p;if(S>0&&S<r&&C<d-.3&&C>.3-d){f=!1;break}}if(f){if(n){let t=i-this.anchorX[e],n=o-this.anchorZ[e];if(t*t+n*n>36)continue}if(E[e]=i,D[e]=o,!s){if(!this.inMap(i,o)||!re.nav[o1(re.grid,E,D,e)]||(s1[0]=l,s1[1]=u,s1[2]=i,s1[3]=o,s1[4]=re.rCheck,!l1(re.grid)))continue}else if(!this.inMap(i,o))continue;return this.fpState[e]=ty,this.fpFails[e]=0,ty}}return E[e]=V,D[e]=H,this.fpState[e]=te,te}fire(e,t,n){let r=this.kind[e];this.fired[e]=1,this.cooldownReady[e]=this.attackStart[e]+this.wCd[r],this.lastShot[e]=n;let i=this.wDelivery[r]===h0.Hitscan;if(this.emit(m0.Shot,e,t,+!i),i){let n=this.queueDamage(t,e,this.id[e],r,this.team[e]);n>=0&&(this.dqX[n]=this.px[t],this.dqZ[n]=this.pz[t],this.dqSX[n]=this.px[e],this.dqSZ[n]=this.pz[e])}else if(this.projCount<py){let n=this.projCount++;this.jX[n]=this.px[e],this.jZ[n]=this.pz[e],this.jTX[n]=this.px[t],this.jTZ[n]=this.pz[t],this.jSX[n]=this.px[e],this.jSZ[n]=this.pz[e],this.jTarget[n]=t,this.jTargetId[n]=this.id[t],this.jOwner[n]=e,this.jOwnerId[n]=this.id[e],this.jKind[n]=r,this.jTeam[n]=this.team[e]}}queueDamage(e,t,n,r,i){let a=this.dqN;return a>=this.dqTarget.length?-1:(this.dqTarget[a]=e,this.dqOwner[a]=t,this.dqOwnerId[a]=n,this.dqKind[a]=r,this.dqTeam[a]=i,this.dqN=a+1,a)}stepProjectiles(){for(let e=0;e<this.projCount;e++){let t=this.jTarget[e];t>=0&&this.alive[t]&&this.id[t]===this.jTargetId[e]?(this.jTX[e]=this.px[t],this.jTZ[e]=this.pz[t]):t=-1;let n=this.jTX[e]-this.jX[e],r=this.jTZ[e]-this.jZ[e],i=Math.sqrt(n*n+r*r),a=this.wProjStep[this.jKind[e]];if(i<=a||a<=0){let n=this.queueDamage(t,this.jOwner[e],this.jOwnerId[e],this.jKind[e],this.jTeam[e]);n>=0&&(this.dqX[n]=this.jTX[e],this.dqZ[n]=this.jTZ[e],this.dqSX[n]=this.jSX[e],this.dqSZ[n]=this.jSZ[e]);let r=--this.projCount;e!==r&&(this.jX[e]=this.jX[r],this.jZ[e]=this.jZ[r],this.jTX[e]=this.jTX[r],this.jTZ[e]=this.jTZ[r],this.jSX[e]=this.jSX[r],this.jSZ[e]=this.jSZ[r],this.jTarget[e]=this.jTarget[r],this.jTargetId[e]=this.jTargetId[r],this.jOwner[e]=this.jOwner[r],this.jOwnerId[e]=this.jOwnerId[r],this.jKind[e]=this.jKind[r],this.jTeam[e]=this.jTeam[r]),e--}else this.jX[e]+=n/i*a,this.jZ[e]+=r/i*a}}applyDamage(e){for(let t=0;t<this.dqN;t++){let n=this.dqKind[t],r=this.wDamage[n],i=this.wSplashR[n],a=this.dqOwner[t];if(a>=0&&this.id[a]!==this.dqOwnerId[t]&&(a=-1),i<=0){let n=this.dqTarget[t];n>=0&&this.alive[n]&&(this.scr[xv]=r,this.hurt(n,t,a,e));continue}let o=this.dqX[t],s=this.dqZ[t],c=this.grid.half,l=this.gridRes,u=1/C0,d=i+this.maxRadius+.2,f=Math.floor((o-d+c)*u),p=Math.floor((o+d+c)*u),m=Math.floor((s-d+c)*u),h=Math.floor((s+d+c)*u);f<0&&(f=0),m<0&&(m=0),p>=l&&(p=l-1),h>=l&&(h=l-1);let g=this.wSplashFriendly[n]===1,_=this.wSplashFall[n],v=this.dqTeam[t];for(let n=m;n<=h;n++)for(let c=f;c<=p;c++){let u=n*l+c;for(let n=this.gStart[u],c=this.gStart[u+1];n<c;n++){let c=this.gItems[n];if(!this.alive[c]||!g&&this.team[c]===v)continue;let l=this.px[c]-o,u=this.pz[c]-s,d=Math.sqrt(l*l+u*u)-this.kRadius[this.kind[c]];d>i||(d<0&&(d=0),this.scr[xv]=r*(1-(1-_)*d/i),this.hurt(c,t,a,e))}}}this.dqN=0}hurt(e,t,n,r){let i=this.scr[xv]-this.kArmor[this.kind[e]];i<.5&&(i=.5);let a=this.hp[e]-i;this.hp[e]=a>0?a:0;let o=this.emit(m0.Hit,e,n,0);if(o>=0){let n=this.events;n.x0[o]=this.dqSX[t],n.z0[o]=this.dqSZ[t],n.x1[o]=this.px[e],n.z1[o]=this.pz[e],n.value[o]=i}if(a<=0){this.alive[e]=0,this.state[e]=p0.Dead,this.stateTick[e]=r,this.vx[e]=0,this.vz[e]=0,this.unitCount--,this.deadList[this.deadCount++]=e,this.wakeReserves(e,r);let t=this.emit(m0.Death,e,n,0);if(t>=0){let n=this.events;n.x0[t]=this.px[e],n.z0[t]=this.pz[e],n.x1[t]=this.fx[e],n.z1[t]=this.fz[e]}}}follow(e,t){let n=this.kind[e],r=this.kSpeed[n],i=this.px[e],a=this.pz[e],o=this.destX[e]-i,s=this.destZ[e]-a,c=Math.sqrt(o*o+s*s);if(this.mob[e]=oy,this.following[e]=1,this.setState(e,p0.Moving,t),c<=sv||r<=0){this.remainNow[e]=0;return}let l=this.kLayer[n],u,d,f,p;if(t>=this.directTick[e]){s1[0]=i,s1[1]=a,s1[2]=this.destX[e],s1[3]=this.destZ[e],s1[4]=l.rCheck;let r=this.kAir[n]===1||l1(l.grid);this.directOK[e]=+!!r,this.directTick[e]=t+(r?8:4)}if(this.directOK[e])u=o,d=s,f=c,p=!0,this.remainNow[e]=c,this.remT[e]=c/r;else{let n=this.goalCell[e];if(this.scr[yv]=this.goalX[e],this.scr[bv]=this.goalZ[e],n<0||!this.steerField(e,l,n,t)){this.destX[e]=i,this.destZ[e]=a,this.remainNow[e]=0;return}u=this.scr[gv]-i,d=this.scr[_v]-a,f=Math.sqrt(u*u+d*d),p=!1;let r=this.destX[e]-this.goalX[e],o=this.destZ[e]-this.goalZ[e];if(this.remainNow[e]=this.scr[vv]+Math.sqrt(r*r+o*o),f<1e-6)return}let m=r*x0;p&&f<=m?(this.pvx[e]=u*b0,this.pvz[e]=d*b0,this.finalStep[e]=1):!p&&f<=m?(this.pvx[e]=u*b0,this.pvz[e]=d*b0):(this.pvx[e]=u/f*r,this.pvz[e]=d/f*r)}steerField(e,t,n,r){let i=t.grid,a=this.px[e],o=this.pz[e],s=this.scr[yv],c=this.scr[bv],l=t.nearest[o1(i,this.px,this.pz,e)];if(l<0)return!1;let u=_1(t,n,r);if(!g1(t,u,l))return!1;let d=u.parent[l];if(d===n)this.scr[gv]=s,this.scr[_v]=c;else{this.scr[gv]=i1(i,d),this.scr[_v]=a1(i,d);let e=this.scr[gv]-a,r=this.scr[_v]-o;if(e*e+r*r<16){let e=u.parent[d],r=e===n?s:i1(i,e),l=e===n?c:a1(i,e);s1[0]=a,s1[1]=o,s1[2]=r,s1[3]=l,s1[4]=t.rCheck,l1(i)&&(d=e,this.scr[gv]=r,this.scr[_v]=l)}}let f=this.scr[gv]-a,p=this.scr[_v]-o;return this.scr[vv]=u.g[d]*i.cs+Math.sqrt(f*f+p*p),!0}buildGrid(){let e=this.gridRes,t=this.grid.half,n=1/C0,{gStart:r,gFill:i,gItems:a,gCell:o,alive:s,px:c,pz:l}=this,u=this.slotEnd;r.fill(0);for(let i=0;i<u;i++){if(!s[i])continue;let a=Math.floor((c[i]+t)*n),u=Math.floor((l[i]+t)*n);a<0?a=0:a>=e&&(a=e-1),u<0?u=0:u>=e&&(u=e-1);let d=u*e+a;o[i]=d,r[d+1]++}let d=e*e;for(let e=0;e<d;e++)r[e+1]+=r[e],i[e]=r[e];for(let e=0;e<u;e++)s[e]&&(a[i[o[e]]++]=e)}gather(e,t){let n=t===hv,r=t===hv?w0:t===mv?2*this.maxRadius+2.3:2.4,i=this.px[e],a=this.pz[e],o=r*r,s=this.grid.half,c=this.gridRes,l=1/C0,u=Math.floor((i-r+s)*l),d=Math.floor((i+r+s)*l),f=Math.floor((a-r+s)*l),p=Math.floor((a+r+s)*l);u<0&&(u=0),f<0&&(f=0),d>=c&&(d=c-1),p>=c&&(p=c-1);let{gStart:m,gItems:h,alive:g,px:_,pz:v,nbIdx:y,nbD2:b,nbKey:x,pvx:S,pvz:C,mob:w}=this,T=S[e],E=C[e],D=0;for(let t=f;t<=p;t++)for(let r=u;r<=d;r++){let s=t*c+r;for(let t=m[s],r=m[s+1];t<r;t++){let r=h[t];if(r===e||!g[r])continue;let s=_[r]-i,c=v[r]-a,l=s*s+c*c;if(l>=o)continue;let u=l,d;if(n&&w[r]===oy&&T*S[r]+E*C[r]<0&&s*T+c*E>0&&(u=l*.2),D<T0)d=D++;else if(u>=x[D-1])continue;else d=D-1;for(;d>0&&x[d-1]>u;)x[d]=x[d-1],b[d]=b[d-1],y[d]=y[d-1],d--;x[d]=u,b[d]=l,y[d]=r}}return D}markAwake(){let{wake:e,alive:t,mob:n,vx:r,vz:i,gCell:a}=this,o=this.gridRes,s=Math.ceil((2*this.maxRadius+2.3)/C0);e.fill(0);for(let c=0,l=this.slotEnd;c<l;c++){if(!t[c])continue;let l=n[c];if(l!==oy&&(l!==ay||r[c]===0&&i[c]===0))continue;let u=a[c],d=u%o,f=(u-d)/o,p=d-s<0?0:d-s,m=d+s>=o?o-1:d+s,h=f-s<0?0:f-s,g=f+s>=o?o-1:f+s;for(let t=h;t<=g;t++)for(let n=p,r=t*o;n<=m;n++)e[r+n]=1}}neighbours(e){let t=this.tick,n=e*T0,{nbIdx:r,nbD2:i,nbc:a,px:o,pz:s,alive:c}=this;if(this.nbcTick[e]===t-1&&(e+t&1)==1){let t=this.nbcN[e],l=o[e],u=s[e],d=0;for(let e=0;e<t;e++){let t=a[n+e];if(!c[t])continue;let f=o[t]-l,p=s[t]-u;r[d]=t,i[d]=f*f+p*p,d++}return d}let l=this.gather(e,hv);for(let e=0;e<l;e++)a[n+e]=r[e];return this.nbcN[e]=l,this.nbcTick[e]=t,l}steer(e){let t=this.mob[e];if(this.nvx[e]=0,this.nvz[e]=0,this.softWant[e]=0,this.jam[e]=0,t===sy)return;let n=this.kind[e],r=this.kRadius[n],i=this.team[e],a=this.kAir[n],o=this.group[e],s=this.kSpeed[n],{px:c,pz:l,vx:u,vz:d,mob:f,nbIdx:p,nbD2:m,kRadius:h,kind:g,pvx:_,pvz:v,group:y}=this,b=c[e],x=l[e],S=u[e],C=d[e],w=_[e],T=v[e],E,D=0,O=!1;if(t===ay){if(!this.wake[this.gCell[e]])return;E=this.gather(e,mv);let t=!1,n=0,o=0,y=0;O=!1;let S=this.offPost[e]===1;for(let s=0;s<E;s++){let C=p[s];if(this.team[C]!==i||this.kAir[g[C]]!==a)continue;let w=b-c[C],T=x-l[C],E=Math.sqrt(m[s]),D=r+h[g[C]];if(f[C]===oy){if(this.polite[C]&&!S)continue;let r=_[C],i=v[C],a=Math.sqrt(r*r+i*i);if(a<1e-6)continue;let s=r/a,c=i/a,l=w*s+T*c,u=s*T-c*w;this.polite[C]||(O=!0,E-D<.9&&(y=1));let d=D+.3,f=u<0?-u:u;if(l>-.3&&l<2.6&&f<d&&l-D<this.remT[C]*a){t=!0;let r=u>0?1:u<0||e+C&1?-1:1,i=1.25-f/d;n+=(-c*r+s*.15)*i,o+=(s*r+c*.15)*i}}else if(E-D<.15&&(u[C]!==0||d[C]!==0)){let e=w*u[C]+T*d[C];if(e>.3*E&&E>1e-6){t=!0;let r=Math.sqrt(u[C]*u[C]+d[C]*d[C]),i=.7*e/(E*r);n+=u[C]/r*i,o+=d[C]/r*i}}}if(this.softWant[e]=y,!t)return;D=y;let C=Math.sqrt(n*n+o*o);if(C>1e-6){let e=s*(C<1?C:1)/C;w=n*e,T=o*e}}else E=this.neighbours(e);let k=this.remT[e],A=w*w+T*T,j=this.soft,M=j[e],N=i0,P=D,F=0,I=!1;a0(),a||this.addWalls(e);for(let n=0;n<E;n++){let s=p[n];if(this.kAir[g[s]]!==a)continue;let E=f[s],D=this.team[s]===i,O=o!==0&&y[s]===o,L=r+h[g[s]],R,z;if(E===oy){if(t===ay){if(!D||this.polite[s]&&!this.offPost[e])continue;R=1,z=tv,this.remT[s]<z&&(z=this.remT[s])}else{R=.5,z=E0;let e=_[s],t=v[s],r=w*e+T*t;r<0&&r*r>.09*A*(e*e+t*t)&&(c[s]-b)*w+(l[s]-x)*T>0&&(I=!0,D&&!O&&(P=1)),Math.sqrt(m[n])-L<.6&&(F=1)}}else E===ay&&D?(t===oy?this.polite[e]?R=this.offPost[s]?nv:1:(R=nv,!O&&Math.sqrt(m[n])-L<.9&&(P=1)):R=.5,z=ev):(R=1,z=ev);D&&!O&&(L*=M>j[s]?M:j[s]),t===oy&&k<z&&(z=k),z<x0&&(z=x0),N[0]=c[s]-b,N[1]=l[s]-x,N[2]=S,N[3]=C,N[4]=u[s],N[5]=d[s],N[6]=L+av,N[7]=1/z,N[8]=R,s0(b0,e<s?1:-1)}if(this.softWant[e]=P,this.jam[e]=F,I&&(this.nbcTick[e]=-1e5),I&&A>1e-9){let e=Math.sqrt(A),t=w-T*iv,n=T+w*iv,r=Math.sqrt(t*t+n*n);w=t/r*e,T=n/r*e}N[0]=w,N[1]=T,N[2]=s,f0();let L=r0[0],R=r0[1];t===ay&&(L*L+R*R<.05*.05?R=L=0:O?(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.tick,this.resigned[e]=0,this.swaps[e]=0):this.settle[e]===0&&(this.resigned[e]||(this.settle[e]=1,this.patience[e]=12))),this.polite[e]&&L*L+R*R<.05*.05&&(R=L=0);let z=this.kAccelDt[n];if(z!==1/0){let e=L-S,t=R-C,n=Math.sqrt(e*e+t*t);n>z&&(L=S+e/n*z,R=C+t/n*z)}this.nvx[e]=L,this.nvz[e]=R}addWalls(e){let t=this.px[e],n=this.pz[e],r=this.kRadius[this.kind[e]],i=this.grid,a=i.res,o=i.cs,s=i.half,c=i.blocked,l=(t+s)*i.invCs,u=(n+s)*i.invCs,d=Math.floor(l),f=Math.floor(u);if(d>=0&&f>=0&&d<a&&f<a&&i.clearance[f*a+d]>r+.75*o+.3)return;let p=r+.3,m=Math.floor(p*i.invCs)+1,h=this.kSpeed[this.kind[e]]*.5;for(let e=f-m;e<=f+m;e++)for(let t=d-m;t<=d+m;t++){if(t>=0&&e>=0&&t<a&&e<a&&!c[e*a+t])continue;let n=l<t?-1:+(l>t+1),i=u<e?-1:+(u>e+1);if(n===0&&i===0||n!==0&&i!==0&&(this.solid(t+n,e)||this.solid(t,e+i)))continue;let s=n<0?t:n>0?t+1:l,d=i<0?e:i>0?e+1:u,f=(l-s)*o,m=(u-d)*o,g=Math.sqrt(f*f+m*m);if(g>=p||g<1e-9)continue;let _=(r-g)*b0;_>h&&(_=h),i0[0]=f/g,i0[1]=m/g,i0[2]=_,o0()}}solid(e,t){let n=this.grid.res;return e<0||t<0||e>=n||t>=n||this.grid.blocked[t*n+e]===1}integrate(){let e=this.slotEnd,{alive:t,px:n,pz:r,ppx:i,ppz:a,nvx:o,nvz:s,vx:c,vz:l,mob:u,kRadius:d,kind:f,team:p,gStart:m,gItems:h,gCell:g,soft:_,group:v,polite:y,offPost:b}=this;for(let i=0;i<e;i++)t[i]&&(n[i]+=o[i]*x0,r[i]+=s[i]*x0);let x=this.gridRes;for(let i=0;i<e;i++){if(!t[i])continue;let e=g[i],a=e%x,o=(e-a)/x,s=d[f[i]],c=o>0?o-1:0,l=o<x-1?o+1:o,S=a>0?a-1:0,C=a<x-1?a+1:a;for(let e=c;e<=l;e++)for(let a=S;a<=C;a++){let o=e*x+a;for(let e=m[o],a=m[o+1];e<a;e++){let a=h[e];if(a<=i||!t[a]||this.kAir[f[a]]!==this.kAir[f[i]])continue;let o=p[i]===p[a],c=s+d[f[a]];o&&(v[i]===0||v[i]!==v[a])&&(c*=_[i]>_[a]?_[i]:_[a]);let l=n[a]-n[i],m=r[a]-r[i],g=l*l+m*m;if(g>=c*c)continue;let x=Math.sqrt(g),S=c-x;if(S<=iy)continue;x<1e-9&&(l=1,m=0,x=1);let C=u[i]===sy||u[i]===ay&&!o?0:1,w=u[a]===sy||u[a]===ay&&!o?0:1;C+w===0?(C=1,w=1):o&&u[i]!==u[a]&&(u[i]===oy&&w?y[i]&&!b[a]?w=0:C=.25:u[a]===oy&&C&&(y[a]&&!b[i]?C=0:w=.25));let T=(S-iy)*.8/(x*(C+w));n[i]-=l*T*C,r[i]-=m*T*C,n[a]+=l*T*w,r[a]+=m*T*w}}}for(let o=0;o<e;o++)t[o]&&(this.pushOutOfWalls(o),c[o]=(n[o]-i[o])*b0,l[o]=(r[o]-a[o])*b0)}pushOutOfWalls(e){let t=this.kRadius[this.kind[e]],n=this.grid,r=n.res,i=n.cs,a=n.half,o=n.blocked;if(this.kAir[this.kind[e]]){let n=a-t;this.px[e]<-n?this.px[e]=-n:this.px[e]>n&&(this.px[e]=n),this.pz[e]<-n?this.pz[e]=-n:this.pz[e]>n&&(this.pz[e]=n);return}let s=(this.px[e]+a)*n.invCs,c=(this.pz[e]+a)*n.invCs,l=Math.floor(s),u=Math.floor(c),d=l>=0&&u>=0&&l<r&&u<r;if(d&&n.clearance[u*r+l]>t+.75*i)return;if(!d||o[u*r+l]){let t=this.kLayer[this.kind[e]].nearest[o1(n,this.px,this.pz,e)];t>=0&&(this.px[e]=i1(n,t),this.pz[e]=a1(n,t));return}let f=t*n.invCs,p=Math.floor(f)+1,m=!1;for(let e=0;e<2;e++){for(let e=u-p;e<=u+p;e++)for(let t=l-p;t<=l+p;t++){if(t>=0&&e>=0&&t<r&&e<r&&!o[e*r+t])continue;let n=s<t?t:s>t+1?t+1:s,i=c<e?e:c>e+1?e+1:c,a=s-n,l=c-i,u=a*a+l*l;if(u>=f*f||u<1e-18)continue;let d=Math.sqrt(u),p=(f-d)/d;s+=a*p,c+=l*p,m=!0}if(!m)break;l=Math.floor(s),u=Math.floor(c)}m&&(this.px[e]=s*i-a,this.pz[e]=c*i-a)}post(e,t){let n=this.kind[e],r=this.mob[e],i=this.vx[e],a=this.vz[e],o=i*i+a*a;if(this.following[e]){let n=this.destX[e]-this.px[e],r=this.destZ[e]-this.pz[e],o=n*n+r*r,s=o<=sv*sv;if(!s){let n=this.remainNow[e];if(n<this.bestRemain[e]-.04)this.bestRemain[e]=n,this.stuck[e]=0;else{let n=++this.stuck[e],r=this.arriveR[e];if(this.jam[e]&&(this.jamTick[e]=t),n>lv&&o<r*r)s=!0;else if(n>(t-this.jamTick[e]<90?dv:uv)){let t=this.pvx[e],n=this.pvz[e];i*t+a*n>.5*(t*t+n*n)?this.stuck[e]=240:s=!0}}}if(s){let n=o>sv*sv&&this.stuck[e]<=uv,r=o>sv*sv&&!n,i=this.destX[e],a=this.destZ[e];this.finishOrder(e,t),r&&this.oType[e]===J.None&&(this.resigned[e]=1),n&&this.oType[e]===J.None&&!this.claimed(e,i,a)&&(this.anchorX[e]=i,this.anchorZ[e]=a,this.unsettle(e,t))}}else if(this.homing[e]){let n=this.anchorX[e]-this.px[e],r=this.anchorZ[e]-this.pz[e],i=n*n+r*r,a=Math.sqrt(i);a<=sv?(this.settle[e]=0,this.returning[e]=0):a<this.bestRemain[e]-.04?(this.bestRemain[e]=a,this.stuck[e]=0):++this.stuck[e]>20&&(this.returning[e]=0,this.calmTick[e]=t-15,--this.settle[e]===0&&this.resign(e))}let s=this.soft[e];this.softWant[e]?(s-=.05)<rv&&(s=rv):s<1&&(s+=.02)>1&&(s=1),this.soft[e]=s;let c=0,l=0,u=!1;if(this.wantFace[e])c=this.wfx[e],l=this.wfz[e],u=!0;else if(o>1){let e=Math.sqrt(o);c=i/e,l=a/e,u=!0}if(u){if(this.kTurnInstant[n])this.fx[e]=c,this.fz[e]=l;else{let t=this.fx[e],r=this.fz[e];if(t*c+r*l>=this.kTurnCos[n])this.fx[e]=c,this.fz[e]=l;else{let i=this.kTurnCos[n],a=t*l-r*c>=0?this.kTurnSin[n]:-this.kTurnSin[n],o=t*i-r*a,s=t*a+r*i,u=Math.sqrt(o*o+s*s);this.fx[e]=o/u,this.fz[e]=s/u}}}r===ay&&this.oType[e]===J.None&&this.setState(e,o>.25?p0.Moving:p0.Idle,t)}rand(){return ht(pt(this.seed,this.randCounter++))}};function vy(e){return new _y(e)}var yy={command:67,tactical:23,macro:3.6},by=2.8,xy=82,Sy=Math.PI/180;function Cy(e){let t=c(Math.log(by),Math.log(yy.tactical),Math.log(e));return s(11*Sy,42*Sy,t)}function wy(e){return s(1.15,0,c(Math.log(by),Math.log(12),Math.log(e)))}var Ty=0;function Ey(e,t,n,r,i){let a=4*Math.LN2/Math.max(r,1e-5)/2,o=e-t,s=n+o*a,c=Math.exp(-a*i);return Ty=c*(n-s*a*i),c*(o+s*i)+t}var e2=class t{goalX=0;goalZ=0;goalDist=yy.tactical;goalYaw=0;x=0;z=0;dist=yy.tactical;yaw=0;groundY=0;vx=0;vz=0;vd=0;vyaw=0;vg=0;fovY=30*Sy;near=.25;bound=180;aspect=16/9;pose=null;eye=r.create();target=r.create();view=i.create();proj=i.create();viewProj=i.create();invViewProj=i.create();static UP=r.create(0,1,0);setPreset(e,t=!1){this.goalDist=yy[e],t&&this.snap()}lookAt(e,t,n=!1){this.goalX=e,this.goalZ=t,n&&this.snap()}snap(){this.x=this.goalX,this.z=this.goalZ,this.dist=this.goalDist,this.yaw=this.goalYaw,this.vx=this.vz=this.vd=this.vyaw=this.vg=0}pan(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);this.goalX+=-e*r+t*n,this.goalZ+=e*n+t*r,this.goalX=a(this.goalX,-this.bound,this.bound),this.goalZ=a(this.goalZ,-this.bound,this.bound)}zoomBy(e,t){let n=this.goalDist;if(this.goalDist=a(n*e,by,xy),t){let e=1-this.goalDist/n;this.goalX=a(this.goalX+(t[0]-this.goalX)*e,-this.bound,this.bound),this.goalZ=a(this.goalZ+(t[2]-this.goalZ)*e,-this.bound,this.bound)}}update(n,a){let o=.07;this.x=Ey(this.x,this.goalX,this.vx,o,n),this.vx=Ty,this.z=Ey(this.z,this.goalZ,this.vz,o,n),this.vz=Ty,this.yaw=Ey(this.yaw,this.goalYaw,this.vyaw,o,n),this.vyaw=Ty;let s=Ey(Math.log(this.dist),Math.log(this.goalDist),this.vd,.09,n);this.vd=Ty,this.dist=Math.exp(s);let c=a?e(a,this.x,this.z):0;this.groundY=Ey(this.groundY,c,this.vg,.12,n),this.vg=Ty;let l=this.pose?this.pose.pitch:Cy(this.dist),u=this.groundY+(this.pose?this.pose.height:wy(this.dist)),d=Math.cos(l)*this.dist,f=Math.sin(l)*this.dist,p=Math.sin(this.yaw),m=Math.cos(this.yaw);if(r.set(this.target,this.x,u,this.z),r.set(this.eye,this.x-p*d,u+f,this.z-m*d),a){let t=e(a,this.eye[0],this.eye[2])+.4;this.eye[1]<t&&(this.eye[1]=t)}i.lookAt(this.view,this.eye,this.target,t.UP),i.perspectiveReverseZ(this.proj,this.fovY,this.aspect,this.near),i.mul(this.viewProj,this.proj,this.view),i.invert(this.invViewProj,this.viewProj)}screenRay(e,t,n,a,o){let s=e/n*2-1,c=1-t/a*2;r.set(o,s,c,.5);let l=i.transformPoint(o,this.invViewProj,o);return r.sub(l,l,this.eye),r.normalize(l,l)}pickGround(n,i,a,o,s,c){let l=this.screenRay(n,i,a,o,t.tmp),u=this.eye;if(!c){if(l[1]>=-1e-5)return!1;let e=-u[1]/l[1];return r.addScaled(s,u,l,e),!0}let d=0,f=0,p=Math.max(.25,this.dist*.02),m=!1;for(;f<600;)if(d=f,f+=p,p*=1.03,u[1]+l[1]*f<e(c,u[0]+l[0]*f,u[2]+l[2]*f)){m=!0;break}if(!m)return!1;for(let t=0;t<24;t++){let t=(d+f)*.5;u[1]+l[1]*t<e(c,u[0]+l[0]*t,u[2]+l[2]*t)?f=t:d=t}return r.addScaled(s,u,l,(d+f)*.5),!0}static tmp=r.create();project(e,t,n,r){let i=this.viewProj,a=e[0],o=e[1],s=e[2],c=i[3]*a+i[7]*o+i[11]*s+i[15];return c<=1e-6?!1:(r[0]=((i[0]*a+i[4]*o+i[8]*s+i[12])/c*.5+.5)*t,r[1]=(.5-(i[1]*a+i[5]*o+i[9]*s+i[13])/c*.5)*n,r[2]=c,!0)}pixelsFor(e,t,n){return e/(2*Math.hypot(t[0]-this.eye[0],t[1]-this.eye[1],t[2]-this.eye[2])*Math.tan(this.fovY*.5))*n}},t2=3.4,n2=.07,r2=.06,i2=[[16,8.2,1.7],[16,2.6,5]],a2=class{count=0;inFlight=0;capacity;shooter;team;birth;started;sx;sy;sz;dx;dy;dz;ex;ey;ez;len;constructor(e){this.capacity=e,this.shooter=new Int32Array(e),this.team=new Uint8Array(e),this.birth=new Float32Array(e),this.started=new Uint8Array(e);let t=()=>new Float32Array(e);this.sx=t(),this.sy=t(),this.sz=t(),this.dx=t(),this.dy=t(),this.dz=t(),this.ex=t(),this.ey=t(),this.ez=t(),this.len=t()}clear(){this.count=0,this.inFlight=0}add(e,t,n,r,i,a){this.count>=this.capacity&&this.remove(0);let o=this.count++;this.shooter[o]=e,this.team[o]=t,this.birth[o]=n,this.started[o]=0,this.ex[o]=r,this.ey[o]=i,this.ez[o]=a}start(e,t,n,r){let i=this.ex[e]-t,a=this.ey[e]-n,o=this.ez[e]-r,s=Math.hypot(i,a,o);s>1e-4?(i/=s,a/=s,o/=s):(a=i=0,o=1),this.sx[e]=t,this.sy[e]=n,this.sz[e]=r,this.dx[e]=i,this.dy[e]=a,this.dz[e]=o,this.len[e]=s,this.started[e]=1}remove(e){let t=--this.count;e!==t&&(this.shooter[e]=this.shooter[t],this.team[e]=this.team[t],this.birth[e]=this.birth[t],this.started[e]=this.started[t],this.sx[e]=this.sx[t],this.sy[e]=this.sy[t],this.sz[e]=this.sz[t],this.dx[e]=this.dx[t],this.dy[e]=this.dy[t],this.dz[e]=this.dz[t],this.ex[e]=this.ex[t],this.ey[e]=this.ey[t],this.ez[e]=this.ez[t],this.len[e]=this.len[t])}life(e){return(this.len[e]+t2)/95+r2}emit(e,t,n){for(let t=this.count-1;t>=0;t--)this.started[t]&&e-this.birth[t]>this.life(t)&&this.remove(t);let r=t.data,i=n.data,a=0;for(let o=0;o<this.count;o++){if(!this.started[o])continue;let s=Math.max(0,e-this.birth[o]),c=i2[this.team[o]]??i2[0],l=this.sx[o],u=this.sy[o],d=this.sz[o],f=this.dx[o],p=this.dy[o],m=this.dz[o],h=this.len[o],g=s*95+.5,_=g<h?g:h,v=Math.max(0,g-t2);if(v<h&&a++,v<h&&t.count<t.capacity){let e=t.count++*12;r[e]=l+f*v,r[e+1]=u+p*v,r[e+2]=d+m*v,r[e+3]=.032,r[e+4]=l+f*_,r[e+5]=u+p*_,r[e+6]=d+m*_,r[e+7]=0,r[e+8]=c[0],r[e+9]=c[1],r[e+10]=c[2],r[e+11]=0}if(s<.07){let e=1-s/n2;if(t.count<t.capacity){let n=t.count++*12;r[n]=l-f*.04,r[n+1]=u-p*.04,r[n+2]=d-m*.04,r[n+3]=.1,r[n+4]=l+f*.46,r[n+5]=u+p*.46,r[n+6]=d+m*.46,r[n+7]=1,r[n+8]=22*e,r[n+9]=13*e,r[n+10]=4.5*e,r[n+11]=0}if(n.count<n.capacity){let t=n.count++*8;i[t]=l+f*.25,i[t+1]=u+p*.25+.05,i[t+2]=d+m*.25,i[t+3]=4.5,i[t+4]=5.5*e,i[t+5]=3.4*e,i[t+6]=1.3*e,i[t+7]=0}}let y=s-h/95;if(y>=0&&y<.06&&t.count<t.capacity){let e=1-y/r2,n=t.count++*12,i=this.ex[o],a=this.ey[o],s=this.ez[o];r[n]=i-f*.18,r[n+1]=a-p*.18,r[n+2]=s-m*.18,r[n+3]=.07,r[n+4]=i+f*.1,r[n+5]=a+p*.1,r[n+6]=s+m*.1,r[n+7]=1,r[n+8]=c[0]*.9*e,r[n+9]=c[1]*.9*e,r[n+10]=c[2]*.9*e,r[n+11]=0}}this.inFlight=a}},o2=.55,s2={Move:0,Attack:1,Patrol:2},c2=class{count=0;capacity;x;y;z;birth;kind;constructor(e=16){this.capacity=e,this.x=new Float32Array(e),this.y=new Float32Array(e),this.z=new Float32Array(e),this.birth=new Float32Array(e),this.kind=new Uint8Array(e)}clear(){this.count=0}add(e,t,n,r,i){this.count>=this.capacity&&this.remove(0);let a=this.count++;this.x[a]=e,this.y[a]=t,this.z[a]=n,this.kind[a]=r,this.birth[a]=i}remove(e){let t=--this.count;for(let n=e;n<t;n++)this.x[n]=this.x[n+1],this.y[n]=this.y[n+1],this.z[n]=this.z[n+1],this.kind[n]=this.kind[n+1],this.birth[n]=this.birth[n+1]}prune(e){for(let t=this.count-1;t>=0;t--)e-this.birth[t]>.55&&this.remove(t)}progress(e,t){let n=(t-this.birth[e])/o2;return n<0?0:n>1?1:n}},l2=class{sat;res;cell;half;hf;constructor(e,t,n=null){let r=e.res;this.res=r,this.cell=e.cell,this.half=t*.5,this.hf=n;let i=this.sat=new Int32Array((r+1)*(r+1));for(let t=0;t<r;t++){let n=0;for(let a=0;a<r;a++)n+=+!e.data[t*r+a],i[(t+1)*(r+1)+a+1]=i[t*(r+1)+a+1]+n}}blockedIn(e,t,n,r=n){let i=this.res,a=Math.floor((e-n+this.half)/this.cell),o=Math.floor((e+n+this.half)/this.cell),s=Math.floor((t-r+this.half)/this.cell),c=Math.floor((t+r+this.half)/this.cell),l=Math.max(0,a),u=Math.max(0,s),d=Math.min(i-1,o),f=Math.min(i-1,c),p=(o-a+1)*(c-s+1);if(d<l||f<u)return p;let m=this.sat,h=i+1,g=(d-l+1)*(f-u+1);return m[(f+1)*h+d+1]-m[u*h+d+1]-m[(f+1)*h+l]+m[u*h+l]+(p-g)}relief(t,n,r,i=r){if(!this.hf)return 0;let a=1/0,o=-1/0;for(let s=-3;s<=3;s++)for(let c=-3;c<=3;c++){let l=e(this.hf,t+c*r/3,n+s*i/3);l<a&&(a=l),l>o&&(o=l)}return o-a}find(e,t,n,r,i,a,o){let s=Math.ceil(a/2),c=1/0,l=!1;for(let a=-s;a<=s;a++)for(let u=-s;u<=s;u++){let d=u*u+a*a;if(d>=c||d>s*s)continue;let f=e+u*2,p=t+a*2;this.blockedIn(f,p,n,r)>0||this.relief(f,p,n,r)>i||(c=d,o[0]=f,o[1]=p,l=!0)}return l}};function u2(e,t,n,r,i,a,o=1/0){let s=e.res,c=t*.5,l=t=>Math.floor((t+c)/e.cell),u=l(n),d=l(r),f=l(i),p=l(a),m=(e,t)=>e>=0&&t>=0&&e<s&&t<s;if(!m(u,d)||!m(f,p)||!e.data[d*s+u]||!e.data[p*s+f])return 1/0;let h=new Int32Array(s*s).fill(-1),g=new Int32Array(s*s),_=o/e.cell,v=0,y=0;h[d*s+u]=0,g[y++]=d*s+u;let b=p*s+f;for(;v<y;){let t=g[v++],n=h[t];if(t===b)return n*e.cell;if(n>=_)continue;let r=t%s,i=(t-r)/s;r>0&&e.data[t-1]&&h[t-1]<0&&(h[t-1]=n+1,g[y++]=t-1),r<s-1&&e.data[t+1]&&h[t+1]<0&&(h[t+1]=n+1,g[y++]=t+1),i>0&&e.data[t-s]&&h[t-s]<0&&(h[t-s]=n+1,g[y++]=t-s),i<s-1&&e.data[t+s]&&h[t+s]<0&&(h[t+s]=n+1,g[y++]=t+s)}return 1/0}function d2(e,t,n,r,i,a,o,s){let c=Math.ceil(e/t),l=o,u=-a;for(let d=0;d<e;d++){let e=d%t,f=Math.floor(d/t),p=(e-(t-1)/2)*n,m=((c-1)/2-f)*n;s[d*2]=r+l*p+a*m,s[d*2+1]=i+u*p+o*m}}var f2=t,p2={None:0,Alive:1,Corpse:2},m2=1.2,h2=class{world;hf;map;maxUnits;open;sim;view;conversion;onConversion=null;pending=[];simMs=0;volleyTick=-1e3;shotsThisTick=0;vis;visId;visTeam;fresh;shot;hit;hitDirX;hitDirZ;hitTime;deathTime;deathX;deathZ;deathYaw;selected;selectedCount=0;selTime;hovered=-1;activeGroup=-1;rx;ry;rz;groups=[];groupCount=new Int32Array(10);tracers=new a2(512);markers=new c2(16);renderT=0;scratch;constructor(e,t=512){this.world=e,this.hf=e.height,this.maxUnits=t,this.map={size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},this.open=new l2(e.walk,e.size,e.height);let n=()=>new Uint8Array(t),r=()=>new Float32Array(t);this.vis=n(),this.visId=new Int32Array(t),this.visTeam=n(),this.fresh=n(),this.shot=n(),this.hit=n(),this.hitDirX=r(),this.hitDirZ=r(),this.hitTime=r(),this.deathTime=r(),this.deathX=r(),this.deathZ=r(),this.deathYaw=r(),this.selected=n(),this.selTime=r(),this.rx=r(),this.ry=r(),this.rz=r();for(let e=0;e<10;e++)this.groups.push(new Int32Array(t));this.scratch=new Float32Array(t*2),this.reset(1)}reset(e){this.sim=vy({map:this.map,seed:e,maxUnits:this.maxUnits}),this.view=this.sim.view,this.conversion=Sr(this.world);for(let e of this.world.starts)this.conversion.addSource(e.x,e.z,e.team,34);this.onConversion?.(this.conversion),this.pending.length=0,this.vis.fill(0),this.fresh.fill(0),this.shot.fill(0),this.hit.fill(0),this.hitTime.fill(-1),this.selected.fill(0),this.selectedCount=0,this.groupCount.fill(0),this.hovered=-1,this.activeGroup=-1,this.tracers.clear(),this.markers.clear(),this.renderT=0,this.simMs=0,this.volleyTick=-1e3}groundY(t,n){return e(this.hf,t,n)}spawn(e,t,n){let r=this.sim.spawn(v0.Rush,e,t,n);return r>=0&&this.occupy(this.sim.slotOf(r),r,e),r}occupy(e,t,n){e<0||(this.vis[e]=p2.Alive,this.visId[e]=t,this.visTeam[e]=n,this.fresh[e]=1,this.shot[e]=0,this.hit[e]=0,this.hitTime[e]=-1,this.selected[e]&&(this.selected[e]=0,this.selectedCount--))}spawnSquad(e,t,n,r,i,a,o=6,s=1.5){let c=this.scratch;d2(t,o,s,n,r,i,a,c);let l=new Int32Array(t),u=0;for(let n=0;n<t;n++){let t=c[n*2],r=c[n*2+1];if(this.open.blockedIn(t,r,.45)>0)continue;let i=this.spawn(e,t,r);i>=0&&(l[u++]=i)}return l.subarray(0,u)}animSeed(e){return pt(this.visId[e],this.sim.seed)}issue(e){this.pending.push(e)}get pendingCommands(){return this.pending.length}step(){let e=performance.now(),t=this.sim;t.step(this.pending.length>0?this.pending:void 0),this.pending.length=0,this.conversion.step();let n=(t.tick-1)*f2,r=t.events,i=this.view,a=0;for(let e=0;e<r.count;e++){let t=r.unitSlot[e];switch(r.type[e]){case m0.Spawn:(this.vis[t]!==p2.Alive||this.visId[t]!==r.unit[e])&&this.occupy(t,r.unit[e],i.team[t]);break;case m0.Shot:{this.shot[t]=1,a++;let o=r.x1[e],s=r.z1[e];this.tracers.add(t,i.team[t],n,o,this.groundY(o,s)+m2,s);break}case m0.Hit:{let i=r.x1[e]-r.x0[e],a=r.z1[e]-r.z0[e],o=Math.hypot(i,a);o>1e-5?(i/=o,a/=o):(i=0,a=0),this.hit[t]=1,this.hitDirX[t]=i,this.hitDirZ[t]=a,this.hitTime[t]=n;break}case m0.Death:this.vis[t]===p2.Alive&&(this.vis[t]=p2.Corpse,this.deathTime[t]=n,this.deathX[t]=r.x0[e],this.deathZ[t]=r.z0[e],this.deathYaw[t]=Math.atan2(r.x1[e],r.z1[e]),this.selected[t]&&(this.selected[t]=0,this.selectedCount--))}}this.shotsThisTick=a,a>=4&&(this.volleyTick=t.tick),this.simMs=performance.now()-e}release(e){this.vis[e]===p2.Corpse&&(this.vis[e]=p2.None)}clearSelection(){this.activeGroup=-1,this.selectedCount>0&&(this.selected.fill(0),this.selectedCount=0)}setSelected(e,t){this.vis[e]===p2.Alive&&this.selected[e]===1!==t&&(this.selected[e]=+!!t,this.selectedCount+=t?1:-1,t&&(this.selTime[e]=this.renderT))}selectIds(e,t=e.length){this.clearSelection();for(let n=0;n<t;n++){let t=this.sim.slotOf(e[n]);t>=0&&this.setSelected(t,!0)}}selectionIds(){let e=new Int32Array(this.selectedCount),t=0,n=this.view.slotEnd;for(let r=0;r<n&&t<e.length;r++)this.selected[r]&&this.vis[r]===p2.Alive&&(e[t++]=this.visId[r]);return t===e.length?e:e.subarray(0,t)}assignGroup(e){let t=this.groups[e],n=0,r=this.view.slotEnd;for(let e=0;e<r;e++)this.selected[e]&&this.vis[e]===p2.Alive&&(t[n++]=this.visId[e]);this.groupCount[e]=n}recallGroup(e){let t=this.groups[e],n=0;for(let r=0;r<this.groupCount[e];r++)this.sim.slotOf(t[r])>=0&&(t[n++]=t[r]);return this.groupCount[e]=n,n!==0&&(this.selectIds(t,n),this.activeGroup=e,!0)}idleCount(e){let t=0,n=this.view,r=n.slotEnd;for(let i=0;i<r;i++)n.alive[i]&&n.team[i]===e&&n.state[i]===p0.Idle&&n.order[i]===J.None&&t++;return t}selectIdle(e){this.clearSelection();let t=this.view,n=t.slotEnd;for(let r=0;r<n;r++)t.alive[r]&&t.team[r]===e&&t.state[r]===p0.Idle&&t.order[r]===J.None&&this.setSelected(r,!0)}selectionCentre(e){let t=0,n=0,r=0,i=this.view.slotEnd;for(let e=0;e<i;e++)this.selected[e]&&this.vis[e]===p2.Alive&&(n+=this.view.x[e],r+=this.view.z[e],t++);return t!==0&&(e[0]=n/t,e[1]=0,e[2]=r/t,!0)}aliveOf(e){let t=0,n=this.view.slotEnd;for(let r=0;r<n;r++)this.view.alive[r]&&this.view.team[r]===e&&t++;return t}},Y=new Float64Array(53),X=new Float64Array(24),g2=Math.PI*2;function _2(e){return(e>Math.PI||e<-Math.PI)&&(e-=g2*Math.round(e/g2)),e}function v2(e,t,n){return e<t?t:e>n?n:e}function y2(e){return e<0?0:e>1?1:e}function b2(e){return(e=e<0?0:e>1?1:e)*e*(3-2*e)}function x2(e,t,n){return b2((n-e)/(t-e))}function S2(e,t,n){return e+(t-e)*n}function C2(e,t,n,r,i){if(r>=.999){let r=Math.exp(-n*i);e[t]=r*(1+n*i),e[t+1]=r*i,e[t+2]=-r*n*n*i,e[t+3]=r*(1-n*i)}else{let a=n*Math.sqrt(1-r*r),o=Math.exp(-r*n*i),s=Math.cos(a*i),c=Math.sin(a*i),l=r*n/a;e[t]=o*(s+l*c),e[t+1]=o*c/a,e[t+2]=-o*c*n*n/a,e[t+3]=o*(s-l*c)}}function w2(e,t,n,r,i){let a=Y[39],o=e[t]-a,s=e[n];e[t]=a+r[i]*o+r[i+1]*s,e[n]=r[i+2]*o+r[i+3]*s}function T2(e,t,n,r){e[t]=n[r],e[t+1]=n[r+1],e[t+2]=n[r+2],e[t+3]=n[r+3]}function E2(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function e4(e,t,n,r,i,a){let o=-n[r],s=-n[r+1],c=-n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function t4(e,t,n,r){let i=Y[33],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o-l*a,e[t+1]=u*a+c*o,e[t+2]=l*o+s*a,e[t+3]=u*o-c*a}function n4(e,t,n,r){let i=Y[34],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=u*a+s*o,e[t+1]=c*o+l*a,e[t+2]=l*o-c*a,e[t+3]=u*o-s*a}function r4(e,t,n,r){let i=Y[35],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o+c*a,e[t+1]=c*o-s*a,e[t+2]=u*a+l*o,e[t+3]=u*o-l*a}function i4(e,t,n,r){let i=Y[36],a=Y[37],o=Math.sqrt(i*i+a*a);if(o<1e-6){(e!==n||t!==r)&&T2(e,t,n,r);return}let s=Math.sin(o*.5)/o,c=Math.cos(o*.5),l=a*s,u=-i*s,d=n[r],f=n[r+1],p=n[r+2],m=n[r+3];e[t]=c*d+l*m-u*f,e[t+1]=c*f+u*d-l*p,e[t+2]=c*p+l*f+u*m,e[t+3]=c*m-l*d-u*p}function a4(e,t){let n=Y[38];e[t]=0,e[t+1]=Math.sin(n*.5),e[t+2]=0,e[t+3]=Math.cos(n*.5)}function o4(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3],o=Math.sqrt(n*n+r*r+i*i+a*a);if(o>1e-12){let s=1/o;e[t]=n*s,e[t+1]=r*s,e[t+2]=i*s,e[t+3]=a*s}else e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=1}function s4(e,t,n,r,i,a){let o=Y[52],s=n[r]*i[a]+n[r+1]*i[a+1]+n[r+2]*i[a+2]+n[r+3]*i[a+3]<0?-o:o,c=1-o;e[t]=n[r]*c+i[a]*s,e[t+1]=n[r+1]*c+i[a+1]*s,e[t+2]=n[r+2]*c+i[a+2]*s,e[t+3]=n[r+3]*c+i[a+3]*s,o4(e,t)}function c4(e,t){let n=Y[0],r=Y[1],i=Y[2],a=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);X[0]=n+c*l+(o*d-s*u),X[1]=r+c*u+(s*l-a*d),X[2]=i+c*d+(a*u-o*l)}function l4(e,t){let n=Y[3],r=Y[4],i=Y[5],a=-e[t],o=-e[t+1],s=-e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);X[0]=n+c*l+(o*d-s*u),X[1]=r+c*u+(s*l-a*d),X[2]=i+c*d+(a*u-o*l)}function u4(e,t){let n=Y[43],r=Y[44],i=Y[45],a=Y[46],o=Y[47],s=Y[48],c=Y[49],l=Y[50],u=Y[51],d=n+o+u;if(d>0){let n=Math.sqrt(d+1)*2;e[t+3]=.25*n,e[t]=(s-l)/n,e[t+1]=(c-i)/n,e[t+2]=(r-a)/n}else if(n>o&&n>u){let d=Math.sqrt(1+n-o-u)*2;e[t+3]=(s-l)/d,e[t]=.25*d,e[t+1]=(a+r)/d,e[t+2]=(c+i)/d}else if(o>u){let d=Math.sqrt(1+o-n-u)*2;e[t+3]=(c-i)/d,e[t]=(a+r)/d,e[t+1]=.25*d,e[t+2]=(l+s)/d}else{let d=Math.sqrt(1+u-n-o)*2;e[t+3]=(r-a)/d,e[t]=(c+i)/d,e[t+1]=(l+s)/d,e[t+2]=.25*d}}var d4=new Float64Array(576);function f4(e,t,n,r,i,a,o){let s=Math.hypot(t,n,r);t/=s,n/=s,r/=s;let c=i*t+a*n+o*r;i-=t*c,a-=n*c,o-=r*c,s=Math.hypot(i,a,o),i/=s,a/=s,o/=s;let l=e*9;d4[l]=t,d4[l+1]=n,d4[l+2]=r,d4[l+3]=i,d4[l+4]=a,d4[l+5]=o,d4[l+6]=n*o-r*a,d4[l+7]=r*i-t*o,d4[l+8]=t*a-n*i}function p4(e,t,n){let r=Y[6],i=Y[7],a=Y[8],o=Y[9],s=Y[10],c=Y[11],l=o*r+s*i+c*a;o-=r*l,s-=i*l,c-=a*l;let u=Math.sqrt(o*o+s*s+c*c);if(u<1e-6){Math.abs(i)<.9?(o=-a,s=0,c=r):(o=1,c=s=0);let e=o*r+s*i+c*a;o-=r*e,s-=i*e,c-=a*e,u=Math.sqrt(o*o+s*s+c*c)}o/=u,s/=u,c/=u;let d=i*c-a*s,f=a*o-r*c,p=r*s-i*o,m=n*9,h=d4,g=h[m],_=h[m+1],v=h[m+2],y=h[m+3],b=h[m+4],x=h[m+5],S=h[m+6],C=h[m+7],w=h[m+8];Y[43]=r*g+o*y+d*S,Y[44]=i*g+s*y+f*S,Y[45]=a*g+c*y+p*S,Y[46]=r*_+o*b+d*C,Y[47]=i*_+s*b+f*C,Y[48]=a*_+c*b+p*C,Y[49]=r*v+o*x+d*w,Y[50]=i*v+s*x+f*w,Y[51]=a*v+c*x+p*w,u4(e,t)}function m4(){let e=Y[12],t=Y[13],n=Y[14],r=Y[15],i=Y[16],a=Y[17],o=Y[18],s=Y[19],c=Y[20],l=Y[21],u=Y[22],d=Y[23],f=r-e,p=i-t,m=a-n,h=Math.sqrt(f*f+p*p+m*m),g=o+s;if(X[9]=h/g,h<1e-6)f=0,p=-1,m=0,h=1e-6;else{let e=1/h;f*=e,p*=e,m*=e}let _=Math.abs(o-s)+.02,v=g*d,y=h<_?_:h>v?v:h,b=c*f+l*p+u*m,x=c-f*b,S=l-p*b,C=u-m*b,w=Math.sqrt(x*x+S*S+C*C);w<1e-5&&(Math.abs(p)<.9?(x=-f*p,S=1-p*p,C=-m*p):(x=1-f*f,S=-p*f,C=-m*f),w=Math.sqrt(x*x+S*S+C*C)),x/=w,S/=w,C/=w;let T=(o*o+y*y-s*s)/(2*o*y),E=o*T,D=o*Math.sqrt(Math.max(0,1-T*T));X[0]=e+f*E+x*D,X[1]=t+p*E+S*D,X[2]=n+m*E+C*D,X[3]=e+f*y,X[4]=t+p*y,X[5]=n+m*y,X[6]=x,X[7]=S,X[8]=C}function h4(e,t,n,r,i,a,o,s,c){Y[6]=r,Y[7]=i,Y[8]=a,Y[9]=o,Y[10]=s,Y[11]=c,p4(e,t,n)}var g4=[{name:`cape_l`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[.14,1.45,-.095],dir:[.04,-1,-.09]},{name:`cape_c`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[0,1.47,-.115],dir:[0,-1,-.1]},{name:`cape_r`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[-.14,1.45,-.095],dir:[-.04,-1,-.09]},{name:`hair`,kind:`hair`,parent:`head`,segments:3,segLen:.075,origin:[0,1.71,-.085],dir:[0,-.45,-.9]}],_4=[[`root`,null,0,0,0],[`pelvis`,`root`,0,1,0],[`spine`,`pelvis`,0,1.12,.005],[`chest`,`spine`,0,1.27,0],[`neck`,`chest`,0,1.49,-.01],[`head`,`neck`,0,1.57,0],[`clavicle_l`,`chest`,.03,1.44,0],[`upperarm_l`,`clavicle_l`,.19,1.45,-.01],[`forearm_l`,`upperarm_l`,.376,1.228,-.01],[`hand_l`,`forearm_l`,.543,1.029,-.01],[`clavicle_r`,`chest`,-.03,1.44,0],[`upperarm_r`,`clavicle_r`,-.19,1.45,-.01],[`forearm_r`,`upperarm_r`,-.376,1.228,-.01],[`hand_r`,`forearm_r`,-.543,1.029,-.01],[`thigh_l`,`pelvis`,.095,.97,0],[`shin_l`,`thigh_l`,.1,.52,.01],[`foot_l`,`shin_l`,.1,.09,-.015],[`toe_l`,`foot_l`,.1,.025,.115],[`thigh_r`,`pelvis`,-.095,.97,0],[`shin_r`,`thigh_r`,-.1,.52,.01],[`foot_r`,`shin_r`,-.1,.09,-.015],[`toe_r`,`foot_r`,-.1,.025,.115],[`weapon`,`hand_r`,-.543,1.029,-.01]];for(let e of g4){let t=Math.hypot(e.dir[0],e.dir[1],e.dir[2]);for(let n=0;n<e.segments;n++){let r=n*e.segLen/t;_4.push([`${e.name}_${n}`,n===0?e.parent:`${e.name}_${n-1}`,e.origin[0]+e.dir[0]*r,e.origin[1]+e.dir[1]*r,e.origin[2]+e.dir[2]*r])}}var v4=_4.map(e=>e[0]),y4=Object.fromEntries(_4.map((e,t)=>[e[0],t])),b4=function(e=1){let t=_4.length,n=new Int16Array(t),r=new Float32Array(t*3);for(let i=0;i<t;i++){let[,t,a,o,s]=_4[i];n[i]=t===null?-1:y4[t],r[i*3]=a*e,r[i*3+1]=o*e,r[i*3+2]=s*e}return{names:v4.slice(),parents:n,restPos:r}}(1),x4=b4.names.length,S4=y4.root,C4=y4.pelvis,w4=y4.spine,T4=y4.chest,E4=y4.neck,e3=y4.head,t3=y4.clavicle_l,n3=y4.upperarm_l,r3=y4.forearm_l,i3=y4.hand_l,a3=y4.clavicle_r,o3=y4.upperarm_r,s3=y4.forearm_r,c3=y4.hand_r,l3=y4.thigh_l,u3=y4.shin_l,d3=y4.foot_l,f3=y4.toe_l,p3=y4.thigh_r,m3=y4.shin_r,h3=y4.foot_r,g3=y4.toe_r,_3=y4.weapon,v3=new Float64Array(x4*3),y3=new Float64Array(x4*3);for(let e=0;e<x4;e++){let t=b4.parents[e];for(let n=0;n<3;n++)v3[e*3+n]=b4.restPos[e*3+n],y3[e*3+n]=b4.restPos[e*3+n]-(t>=0?b4.restPos[t*3+n]:0)}var b3=(e,t)=>Math.hypot(v3[e*3]-v3[t*3],v3[e*3+1]-v3[t*3+1],v3[e*3+2]-v3[t*3+2]),x3=b3(l3,u3),S3=b3(u3,d3),C3=x3+S3,w3=b3(n3,r3),T3=b3(r3,i3);w3+T3;var E3=v3[d3*3+1]-v3[f3*3+1],e6=v3[d3*3+2]-v3[f3*3+2],t6=v3[f3*3+1],n6=Math.hypot(E3,e6),r6=Math.atan2(E3,-e6),i6=-t6,a6=-.2,o6=v3[l3*3]-v3[C4*3],s6=v3[l3*3+1]-v3[C4*3+1],c6=v3[l3*3+2]-v3[C4*3+2],l6={boreY:.05,muzzle:[0,.05,.5],stock:[0,.028,-.27],foregrip:[0,.005,.235],sightY:.105};function u6(e,t,n,r,i,a){f4(e,v3[n*3]-v3[t*3],v3[n*3+1]-v3[t*3+1],v3[n*3+2]-v3[t*3+2],r,i,a)}u6(0,l3,u3,0,0,1),u6(1,u3,d3,0,0,1),u6(2,p3,m3,0,0,1),u6(3,m3,h3,0,0,1),u6(4,n3,r3,0,0,-1),u6(5,r3,i3,0,0,-1),u6(6,o3,s3,0,0,-1),u6(7,s3,c3,0,0,-1),f4(11,0,1,0,1,0,0),f4(14,0,1,0,1,0,0),f4(12,0,-E3,-e6,1,0,0),f4(13,0,0,1,0,1,0);var d6=v3[i3*3]-v3[r3*3],f6=v3[i3*3+1]-v3[r3*3+1],p6=Math.hypot(d6,f6),m6=d6/p6,h6=f6/p6;f4(9,m6,h6,0,h6,-m6,0),f4(10,-m6,h6,0,-h6,-m6,0);var g6=new Float64Array(4),_6=new Float64Array(4);h4(g6,0,10,0,.42,.9075,1,0,0),h4(_6,0,9,-.62,.12,.775,.1,1,0);var v6=new Float64Array([-g6[0],-g6[1],-g6[2],g6[3]]),y6=new Float64Array([-m6*.078-h6*.028,h6*.078-m6*.028,0]),b6=new Float64Array([m6*.07+h6*.028,h6*.07-m6*.028,0]),x6=[];{let e=0,t=0;for(let n of g4){let r=Math.hypot(n.dir[0],n.dir[1],n.dir[2]),i=y4[n.parent];x6.push({kind:n.kind===`cape`?0:1,bone0:y4[`${n.name}_0`],segs:n.segments,segLen:n.segLen,parent:i,ax:n.origin[0]-v3[i*3],ay:n.origin[1]-v3[i*3+1],az:n.origin[2]-v3[i*3+2],dx:n.dir[0]/r,dy:n.dir[1]/r,dz:n.dir[2]/r,p0:e,col:n.kind===`cape`?t++:-1}),e+=n.segments+1}}var S6=x6.reduce((e,t)=>e+t.segs+1,0),C6=x6.filter(e=>e.kind===0),w6=Math.min(...x6.map(e=>e.bone0));x6.reduce((e,t)=>e+t.segs,0);var T6=new Float64Array(S6*3);for(let e of x6)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*3;T6[n]=v3[e.parent*3]+e.ax+e.dx*e.segLen*t,T6[n+1]=v3[e.parent*3+1]+e.ay+e.dy*e.segLen*t,T6[n+2]=v3[e.parent*3+2]+e.az+e.dz*e.segLen*t}var E6=new Float64Array(3);function eb(e,t,n,r){let i=C6[n>0?n-1:n],a=C6[n<C6.length-1?n+1:n],o=r+1<=i.segs?r+1:i.segs,s=r+1<=a.segs?r+1:a.segs,c=t+(i.p0+r)*3,l=t+(i.p0+o)*3,u=t+(a.p0+r)*3,d=t+(a.p0+s)*3;E6[0]=e[c]+e[l]-e[u]-e[d],E6[1]=e[c+1]+e[l+1]-e[u+1]-e[d+1],E6[2]=e[c+2]+e[l+2]-e[u+2]-e[d+2]}for(let e of x6)for(let t=0;t<e.segs;t++){let n=16+(e.bone0+t-w6);e.kind===0&&C6.length>1?(eb(T6,0,e.col,t),f4(n,e.dx,e.dy,e.dz,E6[0],E6[1],E6[2])):f4(n,e.dx,e.dy,e.dz,1,0,0)}var tb=1/60,nb=S6,rb=1.15,ib=24,ab=1.5,ob=9.4,sb=.06,cb=-.07,lb=.26,ub=x6.length,db=0,fb=1,pb=2,mb=3,hb=4,gb=5,_b=6,vb=7,yb=8,bb=9,xb=10,Sb=11,Cb=12,wb=13,Tb=14,Eb=Tb+ub,e8=[[db,fb,.118],[pb,mb,.095],[hb,gb,.095],[_b,vb,.066],[yb,bb,.066],[xb,Sb,.105],[Cb,wb,.105],[db,db,.155]],t8=new Int32Array(e8.map(e=>e[0]*3)),n8=new Int32Array(e8.map(e=>e[1]*3)),r8=new Float64Array(e8.map(e=>e[2])),i8=new Float64Array(nb),a8=new Int32Array(nb),o8=new Int32Array(nb),s8=new Int32Array(nb+1),c8=[],l8=new Int32Array(nb),u8=new Int32Array(nb),d8=new Int32Array(nb),f8=new Int32Array(nb);for(let e=0;e<ub;e++){let t=x6[e];for(let n=0;n<=t.segs;n++){let r=t.p0+n;if(i8[r]=n===0?0:1,a8[r]=e,o8[r]=n,s8[r]=c8.length,l8[r]=t.p0+Math.max(0,n-1),u8[r]=t.p0+Math.min(t.segs,n+1),d8[r]=r,f8[r]=r,t.kind===0&&n>0){let e=T6[t.p0*3]>.03?1:T6[t.p0*3]<-.03?-1:0;e>=0&&c8.push(1),e<=0&&c8.push(2),c8.push(0),e>0&&n<=3&&c8.push(3),e<0&&n<=3&&c8.push(4),n>=2&&c8.push(7),n>=3&&(e>=0&&c8.push(5),e<=0&&c8.push(6));let i=C6[Math.max(0,t.col-1)],a=C6[Math.min(C6.length-1,t.col+1)];d8[r]=i.p0+Math.min(i.segs,n),f8[r]=a.p0+Math.min(a.segs,n)}}}s8[nb]=c8.length;var p8=new Int32Array(c8),m8=[],h8=(e,t)=>Math.hypot(T6[e*3]-T6[t*3],T6[e*3+1]-T6[t*3+1],T6[e*3+2]-T6[t*3+2]),g8=(e,t,n,r,i=1)=>{m8.push(e,t,h8(e,t)*i,n,r)};for(let e of x6)for(let t=0;t<e.segs;t++)g8(e.p0+t,e.p0+t+1,1,1);for(let e=0;e+1<C6.length;e++){let t=C6[e],n=C6[e+1],r=Math.min(t.segs,n.segs);for(let e=1;e<=r;e++)g8(t.p0+e,n.p0+e,1,.3)}var _8=m8.length/5;for(let e=0;e+1<C6.length;e++){let t=C6[e],n=C6[e+1],r=Math.min(t.segs,n.segs);for(let e=0;e<r;e++)g8(t.p0+e,n.p0+e+1,.7,.15),g8(t.p0+e+1,n.p0+e,.7,.15)}if(C6.length>=3){let e=C6[0],t=C6[C6.length-1],n=Math.min(e.segs,t.segs);for(let r=1;r<=n;r++)g8(e.p0+r,t.p0+r,1,.12)}for(let e of C6)for(let t=0;t+2<=e.segs;t++)g8(e.p0+t,e.p0+t+2,0,.5,.8);var v8=m8.length/5,y8=_8,b8=new Int32Array(v8),x8=new Int32Array(v8),S8=new Float64Array(v8),C8=new Float64Array(v8),w8=new Float64Array(v8),T8=new Float64Array(v8),E8=new Float64Array(v8);for(let e=0;e<v8;e++){b8[e]=m8[e*5]*3,x8[e]=m8[e*5+1]*3,S8[e]=m8[e*5+2],C8[e]=m8[e*5+3],w8[e]=m8[e*5+4];let t=i8[m8[e*5]],n=i8[m8[e*5+1]],r=t+n;T8[e]=r>0?t/r:0,E8[e]=r>0?n/r:0}var ex=new Float64Array(v8);for(let e=0;e<v8;e++)ex[e]=S8[e]*S8[e];var tx=new Float64Array(nb*4);for(let e of x6)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*4,r=t*1.25-e.col*.8,i=t*.8+e.col*1.3;tx[n]=Math.cos(r),tx[n+1]=Math.sin(r),tx[n+2]=Math.cos(i),tx[n+3]=Math.sin(i)}var nx=t8.length,rx=new Float64Array(nx*7),ix=x6.reduce((e,t)=>e+t.segs,0),ax=1.1,ox=[],sx=new Int32Array(nb).fill(-1),cx=new Float64Array(nb);{let e=C6.length-1>>1,t=t=>t===e?-1:t<e?t+1:t-1;for(let n=0;n<C6.length;n++)for(let r of n===0?[e]:[e-n,e+n]){if(r<0||r>=C6.length)continue;let e=C6[r],n=t(r);if(ox.push(x6.indexOf(e)),n<0)continue;let i=C6[n];for(let t=1;t<=Math.min(e.segs,i.segs);t++){let n=h8(e.p0+t,i.p0+t)*ax;sx[e.p0+t]=(i.p0+t)*3,cx[e.p0+t]=n*n}}for(let e=0;e<ub;e++)x6[e].kind!==0&&ox.push(e)}var lx=new Int32Array(ox);function ux(e,t){for(let n=0;n<ub;n++){let r=x6[lx[n]],i=r.segLen;for(let n=1;n<=r.segs;n++){let a=r.p0+n,o=t+a*3,s=o-3,c=e[s],l=e[s+1],u=e[s+2],d=e[o]-c,f=e[o+1]-l,p=e[o+2]-u,m=Math.sqrt(d*d+f*f+p*p);if(m<1e-9)d=0,f=-1,p=0;else{let e=1/m;d*=e,f*=e,p*=e}let h=sx[a];if(h>=0){let n=e[t+h]-c,r=e[t+h+1]-l,o=e[t+h+2]-u,s=n*n+r*r+o*o,m=cx[a],g=n*d+r*f+o*p;if(i*i+s-2*i*g>m&&s>1e-12){let e=1/Math.sqrt(s),t=(i*i+s-m)*.5*e/i;t>1&&(t=1);let a=g*e,c=n*e,l=r*e,u=o*e,h=d-c*a,_=f-l*a,v=p-u*a,y=Math.sqrt(h*h+_*_+v*v);if(y<1e-9){l>-.9&&l<.9?(h=-c*l,_=1-l*l,v=-u*l):(h=1-c*c,_=-l*c,v=-u*c);let e=1/Math.sqrt(h*h+_*_+v*v);h*=e,_*=e,v*=e}else{let e=1/y;h*=e,_*=e,v*=e}let b=Math.sqrt(1-t*t);d=c*t+h*b,f=l*t+_*b,p=u*t+v*b}}e[o]=c+d*i,e[o+1]=l+f*i,e[o+2]=u+p*i}}}function dx(e){return{p:new Float64Array(e*nb*3),q:new Float64Array(e*nb*3),prevKey:new Float64Array(e*Eb*3),acc:new Float64Array(e),time:new Float64Array(e),step:new Float64Array(e).fill(tb),init:new Uint8Array(e)}}var fx=new Float64Array(Eb*3),px=new Float64Array(Eb*3),mx=new Float64Array(nb*3),hx=new Float64Array(nb*3);function gx(e,t,n){fx[e*3]=t[n],fx[e*3+1]=t[n+1],fx[e*3+2]=t[n+2]}function _x(e,t,n,r,i){let a=Y[40],o=Y[41],s=Y[42];Y[0]=a,Y[1]=o,Y[2]=s,c4(r,i),fx[e*3]=t[n]+X[0],fx[e*3+1]=t[n+1]+X[1],fx[e*3+2]=t[n+2]+X[2]}function vx(e,t){let n=e.p,r=t*nb*3,i=0;for(let e of x6)for(let t=1;t<=e.segs;t++){let a=r+(e.p0+t)*3,o=a-3,s=Math.abs(Math.hypot(n[a]-n[o],n[a+1]-n[o+1],n[a+2]-n[o+2])-e.segLen);s>i&&(i=s)}return i}function yx(e,t){let n=e.p,r=t*nb*3,i=0;for(let e=ix;e<v8;e++){if(C8[e]<1)continue;let t=r+b8[e],a=r+x8[e],o=Math.hypot(n[t]-n[a],n[t+1]-n[a+1],n[t+2]-n[a+2])/S8[e]-1;o>i&&(i=o)}return i}function bx(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=e.p,m=e.q,h=t*nb*3,g=t*Eb*3,_=a+T4*4,v=o+T4*3,y=a+C4*4,b=o+C4*3;gx(db,i,b),Y[40]=0,Y[41]=.14,Y[42]=0,_x(fb,i,v,r,_),Y[40]=.105,Y[41]=.02,Y[42]=0,_x(pb,i,b,r,y),Y[40]=-.105,Y[41]=.02,Y[42]=0,_x(hb,i,b,r,y),Y[40]=.125,Y[41]=.13,Y[42]=-.005,_x(mb,i,v,r,_),Y[40]=-.125,Y[41]=.13,Y[42]=-.005,_x(gb,i,v,r,_),gx(_b,i,o+n3*3),gx(vb,i,o+r3*3),gx(yb,i,o+o3*3),gx(bb,i,o+s3*3),gx(xb,i,o+l3*3),gx(Sb,i,o+u3*3),gx(Cb,i,o+p3*3),gx(wb,i,o+m3*3);for(let e=0;e<ub;e++){let t=x6[e];Y[40]=t.ax,Y[41]=t.ay,Y[42]=t.az,_x(Tb+e,i,o+t.parent*3,r,a+t.parent*4)}let x=e.prevKey,S=e.init[t]===0;if(!S){let e=fx[42]-x[g+42],t=fx[43]-x[g+42+1],n=fx[44]-x[g+42+2];e*e+t*t+n*n>2.25&&(S=!0)}if(S){for(let e=0;e<ub;e++){let t=x6[e];Y[0]=t.dx*t.segLen,Y[1]=t.dy*t.segLen,Y[2]=t.dz*t.segLen,c4(r,a+t.parent*4);let n=X[0],i=X[1],o=X[2];for(let r=0;r<=t.segs;r++){let a=h+(t.p0+r)*3,s=(Tb+e)*3;p[a]=m[a]=fx[s]+n*r,p[a+1]=m[a+1]=fx[s+1]+i*r,p[a+2]=m[a+2]=fx[s+2]+o*r}}for(let e=0;e<Eb*3;e++)x[g+e]=fx[e];e.init[t]=1,e.acc[t]=0,e.step[t]=d}if(e.step[t]!==d){let n=d/e.step[t];for(let e=h;e<h+nb*3;e++)m[e]=p[e]-(p[e]-m[e])*n;e.step[t]=d,e.acc[t]=0}let C=e.acc[t]+n,w=Math.floor(C/d),T=e.acc[t];if(w>f&&(w=f,C=w*d),w>0)for(let e=0;e<ub;e++){let t=x6[e];if(t.kind===1){Y[0]=t.dx*t.segLen,Y[1]=t.dy*t.segLen,Y[2]=t.dz*t.segLen,c4(r,a+t.parent*4);for(let e=1;e<=t.segs;e++){let n=(t.p0+e)*3;hx[n]=X[0]*e,hx[n+1]=X[1]*e,hx[n+2]=X[2]*e}}}let E=d*d,D=1/d;Y[0]=0,Y[1]=0,Y[2]=1,c4(r,_);let O=X[0],k=X[1],A=X[2];for(let r=0;r<w;r++){let i=n>1e-9?((r+1)*d-T)/n:1;i=i<0?0:i>1?1:i;for(let e=0;e<Eb*3;e++)px[e]=x[g+e]+(fx[e]-x[g+e])*i;let a=e.time[t]+=d,o=.6+.4*Math.sin(a*.83+l)+.25*Math.sin(a*2.3+l*1.7),f=s*o,_=c*o,v=a*10.5+l,y=a*6.7+l*.6,b=.1*Math.sin(v),S=.1*Math.cos(v),C=.06*Math.sin(y),w=.06*Math.cos(y);for(let e=0;e<nx;e++){let t=t8[e],n=n8[e],r=e*7,i=px[n]-px[t],a=px[n+1]-px[t+1],o=px[n+2]-px[t+2],s=i*i+a*a+o*o;rx[r]=px[t],rx[r+1]=px[t+1],rx[r+2]=px[t+2],rx[r+3]=i,rx[r+4]=a,rx[r+5]=o,rx[r+6]=s>1e-9?1/s:0}for(let e=0;e<ub;e++){let t=x6[e],n=h+t.p0*3,r=(Tb+e)*3;if(m[n]=p[n],m[n+1]=p[n+1],m[n+2]=p[n+2],p[n]=px[r],p[n+1]=px[r+1],p[n+2]=px[r+2],t.kind===1)for(let e=1;e<=t.segs;e++){let i=n+e*3,a=(t.p0+e)*3,o=(p[i]-m[i])*.93,s=(p[i+1]-m[i+1])*.93,c=(p[i+2]-m[i+2])*.93;m[i]=p[i],m[i+1]=p[i+1],m[i+2]=p[i+2];let l=(.2-.035*e)*(d*120);p[i]+=o+(px[r]+hx[a]-p[i])*l+(f-o*D)*.6*E,p[i+1]+=s+(px[r+1]+hx[a+1]-p[i+1])*l-4*E,p[i+2]+=c+(px[r+2]+hx[a+2]-p[i+2])*l+(_-c*D)*.6*E}else for(let e=1;e<=t.segs;e++){let n=t.p0+e,r=h+n*3,i=p[r]-m[r],a=p[r+1]-m[r+1],o=p[r+2]-m[r+2],s=i*i+a*a+o*o,c=14*d;if(s>c*c){let e=c/Math.sqrt(s);i*=e,a*=e,o*=e}let l=h+l8[n]*3,u=h+u8[n]*3,g=h+d8[n]*3,v=h+f8[n]*3,y=p[u]-p[l],x=p[u+1]-p[l+1],T=p[u+2]-p[l+2],O=p[g]-p[v],k=p[g+1]-p[v+1],A=p[g+2]-p[v+2],j=k*T-A*x,M=A*y-O*T,N=O*x-k*y,P=Math.sqrt(j*j+M*M+N*N);P>1e-9?(j/=P,M/=P,N/=P):(j=0,M=0,N=-1);let F=f-i*D,I=-a*D,L=_-o*D,R=Math.sqrt(F*F+I*I+L*L),z=e/t.segs,B=(F*j+I*M+L*N)*R*rb;B>ib?B=ib:B<-24&&(B=-24);let ee=n*4;B+=R*R*z*(b*tx[ee]-S*tx[ee+1]+C*tx[ee+2]-w*tx[ee+3]);let te=j*B+F*ab,ne=M*B+I*ab-ob+R*sb,re=N*B+L*ab;m[r]=p[r],m[r+1]=p[r+1],m[r+2]=p[r+2],p[r]+=i+te*E,p[r+1]+=a+ne*E,p[r+2]+=o+re*E}}for(let e=0;e<2;e++){let t=e===0?v8:y8;for(let e=0;e<t;e++){let t=h+b8[e],n=h+x8[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=ex[e],c=o>s?C8[e]:w8[e];if(c===0)continue;let l=(o-s)/(o+s)*c,u=l*T8[e],d=l*E8[e];p[t]+=r*u,p[t+1]+=i*u,p[t+2]+=a*u,p[n]-=r*d,p[n+1]-=i*d,p[n+2]-=a*d}if(e!==0)for(let e=0;e<nb;e++){let t=h+e*3;for(let n=s8[e];n<s8[e+1];n++){let e=p8[n],r=r8[e],i=e*7,a=rx[i+3],o=rx[i+4],s=rx[i+5],c=p[t]-rx[i],l=p[t+1]-rx[i+1],u=p[t+2]-rx[i+2],d=(c*a+l*o+u*s)*rx[i+6];d=d<0?0:d>1?1:d;let f=c-a*d,h=l-o*d,g=u-s*d,_=f*f+h*h+g*g;if(_<r*r&&_>1e-12){let e=Math.sqrt(_),n=(r-e)/e;p[t]+=f*n,p[t+1]+=h*n,p[t+2]+=g*n,m[t]+=(p[t]-m[t])*.22,m[t+1]+=(p[t+1]-m[t+1])*.22,m[t+2]+=(p[t+2]-m[t+2])*.22}}if(u===null&&s8[e+1]>s8[e]){let e=(p[t]-px[3])*O+(p[t+1]-px[4])*k+(p[t+2]-px[5])*A-cb;e>0&&(p[t]-=O*e,p[t+1]-=k*e,p[t+2]-=A*e,m[t]+=(p[t]-m[t])*.3,m[t+1]+=(p[t+1]-m[t+1])*.3,m[t+2]+=(p[t+2]-m[t+2])*.3);let n=p[t+1]-(px[4]+lb);n>0&&(p[t+1]-=n*.22,m[t+1]+=(p[t+1]-m[t+1])*.25)}if(u!==null&&i8[e]>0){let e=u(p[t],p[t+2])+.025;p[t+1]<e&&(p[t+1]=e,m[t]+=(p[t]-m[t])*.5,m[t+1]=e,m[t+2]+=(p[t+2]-m[t+2])*.5)}}}for(let e=ix;e<y8;e++){let t=h+b8[e],n=h+x8[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=S8[e]*ax;if(o<=s*s)continue;let c=1-s/Math.sqrt(o),l=c*T8[e],u=c*E8[e];p[t]+=r*l,p[t+1]+=i*l,p[t+2]+=a*l,p[n]-=r*u,p[n+1]-=i*u,p[n+2]-=a*u}ux(p,h)}e.acc[t]=C-w*d;for(let e=0;e<Eb*3;e++)x[g+e]=fx[e];let j=e.acc[t]/d;for(let e=0;e<ub;e++){let t=x6[e],n=(Tb+e)*3,r=t.p0*3;mx[r]=fx[n],mx[r+1]=fx[n+1],mx[r+2]=fx[n+2];for(let e=1;e<=t.segs;e++){let n=h+(t.p0+e)*3,r=(t.p0+e)*3;mx[r]=p[n]+(p[n]-m[n])*j,mx[r+1]=p[n+1]+(p[n+1]-m[n+1])*j,mx[r+2]=p[n+2]+(p[n+2]-m[n+2])*j}}j>1e-6&&ux(mx,0);for(let e=0;e<ub;e++){let t=x6[e],n=t.p0*3,s=mx[n],c=mx[n+1],l=mx[n+2],u=1,d=0,f=0;(t.kind===1||C6.length<2)&&(Y[0]=1,Y[1]=0,Y[2]=0,c4(r,a+t.parent*4),u=X[0],d=X[1],f=X[2]);for(let e=0;e<t.segs;e++){let n=(t.p0+e+1)*3,p=mx[n]-s,m=mx[n+1]-c,h=mx[n+2]-l,g=Math.sqrt(p*p+m*m+h*h);if(g>1e-9?(p/=g,m/=g,h/=g):(p=0,m=-1,h=0),t.kind===0&&C6.length>1)eb(mx,0,t.col,e),u=E6[0],d=E6[1],f=E6[2];else{let e=u*p+d*m+f*h,t=u-p*e,n=d-m*e,r=f-h*e,i=Math.sqrt(t*t+n*n+r*r);i>.05&&(u=t/i,d=n/i,f=r/i)}let _=t.bone0+e;Y[6]=p,Y[7]=m,Y[8]=h,Y[9]=u,Y[10]=d,Y[11]=f,p4(r,a+_*4,16+(_-w6)),i[o+_*3]=s,i[o+_*3+1]=c,i[o+_*3+2]=l,s+=p*t.segLen,c+=m*t.segLen,l+=h*t.segLen}}}var xx=0,Sx=1,Cx=2,wx=3,Tx=4,Ex=5,e5=6,t5=7,n5=8,r5=9,i5=10,a5=11,o5=12,s5=13,c5=14,l5=15,u5=16,d5=17,f5=18,p5=new Float64Array([.11,.11,.09,.09,.06,.07,.11,.05,.045,.05,.045,.065,.055,.035,.065,.055,.035,.03,.04]),m5=1/120,h5=5,g5=[],_5=(e,t,n=1)=>g5.push(0,e,t,n,0),v5=(e,t,n)=>g5.push(1,e,t,1,n),y5=[xx,Sx,Cx,wx,Tx,Ex];for(let e=0;e<y5.length;e++)for(let t=e+1;t<y5.length;t++){let n=y5[e]<=Sx!=y5[t]<=Sx&&y5[e]<Tx&&y5[t]<Tx;_5(y5[e],y5[t],n?.8:1)}_5(e5,Cx),_5(e5,wx),_5(e5,Tx,.6),_5(e5,Ex,.3),_5(Cx,t5),_5(t5,n5),_5(wx,r5),_5(r5,i5),_5(xx,a5),_5(a5,o5),_5(o5,s5),_5(a5,s5,.5),_5(Sx,c5),_5(c5,l5),_5(l5,u5),_5(c5,u5,.5),_5(i5,d5),_5(i5,f5),_5(d5,f5);var b5=g5.length/5;_5(xx,o5,.5),_5(Sx,l5,.5),v5(n5,Cx,.15),v5(i5,wx,.15),v5(a5,c5,.16),v5(o5,l5,.12),v5(a5,Tx,.28),v5(c5,Tx,.28),v5(a5,Ex,.44),v5(c5,Ex,.44),v5(t5,Tx,.16),v5(r5,Tx,.16),v5(n5,Tx,.1),v5(i5,Tx,.1),v5(o5,xx,.25),v5(l5,Sx,.25),v5(o5,Ex,.2),v5(l5,Ex,.2),v5(e5,a5,.2),v5(e5,c5,.2);var x5=g5.length/5,S5=new Uint8Array(x5),C5=new Int32Array(x5),w5=new Int32Array(x5),T5=new Float64Array(x5),E5=new Float64Array(x5);for(let e=0;e<x5;e++)S5[e]=g5[e*5],C5[e]=g5[e*5+1]*3,w5[e]=g5[e*5+2]*3,T5[e]=g5[e*5+3],E5[e]=g5[e*5+4];var e7=[C4,w4,T4,E4,e3,t3,a3,n3,r3,i3,o3,s3,c3,l3,u3,d3,f3,p3,m3,h3,g3],t7=e7.length*4+3;function n7(e){return{p:new Float64Array(e*19*3),q:new Float64Array(e*19*3),rest:new Float64Array(e*x5),off:new Float64Array(e*t7),acc:new Float64Array(e),time:new Float64Array(e),quiet:new Float64Array(e),state:new Uint8Array(e)}}var r7=new Float64Array(57),i7=new Float64Array(24),a7=0,o7=4,s7=8,c7=12;function l7(e,t,n,r,i,a){e[t+n*3]=r,e[t+n*3+1]=i,e[t+n*3+2]=a}function u7(e,t,n,r,i){e[t+n*3]=r[i],e[t+n*3+1]=r[i+1],e[t+n*3+2]=r[i+2]}function d7(e,t,n,r,i,a){let o=e*r+t*i+n*a;if(o<-.9999){let r=0,i=-n,a=t;Math.abs(e)>.9&&(r=-t,i=e,a=0);let o=Math.hypot(r,i,a)||1;i7[o7]=r/o,i7[5]=i/o,i7[6]=a/o,i7[7]=0}else i7[o7]=t*a-n*i,i7[5]=n*r-e*a,i7[6]=e*i-t*r,i7[7]=1+o,o4(i7,o7)}var f7,p7,m7=0,h7,g7,_7=0,v7=0,y7=0,b7=0,x7=!1;function S7(e){let t=y7+b7*4;b7++,x7?e4(f7.off,t,i7,a7,h7,_7+e*4):(E2(h7,_7+e*4,i7,a7,f7.off,t),o4(h7,_7+e*4))}function C7(e,t){let n=g7,r=v7;Y[0]=y3[e*3],Y[1]=y3[e*3+1],Y[2]=y3[e*3+2],c4(h7,_7+t*4),n[r+e*3]=n[r+t*3]+X[0],n[r+e*3+1]=n[r+t*3+1]+X[1],n[r+e*3+2]=n[r+t*3+2]+X[2]}function w7(e,t,n,r){let i=p7,a=m7,o=g7,s=v7,c=n<0?0:y3[n*3],l=n<0?1:y3[n*3+1],u=n<0?0:y3[n*3+2],d=Math.hypot(c,l,u);Y[0]=c/d,Y[1]=l/d,Y[2]=u/d,c4(h7,_7+t*4);let f=X[0],p=X[1],m=X[2],h=i[a+r*3]-o[s+e*3],g=i[a+r*3+1]-o[s+e*3+1],_=i[a+r*3+2]-o[s+e*3+2],v=Math.hypot(h,g,_);v>1e-6?(h/=v,g/=v,_/=v,d7(f,p,m,h,g,_)):(i7[o7]=0,i7[5]=0,i7[6]=0,i7[7]=1),E2(i7,a7,i7,o7,h7,_7+t*4),S7(e)}function T7(e,t,n){let r=p7,i=m7,a=r[i+e*3]-r[i+t*3],o=r[i+e*3+1]-r[i+t*3+1],s=r[i+e*3+2]-r[i+t*3+2],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=r[i+6]+r[i+9]-r[i+0]-r[i+3],u=r[i+6+1]+r[i+9+1]-r[i+0+1]-r[i+3+1],d=r[i+6+2]+r[i+9+2]-r[i+0+2]-r[i+3+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;c=Math.hypot(f,p,m)||1,f/=c,p/=c,m/=c;let h=p*s-m*o,g=m*a-f*s,_=f*o-p*a;Y[43]=a,Y[44]=o,Y[45]=s,Y[46]=h,Y[47]=g,Y[48]=_,Y[49]=f,Y[50]=p,Y[51]=m,u4(i7,n)}function E7(e,t,n,r,i,a,o,s,c){let l=e.off,u=t*t7;f7=e,p7=n,m7=r,h7=i,g7=a,_7=o,v7=s,y7=u,b7=0,x7=c,T7(xx,Sx,a7),S7(C4),Y[0]=0,Y[1]=-y3[l3*3+1],Y[2]=-y3[l3*3+2],c4(i,o+C4*4),a[s+C4*3]=(n[r+0]+n[r+3])*.5+X[0],a[s+C4*3+1]=(n[r+0+1]+n[r+3+1])*.5+X[1],a[s+C4*3+2]=(n[r+0+2]+n[r+3+2])*.5+X[2],T7(Cx,wx,s7),T2(i7,c7,i7,a7),Y[52]=.5,s4(i7,a7,i7,c7,i7,s7),S7(w4),C7(w4,C4),T2(i7,a7,i7,s7),S7(T4),C7(T4,w4),C7(E4,T4),w7(E4,T4,-1,e5),C7(e3,E4),T2(i7,a7,i,o+E4*4),S7(e3),C7(t3,T4),T2(i7,a7,i,o+T4*4),S7(t3),C7(a3,T4),T2(i7,a7,i,o+T4*4),S7(a3),C7(n3,t3),w7(n3,t3,r3,t5),C7(r3,n3),w7(r3,n3,i3,n5),C7(i3,r3),T2(i7,a7,i,o+r3*4),S7(i3),C7(o3,a3),w7(o3,a3,s3,r5),C7(s3,o3),w7(s3,o3,c3,i5),C7(c3,s3);{let e=u+e7.length*4,t=n[r+51]-n[r+54],a=n[r+51+1]-n[r+54+1],s=n[r+51+2]-n[r+54+2],d=Math.hypot(t,a,s)||1;t/=d,a/=d,s/=d,c&&(Y[3]=t,Y[4]=a,Y[5]=s,l4(i,o+s3*4),l[e]=X[0],l[e+1]=X[1],l[e+2]=X[2]),Y[0]=l[e],Y[1]=l[e+1],Y[2]=l[e+2],c4(i,o+s3*4),d7(X[0],X[1],X[2],t,a,s),E2(i7,a7,i7,o7,i,o+s3*4),S7(c3)}E2(i,o+_3*4,i,o+c3*4,v6,0),Y[0]=y6[0],Y[1]=y6[1],Y[2]=y6[2],c4(i,o+c3*4),a[s+_3*3]=a[s+c3*3]+X[0],a[s+_3*3+1]=a[s+c3*3+1]+X[1],a[s+_3*3+2]=a[s+c3*3+2]+X[2],C7(l3,C4),w7(l3,C4,u3,a5),C7(u3,l3),w7(u3,l3,d3,o5),C7(d3,u3),w7(d3,u3,f3,s5),C7(f3,d3),T2(i7,a7,i,o+d3*4),S7(f3),C7(p3,C4),w7(p3,C4,m3,c5),C7(m3,p3),w7(m3,p3,h3,l5),C7(h3,m3),w7(h3,m3,g3,u5),C7(g3,h3),T2(i7,a7,i,o+h3*4),S7(g3),a[s+S4*3]=a[s+C4*3],a[s+S4*3+2]=a[s+C4*3+2]}function e9(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.p,p=e.q,m=t*19*3;u7(f,m,xx,r,a+l3*3),u7(f,m,Sx,r,a+p3*3),u7(f,m,Cx,r,a+n3*3),u7(f,m,wx,r,a+o3*3),Y[0]=0,Y[1]=.1,Y[2]=.13,c4(n,i+T4*4),l7(f,m,Tx,r[a+T4*3]+X[0],r[a+T4*3+1]+X[1],r[a+T4*3+2]+X[2]),Y[0]=0,Y[1]=0,Y[2]=-.13,c4(n,i+C4*4),l7(f,m,Ex,r[a+C4*3]+X[0],r[a+C4*3+1]+X[1],r[a+C4*3+2]+X[2]),Y[0]=0,Y[1]=.1,Y[2]=.02,c4(n,i+e3*4),l7(f,m,e5,r[a+e3*3]+X[0],r[a+e3*3+1]+X[1],r[a+e3*3+2]+X[2]),u7(f,m,t5,r,a+r3*3),u7(f,m,n5,r,a+i3*3),u7(f,m,r5,r,a+s3*3),u7(f,m,i5,r,a+c3*3),u7(f,m,a5,r,a+u3*3),u7(f,m,o5,r,a+d3*3),u7(f,m,s5,r,a+f3*3),u7(f,m,c5,r,a+m3*3),u7(f,m,l5,r,a+h3*3),u7(f,m,u5,r,a+g3*3);let h=i+_3*4,g=a+_3*3;Y[0]=l6.muzzle[0],Y[1]=l6.muzzle[1],Y[2]=l6.muzzle[2],c4(n,h),l7(f,m,d5,r[g]+X[0],r[g+1]+X[1],r[g+2]+X[2]),Y[0]=l6.stock[0],Y[1]=l6.stock[1],Y[2]=l6.stock[2],c4(n,h),l7(f,m,f5,r[g]+X[0],r[g+1]+X[1],r[g+2]+X[2]);let _=t*x5;for(let t=0;t<x5;t++){let n=m+C5[t],r=m+w5[t],i=Math.hypot(f[n]-f[r],f[n+1]-f[r+1],f[n+2]-f[r+2]);e.rest[_+t]=S5[t]===0?i:Math.min(E5[t],i)}let v=d<.5?-1:1,y=.5+d,b=-l,x=c;for(let e=0;e<19;e++){let t=0,n=0,r=0;e===e5?(t=2.7,n=.9):e===Cx?(t=2.4,n=.7,r=v):e===wx?(t=2.4,n=.7,r=-v):e===Tx?(t=2.5,n=.6):e===xx||e===Sx||e===Ex?(t=1.1,n=.1):e===t5||e===r5||e===n5||e===i5||e===d5||e===f5?(t=1.6,n=.9):(e===a5||e===c5)&&(t=.4);let i=o*t9+(c*t+b*r*y)*u+(e===e5?b*(d-.5)*1.2:0),a=s*t9+(l*t+x*r*y)*u+(e===e5?x*(d-.5)*1.2:0),h=n*u;p[m+e*3]=f[m+e*3]-i*m5,p[m+e*3+1]=f[m+e*3+1]-h*m5,p[m+e*3+2]=f[m+e*3+2]-a*m5}e.state[t]=1,e.acc[t]=0,e.time[t]=0,e.quiet[t]=0,E7(e,t,f,m,n,r,i,a,!0)}var t9=.5;function n9(e,t,n,r,i,a,o,s){if(e.state[t]!==1)return!1;let c=e.p,l=e.q,u=t*19*3,d=t*x5,f=e.acc[t]+n,p=Math.floor(f/m5);p>4&&(p=4,f=p*m5);let m=-9.8*m5*m5;for(let n=0;n<p;n++){let i=e.time[t]+=m5,o=i<.28?1-i/.28:0,h=0,g=.992-.07*(i<1.4?0:i>3.2?1:(i-1.4)/1.8);for(let e=0;e<19;e++){let t=u+e*3,n=(c[t]-l[t])*g,r=(c[t+1]-l[t+1])*g,i=(c[t+2]-l[t+2])*g;l[t]=c[t],l[t+1]=c[t+1],l[t+2]=c[t+2],c[t]+=n,c[t+1]+=r+m,c[t+2]+=i}Y[0]=0,Y[1]=0,Y[2]=1,c4(r,a+l3*4);let _=X[0],v=X[1],y=X[2];Y[0]=1,Y[1]=0,Y[2]=0,c4(r,a+l3*4);let b=X[0],x=X[1],S=X[2];Y[0]=0,Y[1]=0,Y[2]=1,c4(r,a+p3*4);let C=X[0],w=X[1],T=X[2];Y[0]=1,Y[1]=0,Y[2]=0,c4(r,a+p3*4);let E=X[0],D=X[1],O=X[2];for(let t=0;t<h5;t++){for(let t=0;t<x5;t++){let n=u+C5[t],r=u+w5[t],i=c[r]-c[n],a=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=Math.sqrt(i*i+a*a+s*s);if(l<1e-9)continue;let f=l-e.rest[d+t],p=T5[t];if(S5[t]===1){if(f>=0)continue}else if(t>=b5&&t<b5+2&&(p*=o)<=0)continue;let m=f/l*.5*p;c[n]+=i*m,c[n+1]+=a*m,c[n+2]+=s*m,c[r]-=i*m,c[r+1]-=a*m,c[r+2]-=s*m}for(let e=0;e<2;e++){let t=u+(e===0?a5:c5)*3,n=u+(e===0?o5:l5)*3,r=u+(e===0?xx:Sx)*3,i=e===0?_:C,a=e===0?v:w,o=e===0?y:T,s=e===0?b:E,l=e===0?x:D,d=e===0?S:O,f=c[n]-c[t],p=c[n+1]-c[t+1],m=c[n+2]-c[t+2],h=f*i+p*a+m*o;h>0&&(c[n]-=i*h*.4,c[n+1]-=a*h*.4,c[n+2]-=o*h*.4,c[t]+=i*h*.6,c[t+1]+=a*h*.6,c[t+2]+=o*h*.6,c[r]-=i*h*.2,c[r+1]-=a*h*.2,c[r+2]-=o*h*.2);let g=(f*s+p*l+m*d)*.15;c[n]-=s*g,c[n+1]-=l*g,c[n+2]-=d*g,c[t]+=s*g,c[t+1]+=l*g,c[t+2]+=d*g}if(t>=2)for(let e=0;e<19;e++){let t=u+e*3,n=s(c[t],c[t+2])+p5[e];c[t+1]<n&&(c[t+1]=n,l[t+1]<n&&(l[t+1]=n),l[t]+=(c[t]-l[t])*.5,l[t+2]+=(c[t+2]-l[t+2])*.5)}}if(i>3.3){let e=i>4.1?0:(4.1-i)/.8;for(let t=0;t<57;t++)c[u+t]=l[u+t]+(c[u+t]-l[u+t])*e}for(let e=0;e<57;e++){let t=c[u+e]-l[u+e];h+=t*t}if(h<19*11e-8?e.quiet[t]+=m5:e.quiet[t]=0,e.quiet[t]>.4||i>5){for(let e=0;e<57;e++)l[u+e]=c[u+e];e.state[t]=2,f=0,p=n+1;break}}e.acc[t]=e.state[t]===1?f-p*m5:0;let h=e.acc[t]/m5;for(let e=0;e<57;e++)r7[e]=c[u+e]+(c[u+e]-l[u+e])*h;return E7(e,t,r7,0,r,i,a,o,!1),e.state[t]===1}var r9={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5};function i9(){return{x:0,z:0,vx:0,vz:0,yaw:0,state:0,hasAim:!1,aimX:0,aimY:0,aimZ:0,hasLook:!1,lookX:0,lookY:0,lookZ:0,shot:!1,hit:!1,hitDirX:0,hitDirZ:0,hitStrength:1,lod:0}}var Z=0,a9=Z++,o9=Z++,s9=Z++,c9=Z++,l9=Z++,u9=Z++,d9=Z++,f9=Z++,p9=Z++,m9=Z++,h9=Z++,g9=Z++,_9=Z++,v9=Z++,y9=Z++,b9=Z++,x9=Z++,S9=Z++,C9=Z++,w9=Z++,T9=Z++,E9=Z++,eS=Z++,tS=Z++,nS=Z++,rS=Z++,iS=Z++,aS=Z++,oS=Z++,sS=Z++,cS=Z++,lS=Z++,uS=Z++,dS=Z++,fS=Z++,pS=Z++,mS=Z++,hS=Z++,gS=Z++,_S=Z++,vS=Z++,yS=Z++,bS=Z++,xS=Z++,SS=Z++,CS=Z++,wS=Z++,TS=Z++,ES=Z++,eC=Z++,tC=Z++,nC=Z++,rC=Z++,iC=Z++,aC=Z++,oC=Z++,sC=Z++,cC=Z++,lC=Z++,uC=Z++,dC=Z++,fC=Z++,pC=Z++,mC=Z++,hC=Z++,gC=Z++,_C=Z++,vC=Z++,yC=Z++,bC=Z++,xC=Z++,SC=Z++,CC=Z++,wC=Z++,TC=Z++,EC=Z++,ew=Z++,tw=Z++,nw=Z++,rw=Z++,iw=Z++,aw=Z++,ow=Z++,sw=Z++,cw=Z;Z+=6;var lw=Z++,uw=Z++,dw=Z++,fw=Z++,pw=Z++,mw=Z++,hw=Z++,gw=Z++,_w=Z++,vw=Z++,yw=Z++,bw=Z++,xw=Z++,Sw=Z++,Cw=Z++,ww=Z++,Tw=Z++,Ew=Z++,eT=Z++,tT=Z++,nT=Z++,rT=Z++,iT=Z++,aT=Z++,oT=Z++,sT=Z++,cT=Z++,lT=Z++,uT=Z++,dT=Z++,fT=Z++,pT=Z++,mT=Z;Z+=12;var hT=Z;Z+=6;var gT=Z++,_T=Z++,vT=Z++,yT=Z++,bT=Z++,xT=Z++,ST=Z++,CT=Z++,wT=Z++,TT=0,ET=1,eE=2,tE=3,nE=4,rE=5,iE=6,aE=7,oE=8,sE=9,cE=10,lE=11,uE=12,dE=13,fE=14,pE=15,mE=16,hE=17,gE=18,_E=19,vE=20,yE=21,bE=22,xE=23,SE=24,CE=25,wE=26,TE=27,EE=28,eD=29,tD=30,nD=31,rD=32,iD=Z;Z+=64;var aD=Z,oD=0,sD=oD++,cD=oD++,lD=oD++,uD=oD++,dD=oD++,fD=oD++,pD=oD++,mD=oD++,hD=oD++,gD=oD++,_D=oD++,vD=oD++,yD=oD++,bD=oD++,xD=oD++,SD=.35,CD=[.045,.13,.07,.07,.11,.03,.16,.016,.03,.045,.022,.03,4,.022,SD],wD=0,TD=wD++,ED=wD++,eO=wD++,tO=wD++,nO=wD++,rO=wD++,iO=wD++,aO=wD++,oO=wD++,sO=wD++,cO=wD++,lO=wD++,uO=wD++,dO=wD++,fO=[[27,.64],[15,.5],[17,.5],[21,.4],[52,.5],[46,.82],[30,.72],[17,.38],[23,.42],[28,.28],[4.2,1],[24,1],[7.5,.86],[5.2,1]],pO=4,mO=new Float64Array([-.13,.075,.06,.78,.56,.12,-.17,-.17,.165,1.12,-.56,.3,-.2,-.02,.125,1.15,.3,.2,-.2,-.2,.06,.4,-.95,.1]),hO=new Float64Array([.8,.03,.2,.7,.03,.2,.8,.03,.16,.6,.02,.16]),gO=[.36,.26,.22,.16];function _O(e,t){let n=0;for(let e=0;e<pO;e++)e!==t&&(n+=gO[e]);e*=n;for(let n=0;n<pO;n++)if(n!==t&&(e-=gO[n])<0)return n;return t===3?2:3}var Q=new Float64Array(48),vO=0,yO=4,bO=8,xO=12,SO=16,CO=20,wO=24,TO=28,EO=32;Q[39]=1;var ek=C3*.985,tk=.992,nk=1.08,rk=Math.PI*2,ik=p3-l3;function ak(){X[10]=ok(Y[24],Y[25],Y[26],Y[27],Y[28],Y[29],Y[30],Y[31],Y[32])}function ok(e,t,n,r,i,a,o,s,c){let l=e-r,u=t-i,d=n-a,f=-(l*o+d*s),p=(l*l+u*u+d*d+n6*n6-ek*ek)/(2*n6),m=r6+c;if(f*Math.cos(m)+u*Math.sin(m)>=p)return 0;let h=Math.sqrt(f*f+u*u);if(p>h)return 99;let g=Math.atan2(u,f)-Math.acos(p/h)-m;return g<0?99:g}function sk(e,t,n,r){let i=e[t+cE],a=e[t+lE];return i===0&&a===0?0:Math.atan((i*n+a*r)/Math.sqrt(1-i*i-a*a))}var ck=class{skeleton=b4;boneCount=x4;maxUnits;origin;secondary;S;BQ;BP;cloth;rag;terrain;flat=!0;windX=.9;windZ=.35;ke=new Float64Array(CD.length);sc=new Float64Array(fO.length*4);coefDt=-1;frame=0;aimInSeconds;idleVariety;hT=NaN;hC=1;hS=0;constructor(e,t={}){this.maxUnits=e,this.S=new Float64Array(e*aD),this.BQ=new Float64Array(e*x4*4),this.BP=new Float64Array(e*x4*3),this.origin=new Float32Array(e*3),this.secondary=new Float32Array(e*4),this.cloth=dx(e),this.rag=n7(e),this.terrain=t.terrain??(()=>0),this.flat=!t.terrain,this.aimInSeconds=Math.max(.02,(t.windupSeconds??.05)*.85),this.idleVariety=y2(t.idleVariety??1)}setTerrain(e){this.terrain=e??(()=>0),this.flat=!e}setIdleCarry(e,t){let n=this.S,r=e*aD;n[r+gT]=t<0?0:t>=pO?3:t|0,this.carryTarget(r,n[r+_T])}setWind(e,t){this.windX=e,this.windZ=t}beginFrame(){this.frame++}lodForDistance(e){return e<45?0:e<90?1:2}spawn(e,t,n,r,i){let a=this.S,o=e*aD;a.fill(0,o,o+aD);let s=e=>ht(pt(t,e));a[o+s9]=t>>>0,a[o+dw]=.8+.5*s(1),a[o+fw]=.5+.65*s(2),a[o+pw]=.19+.13*s(3),a[o+mw]=-.05+.15*s(4),a[o+hw]=-.1+.2*s(5),a[o+gw]=.6+.9*s(6),a[o+_w]=-.2+.4*s(7),a[o+vw]=.9+.2*s(8),a[o+yw]=s(9)*6.283,a[o+bw]=s(10)<.7?1:-1,a[o+xw]=.95+.1*s(17),a[o+Sw]=.955+.09*s(18),a[o+Cw]=.82+.36*s(19),a[o+ww]=.03*s(20)*s(20),a[o+Tw]=-.16+.32*s(21),a[o+Ew]=.6+.8*s(22),a[o+eT]=-.5+s(23),a[o+tT]=(s(24)-.5)*.5,a[o+mC]=a[o+bw],a[o+S9]=s(11),a[o+fC]=s(12)*6.283,a[o+c9]=s(13)*50;let c=this.idleVariety;a[o+wT]=c,a[o+ST]=1,s(26)<.26*c?(a[o+fw]=.1+.3*s(2),a[o+ST]=.25+.3*s(27),a[o+dw]=.95+.4*s(1)):c>0&&(a[o+dw]=.88+.42*s(1)),a[o+xT]=(-.1+.3*s(28))*c,a[o+CT]=1-.45*s(29)*c,a[o+bT]=c>0?_O(s(25),-1):0,a[o+gT]=a[o+bT],this.carryTarget(o,0);for(let e=0;e<6;e++)a[o+mT+e]=a[o+hT+e];a[o+sC]=.6+7.5*s(15),a[o+cC]=(s(16)<.5?-1:1)*a[o+CT]*(.6+.4*s(30)),a[o+lC]=a[o+cC],s(31)<.22*c?(a[o+aC]=(s(32)<.5?-1:1)*(.3+.4*s(33)),a[o+yT]=2,a[o+iC]=.4+1.6*s(14)):(a[o+aC]=(s(32)-.5)*.2*c,a[o+iC]=.5+8*s(14));for(let e=0;e<2;e++){let t=o+iD+e*rD,n=e===0?1:-1;a[t+CE]=n*(-.01+.05*s(34+e))*c,a[t+wE]=(-.05+.1*s(36+e))*c,a[t+TE]=n*(-.1+.28*s(38+e))*c}a[o+u9]=n,a[o+d9]=r;let l=this.terrain(n,r);a[o+v9]=l;let u=i+this.blade(o);a[o+y9]=u,a[o+x9]=u,a[o+CS]=i-.2+a[o+xT],a[o+eC]=i+a[o+aC]+a[o+tT];for(let e=0;e<2;e++){let t=o+iD+e*rD;this.home(o,e,n,r,u),a[t+TT]=1,a[t+ET]=X[0],a[t+tE]=X[1],a[t+nE]=X[2],a[t+eD]=X[2],a[t+tD]=Math.sin(X[2]),a[t+nD]=Math.cos(X[2]),a[t+eE]=this.terrain(X[0],X[1]),a[t+aE]=1,a[t+gE]=1,a[t+mE]=1,this.groundNormal(t),a[t+cE]=a[t+uE],a[t+lE]=a[t+dE]}a[o+nw]=n,a[o+rw]=l,a[o+iw]=r,this.origin[e*3]=n,this.origin[e*3+1]=l,this.origin[e*3+2]=r,this.cloth.init[e]=0,this.cloth.acc[e]=0,this.cloth.time[e]=0,this.rag.state[e]=0,this.rag.acc[e]=0,this.rag.time[e]=0,this.rag.quiet[e]=0,this.secondary.fill(0,e*4,e*4+4),a[o+ow]=e%6,a[o+a9]=1;let d=e*x4*4;for(let e=0;e<x4;e++)this.BQ[d+e*4]=0,this.BQ[d+e*4+1]=0,this.BQ[d+e*4+2]=0,this.BQ[d+e*4+3]=1;lk.x=n,lk.z=r,lk.yaw=i,this.update(e,lk,1e-4)}blade(e){return(this.S[e+mC]>0?-.36:.1)*this.S[e+ST]+this.S[e+Tw]}home(e,t,n,r,i){let a=this.S,o=t===0?1:-1,s=a[e+mC]>0==(t===0),c=e+iD+t*rD,l=o*(s?.135:.165)*a[e+dw]+a[c+CE],u=.13+(s?.17:-.19)*a[e+fw]+a[c+wE];i!==this.hT&&(this.hT=i,this.hC=Math.cos(i),this.hS=Math.sin(i));let d=this.hC,f=this.hS;X[0]=n+d*l+f*u,X[1]=r-f*l+d*u,X[2]=i+o*(s?.1:.44)+a[c+TE]}carryTarget(e,t){let n=this.S,r=n[e+gT]|0,i=r*6,a=r*3,o=n[e+wT],s=t>0?this.rndK(e,6e3+t*4)-.5:0,c=t>0?this.rndK(e,6001+t*4)-.5:0,l=t>0?this.rndK(e,6002+t*4)-.5:0;n[e+hT]=mO[i],n[e+hT+1]=mO[i+1]+hO[a+1]*n[e+eT]+.016*l*o,n[e+hT+2]=mO[i+2],n[e+hT+3]=mO[i+3]+hO[a]*n[e+_w]+.09*s*o,n[e+hT+4]=mO[i+4]+hO[a+2]*n[e+eT]+.1*c*o,n[e+hT+5]=mO[i+5]}idleShift(e){let t=this.S,n=++t[e+_T],r=4e3+n*16,i=t[e+wT];t[e+sC]+=3.6+5.6*this.rndK(e,r);let a=this.rndK(e,r+1)<.74,o=t[e+cC]>0===a?-1:1;if(t[e+cC]=o*t[e+CT]*(.55+.45*this.rndK(e,r+2)),this.rndK(e,r+3)<.45+.3*i&&(t[e+dC]=(a?.62:.2)+.36*this.rndK(e,r+4)),i<=0)return;let s=this.rndK(e,r+5);if(s<.24*i){let i=t[e+bT];t[e+gT]=t[e+gT]!==i&&this.rndK(e,r+6)<.55?i:_O(this.rndK(e,r+7),t[e+gT]),this.carryTarget(e,n)}else s<.7&&this.carryTarget(e,n)}idleLook(e){let t=this.S,n=9e3+ ++t[e+vT]*8,r=t[e+wT],i=t[e+yT],a=this.rndK(e,n+1),o=this.rndK(e,n+2),s=this.rndK(e,n+3);i===0&&r>0?(t[e+aC]=(this.rndK(e,n)<.5?-1:1)*(.3+.42*a)*r,t[e+oC]=(o-.5)*.16,t[e+iC]+=.8+1.5*s,t[e+yT]=this.rndK(e,n+4)<.4?1:2):i===1?(t[e+aC]=(t[e+aC]>0?-1:1)*(.28+.4*a)*r,t[e+oC]=(o-.5)*.16,t[e+iC]+=.7+1.3*s,t[e+yT]=2):(t[e+aC]=(a-.5)*.22*r,t[e+oC]=(o-.6)*.1,t[e+iC]+=(3.2+6.5*s)*t[e+gw],t[e+yT]=0)}groundNormal(e){let t=this.S;if(this.flat){t[e+uE]=0,t[e+dE]=0;return}let n=t[e+ET],r=t[e+tE],i=this.terrain,a=.12,o=(i(n+a,r)-i(n-a,r))/(2*a),s=(i(n,r+a)-i(n,r-a))/(2*a),c=1/Math.sqrt(1+o*o+s*s);t[e+uE]=v2(-o*c,-.5,.5),t[e+dE]=v2(-s*c,-.5,.5)}rnd(e){let t=this.S;return ht(ft((t[e+s9]^Math.imul(t[e+l9]++|0,0x9e3779b1))>>>0))}rndK(e,t){return ht(pt(this.S[e+s9],t|0))}prepare(e){if(e!==this.coefDt){this.coefDt=e;for(let t=0;t<CD.length;t++)this.ke[t]=1-Math.exp(-e/CD[t]);for(let t=0;t<fO.length;t++)C2(this.sc,t*4,fO[t][0],fO[t][1],e)}}update(e,t,n){let r=this.S,i=e*aD;r[i+a9]===0&&this.spawn(e,e*7919+17,t.x,t.z,t.yaw);let a=this.flat?0:this.terrain(t.x,t.z);this.origin[e*3]=t.x,this.origin[e*3+1]=a,this.origin[e*3+2]=t.z;let o=t.lod|0;if(o>0&&!t.shot&&!t.hit&&(t.state!==r9.Dead||r[i+o9]!==0)){if(r[i+aw]+=n,r[i+ow]++%(o+1)!==0)return!1;n=r[i+aw]}else o=o>0?o:0;r[i+aw]=0,n>.1&&(n=.1),n<1e-6&&(n=1e-6);let s=e*x4*4,c=e*x4*3;if(t.state===r9.Dead){if(r[i+o9]===0){r[i+o9]=1;let n=t.hit?t.hitDirX:0,a=t.hit?t.hitDirZ:0,o=Math.hypot(n,a);o>1e-6?(n/=o,a/=o):(n=-Math.sin(r[i+y9])*.4,a=-Math.cos(r[i+y9])*.4),e9(this.rag,e,this.BQ,this.BP,s,c,r[i+f9],r[i+p9],n,a,t.hit?Math.max(.6,t.hitStrength):.8,this.rnd(i))}return n9(this.rag,e,n,this.BQ,this.BP,s,c,this.terrain),bx(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+yw],this.terrain,tb,4),!0}return r[i+o9]!==0&&this.spawn(e,r[i+s9],t.x,t.z,t.yaw),this.prepare(n),this.alive(e,t,n),bx(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+yw],null,o<2?tb:tb*2,o===0?3:2),r[i+nw]=t.x,r[i+rw]=a,r[i+iw]=t.z,!0}alive(e,t,n){let r=this.S,i=e*aD,a=this.ke,o=this.sc,s=this.BQ,c=this.BP,l=e*x4*4,u=e*x4*3,d=this.terrain,f=this.flat,p=t.x,m=t.z,h=t.vx,g=t.vz,_=t.state;r[i+c9]+=n;let v=Math.sqrt(h*h+g*g),y=r[i+C9]>.5,b=v>(y?.2:.4);r[i+C9]=+!!b;let x=r[i+f9],S=r[i+p9],C=h-x,w=g-S,T=Math.sqrt(C*C+w*w),E=Math.sqrt(x*x+S*S),D=p-r[i+u9],O=m-r[i+d9];if(D*D+O*O>2.25+4*v*v*n*n){this.spawn(e,r[i+s9],p,m,t.yaw);return}let k=b&&y&&T>.3*Math.max(v,E)+.4;r[i+u9]=p,r[i+d9]=m,r[i+f9]=h,r[i+p9]=g,r[i+m9]+=(h-r[i+m9])*a[sD],r[i+h9]+=(g-r[i+h9])*a[sD],r[i+g9]+=(h-r[i+g9])*a[cD],r[i+_9]+=(g-r[i+_9])*a[cD];let A=r[i+m9],j=r[i+h9],M=A-r[i+g9],N=j-r[i+_9],P=f?0:d(p,m);r[i+v9]+=(P-r[i+v9])*a[lD];let F=r[i+v9],I=r[i+w9]+=(+!!b-r[i+w9])*a[uD],L=r[i+T9]+=((b?x2(1.4,4.4,v):0)-r[i+T9])*a[dD];if(r[i+pC]+=((b?y2(v/5):0)-r[i+pC])*a[yD]*(b?1:.35),T>.5&&(r[i+_C]-=C*.5,r[i+vC]-=w*.5,r[i+SC]-=C*.14,r[i+wC]-=w*.14,r[i+CC]-=T*.1,r[i+ew]-=C*.5,r[i+tw]-=w*.5,!b&&y?r[i+dS]-=.2*E:b&&!y?r[i+dS]-=.13*v:r[i+dS]-=.05*T),t.hit){let e=t.hitDirX,n=t.hitDirZ,a=Math.hypot(e,n),o=t.hitStrength>0?t.hitStrength:1;a>1e-6?(e/=a,n/=a):(e=-Math.sin(r[i+y9]),n=-Math.cos(r[i+y9])),r[i+_S]+=e*13*o,r[i+vS]+=n*13*o,r[i+wS]+=(e*Math.cos(r[i+y9])-n*Math.sin(r[i+y9]))*7*o,r[i+_C]-=e*6*o,r[i+vC]-=n*6*o,r[i+dS]-=.7*o,r[i+SC]+=e*.5*o,r[i+wC]+=n*.5*o,r[i+CC]-=.35*o,r[i+ew]+=e*1.5,r[i+tw]+=n*1.5}Y[39]=0,w2(r,i+hC,i+_C,o,aO*4),Y[39]=0,w2(r,i+gC,i+vC,o,aO*4),Y[39]=0,w2(r,i+yC,i+SC,o,oO*4),Y[39]=0,w2(r,i+bC,i+CC,o,oO*4),Y[39]=0,w2(r,i+xC,i+wC,o,oO*4),Y[39]=0,w2(r,i+TC,i+ew,o,sO*4),Y[39]=0,w2(r,i+EC,i+tw,o,sO*4),Y[39]=0,w2(r,i+hS,i+_S,o,tO*4),Y[39]=0,w2(r,i+gS,i+vS,o,tO*4),Y[39]=0,w2(r,i+uS,i+dS,o,eO*4),Y[39]=0,w2(r,i+yS,i+bS,o,nO*4);let R=r[i+hS],z=r[i+gS],B=r[i+yS];this.secondary[e*4]=r[i+TC]*.012,this.secondary[e*4+1]=r[i+dS]*-.01,this.secondary[e*4+2]=r[i+EC]*.012,this.secondary[e*4+3]=B>0?B>1?1:B:0;{let e=Math.sqrt(M*M+N*N),t=Math.sqrt(A*A+j*j),n=e>1e-4&&t>1e-4?.5+.5*(M*A+N*j)/(e*t):.5,a=.114*r[i+vw],s=.075*n,c=A*a+M*s,l=j*a+N*s,u=Math.sqrt(c*c+l*l);u>.78&&(c*=.78/u,l*=.78/u),Y[39]=c,w2(r,i+oS,i+cS,o,ED*4),Y[39]=l,w2(r,i+sS,i+lS,o,ED*4)}let ee=r[i+oS],te=r[i+sS],ne=t.yaw,re=t.hasAim,ie=ne;if(re){let e=t.aimX-p,n=t.aimZ-m;e*e+n*n<.16?re=!1:ie=Math.atan2(e,n)}re||t.shot||_===r9.Windup||_===r9.Backswing||_===r9.Aiming?r[i+eS]=2.5:r[i+eS]>0&&(r[i+eS]-=n);let V=re&&(r[i+pT]<.5||_===r9.Windup&&r[i+fT]!==r9.Windup);if(r[i+pT]=+!!re,r[i+fT]=_,!re)r[i+oT]=0;else if(V){let e=_2(ie-.36-r[i+CS]);(Math.abs(e)>.3||r[i+E9]<.85)&&(r[i+sT]=_===r9.Windup?this.aimInSeconds:this.aimInSeconds*(1.3+.9*r[i+Ew]),r[i+oT]=1e-9,r[i+cT]=r[i+CS],r[i+lT]=r[i+E9],r[i+dT]=r[i+TS],r[i+uT]=Math.abs(e)>2.5||e>=0?1:-1)}let H=-1;if(r[i+oT]>0){let e=(r[i+oT]+=n)/r[i+sT];(e>=1||t.shot)&&(e=1,r[i+oT]=0),H=e*(.55+e*(1.35-.9*e))}{let e=+!!re,n=r[i+E9];r[i+E9]=H>=0?r[i+lT]+(1-r[i+lT])*H*H:t.shot&&re?1:n+(e-n)*(e>n?a[fD]:a[pD])}let U=r[i+E9],ae=b?Math.atan2(h,g):0,oe=re?ie:b?ae:ne,se;if(b){let e=_2(ae-oe),t=Math.abs(e),n=r[i+tS]>.5;(n?t<1.75:t>2.15)&&(n=!n),r[i+tS]=+!!n,se=n?oe+(e-(e>0?Math.PI:-Math.PI))*.6:oe+v2(e,-.9,.9)*.8}else r[i+tS]=0,se=oe+this.blade(i);r[i+x9]=se;{let e=_2(se-r[i+y9]);H>=0&&e*r[i+uT]<0&&Math.abs(e)>1.6&&(e+=rk*r[i+uT]);let t=-e,n=r[i+b9],a=TD*4,s=o[a]*t+o[a+1]*n;r[i+b9]=o[a+2]*t+o[a+3]*n,r[i+y9]+=s-t}let ce=oe+S2(S2(-.2+r[i+xT],0,I),-.36,U);if(H>=0){let e=r[i+uT],t=_2(ce-r[i+cT]);t*e<0&&Math.abs(t)>1.6&&(t+=rk*e);let a=r[i+CS];r[i+CS]=r[i+cT]+t*H,r[i+wS]=H>=1?v2(t*9,-16,16)*(.25+.5*r[i+Ew]):(r[i+CS]-a)/n;let o=.95,s=_2(r[i+CS]-r[i+y9]);s>o?(r[i+y9]+=s-o,r[i+b9]<3&&(r[i+b9]=3)):s<-.95&&(r[i+y9]+=s+o,r[i+b9]>-3&&(r[i+b9]=-3))}let le=r[i+y9];if(H<0){let e=-_2(ce-r[i+CS]),t=r[i+wS],n=rO*4,a=o[n]*e+o[n+1]*t;r[i+wS]=o[n+2]*e+o[n+3]*t,r[i+CS]+=a-e;let s=_2(r[i+CS]-le);s>1.3?(r[i+CS]=le+1.3,r[i+wS]>0&&(r[i+wS]*=.5)):s<-1.3&&(r[i+CS]=le-1.3,r[i+wS]<0&&(r[i+wS]*=.5))}let ue=_2(r[i+CS]-le),de=Math.cos(se),fe=Math.sin(se);this.hT=se,this.hC=de,this.hS=fe;let pe=.3,me=.2,he=.5,ge=0,_e=.4,ve=0,ye=0;if(b){let e=!y||k;e&&(r[i+nT]=-.12+.62*this.rndK(i,313+7*++r[i+rT]));let t=r[i+nT]*a[xD]*(SD/n);r[i+nT]*=1-a[xD],pe=(.262+.19*Math.exp(-v/2.2))*r[i+xw]/(1+t),ve=h/v,ye=g/v;let o=ve*fe+ye*de,s=o>0?o:0,c=(.6+.24*s)*r[i+Sw];me=Math.min(1.2*pe,c/v),he=me/(2*pe),ge=v*me,_e=S2(.5,S2(.37,.285,L),s);let l=n;if(e){let e=D-x*n,t=O-S*n;l=T>1e-6?v2((e*C+t*w)/(T*T),0,n):0,this.resync(i,p-h*l,m-g*l,ve,ye,pe,he,ge,_e,se)}let u=r[i+S9]+l/(2*pe);u-=Math.floor(u),r[i+S9]=u,r[i+nS]=he}else y&&this.onStop(i,x,S,E);let be=r[i+S9];{let e=be*rk,t=a[_D],n=r[i+nS]*.5;r[i+rS]+=(Math.cos(e)*I-r[i+rS])*t,r[i+iS]+=(Math.sin(e)*I-r[i+iS])*t,r[i+aS]+=(Math.cos(2*(e-n*rk))*I-r[i+aS])*t}let xe=r[i+rS],Se=r[i+iS],Ce=r[i+aS],we=r[i+nS]*Math.PI,Te=xe*Math.cos(we)+Se*Math.sin(we),Ee=r[i+pC];r[i+fC]+=n*rk*(r[i+pw]+.55*Ee);let et=Math.sin(r[i+fC])*(.7+1.5*Ee),tt=(1-I)*(1-.7*U),nt=r[i+c9],rt=r[i+yw]*40,it=Math.sin(nt*.83+rt)*tt,at=Math.sin(nt*.47+rt*1.7)*tt;if(!b){(r[i+sC]-=n)<=0&&this.idleShift(i),(r[i+iC]-=n)<=0&&this.idleLook(i);let e=dO*4,t=o[e],a=o[e+1],s=o[e+2],c=o[e+3];for(let e=i+mT,n=i+hT,o=e+6;e<o;e++,n++){let i=r[e]-r[n],o=r[e+6];r[e]=r[n]+t*i+a*o,r[e+6]=s*i+c*o}}Y[39]=r[i+cC],w2(r,i+lC,i+uC,o,cO*4);let ot=r[i+lC]*(1-I),st=.034-.016*L+(.016*U+r[i+ww])*(1-I)+.016*Math.abs(ot),ct=S2(-.012,.024,x2(1.5,3.5,v)),lt=Math.cos(le),ut=Math.sin(le),dt=Te*S2(.026,.01,L)+ot*.064,ft=p+(r[i+g9]-A)*.03+lt*dt+R*.13,pt=m+(r[i+_9]-j)*.03-ut*dt+z*.13;Y[39]=r[i+mS],w2(r,i+fS,i+pS,o,lO*4);let mt=0,ht=F+v3[C4*3+1]-st-ct*Ce+r[i+uS]+et*.004-r[i+fS],gt=-.11*L*xe-.05*(I-L)*xe,_t=.05*Te+.092*ot;Y[38]=le+gt,a4(Q,vO),Y[35]=_t,r4(Q,vO,Q,vO),Y[36]=ee*.34+R*.12,Y[37]=te*.34+z*.12,i4(s,l+C4*4,Q,vO),Y[0]=o6,Y[1]=s6,Y[2]=c6,c4(s,l+C4*4);let vt=X[0],yt=X[1],bt=X[2];Y[0]=-o6,Y[1]=s6,Y[2]=c6,c4(s,l+C4*4);let xt=X[0],St=X[1],Ct=X[2],wt=!1;for(let e=0;e<2;e++){let t=i+iD+e*rD,o=e===0?1:-1,s=ft+(e===0?vt:xt),c=ht+(e===0?yt:St),l=pt+(e===0?bt:Ct),u=r[t+TT]>.5,_=0,v=0,y=0,x=0,S=!1;if(b){let a=be+.5*e;a-=Math.floor(a);let b=r[t+fE];if(r[t+fE]=a,_=(1-a)*2*pe,u){r[t+hE]+=n;let e=a>=he;if(!e){let n=r[t+tD],i=r[t+nD];Y[24]=s,Y[25]=c,Y[26]=l,Y[27]=r[t+ET],Y[28]=r[t+eE]+t6,Y[29]=r[t+tE],Y[30]=n,Y[31]=i,Y[32]=sk(r,t,n,i),ak(),X[10]>nk&&(r[t+ET]-s)*ve+(r[t+tE]-l)*ye<.1&&(e=!0)}e&&(u=!1,r[t+TT]=0,r[t+aE]=0,r[t+SE]=0,r[t+oE]=Math.max(_,.06),r[t+pE]=S2(.07,.25,L),r[t+EE]=1)}else a<b-.3&&(S=!0,_=-a*2*pe);if(!u){x=se+o*.07;let e=o*S2(.1,.05,L),n=p+h*_,a=m+g*_;v=n+ve*_e*ge+de*e+Math.sin(x)*-e6,y=a+ye*_e*ge-fe*e+Math.cos(x)*-e6;{let e=v+Math.sin(x)*e6-(s+h*(_>0?_:0)),n=y+Math.cos(x)*e6-(l+g*(_>0?_:0)),a=e*e+n*n,o=ek*(f?.995:.97),u=(f?0:d(v,y))+E3+t6+(a<o*o?Math.sqrt(o*o-a):0),p=(c+r[i+fS]-u)*b2(r[t+aE]*1.6);p>mt&&(mt=p)}}}else u?r[t+hE]+=n:(_=r[t+sE]-=n,this.home(i,e,p,m,se),v=X[0],y=X[1],x=X[2],_<=0&&(S=!0));if(!u){if(S)r[t+ET]=v,r[t+tE]=y,r[t+nE]=r[t+nE]+_2(x-r[t+nE]),r[t+eE]=f?0:d(v,y),r[t+TT]=1,r[t+aE]=1,r[t+hE]=0,r[t+mE]++,this.groundNormal(t),u=!0,b?r[i+dS]-=.05*L:r[i+sw]=.05;else{wt=!0;let e=r[t+oE],n=1-_/e;n=n<0?0:n>1?1:n;let i=r[t+aE];n<i&&(n=i);let a=b2(n),o=b2(i),s=o<.9995?(a-o)/(1-o):1;r[t+ET]+=(v-r[t+ET])*s,r[t+tE]+=(y-r[t+tE])*s,r[t+nE]+=_2(x-r[t+nE])*s,r[t+aE]=n,r[t+eE]=f?0:d(r[t+ET],r[t+tE])}}let C=r[t+aE],w=u?0:(r[t+SE]+r[t+pE]*6.75*C)*(1-C)*(1-C);r[t+iE]+=(w-r[t+iE])*a[mD];{let e=_2(r[t+nE]-le-o*.2);e>1.15?r[t+nE]-=e-1.15:e<-1.15&&(r[t+nE]-=e+1.15)}{let e=r[t+nE];e!==r[t+eD]&&(r[t+eD]=e,r[t+tD]=Math.sin(e),r[t+nD]=Math.cos(e))}}if(!b&&(r[i+sw]>0&&(r[i+sw]-=n),r[i+dC]>0&&(r[i+dC]-=n)<=0&&(r[i+dC]=-1),!wt&&r[i+sw]<=0)){let e=-1,t=.15,n=0,a=!1;for(let o=0;o<2;o++){let s=i+iD+o*rD;this.home(i,o,p,m,se);let c=r[s+ET]-X[0],l=r[s+tE]-X[1],u=Math.sqrt(c*c+l*l),d=u+.22*Math.abs(_2(r[s+nE]-X[2])),f=ft+(o===0?vt:xt),h=ht+(o===0?yt:St),g=pt+(o===0?bt:Ct),_=r[s+tD],v=r[s+nD];if(Y[24]=f,Y[25]=h,Y[26]=g,Y[27]=r[s+ET],Y[28]=r[s+eE]+t6,Y[29]=r[s+tE],Y[30]=_,Y[31]=v,Y[32]=sk(r,s,_,v),ak(),X[10]>nk&&(d+=1),r[i+dC]<0&&r[i+cC]>0==(o===1)&&d<1){let t=r[i+_T],c=r[i+wT],l=o===0?1:-1,u=0;for(let e=0;e<3;e++){let n=5e3+t*16+e*4;if(r[s+CE]=l*(-.025+.09*this.rndK(i,n))*(.5+.5*c),r[s+wE]=(-.08+.17*this.rndK(i,n+1))*(.5+.5*c),r[s+TE]=l*(-.12+.34*this.rndK(i,n+2))*c,this.home(i,o,p,m,se),(u=Math.sqrt((r[s+ET]-X[0])*(r[s+ET]-X[0])+(r[s+tE]-X[1])*(r[s+tE]-X[1])))>.045)break}if(u>.02){e=o,n=u,a=!0;break}}d>t&&(t=d,e=o,n=u)}if(r[i+dC]<0&&(r[i+dC]=0),e>=0){let t=i+iD+e*rD,o=a?v2(.27+.55*n,.28,.36):v2(.115+.2*n,.115,.23);r[t+TT]=0,r[t+aE]=0,r[t+SE]=0,r[t+oE]=o,r[t+sE]=o,r[t+pE]=a?.028+.14*n:.03+.11*Math.min(n,.7),r[t+EE]=a?.4:1}}for(let e=0;e<2;e++){let t=i+iD+e*rD;if(r[t+xE]=0,r[t+TT]<.5)continue;let n=ft+(e===0?vt:xt),a=ht+(e===0?yt:St),o=pt+(e===0?bt:Ct),s=r[t+tD],c=r[t+nD],l=r[t+ET],u=r[t+eE]+t6,d=r[t+tE],p=sk(r,t,s,c);if(!f){let e=l+s*e6-n,t=d+c*e6-o;if(e*s+t*c>0){let n=e*e+t*t,o=ek*.97,s=a+r[i+fS]-(u+E3+(n<o*o?Math.sqrt(o*o-n):0));s>mt&&(mt=s)}}let m=(Y[24]=n,Y[25]=a,Y[26]=o,Y[27]=l,Y[28]=u,Y[29]=d,Y[30]=s,Y[31]=c,Y[32]=p,ak(),X[10]);if(m>nk){let e=m>50&&(n-l)*s+(o-d)*c<0?0:nk,t=r6+e+p,r=l-s*n6*Math.cos(t),i=u+n6*Math.sin(t),f=d-c*n6*Math.cos(t),h=r-n,g=i-a,_=f-o,v=Math.sqrt(h*h+g*g+_*_),y=v-ek*.998;y>0&&(ft+=h/v*y,ht+=g/v*y,pt+=_/v*y),m=e}r[t+xE]=m}r[i+mS]=mt>.45?.45:mt,c[u+S4*3]=p,c[u+S4*3+1]=F,c[u+S4*3+2]=m,Y[38]=le,a4(s,l+S4*4),c[u+C4*3]=ft,c[u+C4*3+1]=ht,c[u+C4*3+2]=pt;let Tt=0;if(re){let e=t.aimX-p,n=t.aimZ-m;Tt=Math.atan2(t.aimY-(ht+.42),Math.sqrt(e*e+n*n)),Tt=v2(Tt,-1,1)}H>=0?(r[i+TS]=r[i+dT]+(Tt-r[i+dT])*H,r[i+ES]=0):(Y[39]=Tt,w2(r,i+TS,i+ES,o,rO*4)),t.shot&&re&&(r[i+TS]=Tt);let Et=r[i+TS];ue+=(.11*L+.05*(I-L)+.13*L)*xe,ue-=.05*B,ue+=.06*it,ue+=.14*v2(_2(r[i+eC]-ne-r[i+tT]),-.8,.8)*tt,r[i+uw]=ue;let en=r[i+mw]*(1-.6*I);Y[33]=ue*.4-gt*.5,t4(Q,vO,s,l+C4*4),Y[34]=en+.03*U-Et*.12-et*.01+.02*at,n4(Q,vO,Q,vO),Y[35]=-_t*.8,r4(Q,vO,Q,vO),Y[36]=ee*.28+R*.3,Y[37]=te*.28+z*.3,i4(s,l+w4*4,Q,vO),Y[33]=ue*.6-gt*.5,t4(Q,vO,s,l+w4*4),Y[34]=en*.6+.05*U-Et*.2-et*.022-.035*B+.015*at,n4(Q,vO,Q,vO),Y[35]=-_t*.6+.03*Te*L,r4(Q,vO,Q,vO),Y[36]=ee*.38+R*.5,Y[37]=te*.38+z*.5,i4(s,l+T4*4,Q,vO),this.fk(l,u,w4,C4),this.fk(l,u,T4,w4);let tn=le+ue,nn=c[u+T4*3],rn=c[u+T4*3+1],an=c[u+T4*3+2];{let e,n=0,a=rn+.38;if(re)e=ie,n=Tt*.9;else if(t.hasLook){let r=t.lookX-p,i=t.lookZ-m;e=Math.atan2(r,i),n=v2(Math.atan2(t.lookY-a,Math.sqrt(r*r+i*i)+.3),-.6,.6)}else b?(e=ae,n=.04):(e=ne+v2(r[i+aC]+r[i+tT],-.8,.8),n=r[i+oC]);let c=(b||re||t.hasLook?iO:uO)*4;{let t=-_2(e-r[i+eC]),n=r[i+tC],a=c,s=o[a]*t+o[a+1]*n;r[i+tC]=o[a+2]*t+o[a+3]*n,r[i+eC]+=s-t;let l=_2(r[i+eC]-tn);l>1.25?r[i+eC]=tn+1.25:l<-1.25&&(r[i+eC]=tn-1.25)}Y[39]=n,w2(r,i+nC,i+rC,o,c),Y[38]=r[i+eC],a4(Q,TO),Y[34]=-r[i+nC]+.1*U-.05*L+.02*B,n4(Q,TO,Q,TO);let d=_2(r[i+eC]-tn);Y[35]=r[i+hw]*(1-U)+.13*U-d*.08+.035*Te*L,r4(Q,TO,Q,TO),Y[36]=ee*.26+r[i+hC]*.02-R*.35,Y[37]=te*.26+r[i+gC]*.02-z*.35,i4(s,l+e3*4,Q,TO),Y[52]=.45,s4(s,l+E4*4,s,l+T4*4,s,l+e3*4),this.fk(l,u,E4,T4),this.fk(l,u,e3,E4)}for(let e=0;e<2;e++){let t=i+iD+e*rD,n=e===0?1:-1,o=e*ik,d=l3+o,p=u3+o,m=d3+o,h=f3+o,g=ft+(e===0?vt:xt),_=ht+(e===0?yt:St),v=pt+(e===0?bt:Ct),y=r[t+TT]>.5,x=1;y||(x=b2(r[t+aE]*2-1),!f&&x>0&&this.groundNormal(t)),r[t+cE]+=(r[t+uE]*x-r[t+cE])*a[gD],r[t+lE]+=(r[t+dE]*x-r[t+lE])*a[gD];let S=r[t+cE],C=r[t+lE],w=Math.sqrt(1-S*S-C*C),T=r[t+nE],E=r[t+tD],D=r[t+nD];Y[38]=T,a4(Q,vO);{let e=1+w,t=1/Math.sqrt(C*C+S*S+e*e);Q[EO]=C*t,Q[33]=0,Q[34]=-S*t,Q[35]=e*t,E2(Q,yO,Q,EO,Q,vO)}let O=r[t+iE],k=r[t+ET],A=r[t+eE]+t6+O,j=r[t+tE],M=r[t+rE];if(y){Y[0]=0,Y[1]=E3,Y[2]=e6,c4(Q,yO);let e=(g-k-X[0])*E+(v-j-X[2])*D,n=r[t+xE],i=x2(.1,.5,e)*S2(.55,.95,L)*(b?1:.8);(M+=((i>n?i:n)-M)*a[hD])<n&&(M=n),r[t+gE]+=(1-r[t+gE])*a[vD]}else{let e=r[t+aE],n=r[t+EE],i=S2(.45,1.25,L)*n,o=-S2(.3,.1,L)*n,s=e<.3?i:S2(i,o,b2((e-.3)/.6));M+=(s-M)*a[bD],r[t+gE]+=(0-r[t+gE])*a[vD]}r[t+rE]=M,Y[34]=M,n4(Q,bO,Q,yO);let N=k,P=A,F=j;if(M<0){Y[0]=0,Y[1]=i6,Y[2]=a6,c4(Q,yO);let e=X[0],t=X[1],n=X[2];Y[0]=0,Y[1]=i6,Y[2]=a6,c4(Q,bO),N+=e-X[0],P+=t-X[1],F+=n-X[2]}Y[0]=0,Y[1]=E3,Y[2]=e6,c4(Q,bO);let I=N+X[0],R=P+X[1],z=F+X[2],B=le+n*.2+v2(_2(r[t+nE]-le-n*.2),-1.5,1.5)*.5,ee=Math.sin(B),te=Math.cos(B);Y[12]=g,Y[13]=_,Y[14]=v,Y[15]=I,Y[16]=R,Y[17]=z,Y[18]=x3,Y[19]=S3,Y[20]=ee,Y[21]=.06,Y[22]=te,Y[23]=tk,m4(),r[t+bE]=X[9];let ne=X[0],re=X[1],ie=X[2],V=X[6],H=X[7],U=X[8];I=X[3],R=X[4],z=X[5],Y[6]=(ne-g)/x3,Y[7]=(re-_)/x3,Y[8]=(ie-v)/x3,Y[9]=V,Y[10]=H,Y[11]=U,p4(s,l+d*4,0+e*2),Y[6]=(I-ne)/S3,Y[7]=(R-re)/S3,Y[8]=(z-ie)/S3,Y[9]=V,Y[10]=H,Y[11]=U,p4(s,l+p*4,1+e*2),T2(s,l+m*4,Q,bO);let ae=r[t+gE];Y[34]=M>0?-M*ae:0,n4(s,l+h*4,Q,bO),c[u+d*3]=g,c[u+d*3+1]=_,c[u+d*3+2]=v,c[u+p*3]=ne,c[u+p*3+1]=re,c[u+p*3+2]=ie,c[u+m*3]=I,c[u+m*3+1]=R,c[u+m*3+2]=z,Y[0]=0,Y[1]=-E3,Y[2]=-e6,c4(Q,bO);let oe=I+X[0],se=R+X[1],ce=z+X[2];c[u+h*3]=oe,c[u+h*3+1]=se,c[u+h*3+2]=ce,M<0?(Y[0]=0,Y[1]=i6,Y[2]=a6,c4(Q,bO),r[t+_E]=oe+X[0],r[t+vE]=se+X[1],r[t+yE]=ce+X[2]):(r[t+_E]=oe-S*t6,r[t+vE]=se-w*t6,r[t+yE]=ce-C*t6)}let on=l+T4*4;{let e=L,n=S2(r[i+mT],-.155,I)+.022*e*xe,a=S2(r[i+mT+1],0,I)+.016*e*Ce+et*.0035,o=S2(r[i+mT+2],.09,I)-.035*e*xe,d=S2(r[i+mT+3],1.12+.3*r[i+_w],I)+.1*e*Se+.03*at,f=S2(r[i+mT+4],.1,I)-.07*e*Ce+.025*it-.012*et*tt,p=S2(r[i+mT+5],.32,I);Y[33]=d,t4(Q,xO,s,on),Y[34]=f,n4(Q,xO,Q,xO),Y[35]=p,r4(Q,xO,Q,xO),Y[0]=n,Y[1]=a,Y[2]=o,c4(s,on);let m=nn+X[0],h=rn+X[1],g=an+X[2],_=1-.75*U;if(m+=r[i+yC]*_,h+=r[i+bC]*_,g+=r[i+xC]*_,U>.001){Y[0]=-.135,Y[1]=.19,Y[2]=.075,c4(s,on);let e=nn+X[0],n=rn+X[1],a=an+X[2],o=r[i+CS]+r[i+iT],c=r[i+aT];if(re){let s=t.aimX-e,l=t.aimZ-a,u=t.aimY-n-l6.boreY,d=Math.sqrt(s*s+l*l);d<1e-4&&(s=Math.sin(oe),l=Math.cos(oe)),o=Math.atan2(s,l),c=Math.atan2(u,d>1e-4?d:1),r[i+iT]=_2(o-r[i+CS]),r[i+aT]=c}Y[38]=o,a4(Q,SO),Y[34]=-c,n4(Q,SO,Q,SO),Y[35]=.07,r4(Q,SO,Q,SO),Y[52]=U,s4(Q,xO,Q,xO,Q,SO),m+=(e-m)*U,h+=(n-h)*U,g+=(a-g)*U}if(re){Y[0]=0,Y[1]=0,Y[2]=1,c4(Q,xO);let e=X[0],n=X[1],a=X[2];Y[0]=l6.muzzle[0]-l6.stock[0],Y[1]=l6.muzzle[1]-l6.stock[1],Y[2]=l6.muzzle[2]-l6.stock[2],c4(Q,xO);let o=t.aimX-m-X[0],s=t.aimY-h-X[1],c=t.aimZ-g-X[2],l=Math.sqrt(o*o+s*s+c*c)||1;r[i+lw]=Math.acos(v2((e*o+n*s+a*c)/l,-1,1))}else r[i+lw]=0;(B>.001||B<-.001)&&(Y[34]=-.075*B,n4(Q,xO,Q,xO),Y[33]=.03*B*r[i+xS],t4(Q,xO,Q,xO),Y[0]=0,Y[1]=0,Y[2]=-.05*B,c4(Q,xO),m+=X[0],h+=X[1],g+=X[2]),Y[0]=-l6.stock[0],Y[1]=-l6.stock[1],Y[2]=-l6.stock[2],c4(Q,xO);let v=m+X[0],y=h+X[1],b=g+X[2];Y[33]=-.16*U-.1*L-.05*B,t4(Q,vO,s,on),Y[35]=.05*U+.028*et+.05*L,r4(s,l+t3*4,Q,vO),Y[33]=-.06*U+.1*L-.1*B,t4(Q,vO,s,on),Y[35]=-.13*U-.028*et-.05*L,r4(s,l+a3*4,Q,vO),this.fk(l,u,t3,T4),this.fk(l,u,a3,T4),this.fk(l,u,n3,t3),this.fk(l,u,o3,a3),E2(Q,CO,Q,xO,g6,0),Y[0]=y6[0],Y[1]=y6[1],Y[2]=y6[2],c4(Q,CO);let x=v-X[0],S=y-X[1],C=b-X[2],w=c[u+o3*3],T=c[u+o3*3+1],E=c[u+o3*3+2];Y[0]=S2(-.5,-.78,U),Y[1]=S2(-.8,-.55,U),Y[2]=-.3+.15*U,c4(s,on),Y[12]=w,Y[13]=T,Y[14]=E,Y[15]=x,Y[16]=S,Y[17]=C,Y[18]=w3,Y[19]=T3,Y[20]=X[0],Y[21]=X[1],Y[22]=X[2],Y[23]=.985,m4();let D=X[0],O=X[1],k=X[2],A=X[3],j=X[4],M=X[5],N=X[6],P=X[7],F=X[8];Y[6]=(D-w)/w3,Y[7]=(O-T)/w3,Y[8]=(k-E)/w3,Y[9]=N,Y[10]=P,Y[11]=F,p4(s,l+o3*4,6),Y[6]=(A-D)/T3,Y[7]=(j-O)/T3,Y[8]=(M-k)/T3,Y[9]=N,Y[10]=P,Y[11]=F,p4(s,l+s3*4,7),c[u+s3*3]=D,c[u+s3*3+1]=O,c[u+s3*3+2]=k,c[u+c3*3]=A,c[u+c3*3+1]=j,c[u+c3*3+2]=M,T2(s,l+c3*4,Q,CO);let R=v+(A-x),z=y+(j-S),ee=b+(M-C);c[u+_3*3]=R,c[u+_3*3+1]=z,c[u+_3*3+2]=ee,T2(s,l+_3*4,Q,xO),Y[0]=l6.muzzle[0],Y[1]=l6.muzzle[1],Y[2]=l6.muzzle[2],c4(Q,xO),r[i+cw]=R+X[0],r[i+cw+1]=z+X[1],r[i+cw+2]=ee+X[2],Y[0]=0,Y[1]=0,Y[2]=1,c4(Q,xO),r[i+cw+3]=X[0],r[i+cw+4]=X[1],r[i+cw+5]=X[2],E2(Q,wO,Q,xO,_6,0),Y[0]=l6.foregrip[0],Y[1]=l6.foregrip[1],Y[2]=l6.foregrip[2],c4(Q,xO);let te=R+X[0],ne=z+X[1],ie=ee+X[2];Y[0]=b6[0],Y[1]=b6[1],Y[2]=b6[2],c4(Q,wO);let V=te-X[0],H=ne-X[1],ae=ie-X[2],se=c[u+n3*3],ce=c[u+n3*3+1],le=c[u+n3*3+2];Y[0]=S2(.45,.3,U),Y[1]=S2(-.85,-.95,U),Y[2]=-.25+.3*U,c4(s,on),Y[12]=se,Y[13]=ce,Y[14]=le,Y[15]=V,Y[16]=H,Y[17]=ae,Y[18]=w3,Y[19]=T3,Y[20]=X[0],Y[21]=X[1],Y[22]=X[2],Y[23]=.985,m4();let ue=X[0],de=X[1],fe=X[2],pe=X[3],me=X[4],he=X[5],ge=X[6],_e=X[7],ve=X[8];Y[6]=(ue-se)/w3,Y[7]=(de-ce)/w3,Y[8]=(fe-le)/w3,Y[9]=ge,Y[10]=_e,Y[11]=ve,p4(s,l+n3*4,4),Y[6]=(pe-ue)/T3,Y[7]=(me-de)/T3,Y[8]=(he-fe)/T3,Y[9]=ge,Y[10]=_e,Y[11]=ve,p4(s,l+r3*4,5),c[u+r3*3]=ue,c[u+r3*3+1]=de,c[u+r3*3+2]=fe,c[u+i3*3]=pe,c[u+i3*3+1]=me,c[u+i3*3+2]=he,T2(s,l+i3*4,Q,wO)}if(t.shot){let e=r[i+Cw]*(.85+.3*this.rnd(i)),t=(this.rnd(i)-.5)*2.4;r[i+bS]+=92*e,r[i+xS]=t+(t<0?-.4:.4),r[i+SS]=r[i+c9],r[i+dS]-=.12*e;let n=Math.sin(oe),a=Math.cos(oe),o=.7+.6*this.rnd(i);r[i+_S]-=n*.6*e*o,r[i+vS]-=a*.6*e*o,r[i+_C]+=n*.8*o,r[i+vC]+=a*.8*o,r[i+wS]-=(2.5+3.5*this.rnd(i))*e}}fk(e,t,n,r){let i=this.BP;Y[0]=y3[n*3],Y[1]=y3[n*3+1],Y[2]=y3[n*3+2],c4(this.BQ,e+r*4),i[t+n*3]=i[t+r*3]+X[0],i[t+n*3+1]=i[t+r*3+1]+X[1],i[t+n*3+2]=i[t+r*3+2]+X[2]}resync(e,t,n,r,i,a,o,s,c,l){let u=this.S,d=e+iD,f=d+rD;for(let e=0;e<2;e++){let t=d+e*rD;u[t+TT]>.5||u[t+aE]<.5||(u[t+TT]=1,u[t+aE]=1,u[t+hE]=0,u[t+mE]++,u[t+eE]=this.flat?0:this.terrain(u[t+ET],u[t+tE]),this.groundNormal(t))}let p=u[d+TT]>.5,m=u[f+TT]>.5,h=(u[d+ET]+Math.sin(u[d+nE])*e6-t)*r+(u[d+tE]+Math.cos(u[d+nE])*e6-n)*i,g=(u[f+ET]+Math.sin(u[f+nE])*e6-t)*r+(u[f+tE]+Math.cos(u[f+nE])*e6-n)*i,_;if(p||m){let t=this.rndK(e,101+7*u[e+rT]),n=this.rndK(e,102+7*u[e+rT]),r=u[d+hE],i=u[f+hE],l=p&&m?r<.1&&i>=.1?1:i<.1&&r>=.1||t<.5==h>=g?0:1:+!p,v=l===0?h:g,y=s>1e-4?(c*s-v)/s:.5;y+=.4*n,y=y<0?0:y>.92?.92:y;let b=y*o;if(u[(l===0?f:d)+TT]<.5){let e=b+.5;e-=Math.floor(e);let t=(1-e)*2*a,n=.09;t<n&&(b=Math.max(0,b-(n-t)/(2*a)))}_=b-.5*l}else{let t=u[d+aE]>=u[f+aE]?0:1;_=1-(.065+.05*this.rndK(e,103+7*u[e+rT]))/(2*a)-.5*t}_-=Math.floor(_),u[e+S9]=_;for(let e=0;e<2;e++){let t=d+e*rD,n=_+.5*e;if(n-=Math.floor(n),u[t+fE]=n,u[t+TT]<.5){let e=(1-n)*2*a;u[t+oE]=Math.max(.06,e),u[t+SE]=u[t+iE],u[t+aE]=0,u[t+pE]=.1,u[t+EE]=1}}}onStop(e,t,n,r){let i=this.S,a=e+iD,o=a+rD,s=i[a+TT]>.5,c=i[o+TT]>.5,l=i[e+S9],u=(.262+.19*Math.exp(-r/2.2))*i[e+xw],d=l+.5;d-=Math.floor(d);let f=(1-l)*2*u,p=(1-d)*2*u,m;if(!s&&!c)m=f<=p?0:1;else if(!s)m=0;else if(!c)m=1;else{let e=r>1e-6?1/r:0;m=i[a+ET]*t*e+i[a+tE]*n*e>=i[o+ET]*t*e+i[o+tE]*n*e?0:1}i[e+mC]=m===0?1:-1;for(let e=0;e<2;e++){let t=a+e*rD;if(i[t+TT]>.5)continue;let n=i[t+aE],r=v2(e===0?f:p,.07,.12);e!==m&&(r+=.07),i[t+sE]=r,i[t+EE]=1,i[t+oE]=r/Math.max(.08,1-n)}i[e+sw]=.04}writeSkinMatrices(e,t,n=0,r=16,i=`columns`){this.writeMatrices(e,t,n,i===`rows3x4`?12:r,!0,i===`rows3x4`)}writeSkinRows3x4(e,t,n=0){this.writeMatrices(e,t,n,12,!0,!0)}writeBoneMatrices(e,t,n=0,r=16,i=`columns`){this.writeMatrices(e,t,n,i===`rows3x4`?12:r,!1,i===`rows3x4`)}writeMatrices(e,t,n,r,i,a){let o=this.BQ,s=this.BP,c=this.S,l=e*aD,u=c[l+nw],d=c[l+rw],f=c[l+iw],p=e*x4*4,m=e*x4*3,h=n,g=r===16;for(let e=0;e<x4;e++,p+=4,m+=3,h+=r){let n=o[p],r=o[p+1],c=o[p+2],l=o[p+3],_=n*n,v=r*r,y=c*c,b=n*r,x=n*c,S=r*c,C=l*n,w=l*r,T=l*c,E=1-2*(v+y),D=2*(b+T),O=2*(x-w),k=2*(b-T),A=1-2*(_+y),j=2*(S+C),M=2*(x+w),N=2*(S-C),P=1-2*(_+v),F=s[m]-u,I=s[m+1]-d,L=s[m+2]-f;if(i){let t=v3[e*3],n=v3[e*3+1],r=v3[e*3+2];F-=E*t+k*n+M*r,I-=D*t+A*n+N*r,L-=O*t+j*n+P*r}a?(t[h]=E,t[h+1]=k,t[h+2]=M,t[h+3]=F,t[h+4]=D,t[h+5]=A,t[h+6]=N,t[h+7]=I,t[h+8]=O,t[h+9]=j,t[h+10]=P,t[h+11]=L):g?(t[h]=E,t[h+1]=D,t[h+2]=O,t[h+3]=0,t[h+4]=k,t[h+5]=A,t[h+6]=j,t[h+7]=0,t[h+8]=M,t[h+9]=N,t[h+10]=P,t[h+11]=0,t[h+12]=F,t[h+13]=I,t[h+14]=L,t[h+15]=1):(t[h]=E,t[h+1]=D,t[h+2]=O,t[h+3]=k,t[h+4]=A,t[h+5]=j,t[h+6]=M,t[h+7]=N,t[h+8]=P,t[h+9]=F,t[h+10]=I,t[h+11]=L)}}getPoseOrigin(e,t){let n=this.S,r=e*aD;t[0]=n[r+nw],t[1]=n[r+rw],t[2]=n[r+iw]}getPose(e,t){let n=t??{rot:new Float32Array(x4*4),pos:new Float32Array(x4*3)},r=this.BQ,i=this.BP,a=this.S,o=e*aD,s=e*x4*4,c=e*x4*3,l=b4.parents;for(let e=0;e<x4;e++){let t=l[e];t<0?(n.rot[e*4]=r[s+e*4],n.rot[e*4+1]=r[s+e*4+1],n.rot[e*4+2]=r[s+e*4+2],n.rot[e*4+3]=r[s+e*4+3],n.pos[e*3]=i[c+e*3]-a[o+nw],n.pos[e*3+1]=i[c+e*3+1]-a[o+rw],n.pos[e*3+2]=i[c+e*3+2]-a[o+iw]):(e4(Q,vO,r,s+t*4,r,s+e*4),n.rot[e*4]=Q[vO],n.rot[e*4+1]=Q[1],n.rot[e*4+2]=Q[2],n.rot[e*4+3]=Q[3],Y[3]=i[c+e*3]-i[c+t*3],Y[4]=i[c+e*3+1]-i[c+t*3+1],Y[5]=i[c+e*3+2]-i[c+t*3+2],l4(r,s+t*4),n.pos[e*3]=X[0],n.pos[e*3+1]=X[1],n.pos[e*3+2]=X[2])}return n}getMuzzle(e,t){let n=this.S,r=e*aD+cw;for(let e=0;e<6;e++)t[e]=n[r+e]}getBoneWorld(e,t,n){let r=e*x4*4+t*4,i=e*x4*3+t*3;n[0]=this.BP[i],n[1]=this.BP[i+1],n[2]=this.BP[i+2],n[3]=this.BQ[r],n[4]=this.BQ[r+1],n[5]=this.BQ[r+2],n[6]=this.BQ[r+3]}getFoot(e,t,n){let r=this.S,i=e*aD+iD+t*rD;return n.planted=r[i+TT]>.5,n.x=r[i+_E],n.y=r[i+vE],n.z=r[i+yE],n.ax=r[i+ET],n.ay=r[i+eE],n.az=r[i+tE],n.yaw=r[i+nE],n.pitch=r[i+rE],n.plants=r[i+mE],n.stretch=r[i+bE],n}aimError(e){return this.S[e*aD+lw]}clothLengthError(e){return vx(this.cloth,e)}clothWidthStretch(e){return yx(this.cloth,e)}idleCarry(e){return this.S[e*aD+gT]}idleWeight(e){let t=e*aD;return(1-this.S[t+w9])*(1-this.S[t+E9])}ragdollState(e){return this.rag.state[e]}gaitPhase(e){return this.S[e*aD+S9]}},lk=i9();function uk(e,t){return new ck(e,t)}function dk(e,t,n,r=1){let i=e=>Math.max(0,Math.min(255,Math.round(e*255)));return r>=1?`rgb(${i(e)},${i(t)},${i(n)})`:`rgba(${i(e)},${i(t)},${i(n)},${r})`}function fk(e){let[t,n,r]=e,i=.92/Math.max(t,n,r,.001),a=[t*i*.86+.14,n*i*.86+.14,r*i*.86+.14];return{base:dk(t,n,r),bright:dk(a[0],a[1],a[2]),deep:dk(t*.42,n*.42,r*.42),rgb:a}}var pk=n.map(fk),mk=fk([.78,.74,.66]),hk=e=>pk[e]??mk,$={panelTop:`rgba(27,28,32,0.93)`,panelBottom:`rgba(14,15,17,0.95)`,well:`rgba(7,8,9,0.72)`,raised:`#26282d`,raisedHi:`#34373d`,keyline:`rgba(0,0,0,0.72)`,line:`rgba(239,230,210,0.10)`,lineStrong:`rgba(239,230,210,0.22)`,ivory:`#efe6d2`,ivoryDim:`#b8b09e`,muted:`#8a8477`,faint:`#5d594f`,gold:`#c8a45c`,goldBright:`#ecd08a`,goldDim:`#7f6b40`,amber:`#ffb23a`,amberHot:`#ffd98a`,amberDeep:`#e2701c`,amberGlow:`rgba(255,170,50,0.55)`,danger:`#ff5a48`,dangerDeep:`#b3201c`,violet:`#b08cff`,violetDeep:`#5d3fc0`,ok:`#7fe08a`},gk={radiusPad:.12,radiusScale:1.27,thicknessPx:1.5,outlinePx:1,outlineAlpha:.72,own:[.94,.99,.8],ally:[1,.87,.45],enemy:[1,.56,.47],neutral:[.94,.9,.82],alpha:1,notches:4,notchFraction:.03,notchPhase:.125,hoverDashes:8,hoverDuty:.6,hoverAlpha:.8,facingTickLength:2.4,facingTickWidth:1.4,innerGlow:.35,innerGlowAlpha:0,popScale:1.15,popSeconds:.12,emissive:1};function _k(e){return e+gk.radiusPad}var vk=`models/rush.glb`;function yk(){let e=new URL(`./`+vk,location.href).href;return new Promise((t,n)=>{let r=new Worker(new URL(new URL(`artWorker-BPaehYUr.js`,import.meta.url).href,``+import.meta.url),{type:`module`});r.onmessage=e=>{r.terminate(),e.data.parts?t({source:`rush`,parts:e.data.parts}):n(Error(e.data.error))},r.onerror=e=>{r.terminate(),n(Error(`Rush could not be prepared: ${e.message}`))},r.postMessage({url:e})})}var bk=class{main;all=[];boneCount;paletteFloats;mirrors=[];viewCount=-1;vT;vC;vP;vB;constructor(e,t,n,r){if(t.parts.length===0)throw Error(`unit art has no parts`);for(let i of t.parts){let t=e.addModel(i.asset);if(t.boneCount!==r)throw Error(`unit part "${i.name}" has ${t.boneCount} bones, the animator drives ${r}`);this.all.push(e.createBatch(t,n))}this.main=this.all[0],this.mirrors=this.all.slice(1),this.boneCount=r,this.paletteFloats=r*12}sync(e){if(this.main.count=e,this.mirrors.length!==0){if(e!==this.viewCount){let t=this.main;this.vT=t.transforms.subarray(0,e*16),this.vC=t.teamColors.subarray(0,e*4),this.vP=t.params.subarray(0,e*4),this.vB=t.bones.subarray(0,e*this.paletteFloats),this.viewCount=e}for(let t of this.mirrors)t.count=e,t.transforms.set(this.vT),t.teamColors.set(this.vC),t.params.set(this.vP),t.bones.set(this.vB)}}},xk=class{anim;boneCount;paletteFloats;tmp=new Float64Array(8);constructor(e,t){this.anim=uk(e,{terrain:t}),this.boneCount=this.anim.boneCount,this.paletteFloats=this.boneCount*12}spawn(e,t,n,r,i,a,o){this.anim.spawn(e,t,n,r,i),this.anim.writeSkinRows3x4(e,a,o)}beginFrame(){this.anim.beginFrame()}update(e,t,n,r,i){return this.anim.update(e,t,n)?(this.anim.writeSkinRows3x4(e,r,i),!0):!1}origin(e,t,n,r){if(t)this.anim.getPoseOrigin(e,this.tmp),n[r]=this.tmp[0],n[r+1]=this.tmp[1],n[r+2]=this.tmp[2];else{let t=this.anim.origin;n[r]=t[e*3],n[r+1]=t[e*3+1],n[r+2]=t[e*3+2]}}muzzle(e,t){this.anim.getMuzzle(e,t)}lodForDistance(e){return this.anim.lodForDistance(e)}},Sk={Selected:0,Hover:1,Marker:2},Ck=e=>Number.isInteger(e)?e.toFixed(1):String(e),wk=gk,Tk=`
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
    let strokePx = max(max(${Ck(wk.thicknessPx)} * ui, 1.25), dc.centreRadius.w / mpp * ${Ck(.012)});
    let halfW = strokePx * 0.5 * foot;
    let e = abs(dist - R);
    // Angle around the ring in turns, measured from the facing.
    let turns = atan2(fwd.x * rdir.y - fwd.y * rdir.x, dot(fwd, rdir)) / (2.0 * PI);
    var mask = 1.0;
    if (kind < 0.5) {
      let q = fract((turns - ${Ck(wk.notchPhase)}) * ${Ck(wk.notches)});
      let arc = min(q, 1.0 - q) / ${Ck(wk.notches)} * 2.0 * PI * R;
      let gapHalf = ${Ck(wk.notchFraction*.5)} * 2.0 * PI * R;
      mask = smoothstep(gapHalf - mpp * 0.5, gapHalf + mpp * 0.5, arc);
    } else {
      let q = fract(turns * ${Ck(wk.hoverDashes)});
      let aa = mpp * ${Ck(wk.hoverDashes)} / (2.0 * PI * R);
      mask = smoothstep(0.0, aa, q) * (1.0 - smoothstep(${Ck(wk.hoverDuty)}, ${Ck(wk.hoverDuty)} + aa, q));
    }
    line = (1.0 - smoothstep(halfW - foot * 0.5, halfW + foot * 0.5, e)) * mask;
    let outW = halfW + max(${Ck(wk.outlinePx)} * ui, strokePx * 0.5) * foot;
    keyline = (1.0 - smoothstep(outW - foot * 0.5, outW + foot * 0.5, e)) * mask * ${Ck(wk.outlineAlpha)};
    if (kind < 0.5) {
      // Facing tick just outside the ring.
      let a = dot(d.xz, fwd); let c = abs(fwd.x * d.z - fwd.y * d.x);
      let th = halfW * 2.0;
      let a0 = R + halfW; let a1 = a0 + th * ${Ck(wk.facingTickLength)};
      let tick = smoothstep(a0 - mpp, a0, a) * (1.0 - smoothstep(a1, a1 + mpp, a)) * (1.0 - smoothstep(th * ${Ck(wk.facingTickWidth*.5)}, th * ${Ck(wk.facingTickWidth*.5)} + mpp, c));
      let ko = outW - halfW;
      let tickKey = smoothstep(a0 - mpp, a0, a) * (1.0 - smoothstep(a1 + ko, a1 + ko + mpp, a)) * (1.0 - smoothstep(th * ${Ck(wk.facingTickWidth*.5)} + ko, th * ${Ck(wk.facingTickWidth*.5)} + ko + mpp, c));
      line = max(line, tick);
      keyline = max(keyline, tickKey * ${Ck(wk.outlineAlpha)});
      glow = smoothstep(R * ${Ck(1-wk.innerGlow)}, R, dist) * (1.0 - smoothstep(R - foot, R, dist)) * ${Ck(wk.innerGlowAlpha)};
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
  return Out(vec4f(dc.color.rgb * (lit / a), a), vec4f(dc.color.rgb * (line * ${Ck(wk.emissive)} + glow * 0.6) * op, a));
}
`,Ek=`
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
`;function eA(e,t,n){let r=e.device,i={data:new Float32Array(t*12),count:0,capacity:t},a={data:new Float32Array(n*12),count:0,capacity:n},o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,s=r.createBuffer({label:`app-decals`,size:i.data.byteLength,usage:o}),c=r.createBuffer({label:`app-streaks`,size:a.data.byteLength,usage:o}),l=r.createBindGroupLayout({label:`app-fx`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),u=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:s}}]}),d=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:c}}]}),f={color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}},p=r.createShaderModule({label:`app-decals`,code:Tk}),m=r.createRenderPipeline({label:`app-decals`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l,e.layouts.depth]}),vertex:{module:p,entryPoint:`vs`},fragment:{module:p,entryPoint:`fs`,targets:[{format:e.formats.gbuffer[0],blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}},{format:e.formats.emissive,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{cullMode:`front`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`always`}}),h=r.createShaderModule({label:`app-streaks`,code:Ek}),g=r.createRenderPipeline({label:`app-streaks`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l]}),vertex:{module:h,entryPoint:`vs`},fragment:{module:h,entryPoint:`fs`,targets:[{format:e.formats.hdr,blend:f}]},primitive:{cullMode:`none`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`greater-equal`}}),_=e.addHooks({decals(e,t){let n=Math.min(i.count,i.capacity);n!==0&&(r.queue.writeBuffer(s,0,i.data,0,n*12),e.setPipeline(m),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,u),e.setBindGroup(2,t.depthBindGroup),e.draw(36,n))},forward(e,t){let n=Math.min(a.count,a.capacity);n!==0&&(r.queue.writeBuffer(c,0,a.data,0,n*12),e.setPipeline(g),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,d),e.draw(6,n))}});return{decals:i,streaks:a,dispose(){_(),s.destroy(),c.destroy()}}}var tA={move:J.Move,attackMove:J.AttackMove,stop:J.Stop,hold:J.Hold,patrol:J.Patrol},nA=e=>e===`move`||e===`attackMove`||e===`patrol`;function rA(e,t,n,r,i,a=-1){return e===`stop`?{type:J.Stop,units:t}:e===`hold`?{type:J.Hold,units:t,queue:i}:e===`move`&&a>=0?{type:J.AttackTarget,units:t,target:a,queue:i}:{type:tA[e],units:t,x:n,z:r,queue:i}}var iA=(()=>{let e=[[p0.Idle,r9.Idle],[p0.Moving,r9.Moving],[p0.Windup,r9.Windup],[p0.Backswing,r9.Backswing],[p0.Aiming,r9.Aiming],[p0.Dead,r9.Dead]],t=new Uint8Array(16).fill(r9.Idle);for(let[n,r]of e)t[n]=r;return t})(),aA=e=>e===p0.Windup||e===p0.Backswing||e===p0.Aiming,oA=class{acc=0;alpha=0;step;maxSteps;constructor(e=t,n=5){this.step=e,this.maxSteps=n}advance(e){if(!(e>0))return this.alpha=this.acc/this.step,0;this.acc+=e;let t=Math.floor(this.acc/this.step+1e-9);return t>this.maxSteps?(t=this.maxSteps,this.acc=0):(this.acc-=t*this.step,this.acc<0&&(this.acc=0)),this.alpha=this.acc/this.step,t}reset(){this.acc=0,this.alpha=0}};function sA(e,t,n,r,i){let a=e+(n-e)*i,o=t+(r-t)*i;return a*a+o*o<1e-4?Math.atan2(n,r):Math.atan2(a,o)}function cA(e,n){return(e-1+n)*t}var lA=6,uA=1.2,dA=.1,fA=1.8,pA=48,mA=.5,hA=.95,gA=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,_A=class{renderer;game;cam;poser;units;batch;lights;fx;art;overlay=null;groundMarkers=!0;animMs=0;posed=0;drawn=0;flatteners=new Float32Array(128);flattenerCount=0;flatDist=new Float32Array(32);inp=i9();ringOwn=new Float32Array(3);ringEnemy=new Float32Array(3);markerColor=new Float32Array([.62,.86,.42,1,.1,.07,.1,.75,.62]);muz=new Float64Array(8);scr=new Float32Array(3);pt=new Float32Array(3);camera;frame;dirtyReset=!1;constructor(e,t,n,r){this.renderer=e,this.game=t,this.cam=n,this.art=r,this.poser=new xk(t.maxUnits,(e,n)=>t.groundY(e,n)),this.units=new bk(e,r,t.maxUnits,this.poser.boneCount),this.batch=this.units.main,this.lights=e.createPointLights(256),this.fx=eA(e,t.maxUnits+t.markers.capacity+1,t.tracers.capacity*3);for(let e=0;e<3;e++)this.ringOwn[e]=gA(gk.own[e]),this.ringEnemy[e]=gA(gk.enemy[e]);this.camera={eye:n.eye,target:n.target,fovY:n.fovY,near:n.near},this.frame={camera:this.camera,lighting:null,time:0,batches:this.units.all,lights:this.lights,cut:!1};for(let e=0;e<t.maxUnits;e++)this.hide(e)}restart(){let e=this.game;for(let t=0;t<e.maxUnits;t++)this.hide(t);this.units.sync(0),this.fx.decals.count=0,this.fx.streaks.count=0,this.lights.count=0,this.flattenerCount=0}hide(e){let t=this.batch.transforms,n=e*16;t[n+12]=0,t[n+13]=-1e5,t[n+14]=0}update(e,t,r,i,a){let o=performance.now(),s=this.game,c=s.view,l=this.cam,u=this.poser,d=this.inp,f=this.batch,p=f.transforms,m=f.teamColors,h=f.params,g=f.bones,_=u.paletteFloats,v=c.slotEnd,y=l.eye,b=this.fx.decals,x=b.data,S=this.overlay,C=s.sim.unitDefs,w=s.hovered,T=this.flatteners,E=this.flatDist,D=l.dist<pA,O=0,k=this.pt,A=this.scr,j=0,M=0,N=0,P=0;u.beginFrame();for(let o=0;o<v;o++){let f=s.vis[o];if(f===p2.None){this.hide(o);continue}let v=o*4,F,I,L,R=0;if(f===p2.Alive)F=c.prevX[o]+(c.x[o]-c.prevX[o])*t,I=c.prevZ[o]+(c.z[o]-c.prevZ[o])*t,L=sA(c.prevDirX[o],c.prevDirZ[o],c.dirX[o],c.dirZ[o],t);else{let e=r-s.deathTime[o];if(e>7.2){s.release(o),this.hide(o);continue}R=e>lA?(e-lA)/uA:0,F=s.deathX[o],I=s.deathZ[o],L=s.deathYaw[o]}if(s.fresh[o]?(s.fresh[o]=0,u.spawn(o,s.animSeed(o),F,I,L,g,o*_),h[v+3]=1,this.dirtyReset=!0):h[v+3]=0,d.x=F,d.z=I,d.yaw=L,d.hasAim=!1,d.hasLook=!1,f===p2.Alive){let e=c.state[o];d.state=iA[e],d.vx=c.velX[o],d.vz=c.velZ[o];let n=c.target[o];if(n>=0&&s.vis[n]===p2.Alive){let r=c.prevX[n]+(c.x[n]-c.prevX[n])*t,i=c.prevZ[n]+(c.z[n]-c.prevZ[n])*t,a=s.groundY(r,i)+m2;aA(e)?(d.hasAim=!0,d.aimX=r,d.aimY=a,d.aimZ=i):(d.hasLook=!0,d.lookX=r,d.lookY=a+.4,d.lookZ=i)}}else d.state=r9.Dead,d.vx=0,d.vz=0;d.shot=s.shot[o]===1,s.shot[o]=0,d.hit=s.hit[o]===1,s.hit[o]=0,d.hitDirX=s.hitDirX[o],d.hitDirZ=s.hitDirZ[o],d.hitStrength=1;let z=F-y[0],B=I-y[2],ee=Math.sqrt(z*z+B*B+y[1]*y[1]);d.lod=u.lodForDistance(ee),u.update(o,d,e,g,o*_)&&N++,P++;let te=o*16;p[te]=1,p[te+5]=1,p[te+10]=1,p[te+15]=1,u.origin(o,f===p2.Corpse,p,te+12);let ne=s.visTeam[o],re=n[ne]??n[0];m[v]=re[0],m[v+1]=re[1],m[v+2]=re[2];let ie=s.hitTime[o],V=ie>=0&&f===p2.Alive?1-(r-ie)/dA:0,H=s.selected[o]===1,U=o===w;if(h[v]=V>0?V>1?1:V:0,h[v+1]=+!!H,h[v+2]=R,D){let e=O<32?O++:ee<E[31]?31:-1;if(e>=0){for(;e>0&&E[e-1]>ee;e--){E[e]=E[e-1];let t=e*4;T[t]=T[t-4],T[t+1]=T[t-3],T[t+2]=T[t-2],T[t+3]=T[t-1]}let t=e*4;E[e]=ee,T[t]=p[te+12],T[t+1]=p[te+13],T[t+2]=p[te+14],T[t+3]=f===p2.Alive?mA:hA}}if(f!==p2.Alive)continue;let ae=p[te+13];if(s.rx[o]=F,s.ry[o]=ae,s.rz[o]=I,(H||U)&&j<b.capacity){let e=j++*12,t=ne===0?this.ringOwn:this.ringEnemy,n=H?(r-s.selTime[o])/gk.popSeconds:1;x[e]=F,x[e+1]=ae,x[e+2]=I,x[e+3]=_k(C[c.kind[o]].radius),x[e+4]=t[0],x[e+5]=t[1],x[e+6]=t[2],x[e+7]=H?Sk.Selected:Sk.Hover,x[e+8]=Math.sin(L),x[e+9]=Math.cos(L),x[e+10]=n>=0&&n<1?gk.popScale+(1-gk.popScale)*(1-(1-n)*(1-n)):1,x[e+11]=H?gk.alpha:gk.hoverAlpha}S&&M<S.x.length&&(k[0]=F,k[1]=ae+fA+.12,k[2]=I,l.project(k,i,a,A)&&A[0]>-40&&A[0]<i+40&&A[1]>-20&&A[1]<a+40&&(S.x[M]=A[0],S.y[M]=A[1],S.health[M]=c.hp[o]/C[c.kind[o]].hp,S.team[M]=ne,S.flags[M]=!!H|(U?2:0),S.dist[M]=ee,M++))}S&&(S.count=M),this.posed=N,this.drawn=P,this.flattenerCount=O,this.units.sync(v);let F=s.markers;if(F.prune(r),this.groundMarkers)for(let e=0;e<F.count&&j<b.capacity;e++){let t=j++*12,n=F.kind[e]===s2.Attack?3:F.kind[e]===s2.Patrol?6:0;x[t]=F.x[e],x[t+1]=F.y[e],x[t+2]=F.z[e],x[t+3]=1.15,x[t+4]=this.markerColor[n],x[t+5]=this.markerColor[n+1],x[t+6]=this.markerColor[n+2],x[t+7]=Sk.Marker,x[t+8]=0,x[t+9]=1,x[t+10]=F.progress(e,r),x[t+11]=1}b.count=j;let I=s.tracers,L=this.muz;for(let e=0;e<I.count;e++)I.started[e]||(u.muzzle(I.shooter[e],L),I.start(e,L[0],L[1],L[2]));let R=this.fx.streaks,z=this.lights;R.count=0,z.count=0,I.emit(r,R,z),this.animMs=performance.now()-o}poseHash(){let e=new Uint32Array(this.batch.bones.buffer,this.batch.bones.byteOffset,this.batch.count*this.poser.paletteFloats),t=new Uint32Array(this.batch.transforms.buffer,this.batch.transforms.byteOffset,this.batch.count*16),n=0x811c9dc5;for(let t=0;t<e.length;t++)n=Math.imul(n^e[t],16777619);for(let e=0;e<t.length;e++)n=Math.imul(n^t[e],16777619);return n>>>0}hold(){if(!this.dirtyReset)return;let e=this.batch.params;for(let t=0;t<this.batch.count;t++)e[t*4+3]=0;this.units.sync(this.batch.count),this.dirtyReset=!1}syncCamera(){let e=this.camera;e.fovY=this.cam.fovY,e.near=this.cam.near}draw(e,t,n){let r=this.frame;this.syncCamera(),r.lighting=e,r.time=t,r.cut=n,this.renderer.render(r)}},vA=class{box={active:!1,x0:0,y0:0,x1:0,y1:0};mouseX=-1;mouseY=-1;armed=null;terrain=void 0;anchor=new Float32Array(3);keys=new Set;panDrag=!1;leftDown=!1;lastGroupKey=-1;lastGroupTime=0;lastClickTime=0;lastClickX=0;lastClickY=0;cleanup=[];canvas;cam;h;constructor(e,t,n){this.canvas=e,this.cam=t,this.h=n;let r=(e,t,n,r)=>{e.addEventListener(t,n,r),this.cleanup.push(()=>e.removeEventListener(t,n,r))};r(e,`contextmenu`,e=>e.preventDefault()),r(e,`pointerdown`,e=>this.pointerDown(e)),r(window,`pointermove`,e=>this.pointerMove(e)),r(window,`pointerup`,e=>this.pointerUp(e)),r(e,`pointerleave`,()=>{!this.leftDown&&!this.panDrag&&(this.mouseX=-1,this.mouseY=-1)}),r(e,`wheel`,e=>this.wheel(e),{passive:!1}),r(window,`keydown`,e=>this.keyDown(e)),r(window,`keyup`,e=>this.keys.delete(e.code)),r(window,`blur`,()=>{this.keys.clear(),this.box.active=!1,this.leftDown=!1,this.panDrag=!1})}dispose(){for(let e of this.cleanup)e();this.cleanup.length=0}pos(e){let t=this.canvas.getBoundingClientRect();return[(e.clientX-t.left)*(this.canvas.width/t.width),(e.clientY-t.top)*(this.canvas.height/t.height)]}pointerDown(e){let[t,n]=this.pos(e);this.mouseX=t,this.mouseY=n;try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(e.button===0){if(this.armed){this.h.order(this.armed,t,n,e.shiftKey),e.shiftKey||(this.armed=null);return}this.leftDown=!0,this.box.active=!0,this.box.x0=this.box.x1=t,this.box.y0=this.box.y1=n}else if(e.button===2){if(this.armed){this.armed=null;return}this.h.order(`move`,t,n,e.shiftKey)}else e.button===1&&(this.panDrag=!0,e.preventDefault())}pointerMove(e){let[t,n]=this.pos(e);if(this.panDrag){let e=2*this.cam.dist*Math.tan(this.cam.fovY*.5)/this.canvas.height;this.cam.pan(-(t-this.mouseX)*e,(n-this.mouseY)*e*1.35)}this.mouseX=t,this.mouseY=n,this.leftDown&&(this.box.x1=t,this.box.y1=n)}pointerUp(e){if(e.button===1){this.panDrag=!1;return}if(e.button!==0||!this.leftDown)return;this.leftDown=!1,this.box.active=!1;let t=this.box,n=Math.abs(t.x1-t.x0)<5&&Math.abs(t.y1-t.y0)<5,r=performance.now();n&&r-this.lastClickTime<280&&Math.hypot(t.x1-this.lastClickX,t.y1-this.lastClickY)<8&&this.h.selectAllOfType?this.h.selectAllOfType(t.x1,t.y1):this.h.select(Math.min(t.x0,t.x1),Math.min(t.y0,t.y1),Math.max(t.x0,t.x1),Math.max(t.y0,t.y1),n,e.shiftKey),n&&(this.lastClickTime=r,this.lastClickX=t.x1,this.lastClickY=t.y1)}wheel(e){e.preventDefault();let[t,n]=this.pos(e),r=Math.exp(Math.sign(e.deltaY)*Math.min(Math.abs(e.deltaY),240)*.0016),i=this.anchor;r<1&&this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,i,this.terrain)?this.cam.zoomBy(r,i):this.cam.zoomBy(r)}keyDown(e){if(e.repeat)return;this.keys.add(e.code);let t=this.mouseX,n=this.mouseY;switch(e.code){case`KeyA`:this.armed=`attackMove`;break;case`KeyP`:this.armed=`patrol`;break;case`KeyS`:this.armed=null,this.h.order(`stop`,t,n,e.shiftKey);break;case`KeyH`:this.armed=null,this.h.order(`hold`,t,n,e.shiftKey);break;case`Escape`:this.armed=null;break;case`F1`:this.cam.setPreset(`command`),e.preventDefault();break;case`F2`:this.cam.setPreset(`tactical`),e.preventDefault();break;case`F3`:this.cam.setPreset(`macro`),e.preventDefault();break;default:if(e.code.startsWith(`Digit`)){let t=+e.code.slice(5),n=performance.now(),r=!e.ctrlKey&&this.lastGroupKey===t&&n-this.lastGroupTime<320;this.h.group(t,e.ctrlKey,r),this.lastGroupKey=t,this.lastGroupTime=n,e.ctrlKey&&e.preventDefault()}}}update(e,t=!0){let n=0,r=0;if(this.keys.has(`ArrowLeft`)&&--n,this.keys.has(`ArrowRight`)&&(n+=1),this.keys.has(`ArrowUp`)&&(r+=1),this.keys.has(`ArrowDown`)&&--r,t&&!this.panDrag&&this.mouseX>=0&&document.hasFocus()){let e=this.canvas.width,t=this.canvas.height;this.mouseX<=6?--n:this.mouseX>=e-6&&(n+=1),this.mouseY<=6?r+=1:this.mouseY>=t-6&&--r}if(n||r){let t=this.cam.dist*1.15,i=Math.hypot(n,r);this.cam.pan(n/i*t*e,r/i*t*e)}this.keys.has(`KeyQ`)&&(this.cam.goalYaw-=1.6*e),this.keys.has(`KeyE`)&&(this.cam.goalYaw+=1.6*e)}};function yA(e){return{count:0,slot:new Int32Array(e),fx:new Float32Array(e),fy:new Float32Array(e),hx:new Float32Array(e),hy:new Float32Array(e),r:new Float32Array(e),depth:new Float32Array(e)}}function bA(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-9?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+o*l-e,d=r+s*l-t;return u*u+d*d}function xA(e,t,n,r,i,a,o,s){let c=0,l=1,u=n-e,d=r-t;for(let n=0;n<4;n++){let r=n===0?-u:n===1?u:n===2?-d:d,f=n===0?e-i:n===1?o-e:n===2?t-a:s-t;if(r===0){if(f<0)return!1;continue}let p=f/r;if(r<0){if(p>l)return!1;p>c&&(c=p)}else{if(p<c)return!1;p<l&&(l=p)}}return!0}function SA(e,t,n,r=4){let i=-1,a=1/0;for(let o=0;o<e.count;o++){let s=e.r[o]+r;bA(t,n,e.fx[o],e.fy[o],e.hx[o],e.hy[o])>s*s||e.depth[o]<a&&(a=e.depth[o],i=o)}return i}function CA(e,t,n,r,i,a){if(t>r){let e=t;t=r,r=e}if(n>i){let e=n;n=i,i=e}let o=0;for(let s=0;s<e.count&&o<a.length;s++){let c=e.fx[s]+(e.hx[s]-e.fx[s])*.66,l=e.fy[s]+(e.hy[s]-e.fy[s])*.66,u=e.r[s]*.6;xA(e.fx[s],e.fy[s],c,l,t-u,n-u,r+u,i+u)&&(a[o++]=s)}return o}function wA(e,t,n,r){let i=0;for(let a=0;a<e.count&&i<r.length;a++)e.fx[a]>=0&&e.fx[a]<=t&&e.hy[a]<=n&&e.fy[a]>=0&&(r[i++]=a);return i}var TA=class{input;onOrder=null;hoverKind=`none`;canvas;cam;game;own;foes;hits;p=new Float32Array(3);s0=new Float32Array(3);s1=new Float32Array(3);ground=new Float32Array(3);constructor(e,t,n){this.canvas=e,this.cam=t,this.game=n,this.own=yA(n.maxUnits),this.foes=yA(n.maxUnits),this.hits=new Int32Array(n.maxUnits),this.input=new vA(e,t,{select:(e,t,n,r,i,a)=>this.select(e,t,n,r,i,a),order:(e,t,n,r)=>this.order(e,t,n,r),group:(e,t,n)=>this.group(e,t,n),selectAllOfType:(e,t)=>this.selectAll(e,t)}),this.input.terrain=n.hf}dispose(){this.input.dispose()}project(e,t){let n=this.game,r=this.cam,i=this.canvas.width,a=this.canvas.height,o=this.p,s=this.s0,c=this.s1,l=n.view.slotEnd,u=0;for(let d=0;d<l;d++)n.vis[d]===p2.Alive&&n.visTeam[d]===0===t&&(o[0]=n.rx[d],o[1]=n.ry[d],o[2]=n.rz[d],r.project(o,i,a,s)&&(o[1]+=fA,r.project(o,i,a,c)&&(e.slot[u]=d,e.fx[u]=s[0],e.fy[u]=s[1],e.hx[u]=c[0],e.hy[u]=c[1],e.depth[u]=s[2],e.r[u]=r.pixelsFor(.42,o,a),u++)));e.count=u}hover(e){let t=this.game,n=this.input;if(t.hovered=-1,this.hoverKind=`none`,e||n.mouseX<0||n.box.active&&(Math.abs(n.box.x1-n.box.x0)>4||Math.abs(n.box.y1-n.box.y0)>4))return;this.project(this.foes,!1);let r=SA(this.foes,n.mouseX,n.mouseY,6);r>=0?(t.hovered=this.foes.slot[r],this.hoverKind=`enemy`):(this.project(this.own,!0),(r=SA(this.own,n.mouseX,n.mouseY,6))>=0&&(t.hovered=this.own.slot[r],this.hoverKind=`own`))}select(e,t,n,r,i,a){let o=this.game,s=this.own;if(this.project(s,!0),i){let n=SA(s,e,t,6);if(n<0){a||o.clearSelection();return}let r=s.slot[n];a?o.setSelected(r,o.selected[r]===0):(o.clearSelection(),o.setSelected(r,!0));return}let c=CA(s,e,t,n,r,this.hits);if(c===0)a||o.clearSelection();else{a||o.clearSelection();for(let e=0;e<c;e++)o.setSelected(s.slot[this.hits[e]],!0)}}selectAll(e,t){let n=this.game,r=this.own;if(this.project(r,!0),SA(r,e,t,6)<0){n.clearSelection();return}let i=wA(r,this.canvas.width,this.canvas.height,this.hits);n.clearSelection();for(let e=0;e<i;e++)n.setSelected(r.slot[this.hits[e]],!0)}order(e,t,n,r){let i=this.game;if(i.selectedCount===0)return;if(!nA(e)){i.issue(rA(e,i.selectionIds(),0,0,r)),this.onOrder?.(e,-1,t,n);return}let a=-1;if(e===`move`){this.project(this.foes,!1);let e=SA(this.foes,t,n,6);e>=0&&(a=this.foes.slot[e])}let o=this.ground;if(a>=0)o[0]=i.rx[a],o[1]=i.ry[a],o[2]=i.rz[a];else if(!this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,o,i.hf))return;this.orderAt(e,o[0],o[2],r,a,t,n)}orderAt(e,t,n,r,i=-1,a=NaN,o=NaN){let s=this.game;if(s.selectedCount===0)return;let c=s.selectionIds();if(c.length===0)return;s.issue(rA(e,c,t,n,r,i>=0?s.visId[i]:-1));let l=i>=0||e===`attackMove`?s2.Attack:e===`patrol`?s2.Patrol:s2.Move;s.markers.add(t,s.groundY(t,n),n,l,s.renderT),this.onOrder?.(e,l,a,o)}command(e){let t=this.input;nA(e)?t.armed=e:(t.armed=null,this.order(e,t.mouseX,t.mouseY,!1))}group(e,t,n){let r=this.game;t?r.assignGroup(e):r.recallGroup(e)&&n&&r.selectionCentre(this.p)&&this.cam.lookAt(this.p[0],this.p[2])}},EA={main:$.ivory,accent:$.amber,shade:`rgba(0,0,0,0.34)`,team:`#12b8a2`,skin:`#e6b890`,dark:`#15130f`,gold:$.gold,light:`#4b3f37`};function ej(e){return{...EA,...e}}var tj=1;function nj(e,t,n=tj){let r=new wc,i=new xc;t(r,i);let a=[];r.expand(n,a);for(let e=0;e<i.d.length;e++)a.push(i.d[e]);return{role:e,d:a,p:null}}var rj=(e,...t)=>({grid:e,layers:t}),ij=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},aj=(e,t,n,r,i=1)=>{e.m(t,n-r,i).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()},oj=(e,t,n,r,i,a,o=1)=>{let s=Math.max(4,Math.ceil(Math.abs(a-i)*48));for(let c=0;c<=s;c++){let l=(i+(a-i)*c/s)*Math.PI*2,u=t+Math.sin(l)*r,d=n-Math.cos(l)*r;c===0?e.m(u,d,o):e.l(u,d)}e.caps(0,0)},sj=(e,t,n,r,i,a)=>{let o=Math.acos(a/r),s=i*Math.PI*2,c=[];for(let e=0;e<=28;e++){let i=s-o+2*o*e/28;c.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}e.poly(c)},cj=(e,t,n,r,i,a)=>{let o=[],s=a*Math.PI*2,c=t+Math.sin(s)*i,l=n-Math.cos(s)*i,u=Math.acos(i/(2*r));for(let e=0;e<=24;e++){let i=s+u+(2*Math.PI-2*u)*e/24;o.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}for(let e=1;e<24;e++){let t=s-(Math.PI-u)-2*u*e/24;o.push(c+Math.sin(t)*r,l-Math.cos(t)*r,0)}e.poly(o)},lj=rj(24,nj(`accent`,(e,t)=>{sj(t,12,12,8.6,-.1,1.5),sj(t,12,12,8.6,.4,1.5)}),nj(`main`,(e,t)=>{let n=.15*Math.PI*2,r=Math.sin(n),i=-Math.cos(n),a=12.4,o=.62;ij(t,[12-r*a,12-i*a],[12+i*o,12-r*o],[12+r*a,12+i*a],[12-i*o,12+r*o])})),uj=rj(24,nj(`main`,e=>{e.m(8,12).l(19,12),e.m(13.5,5.6).l(20,12).l(13.5,18.4)}),nj(`accent`,e=>{e.m(3,8).l(7.5,8),e.m(3,16).l(7.5,16),e.m(2,12).l(5,12)})),dj=rj(24,nj(`main`,e=>{e.m(8.2,3).l(15.8,3).l(21,8.2).l(21,15.8).l(15.8,21).l(8.2,21).l(3,15.8).l(3,8.2).z()}),nj(`accent`,(e,t)=>{t.rect(8.6,8.6,15.4,15.4)})),fj=rj(24,nj(`main`,e=>{e.m(12,2.6).l(20,5.6).l(20,12.4).l(12,21.6).l(4,12.4).l(4,5.6).z()}),nj(`accent`,(e,t)=>{ij(t,[12,7],[15.6,10.4],[12,15.6],[8.4,10.4])})),pj=rj(24,nj(`main`,e=>{aj(e,12,12,6.6),e.m(12,1.5).l(12,7.4),e.m(12,16.6).l(12,22.5),e.m(1.5,12).l(7.4,12),e.m(16.6,12).l(22.5,12)}),nj(`accent`,(e,t)=>{ij(t,[12,9.6],[14.4,12],[12,14.4],[9.6,12])})),mj=rj(24,nj(`main`,e=>{e.m(3,8).l(18.5,8),e.m(14.4,3.6).l(19.4,8).l(14.4,12.4),e.m(21,16).l(5.5,16),e.m(9.6,11.6).l(4.6,16).l(9.6,20.4)})),hj=rj(24,nj(`accent`,(e,t)=>{ij(t,[10.4,1.6],[15.6,8.6],[13.2,22],[6.6,22],[4.6,10.4]),ij(t,[18.2,9.8],[21.6,14.6],[20,22],[15,22],[15.8,13.4])}),nj(`shade`,(e,t)=>{ij(t,[10.4,1.6],[15.6,8.6],[13.2,22],[9.8,22],[10.2,10.2]),ij(t,[18.2,9.8],[21.6,14.6],[20,22],[17.8,22],[18,14.6])}),nj(`main`,(e,t)=>{ij(t,[10.4,1.6],[10.2,10.2],[4.6,10.4])})),gj=rj(24,nj(`main`,e=>{oj(e,12,12,8.8,.17,.53),oj(e,12,12,8.8,.67,1.03)}),nj(`accent`,(e,t)=>{ij(t,[15.4,1.6],[6.6,13.4],[11.3,13.4],[8.6,22.4],[17.4,10.6],[12.7,10.6])})),_j=rj(24,nj(`main`,(e,t)=>{ij(t,[8.4,3,3],[15.6,3,3],[15.6,10.6,3],[8.4,10.6,3]),ij(t,[3.6,21.5],[5.6,14.2,2.4],[18.4,14.2,2.4],[20.4,21.5])})),vj=rj(24,nj(`main`,e=>{e.m(6,2.5).l(6,21.5)}),nj(`accent`,(e,t)=>{ij(t,[7,4],[20.5,4],[16.6,9],[20.5,14],[7,14])})),yj=rj(24,nj(`main`,e=>{e.m(3.4,10).l(12,10).l(4.2,20).l(12.8,20)}),nj(`accent`,e=>{e.m(14.2,3.4).l(20.4,3.4).l(14.8,10.6).l(21,10.6)},.85)),bj=rj(24,nj(`main`,e=>{e.m(12,2.5).l(13,2.5).a(18,2.5,18,7.5).l(18,16).a(18,21.5,12,21.5).a(6,21.5,6,16).l(6,7.5).a(6,2.5,11,2.5).z(),e.m(6,10.5).l(18,10.5)},.75),nj(`accent`,(e,t)=>{ij(t,[12.4,3.2],[13.2,3.2,0],[17.3,3.2,4],[17.3,9.8],[12.4,9.8])}));nj(`main`,e=>{e.m(8,4).l(16,12).l(8,20)});var xj=(e,...t)=>{let n=t.length,r=0;for(let e=0;e<n;e++){let i=t[e],a=t[(e+1)%n];r+=i[0]*a[1]-a[0]*i[1]}let i=r>0?t.slice().reverse():t,a=e.d,o=1/6;a.push(0,i[0][0],i[0][1]);for(let e=0;e<n;e++){let t=i[(e+n-1)%n],r=i[e],s=i[(e+1)%n],c=i[(e+2)%n],l=r[2]?r[0]:r[0]+(s[0]-t[0])*o,u=r[2]?r[1]:r[1]+(s[1]-t[1])*o,d=s[2]?s[0]:s[0]-(c[0]-r[0])*o,f=s[2]?s[1]:s[1]-(c[1]-r[1])*o;a.push(3,l,u,d,f,s[0],s[1])}a.push(4)},Sj=e=>ij(e,[15,30.5],[36.5,30.2],[44.2,35.6,2.5],[46.6,48],[2.4,48],[4.6,37.2,2.5]),Cj=e=>xj(e,[16.4,29.6,1],[9.6,32.2],[4.4,36.4],[.4,39.6,1],[3.8,41.4],[.2,46.6,1],[2.8,48,1],[27.6,48,1],[30.6,40],[34.4,31.2,1],[27,33.8],[20.6,32.8]),wj=e=>ij(e,[34.4,31.2],[30.6,40],[27.6,48],[22.4,48],[26.8,39],[30.2,33]),Tj=e=>ij(e,[36.2,31.4],[37.8,31],[42.2,48],[40.2,48]),Ej=e=>ij(e,[21.4,24],[30,27.6],[30.6,33.4],[21.2,32.8]),eM=e=>ij(e,[21.4,24.6],[30,28],[30.3,31],[21.3,28.6]),tM=e=>{ij(e,[17.4,26.2,.5],[21.8,29.8],[25.8,35.8],[15.8,33.2]),ij(e,[34.6,26.4,.5],[31,30],[26.2,35.8],[36,32.8])},nM=e=>{ij(e,[17.4,26.2],[18.3,25.8],[26.4,35.2],[25.8,35.8]),ij(e,[34.6,26.4],[33.7,26],[25.6,35.2],[26.2,35.8])},rM=e=>xj(e,[20,12.4],[30.4,10.4],[33.2,13.6],[33.7,17.6],[34.1,21],[33.3,25.2],[30.9,28.7],[27.5,29.8],[22.5,26.6],[20.2,22.2],[19.4,16.6]),iM=e=>xj(e,[20,13,1],[21.5,18],[21.7,23.2],[23.8,27.6,1],[22.5,26.6],[20.2,22.2],[19.4,16.6]),aM=e=>ij(e,[31.4,18.8],[33.3,22.4],[30.7,23.1]),oM=e=>xj(e,[31.4,10.8,1],[35.2,5.2,1],[31.4,4.4],[27.6,2.2],[22,1.2],[16.4,2.6],[8.2,.5,1],[12.8,5.6],[2.4,4.6,1],[9.6,9.8],[.3,12.4,1],[8.8,14.6],[1.6,20.8,1],[9.8,19.8],[4.8,27.6,1],[12.2,24.6],[10.4,32.2,1],[16.2,28],[19.8,29.2,1],[20.5,24.4],[21.8,20.6,1],[21,15.6],[23.2,12.2,1],[25.6,15.4,1],[27.2,11.8,1],[30,14,1],[30.6,10.9,1]),sM=e=>{xj(e,[28,4.4,1],[18,4.2],[9.4,1.6,1],[17.6,6.2],[27.4,6,1]),xj(e,[18.4,9.4,1],[10.6,10.4],[2.8,6.2,1],[10.6,12.2],[18.6,11.4,1]),xj(e,[17.2,16.2,1],[10.4,16.6],[2.8,19.6,1],[10.8,19.2],[17.4,18.2,1])},cM=e=>xj(e,[18.6,15.3,1],[25.8,14.1],[34.8,13,1],[35.4,17.2,1],[31,18.9],[29.2,17.3,1],[26.4,19.8],[20.2,19.3,1]),lM=e=>{ij(e,[21.4,18.8],[24,15],[25.4,14.8],[22.8,18.9]),ij(e,[31.6,18],[33,14],[33.8,13.9],[32.5,17.6])},uM=e=>xj(e,[25,24.7,1],[28.5,25.6],[32.4,23.5,1],[31.2,26.3],[28.4,27.3],[26,26.5]),dM=e=>xj(e,[26,25.3,1],[28.6,26.1],[31.6,24.5,1],[30.7,25.9],[28.4,26.6],[26.7,26.1]),fM=e=>cj(e,12.4,40.4,4.9,3.2,.2),pM=rj(48,nj(`dark`,(e,t)=>Sj(t)),nj(`gold`,(e,t)=>Tj(t)),nj(`team`,(e,t)=>Cj(t)),nj(`shade`,(e,t)=>wj(t)),nj(`main`,(e,t)=>fM(t)),nj(`skin`,(e,t)=>Ej(t)),nj(`shade`,(e,t)=>eM(t)),nj(`dark`,(e,t)=>tM(t)),nj(`gold`,(e,t)=>nM(t)),nj(`skin`,(e,t)=>rM(t)),nj(`shade`,(e,t)=>{iM(t),aM(t)}),nj(`dark`,(e,t)=>{oM(t),uM(t)}),nj(`light`,(e,t)=>sM(t)),nj(`main`,(e,t)=>dM(t)),nj(`accent`,(e,t)=>cM(t)),nj(`main`,(e,t)=>lM(t))),mM=rj(48,nj(`dark`,(e,t)=>Sj(t)),nj(`team`,(e,t)=>Cj(t)),nj(`main`,(e,t)=>fM(t)),nj(`skin`,(e,t)=>{Ej(t),rM(t)}),nj(`dark`,(e,t)=>{tM(t),oM(t),uM(t)}),nj(`main`,(e,t)=>dM(t)),nj(`accent`,(e,t)=>cM(t)));function hM(e,t,n,r,i,a=EA,o=1){let s=i/t.grid;e.save(),e.translate(n,r),e.scale(s,s),o<1&&(e.globalAlpha*=o);for(let n=0;n<t.layers.length;n++){let r=t.layers[n];r.p===null&&(r.p=yc(r.d)),e.fillStyle=a[r.role],e.fill(r.p)}e.restore()}function gM(e){for(let t of e.layers)t.p===null&&(t.p=yc(t.d))}var _M={emblem:lj,move:uj,stop:dj,hold:fj,attack:pj,patrol:mj,crystal:hj,flux:gj,supply:_j,group:vj,idle:yj,rmb:bj,rush:pM,rushMark:mM},vM=[`default`,`friendly`,`enemy`,`attack`,`patrol`,`move`,`invalid`],yM=32;function bM(e,t,n,r){let i=new wc,a=new xc;r(i,a);let o=[];i.expand(n,o);for(let e=0;e<a.d.length;e++)o.push(a.d[e]);return{d:o,fill:e,outline:t,p:null}}var xM=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},SM=(e,t,n,r)=>{e.m(t,n-r).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()};function CM(e,t,n){let r=[bM(e,!0,0,(e,t)=>xM(t,[2.5,2],[24.5,13.2,.8],[14.6,15.8],[11.2,25.6,.8])),bM(t,!1,0,(e,t)=>xM(t,[2.5,2],[14.6,15.8],[11.2,25.6,.8]))];return n&&r.push(n),{hotX:2.5,hotY:2,layers:r}}function wM(e,t,n){return{hotX:16,hotY:16,layers:[bM(e,!0,1.15,e=>{if(n)for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.m(16+t*5,16+n*11).l(16+t*11,16+n*11).l(16+t*11,16+n*5);else for(let[t,n]of[[0,-1],[1,0],[0,1],[-1,0]]){let r=-n,i=t;e.m(16+t*12.5+r*4.6,16+n*12.5+i*4.6).l(16+t*7,16+n*7).l(16+t*12.5-r*4.6,16+n*12.5-i*4.6)}}),bM(t,!0,0,(e,t)=>xM(t,[16,13.4],[18.6,16],[16,18.6],[13.4,16]))]}}var TM=dk(gk.own[0],gk.own[1],gk.own[2]),EM={default:CM($.ivory,`#b9ad94`),friendly:CM(hk(0).bright,hk(0).base,bM(TM,!0,1,e=>{SM(e,23.5,23.5,4.4)})),enemy:wM($.danger,$.amberHot,!0),attack:wM($.amber,$.danger,!1),patrol:wM(hk(0).bright,$.ivory,!1),move:wM(TM,$.ivory,!1),invalid:{hotX:16,hotY:16,layers:[bM(`#9a948a`,!0,1.3,e=>{SM(e,16,16,9.4),e.m(9.4,22.6).l(22.6,9.4)})]}},eN=`rgba(8,8,10,0.92)`;function tN(e,t,n,r,i=32){let a=EM[t],o=i/yM;e.save(),e.translate(n-a.hotX*o,r-a.hotY*o),e.scale(o,o),e.lineJoin=`round`,e.strokeStyle=eN,e.lineWidth=2.6;for(let t of a.layers)t.outline&&(t.p===null&&(t.p=yc(t.d)),e.stroke(t.p));for(let t of a.layers)t.p===null&&(t.p=yc(t.d)),e.fillStyle=t.fill,e.fill(t.p);e.restore()}function nN(e,t=32){let n=EM[e];return[n.hotX*t/yM,n.hotY*t/yM]}var rN=new Map;function iN(e,t=32){let n=e+`@`+t,r=rN.get(n);if(r===void 0){let i=document.createElement(`canvas`);i.width=i.height=t+6;let[a,o]=nN(e,t);tN(i.getContext(`2d`),e,a+3,o+3,t),r=`url(${i.toDataURL(`image/png`)}) ${Math.round(a+3)} ${Math.round(o+3)}, ${e==="default"||e===`friendly`?`default`:`crosshair`}`,rN.set(n,r)}return r}var aN=class{owner=0;held=0;down(e,t){return this.held===0&&(this.owner=t?1:2),this.held|=1<<(e&7),this.owner}up(e){let t=1<<(e&7);if((this.held&t)===0)return this.held===0?0:this.owner;let n=this.owner;return this.held&=~t,this.held===0&&(this.owner=0),n}cancel(){this.owner=0,this.held=0}},oN=()=>({x:0,y:0,w:0,h:0}),sN=(e,t,n,r,i)=>(e.x=Math.round(t),e.y=Math.round(n),e.w=Math.round(r),e.h=Math.round(i),e),cN=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h;function lN(){let e=[];for(let t=0;t<15;t++)e.push(oN());return{width:0,height:0,u:1,resources:oN(),resCrystal:oN(),resFlux:oN(),resSupply:oN(),clock:oN(),dev:oN(),minimap:oN(),map:oN(),idle:oN(),selection:oN(),portrait:oN(),tile0:oN(),tileStepX:0,tileStepY:0,group0:oN(),groupStep:0,card:oN(),buttons:e,buttonCount:0,tipX:0,tipY:0}}function uN(e,t,n=1){let r=Math.min(t/1080,e/1500)*n;return Math.max(.6,Math.min(4,r))}function dN(e,t,n,r,i=1){let a=uN(t,n,i);e.width=t,e.height=n,e.u=a;let o=Math.round(12*a),s=366*a,c=36*a;sN(e.resources,t-o-s,o,s,c);let l=e.resources.w/3;sN(e.resCrystal,e.resources.x,e.resources.y,l*1.02,e.resources.h),sN(e.resFlux,e.resources.x+l*1.02,e.resources.y,l*.9,e.resources.h),sN(e.resSupply,e.resources.x+l*1.92,e.resources.y,l*1.08,e.resources.h);let u=118*a;sN(e.clock,(t-u)/2,o,u,32*a),sN(e.dev,o,o,388*a,24*a);let d=224*a,f=7*a;sN(e.minimap,o,n-o-d,d,d),sN(e.map,e.minimap.x+f,e.minimap.y+f,e.minimap.w-Math.round(f)*2,e.minimap.h-Math.round(f)*2),sN(e.idle,e.minimap.x,e.minimap.y-34*a,62*a,26*a);let p=548*a,m=96*a;sN(e.selection,(t-p)/2,n-o-m,p,m),sN(e.portrait,e.selection.x+10*a,e.selection.y+10*a,76*a,76*a);let h=32*a,g=35*a,_=3*a;e.tileStepX=Math.round(h+_),e.tileStepY=Math.round(g+_),sN(e.tile0,e.selection.x+e.selection.w-11*a-e.tileStepX*12+_,e.selection.y+(m-(e.tileStepY*2-_))/2,h,g),e.groupStep=Math.round(54*a),sN(e.group0,e.selection.x+2*a,e.selection.y-28*a,50*a,22*a);let v=54*a,y=6*a,b=9*a,x=Math.max(0,Math.min(r,15)),S=Math.max(1,Math.ceil(x/5)),C=5*v+4*y+b*2,w=S*v+(S-1)*y+b*2;sN(e.card,t-o-C,n-o-w,C,w),e.buttonCount=x;for(let t=0;t<e.buttons.length;t++){let n=t%5,r=Math.floor(t/5);sN(e.buttons[t],e.card.x+b+n*(v+y),e.card.y+b+r*(v+y),v,v)}return e.tipX=e.card.x+e.card.w,e.tipY=e.card.y-Math.round(8*a),e}function fN(e,t,n,r){return cN(e.minimap,n,r)?`minimap`:t.commands&&cN(e.card,n,r)?`commands`:t.selection&&cN(e.selection,n,r)?`selection`:t.groupMask&&hN(e,t.groupMask,n,r)>=0?`groups`:cN(e.resources,n,r)?`resources`:cN(e.clock,n,r)?`clock`:t.idle&&cN(e.idle,n,r)?`idle`:t.dev&&cN(e.dev,n,r)?`dev`:null}function pN(e,t,n){for(let r=0;r<e.buttonCount;r++)if(cN(e.buttons[r],t,n))return r;return-1}function mN(e,t,n,r){let i=Math.floor((n-e.tile0.x)/e.tileStepX),a=Math.floor((r-e.tile0.y)/e.tileStepY);if(i<0||a<0||i>=12||a>=2||n-(e.tile0.x+i*e.tileStepX)>=e.tile0.w||r-(e.tile0.y+a*e.tileStepY)>=e.tile0.h)return-1;let o=a*12+i;return o<t?o:-1}function hN(e,t,n,r){if(r<e.group0.y||r>=e.group0.y+e.group0.h)return-1;let i=0;for(let r=0;r<10;r++){let a=(r+1)%10;if(!(t&1<<a))continue;let o=e.group0.x+i*e.groupStep;if(n>=o&&n<o+e.group0.w)return a;i++}return-1}function gN(e,t,n,r,i,a,o){let s=(i-e.map.x)/e.map.w,c=(a-e.map.y)/e.map.h;return s=s<0?0:s>1?1:s,c=c<0?0:c>1?1:c,o[0]=((n?1-s:s)-.5)*t,o[1]=((r?1-c:c)-.5)*t,o}var _N=[{id:`move`,name:`Move`,hotkey:``,icon:uj,description:`Go to the target point. Units will not stop to fight on the way.`},{id:`stop`,name:`Stop`,hotkey:`S`,icon:dj,description:`Cancel all orders. The squad stands and returns fire.`},{id:`hold`,name:`Hold`,hotkey:`H`,icon:fj,description:`Hold position. Fire at enemies in range without giving chase.`},{id:`attackMove`,name:`Attack`,hotkey:`A`,icon:pj,description:`Advance to the target point and engage everything on the way.`},{id:`patrol`,name:`Patrol`,hotkey:`P`,icon:mj,description:`March between here and the target point, engaging on contact.`}],vN={name:`Rush`,index:`01`,role:`Core infantry`,portrait:pM,mark:mM,maxHealth:45,damage:6,range:9,speed:5.6,armor:0,cooldown:.6,segments:5};function yN(e=2048,t=512){return{crystal:0,flux:0,supplyUsed:0,supplyCap:0,clock:0,selection:{count:0,type:new Uint8Array(t),health:new Float32Array(t)},groups:{count:new Uint16Array(10),active:-1},idleCount:0,commands:null,commandsDisabled:0,armed:null,units:{count:0,x:new Float32Array(e),y:new Float32Array(e),health:new Float32Array(e),team:new Uint8Array(e),flags:new Uint8Array(e),dist:new Float32Array(e)},dragBox:{active:!1,x0:0,y0:0,x1:0,y1:0},markers:{count:0,kind:new Uint8Array(16),x:new Float32Array(16),y:new Float32Array(16)},groundSquash:.67,cursor:{x:-1,y:-1,visible:!1,mode:`default`},minimap:{image:null,imageVersion:0,worldSize:256,unitCount:0,unitX:new Float32Array(e),unitZ:new Float32Array(e),unitTeam:new Uint8Array(e),view:new Float32Array(8),pings:{count:0,kind:new Uint8Array(8),x:new Float32Array(8),z:new Float32Array(8)}},dev:{visible:!1,frameMs:0,gpuMs:0,unitCount:0}}}var bN=class{c;g;x=0;y=0;w=0;h=0;dirty=!0;constructor(){this.c=document.createElement(`canvas`),this.c.width=this.c.height=1,this.g=this.c.getContext(`2d`)}place(e,t){let n=e.w+t*2,r=e.h+t*2;if(n>this.c.width||r>this.c.height){let e=Math.max(this.c.width,n),t=Math.max(this.c.height,r);this.c.width=e,this.c.height=t}this.x=e.x-t,this.y=e.y-t,this.w=n,this.h=r,this.dirty=!0}begin(){let e=this.g;return e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.c.width,this.c.height),e.setTransform(1,0,0,1,-this.x,-this.y),e.globalAlpha=1,e.shadowBlur=0,e.shadowColor=`transparent`,this.dirty=!1,e}};function xN(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i-a),e.lineTo(t+r-a,n+i),e.lineTo(t,n+i),e.lineTo(t,n+a),e.closePath()}function SN(e,t,n,r,i=!0){let{x:a,y:o,w:s,h:c}=t;e.save(),i&&(e.shadowColor=`rgba(0,0,0,0.5)`,e.shadowBlur=16*n,e.shadowOffsetY=3*n);let l=e.createLinearGradient(0,o,0,o+c);l.addColorStop(0,$.panelTop),l.addColorStop(1,$.panelBottom),e.fillStyle=l,xN(e,a,o,s,c,r),e.fill(),e.restore(),e.lineWidth=1,e.strokeStyle=$.keyline,xN(e,a-.5,o-.5,s+1,c+1,r),e.stroke(),e.strokeStyle=$.line,xN(e,a+.5,o+.5,s-1,c-1,r),e.stroke();let u=e.createLinearGradient(a,0,a+s,0);u.addColorStop(0,`rgba(236,208,138,0.95)`),u.addColorStop(.35,`rgba(200,164,92,0.75)`),u.addColorStop(1,`rgba(200,164,92,0.12)`),e.strokeStyle=u,e.lineWidth=Math.max(1,Math.round(n));let d=e.lineWidth/2;e.beginPath(),e.moveTo(a+d,o+r+d),e.lineTo(a+r+d,o+d),e.lineTo(a+s,o+d),e.stroke()}function CN(e,t,n,r,i){e.fillStyle=$.well,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,0.5)`,e.fillRect(t,n,r,1),e.fillStyle=`rgba(239,230,210,0.07)`,e.fillRect(t,n+i-1,r,1)}function wN(e,t,n,r,i,a){let o=(r-n)*.21;e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.moveTo(t-o/2,r),e.lineTo(t+o/2,n),e.stroke()}var TN=ej({accent:$.violet,main:`#eee4ff`,shade:`rgba(40,14,110,0.45)`}),EN=ej({main:$.gold,accent:$.amber}),eP=ej({main:$.ivoryDim}),tP=ej({main:$.ivory,accent:$.amber}),nP=ej({main:`#fffaf0`,accent:$.amberHot}),rP=ej({main:$.amberHot,accent:`#fff6dc`}),iP=ej({main:$.faint,accent:$.faint});ej({main:$.muted,accent:$.gold});var aP=ej({main:$.ivory,accent:$.amber}),oP=ej({main:$.goldBright,accent:$.goldBright}),sP=[`#57553f`,`#8c5c1c`,`#86291f`],cP=[`#716e52`,`#a97224`,`#a8382b`],lP=[`rgba(239,230,210,0.16)`,`rgba(255,196,96,0.85)`,`rgba(255,120,100,0.9)`],uP=dk(gk.own[0],gk.own[1],gk.own[2]),dP=[],fP=24,pP=12,mP=.5,hP=1.4,gP=8;function _P(e,t={},n={}){let r=e.getContext(`2d`),i=lN(),a=n.unitTypes??[vN],o=n.scale??1,s=n.minimapFlipX??!0,c=n.minimapFlipZ??!0,l=n.barFadeStart??105,u=n.barFadeEnd??150,d=n.barsDamagedOnly??!0,f=new aN,p=n.cursorTarget===void 0?e.parentElement:n.cursorTarget,m={cpuMs:0,maxMs:0,frames:0},h=new al(48),g=new Float32Array(2),_=0,v=1,y=new bN,b=new bN,x=new bN,S=new bN,C=new bN,w=new bN,T=new bN,E=new bN,D=new bN,O=new bN,k=new bN,A=[y,b,x,S,C,w,T,E,D,O,k],j={size:20,fill:$.ivory,tracking:12,baseline:`middle`},M={size:16,fill:$.muted,tracking:12,baseline:`middle`},N={size:20,fill:$.amber,tracking:12,baseline:`middle`},P={size:20,fill:$.ivory,tracking:14,baseline:`middle`},F={size:10,fill:$.muted,tracking:130},I={size:10.5,fill:$.gold,tracking:150},L={size:14,fill:$.ivory},R={size:9.5,fill:$.muted,tracking:120,baseline:`middle`},z={size:12.5,fill:$.ivory,baseline:`middle`},B={size:28,fill:$.amber,tracking:10},ee={size:28,fill:$.ivory,tracking:12},te={size:22,fill:$.ivory,tracking:12,align:`right`},ne={size:15,fill:$.muted,tracking:12,align:`right`},re={size:40,fill:$.ivory,tracking:8},ie={size:15,fill:$.amber,tracking:14},V={size:15,fill:$.ivory,tracking:14},H={size:12,fill:$.muted},U={size:15,fill:$.amber,baseline:`middle`},ae={size:11.5,fill:$.ivory,baseline:`middle`,align:`right`},oe={size:11.5,fill:$.goldBright},se={size:11.5,fill:$.faint},ce={size:19,fill:$.ivory,tracking:14},le={size:12.5,fill:$.ivoryDim},ue={size:11.5,fill:$.goldBright,align:`center`,baseline:`middle`},de={size:14,fill:$.muted,align:`center`,baseline:`middle`,tracking:10},fe={size:10.5,fill:$.amberHot,tracking:150,baseline:`middle`,stroke:`rgba(8,8,10,0.9)`,strokeWidth:2},pe={size:15,fill:$.ivory,baseline:`middle`,tracking:10},me=[[j,20],[M,15],[N,20],[P,20],[F,9.5],[I,10.5],[L,14],[R,9.5],[z,12.5],[B,28],[ee,28],[te,22],[ne,15],[re,40],[ie,15],[V,15],[H,12],[U,15],[ae,11.5],[oe,11.5],[se,11.5],[ce,19],[le,12.5],[ue,11.5],[de,14],[fe,10.5],[pe,15]],he=-1,ge=-1,_e=-1,ve=-1,ye=-1,be=-1,xe=-1,Se=null,Ce=1e9,we=0,Te=-1,Ee=-1,et=0,tt=0,nt=new Uint16Array(24),rt=new Int16Array(24).fill(-1),it=new Uint8Array(gP),at=new Uint16Array(gP),ot=0,st=-1,ct=0,lt=-1,ut=dP,dt=dP,ft=-2,pt=null,mt=-1,ht=null,gt=``,_t=-1,vt=-1,yt=-1,bt=-1,xt=-1,St=-1,Ct=!1,wt=-1,Tt=-1,Et=-1,en=0,tn={selection:!1,commands:!1,dev:!1,idle:!1,groupMask:0},nn=null,rn=new Uint8Array(fP),an=new Float32Array(fP),on=new Float32Array(fP),sn=new Float32Array(fP).fill(9),W=new Uint8Array(pP),cn=new Float32Array(pP),ln=new Float32Array(pP),un=new Float32Array(pP).fill(9),dn=new Map,fn=32;function pn(e,t,n){dN(i,e,t,n,o),v=i.u;for(let e=0;e<me.length;e++)me[e][0].size=me[e][1]*v;fe.strokeWidth=Math.max(1.5,2*v);let r=Math.ceil(22*v);y.place(i.resources,r),b.place(i.clock,r),x.place(i.dev,r),S.place(i.minimap,r),C.place(i.map,0),w.place(i.selection,r),E.place(i.card,r),O.place(i.idle,r),mn.x=i.group0.x,mn.y=i.group0.y,mn.w=i.groupStep*10,mn.h=i.group0.h,T.place(mn,Math.ceil(8*v)),dn.clear(),fn=Math.round(32*Math.max(1,v)),he=ye=be=xe=st=lt=mt=-1,ft=-2,Te=-1,ht=null,gt=``,Ce=1e9}let mn={x:0,y:0,w:0,h:0},hn={x:0,y:0,w:0,h:0},gn={x:0,y:0,w:0,h:0};function _n(e){if(!y.dirty&&e.crystal===he&&e.flux===ge&&e.supplyUsed===_e&&e.supplyCap===ve)return;he=e.crystal,ge=e.flux,_e=e.supplyUsed,ve=e.supplyCap;let t=y.begin();SN(t,i.resources,v,9*v);let n=i.resources.y+i.resources.h/2,r=Math.round(19*v),a=Math.round(13*v),o=Math.round(9*v),s=i.resCrystal.x+a;hM(t,hj,s,Math.round(n-r/2),r,TN),sl(t,wl,h.clear().int(e.crystal,1,44),s+r+o,n,j),wN(t,i.resFlux.x,i.resources.y+9*v,i.resources.y+i.resources.h-9*v,$.lineStrong,Math.max(1,v)),s=i.resFlux.x+a,hM(t,gj,s,Math.round(n-r/2),r,EN),sl(t,wl,h.clear().int(e.flux,1,44),s+r+o,n,j),wN(t,i.resSupply.x,i.resources.y+9*v,i.resources.y+i.resources.h-9*v,$.lineStrong,Math.max(1,v)),s=i.resSupply.x+a,hM(t,_j,s,Math.round(n-r/2),r,eP);let c=e.supplyCap>0&&e.supplyUsed>=e.supplyCap;s+=r+o,s+=sl(t,wl,h.clear().int(e.supplyUsed),s,n,c?N:j),sl(t,wl,h.clear().ch(47).int(e.supplyCap),s+2*v,n+1.5*v,M)}function vn(e){let t=Math.floor(e.clock);if(!b.dirty&&t===ye)return;ye=t;let n=b.begin();SN(n,i.clock,v,8*v);let r=i.clock.y+i.clock.h/2,a=Math.round(18*v);h.clear().clock(t);let o=ol(wl,h,P),s=a+9*v+o,c=Math.round(i.clock.x+(i.clock.w-s)/2);hM(n,lj,c,Math.round(r-a/2),a),sl(n,wl,h,c+a+9*v,r,P)}function yn(e){if(!e.dev.visible||!x.dirty&&_-be<.25)return;be=_;let t=x.begin(),n=i.dev;t.fillStyle=`rgba(14,15,17,0.78)`,xN(t,n.x,n.y,n.w,n.h,6*v),t.fill(),t.fillStyle=$.goldDim,t.fillRect(n.x+6*v,n.y,n.w-6*v,Math.max(1,Math.round(v))),bn=t,Sn=n.y+n.h/2+.5*v,xn=n.x+12*v,Cn(`FRAME`,e.dev.frameMs,2,` ms`),Cn(`GPU`,e.dev.gpuMs,2,` ms`),Cn(`UNITS`,e.dev.unitCount,0,``),Cn(`HUD`,m.cpuMs,2,` ms`)}let bn=r,xn=0,Sn=0;function Cn(e,t,n,r){xn+=il(bn,eu,e,xn,Sn,R)+6*v,h.clear().fixed(t,n),r&&h.str(r),sl(bn,eu,h,xn,Sn,z),xn+=ol(eu,h.clear().str(n?`00.00`:`0000`).str(r),z)+12*v}function wn(e){let t=e.minimap;if(!S.dirty&&t.imageVersion===xe)return;if(t.image&&t.imageVersion!==xe){Se||=document.createElement(`canvas`),Se.width=t.image.width,Se.height=t.image.height;let e=new ImageData(new Uint8ClampedArray(t.image.data),t.image.width,t.image.height);Se.getContext(`2d`).putImageData(e,0,0)}xe=t.imageVersion;let n=S.begin();SN(n,i.minimap,v,11*v);let r=i.map;n.save(),xN(n,r.x,r.y,r.w,r.h,6*v),n.clip(),n.fillStyle=`#101214`,n.fillRect(r.x,r.y,r.w,r.h),t.image&&Se&&(n.imageSmoothingEnabled=!0,n.imageSmoothingQuality=`high`,n.translate(r.x+(s?r.w:0),r.y+(c?r.h:0)),n.scale(s?-1:1,c?-1:1),n.drawImage(Se,0,0,r.w,r.h),n.setTransform(1,0,0,1,-S.x,-S.y));let a=n.createRadialGradient(r.x+r.w/2,r.y+r.h/2,r.w*.38,r.x+r.w/2,r.y+r.h/2,r.w*.78);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,0.5)`),n.fillStyle=a,n.fillRect(r.x,r.y,r.w,r.h),n.restore(),n.strokeStyle=`rgba(0,0,0,0.8)`,n.lineWidth=1,xN(n,r.x+.5,r.y+.5,r.w-1,r.h-1,6*v),n.stroke()}let Tn=(e,t)=>i.map.x+(s?.5-e/t:.5+e/t)*i.map.w,En=(e,t)=>i.map.y+(c?.5-e/t:.5+e/t)*i.map.h;function er(e,t){if((Ce+=t)<.066&&!C.dirty)return;Ce=0;let n=C.begin(),r=e.minimap,i=r.unitCount,a=r.worldSize,o=Math.max(2,Math.round(3.2*v)),s=o/2;n.fillStyle=`rgba(0,0,0,0.75)`;for(let e=0;e<i;e++)n.fillRect(Math.round(Tn(r.unitX[e],a)-s)-1,Math.round(En(r.unitZ[e],a)-s)-1,o+2,o+2);for(let e=pk.length;e>=0;e--){n.fillStyle=e<pk.length?pk[e].bright:mk.bright;for(let t=0;t<i;t++)(r.unitTeam[t]<pk.length?r.unitTeam[t]:pk.length)===e&&n.fillRect(Math.round(Tn(r.unitX[t],a)-s),Math.round(En(r.unitZ[t],a)-s),o,o)}}function tr(e,t){let n=e.minimap,a=n.worldSize,o=i.map;ti(C),r.save(),r.beginPath(),r.rect(o.x,o.y,o.w,o.h),r.clip();let s=n.view;r.beginPath(),r.moveTo(Tn(s[0],a),En(s[1],a)),r.lineTo(Tn(s[2],a),En(s[3],a)),r.lineTo(Tn(s[4],a),En(s[5],a)),r.lineTo(Tn(s[6],a),En(s[7],a)),r.closePath(),r.lineJoin=`miter`,r.strokeStyle=`rgba(0,0,0,0.6)`,r.lineWidth=Math.max(2,2.6*v)+1,r.stroke(),r.strokeStyle=$.ivory,r.lineWidth=Math.max(1,1.4*v),r.stroke();for(let e=0;e<pP;e++){if(un[e]>=hP)continue;let n=un[e]/hP;un[e]+=t;let i=Tn(cn[e],a),o=En(ln[e],a),s=W[e]===1?$.danger:W[e]===2?$.ivory:$.amber;r.strokeStyle=s,r.fillStyle=s;for(let e=0;e<2;e++){let t=n*2-e*.5;t<=0||t>=1||(r.globalAlpha=(1-t)*.95,r.lineWidth=Math.max(1.5,2*v),r.beginPath(),r.arc(i,o,(3+t*22)*v,0,6.2832),r.stroke())}r.globalAlpha=Math.min(1,(1-n)*3);let c=2.6*v;r.beginPath(),r.moveTo(i,o-c),r.lineTo(i+c,o),r.lineTo(i,o+c),r.lineTo(i-c,o),r.closePath(),r.fill()}r.restore()}function nr(e){if(e.idleCount<=0||!O.dirty&&e.idleCount===mt)return;mt=e.idleCount;let t=O.begin(),n=i.idle;SN(t,n,v,6*v);let r=Math.round(16*v),a=n.y+n.h/2;hM(t,yj,n.x+Math.round(9*v),Math.round(a-r/2),r,aP),sl(t,wl,h.clear().int(e.idleCount),n.x+9*v+r+6*v,a,pe)}let rr=e=>Math.max(0,Math.min(32,Math.ceil(e*32)));function ir(e,t,n,r,a){let o=i.tile0.x+t%12*i.tileStepX,s=i.tile0.y+Math.floor(t/12)*i.tileStepY,c=i.tile0.w,l=i.tile0.h,u=r>.66?0:r>.33?1:2,d=Math.max(2,Math.round(3*v)),f=Math.round(3*v),p=s+l-d-f;e.fillStyle=a?cP[u]:sP[u],e.fillRect(o,s,c,l),e.save(),e.beginPath(),e.rect(o,s,c,p-1-s),e.clip();let m=c-Math.round(2*v);hM(e,n.mark,o+Math.round(v),s,m,or),e.restore(),e.fillStyle=a?`rgba(255,250,235,0.85)`:lP[u],e.fillRect(o,s,c,Math.max(1,Math.round(v))),e.fillStyle=`#0b0c0d`,e.fillRect(o,p-1,c,s+l-p+1),e.fillStyle=u===0?hk(0).bright:u===1?$.amber:$.danger,e.fillRect(o+f,p,Math.max(1,Math.round((c-f*2)*r)),d)}function ar(e){let t=w.begin(),n=i.selection,r=e.selection;if(SN(t,n,v,11*v),r.count===1){let e=a[r.type[0]]??a[0],o=r.health[0],s=i.portrait,c=hk(0);t.save(),xN(t,s.x,s.y,s.w,s.h,7*v),t.clip();let l=t.createLinearGradient(s.x,s.y,s.x+s.w*.4,s.y+s.h);l.addColorStop(0,`#5a6258`),l.addColorStop(1,`#262c2c`),t.fillStyle=l,t.fillRect(s.x,s.y,s.w,s.h);let u=t.createRadialGradient(s.x+s.w*.78,s.y+s.h*.2,0,s.x+s.w*.78,s.y+s.h*.2,s.w*.8);u.addColorStop(0,`rgba(255,190,90,0.42)`),u.addColorStop(1,`rgba(255,170,50,0)`),t.fillStyle=u,t.fillRect(s.x,s.y,s.w,s.h),hM(t,e.portrait,s.x+Math.round(+v),s.y+Math.round(2*v),s.w-Math.round(+v),or),t.restore(),t.strokeStyle=`rgba(0,0,0,0.7)`,t.lineWidth=1,xN(t,s.x-.5,s.y-.5,s.w+1,s.h+1,7*v),t.stroke(),t.strokeStyle=`rgba(200,164,92,0.55)`,xN(t,s.x+.5,s.y+.5,s.w-1,s.h-1,7*v),t.stroke();let d=s.x+s.w+Math.round(16*v),f=n.x+n.w-Math.round(16*v),p=n.y+Math.round(36*v),m=d+il(t,wl,e.index,d,p,B)+9*v;m+=il(t,wl,e.name.toUpperCase(),m,p,ee)+16*v,il(t,eu,e.role.toUpperCase(),m,p,I);let g=Math.max(0,Math.ceil(o*e.maxHealth-1e-6));h.clear().ch(47).int(e.maxHealth);let _=sl(t,wl,h,f,p,ne);sl(t,wl,h.clear().int(g),f-_-3*v,p,te);let y=n.y+Math.round(46*v),b=Math.round(9*v),x=f-d;CN(t,d-1,y-1,x+2,b+2);let S=e.segments,C=Math.max(1,Math.round(1.5*v)),w=Math.round(x*Math.max(0,Math.min(1,o)));t.fillStyle=o>.66?c.bright:o>.33?$.amber:$.danger,t.fillRect(d,y,w,b),t.fillStyle=`rgba(255,255,255,0.28)`,t.fillRect(d,y,w,Math.max(1,Math.round(1.5*v))),t.fillStyle=`rgba(0,0,0,0.25)`,t.fillRect(d,y+b-Math.max(1,Math.round(2*v)),w,Math.max(1,Math.round(2*v))),t.fillStyle=`#0a0b0c`;for(let e=1;e<S;e++)t.fillRect(d+Math.round(x*e/S)-Math.floor(C/2),y,C,b);let T=n.y+Math.round(71*v),E=n.y+Math.round(87*v),D=x/5,O=(e,n,r,i,a)=>{let o=d+Math.round(D*e);e>0&&wN(t,o-10*v,T-8*v,E+1*v,$.line,Math.max(1,v)),il(t,eu,n,o,T,F),h.clear().fixed(r,i),a&&h.str(a),sl(t,eu,h,o,E,L)};O(0,`DAMAGE`,e.damage,0,``),O(1,`RANGE`,e.range,0,` m`),O(2,`SPEED`,e.speed,1,``),O(3,`ARMOR`,e.armor,0,``),O(4,`RELOAD`,e.cooldown,1,` s`);return}let o=n.x+Math.round(17*v);sl(t,wl,h.clear().int(r.count),o,n.y+Math.round(46*v),re);let s=n.y+Math.round(67*v);for(let e=0;e<ot&&e<2;e++){let n=a[it[e]]??a[0],r=o+il(t,wl,n.index,o,s,ie)+6*v;r+=il(t,wl,n.name.toUpperCase(),r,s,V)+6*v,ot>1&&(h.clear().ch(215).int(at[e]),sl(t,eu,h,r,s,H)),s+=Math.round(17*v)}ot===1&&il(t,eu,`SELECTED`,o,s-+v,F),wN(t,i.tile0.x-13*v,n.y+16*v,n.y+n.h-16*v,$.lineStrong,Math.max(1,v));for(let e=0;e<et;e++){let n=nt[e],i=r.health[n];ir(t,e,a[r.type[n]]??a[0],i,e===bt),rt[e]=rr(i)}if(tt>0){let e=i.tile0.x+11*i.tileStepX,n=i.tile0.y+1*i.tileStepY;t.fillStyle=`#16171a`,t.fillRect(e,n,i.tile0.w,i.tile0.h),sl(t,wl,h.clear().ch(43).int(tt),e+i.tile0.w/2-+v,n+i.tile0.h/2,de)}}let or=function(e){return ej({team:e.base})}(hk(0));function sr(e){let t=e.selection,n=t.count;if(tn.selection=n>0,n===0){Te=0;return}let r=n|0;for(let e=0;e<n;e++)r=Math.imul(r,33)+t.type[e]|0;let i=w.dirty;if(n!==Te||r!==we){Te=n,we=r,i=!0,ot=0;for(let e=0;e<n;e++){let n=t.type[e],r=0;for(;r<ot&&it[r]!==n;)r++;if(r===ot){if(ot>=gP)continue;it[r]=n,at[r]=0,ot++}at[r]++}for(let e=1;e<ot;e++)for(let t=e;t>0&&it[t-1]>it[t];t--){let e=it[t];it[t]=it[t-1],it[t-1]=e;let n=at[t];at[t]=at[t-1],at[t-1]=n}et=n>24?23:n,tt=n-et;let e=0;for(let r=0;r<ot&&e<et;r++)for(let i=0;i<n&&e<et;i++)t.type[i]===it[r]&&(nt[e++]=i);Ee=-1}if(n===1){let n=a[t.type[0]]??a[0],r=Math.ceil(t.health[0]*n.maxHealth-1e-6);r!==Ee&&(Ee=r,i=!0),i&&ar(e);return}if(bt!==wt&&(i=!0,wt=bt),i){ar(e);return}let o=null;for(let e=0;e<et;e++){let n=nt[e],r=rr(t.health[n]);r!==rt[e]&&(o===null&&(o=w.g).setTransform(1,0,0,1,-w.x,-w.y),ir(o,e,a[t.type[n]]??a[0],t.health[n],e===bt),rt[e]=r)}}function cr(e){let t=e.groups.count,n=0,r=e.groups.active+2|0;for(let e=0;e<10;e++)t[e]>0&&(n|=1<<e),r=Math.imul(r,131)+t[e]|0;if(r=Math.imul(r,131)+xt+1|0,ct=n,tn.groupMask=n,!T.dirty&&r===st)return;st=r;let a=T.begin(),o=0,s=i.group0.w,c=i.group0.h,l=Math.round(5*v);for(let r=0;r<10;r++){let u=(r+1)%10;if(!(n&1<<u))continue;let d=i.group0.x+o*i.groupStep,f=i.group0.y,p=u===e.groups.active,m=u===xt;o++,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-l,f+c),a.lineTo(d,f+c),a.closePath(),a.fillStyle=p?`rgba(52,47,36,0.95)`:m?`rgba(40,42,48,0.95)`:`rgba(18,19,22,0.9)`,a.fill(),a.strokeStyle=$.keyline,a.lineWidth=1,a.stroke(),a.fillStyle=p?$.goldBright:`rgba(200,164,92,0.45)`,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-.4*v,f+Math.max(1,Math.round((p?2:1)*v))),a.lineTo(d+l-.4*v,f+Math.max(1,Math.round((p?2:1)*v))),a.closePath(),a.fill();let g=f+c/2+.5*v;sl(a,wl,h.clear().int(u),d+l+5*v,g,U),ae.fill=p?$.ivory:$.ivoryDim,sl(a,eu,h.clear().int(t[u]),d+s-l-4*v,g,ae)}}function lr(e,t,n,r){xN(e,t.x+r,t.y+r,t.w-r*2,t.h-r*2,n)}function ur(e){if(tn.commands=dt.length>0,!tn.commands)return;let t=-1;if(e.armed!==null)for(let n=0;n<dt.length;n++)dt[n].id===e.armed&&(t=n);Et>=0&&_>en&&(Et=-1);let n=St>=0&&St===yt?St:Et,r=(yt+1|n+1<<5|t+1<<10)^Math.imul(e.commandsDisabled+1,0x9e3779b1);if(!E.dirty&&r===lt&&dt===ut)return;lt=r,ut=dt;let a=E.begin();SN(a,i.card,v,11*v);let o=6*v,s=Math.round(30*v);for(let r=0;r<i.buttonCount&&r<dt.length;r++){let c=i.buttons[r],l=dt[r],u=!!(e.commandsDisabled&1<<r),d=r===t,f=!u&&r===n,p=!u&&r===yt,m=a.createLinearGradient(0,c.y,0,c.y+c.h);u?(m.addColorStop(0,`#191a1d`),m.addColorStop(1,`#151619`)):f?(m.addColorStop(0,`#15161a`),m.addColorStop(1,`#1f2126`)):d?(m.addColorStop(0,`#4a3415`),m.addColorStop(1,`#2a1d0e`)):p?(m.addColorStop(0,`#3c3f47`),m.addColorStop(1,`#282a30`)):(m.addColorStop(0,`#2c2e34`),m.addColorStop(1,`#1e2024`)),a.fillStyle=m,lr(a,c,o,0),a.fill(),a.lineWidth=1,a.strokeStyle=`rgba(0,0,0,0.75)`,lr(a,c,o,-.5),a.stroke(),d?(a.save(),a.shadowColor=$.amberGlow,a.shadowBlur=10*v,a.strokeStyle=$.amber,a.lineWidth=Math.max(1,Math.round(1.5*v)),lr(a,c,o,a.lineWidth/2),a.stroke(),a.restore()):u||(a.strokeStyle=p?`rgba(239,230,210,0.55)`:`rgba(239,230,210,0.13)`,lr(a,c,o,.5),a.stroke(),f||(a.fillStyle=p?`rgba(255,255,255,0.20)`:`rgba(255,255,255,0.10)`,a.fillRect(c.x+o+1,c.y+1,c.w-o-2,1)));let h=f?Math.round(v):0,g=c.x+Math.round((c.w-s)/2),_=c.y+Math.round((c.h-s)/2+3*v)+h;d&&(a.save(),a.shadowColor=$.amberGlow,a.shadowBlur=8*v),hM(a,l.icon,g,_,s,u?iP:d?rP:p?nP:tP),d&&a.restore(),l.hotkey?il(a,eu,l.hotkey,c.x+6*v,c.y+14*v+h,u?se:oe):hM(a,bj,c.x+Math.round(3*v),c.y+Math.round(3.5*v)+h,Math.round(14*v),u?iP:oP)}}function dr(){let e=tn.commands&&yt>=0&&yt<dt.length?yt:-1;if(e===ft&&dt===pt&&!D.dirty||(ft=e,pt=dt,e<0))return;let t=dt[e],n=Math.round(292*v),r=Math.round(13*v),a=Math.round(18*v),o=cl(El,t.description,le,n-r*2),s=Math.round(r+22*v+8*v+o.length*a+r-5*v);hn.w=n,hn.h=s,hn.x=i.tipX-n,hn.y=i.tipY-s,D.place(hn,Math.ceil(22*v));let c=D.begin();SN(c,hn,v,9*v);let l=hn.x+r,u=hn.y+r,d=il(c,wl,t.name.toUpperCase(),l,u+15*v,ce),f=Math.round(18*v),p=hn.x+n-r,m=u+Math.round(+v);if(t.hotkey){let e=Math.max(f,Math.round(tl(eu,t.hotkey,ue)+12*v));c.fillStyle=`rgba(200,164,92,0.14)`,c.fillRect(p-e,m,e,f),c.strokeStyle=$.goldDim,c.lineWidth=1,c.strokeRect(p-e+.5,m+.5,e-1,f-1),il(c,eu,t.hotkey,p-e/2,m+f/2+.5,ue)}else hM(c,bj,p-Math.round(18*v),m-Math.round(+v),Math.round(20*v),oP);c.fillStyle=$.line,c.fillRect(l,u+Math.round(24*v),n-r*2,1),c.fillStyle=$.amber,c.fillRect(l,u+Math.round(24*v),Math.min(d,n-r*2),Math.max(1,Math.round(v)));let h=u+Math.round(24*v)+Math.round(19*v);for(let e of o)il(c,El,e,l,h,le),h+=a}function fr(e){let t=dn.get(e);if(t)return t;let n=Math.round(34*v),r=Math.max(3,Math.round(4.5*v)),i=n+4,a=r+4,o=pk.length+1,s=document.createElement(`canvas`);s.width=i*(n+1),s.height=a*o;let c=s.getContext(`2d`),l=Math.max(1,Math.round(v));for(let t=0;t<o;t++){let o=t<pk.length?pk[t]:mk;for(let s=0;s<=n;s++){let u=s*i,d=t*a;c.fillStyle=`rgba(0,0,0,0.9)`,c.fillRect(u+1,d+1,i-2,a-2),c.fillStyle=`rgba(0,0,0,0.35)`,c.fillRect(u,d,i,a),c.fillStyle=o.deep,c.globalAlpha=.55,c.fillRect(u+2,d+2,n,r),c.globalAlpha=1,c.fillStyle=o.bright,c.fillRect(u+2,d+2,s,r),c.fillStyle=`rgba(255,255,255,0.38)`,c.fillRect(u+2,d+2,s,1),c.fillStyle=`rgba(0,0,0,0.9)`;for(let t=1;t<e;t++)c.fillRect(u+2+Math.round(n*t/e)-(l>>1),d+2,l,r)}}return t={c:s,cw:i,ch:a,inner:n},dn.set(e,t),t}function pr(e){let t=e.units,n=t.count;if(n===0)return;let{c:i,cw:o,ch:s,inner:c}=fr((a[0]??vN).segments),f=Math.round(3*v),p=1/(u-l),m=pk.length,h=d&&e.selection.count!==1?2:3;for(let e=0;e<n;e++){let n=t.health[e],a=t.flags[e];if(n<=0||n>=.999&&(a&h)===0)continue;let u=1-(t.dist[e]-l)*p;if(u<=.03)continue;u>1&&(u=1),a&3||(u*=.9);let d=Math.ceil(n*c);d>c&&(d=c),d<1&&(d=1);let g=t.team[e]<m?t.team[e]:m;r.globalAlpha=u,r.drawImage(i,d*o,g*s,o,s,Math.round(t.x[e]-o/2),Math.round(t.y[e]-s-f),o,s)}r.globalAlpha=1}function mr(e){let t=e.dragBox;if(!t.active)return;let n=Math.round(Math.min(t.x0,t.x1)),i=Math.round(Math.min(t.y0,t.y1)),a=Math.round(Math.max(t.x0,t.x1)),o=Math.round(Math.max(t.y0,t.y1)),s=a-n,c=o-i;if(s<3&&c<3)return;r.fillStyle=`rgba(230,247,184,0.075)`,r.fillRect(n,i,s,c);let l=Math.max(1,Math.round(1.25*v));r.strokeStyle=`rgba(0,0,0,0.55)`,r.lineWidth=l+2,r.strokeRect(n+.5,i+.5,s-1,c-1),r.strokeStyle=`rgba(232,246,190,0.85)`,r.lineWidth=l,r.strokeRect(n+l/2,i+l/2,s-l,c-l);let u=Math.min(Math.round(9*v),s/2,c/2),d=Math.max(2,Math.round(2.5*v));r.fillStyle=uP,r.fillRect(n,i,u,d),r.fillRect(n,i,d,u),r.fillRect(a-u,i,u,d),r.fillRect(a-d,i,d,u),r.fillRect(n,o-d,u,d),r.fillRect(n,o-u,d,u),r.fillRect(a-u,o-d,u,d),r.fillRect(a-d,o-u,d,u)}function hr(e,t,n){r.beginPath();for(let i=0;i<4;i++){let a=.7854+i*1.5708,o=Math.cos(a),s=Math.sin(a),c=-s,l=o;r.moveTo(o*(e+t)+c*n,s*(e+t)+l*n),r.lineTo(o*e,s*e),r.lineTo(o*(e+t)-c*n,s*(e+t)-l*n)}}function gr(e,t){let n=e.markers;for(let e=0;e<n.count;e++)_r(n.kind[e],n.x[e],n.y[e]);n.count=0;let i=e.groundSquash;for(let e=0;e<fP;e++){let n=sn[e];if(n>=mP)continue;sn[e]=n+t;let a=n/mP,o=1-(1-a)*(1-a)*(1-a),s=rn[e],c=s===1,l=a<.55?1:1-(a-.55)/.45,u=c?$.danger:s===2?hk(0).bright:uP,d=c?$.amber:$.ivory;r.save(),r.translate(Math.round(an[e]),Math.round(on[e])),r.scale(v,v*i),r.globalAlpha=l,r.lineJoin=`miter`,r.lineCap=`butt`,hr(30-20*o,9,6.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.6,r.stroke(),r.strokeStyle=u,r.lineWidth=3,r.stroke(),r.globalAlpha=l*(1-o)*.9,r.beginPath(),r.arc(0,0,8+30*o,0,6.2832),r.strokeStyle=u,r.lineWidth=1.6,r.stroke(),r.globalAlpha=l;let f=4.2*(1-.35*o);r.beginPath(),c?(r.moveTo(-f*1.5,-f*1.5),r.lineTo(f*1.5,f*1.5),r.moveTo(f*1.5,-f*1.5),r.lineTo(-f*1.5,f*1.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.4,r.stroke(),r.strokeStyle=d,r.lineWidth=2.8,r.stroke()):(r.moveTo(0,-f*1.2),r.lineTo(f*1.2,0),r.lineTo(0,f*1.2),r.lineTo(-f*1.2,0),r.closePath(),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=2.6,r.stroke(),r.fillStyle=d,r.fill()),r.restore()}}function _r(e,t,n){let r=0,i=-1;for(let e=0;e<fP;e++){if(sn[e]>=mP){r=e,i=1e9;break}sn[e]>i&&(i=sn[e],r=e)}rn[r]=e,an[r]=t,on[r]=n,sn[r]=0}function vr(e,t,n){let r=0,i=-1;for(let e=0;e<pP;e++){if(un[e]>=hP){r=e;break}un[e]>i&&(i=un[e],r=e)}W[r]=e,cn[r]=t,ln[r]=n,un[r]=0}function yr(e,t){let i=e.cursor,a=i.mode;if(t?a=`default`:a!==`invalid`&&e.armed!==null&&(a=e.armed===`attackMove`?`attack`:e.armed===`patrol`?`patrol`:`move`),e.armed!==null&&!t&&i.visible){if(e.armed!==ht||k.dirty){ht=e.armed;let t=function(e){return e===`attackMove`?`ATTACK-MOVE`:e===`patrol`?`PATROL`:e===`move`?`MOVE`:e.toUpperCase()}(e.armed);fe.fill=e.armed===`attackMove`?$.amberHot:$.ivory,gn.w=Math.ceil(tl(eu,t,fe))+8,gn.h=Math.ceil(16*v),gn.x=0,gn.y=0,k.place(gn,0);let n=k.begin();n.setTransform(1,0,0,1,0,0),il(n,eu,t,4,gn.h/2,fe)}r.drawImage(k.c,0,0,k.w,k.h,Math.round(i.x-gn.w/2),Math.round(i.y+20*v),k.w,k.h)}if(n.softwareCursor)i.visible&&tN(r,a,i.x,i.y,fn);else if(p){let e=iN(a,fn>64?64:fn);e!==gt&&(gt=e,p.style.cursor=e)}}function br(e,t){_t=e,vt=t,yt=tn.commands?pN(i,e,t):-1,bt=tn.selection&&Te>1?mN(i,et,e,t):-1,(xt=ct?hN(i,ct,e,t):-1)!==Tt&&(Tt=xt,st=-1)}function xr(e,t){return fN(i,tn,e,t)}function Sr(e,n,r){let a=nn?nn.minimap.worldSize:1;gN(i,a,s,c,e,n,g),r?t.onMinimapOrder?.(g[0],g[1]):t.onMinimapNavigate?.(g[0],g[1])}function Cr(){yt=bt=-1,xt!==-1&&(xt=-1,Tt=-1,st=-1)}function wr(e,n,r,a=!1){if(f.down(r,xr(e,n)!==null)===2)return _t=e,vt=n,Cr(),!1;br(e,n);let o=xr(e,n);return o===`minimap`?cN(i.map,e,n)&&(r===0?(Ct=!0,Sr(e,n,!1)):r===2&&Sr(e,n,!0)):o!==null&&r===0&&(o===`commands`?yt>=0&&!(nn&&nn.commandsDisabled&1<<yt)&&(St=yt):o===`selection`?bt>=0&&t.onSelectTile?.(nt[bt],a):o===`groups`?xt>=0&&t.onControlGroup?.(xt):o===`idle`&&t.onIdle?.()),!0}function Tr(e,t){return f.owner===2?(_t=e,vt=t,!1):(br(e,t),Ct&&Sr(e,t,!1),f.owner===1)}function Er(e,n,r){if(f.up(r)!==1)return f.owner===0?br(e,n):(_t=e,vt=n),!1;if(br(e,n),r===0&&(Ct=!1,St>=0)){let e=St;St=-1,e===yt&&e<dt.length&&t.onCommand?.(dt[e].id)}return!0}function ei(){f.cancel(),Ct=!1,St=-1}function ti(e){r.drawImage(e.c,0,0,e.w,e.h,e.x,e.y,e.w,e.h)}function ni(t,n){let a=performance.now();nn=t,_+=n;let s=e.width,c=e.height;dt=t.commands??(t.selection.count>0?_N:dP),s!==i.width||c!==i.height?pn(s,c,dt.length):Math.min(dt.length,i.buttons.length)!==i.buttonCount&&(dN(i,s,c,dt.length,o),E.place(i.card,Math.ceil(22*v)),lt=-1,ft=-2),tn.dev=t.dev.visible,tn.idle=t.idleCount>0,tn.commands=dt.length>0,tn.selection=t.selection.count>0,t.cursor.visible&&(t.cursor.x!==_t||t.cursor.y!==vt)&&!Ct&&f.owner!==2&&br(t.cursor.x,t.cursor.y);for(let e=0;e<t.minimap.pings.count;e++)vr(t.minimap.pings.kind[e],t.minimap.pings.x[e],t.minimap.pings.z[e]);t.minimap.pings.count=0,_n(t),vn(t),yn(t),wn(t),er(t,n),nr(t),sr(t),cr(t),ur(t),dr(),r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.clearRect(0,0,s,c),gr(t,n),pr(t),mr(t),ti(y),ti(b),tn.dev&&ti(x),ti(S),tr(t,n),tn.idle&&ti(O),ct&&ti(T),tn.selection&&ti(w),tn.commands&&(ti(E),ft>=0&&ti(D)),yr(t,t.cursor.visible&&f.owner!==2&&xr(t.cursor.x,t.cursor.y)!==null);let l=performance.now()-a;m.frames++,m.cpuMs+=(l-m.cpuMs)*(m.frames<20?1/m.frames:.05),l>m.maxMs&&(m.maxMs=l)}return pn(e.width,e.height,0),{render:ni,hitTest:xr,prewarm:function(t){for(let e of[wl,Tl,El,eu])rl(e);for(let e in _M)gM(_M[e]);for(let e of a)gM(e.portrait),gM(e.mark);let o=e.width,s=e.height;(o!==i.width||s!==i.height)&&pn(o,s,_N.length);for(let e of vM)n.softwareCursor?tN(r,e,o/2,s/2,fn):iN(e,fn>64?64:fn);for(let e of a)fr(e.segments);let c=yN(8,32),l=t&&t.commands?[_N,t.commands]:[_N];c.crystal=1250,c.flux=480,c.supplyUsed=60,c.supplyCap=60,c.clock=4e3,c.dev.visible=!0,c.dev.frameMs=6.9,c.dev.gpuMs=3.1,c.dev.unitCount=400,c.idleCount=3,c.groundSquash=.67;for(let e=0;e<10;e++)c.groups.count[e]=e+1;t&&(c.minimap.image=t.minimap.image,c.minimap.imageVersion=t.minimap.imageVersion,c.minimap.worldSize=t.minimap.worldSize);let u=c.units;u.count=6;for(let e=0;e<6;e++)u.x[e]=o*.5+e*40,u.y[e]=s*.4,u.health[e]=.15+e*.17,u.team[e]=e%3,u.flags[e]=e&3,u.dist[e]=40;c.minimap.unitCount=6;for(let e=0;e<6;e++)c.minimap.unitX[e]=e*3,c.minimap.unitZ[e]=e*2,c.minimap.unitTeam[e]=e%3;let d=e=>{c.markers.count=3;for(let e=0;e<3;e++)c.markers.kind[e]=[0,1,2][e],c.markers.x[e]=o*.4+e*90,c.markers.y[e]=s*.5;c.minimap.pings.count=3;for(let e=0;e<3;e++)c.minimap.pings.kind[e]=[0,1,2][e],c.minimap.pings.x[e]=e*9,c.minimap.pings.z[e]=e*7;ni(c,e)};c.cursor.visible=!0,c.cursor.mode=`default`,c.cursor.x=o*.5,c.cursor.y=s*.5,c.dragBox={active:!0,x0:o*.3,y0:s*.3,x1:o*.6,y1:s*.6},d(.016);for(let e of[1,2,13,24,30]){c.selection.count=e;for(let t=0;t<e;t++)c.selection.type[t]=t%a.length,c.selection.health[t]=t*7%10/10+.05;for(let e of l)c.commands=e,d(.1);c.cursor.x=i.tile0.x+4,c.cursor.y=i.tile0.y+4,d(.1),c.cursor.x=o*.5,c.cursor.y=s*.5}for(let e of l){c.commands=e,ni(c,.016);for(let t=0;t<i.buttonCount&&t<e.length;t++)c.cursor.x=i.buttons[t].x+4,c.cursor.y=i.buttons[t].y+4,c.commandsDisabled=0,d(.1),St=t,d(.1),St=-1,c.commandsDisabled=1<<t,d(.1);c.commandsDisabled=0}c.cursor.x=o*.5,c.cursor.y=s*.5;for(let e of[`move`,`attackMove`,`patrol`])c.armed=e,d(.1);for(let e of vM)c.cursor.mode=e,c.armed=null,d(.1);c.cursor.x=i.group0.x+2,c.cursor.y=i.group0.y+2,d(.1),sn.fill(9),un.fill(9),_t=vt=-1,Cr(),wt=-1,St=-1,Et=-1,Ct=!1,f.cancel(),nn=null,t&&ni(t,0),r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,o,s),m.cpuMs=0,m.maxMs=0,m.frames=0},pointerDown:wr,pointerMove:Tr,pointerUp:Er,pointerCancel:ei,attach:function(){let t=e.getBoundingClientRect(),n=()=>{t=e.getBoundingClientRect()},r=n=>(n.clientX-t.left)*e.width/(t.width||1),i=n=>(n.clientY-t.top)*e.height/(t.height||1),a=e=>{n(),wr(r(e),i(e),e.button,e.shiftKey)&&(e.stopPropagation(),e.preventDefault())},o=e=>{e.buttons===0&&f.held!==0&&ei(),Tr(r(e),i(e))&&e.stopPropagation()},s=e=>{Er(r(e),i(e),e.button)&&e.stopPropagation()},c=e=>{let t=e;n(),(f.owner===1||xr(r(t),i(t))!==null)&&e.preventDefault()};return window.addEventListener(`pointerdown`,a,!0),window.addEventListener(`pointermove`,o,!0),window.addEventListener(`pointerup`,s,!0),window.addEventListener(`pointercancel`,ei,!0),window.addEventListener(`blur`,ei),window.addEventListener(`contextmenu`,c,!0),window.addEventListener(`resize`,n),()=>{window.removeEventListener(`pointerdown`,a,!0),window.removeEventListener(`pointermove`,o,!0),window.removeEventListener(`pointerup`,s,!0),window.removeEventListener(`pointercancel`,ei,!0),window.removeEventListener(`blur`,ei),window.removeEventListener(`contextmenu`,c,!0),window.removeEventListener(`resize`,n)}},spawnMarker:_r,ping:vr,flashCommand(e){for(let t=0;t<dt.length;t++)dt[t].id===e&&(Et=t,en=_+.12)},setUnitTypes(e){a=e;for(let e of A)e.dirty=!0;Te=-1,dn.clear()},layout:i,stats:m,dispose(){p&&(p.style.cursor=``);for(let e of A)e.c.width=e.c.height=1;dn.clear()}}}var vP={crystal:450,flux:125,supplyCap:60,supplyCapLarge:200},yP=[0,1,2],bP=[`move`,`attackMove`,`stop`,`hold`,`patrol`],xP=class{hud;state;shown=!1;canvas;game;cam;view;controls;minimap;wasArmed=null;ray=new Float32Array(3);detach=null;cleared=!0;constructor(e,t,n,r,i,a,o,s={}){this.canvas=e,this.game=n,this.cam=r,this.view=i,this.controls=a,this.minimap=o;let c=a.input;this.hud=_P(e,{onCommand:e=>{bP.includes(e)&&a.command(e)},onMinimapNavigate:(e,t)=>r.lookAt(e,t),onMinimapOrder:(e,t)=>a.orderAt(c.armed&&nA(c.armed)?c.armed:`move`,e,t,!1),onSelectTile:(e,t)=>this.selectTile(e,t),onControlGroup:e=>{n.recallGroup(e)},onIdle:()=>n.selectIdle(0)},{softwareCursor:s.softwareCursor??!1,cursorTarget:t});let l=this.state=yN(n.maxUnits,n.maxUnits);l.dragBox=c.box,l.minimap.worldSize=n.world.size,l.minimap.image=o.image,l.dev.visible=s.dev??!1,l.crystal=vP.crystal,l.flux=vP.flux,i.overlay=l.units,i.groundMarkers=!1,a.onOrder=(e,t,r,i)=>{this.hud.flashCommand(e),t>=0&&r===r?this.hud.spawnMarker(yP[t]??0,r,i):t>=0&&this.hud.ping(2,n.markers.x[n.markers.count-1],n.markers.z[n.markers.count-1])},this.visible=!0}get visible(){return this.shown}set visible(e){e!==this.shown&&(this.shown=e,e?this.detach=this.hud.attach():(this.detach?.(),this.detach=null,this.hud.pointerCancel()))}prewarm(){this.minimap.refresh(this.game.conversion),this.state.minimap.imageVersion=this.minimap.version,this.hud.prewarm(this.state)}dispose(){this.visible=!1,this.hud.dispose(),this.view.overlay=null,this.view.groundMarkers=!0,this.controls.onOrder=null}overInterface(){let e=this.controls.input;return this.visible&&e.mouseX>=0&&this.hud.hitTest(e.mouseX,e.mouseY)!==null}selectTile(e,t){let n=this.game,r=n.view.slotEnd,i=0;for(let a=0;a<r;a++)if(n.selected[a]&&n.vis[a]===p2.Alive&&i++===e){t?n.setSelected(a,!1):(n.clearSelection(),n.setSelected(a,!0));return}}resize(e,t){this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t)}frame(e,t,n){if(!this.visible){this.cleared||=(this.canvas.getContext(`2d`).clearRect(0,0,this.canvas.width,this.canvas.height),!0);return}this.cleared=!1;let r=this.state,i=this.game,a=i.view,o=this.cam,s=this.controls.input,c=i.sim.unitDefs,l=a.slotEnd,u=this.canvas.width,d=this.canvas.height,f=0,p=0,m=0,h=0,g=r.selection,_=r.minimap;for(let e=0;e<l;e++){if(!a.alive[e])continue;let t=a.team[e];_.unitX[h]=a.x[e],_.unitZ[h]=a.z[e],_.unitTeam[h]=t,h++,t===0&&(f++,a.state[e]===p0.Idle&&a.order[e]===J.None&&p++,i.selected[e]&&m<g.type.length&&(g.type[m]=0,g.health[m]=a.hp[e]/c[a.kind[e]].hp,m++))}_.unitCount=h,g.count=m,r.supplyUsed=f,r.supplyCap=f>vP.supplyCap?vP.supplyCapLarge:vP.supplyCap,r.clock=a.tick/60,r.idleCount=p;for(let e=0;e<10;e++)r.groups.count[e]=i.groupCount[e];r.groups.active=i.activeGroup;let v=s.armed;v!==this.wasArmed&&(v&&this.hud.flashCommand(v),this.wasArmed=v),r.armed=v,r.cursor.x=s.mouseX,r.cursor.y=s.mouseY,r.cursor.visible=s.mouseX>=0;let y=`default`;v===`attackMove`?y=`attack`:v===`patrol`?y=`patrol`:v===`move`?y=`move`:this.controls.hoverKind===`enemy`?y=i.selectedCount>0?`attack`:`enemy`:this.controls.hoverKind===`own`&&(y=`friendly`),r.cursor.mode=y,r.groundSquash=Math.sin(Cy(o.dist)),this.minimap.update(i.conversion),_.imageVersion=this.minimap.version,this.corner(0,0,u,d,0),this.corner(u,0,u,d,1),this.corner(u,d,u,d,2),this.corner(0,d,u,d,3),r.dev.frameMs=t,r.dev.gpuMs=n,r.dev.unitCount=a.unitCount,this.hud.render(r,e)}corner(e,t,n,r,i){let a=this.cam,o=a.screenRay(e,t,n,r,this.ray),s=a.eye,c=this.state.minimap.view,l=s[1]-a.groundY,u=o[1]<-.03?Math.min(l/-o[1],500):500;c[i*2]=s[0]+o[0]*u,c[i*2+1]=s[2]+o[2]*u}restart(){this.minimap.refresh(this.game.conversion),this.hud.pointerCancel()}},SP=[.36,.5,.2],CP=[.22,.37,.15],wP=[.55,.56,.26],TP=[.42,.33,.22],EP=[.44,.42,.39],eF=[.5,.46,.4],tF=[.6,.5,.33],nF=[.2,.42,.5],rF=[.17,.18,.2],iF=[[.1,.62,.56],[.86,.2,.2]],aF=class{image;version=1;base;world;res;row=0;changed=!1;settle=0;sample={team:0,amount:0};constructor(e,t=256){this.world=e,this.res=t,this.base=new Uint8ClampedArray(t*t*4),this.image={width:t,height:t,data:new Uint8ClampedArray(t*t*4)},this.renderBase(),this.image.data.set(this.base)}renderBase(){let t=this.world,n=t.masks,r=n.res,i=this.res,a=t.size,o=t.height,s=this.base,c=t.walk,l=a/i;for(let t=0;t<i;t++){let u=((t+.5)/i-.5)*a,d=Math.min(r-1,Math.max(0,Math.round((u/a+.5)*(r-1))));for(let f=0;f<i;f++){let p=((f+.5)/i-.5)*a,m=d*r+Math.min(r-1,Math.max(0,Math.round((p/a+.5)*(r-1)))),h=n.grassLong[m]/255,g=n.dry[m]/255,_=SP[0]+(CP[0]-SP[0])*h,v=SP[1]+(CP[1]-SP[1])*h,y=SP[2]+(CP[2]-SP[2])*h;_+=(wP[0]-_)*g*.6,v+=(wP[1]-v)*g*.6,y+=(wP[2]-y)*g*.6;let b=n.soil[m]/255,x=n.rock[m]/255,S=n.scree[m]/255;_+=(TP[0]-_)*b,v+=(TP[1]-v)*b,y+=(TP[2]-y)*b,_+=(eF[0]-_)*S,v+=(eF[1]-v)*S,y+=(eF[2]-y)*S,_+=(EP[0]-_)*x,v+=(EP[1]-v)*x,y+=(EP[2]-y)*x;let C=Math.max(0,n.track[m]/255-.45)/.55*(1-x);_+=(tF[0]-_)*C*.8,v+=(tF[1]-v)*C*.8,y+=(tF[2]-y)*C*.8;let w=Math.min(1,Math.max(0,(n.wet[m]/255-.35)/.4));_+=(nF[0]-_)*w,v+=(nF[1]-v)*w,y+=(nF[2]-y)*w;let T=1+(e(o,p+l,u)-e(o,p-l,u)-(e(o,p,u+l)-e(o,p,u-l)))/(2*l)*.55;T=Math.min(1.45,Math.max(.45,T))*(.62+.38*(n.ao[m]/255));let E=Math.min(c.res-1,Math.floor((p+a*.5)/c.cell)),D=Math.min(c.res-1,Math.floor((u+a*.5)/c.cell));!c.data[D*c.res+E]&&w<.5&&(T*=.8);let O=(t*i+f)*4;s[O]=_*T*255,s[O+1]=v*T*255,s[O+2]=y*T*255,s[O+3]=255}}}refresh(e){for(let t=0;t<this.res;t++)this.rows(e,t,1);this.row=0,this.changed=!1,this.settle=0,this.version++}rows(e,t,n){let r=this.res,i=this.world.size,a=this.base,o=this.image.data,s=this.sample;for(let c=0;c<n;c++){let n=(t+c)%r,l=((n+.5)/r-.5)*i;for(let t=0;t<r;t++){let c=((t+.5)/r-.5)*i,u=(n*r+t)*4;e.sample(c,l,s);let d=a[u],f=a[u+1],p=a[u+2],m=s.amount;if(m>.02){let e=iF[s.team]??iF[0],t=m<.85?.75:.16,n=(rF[0]+(e[0]-rF[0])*t)*255,r=(rF[1]+(e[1]-rF[1])*t)*255,i=(rF[2]+(e[2]-rF[2])*t)*255,a=Math.min(1,m*1.6);d+=(n-d)*a,f+=(r-f)*a,p+=(i-p)*a}let h=d+.5|0,g=f+.5|0,_=p+.5|0;(o[u]!==h||o[u+1]!==g||o[u+2]!==_)&&(o[u]=h,o[u+1]=g,o[u+2]=_,this.changed=!0)}}}update(e,t=4){e.activeCount===0&&this.settle>=2||(this.rows(e,this.row,t),this.row+=t,this.row>=this.res&&(this.row=0,this.changed?(this.version++,this.changed=!1,this.settle=0):e.activeCount===0&&this.settle++))}},oF=`
.sb-load{position:fixed;inset:0;z-index:10;background:#0b0c0e;display:flex;align-items:center;justify-content:center;
  transition:opacity .45s ease;opacity:1}
.sb-load.sb-done{opacity:0;pointer-events:none}
.sb-load canvas{position:static;display:block;width:min(46vw,620px);height:auto;inset:auto}
.sb-stack{display:flex;flex-direction:column;align-items:center}
.sb-track{position:relative;width:min(22vw,300px);height:2px;margin-top:3.2vh;background:rgba(239,230,210,.10);overflow:hidden}
.sb-fill{position:absolute;inset:0;background:${$.amber};transform-origin:0 50%;transform:scaleX(0);
  transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.sb-sheen{position:absolute;top:0;bottom:0;left:0;width:34%;
  background:linear-gradient(90deg,rgba(255,217,138,0),rgba(255,217,138,.85),rgba(255,217,138,0));
  animation:sb-sweep 1.25s cubic-bezier(.45,0,.55,1) infinite;will-change:transform}
@keyframes sb-sweep{from{transform:translateX(-110%)}to{transform:translateX(400%)}}
.sb-fail .sb-sheen{animation:none;opacity:0}.sb-fail .sb-fill{background:${$.danger};transform:scaleX(1)}
`,sF=[`skirmish`,`seam`,`battle`,`stress`,`meadow`,`meadowRun`,`seamBattle`,`track`,`city`,`cityRising`];function cF(e,t){let[n,...r]=e.split(`-`),i=r.includes(`more`)?47:40,a=r.find(e=>/^t\d+$/.test(e)),o=a?Number(a.slice(1)):-1,s=(e,t)=>{let n=r.find(t=>t[0]===e&&/^.\d+$/.test(t));return n?Number(n.slice(1)):t},c=r.some(e=>/^[ypdh]\d+$/.test(e))?{turn:s(`y`,35),pitch:s(`p`,8),dist:s(`d`,360)/100,height:s(`h`,100)/100}:null,l=(e,n,r=!1,a=!1,s=t)=>({scenario:e,zoom:c?`macro`:n,dusk:r,hud:a,units:s,rest:i,ticks:o,closeUp:c});switch(n){case`command`:return l(`seam`,`command`);case`tactical`:return l(`seam`,`tactical`);case`macro`:return l(`seam`,`macro`);case`dusk_tactical`:return l(`seam`,`tactical`,!0);case`dusk_command`:return l(`seam`,`command`,!0);case`battle_tactical`:return l(`battle`,`tactical`);case`battle_command`:return l(`battle`,`command`);case`battle_macro`:return l(`battle`,`macro`);case`dusk_macro`:return l(`seam`,`macro`,!0);case`dusk_battle`:case`dusk_battle_tactical`:return l(`battle`,`tactical`,!0);case`meadow_squad`:return l(`meadow`,`tactical`);case`meadow_sprint`:return l(`meadowRun`,`tactical`);case`meadow_macro`:return l(`meadowRun`,`macro`);case`dusk_meadow`:return l(`meadow`,`tactical`,!0);case`track_tactical`:return l(`track`,`tactical`);case`track_command`:return l(`track`,`command`);case`track_macro`:return l(`track`,`macro`);case`seam_battle`:return l(`seamBattle`,`tactical`);case`seam_battle_command`:return l(`seamBattle`,`command`);case`dusk_seam_battle`:return l(`seamBattle`,`tactical`,!0);case`hud_seam_battle`:return l(`seamBattle`,`tactical`,!1,!0);case`stress`:return l(`stress`,`command`,!1,!1,250);case`stress_tactical`:return l(`stress`,`tactical`,!1,!1,250);case`hud_tactical`:return l(`seam`,`tactical`,!1,!0);case`hud_command`:return l(`seam`,`command`,!1,!0);case`hud_battle`:return l(`battle`,`tactical`,!1,!0);case`skirmish`:return l(`skirmish`,`tactical`);case`city_command`:return l(`city`,`command`);case`city_tactical`:return l(`city`,`tactical`);case`city_macro`:return l(`city`,`macro`);case`dusk_city_command`:return l(`city`,`command`,!0);case`dusk_city_tactical`:return l(`city`,`tactical`,!0);case`dusk_city_macro`:return l(`city`,`macro`,!0);case`hud_city`:return l(`city`,`command`,!0,!0);case`city_rising`:return l(`cityRising`,`command`);case`dusk_city_rising`:return l(`cityRising`,`command`,!0);default:return null}}var lF=Math.SQRT1_2,uF=[.936,.351],dF=e=>Math.max(1,Math.min(e,Math.ceil(Math.sqrt(e*2.2))));function fF(e,t,n,r){let i=e.world,a=i.starts[0],o=Sr(i);o.addSource(a.x,a.z,a.team,34);for(let e=0;e<r;e++)o.step();let s={team:0,amount:0},c=2;for(;c<40&&!(o.sample(a.x+t*c,a.z+n*c,s).amount<.5);c+=.25);return c}function pF(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=r.starts[1],o=Math.hypot(i.x,i.z)||1,s=Math.hypot(a.x,a.z)||1,c=-i.x/o,l=-i.z/o,u=-a.x/s,d=-a.z/s,f=e.spawnSquad(0,n,i.x+c*12,i.z+l*12,c,l,dF(n)),p=e.spawnSquad(1,n,a.x+u*12,a.z+d*12,u,d,dF(n)),m=t.enemyAdvance?[{tick:1200,run:e=>e.issue({type:J.AttackMove,units:p,x:i.x+c*10,z:i.z+l*10})}]:[];return{focusX:i.x+c*12,focusZ:i.z+l*12,yaw:0,ticks:0,follow:-1,heroSlot:e.sim.slotOf(f[0]??-1),volley:!1,script:m}}function mF(e,t){let n=Math.max(2,t.units>>1),r=e.world,i=r.starts[0],a=[[lF,-lF],[.26,-.966],[.966,-.26],[lF,lF],[0,1],[1,0]],o=a[0][0],s=a[0][1],c=0;for(let t of a){let n=fF(e,t[0],t[1],590),r=i.x+t[0]*n,a=i.z+t[1]*n;if(e.open.blockedIn(r,a,13)===0&&e.open.relief(r,a,13)<1.2){o=t[0],s=t[1],c=n;break}c===0&&(o=t[0],s=t[1],c=n)}for(let t=0;t<440;t++)e.conversion.step();let l=i.x+o*c,u=i.z+s*c,d=s,f=-o,p=n>>1,m=n-p,h=e.spawnSquad(0,p,l-o*6,u-s*6,o,s,dF(p),1.6);e.issue({type:J.Move,units:h,x:l+o*.4,z:u+s*.4}),e.selectIds(h);let g=-13.5,_=4.4,v=e.spawnSquad(0,m,l+d*g-o*_,u+f*g-s*_,d,f,2,1.5);e.issue({type:J.Move,units:v,x:l+d*24-o*_,z:u+f*24-s*_});let y=r.starts[1],b=Math.hypot(y.x,y.z)||1;e.spawnSquad(1,Math.max(1,t.units-n),y.x-y.x/b*12,y.z-y.z/b*12,-y.x/b,-y.z/b,dF(t.units-n));let x=h[Math.min(h.length-1,dF(p)>>1)]??-1;return{focusX:l,focusZ:u,yaw:0,ticks:150,follow:-1,heroSlot:e.sim.slotOf(x),volley:!1,script:[]}}function hF(e,t,n,r,i,a,o){let s=_F(e.world),c=Math.atan2(t[0],t[1]),l=Math.ceil(a/2),u=1/0;for(let t=-l;t<=l;t++)for(let a=-l;a<=l;a++){let l=a*2,d=t*2,f=Math.sqrt(l*l+d*d)*.02;if(f>=u||e.open.blockedIn(l,d,n,r)>0||e.open.relief(l,d,n,r)>i)continue;let p=f+vF(s,l,d,0,-(r+22),-2,n*.7)*3+vF(s,l,d,c,-n*.6,n*.6+26,r+5);p<u&&(u=p,o[0]=l,o[1]=d)}return u<1/0}function gF(e,t,n){let r=Math.max(1,t.units>>1),i=[0,0],a=n?Math.ceil(Math.sqrt(r*1.4)):dF(r),o=Math.ceil(r/a)*1.5,s=a*1.5,c=n?13:22,l=c+o+3,u=s*.5+4;hF(e,t.sun??uF,l,u,2,128,i)||e.open.find(0,0,l,u,2,120,i)||e.open.find(0,0,l,u,6,150,i)||e.open.find(0,0,l*.7,u*.7,8,170,i)||(i[0]=0,i[1]=0);let d=i[0],f=i[1],p=c+o*.5,m=e.spawnSquad(0,r,d+p,f,-1,0,a),h=e.spawnSquad(1,r,d-p,f,1,0,a);return n?(e.issue({type:J.Move,units:m,x:d-p,z:f}),e.issue({type:J.Move,units:h,x:d+p,z:f})):(e.issue({type:J.AttackMove,units:m,x:d-4,z:f}),e.issue({type:J.AttackMove,units:h,x:d+4,z:f}),e.selectIds(m)),{focusX:d,focusZ:f,yaw:0,ticks:n?Math.round((c+o*.5)/5.6*60):440,follow:n?-1:2,heroSlot:e.sim.slotOf(m[a>>1]??-1),volley:!n,script:[]}}function _F(e){let t=e.vegetation,n=[];for(let e=0;e<t.count;e++)(t.species[e]===bn.Pine||t.species[e]===bn.Maple)&&n.push(t.positions[e*3],t.positions[e*3+2]);return n}function vF(e,t,n,r,i,a,o){let s=Math.sin(r),c=Math.cos(r),l=0;for(let r=0;r<e.length;r+=2){let u=e[r]-t,d=e[r+1]-n,f=u*s+d*c,p=-u*c+d*s;f>i&&f<a&&Math.abs(p)<o&&l++}return l}function yF(e,t,n){let r=e.size*.5,i=_F(e),a=e.starts[0],o=e.starts[1],s={density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0},c=-1/0;for(let l=-r+30;l<=r-30;l+=3)for(let u=-r+30;u<=r-30;u+=3){let r=Math.hypot(u-a.x,l-a.z);if(r<52||r>190||Math.hypot(u-o.x,l-o.z)<80||t.blockedIn(u,l,7,5)>0||t.blockedIn(u-7,l-1,14,6)>3||t.relief(u-5,l,14,8)>2.6)continue;let d=0,f=0,p=0,m=!1;for(let t=-2;t<=2&&!m;t++)for(let n=-5;n<=2;n++){if(nr(e,u+n*3,l+t*2.5,s),s.density<.6){m=!0;break}d+=s.height,f+=s.flowers,p++}if(m)continue;let h=vF(i,u-4,l,0,6,26,24),g=vF(i,u-4,l,0,-30,-1,18),_=1.6*(d/p-En.heightShort)/(En.heightLong-En.heightShort)+.8*f/p+.3*Math.min(h,4)-2*g;_>c&&(c=_,n[0]=u,n[1]=l)}return c>-1/0}function bF(e,t,n){let r=Math.max(1,t.units>>1),i=e.world,a=[0,0];!yF(i,e.open,a)&&!e.open.find(-40,-40,17,9,3,120,a)&&(a[0]=-40,a[1]=-40);let o=a[0],s=a[1],c=Math.hypot(.42,.9),l=-.42/c,u=-.9/c,d=dF(r),f=e.spawnSquad(0,r,o-l*5,s-u*5,l,u,d,1.7);e.issue({type:J.Move,units:f,x:o,z:s}),e.selectIds(f);let p=i.starts[1],m=Math.hypot(p.x,p.z)||1;e.spawnSquad(1,Math.max(1,t.units-r),p.x-p.x/m*12,p.z-p.z/m*12,-p.x/m,-p.z/m,dF(t.units-r));let h=n?[{tick:170,run:e=>e.issue({type:J.Move,units:f,x:o-30,z:s-4})}]:[],g=f[Math.min(f.length-1,d>>1)]??-1;return{focusX:o,focusZ:s,yaw:0,ticks:n?266:170,follow:n?0:-1,heroSlot:e.sim.slotOf(g),volley:!1,script:h}}function xF(e,t,n,r){let i=e.masks,a=i.res,o=e.size/(a-1),s=e.size*.5,c=_F(e),l=Math.atan2(n[0],n[1]),u=Math.round(6/o),d=1/0;for(let e=u;e<a-u;e+=2)for(let n=u;n<a-u;n+=2){if(i.track[e*a+n]<235)continue;let f=n*o-s,p=e*o-s,m=Math.sqrt(f*f+p*p);if(m>=d||t.blockedIn(f,p,9)>0||t.relief(f,p,9)>2.5)continue;let h=0,g=0,_=0;for(let t=0;t<32;t++){let r=t*Math.PI/16,o=Math.cos(r),s=Math.sin(r),c=i.track[(e+Math.round(s*u))*a+n+Math.round(o*u)];c>h&&(h=c,g=o,_=s)}h<235||i.track[(e-Math.round(_*u))*a+n-Math.round(g*u)]<220||vF(c,f,p,l,-6,34,9)>0||vF(c,f,p,0,-30,-1,14)>0||(_>0&&(g=-g,_=-_),d=m,r[0]=f,r[1]=p,r[2]=g,r[3]=_)}return d<1/0}function SF(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=[0,0,0,-1];xF(r,e.open,t.sun??uF,i);let[a,o,s,c]=i,l=dF(n),u=e.spawnSquad(0,n,a-s*5,o-c*5,s,c,l,1.7);e.issue({type:J.Move,units:u,x:a,z:o}),e.selectIds(u);let d=r.starts[1],f=Math.hypot(d.x,d.z)||1;return e.spawnSquad(1,Math.max(1,t.units-n),d.x-d.x/f*12,d.z-d.z/f*12,-d.x/f,-d.z/f,dF(t.units-n)),{focusX:a,focusZ:o,yaw:0,ticks:170,follow:-1,heroSlot:e.sim.slotOf(u[Math.min(u.length-1,l>>1)]??-1),volley:!1,script:[]}}function CF(e,t,n){return-t*n[0]+e*n[1]>=0?Math.atan2(-t,e):Math.atan2(t,-e)}function wF(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=_F(r),o=t.sun??uF,s=0,c=1,l=0,u=1/0;for(let t=0;t<36&&u>0;t++){let n=(t+1>>1)*(t&1?-1:1)*(Math.PI/18)+Math.PI/2,d=Math.cos(n),f=Math.sin(n),p=fF(e,d,f,785),m=i.x+d*(p-2.5),h=i.z+f*(p-2.5),g=i.x+d*(p+30),_=i.z+f*(p+30);if(e.open.blockedIn(g,_,6)>2||e.open.blockedIn(i.x+d*(p-6),i.z+f*(p-6),6)>0||u2(r.walk,r.size,g,_,m,h,71.5)>56.875)continue;let v=i.x+d*(p+3),y=i.z+f*(p+3),b=2*(e.open.relief(i.x+d*(p+8),i.z+f*(p+8),14)>3.5)+3*vF(a,v,y,CF(d,f,o),-30,-1,22)+t*.01;b<u&&(u=b,s=d,c=f,l=p)}l===0&&(l=fF(e,s,c,785));for(let t=0;t<440;t++)e.conversion.step();let d=dF(n),f=e=>[i.x+s*e,i.z+c*e],[p,m]=f(l-8),[h,g]=f(l-2.5),[_,v]=f(l+30),y=e.spawnSquad(0,n,p,m,s,c,d),b=e.spawnSquad(1,n,_,v,-s,-c,d);e.issue({type:J.AttackMove,units:y,x:h,z:g}),e.issue({type:J.AttackMove,units:b,x:h,z:g}),e.selectIds(y);let[x,S]=f(l+3);return{focusX:x,focusZ:S,yaw:CF(s,c,o),ticks:345,follow:-1,heroSlot:e.sim.slotOf(y[d>>1]??-1),volley:!0,script:[]}}function TF(e,t,n,r,i,a,o){let s={team:0,amount:0},c=o=>(e.sample(n+i*o,r+a*o,s),s.team!==t||s.amount<.5);for(let e=6;e<o;e+=.5)if(c(e)&&c(e+2.5)&&c(e+5))return e;return 0}function EF(e,t,n){let r=Math.max(4,t.units>>1),i=e.world,a=i.starts[0],o=a.team,s=t.towers??[],c=t.blockers??[],l=_F(i),u=[];for(let e=0;e<i.vegetation.count;e++)i.vegetation.species[e]===bn.Maple&&u.push(i.vegetation.positions[e*3],i.vegetation.positions[e*3+2]);let d=2400,f={team:0,amount:0},p=[],m=e=>{for(let t=0;t<p.length;t+=2)e.addSource(p[t],p[t+1],o,19.5,n?-23.2:-4)},h=()=>{let e=Sr(i);for(let t of i.starts)e.addSource(t.x,t.z,t.team,34);return m(e),e},g=[],_=new Int32Array(s.length);s.forEach((e,t)=>{!e.skyline&&Math.hypot(e.ax-a.x,e.az-a.z)<58.2&&g.push(t)});let v=new Uint8Array(s.length),y=[0,0],b,x=0;for(let t=0;;t++){for(b=h(),_.fill(-1),x=0;x<d;x++){if(b.step(),!(x&3))for(let e of g)_[e]<0&&b.sample(s[e].ax,s[e].az,f).team===o&&f.amount>=.6&&(_[e]=x);if(x>120&&b.activeCount===0)break}if(t===0){let t=i.vegetation,n=[];for(let e=0;e<t.count;e++){let r=t.positions[e*3],i=t.positions[e*3+2],s=Math.hypot(r-a.x,i-a.z);t.species[e]===bn.Maple&&s>24&&s<58&&!(b.sample(r,i,f).team===o&&f.amount>.5)&&n.push(r,i)}for(let t=0;t<12&&p.length<6;t++){let t=-1,r=0;for(let e=0;e<n.length;e+=2){let i=0,a=!0;for(let t=0;t<p.length;t+=2)Math.hypot(p[t]-n[e],p[t+1]-n[e+1])<26&&(a=!1);if(a)for(let t=0;t<n.length;t+=2)Math.hypot(n[t]-n[e],n[t+1]-n[e+1])<12&&i++;i>r&&(r=i,t=e)}if(t<0)break;let o=0,s=0,c=0;for(let e=0;e<n.length;e+=2)Math.hypot(n[e]-n[t],n[e+1]-n[t+1])<12&&(o+=n[e],s+=n[e+1],c++);o/=c,s/=c;let l=Math.hypot(a.x-o,a.z-s)||1;n[t]=1/0;for(let t=3;t<=15;t+=4)if(e.open.find(o+(a.x-o)/l*t,s+(a.z-s)/l*t,1.5,1.5,3,4,y)&&u2(i.walk,i.size,a.x,a.z,y[0],y[1],150)!==1/0){p.push(y[0],y[1]);break}}if(p.length)continue}if(p.length>=16)break;let n=-1,r=0;for(let e of g){if(_[e]>=0||v[e])continue;let t=0;for(let n of g)_[n]<0&&Math.hypot(s[n].ax-s[e].ax,s[n].az-s[e].az)<16&&t++;t>r&&(r=t,n=e)}if(n<0)break;v[n]=1;let c=s[n],l=Math.hypot(a.x-c.ax,a.z-c.az)||1,u=c.ax+(a.x-c.ax)/l*6,m=c.az+(a.z-c.az)/l*6;e.open.find(u,m,2,2,3,8,y)||(y[0]=u,y[1]=m),p.push(y[0],y[1])}m(e.conversion);let S=(e,t)=>b.sample(e,t,f).team===o?f.amount:0,C=r-Math.min(6,r>>2),w=dF(C),T=1.6,E=(w-1)*T*.5,D=(Math.ceil(C/w)-1)*T*.5,O=(e,t)=>{let n=Math.abs(e),r=Math.abs(t),i=E*r+D*n,a=E*n+D*r;return Math.max(3.5,Math.min(n>.001?i/n:1/0,r>.001?a/r:1/0)+.6)},k=-1/0,A=a.x,j=a.z+14,M=0,N=[];for(let t=-24;t<=24;t++)for(let n=-24;n<=24;n++){let r=a.x+n*2,i=a.z+t*2,o=Math.hypot(n*2,t*2);if(!(o>46.2||o<12||e.open.blockedIn(r,i,7)>0||e.open.relief(r,i,7)>1.6)&&!(S(r,i)<.99||S(r+6,i+6)<.99||S(r-6,i+6)<.99||S(r+6,i-6)<.99||S(r-6,i-6)<.99))for(let t=0;t<24;t++){let n=t*Math.PI/12,d=Math.sin(n),f=Math.cos(n),p=O(d,f);if(e.open.blockedIn(r+d*p,i+f*p,E*.75+1)>0)continue;let m=0;for(let e=0;e<c.length;e+=3){let t=c[e]-r,n=c[e+1]-i,a=c[e+2],o=t*d+n*f,s=Math.abs(-t*f+n*d);a<.2?s<E+.7&&Math.abs(o)<D+.7&&(m+=.2):s<E+1+a&&o>-D-1-a&&o<p+D+1+a?m+=a>=.6?100:.6:a<.6&&s<E+2&&o>-14&&o<=-D-1-a&&(m+=.3)}if(m>=100)continue;let h=0,_=0;for(let e of g){let t=s[e],n=t.x-r,a=t.z-i,o=n*d+a*f,c=Math.abs(-n*f+a*d),l=Math.hypot(t.w,t.d)*.5;o>6&&o<30&&c<12?h+=Math.min(1,(32-o)/10):o>-24&&o<=6&&c<l+7&&_++}let v=0,y=0;for(let e=0;e<l.length;e+=2){let t=l[e]-r,n=l[e+1]-i,a=t*d+n*f;a>-24&&a<-1&&Math.abs(-t*f+n*d)<8&&y++}for(let e=0;e<u.length;e+=2){let t=u[e]-r,n=u[e+1]-i,a=t*d+n*f,o=Math.abs(-t*f+n*d);a>-3&&a<16&&o<12&&S(u[e],u[e+1])>.9&&v++}let b=((r-a.x)*d+(i-a.z)*f)/o,x=2*Math.min(h,4)+Math.min(v,3)+1.5*b-5*_-3*y-m;x>k&&(k=x,A=r,j=i,M=n)}}let P=Math.sin(M),F=Math.cos(M);for(let e of g){let t=s[e],n=t.x-A,r=t.z-j,i=n*P+r*F,a=Math.abs(-n*F+r*P);_[e]>=0&&i>0&&i<32&&a<14&&N.push(_[e]+(t.delay+.3*t.duration)*60)}N.sort((e,t)=>e-t);let I=b,L=x+1;if(n){let e=Math.max(190,Math.round(N.length?N[0]:900));I=h();let n=0,r=()=>{let e=1;for(let[t,n]of[[0,0],[6,6],[-6,6],[6,-6],[-6,-6]])I.sample(A+t,j+n,f),e=Math.min(e,f.team===o?f.amount:0);return e};for(;n<e||n<d&&(n&7||r()<.99);n++)I.step();L=Math.max(0,n-190-(t.trimPreroll??0))}for(let n=0;n<L;n++)e.conversion.step(),t.onPlazaStep?.();let R=.62,z=-1,B=0,ee=0;for(let e of[.62,-.62,.4,-.4]){let t=Math.sin(M+e),n=Math.cos(M+e),r=0;for(let e of g){let i=s[e],a=i.x-A,o=i.z-j,c=a*t+o*n;c>8&&c<70&&Math.abs(-a*n+o*t)<c*.42&&r++}r>z&&(z=r,R=e)}for(let e of g)B+=s[e].x/g.length,ee+=s[e].z/g.length;let te={x:A-P*7,z:j-F*7,yaw:M};if(g.length){let e=Math.hypot(B-a.x,ee-a.z)||1,t=(B-a.x)/e,n=(ee-a.z)/e;te.x=B-t*20,te.z=ee-n*20,te.yaw=Math.atan2(t,n);let r=0,i=0;for(let e=0;e<u.length;e+=2)Math.hypot(u[e]-A,u[e+1]-j)>48||S(u[e],u[e+1])<.9||(r+=-(u[e]-te.x)*n+(u[e+1]-te.z)*t,i++);if(i){let e=-(A-te.x)*n+(j-te.z)*t;r=Math.max(e-20,Math.min(e+20,Math.max(-16,Math.min(16,r/i*.6)))),te.x+=-n*r,te.z+=t*r}}let ne=lF,re=-lF,ie=0,V=1/0;for(let t=0;t<72;t++){let n=t*Math.PI/36,r=Math.sin(n),i=Math.cos(n),s=TF(I,o,a.x,a.z,r,i,54.2);if(s<12)continue;let c=a.x+r*s,l=a.z+i*s;if(e.open.blockedIn(c-r*5,l-i*5,3)>0||e.open.blockedIn(c+r*4,l+i*4,2.5)>0||e.open.relief(c,l,6)>2.5)continue;let u=Math.hypot(c-A,l-j),d=(c-A)*P+(l-j)*F,f=u<13?1/0:Math.hypot(c-te.x,l-te.z)+(d<-2&&d>-26&&Math.abs(-(c-A)*F+(l-j)*P)<10?30:0);f<V&&(V=f,ne=r,re=i,ie=s)}ie===0&&(ie=TF(I,o,a.x,a.z,ne,re,54.2)||34);let H=r-C,U=O(P,F),ae=e.spawnSquad(0,C,A+P*U,j+F*U,-P,-F,w,T);e.issue({type:J.Move,units:ae,x:A,z:j}),e.selectIds(ae);let oe=e.spawnSquad(0,H,a.x+ne*(ie-6.5),a.z+re*(ie-6.5),ne,re,2,1.5),se=[{tick:122,run:e=>e.issue({type:J.Move,units:oe,x:a.x+ne*(ie+9),z:a.z+re*(ie+9)})}],ce=i.starts[1],le=Math.hypot(ce.x,ce.z)||1;e.spawnSquad(1,Math.max(1,t.units-r),ce.x-ce.x/le*12,ce.z-ce.z/le*12,-ce.x/le,-ce.z/le,dF(t.units-r));let ue=ae[Math.min(ae.length-1,w>>1)]??-1;return{focusX:A+P*4,focusZ:j+F*4,yaw:M,ticks:190,follow:-1,heroSlot:e.sim.slotOf(ue),volley:!1,script:se,wide:te,macroTurn:R}}function eI(e,t,n,r=1){switch(e.reset(r),t){case`seam`:return mF(e,n);case`battle`:return gF(e,n,!1);case`stress`:return gF(e,n,!0);case`meadow`:return bF(e,n,!1);case`meadowRun`:return bF(e,n,!0);case`seamBattle`:return wF(e,n);case`track`:return SF(e,n);case`city`:return EF(e,n,!1);case`cityRising`:return EF(e,n,!0);default:return pF(e,n)}}function tI(e,t,n){let r=e.view,i=r.slotEnd,a=0,o=0,s=0;for(let n=0;n<i;n++)e.vis[n]!==p2.Alive||t<2&&r.team[n]!==t||(o+=r.x[n],s+=r.z[n],a++);return a!==0&&(n[0]=o/a,n[1]=0,n[2]=s/a,!0)}async function nI(e){let{canvas:t,game:n,cam:r,controls:i,hud:a}=e,o=i.input,s={},c=[],l=(e,t,n)=>{s[e]=n===void 0?t:{ok:t,detail:n},t||c.push(e)},u=()=>t.getBoundingClientRect(),d=e=>u().left+e/t.width*u().width,f=e=>u().top+e/t.height*u().height,p=(e,n,r,i=0,a={})=>{(e===`pointerdown`?t:window).dispatchEvent(new PointerEvent(e,{clientX:d(n),clientY:f(r),button:i,buttons:e===`pointerup`?0:i===2?2:1,pointerId:77,pointerType:`mouse`,bubbles:!0,cancelable:!0,shiftKey:!!a.shift,ctrlKey:!!a.ctrl}))},m=(e,t={})=>{window.dispatchEvent(new KeyboardEvent(`keydown`,{code:e,bubbles:!0,cancelable:!0,ctrlKey:!!t.ctrl,shiftKey:!!t.shift})),window.dispatchEvent(new KeyboardEvent(`keyup`,{code:e,bubbles:!0,cancelable:!0}))},h=async(t=1)=>{for(let n=0;n<t;n++)e.tick();e.render(.5),await e.nextFrame()},g=new Float32Array(3),_=new Float32Array(3),v=(e,n,i)=>(_[0]=e,_[1]=n,_[2]=i,r.project(_,t.width,t.height,g),[g[0],g[1]]);await h(2);let y=n.view,b=[];for(let e=0;e<y.slotEnd;e++)n.vis[e]===p2.Alive&&y.team[e]===0&&n.selected[e]&&b.push(e);n.clearSelection(),l(`standingUnitsFound`,b.length>=2,b.length);let x=1/0,S=1/0,C=-1/0,w=-1/0;for(let e of b){let[t,r]=v(n.rx[e],n.ry[e],n.rz[e]),[,i]=v(n.rx[e],n.ry[e]+fA,n.rz[e]);x=Math.min(x,t),C=Math.max(C,t),S=Math.min(S,i),w=Math.max(w,r)}p(`pointerdown`,x-30,S-20),p(`pointermove`,(x+C)/2,(S+w)/2),l(`dragBoxActiveWhileDragging`,o.box.active),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20),l(`boxSelectsSquad`,n.selectedCount>=b.length,{selected:n.selectedCount,standing:b.length}),l(`dragBoxClearedOnRelease`,!o.box.active),e.render(.5),l(`ringsOnNextFrame`,e.hud.state.selection.count===n.selectedCount&&e.view.fx.decals.count===n.selectedCount,{rings:e.view.fx.decals.count,hudSelection:e.hud.state.selection.count}),await e.nextFrame();let T=b[0],E=b[b.length-1],[D,O]=v(n.rx[T],n.ry[T]+1,n.rz[T]);p(`pointerdown`,D,O),p(`pointerup`,D,O),l(`clickSelectsOne`,n.selectedCount===1&&n.selected[T]===1,n.selectedCount);let[k,A]=v(n.rx[E],n.ry[E]+1,n.rz[E]);p(`pointerdown`,k,A,0,{shift:!0}),p(`pointerup`,k,A,0,{shift:!0}),l(`shiftClickAdds`,n.selectedCount===2&&n.selected[E]===1,n.selectedCount),await h(1),p(`pointerdown`,x-30,S-20),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20);let j=n.selectedCount;m(`Digit1`,{ctrl:!0}),l(`groupAssigned`,n.groupCount[1]===j,n.groupCount[1]),p(`pointerdown`,40,t.height*.45),p(`pointerup`,40,t.height*.45),l(`clickOnGroundDeselects`,n.selectedCount===0,n.selectedCount),m(`Digit1`),l(`groupRecalled`,n.selectedCount===j,n.selectedCount),await h(1);let M=0,N=0;for(let e of b)M+=y.x[e],N+=y.z[e];M/=b.length,N/=b.length;let[P,F]=[t.width*.5,t.height*.3],I=new Float32Array(3);r.pickGround(P,F,t.width,t.height,I,n.hf);let L=n.pendingCommands,R=n.markers.count;p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2),l(`orderQueuedInsideEvent`,n.pendingCommands===L+1,n.pendingCommands),l(`markerPlacedInsideEvent`,n.markers.count===R+1,n.markers.count),e.tick();let z=0;for(let e of b)y.order[e]===J.Move&&z++;l(`orderObeyedOnNextTick`,z===b.length,{moving:z,of:b.length}),l(`destinationMatchesClick`,Math.hypot(y.destX[b[0]]-I[0],y.destZ[b[0]]-I[2])<6,{dest:[y.destX[b[0]],y.destZ[b[0]]],click:[I[0],I[2]]});let B=Math.hypot(M-I[0],N-I[2]);await h(1);for(let e=0;e<6;e++)await h(10);let ee=0,te=0;for(let e of b)ee+=y.x[e],te+=y.z[e];let ne=Math.hypot(ee/b.length-I[0],te/b.length-I[2]);l(`unitsTravelTowardsClick`,ne<B-3,{before:+B.toFixed(2),after:+ne.toFixed(2)}),m(`KeyA`),l(`attackMoveArmed`,o.armed===`attackMove`),e.render(.5),l(`cursorShowsAttack`,e.hud.state.cursor.mode===`attack`||e.hud.state.armed===`attackMove`),p(`pointerdown`,t.width*.42,t.height*.36),p(`pointerup`,t.width*.42,t.height*.36),l(`armedClickDoesNotStartBox`,!o.box.active&&o.armed===null),e.tick();let re=0;for(let e of b)y.order[e]===J.AttackMove&&re++;l(`attackMoveObeyed`,re===b.length,re),l(`selectionKeptAfterOrder`,n.selectedCount===j,n.selectedCount),m(`KeyS`),e.tick();let ie=0;for(let e of b)(y.order[e]===J.None||y.order[e]===J.Stop)&&ie++;l(`stopObeyed`,ie===b.length,ie),m(`KeyH`),e.tick();let V=0;for(let e of b)y.order[e]===J.Hold&&V++;l(`holdObeyed`,V===b.length,V),await h(1);let H=a.hud.layout,U=H.buttons[1],ae=n.pendingCommands;p(`pointerdown`,U.x+U.w/2,U.y+U.h/2),l(`cardPressStartsNoBox`,!o.box.active),p(`pointerup`,U.x+U.w/2,U.y+U.h/2),l(`cardButtonIssuesItsOrder`,n.pendingCommands===ae+1,n.pendingCommands-ae),l(`cardClickKeepsSelection`,n.selectedCount===j,n.selectedCount),e.tick();let oe=H.buttons[3];p(`pointerdown`,oe.x+oe.w/2,oe.y+oe.h/2),p(`pointerup`,oe.x+oe.w/2,oe.y+oe.h/2),l(`cardAttackArmsLikeHotkey`,o.armed===`attackMove`&&n.pendingCommands===0,{armed:o.armed,pending:n.pendingCommands}),m(`Escape`);let se=H.map,ce=new Float32Array(2),le=se.x+se.w*.42,ue=se.y+se.h*.6;gN(H,n.world.size,!0,!0,le,ue,ce);let de=[r.goalX,r.goalZ];p(`pointerdown`,le,ue),p(`pointerup`,le,ue),l(`minimapClickMovesCamera`,Math.hypot(r.goalX-ce[0],r.goalZ-ce[1])<.5,{goal:[r.goalX,r.goalZ],expected:[ce[0],ce[1]]}),l(`minimapClickLeavesBattlefieldAlone`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0),r.lookAt(de[0],de[1],!0),r.update(0,n.hf);let fe=gN(H,n.world.size,!0,!0,se.x+se.w*.3,se.y+se.h*.5,new Float32Array(2)),pe=gN(H,n.world.size,!0,!0,se.x+se.w*.7,se.y+se.h*.5,new Float32Array(2)),me=gN(H,n.world.size,!0,!0,se.x+se.w*.5,se.y+se.h*.3,new Float32Array(2)),he=gN(H,n.world.size,!0,!0,se.x+se.w*.5,se.y+se.h*.7,new Float32Array(2)),ge=Math.cos(r.yaw),_e=Math.sin(r.yaw),ve=e=>-e[0]*ge+e[1]*_e,ye=e=>e[0]*_e+e[1]*ge;l(`minimapOrientationMatchesCamera`,ve(pe)>ve(fe)&&ye(me)>ye(he),{rightDelta:ve(pe)-ve(fe),upDelta:ye(me)-ye(he)}),p(`pointerdown`,le,ue,2),p(`pointerup`,le,ue,2),l(`minimapRightClickOrders`,n.pendingCommands===1,n.pendingCommands),e.tick(),l(`minimapOrderDestination`,Math.hypot(y.destX[b[0]]-ce[0],y.destZ[b[0]]-ce[1])<8,{dest:[y.destX[b[0]],y.destZ[b[0]]],expected:[ce[0],ce[1]]}),m(`KeyS`),e.tick();let be=()=>{let e=1/0,t=1/0,r=-1/0,i=-1/0;for(let a of b){if(n.vis[a]!==p2.Alive)continue;let[o,s]=v(n.rx[a],n.ry[a],n.rz[a]),[,c]=v(n.rx[a],n.ry[a]+fA,n.rz[a]);e=Math.min(e,o),r=Math.max(r,o),t=Math.min(t,c),i=Math.max(i,s)}return[e,t,r,i]},xe=e=>[e.x+e.w/2,e.y+e.h/2],Se=async(t,i,a)=>{await h(1),n.clearSelection();let[s,c,u]=be(),d=[r.goalX,r.goalZ],f=n.pendingCommands,m=o.armed,g=i>(s+u)/2?s-30:u+30;p(`pointerdown`,g,c-20),p(`pointermove`,(g+i)/2,(c+a)/2),p(`pointermove`,i,a);let _=o.box.active;e.render(.5);let v=e.hud.state.dragBox.active;p(`pointerup`,i,a),l(t,_&&v&&!o.box.active&&n.selectedCount>0&&n.pendingCommands===f&&o.armed===m&&r.goalX===d[0]&&r.goalZ===d[1],{dragging:_,hudSawBox:v,boxEnded:!o.box.active,selected:n.selectedCount,newCommands:n.pendingCommands-f,cameraMoved:r.goalX!==d[0]||r.goalZ!==d[1]}),await e.nextFrame()};await Se(`boxReleasedOverCommandCard`,...xe(H.buttons[1])),await Se(`boxReleasedOverMinimap`,...xe(H.map)),m(`Digit1`),e.render(.5),await Se(`boxReleasedOverSelectionPanel`,...xe(H.selection)),m(`Digit1`),e.render(.5),await e.nextFrame();let Ce=n.pendingCommands;p(`pointermove`,H.tile0.x+H.tile0.w/2,H.tile0.y+H.tile0.h/2),p(`pointerdown`,H.tile0.x+H.tile0.w/2,H.tile0.y+H.tile0.h/2),p(`pointerup`,H.tile0.x+H.tile0.w/2,H.tile0.y+H.tile0.h/2),l(`tileClickSelectsThatUnit`,n.selectedCount===1&&!o.box.active&&n.pendingCommands===Ce,n.selectedCount),e.render(.5),await e.nextFrame();let we=-1;for(let e=H.group0.x;e<H.group0.x+H.groupStep*10&&we<0;e+=4)a.hud.hitTest(e,H.group0.y+H.group0.h/2)===`groups`&&(we=e+6);p(`pointermove`,we,H.group0.y+H.group0.h/2),p(`pointerdown`,we,H.group0.y+H.group0.h/2),p(`pointerup`,we,H.group0.y+H.group0.h/2),l(`groupTabRecallsGroup`,we>=0&&n.selectedCount===j&&!o.box.active,{tabX:we,selected:n.selectedCount}),m(`KeyS`),e.tick(),await h(2);let Te=n.idleCount(0);n.clearSelection(),p(`pointermove`,...xe(H.idle)),p(`pointerdown`,...xe(H.idle)),p(`pointerup`,...xe(H.idle)),l(`idleChipSelectsIdle`,Te>0&&n.selectedCount===Te&&!o.box.active,{idle:Te,selected:n.selectedCount}),m(`Digit1`);let Ee=[se.x+se.w*.4,se.y+se.h*.55],et=[se.x+se.w*.55,se.y+se.h*.45],tt=gN(H,n.world.size,!0,!0,et[0],et[1],new Float32Array(2)),nt=[r.goalX,r.goalZ];p(`pointerdown`,Ee[0],Ee[1]),p(`pointermove`,(Ee[0]+et[0])/2,(Ee[1]+et[1])/2),p(`pointermove`,et[0],et[1]);let rt=o.box.active;l(`minimapDragPansCamera`,Math.hypot(r.goalX-tt[0],r.goalZ-tt[1])<.5&&!rt,{goal:[r.goalX,r.goalZ],expected:[tt[0],tt[1]]}),p(`pointermove`,t.width*.5,t.height*.4),p(`pointerup`,t.width*.5,t.height*.4),l(`minimapDragNeverBoxSelects`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0,{selected:n.selectedCount,pending:n.pendingCommands}),r.lookAt(nt[0],nt[1],!0),r.update(0,n.hf),await h(1),m(`Digit1`),p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2);for(let e=0;e<20;e++)await h(1);return s.failed=c,s.passed=c.length===0,s}var rI=t,iI=new URLSearchParams(location.search),aI=(e,t)=>iI.has(e)&&Number.isFinite(Number(iI.get(e)))?Number(iI.get(e)):t,oI=()=>new Promise(e=>requestAnimationFrame(e));function sI(e,t,n,r){let i=()=>({world:Promise.resolve(Tn(e)),material:Promise.resolve(null),vegetation:Promise.resolve(null),decor:Promise.resolve(null)});if(iI.get(`worker`)===`0`||typeof Worker>`u`)return i();let a;try{a=new Worker(new URL(new URL(`worldWorker-0FVbVDUv.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return i()}let o,s,c,l,u=!1,d=new Promise(e=>{o=e}),f=new Promise(e=>{s=e}),p=new Promise(e=>{c=e}),m=new Promise(e=>{l=e});return a.onmessage=e=>{let t=e.data;t.world&&(u=!0,o(t.world)),t.material!==void 0&&s(t.material),t.vegetation!==void 0&&c(t.vegetation),t.decor!==void 0&&(a.terminate(),l(t.decor))},a.onerror=()=>{try{a.terminate()}catch{}u||o(Tn(e)),s(null),c(null),l(null)},a.postMessage({seed:e,material:t,vegetation:t&&n,decor:t&&r}),{world:d,material:f,vegetation:p,decor:m}}function cI(e){let t=[],n=[],r=!0,i=performance.now(),a=e(),o=0,s=``,c=()=>{let n=performance.now(),c=n-i;i=n,c>o&&(o=c,s=a),c>50&&t.push({stage:a,ms:Math.round(c)}),a=e(),r&&l.port2.postMessage(0)},l=new MessageChannel;l.port1.onmessage=c,l.port2.postMessage(0);let u=performance.now(),d=e(),f=0,p=``,m=()=>{let t=performance.now(),i=t-u;u=t,i>f&&(f=i,p=d),i>50&&n.push({stage:d,ms:Math.round(i)}),d=e(),r&&requestAnimationFrame(m)};return requestAnimationFrame(m),{stop:()=>(r=!1,l.port1.onmessage=null,{longestMainThreadBlockMs:Math.round(o),longestMainThreadBlockStage:s,mainThreadBlocksOver50Ms:t,longestFrameGapMs:Math.round(f),longestFrameGapStage:p,frameGapsOver50Ms:n})}}async function lI(e){let t=vy({map:{size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},seed:99,maxUnits:128}),n=e.starts[0],r=e.starts[1],i=[],a=[];for(let e=0;e<24;e++){let o=e%6*1.5-4,s=Math.floor(e/6)*1.5+8,c=t.spawn(v0.Rush,0,n.x+o,n.z+s),l=t.spawn(v0.Rush,1,r.x-o,r.z-s);c>=0&&i.push(c),l>=0&&a.push(l)}t.step([{type:J.AttackMove,units:i,x:r.x,z:r.z},{type:J.Move,units:a,x:n.x,z:n.z}]);for(let e=0;e<4;e++){for(let e=0;e<90;e++)t.step();await oI()}}var uI=function(e=document.body){let t=document.createElement(`style`);t.textContent=oF,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`sb-load`;let r=document.createElement(`div`);r.className=`sb-stack`;let i=document.createElement(`canvas`),a=1240;i.width=a,i.height=420;let o=document.createElement(`div`);o.className=`sb-track`;let s=document.createElement(`div`);s.className=`sb-fill`;let c=document.createElement(`div`);c.className=`sb-sheen`,o.append(s,c),r.append(i,o),n.append(r),e.appendChild(n);let l=i.getContext(`2d`),u=(e,t)=>{l.clearRect(0,0,a,420),hM(l,lj,a/2-78,6,156),il(l,wl,`SUNBREAK`,a/2,286,{size:92,fill:$.ivory,tracking:150,align:`center`}),il(l,eu,e,a/2,366,{size:22,fill:t,tracking:260,align:`center`})};return u(``,$.muted),{stage(e,t){s.style.transform=`scaleX(${Math.min(1,Math.max(0,e)).toFixed(3)})`,u(t,$.muted)},done(){n.classList.add(`sb-done`),setTimeout(()=>{n.remove(),t.remove()},520)},fail(e){n.classList.add(`sb-fail`),u(e.toUpperCase().slice(0,64),$.danger)}}}();(async function(e){let t=document.getElementById(`game`),n=document.getElementById(`hud`),r=()=>[Math.max(1,Math.round(innerWidth*devicePixelRatio)),Math.max(1,Math.round(innerHeight*devicePixelRatio))];[t.width,t.height]=r();let i=``,a=(t,n)=>{i=n,e.stage(t,n)};if(a(.06,`SURVEYING THE VALLEY`),await oI(),iI.get(`loading`)===`hold`){e.stage(.42,`SURVEYING THE VALLEY`),window.__ready=!0;return}let o=performance.now(),s=cI(()=>i),c=iI.get(`veg`)!==`0`,l=iI.get(`city`)!==`0`,u=sI(aI(`seed`,7),iI.get(`prep`)!==`main`,c,l&&iI.get(`cityprep`)!==`main`),[d,f]=await Promise.all([ut(t),yk()]);a(.2,`SURVEYING THE VALLEY`);let p=await u.world,m=performance.now()-o;a(.42,`MUSTERING`),await oI();let h=new h2(p,512);await lI(p),a(.56,`LAYING GROUND`),await oI();let g=await u.material,_=performance.now()-o;await oI();let v=performance.now(),y=xr(p,h.conversion,g?{data:g}:{}),b=0;d.setTerrain(p.height,{wgsl:e=>y.wgsl(e),createBindGroupLayout:e=>y.createBindGroupLayout(e),createBindGroup:(e,t)=>{let n=performance.now(),r=y.createBindGroup(e,t);return b=performance.now()-n,r}});let x=performance.now()-v;a(.78,`GROWING THE MEADOW`),await oI();let S=c?await u.vegetation:null;await oI();let C=c?gs(d,p,h.conversion,S?{data:S}:{}):null;C&&d.addHooks(C.hooks),a(.84,`RAISING THE DISTRICT`),await oI();let w=l?await u.decor:null;await oI();let T=l?rm(d,p,h.conversion,w?{data:w}:{}):null;T&&d.addHooks(T.hooks);let E=[];if(T)for(let e=0;e<T.towers.length;e+=4)E.push({x:T.towers[e],z:T.towers[e+1],radius:T.towers[e+2],height:T.towers[e+3]});let D=iI.get(`holo`)===`0`?null:y_(d,p,h.conversion,{obstacles:E});D&&d.addHooks(D.hooks),h.onConversion=e=>{y.setConversion(e),C?.setConversion(e),T?.setConversion(e),D?.setConversion(e)},a(.9,`RAISING BANNERS`);let O={};await oI();let k=new e2;k.bound=p.size*.5-12;let A=performance.now(),j=new _A(d,h,k,f);O.view=Math.round(performance.now()-A),A=performance.now();let M=new TA(t,k,h),N=new aF(p);O.minimap=Math.round(performance.now()-A),A=performance.now();let P={active:!1},F=new xP(n,t,h,k,j,M,N,{dev:iI.get(`dev`)===`1`}),I=iI.get(`hud`)!==`0`;F.visible=I,j.groundMarkers=!I;let L=()=>{let[e,n]=r();(t.width!==e||t.height!==n)&&d.resize(e,n),F.resize(e,n),k.aspect=e/n};addEventListener(`resize`,L),L(),O.hud=Math.round(performance.now()-A),A=performance.now(),F.prewarm(),O.hudPrewarm=Math.round(performance.now()-A),await oI();let R=iI.get(`preset`)===`dusk`?rt.dusk:rt.goldenHour,z,B=0,ee=new oA,te=new Float32Array(3),ne={frameMs:0,cpuMs:0,gpuMs:0},re={ticks:0,shots:0,maxPerTick:0},ie={time:0,dt:0,camera:j.camera,lighting:R,flatteners:j.flatteners,flattenerCount:0,wetness:0},V={time:0,dt:0,camera:j.camera,wetness:0,glow:1},H={time:0,camera:j.camera,lighting:R,wetness:0,clearCount:0};function U(e){R=e?rt.dusk:rt.goldenHour,y.params.wetness=e?1:.3,y.params.glow=e?1.2:1}U(iI.get(`preset`)===`dusk`);let ae=T?[...T.blockers]:[];if(T)for(let e of T.layout.furniture)e.kind===cf.Bollard&&ae.push(e.x,e.z,.15);function oe(e,t,n=0){let r=rt.goldenHour.sunDirection,i=Math.hypot(r[0],r[2])||1,a=e===`cityRising`;a&&T?.reset(),z=eI(h,e,{units:Math.max(2,Math.min(250,t)),enemyAdvance:iI.get(`enemy`)!==`hold`,sun:[r[0]/i,r[2]/i],towers:T?.layout.towers,blockers:ae,onPlazaStep:a&&T?()=>T.advance(rI):void 0,trimPreroll:n}),e===`city`&&T?.settle(),B=0,re.ticks=0,re.shots=0,re.maxPerTick=0,ee.reset(),j.restart(),F.restart()}function se(e,t,n=null){k.pose=n?{pitch:n.pitch*Math.PI/180,height:n.height}:null,k.goalYaw=t.yaw,k.lookAt(t.focusX,t.focusZ),e===`command`&&t.wide&&(k.lookAt(t.wide.x,t.wide.z),k.goalYaw=t.wide.yaw),t.follow>=0&&tI(h,t.follow,te)&&k.lookAt(te[0],te[2]);let r=t.heroSlot;if(n&&(r<0||h.vis[r]!==p2.Alive)){let e=1/0;for(let n=0;n<h.vis.length;n++)if(h.vis[n]===p2.Alive){let i=Math.hypot(h.view.x[n]-t.focusX,h.view.z[n]-t.focusZ);i<e&&(e=i,r=n)}}if(e===`macro`&&r>=0&&h.vis[r]===p2.Alive){let e=h.view,i=r;k.lookAt(e.x[i],e.z[i]),k.goalYaw=Math.atan2(e.dirX[i],e.dirZ[i])+Math.PI+(n?n.turn*Math.PI/180:t.macroTurn??.62)}k.setPreset(e),n&&(k.goalDist=n.dist),k.snap(),k.update(10,p.height),k.update(0,p.height)}function ce(){for(;B<z.script.length&&z.script[B].tick<=h.sim.tick;)z.script[B++].run(h);h.step();let e=h.shotsThisTick;e>0&&(re.ticks++,re.shots+=e,e>re.maxPerTick&&(re.maxPerTick=e))}function le(e,t){C&&(ie.time=t,ie.dt=e,ie.lighting=R,ie.flattenerCount=j.flattenerCount,ie.wetness=y.params.wetness,j.syncCamera(),C.update(ie))}let ue=0,de=new Float32Array(96),fe=new Map,pe=new Float32Array(96);function me(){let e=h.view,t=h.vis;fe.clear();let n=0;for(let r=0;r<t.length;r++){if(t[r]!==p2.Alive)continue;let i=Math.floor(e.x[r]/10)*4096+Math.floor(e.z[r]/10),a=fe.get(i);if(a===void 0){if(n>=32)continue;a=n++,fe.set(i,a),pe[a*3]=0,pe[a*3+1]=0,pe[a*3+2]=0}pe[a*3]+=e.x[r],pe[a*3+1]+=e.z[r],pe[a*3+2]+=1}for(let e=0;e<n;e++){let t=pe[e*3+2];de[e*3]=pe[e*3]/t,de[e*3+1]=pe[e*3+1]/t,de[e*3+2]=10}return n}function he(e,t){(T||D)&&(j.syncCamera(),j.lights.count=ue,T&&(V.time=t,V.dt=e,V.wetness=y.params.wetness,V.glow=y.params.glow,T.update(V),T.writeLights(j.lights,k.eye,48)),D&&(H.time=t,H.lighting=R,H.wetness=y.params.wetness,H.clear=de,H.clearCount=me(),D.update(H),D.writeLights(j.lights)))}let ge=e=>{let t=0;if(T)for(let n=0;n<T.stats.towers;n++)e(T.progress[n])&&t++;return t},_e=[0,0,0],ve=new Float32Array(3),ye=new Float32Array(3);function be(e,n,r,i,a){if(!D)return 0;he(0,e*rI);let o=t.width,s=t.height;_e[0]=n,_e[1]=h.groundY(n,r)+1,_e[2]=r,k.project(_e,o,s,ye);for(let t=0;t<i;t+=5){let n=cA(e+t-1,.5),r=!a,i=!1;for(let e of D.koi){let t=0;for(let r of[.05,.3,.55,.8,1.05])ah(e,Tm(e,n)-r*e.length,_e),k.project(_e,o,s,ve)&&(Math.hypot(ve[0]-ye[0],ve[1]-ye[1])<s*.27&&(i=!0),ve[0]>o*.06&&ve[0]<o*.94&&ve[1]>s*.05&&ve[1]<s*.95&&t++);t>=3&&(r=!0)}if(r&&!i)return t}return 0}function xe(e,n,r){let i=t.width,a=t.height,o=Math.max(0,cA(h.sim.tick,n));h.renderT=o,k.update(e,p.height),M.hover(P.active||F.overInterface()),j.update(e,n,o,i,a),ue=j.lights.count;let s=y.params;s.pixelAngle=2*Math.tan(k.fovY*.5)/a;let c=s.eye??=[0,0,0];c[0]=k.eye[0],c[1]=k.eye[1],c[2]=k.eye[2],y.update(d.device),le(e,o),he(e,o),j.draw(R,o,r),F.frame(e,ne.frameMs,ne.gpuMs)}let Se={width:t.width,height:t.height,unitModel:f.source,unitParts:f.parts.map(e=>e.name),bones:j.units.boneCount,load:{worldMs:+m.toFixed(0),materialDataReadyMs:+_.toFixed(0),materialDataOn:g?`worker`:`main thread`,terrainMaterialMs:+x.toFixed(0),terrainTextureUploadMs:+b.toFixed(0),detailTexturesMs:+y.detailMs.toFixed(0),vegetationBuildMs:C?+C.stats.buildMs.toFixed(0):0,vegetationDataOn:S?`worker`:`main thread`,decorBuildMs:T?+T.stats.buildMs.toFixed(0):0,decorDataOn:T?w?`worker`:`main thread`:`off`,decorDataMs:w?+w.ms.total.toFixed(0):T?+T.stats.prepareDataMs.toFixed(0):0,holoBuildMs:D?+D.stats.buildMs.toFixed(0):0,lastStageMs:O},shots:{}};window.__metrics=Se;let Ce=0,we=!0;window.__shot=async e=>{let r=++Ce;if(we=!1,P.active=!0,e.split(`-`)[0]===`input`){for(oe(`seam`,aI(`units`,48)),U(!1),F.visible=!0,j.groundMarkers=!1,se(`tactical`,z);h.sim.tick<z.ticks;)ce(),h.renderT=h.sim.tick*rI,j.update(rI,1,h.renderT,t.width,t.height);F.restart(),Se.input=await nI({canvas:t,hudCanvas:n,game:h,cam:k,controls:M,hud:F,view:j,tick:ce,render:e=>xe(rI,e,!1),nextFrame:oI});return}let i=cF(e,aI(`units`,48));if(!i)throw Error(`unknown shot "${e}"`);oe(i.scenario,i.units),i.ticks>=0&&(z.ticks=i.ticks,z.volley=!1),U(i.dusk),F.visible=i.hud,j.groundMarkers=!i.hud,se(i.zoom,z,i.closeUp);let a=t.width,o=t.height,s=i.scenario===`cityRising`,c=()=>{for(;h.sim.tick<Math.max(0,z.ticks-72);)ce(),h.renderT=h.sim.tick*rI,j.update(rI,1,h.renderT,a,o),s&&T?.advance(rI)};if(c(),s||i.scenario===`city`){if(i.zoom!==`macro`&&i.ticks<0){let e=be(z.ticks,z.focusX,z.focusZ,s?600:1500,!s);s&&e>0&&(oe(i.scenario,i.units,e),se(i.zoom,z,i.closeUp)),z.ticks+=e;for(let t=B;t<z.script.length;t++)z.script[t].tick+=e;c()}s||T?.settle()}i.hud&&F.restart();let l={},u=0,f=d.stats.gpuSerial,p=0,m=0,g=0,_=0,v=0,b=0,x=0,S=0,w=0,E=0;for(let e=0;e<72||z.volley&&e<222&&h.tracers.inFlight<4;e++){if(r!==Ce)return;let t=performance.now();ce(),z.follow>=0&&i.zoom!==`macro`&&tI(h,z.follow,te)?(k.lookAt(te[0],te[2]),k.snap()):i.zoom===`macro`&&se(`macro`,z,i.closeUp),xe(rI,.5,e===0);let n=performance.now();if(w=await oI(),e===12&&(E=w),e<12)f=d.stats.gpuSerial;else if(S++,p+=n-t,m+=h.simMs,g+=j.animMs,_+=d.stats.cpuMs,v+=C?C.stats.cpuMs:0,h.simMs>b&&(b=h.simMs),n-t>x&&(x=n-t),d.stats.gpuSerial!==f){f=d.stats.gpuSerial,u++;for(let e in d.stats.gpuMs)l[e]=(l[e]??0)+d.stats.gpuMs[e]}}let O=v/Math.max(1,S),A={},N=0;for(let e in l)A[e]=+(l[e]/u).toFixed(3),N+=l[e]/u;Se.shots[e]={rafIntervalMs:+((w-E)/Math.max(1,S-1)).toFixed(3),cpuFrameMs:+(p/S).toFixed(3),cpuFrameMaxMs:+x.toFixed(3),simTickMs:+(m/S).toFixed(3),simTickMaxMs:+b.toFixed(3),animMs:+(g/S).toFixed(3),renderCpuMs:+(_/S).toFixed(3),hudMs:F.visible?+F.hud.stats.cpuMs.toFixed(3):0,gpuPassMs:A,gpuTotalMs:+N.toFixed(3),gpuSamples:u,units:h.view.unitCount,drawn:j.drawn,posed:j.posed,alive:[h.aliveOf(0),h.aliveOf(1)],drawCalls:d.stats.drawCalls,triangles:d.stats.triangles,visibleInstances:d.stats.visibleInstances,tick:h.sim.tick,simHash:h.sim.hash(),poseHash:j.poseHash(),fire:{ticksWithShots:re.ticks,shots:re.shots,maxShotsInOneTick:re.maxPerTick,tracersInFlight:h.tracers.inFlight},grassFlatteners:j.flattenerCount,pointLights:j.lights.count,tracerLights:ue,scene:{focusX:+z.focusX.toFixed(1),focusZ:+z.focusZ.toFixed(1),yawDeg:Math.round(z.yaw*180/Math.PI),eye:[...k.eye].map(e=>+e.toFixed(1))},city:T?{towersBuilt:ge(e=>e>=1),towersRising:ge(e=>e>0&&e<1),towers:T.stats.towers,furniture:T.stats.furniture,spans:T.stats.spans,built:T.stats.built,building:T.stats.building,visible:T.stats.visible,shadowCasters:T.stats.shadowCasters,triangles:T.stats.triangles,shadowTriangles:T.stats.shadowTriangles,drawCalls:T.stats.drawCalls,cpuMs:+T.stats.cpuMs.toFixed(3),prepareMs:+T.stats.prepareMs.toFixed(3)}:null,holo:D?{koi:D.stats.koi,koiPlanned:D.stats.koiPlanned,signs:D.stats.signs,signSites:D.stats.signSites,cpuMs:+D.stats.cpuMs.toFixed(3)}:null,vegetation:C?{cpuMs:+O.toFixed(3),grassComputeGpuMs:+C.stats.grassComputeMs.toFixed(3),grassCandidates:C.stats.grassCandidates,staticVisible:C.stats.staticVisible,staticTriangles:C.stats.staticTriangles,staticDrawCalls:C.stats.staticDrawCalls}:null};for(let e=0;e<i.rest;e++){if(r!==Ce)return;j.hold(),y.update(d.device),le(0,h.renderT),he(0,h.renderT),j.draw(R,h.renderT,!1),await oI()}await d.device.queue.onSubmittedWorkDone(),await oI()};let Te=iI.get(`scenario`),Ee=Te&&sF.includes(Te)?Te:`skirmish`;if(oe(Ee,aI(`units`,Ee===`stress`?250:48)),se(Ee===`stress`?`command`:`tactical`,z),Ee===`city`)for(let e=0;e<z.ticks;e++)ce();for(let e=0;e<6;e++)xe(rI,0,e===0),await oI();await d.device.queue.onSubmittedWorkDone(),Object.assign(Se.load,s.stop(),{totalMs:Math.round(performance.now()-o),hudSlowestFrameMs:+F.hud.stats.maxMs.toFixed(2)}),e.stage(1,``),e.done(),window.__ready=!0;let et=performance.now(),tt=d.stats.gpuSerial,nt=e=>{if(!we)return;let t=Math.min(.25,Math.max(0,(e-et)/1e3));ne.frameMs+=(e-et-ne.frameMs)*.1,et=e,M.input.update(t,document.hasFocus());let n=ee.advance(t);for(let e=0;e<n;e++)ce();z.follow===2&&h.sim.tick<z.ticks&&tI(h,2,te)&&k.lookAt(te[0],te[2]),xe(t,ee.alpha,!1),d.stats.gpuSerial!==tt&&(tt=d.stats.gpuSerial,ne.gpuMs+=(d.stats.gpuTotalMs-ne.gpuMs)*.2),requestAnimationFrame(nt)};addEventListener(`keydown`,e=>{e.code===`F9`?(F.state.dev.visible=!F.state.dev.visible,e.preventDefault()):e.code===`F10`?(F.visible=!F.visible,j.groundMarkers=!F.visible,e.preventDefault()):e.code===`F6`&&(U(R!==rt.dusk),e.preventDefault())}),requestAnimationFrame(nt)})(uI).catch(e=>{console.error(e),uI.fail(e instanceof Error?e.message:String(e))});