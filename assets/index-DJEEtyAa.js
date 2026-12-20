(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={Generic:0,ArmorPlate:1,Cloth:2,Metal:3,Emissive:4,Glass:5,Rubber:6,Skin:7,Hair:8};function t(e,t,n){let r=e.res-1,i=(t/e.size+.5)*r,a=(n/e.size+.5)*r;i=i<0?0:i>r?r:i,a=a<0?0:a>r?r:a;let o=Math.floor(i),s=Math.floor(a);o>=r&&(o=r-1),s>=r&&(s=r-1);let c=i-o,l=a-s,u=s*e.res+o,d=e.heights[u],f=e.heights[u+1],p=e.heights[u+e.res],m=e.heights[u+e.res+1];return(d+(f-d)*c)*(1-l)+(p+(m-p)*c)*l}var n=1/60,r=[[.02,.5,.44],[.85,.1,.12]],i={create:(e=0,t=0,n=0)=>new Float32Array([e,t,n]),set(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e},copy(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e},add(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e[2]=t[2]+n[2],e},sub(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e},scale(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e},addScaled(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e},dot:(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],cross(e,t,n){let r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e},len:e=>Math.hypot(e[0],e[1],e[2]),dist:(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),normalize(e,t){let n=Math.hypot(t[0],t[1],t[2]);if(n>1e-12){let r=1/n;e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r}else e[0]=0,e[1]=0,e[2]=0;return e},lerp(e,t,n,r){return e[0]=t[0]+(n[0]-t[0])*r,e[1]=t[1]+(n[1]-t[1])*r,e[2]=t[2]+(n[2]-t[2])*r,e}},a={create:()=>new Float32Array([0,0,0,1]),identity(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e},copy(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e},fromAxisAngle(e,t,n){let r=n*.5,i=Math.sin(r);return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=Math.cos(r),e},fromYaw(e,t){let n=t*.5;return e[0]=0,e[1]=Math.sin(n),e[2]=0,e[3]=Math.cos(n),e},fromYawPitchRoll(e,t,n,r){let i=Math.cos(t*.5),a=Math.sin(t*.5),o=Math.cos(n*.5),s=Math.sin(n*.5),c=Math.cos(r*.5),l=Math.sin(r*.5);return e[0]=i*s*c+a*o*l,e[1]=a*o*c-i*s*l,e[2]=i*o*l-a*s*c,e[3]=i*o*c+a*s*l,e},mul(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3],s=n[0],c=n[1],l=n[2],u=n[3];return e[0]=o*s+r*u+i*l-a*c,e[1]=o*c-r*l+i*u+a*s,e[2]=o*l+r*c-i*s+a*u,e[3]=o*u-r*s-i*c-a*l,e},conjugate(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e},normalize(e,t){let n=Math.hypot(t[0],t[1],t[2],t[3]);if(n>1e-12){let r=1/n;e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r}else e[0]=0,e[1]=0,e[2]=0,e[3]=1;return e},rotate(e,t,n){let r=n[0],i=n[1],a=n[2],o=t[0],s=t[1],c=t[2],l=t[3],u=2*(s*a-c*i),d=2*(c*r-o*a),f=2*(o*i-s*r);return e[0]=r+l*u+(s*f-c*d),e[1]=i+l*d+(c*u-o*f),e[2]=a+l*f+(o*d-s*u),e},fromTo(e,t,n){let r=t[0]*n[0]+t[1]*n[1]+t[2]*n[2];if(r<-.999999){let n=0,r=-t[2],i=t[1];Math.abs(t[0])<.9?(n=0,r=-t[2],i=t[1]):(n=-t[1],r=t[0],i=0);let a=Math.hypot(n,r,i)||1;return e[0]=n/a,e[1]=r/a,e[2]=i/a,e[3]=0,e}return e[0]=t[1]*n[2]-t[2]*n[1],e[1]=t[2]*n[0]-t[0]*n[2],e[2]=t[0]*n[1]-t[1]*n[0],e[3]=1+r,a.normalize(e,e)},slerp(e,t,n,r){let i=n[0],o=n[1],s=n[2],c=n[3],l=t[0]*i+t[1]*o+t[2]*s+t[3]*c,u,d;if(l<0&&(l=-l,i=-i,o=-o,s=-s,c=-c),l>.9995)u=1-r,d=r;else{let e=Math.acos(l),t=Math.sin(e);u=Math.sin((1-r)*e)/t,d=Math.sin(r*e)/t}return e[0]=t[0]*u+i*d,e[1]=t[1]*u+o*d,e[2]=t[2]*u+s*d,e[3]=t[3]*u+c*d,a.normalize(e,e)}},o={create:()=>{let e=new Float32Array(16);return e[0]=e[5]=e[10]=e[15]=1,e},identity(e){for(let t=0;t<16;t++)e[t]=0;return e[0]=e[5]=e[10]=e[15]=1,e},copy(e,t){for(let n=0;n<16;n++)e[n]=t[n];return e},mul(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15];for(let t=0;t<4;t++){let y=n[t*4],b=n[t*4+1],x=n[t*4+2],S=n[t*4+3];e[t*4]=r*y+s*b+d*x+h*S,e[t*4+1]=i*y+c*b+f*x+g*S,e[t*4+2]=a*y+l*b+p*x+_*S,e[t*4+3]=o*y+u*b+m*x+v*S}return e},fromRT(e,t,n,r=1){let i=t[0],a=t[1],o=t[2],s=t[3],c=i*i,l=a*a,u=o*o,d=i*a,f=i*o,p=a*o,m=s*i,h=s*a,g=s*o;return e[0]=(1-2*(l+u))*r,e[1]=2*(d+g)*r,e[2]=2*(f-h)*r,e[3]=0,e[4]=2*(d-g)*r,e[5]=(1-2*(c+u))*r,e[6]=2*(p+m)*r,e[7]=0,e[8]=2*(f+h)*r,e[9]=2*(p-m)*r,e[10]=(1-2*(c+l))*r,e[11]=0,e[12]=n[0],e[13]=n[1],e[14]=n[2],e[15]=1,e},perspective(e,t,n,r,i){let a=1/Math.tan(t*.5);for(let t=0;t<16;t++)e[t]=0;return e[0]=a/n,e[5]=a,e[10]=i/(r-i),e[11]=-1,e[14]=r*i/(r-i),e},perspectiveReverseZ(e,t,n,r){let i=1/Math.tan(t*.5);for(let t=0;t<16;t++)e[t]=0;return e[0]=i/n,e[5]=i,e[10]=0,e[11]=-1,e[14]=r,e},ortho(e,t,n,r,i,a,o){for(let t=0;t<16;t++)e[t]=0;return e[0]=2/(n-t),e[5]=2/(i-r),e[10]=1/(a-o),e[12]=(t+n)/(t-n),e[13]=(r+i)/(r-i),e[14]=a/(a-o),e[15]=1,e},lookAt(e,t,n,r){let i=t[0]-n[0],a=t[1]-n[1],o=t[2]-n[2],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=r[1]*o-r[2]*a,l=r[2]*i-r[0]*o,u=r[0]*a-r[1]*i;s=Math.hypot(c,l,u)||1,c/=s,l/=s,u/=s;let d=a*u-o*l,f=o*c-i*u,p=i*l-a*c;return e[0]=c,e[1]=d,e[2]=i,e[3]=0,e[4]=l,e[5]=f,e[6]=a,e[7]=0,e[8]=u,e[9]=p,e[10]=o,e[11]=0,e[12]=-(c*t[0]+l*t[1]+u*t[2]),e[13]=-(d*t[0]+f*t[1]+p*t[2]),e[14]=-(i*t[0]+a*t[1]+o*t[2]),e[15]=1,e},invert(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n*c-r*s,b=n*l-i*s,x=n*u-a*s,S=r*l-i*c,C=r*u-a*c,w=i*u-a*l,T=d*g-f*h,E=d*_-p*h,D=d*v-m*h,O=f*_-p*g,k=f*v-m*g,A=p*v-m*_,j=y*A-b*k+x*O+S*D-C*E+w*T;return Math.abs(j)<1e-20?o.identity(e):(j=1/j,e[0]=(c*A-l*k+u*O)*j,e[1]=(i*k-r*A-a*O)*j,e[2]=(g*w-_*C+v*S)*j,e[3]=(p*C-f*w-m*S)*j,e[4]=(l*D-s*A-u*E)*j,e[5]=(n*A-i*D+a*E)*j,e[6]=(_*x-h*w-v*b)*j,e[7]=(d*w-p*x+m*b)*j,e[8]=(s*k-c*D+u*T)*j,e[9]=(r*D-n*k-a*T)*j,e[10]=(h*C-g*x+v*y)*j,e[11]=(f*x-d*C-m*y)*j,e[12]=(c*E-s*O-l*T)*j,e[13]=(n*O-r*E+i*T)*j,e[14]=(g*b-h*S-_*y)*j,e[15]=(d*S-f*b+p*y)*j,e)},transformPoint(e,t,n){let r=n[0],i=n[1],a=n[2],o=t[3]*r+t[7]*i+t[11]*a+t[15]||1;return e[0]=(t[0]*r+t[4]*i+t[8]*a+t[12])/o,e[1]=(t[1]*r+t[5]*i+t[9]*a+t[13])/o,e[2]=(t[2]*r+t[6]*i+t[10]*a+t[14])/o,e},transformDir(e,t,n){let r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r+t[4]*i+t[8]*a,e[1]=t[1]*r+t[5]*i+t[9]*a,e[2]=t[2]*r+t[6]*i+t[10]*a,e}},s=(e,t,n)=>e<t?t:e>n?n:e,c=e=>e<0?0:e>1?1:e,l=(e,t,n)=>e+(t-e)*n,u=(e,t,n)=>{let r=c((n-e)/(t-e));return r*r*(3-2*r)};function d(e,t,n,r,i,a,o=1,s=1){return e.createTexture({label:t,size:[Math.max(1,n),Math.max(1,r),s],format:i,usage:a,mipLevelCount:o})}var f=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;function p(e,t,n,r,i=`fs`,a){let o=e.createShaderModule({label:t,code:n});return e.createRenderPipeline({label:t,layout:`auto`,vertex:{module:o,entryPoint:`vsFull`},fragment:{module:o,entryPoint:i,targets:r},primitive:{topology:`triangle-list`},depthStencil:a})}function m(e,t,n,r){return e.createBindGroup({label:r,layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))})}var h=class{enabled;ms={};totalMs=0;serial=0;device;querySet=null;resolveBuf=null;free=[];names=[];used=0;max;descs=[];constructor(e,t=48){if(this.device=e,this.max=t,this.enabled=e.features.has(`timestamp-query`),this.enabled){this.querySet=e.createQuerySet({type:`timestamp`,count:t*2}),this.resolveBuf=e.createBuffer({size:t*16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC});for(let e=0;e<t;e++)this.descs.push({querySet:this.querySet,beginningOfPassWriteIndex:e*2,endOfPassWriteIndex:e*2+1})}}beginFrame(){this.used=0}pass(e){if(!(!this.enabled||this.used>=this.max))return this.names[this.used]=e,this.descs[this.used++]}resolve(e){if(!this.enabled||this.used===0)return null;let t=this.used,n=this.free.pop();if(!n){if(this.pending>=6)return null;n=this.device.createBuffer({size:this.max*16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}e.resolveQuerySet(this.querySet,0,t*2,this.resolveBuf,0),e.copyBufferToBuffer(this.resolveBuf,0,n,0,t*16);let r=this.names.slice(0,t),i=n;return()=>{this.pending++,i.mapAsync(GPUMapMode.READ,0,t*16).then(()=>{let e=new BigInt64Array(i.getMappedRange(0,t*16));for(let e in this.ms)this.ms[e]=0;let n=0;for(let i=0;i<t;i++){let t=Number(e[i*2+1]-e[i*2])*1e-6;t<0||t>1e3||(this.ms[r[i]]=(this.ms[r[i]]??0)+t,n+=t)}this.totalMs=n,this.serial++,i.unmap(),this.free.push(i),this.pending--}).catch(()=>{this.pending--})}}pending=0},g=`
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
`,_=e=>`${g}
@group(${e}) @binding(0) var<uniform> frame: Frame;
`,v=`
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
`,y=`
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
`,b=`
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
`,x=`
struct FsIn { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn vsFull(@builtin(vertex_index) i: u32) -> FsIn {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return FsIn(vec4f(p * 2.0 - 1.0, 0.0, 1.0), vec2f(p.x, 1.0 - p.y));
}
`,S=`
fn worldFromDepth(uv: vec2f, depth: f32) -> vec3f {
  let ndc = vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, depth, 1.0);
  let w = frame.invViewProj * ndc;
  return w.xyz / w.w;
}
`,C=`
const MAT_GENERIC = 0u; const MAT_ARMOR = 1u; const MAT_CLOTH = 2u; const MAT_METAL = 3u; const MAT_EMISSIVE = 4u;
const MAT_GLASS = 5u; const MAT_RUBBER = 6u; const MAT_SKIN = 7u; const MAT_HAIR = 8u; const MAT_TERRAIN = 32u;
`,w=`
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
  let matId = u32(gm.r * 255.0);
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
`,T=`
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
`,E=`
${v}
${y}
${T}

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
`,D=`
${T}
@group(0) @binding(0) var src: texture_cube<f32>;
@group(0) @binding(1) var samp: sampler;
@fragment fn fs(i: FaceOut) -> @location(0) vec4f {
  return textureSampleLevel(src, samp, normalize(faceDir(i.inst, i.uv)), 0.0);
}
`,O=`
${v}
${T}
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
`,k=`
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
`,A=`
${g}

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
${v}
${y}
${x}
${S}
${C}
${w}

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
`,j=`
${g}
struct PointLight { posRadius: vec4f, color: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var gDepth: texture_depth_2d;
@group(0) @binding(2) var gAlbedo: texture_2d<f32>;
@group(0) @binding(3) var gNormal: texture_2d<f32>;
@group(0) @binding(4) var gMaterial: texture_2d<f32>;
@group(0) @binding(5) var<storage, read> lights: array<PointLight>;
${v}
${S}
${C}
${w}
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
`,M=`
${g}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var gDepth: texture_depth_2d;
@group(0) @binding(2) var gNormal: texture_2d<f32>;
struct AoParams { radius: f32, falloff: f32, maxPixels: f32, power: f32 }
@group(0) @binding(3) var<uniform> aoParams: AoParams;
${v}
${x}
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
`,N=`
@group(0) @binding(0) var src: texture_2d<f32>;
${x}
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
`,P=`
${g}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var curTex: texture_2d<f32>;
@group(0) @binding(2) var histTex: texture_2d<f32>;
@group(0) @binding(3) var motionTex: texture_2d<f32>;
@group(0) @binding(4) var gDepth: texture_depth_2d;
@group(0) @binding(5) var linSamp: sampler;
${v}
${x}
fn tm(c: vec3f) -> vec3f { return c / (1.0 + max(c.r, max(c.g, c.b))); }
fn itm(c: vec3f) -> vec3f { return c / max(1.0 - max(c.r, max(c.g, c.b)), 1e-4); }
fn toYCoCg(c: vec3f) -> vec3f {
  return vec3f(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b);
}
fn fromYCoCg(c: vec3f) -> vec3f { return vec3f(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }
fn histTap(uv: vec2f) -> vec3f { return textureSampleLevel(histTex, linSamp, uv, 0.0).rgb; }
fn historyCatmullRom(uv: vec2f) -> vec3f {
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
  return max(r, vec3f(0.0));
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
  if (frame.misc.w < 0.5 || any(histUv < vec2f(0.0)) || any(histUv > vec2f(1.0))) {
    return vec4f(itm(filtered), 1.0);
  }
  let mean = m1 / 9.0;
  let sigma = sqrt(max(m2 / 9.0 - mean * mean, vec3f(0.0)));
  let speedPx = length(mv * frame.viewport.xy);
  // Tighter clipping while moving kills ghost trails; looser at rest keeps sub-pixel detail stable.
  let gamma = mix(1.25, 0.85, saturate(speedPx * 0.5));
  let lo = max(mean - gamma * sigma, cmin);
  let hi = min(mean + gamma * sigma, cmax);
  var hist = toYCoCg(tm(historyCatmullRom(histUv)));
  // Clip the history towards the current colour inside the neighbourhood box.
  let centre = 0.5 * (lo + hi);
  let ext = 0.5 * (hi - lo) + 1e-5;
  let dv = hist - centre;
  let au = abs(dv / ext);
  let ma = max(au.x, max(au.y, au.z));
  if (ma > 1.0) { hist = centre + dv / ma; }
  let alpha = mix(0.09, 0.3, saturate(speedPx / 24.0));
  let outc = fromYCoCg(mix(hist, cur, alpha));
  return vec4f(itm(max(outc, vec3f(0.0))), 1.0);
}
`,F=.82,I=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;
${v}
${x}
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
`,L=`
@group(0) @binding(0) var src: texture_2d<f32>;   // coarser level of the up chain
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var base: texture_2d<f32>;  // same-resolution level of the down chain
${x}
fn tap(uv: vec2f) -> vec3f { return textureSampleLevel(src, samp, uv, 0.0).rgb; }
@fragment fn fs(i: FsIn) -> @location(0) vec4f {
  let t = 1.0 / vec2f(textureDimensions(src));
  var c = tap(i.uv) * 4.0;
  c += (tap(i.uv + t * vec2f(-1.0, 0.0)) + tap(i.uv + t * vec2f(1.0, 0.0)) + tap(i.uv + t * vec2f(0.0, -1.0)) + tap(i.uv + t * vec2f(0.0, 1.0))) * 2.0;
  c += tap(i.uv + t * vec2f(-1.0, -1.0)) + tap(i.uv + t * vec2f(1.0, -1.0)) + tap(i.uv + t * vec2f(-1.0, 1.0)) + tap(i.uv + t * vec2f(1.0, 1.0));
  return vec4f(textureSampleLevel(base, samp, i.uv, 0.0).rgb + c * (${F} / 16.0), 1.0);
}
`,R=`
${g}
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
${v}
${x}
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
`;function z(){return{count:0,splits:new Float32Array(5),viewProj:new Float32Array(64),uvProj:new Float32Array(64),spheres:new Float32Array(16),info:new Float32Array(16),right:new Float32Array(3),up:new Float32Array(3)}}function B(e,t,n,r,i){for(let a=0;a<=r;a++){let o=a/r,s=t*(n/t)**+o,c=t+(n-t)*o;e[a]=i*s+(1-i)*c}return e}function ee(e,t,n,r){let i=n*n*(1+r*r);if(i>=(t-e)/(t+e))return[t,t*Math.sqrt(i)];let a=.5*(t+e)*(1+i);return[a,Math.sqrt((t-a)*(t-a)+t*t*i)]}function te(e,t=4){return 2**(Math.ceil(Math.log2(Math.max(e,1e-6))*t-1e-6)/t)}function ne(e,t=4){return 2**(Math.floor(Math.log2(Math.max(e,1e-6))*t+1e-6)/t)}function re(e,t,n){let r=n[0],i=n[1],a=n[2],o,s,c;Math.abs(a)<.95?(o=-i,s=r,c=0):(o=0,s=-a,c=i);let l=Math.hypot(o,s,c)||1;o/=l,s/=l,c/=l,e[0]=o,e[1]=s,e[2]=c,t[0]=i*c-a*s,t[1]=a*o-r*c,t[2]=r*s-i*o}function ie(e,t,n,r,i,a,o,s,c,l,u,d){e.count=l,B(e.splits,a,o,l,u),re(e.right,e.up,s);let f=e.right,p=e.up,m=s;for(let a=0;a<l;a++){let[o,s]=ee(e.splits[0],e.splits[a+1],r,i);s=te(s*1.02,8);let l=t[0]+n[0]*o,u=t[1]+n[1]*o,h=t[2]+n[2]*o,g=2*s/c,_=Math.round((l*f[0]+u*f[1]+h*f[2])/g)*g,v=Math.round((l*p[0]+u*p[1]+h*p[2])/g)*g,y=l*m[0]+u*m[1]+h*m[2],b=y+s+d,x=2*s+d,S=e.viewProj,C=a*16;S[C]=f[0]/s,S[C+4]=f[1]/s,S[C+8]=f[2]/s,S[C+12]=-_/s,S[C+1]=p[0]/s,S[C+5]=p[1]/s,S[C+9]=p[2]/s,S[C+13]=-v/s,S[C+2]=-m[0]/x,S[C+6]=-m[1]/x,S[C+10]=-m[2]/x,S[C+14]=b/x,S[C+3]=0,S[C+7]=0,S[C+11]=0,S[C+15]=1;let w=e.uvProj;for(let e=0;e<4;e++)w[C+e*4]=S[C+e*4]*.5+(e===3?.5:0),w[C+e*4+1]=-S[C+e*4+1]*.5+(e===3?.5:0),w[C+e*4+2]=S[C+e*4+2],w[C+e*4+3]=S[C+e*4+3];e.spheres[a*4]=f[0]*_+p[0]*v+m[0]*y,e.spheres[a*4+1]=f[1]*_+p[1]*v+m[1]*y,e.spheres[a*4+2]=f[2]*_+p[2]*v+m[2]*y,e.spheres[a*4+3]=s,e.info[a*4]=g,e.info[a*4+1]=x,e.info[a*4+2]=1/(2*s),e.info[a*4+3]=c}return e}function V(e,t,n,r,i,a,o,s,c,l,u){let d=1/0,f=0,p=a,m=a*o;for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,h=n[1]+r[1]*m*a+i[1]*p*o,g,_;if(t[1]>c){if(h>=-1e-6)continue;g=(c-t[1])/h,_=(s-t[1])/h}else if(t[1]<s){if(h<=1e-6)continue;g=(s-t[1])/h,_=(c-t[1])/h}else g=l,_=h<-1e-6?(s-t[1])/h:h>1e-6?(c-t[1])/h:u;d=Math.min(d,g),f=Math.max(f,_)}d<1/0||(d=l,f=u);for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,l=n[1]+r[1]*m*a+i[1]*p*o;(t[1]>c&&l>=-1e-6||t[1]<s&&l<=1e-6)&&(f=u)}return e[0]=Math.max(l,Math.min(d,u*.5)),e[1]=Math.max(e[0]*1.5,Math.min(f,u)),e}function ae(e,t,n,r){return e*n*.5*r/Math.max(t,1e-4)}function H(e,t,n=-1,r=.12){let i=0;for(let n=1;n<t.length&&e<t[n];n++)i=n;if(n>=0&&n<t.length&&i!==n){if(i>n){if(e>t[n+1]*(1-r))return n}else if(e<t[n]*(1+r))return n}return i}function oe(e,t){let n=(t,n,r,i,a)=>{let o=Math.hypot(n,r,i);o<1e-9?(e[t*4]=0,e[t*4+1]=0,e[t*4+2]=0,e[t*4+3]=1):(e[t*4]=n/o,e[t*4+1]=r/o,e[t*4+2]=i/o,e[t*4+3]=a/o)};return n(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),n(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),n(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),n(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),n(4,t[2],t[6],t[10],t[14]),n(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14]),e}function se(e,t,n,r,i,a,o){for(let s=0;s<n;s++){let n=t+s*4;if(e[n]*r+e[n+1]*i+e[n+2]*a+e[n+3]<-o)return!1}return!0}function U(e,t,n,r,i,a,o,s,c){for(let l=0;l<n;l++){let n=t+l*4,u=e[n],d=e[n+1],f=e[n+2];if(u*(u>=0?o:r)+d*(d>=0?s:i)+f*(f>=0?c:a)+e[n+3]<0)return!1}return!0}var ce=`
${_(0)}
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
`,le=`
${ce}
@vertex fn vs(v: VIn, @builtin(instance_index) iid: u32) -> @builtin(position) vec4f {
  let slot = visible[iid];
  let inst = instances[slot];
  let w = v.weights / (v.weights.x + v.weights.y + v.weights.z + v.weights.w);
  let s = skinCur(slot * inst.info.x, v.joints, w);
  let world = xf(inst.m0, inst.m1, inst.m2, xf(s.r0, s.r1, s.r2, v.pos));
  return frame.viewProj * vec4f(world, 1.0);
}
`,ue=`
${ce}
${v}
${y}
${C}
${b}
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
}

@vertex fn vs(v: VIn, @builtin(instance_index) iid: u32) -> V2F {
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

  let p = i.bindPos;
  let nb = normalize(i.bindNormal);
  var n = normalize(i.worldNormal);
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

  var albedo = i.albedo.rgb;
  var roughness = i.surface.x;
  var metallic = i.surface.y;
  var emissive = vec3f(0.0);
  var grad = vec3f(0.0);     // gradient of the micro height field in bind space (slope, unitless)
  var lostVar = 0.0;         // normal variance of detail that was filtered away: folded into roughness
  var ao = 1.0;
  var param = 0.0;
  var hairShift = 0.0;
  let mid = noised3(p * 13.0);                    // ~8 cm mottling shared by several materials
  let midFade = detailFade(fp, 0.077);

  switch (i.matId) {
    case MAT_ARMOR: {
      // Brushed paint: fine streaks, soft mottling in gloss, chipped paint on tight convex edges.
      let cell = 0.0034;
      let f1 = detailFade(fp, cell);
      let st = streaks(p, tw, cell, 0.085);
      let slope = 0.085;
      grad = st.yzw * (slope * cell) * f1;
      lostVar = (1.0 - f1) * slope * slope * 0.25;
      roughness = roughness + st.x * 0.045 * f1 + mid.x * 0.05 * midFade;
      albedo = albedo * (1.0 + mid.x * 0.035 * midFade + st.x * 0.02 * f1);
      let wearFade = detailFade(fp, 0.012);
      let chips = smoothstep(-0.15, 0.55, noised3(p * 55.0).x * 0.6 + mid.x * 0.4);
      let wear = smoothstep(22.0, 75.0, curv) * chips * wearFade * 0.55;
      albedo = mix(albedo, vec3f(0.16, 0.15, 0.14), wear);
      metallic = mix(metallic, 0.75, wear);
      roughness = mix(roughness, 0.38, wear);
      ao = 1.0 - smoothstep(20.0, 90.0, -curv) * 0.35 * wearFade; // dirt in tight creases
    }
    case MAT_CLOTH: {
      let pitch = 0.0052;
      let f1 = 1.0 - smoothstep(0.14, 0.38, fp / pitch);
      let wv = weave(p, tw, pitch);
      let slope = 0.30;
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
      let slope = 0.3;
      grad = st.yzw * (slope * cell) * f1 + lock.yzw * (0.10 * 0.016) * lockFade;
      lostVar = (1.0 - f1) * slope * slope * 0.2;
      albedo = albedo * (1.0 + st.x * 0.14 * f1 + lock.x * 0.07 * lockFade + mid.x * 0.06 * midFade);
      roughness = clamp(roughness + st.x * 0.08 * f1, 0.3, 1.0);
      hairShift = lock.x * 0.75 * lockFade + st.x * 0.25 * f1;
      param = 1.0;
    }
    default: {
      roughness = roughness + mid.x * 0.03 * midFade;
    }
  }

  // Team colour replaces the base colour where the mask says so; material shading variation is kept.
  let shade = albedo / max(i.albedo.rgb, vec3f(1e-3));
  let teamAlbedo = i.teamColor * clamp(luma(shade), 0.6, 1.4);
  albedo = mix(albedo, teamAlbedo, i.albedo.a);

  // Emissive: albedo-coloured HDR glow.
  emissive += albedo * (i.surface.z * EMISSIVE_SCALE);
  if (i.matId == MAT_EMISSIVE) { albedo = albedo * 0.25; }

  // Apply the micro height field (Mikkelsen, unparametrised surfaces) using analytic bind-space gradients.
  if (!front) { n = -n; }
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
  let fres = pow(1.0 - saturate(dot(n, viewDir)), 2.5);
  let flash = i.params.x;
  albedo = mix(albedo, vec3f(1.0), flash * 0.35);
  emissive += vec3f(1.0, 0.80, 0.55) * (flash * 0.9);
  // Selection highlight: a tight team-tinted rim only, so the unit's own shading stays readable.
  emissive += mix(i.teamColor, vec3f(1.0), 0.3) * (i.params.y * 0.7 * fres * fres);
  emissive += vec3f(1.0, 0.55, 0.12) * (rimGlow * 22.0);

  var o = packGBuffer(saturate(albedo), n, roughness, saturate(metallic), emissive, ao, i.matId, param, i.curClip, i.prevClip);
  if (i.matId == MAT_HAIR) {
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
`,de=5,fe=6,pe=class{model;capacity;count=0;transforms;teamColors;params;bones;prevRows;prevCount=0;instData;instF32;instU32;lod;lastLod;mask;visible;segOffset=new Uint32Array(30);segCount=new Uint32Array(30);instBuf;boneBufs;visBuf;bindGroups;parity=0;constructor(e,t,n,r){this.model=n,this.capacity=r,this.transforms=new Float32Array(r*16),this.teamColors=new Float32Array(r*4),this.params=new Float32Array(r*4),this.bones=new Float32Array(r*n.boneCount*12);for(let e=0;e<r;e++){let t=e*16;this.transforms[t]=this.transforms[t+5]=this.transforms[t+10]=this.transforms[t+15]=1}for(let e=0;e<r*n.boneCount;e++){let t=e*12;this.bones[t]=this.bones[t+5]=this.bones[t+10]=1}this.prevRows=new Float32Array(r*12),this.instData=new ArrayBuffer(r*144),this.instF32=new Float32Array(this.instData),this.instU32=new Uint32Array(this.instData),this.lod=new Uint8Array(r),this.lastLod=new Int8Array(r).fill(-1),this.mask=new Uint8Array(r),this.visible=new Uint32Array(r*de);let i=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST;this.instBuf=e.createBuffer({label:`unit-instances`,size:this.instData.byteLength,usage:i});let a=this.bones.byteLength;this.boneBufs=[e.createBuffer({label:`unit-bones-a`,size:a,usage:i}),e.createBuffer({label:`unit-bones-b`,size:a,usage:i})],this.visBuf=e.createBuffer({label:`unit-visible`,size:this.visible.byteLength,usage:i});let o=n=>e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.instBuf}},{binding:1,resource:{buffer:this.boneBufs[n]}},{binding:2,resource:{buffer:this.boneBufs[1-n]}},{binding:3,resource:{buffer:this.visBuf}}]});this.bindGroups=[o(0),o(1)]}destroy(){this.instBuf.destroy(),this.boneBufs[0].destroy(),this.boneBufs[1].destroy(),this.visBuf.destroy()}},me=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,he=class{bgl;device;gbufferPipeline;shadowPipeline;drawCalls=0;triangles=0;visibleInstances=0;constructor(e,t,n,r,i){this.device=e;let a={type:`read-only-storage`};this.bgl=e.createBindGroupLayout({label:`unit-batch`,entries:[0,1,2,3].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:a}))});let o=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`unorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`uint8x4`},{shaderLocation:5,offset:36,format:`unorm8x4`}]}],s=e.createPipelineLayout({bindGroupLayouts:[t,this.bgl]}),c=e.createShaderModule({label:`unit-gbuffer`,code:ue});this.gbufferPipeline=e.createRenderPipeline({label:`unit-gbuffer`,layout:s,vertex:{module:c,entryPoint:`vs`,buffers:o},fragment:{module:c,entryPoint:`fs`,targets:n},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:r,depthWriteEnabled:!0,depthCompare:`greater`}});let l=e.createShaderModule({label:`unit-shadow`,code:le});this.shadowPipeline=e.createRenderPipeline({label:`unit-shadow`,layout:s,vertex:{module:l,entryPoint:`vs`,buffers:o},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:i,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:1.75}})}addModel(e){let t=this.device,n=[],r=[];for(let i of e.lods.slice(0,fe)){let a=i.positions.length/3,o=new ArrayBuffer(a*40),s=new Float32Array(o),c=new Uint8Array(o);for(let e=0;e<a;e++){let t=e*10,n=e*40;s[t]=i.positions[e*3],s[t+1]=i.positions[e*3+1],s[t+2]=i.positions[e*3+2],s[t+3]=i.normals[e*3],s[t+4]=i.normals[e*3+1],s[t+5]=i.normals[e*3+2];for(let t=0;t<4;t++)c[n+24+t]=i.albedo[e*4+t],c[n+28+t]=i.surface[e*4+t],c[n+32+t]=i.skinIndices[e*4+t],c[n+36+t]=i.skinWeights[e*4+t];c[n+36]+c[n+37]+c[n+38]+c[n+39]===0&&(c[n+36]=255)}let l=t.createBuffer({label:`${e.name}-vb`,size:o.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(l,0,o);let u=a<=65535,d=u?new Uint16Array(i.indices):i.indices,f=t.createBuffer({label:`${e.name}-ib`,size:Math.ceil(d.byteLength/4)*4,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(f,0,d),n.push({vb:l,ib:f,indexCount:i.indices.length,format:u?`uint16`:`uint32`}),r.push(i.indices.length/3)}let i=e.lods[0].boundsMin,a=e.lods[0].boundsMax;return{name:e.name,boneCount:e.skeleton.names.length,lodCount:n.length,triangles:r,lods:n,lodPixels:e.lodPixels.slice(0,n.length),cx:(i[0]+a[0])/2,cy:(i[1]+a[1])/2,cz:(i[2]+a[2])/2,radius:.5*Math.hypot(a[0]-i[0],a[1]-i[1],a[2]-i[2])*1.35,height:a[1]-i[1]}}createBatch(e,t){return new pe(this.device,this.bgl,e,t)}beginFrame(){this.drawCalls=0,this.triangles=0,this.visibleInstances=0}prepare(e,t,n,r,i,a,o,s,c){let l=Math.min(e.count,e.capacity),u=e.model,d=e.transforms,f=e.instF32,p=e.instU32,m=e.prevRows,h=e.segCount,g=e.segOffset,_=u.lodCount;h.fill(0);for(let g=0;g<l;g++){let l=g*16,v=g*36,y=g*12;f[v]=d[l],f[v+1]=d[l+4],f[v+2]=d[l+8],f[v+3]=d[l+12],f[v+4]=d[l+1],f[v+5]=d[l+5],f[v+6]=d[l+9],f[v+7]=d[l+13],f[v+8]=d[l+2],f[v+9]=d[l+6],f[v+10]=d[l+10],f[v+11]=d[l+14];let b=!s&&g<e.prevCount&&e.params[g*4+3]<.5;for(let e=0;e<12;e++)f[v+12+e]=b?m[y+e]:f[v+e],m[y+e]=f[v+e];f[v+24]=me(e.teamColors[g*4]),f[v+25]=me(e.teamColors[g*4+1]),f[v+26]=me(e.teamColors[g*4+2]),f[v+27]=1,f[v+28]=e.params[g*4],f[v+29]=e.params[g*4+1],f[v+30]=e.params[g*4+2],f[v+31]=+!!b,p[v+32]=u.boneCount,p[v+33]=0,p[v+34]=0,p[v+35]=0;let x=Math.hypot(d[l],d[l+1],d[l+2]),S=d[l]*u.cx+d[l+4]*u.cy+d[l+8]*u.cz+d[l+12],C=d[l+1]*u.cx+d[l+5]*u.cy+d[l+9]*u.cz+d[l+13],w=d[l+2]*u.cx+d[l+6]*u.cy+d[l+10]*u.cz+d[l+14],T=u.radius*x,E=(S-r[0])*i[0]+(C-r[1])*i[1]+(w-r[2])*i[2],D=H(ae(u.height*x,E,a,o),u.lodPixels,e.lastLod[g]);e.lastLod[g]=D,e.lod[g]=D;let O=0;if(se(t,0,6,S,C,w,T)&&(O|=1,h[D]++),e.params[g*4+2]<.5){let e=Math.min(D+1,_-1),r=S,i=C,a=w;if(c){let e=Math.min((C+T-c.groundY)/Math.max(c.toLight[1],.08),90);r-=c.toLight[0]*e,i-=c.toLight[1]*e,a-=c.toLight[2]*e}for(let o=1;o<n;o++)if(se(t,o*24,6,S,C,w,T)){if(c&&o>=2){let e=(o-2)*4,t=c.spheres[e+3]*.84-T-.6;if(t>0&&Math.hypot(S-c.spheres[e],C-c.spheres[e+1],w-c.spheres[e+2])<t&&Math.hypot(r-c.spheres[e],i-c.spheres[e+1],a-c.spheres[e+2])<t)continue}O|=1<<o,h[o*fe+e]++}}e.mask[g]=O}let v=0;for(let e=0;e<30;e++)g[e]=v,v+=h[e],h[e]=0;for(let t=0;t<l;t++){let r=e.mask[t];if(r===0)continue;let i=e.lod[t],a=Math.min(i+1,_-1);r&1&&(e.visible[g[i]+h[i]++]=t);for(let i=1;i<n;i++)if(r&1<<i){let n=i*fe+a;e.visible[g[n]+h[n]++]=t}}e.prevCount=l,e.parity^=1;let y=this.device.queue;l>0&&(y.writeBuffer(e.instBuf,0,e.instData,0,l*144),y.writeBuffer(e.boneBufs[e.parity],0,e.bones,0,l*u.boneCount*12),y.writeBuffer(e.visBuf,0,e.visible,0,Math.max(v,1)))}draw(e,t,n){let r=t.model,i=!1;for(let a=0;a<r.lodCount;a++){let o=n*fe+a,s=t.segCount[o];if(s===0)continue;i||=(e.setPipeline(n===0?this.gbufferPipeline:this.shadowPipeline),e.setBindGroup(1,t.bindGroups[t.parity]),!0);let c=r.lods[a];e.setVertexBuffer(0,c.vb),e.setIndexBuffer(c.ib,c.format),e.drawIndexed(c.indexCount,s,0,0,t.segOffset[o]),this.drawCalls++,this.triangles+=c.indexCount/3*s,n===0&&(this.visibleInstances+=s)}}},ge=`
${_(0)}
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
${v}
${C}
${b}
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
`;function be(){return{wgsl:()=>ye,createBindGroupLayout:e=>e.createBindGroupLayout({label:`terrain-default-material`,entries:[]}),createBindGroup:(e,t)=>e.createBindGroup({layout:t,entries:[]})}}var xe=5,Se=5,W=1536,Ce=class{minY;maxY;size;device;levels;leafSize;minH=[];maxH=[];r0=32;cam=new Float32Array(3);cap=2048;nodeData=new Float32Array(this.cap*4);nodePart=new Uint8Array(this.cap);nodeMinY=new Float32Array(this.cap);nodeMaxY=new Float32Array(this.cap);nodeCount=0;visible=new Uint32Array(this.cap*xe);segOffset=new Uint32Array(25);segCount=new Uint32Array(25);nodeBuf;visBuf;paramBuf;params=new Float32Array(4);heightTex;normalTex;indexBuf;bgl;bindGroup;materialBindGroup;gbufferPipeline;shadowPipeline;sampler;constructor(e,t,n,r,i,a,o){this.device=e,this.size=t.size;let s=t.res;this.levels=Math.max(0,Math.ceil(Math.log2((s-1)/32))),this.leafSize=t.size/(1<<this.levels),this.heightTex=e.createTexture({label:`terrain-height`,size:[s,s],format:`r32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.heightTex},t.heights,{bytesPerRow:s*4},[s,s]);let c=t.size/(s-1),l=new Int8Array(s*s*4),u=t.heights,d=1/0,f=-1/0;for(let e=0;e<s;e++){let t=e>0?e-1:e,n=e<s-1?e+1:e;for(let r=0;r<s;r++){let i=r>0?r-1:r,a=r<s-1?r+1:r,o=u[e*s+r];o<d&&(d=o),o>f&&(f=o);let p=(u[e*s+a]-u[e*s+i])/((a-i)*c),m=(u[n*s+r]-u[t*s+r])/((n-t)*c),h=1/Math.hypot(p,1,m),g=(e*s+r)*4;l[g]=Math.round(-p*h*127),l[g+1]=Math.round(h*127),l[g+2]=Math.round(-m*h*127),l[g+3]=127}}this.minY=d,this.maxY=f,this.normalTex=e.createTexture({label:`terrain-normal`,size:[s,s],format:`rgba8snorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.normalTex},l,{bytesPerRow:s*4},[s,s]);let p=1<<this.levels,m=new Float32Array(p*p),h=new Float32Array(p*p),g=(s-1)/p;for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=Math.max(0,Math.floor(t*g)),r=Math.min(s-1,Math.ceil((t+1)*g)),i=Math.max(0,Math.floor(e*g)),a=Math.min(s-1,Math.ceil((e+1)*g)),o=1/0,c=-1/0;for(let e=i;e<=a;e++)for(let t=n;t<=r;t++){let n=u[e*s+t];n<o&&(o=n),n>c&&(c=n)}m[e*p+t]=o,h[e*p+t]=c}this.minH.push(m),this.maxH.push(h);for(let e=1;e<=this.levels;e++){let t=1<<this.levels-e,n=t*2,r=new Float32Array(t*t),i=new Float32Array(t*t);for(let e=0;e<t;e++)for(let a=0;a<t;a++){let o=e*2*n+a*2;r[e*t+a]=Math.min(m[o],m[o+1],m[o+n],m[o+n+1]),i[e*t+a]=Math.max(h[o],h[o+1],h[o+n],h[o+n+1])}this.minH.push(r),this.maxH.push(i),m=r,h=i}let _=new Uint16Array(6144),v=0;for(let e=0;e<4;e++){let t=(e&1)*16,n=(e>>1)*16;for(let e=n;e<n+16;e++)for(let n=t;n<t+16;n++){let t=e*33+n,r=t+33,i=t+1,a=r+1;_[v++]=t,_[v++]=r,_[v++]=i,_[v++]=i,_[v++]=r,_[v++]=a}}this.indexBuf=e.createBuffer({label:`terrain-index`,size:_.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.indexBuf,0,_),this.paramBuf=e.createBuffer({label:`terrain-params`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.params[0]=t.size,this.params[1]=s,this.params[2]=this.r0,this.params[3]=32,this.sampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});let y=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT;this.bgl=e.createBindGroupLayout({label:`terrain`,entries:[{binding:0,visibility:y,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.VERTEX,texture:{sampleType:`unfilterable-float`}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:3,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),this.allocNodeBuffers();let b=n.createBindGroupLayout(e);this.materialBindGroup=n.createBindGroup(e,b);let x=e.createShaderModule({label:`terrain-gbuffer`,code:ve(n.wgsl(2))});this.gbufferPipeline=e.createRenderPipeline({label:`terrain-gbuffer`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl,b]}),vertex:{module:x,entryPoint:`rtVs`},fragment:{module:x,entryPoint:`rtFs`,targets:i},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:a,depthWriteEnabled:!0,depthCompare:`greater`}});let S=e.createShaderModule({label:`terrain-shadow`,code:_e});this.shadowPipeline=e.createRenderPipeline({label:`terrain-shadow`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl]}),vertex:{module:S,entryPoint:`vs`},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:o,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:2}})}allocNodeBuffers(){let e=this.device;this.nodeBuf?.destroy(),this.visBuf?.destroy(),this.nodeBuf=e.createBuffer({label:`terrain-nodes`,size:this.cap*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.visBuf=e.createBuffer({label:`terrain-visible`,size:this.cap*xe*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bindGroup=e.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.paramBuf}},{binding:1,resource:this.heightTex.createView()},{binding:2,resource:{buffer:this.nodeBuf}},{binding:3,resource:{buffer:this.visBuf}},{binding:4,resource:this.normalTex.createView()},{binding:5,resource:this.sampler}]})}addNode(e,t,n,r,i,a){if(this.nodeCount>=this.cap)return;let o=this.leafSize*(1<<e),s=this.nodeCount*4;this.nodeData[s]=-this.size*.5+t*o,this.nodeData[s+1]=-this.size*.5+n*o,this.nodeData[s+2]=o,this.nodeData[s+3]=e,this.nodePart[this.nodeCount]=r,this.nodeMinY[this.nodeCount]=i,this.nodeMaxY[this.nodeCount]=a,this.nodeCount++}overflow=0;dist2(e,t,n){let r=this.leafSize*(1<<e),i=1<<this.levels-e,a=-this.size*.5+t*r,o=-this.size*.5+n*r,s=this.minH[e][n*i+t],c=this.maxH[e][n*i+t],l=this.cam,u=l[0]<a?a-l[0]:l[0]>a+r?l[0]-a-r:0,d=l[2]<o?o-l[2]:l[2]>o+r?l[2]-o-r:0,f=l[1]<s?s-l[1]:l[1]>c?l[1]-c:0;return u*u+f*f+d*d}selectNode(e,t,n){let r=this.dist2(e,t,n),i=this.r0*(1<<e);if(e<this.levels&&r>i*i)return!1;let a=1<<this.levels-e,o=i*.5;if(e===0||r>o*o)return this.addNode(e,t,n,4,this.minH[e][n*a+t],this.maxH[e][n*a+t]),!0;let s=a*2;for(let r=0;r<4;r++){let i=t*2+(r&1),a=n*2+(r>>1);this.selectNode(e-1,i,a)||this.addNode(e,t,n,r,this.minH[e-1][a*s+i],this.maxH[e-1][a*s+i])}return!0}prepare(e,t,n,r,i=14){let a=this.leafSize/32,o=this.maxY-this.minY;this.r0=Math.max(a*r/i,this.leafSize*3.6+Math.min(o,this.leafSize)*.5),this.params[2]=this.r0,this.device.queue.writeBuffer(this.paramBuf,0,this.params),this.cam[0]=e[0],this.cam[1]=e[1],this.cam[2]=e[2],this.nodeCount=0,this.selectNode(this.levels,0,0),this.nodeCount>=this.cap&&this.overflow++;let s=this.segCount,c=this.segOffset;s.fill(0);let l=e=>this.leafSize*(1<<e)*.5;for(let e=0;e<2;e++){if(e===1){let e=0;for(let t=0;t<25;t++)c[t]=e,e+=s[t],s[t]=0}for(let r=0;r<this.nodeCount;r++){let i=this.nodePart[r],a=r*4,o=this.nodeData[a],u=this.nodeData[a+1],d=this.nodeData[a+2];if(i<4){let e=l(this.nodeData[a+3]);o+=(i&1)*e,u+=(i>>1)*e,d=e}for(let a=0;a<n;a++){if(!U(t,a*24,6,o,this.nodeMinY[r],u,o+d,this.nodeMaxY[r],u+d))continue;let n=a*Se+i;e===1&&(this.visible[c[n]+s[n]]=r),s[n]++}}}let u=0;for(let e=0;e<25;e++)u+=s[e];this.device.queue.writeBuffer(this.nodeBuf,0,this.nodeData,0,Math.max(this.nodeCount,1)*4),this.device.queue.writeBuffer(this.visBuf,0,this.visible,0,Math.max(u,1)),this.overflow>0&&(this.overflow=0,this.cap*=2,this.nodeData=new Float32Array(this.cap*4),this.nodePart=new Uint8Array(this.cap),this.nodeMinY=new Float32Array(this.cap),this.nodeMaxY=new Float32Array(this.cap),this.visible=new Uint32Array(this.cap*xe),this.allocNodeBuffers())}draw(e,t,n){e.setPipeline(n?this.shadowPipeline:this.gbufferPipeline),e.setBindGroup(1,this.bindGroup),n||e.setBindGroup(2,this.materialBindGroup),e.setIndexBuffer(this.indexBuf,`uint16`);let r=0;for(let n=0;n<Se;n++){let i=t*Se+n,a=this.segCount[i];if(a===0)continue;let o=n===4?W*4:W;e.drawIndexed(o,a,n===4?0:n*W,0,this.segOffset[i]),r+=o/3*a}return r}drawCount(e){let t=0;for(let n=0;n<Se;n++)this.segCount[e*Se+n]>0&&t++;return t}destroy(){this.heightTex.destroy(),this.normalTex.destroy(),this.nodeBuf.destroy(),this.visBuf.destroy(),this.indexBuf.destroy(),this.paramBuf.destroy()}},we=`rgba16float`;function Te(e){let t=6460,n=6360.05,r=Math.max(e,-.05),i=-6360.05*r+Math.sqrt(Math.max(n*n*(r*r-1)+t*t,0)),a=0,o=0,s=0;for(let e=0;e<48;e++){let t=i*(e+.5)/48,c=Math.max(Math.sqrt(n*n+t*t+2*n*t*r)-6360,0);a+=Math.exp(-c/8),o+=Math.exp(-c/1.2),s+=Math.max(0,1-Math.abs(c-25)/15)}let c=i/48;return a*=c,o*=c,s*=c,[Math.exp(-(.005802*a+.00444*o+65e-5*s)),Math.exp(-(.013558*a+.00444*o+.001881*s)),Math.exp(-(.0331*a+.00444*o+85e-6*s))]}var Ee=class{envView;shBuffer;device;skyTex;envTex;params=new Float32Array(12);paramBuf;skyPipeline;downPipeline;prePipeline;shPipeline;skyBG;downBGs=[];preBG;shBG;skyFaceViews=[];envFaceViews=[];skyMips;key=``;constructor(e){this.device=e,this.skyMips=Math.log2(256)+1;let t=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;this.skyTex=e.createTexture({label:`sky-cube`,size:[256,256,6],format:we,usage:t,mipLevelCount:this.skyMips}),this.envTex=e.createTexture({label:`env-cube`,size:[256,256,6],format:we,usage:t,mipLevelCount:7}),this.envView=this.envTex.createView({dimension:`cube`}),this.shBuffer=e.createBuffer({label:`env-sh`,size:144,usage:GPUBufferUsage.STORAGE}),this.paramBuf=e.createBuffer({label:`sky-params`,size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let n=(e,t)=>{let n=[];for(let r=0;r<t;r++)n.push([0,1,2,3,4,5].map(t=>e.createView({dimension:`2d`,baseMipLevel:r,mipLevelCount:1,baseArrayLayer:t,arrayLayerCount:1})));return n};this.skyFaceViews=n(this.skyTex,this.skyMips),this.envFaceViews=n(this.envTex,7);let r=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`}),i=(t,n)=>{let r=e.createShaderModule({label:t,code:n});return e.createRenderPipeline({label:t,layout:`auto`,vertex:{module:r,entryPoint:`vsFace`},fragment:{module:r,entryPoint:`fs`,targets:[{format:we}]}})};this.skyPipeline=i(`sky-face`,E),this.downPipeline=i(`sky-downsample`,D),this.prePipeline=i(`env-prefilter`,O),this.skyBG=e.createBindGroup({layout:this.skyPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.paramBuf}}]});for(let t=1;t<this.skyMips;t++)this.downBGs.push(e.createBindGroup({layout:this.downPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`,baseMipLevel:t-1,mipLevelCount:1})},{binding:1,resource:r}]}));this.preBG=e.createBindGroup({layout:this.prePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`})},{binding:1,resource:r}]}),this.shPipeline=e.createComputePipeline({label:`sh-project`,layout:`auto`,compute:{module:e.createShaderModule({code:k}),entryPoint:`main`}}),this.shBG=e.createBindGroup({layout:this.shPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`2d-array`,baseMipLevel:4,mipLevelCount:1})},{binding:1,resource:{buffer:this.shBuffer}}]})}update(e,t,n,r,i){let a=this.params;a[0]=t[0],a[1]=t[1],a[2]=t[2],a[3]=i,a[4]=n[0],a[5]=n[1],a[6]=n[2],a[7]=0,a[8]=r[0],a[9]=r[1],a[10]=r[2],a[11]=0;let o=``;for(let e=0;e<12;e++)o+=a[e].toFixed(4)+`,`;if(o===this.key)return!1;this.key=o,this.device.queue.writeBuffer(this.paramBuf,0,a);let s=(t,n,r,i)=>{let a=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}]});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3,1,0,i),a.end()};for(let e=0;e<6;e++)s(this.skyFaceViews[0][e],this.skyPipeline,this.skyBG,e);for(let e=1;e<this.skyMips;e++)for(let t=0;t<6;t++)s(this.skyFaceViews[e][t],this.downPipeline,this.downBGs[e-1],t);for(let e=0;e<7;e++)for(let t=0;t<6;t++)s(this.envFaceViews[e][t],this.prePipeline,this.preBG,t+8*e);let c=e.beginComputePass();return c.setPipeline(this.shPipeline),c.setBindGroup(0,this.shBG),c.dispatchWorkgroups(1),c.end(),!0}},et=(e,t,n)=>{let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]},tt={goldenHour:{sunDirection:et(.8,.37,.3),sunIntensity:4.6,keyColor:[4.9,3.25,1.75],skyIntensity:1.35,skyTint:[1,.95,.9],groundAlbedo:[.13,.12,.06],cloudCoverage:.42,sunDisc:1,exposure:.56,bloom:.05,fog:{density:9e-4,heightFalloff:.05,baseHeight:0,sunScatter:.55,patchiness:0,startDistance:20,maxOpacity:.7}},dusk:{sunDirection:et(-.75,-.035,.65),sunIntensity:4.6,keyDirection:et(.45,.8,.35),keyColor:[.085,.125,.18],skyIntensity:3.2,skyTint:[.78,.96,1.08],groundAlbedo:[.05,.06,.05],cloudCoverage:.6,sunDisc:0,exposure:1.15,bloom:.09,fog:{density:.01,heightFalloff:.22,baseHeight:0,sunScatter:.6,patchiness:.8,startDistance:6,maxOpacity:.7}}},nt=`rgba16float`,rt=`depth32float`,it=`depth32float`,at=6,ot={taa:!0,sharpen:.7,aoRadius:.7,aoStrength:1,shadowDistance:260,shadowSoftness:.05,shadowMaxPenumbra:.22,contactShadows:.9,ssr:1,tonemapper:`agx`,saturation:1.22,contrast:1.12,vignette:.12,terrainTrianglePx:14,debugView:0},st=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r};async function ct(e,t={}){if(!navigator.gpu)throw Error(`WebGPU is not available`);let n=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!n)throw Error(`No WebGPU adapter`);let r=[];for(let e of[`timestamp-query`,`rg11b10ufloat-renderable`])n.features.has(e)&&r.push(e);let i=await n.requestDevice({requiredFeatures:r,requiredLimits:{maxColorAttachmentBytesPerSample:Math.min(n.limits.maxColorAttachmentBytesPerSample,64)}});return i.addEventListener(`uncapturederror`,e=>console.error(`[webgpu]`,e.error.message)),new lt(e,i,t)}var lt=class{device;canvas;settings;stats={cpuMs:0,gpuMs:{},gpuTotalMs:0,gpuSerial:0,drawCalls:0,triangles:0,visibleInstances:0};formats;layouts;context;canvasFormat;timer;units;terrain=null;sky;hooks=[];width=0;height=0;frameIndex=0;historyValid=!1;parity=0;gbufferTargets;frameData=new Float32Array(112);frameBufs=[];frameBGs=[];csmData=new Float32Array(104);csmBuf;envData=new Float32Array(20);envBuf;postData=new Float32Array(8);postBuf;aoData=new Float32Array(4);aoBuf;lightBuf;maxLights;emptyLights;view=o.create();proj=o.create();projJ=o.create();viewProj=o.create();viewProjNJ=o.create();prevViewProjNJ=o.create();invViewProj=o.create();fwd=new Float32Array(3);right=new Float32Array(3);upv=new Float32Array(3);planes=new Float32Array(120);cascades=z();depthRange=[0,0];prevJitter=[0,0];keyDir=new Float32Array(3);keyColor=new Float32Array(3);e0=new Float32Array(3);shadowCull={spheres:this.cascades.spheres,toLight:this.keyDir,groundY:0};linear;linearMip;shadowSampler;shadowMapSize;shadowTex;shadowLayerViews=[];shadowArrayView;gtaoPipe;aoBlurPipe;lightingPipe;lightVolPipe;taaPipe;bloomFirstPipe;bloomDownPipe;bloomUpPipe;finalPipe;tDepth;tAlbedo;tNormal;tMaterial;tEmissive;tMotion;tHdr;tHistory=[];tAoRaw;tAoBlur;tBloomDown;tBloomUp;vDepth;vAlbedo;vNormal;vMaterial;vEmissive;vMotion;vHdr;vHistory=[];vAoRaw;vAoBlur;vBloomDown=[];vBloomUp=[];bgGtao;bgAoBlur;bgLighting=[];bgLightVol;bgTaa=[];bgBloomDown=[];bgBloomUp=[];bgFinal=[];bgDepth;ctx;constructor(e,t,n){this.canvas=e,this.device=t,this.settings={...ot,...n.settings},this.shadowMapSize=n.shadowMapSize??2048,this.maxLights=n.maxLights??1024,this.context=e.getContext(`webgpu`),this.canvasFormat=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:t,format:this.canvasFormat,alphaMode:`opaque`}),this.timer=new h(t);let r=t.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:nt;this.formats={gbuffer:[`rgba8unorm-srgb`,`rgba16float`,`rgba8unorm`,r,`rg16float`],depth:rt,hdr:nt,emissive:r,shadow:it},this.gbufferTargets=this.formats.gbuffer.map(e=>({format:e}));let i=t.createBindGroupLayout({label:`frame`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,buffer:{type:`uniform`}}]}),a=t.createBindGroupLayout({label:`scene-depth`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`depth`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]});this.layouts={frame:i,depth:a};let o=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST;for(let e=0;e<5;e++){let n=t.createBuffer({label:`frame-${e}`,size:448,usage:o});this.frameBufs.push(n),this.frameBGs.push(t.createBindGroup({layout:i,entries:[{binding:0,resource:{buffer:n}}]}))}this.csmBuf=t.createBuffer({label:`csm`,size:416,usage:o}),this.envBuf=t.createBuffer({label:`env`,size:80,usage:o}),this.postBuf=t.createBuffer({label:`post`,size:32,usage:o}),this.aoBuf=t.createBuffer({label:`ao`,size:16,usage:o}),this.lightBuf=t.createBuffer({label:`lights`,size:this.maxLights*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.emptyLights={count:0,capacity:0,data:new Float32Array(8)},this.linear=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.linearMip=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.shadowSampler=t.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`}),this.shadowTex=t.createTexture({label:`shadow-cascades`,size:[this.shadowMapSize,this.shadowMapSize,4],format:it,usage:f});for(let e=0;e<4;e++)this.shadowLayerViews.push(this.shadowTex.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1}));this.shadowArrayView=this.shadowTex.createView({dimension:`2d-array`}),this.units=new he(t,i,this.gbufferTargets,rt,it),this.sky=new Ee(t),this.gtaoPipe=p(t,`gtao`,M,[{format:`rg16float`}]),this.aoBlurPipe=p(t,`ao-blur`,N,[{format:`rg16float`}]),this.lightingPipe=p(t,`lighting`,A,[{format:nt}]);let s=t.createShaderModule({label:`light-volumes`,code:j});this.lightVolPipe=t.createRenderPipeline({label:`light-volumes`,layout:`auto`,vertex:{module:s,entryPoint:`vs`},fragment:{module:s,entryPoint:`fs`,targets:[{format:nt,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`,cullMode:`front`},depthStencil:{format:rt,depthWriteEnabled:!1,depthCompare:`less`}}),this.taaPipe=p(t,`taa`,P,[{format:nt}]),this.bloomFirstPipe=p(t,`bloom-down-first`,I,[{format:nt}],`fsDownFirst`),this.bloomDownPipe=p(t,`bloom-down`,I,[{format:nt}],`fsDown`),this.bloomUpPipe=p(t,`bloom-up`,L,[{format:nt}]),this.finalPipe=p(t,`final`,R,[{format:this.canvasFormat}]),this.ctx={device:t,frameBindGroup:this.frameBGs[0],depthBindGroup:null,time:0},this.resize(e.width,e.height)}resize(e,t){if(e=Math.max(8,Math.floor(e)),t=Math.max(8,Math.floor(t)),e===this.width&&t===this.height)return;this.width=e,this.height=t,this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t);let n=this.device;for(let e of[this.tDepth,this.tAlbedo,this.tNormal,this.tMaterial,this.tEmissive,this.tMotion,this.tHdr,this.tAoRaw,this.tAoBlur,this.tBloomDown,this.tBloomUp,...this.tHistory])e?.destroy();let r=this.formats.gbuffer;this.tDepth=d(n,`depth`,e,t,rt,f),this.tAlbedo=d(n,`g-albedo`,e,t,r[0],f),this.tNormal=d(n,`g-normal`,e,t,r[1],f),this.tMaterial=d(n,`g-material`,e,t,r[2],f),this.tEmissive=d(n,`g-emissive`,e,t,r[3],f),this.tMotion=d(n,`g-motion`,e,t,r[4],f),this.tHdr=d(n,`hdr`,e,t,nt,f|GPUTextureUsage.COPY_SRC),this.tHistory=[0,1].map(r=>d(n,`history-${r}`,e,t,nt,f|GPUTextureUsage.COPY_DST));let i=Math.ceil(e/2),a=Math.ceil(t/2);this.tAoRaw=d(n,`ao-raw`,i,a,`rg16float`,f),this.tAoBlur=d(n,`ao-blur`,i,a,`rg16float`,f),this.tBloomDown=d(n,`bloom-down`,i,a,nt,f,at),this.tBloomUp=d(n,`bloom-up`,i,a,nt,f,5),this.vDepth=this.tDepth.createView(),this.vAlbedo=this.tAlbedo.createView(),this.vNormal=this.tNormal.createView(),this.vMaterial=this.tMaterial.createView(),this.vEmissive=this.tEmissive.createView(),this.vMotion=this.tMotion.createView(),this.vHdr=this.tHdr.createView(),this.vHistory=this.tHistory.map(e=>e.createView()),this.vAoRaw=this.tAoRaw.createView(),this.vAoBlur=this.tAoBlur.createView();let o=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1});this.vBloomDown=[],this.vBloomUp=[];for(let e=0;e<at;e++)this.vBloomDown.push(o(this.tBloomDown,e));for(let e=0;e<5;e++)this.vBloomUp.push(o(this.tBloomUp,e));let s={buffer:this.frameBufs[0]};this.bgGtao=m(n,this.gtaoPipe,[s,this.vDepth,this.vNormal,{buffer:this.aoBuf}]),this.bgAoBlur=m(n,this.aoBlurPipe,[this.vAoRaw]);let c=this.tBloomDown.createView();this.bgLighting=[0,1].map(e=>m(n,this.lightingPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,this.vEmissive,this.vAoBlur,this.shadowArrayView,this.shadowSampler,{buffer:this.csmBuf},this.sky.envView,this.linearMip,{buffer:this.sky.shBuffer},{buffer:this.envBuf},this.vHistory[1-e],c,this.vMotion])),this.bgLightVol=m(n,this.lightVolPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,{buffer:this.lightBuf}]),this.bgTaa=[0,1].map(e=>m(n,this.taaPipe,[s,this.vHdr,this.vHistory[1-e],this.vMotion,this.vDepth,this.linear])),this.bgBloomDown=[0,1].map(e=>{let t=[m(n,this.bloomFirstPipe,[this.vHistory[e],this.linear])];for(let e=1;e<at;e++)t.push(m(n,this.bloomDownPipe,[this.vBloomDown[e-1],this.linear]));return t}),this.bgBloomUp=[];for(let e=0;e<5;e++){let t=e===4?this.vBloomDown[5]:this.vBloomUp[e+1];this.bgBloomUp.push(m(n,this.bloomUpPipe,[t,this.linear,this.vBloomDown[e]]))}this.bgFinal=[0,1].map(e=>m(n,this.finalPipe,[s,this.vHistory[e],this.vBloomUp[0],this.linear,{buffer:this.postBuf}])),this.bgDepth=n.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDepth},{binding:1,resource:this.vMaterial}]}),this.ctx.depthBindGroup=this.bgDepth,this.historyValid=!1}addModel(e){return this.units.addModel(e)}createBatch(e,t){return this.units.createBatch(e,t)}createPointLights(e){return{count:0,capacity:e,data:new Float32Array(e*8)}}setTerrain(e,t){this.terrain?.destroy(),this.terrain=new Ce(this.device,e,t??be(),this.layouts.frame,this.gbufferTargets,rt,it)}addHooks(e){return this.hooks.push(e),()=>{let t=this.hooks.indexOf(e);t>=0&&this.hooks.splice(t,1)}}writeFrame(e,t){let n=this.frameData;n.set(t,0),this.device.queue.writeBuffer(this.frameBufs[e],0,n)}render(e){let t=performance.now(),n=this.device,r=n.queue,i=this.settings,a=e.lighting,s=e.camera,c=this.width,l=this.height;this.timer.beginFrame(),e.cut&&(this.historyValid=!1),this.parity^=1;let u=this.parity,d=s.up??[0,1,0];o.lookAt(this.view,s.eye,s.target,d),o.perspectiveReverseZ(this.proj,s.fovY,c/l,s.near),o.copy(this.projJ,this.proj);let f=0,p=0;if(i.taa){let e=this.frameIndex%16+1;f=(st(e,2)-.5)*2/c,p=(st(e,3)-.5)*2/l,this.projJ[8]=-f,this.projJ[9]=-p}o.mul(this.viewProjNJ,this.proj,this.view),o.mul(this.viewProj,this.projJ,this.view),o.invert(this.invViewProj,this.viewProj),this.historyValid||o.copy(this.prevViewProjNJ,this.viewProjNJ);let m=this.view;this.right[0]=m[0],this.right[1]=m[4],this.right[2]=m[8],this.upv[0]=m[1],this.upv[1]=m[5],this.upv[2]=m[9],this.fwd[0]=-m[2],this.fwd[1]=-m[6],this.fwd[2]=-m[10];let h=Math.tan(s.fovY*.5),g=c/l,_=l/(2*h),v=a.sunDirection,y=a.keyDirection??v,b=Math.hypot(y[0],y[1],y[2])||1;this.keyDir[0]=y[0]/b,this.keyDir[1]=y[1]/b,this.keyDir[2]=y[2]/b;let x=Te(v[1]);if(a.keyColor)this.keyColor[0]=a.keyColor[0],this.keyColor[1]=a.keyColor[1],this.keyColor[2]=a.keyColor[2];else{let e=a.sunIntensity*Math.min(1,Math.max(0,v[1]*12+.6));this.keyColor[0]=e*x[0],this.keyColor[1]=e*x[1],this.keyColor[2]=e*x[2]}for(let e=0;e<3;e++)this.e0[e]=Math.PI*a.sunIntensity*a.skyIntensity*a.skyTint[e];let S=n.createCommandEncoder();this.sky.update(S,v,this.e0,a.groundAlbedo,a.cloudCoverage);let C=this.terrain?this.terrain.minY-.5:-1,w=this.terrain?this.terrain.maxY+4:6;V(this.depthRange,s.eye,this.fwd,this.right,this.upv,h,g,C,w,s.near,i.shadowDistance);let T=Math.max(s.near,ne(this.depthRange[0],4)),E=Math.min(i.shadowDistance,te(this.depthRange[1],4)),D=Math.max(60,(w-C)/Math.max(this.keyDir[1],.08)+20),O=ie(this.cascades,s.eye,this.fwd,h,g,T,Math.max(E,T*1.5),this.keyDir,this.shadowMapSize,4,.8,D);oe(this.planes,this.viewProjNJ);for(let e=0;e<O.count;e++)oe(this.planes.subarray((e+1)*24,(e+2)*24),O.viewProj.subarray(e*16,e*16+16));let k=this.frameData;k.set(this.viewProjNJ,16),k.set(this.prevViewProjNJ,32),k.set(this.invViewProj,48),k.set(this.view,64),k[80]=s.eye[0],k[81]=s.eye[1],k[82]=s.eye[2],k[83]=e.time,k[84]=this.keyDir[0],k[85]=this.keyDir[1],k[86]=this.keyDir[2],k[87]=0,k[88]=this.keyColor[0],k[89]=this.keyColor[1],k[90]=this.keyColor[2],k[91]=0,k[92]=c,k[93]=l,k[94]=1/c,k[95]=1/l,k[96]=f,k[97]=p,k[98]=this.prevJitter[0],k[99]=this.prevJitter[1],k[100]=this.frameIndex,k[101]=s.near,k[102]=a.exposure,k[103]=+!!this.historyValid,k[104]=this.proj[0],k[105]=this.proj[5],k[106]=+!!i.taa,k[107]=i.debugView,k[108]=s.eye[0],k[109]=s.eye[1],k[110]=s.eye[2],k[111]=_,this.writeFrame(0,this.viewProj);for(let e=0;e<O.count;e++)this.writeFrame(e+1,O.viewProj.subarray(e*16,e*16+16));let A=this.csmData;A.set(O.uvProj,0),A.set(O.spheres,64),A.set(O.info,80),A[96]=O.right[0],A[97]=O.right[1],A[98]=O.right[2],A[99]=O.count,A[100]=O.up[0],A[101]=O.up[1],A[102]=O.up[2],A[103]=0,r.writeBuffer(this.csmBuf,0,A);let j=this.envData,M=a.fog;j[0]=v[0],j[1]=v[1],j[2]=v[2],j[3]=a.sunDisc,j[4]=a.sunIntensity*x[0]*60,j[5]=a.sunIntensity*x[1]*60,j[6]=a.sunIntensity*x[2]*60,j[7]=0,j[8]=M.density,j[9]=M.heightFalloff,j[10]=M.baseHeight,j[11]=M.sunScatter,j[12]=M.patchiness,j[13]=M.startDistance,j[14]=M.maxOpacity,j[15]=i.ssr,j[16]=i.shadowMaxPenumbra,j[17]=i.contactShadows,j[18]=i.aoStrength,j[19]=i.shadowSoftness,r.writeBuffer(this.envBuf,0,j);let N=this.postData,P=0;for(let e=0,t=1;e<at;e++,t*=F)P+=t;N[0]=i.taa?i.sharpen:i.sharpen*.4,N[1]=a.bloom,N[2]=1/P,N[3]=+(i.tonemapper===`aces`),N[4]=i.vignette,N[5]=i.saturation,N[6]=i.contrast,N[7]=0,r.writeBuffer(this.postBuf,0,N),this.aoData[0]=i.aoRadius,this.aoData[1]=.615,this.aoData[2]=l/1440*220,this.aoData[3]=1.35,r.writeBuffer(this.aoBuf,0,this.aoData);let I=e.lights??this.emptyLights,L=Math.min(I.count,this.maxLights);L>0&&r.writeBuffer(this.lightBuf,0,I.data,0,L*8);let R=1+O.count;this.units.beginFrame(),this.shadowCull.groundY=this.terrain?this.terrain.minY:-1e3;for(let t of e.batches)this.units.prepare(t,this.planes,R,s.eye,this.fwd,this.proj[5],l,!this.historyValid,this.shadowCull);this.terrain?.prepare(s.eye,this.planes,R,_,i.terrainTrianglePx);let z=0,B=0,ee=this.ctx;ee.time=e.time;for(let t=0;t<O.count;t++){let n=S.beginRenderPass({label:`shadow-${t}`,colorAttachments:[],depthStencilAttachment:{view:this.shadowLayerViews[t],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`shadows`)});n.setBindGroup(0,this.frameBGs[t+1]);for(let r of e.batches)this.units.draw(n,r,t+1);this.terrain&&(z+=this.terrain.draw(n,t+1,!0),B+=this.terrain.drawCount(t+1)),ee.frameBindGroup=this.frameBGs[t+1];for(let e of this.hooks)e.shadow?.(n,ee,t);n.end()}ee.frameBindGroup=this.frameBGs[0];{let t={r:0,g:0,b:0,a:0},n=e=>({view:e,clearValue:t,loadOp:`clear`,storeOp:`store`}),r=S.beginRenderPass({label:`gbuffer`,colorAttachments:[n(this.vAlbedo),n(this.vNormal),n(this.vMaterial),n(this.vEmissive),n(this.vMotion)],depthStencilAttachment:{view:this.vDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`gbuffer`)});r.setBindGroup(0,this.frameBGs[0]);for(let t of e.batches)this.units.draw(r,t,0);for(let e of this.hooks)e.gbuffer?.(r,ee);this.terrain&&(r.setBindGroup(0,this.frameBGs[0]),z+=this.terrain.draw(r,0,!1),B+=this.terrain.drawCount(0)),r.end()}if(this.hooks.some(e=>e.decals)){let e=S.beginRenderPass({label:`decals`,colorAttachments:[{view:this.vAlbedo,loadOp:`load`,storeOp:`store`},{view:this.vEmissive,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`decals`)});e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.decals?.(e,ee);e.end()}let re=(e,t,n,r,i=e)=>{let a=S.beginRenderPass({label:e,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}],timestampWrites:this.timer.pass(i)});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3),a.end()};if(re(`gtao`,this.vAoRaw,this.gtaoPipe,this.bgGtao,`ao`),re(`ao-blur`,this.vAoBlur,this.aoBlurPipe,this.bgAoBlur,`ao`),re(`lighting`,this.vHdr,this.lightingPipe,this.bgLighting[u]),L>0||this.hooks.some(e=>e.forward)){let e=S.beginRenderPass({label:`forward`,colorAttachments:[{view:this.vHdr,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`lights+forward`)});L>0&&(e.setPipeline(this.lightVolPipe),e.setBindGroup(0,this.bgLightVol),e.draw(36,L)),e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.forward?.(e,ee);e.end()}i.taa?re(`taa`,this.vHistory[u],this.taaPipe,this.bgTaa[u]):S.copyTextureToTexture({texture:this.tHdr},{texture:this.tHistory[u]},[c,l]);for(let e=0;e<at;e++)re(`bloom-down`,this.vBloomDown[e],e===0?this.bloomFirstPipe:this.bloomDownPipe,this.bgBloomDown[u][e],`bloom`);for(let e=4;e>=0;e--)re(`bloom-up`,this.vBloomUp[e],this.bloomUpPipe,this.bgBloomUp[e],`bloom`);re(`final`,this.context.getCurrentTexture().createView(),this.finalPipe,this.bgFinal[u],`post`);let ae=this.timer.resolve(S);r.submit([S.finish()]),ae?.(),o.copy(this.prevViewProjNJ,this.viewProjNJ),this.prevJitter[0]=f,this.prevJitter[1]=p,this.historyValid=!0,this.frameIndex++;let H=this.stats;H.drawCalls=this.units.drawCalls+B+9+12,H.triangles=this.units.triangles+z,H.visibleInstances=this.units.visibleInstances,H.gpuMs=this.timer.ms,H.gpuTotalMs=this.timer.totalMs,H.gpuSerial=this.timer.serial,H.cpuMs=performance.now()-t}};function ut(e){return e=Math.imul(e^e>>>16,0x7feb352d),((e=Math.imul(e^e>>>15,0x846ca68b))^e>>>16)>>>0}var dt=(e,t)=>ut((Math.imul(e|0,0x9e3779b1)^ut(t|0))>>>0),ft=e=>(e>>>8)/16777216;function pt(e){let t=ut(e>>>0),n=ut(t^0x68bc21eb),r=ut(n^48610963),i=1,a=()=>{let e=(t+n|0)+i|0;return i=i+1|0,t=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+e|0,e>>>0};for(let e=0;e<12;e++)a();let o=()=>(a()>>>8)/16777216;return{u32:a,float:o,range:(e,t)=>e+(t-e)*o(),int:e=>Math.floor(o()*e),fork:()=>pt(a())}}function mt(e,t){let n=pt(e),r=t;if(r<=64){let e=new Float64Array(r*r),t=new Float64Array(r*r);for(let i=0;i<r*r;i++){let r=0,a=0,o=0;do r=n.range(-1,1),a=n.range(-1,1),o=r*r+a*a;while(o>1||o<.01);o=1/Math.sqrt(o),e[i]=r*o,t[i]=a*o}return{P:r,small:!0,tx:e,ty:t,perm:new Uint16Array}}let i=new Uint16Array(r*2+2),a=new Uint16Array(r);for(let e=0;e<r;e++)a[e]=e;for(let e=r-1;e>0;e--){let t=n.int(e+1),r=a[e];a[e]=a[t],a[t]=r}for(let e=0;e<r*2+2;e++)i[e]=a[e%r];let o=new Float64Array(r),s=new Float64Array(r);for(let e=0;e<r;e++){let t=0,r=0,i=0;do t=n.range(-1,1),r=n.range(-1,1),i=t*t+r*r;while(i>1||i<.01);i=1/Math.sqrt(i),o[e]=t*i,s[e]=r*i}return{P:r,small:!1,tx:o,ty:s,perm:i}}function ht(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=mt(e,t);if(r)return(e,t)=>{let r=Math.floor(e),o=Math.floor(t),s=r%n,c=o%n;s<0&&(s+=n),c<0&&(c+=n);let l=s+1===n?0:s+1,u=c+1===n?0:c+1,d=e-r,f=t-o,p=d*d*d*(d*(d*6-15)+10),m=f*f*f*(f*(f*6-15)+10),h=c*n+s,g=c*n+l,_=u*n+s,v=u*n+l,y=i[h]*d+a[h]*f,b=i[g]*(d-1)+a[g]*f,x=i[_]*d+a[_]*(f-1),S=i[v]*(d-1)+a[v]*(f-1),C=y+(b-y)*p;return(C+(x+(S-x)*p-C)*m)*1.5};let s=i,c=a;return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=r%n,l=i%n;a<0&&(a+=n),l<0&&(l+=n);let u=e-r,d=t-i,f=u*u*u*(u*(u*6-15)+10),p=d*d*d*(d*(d*6-15)+10),m=o[a],h=o[a+1],g=o[m+l],_=o[h+l],v=o[m+l+1],y=o[h+l+1],b=s[g]*u+c[g]*d,x=s[_]*(u-1)+c[_]*d,S=s[v]*u+c[v]*(d-1),C=s[y]*(u-1)+c[y]*(d-1),w=b+(x-b)*f;return(w+(S+(C-S)*f-w)*p)*1.5}}var gt=4096;new Int32Array(gt),new Int32Array(gt),new Float64Array(gt),new Float64Array(gt);function _t(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1;for(let u=0;u<r;u++)s+=o*e(t*l+u*17.31,n*l-u*9.73),c+=o,o*=a,l*=i;return s/c}function vt(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1,u=1;for(let d=0;d<r;d++){let r=e(t*l+d*31.7,n*l+d*12.9);r=1-(r<0?-r:r),r*=r,s+=o*r*u,c+=o,u=r,o*=a,l*=i}return s/c}function yt(e,t){let n=pt(e),r=new Float32Array(t*t),i=new Float32Array(t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)r[e]=n.float(),i[e]=n.float(),a[e]=n.float();return{px:r,py:i,ph:a}}function bt(e,t){let{px:n,py:r,ph:i}=yt(e,t);return(e,a,o)=>{let s=Math.floor(e),c=Math.floor(a),l=s%t,u=c%t;l<0&&(l+=t),u<0&&(u+=t);let d=(l===0?t:l)-1,f=l+1===t?0:l+1,p=1e9,m=1e9,h=0;for(let o=-1;o<=1;o++){let g=u+o;g<0?g+=t:g>=t&&(g-=t);let _=g*t,v=c+o;for(let t=-1;t<=1;t++){let o=_+(t<0?d:t>0?f:l),c=s+t+n[o]-e,u=v+r[o]-a,g=c*c+u*u;g<p?(m=p,p=g,h=i[o]):g<m&&(m=g)}}o[0]=Math.sqrt(p),o[1]=Math.sqrt(m),o[2]=h}}new Int32Array(gt),new Int32Array(gt),new Int32Array(gt),new Float64Array(gt);var G=(e,t,n)=>{let r=(n-e)/(t-e);return(r=r<0?0:r>1?1:r)*r*(3-2*r)},xt=e=>e<0?0:e>1?1:e,St=(e,t,n)=>e+(t-e)*n,Ct=2.6,wt={Free:0,Growing:1,Settled:2,Receding:3},Tt=8,Et=new Int32Array,en=new Float32Array;function tn(e){let t=e*.3;return t<5?5:t>12?12:t}function nn(e){let t=e.size,r=e.cell??1,i=Math.round(t/r),a=i*i,o=t*.5,s=(e.growSpeed??2.4)*n,c=(e.recedeSpeed??3.2)*n,l=new Float32Array(a),u=new Float32Array(a);{let t=e.seed??1,n=ht(t*2+101),a=ht(t*2+202),s=e.resistance;for(let e=0;e<i;e++)for(let t=0;t<i;t++){let c=-o+(t+.5)*r,d=-o+(e+.5)*r,f=e*i+t,p=_t(n,c/19,d/19,3)*1.25;p=p<-1?-1:p>1?1:p;let m=_t(a,c/5.5,d/5.5,2)*1.25;m=m<-1?-1:m>1?1:m;let h=1+.3*p;s&&(h*=1+s[f]),l[f]=h,u[f]=2*m}}let d=new Float32Array(a*2).fill(-8),f=new Uint8Array(a*4).fill(255),p=new Float32Array(a*2).fill(-8),m=new Uint8Array(a*2).fill(255),h=new Float32Array(2048),g=Array(255).fill(null),_=[],v={x0:0,z0:0,x1:-1,z1:-1,empty:!0},y={x0:0,z0:0,x1:-1,z1:-1,empty:!0},b=0,x=new Float32Array,S=(e,t)=>{e.empty?(e.x0=t.x0,e.z0=t.z0,e.x1=t.x1,e.z1=t.z1,e.empty=!1):(t.x0<e.x0&&(e.x0=t.x0),t.z0<e.z0&&(e.z0=t.z0),t.x1>e.x1&&(e.x1=t.x1),t.z1>e.z1&&(e.z1=t.z1))},C=e=>{S(v,e),S(y,e)},w=e.height,T=e.stepHeight??1.6,E=e.heightPenalty??5,D=(e,t,n,i,a,s)=>{let c=-o+(t+.5)*r-i,d=-o+(n+.5)*r-a,f=Math.sqrt(c*c+d*d)*l[e]+u[e];if(w){let t=w[e]-s;t<0&&(t=-t),t>T&&(f+=(t-T)*E)}return f},O=(e,t)=>{if(!w)return 0;let n=Math.floor((e+o)/r),a=Math.floor((t+o)/r);return n=n<0?0:n>i-1?i-1:n,a=a<0?0:a>i-1?i-1:a,w[a*i+n]},k=(e,t)=>{let n=t*Tt|0;return t<0?0:(n>=e.bucketEnd.length&&(n=e.bucketEnd.length-1),e.bucketEnd[n])};function A(e){let t=e*8,n=h[t],a=h[t+1],s=tn(h[t+2])+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);if(c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1),!(l<c||d<u)){for(let t=u;t<=d;t++)for(let u=c;u<=l;u++){let c=-o+(u+.5)*r,l=-o+(t+.5)*r,d=c-n,p=l-a,m=d*d+p*p;if(m>s*s)continue;let g=(t*i+u)*4+2,_=f[g];if(_!==255&&_!==e){let e=_*8,t=c-h[e],n=l-h[e+1];if(t*t+n*n<=m)continue}f[g]=e}C({cells:Et,dist:en,bucketEnd:Et,x0:c,z0:u,x1:l,z1:d,nPrev:0,minDist:0})}}function j(e){let t=e*8,n=h[t],a=h[t+1],s=tn(h[t+2])+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1);for(let t=u;t<=d;t++)for(let n=c;n<=l;n++){let r=(t*i+n)*4+2;f[r]===e&&(f[r]=255)}for(let t=0;t<255;t++)t!==e&&g[t]&&A(t)}function M(e){let t=0;for(;t<_.length&&_[t]<e;)t++;_[t]!==e&&_.splice(t,0,e)}let N={team:-1,amount:0};return{size:t,cell:r,res:i,margin:d,owner:f,sources:h,dirty:v,get tick(){return b},get activeCount(){return _.length},addSource:function(e,t,n,a,s=-4){let c=-1;for(let e=0;e<255;e++)if(g[e]===null){c=e;break}if(c<0)return-1;n=+!!n;let l=a+8,u=(l+2)/.7+r,d=Math.floor((e-u+o)/r),f=Math.floor((e+u+o)/r),p=Math.floor((t-u+o)/r),m=Math.floor((t+u+o)/r);d<0&&(d=0),p<0&&(p=0),f>i-1&&(f=i-1),m>i-1&&(m=i-1);let _=(l*Tt|0)+2,v=new Int32Array(_),y=0,S=1e9,C=O(e,t),w=f-d+1,T=w*(m-p+1);x.length<T&&(x=new Float32Array(T));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let a=D(n*i+r,r,n,e,t,C);x[(n-p)*w+r-d]=a,a>=l||(v[a<=0?0:a*Tt|0]++,y++,a<S&&(S=a))}let E=new Int32Array(_),k=0;for(let e=0;e<_;e++){let t=v[e];v[e]=k,k+=t,E[e]=k}let j=new Int32Array(y),N=new Float32Array(y),P=i,F=i,I=-1,L=-1;for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*i+t,r=x[(e-p)*w+t-d];if(r>=l)continue;let a=v[r<=0?0:r*Tt|0]++;j[a]=n,N[a]=r,t<P&&(P=t),t>I&&(I=t),e<F&&(F=e),e>L&&(L=e)}g[c]={cells:j,dist:N,bucketEnd:E,x0:P,z0:F,x1:I,z1:L,nPrev:0,minDist:y?S:0};let R=c*8;return h[R]=e,h[R+1]=t,h[R+2]=a,h[R+3]=s<a?s:a,h[R+4]=n,h[R+5]=wt.Growing,h[R+6]=b,h[R+7]=b,M(c),A(c),c},removeSource:function(e){let t=g[e];if(!t)return;let n=e*8,r=h[n+5];if(r!==wt.Receding){if(r===wt.Settled){let r=h[n+4],a=h[n],o=h[n+1],s=h[n+2]+8,c=[];for(let t=0;t<255;t++){if(t===e||!g[t])continue;let n=t*8;if(h[n+5]!==wt.Settled||h[n+4]!==r)continue;let i=h[n]-a,l=h[n+1]-o,u=(s+h[n+2]+8+4)/.7+2;i*i+l*l<u*u&&c.push(t)}let l=t.cells;for(let e=0;e<l.length;e++){let t=l[e],n=t%i,a=(t-n)/i,o=-8,s=255;for(let e=0;e<c.length;e++){let r=c[e]*8,i=h[r+2]-D(t,n,a,h[r],h[r+1],O(h[r],h[r+1]));i>o&&(o=i,s=c[e])}p[t*2+r]=o,m[t*2+r]=s}t.nPrev=l.length,M(e)}h[n+5]=wt.Receding,h[n+7]=b}},step:function(){b++,v.empty=!0,v.x1=-1,v.z1=-1;let e=_.length;if(e===0)return;for(let t=0;t<e;t++){let e=_[t],n=g[e],r=h[e*8+4],i=n.cells,a=n.nPrev;for(let e=0;e<a;e++){let t=i[e],n=t*2+r;d[n]=p[n],f[t*4+r]=m[n]}C(n)}let t=0;for(let n=0;n<e;n++){let e=_[n],r=g[e],i=e*8,a=h[i+4],o=h[i+3];h[i+5]===wt.Growing?(o+=s)>=h[i+2]&&(o=h[i+2],t++):(o-=c)<=r.minDist-8&&t++,h[i+3]=o;let l=r.cells,u=r.dist,p=k(r,o+8);for(let t=0;t<p;t++){let n=o-u[t],r=l[t],i=r*2+a;n>d[i]&&(d[i]=n,f[r*4+a]=e)}r.nPrev=p}if(t>0)for(let e=_.length-1;e>=0;e--){let t=_[e],n=g[t],r=t*8,i=h[r+4];if(h[r+5]===wt.Growing){if(h[r+3]<h[r+2])continue;let e=h[r+2],a=n.cells,o=n.dist;for(let n=0;n<a.length;n++){let r=e-o[n],s=a[n]*2+i;r>p[s]&&(p[s]=r,m[s]=t)}h[r+5]=wt.Settled,h[r+7]=b,n.nPrev=0}else{if(h[r+3]>n.minDist-8)continue;h[r+5]=wt.Free,h[r+7]=b,g[t]=null,j(t)}_.splice(e,1)}},sample:function(e,t,n=N){let a=(e+o)/r-.5,s=(t+o)/r-.5,c=i-1;a=a<0?0:a>c?c:a,s=s<0?0:s>c?c:s;let l=a|0,u=s|0;l>=c&&(l=c-1),u>=c&&(u=c-1);let f=a-l,p=s-u,m=(u*i+l)*2,h=i*2,g=(1-f)*(1-p),_=f*(1-p),v=(1-f)*p,y=f*p,b=d[m]*g+d[m+2]*_+d[m+h]*v+d[m+h+2]*y,x=d[m+1]*g+d[m+3]*_+d[m+h+1]*v+d[m+h+3]*y,S=x+Ct,C=b+Ct,w=b-(S>0?S:0),T=x-(C>0?C:0),E=(w>=T?w:T)/1;return n.amount=E<0?0:E>1?1:E,n.team=E>0?w>=T?0:1:-1,n},takeDirty:function(e){return y.empty?(e.empty=!0,!1):(e.x0=y.x0,e.z0=y.z0,e.x1=y.x1,e.z1=y.z1,e.empty=!1,y.empty=!0,!0)},hash:function(){let e=0x811c9dc5,t=new Uint32Array(d.buffer,d.byteOffset,d.length);for(let n=0;n<t.length;n++)e=Math.imul(e^t[n],16777619)>>>0;for(let t=0;t<f.length;t++)e=Math.imul(e^f[t],16777619)>>>0;let n=new Uint32Array(h.buffer,h.byteOffset,h.length);for(let t=0;t<n.length;t++)e=Math.imul(e^n[t],16777619)>>>0;return e}}}var rn={droplets:22e4,maxLife:72,inertia:.08,capacity:.22,minCapacity:.004,erodeSpeed:.3,depositSpeed:.28,evaporate:.018,gravity:5,radius:2.4,maxErode:.12,maxSpeed:7};function an(e,t,n,r,i,a,o){let s=Math.ceil(o.radius),c=[],l=[],u=0;for(let e=-s;e<=s;e++)for(let n=-s;n<=s;n++){let r=Math.sqrt(n*n+e*e);if(r<o.radius){let i=o.radius-r;c.push(e*t+n),l.push(i),u+=i}}let d=new Int32Array(c),f=new Float32Array(l.map(e=>e/u)),p=d.length,m=s+1,h=t-s-2,g=1/n,{eroded:_,deposited:v,flow:y}=i,b=(n,i)=>{let s=n,c=i,l=0,u=0,b=1,x=1,S=0;for(let n=0;n<o.maxLife;n++){let n=Math.floor(s),i=Math.floor(c),C=s-n,w=c-i,T=i*t+n,E=e[T],D=e[T+1],O=e[T+t],k=e[T+t+1],A=(D-E)*(1-w)+(k-O)*w,j=(O-E)*(1-C)+(k-D)*C,M=(E*(1-C)+D*C)*(1-w)+(O*(1-C)+k*C)*w;l=l*o.inertia-A*(1-o.inertia),u=u*o.inertia-j*(1-o.inertia);let N=l*l+u*u;if(N<1e-14&&(l=a.range(-1,1),u=a.range(-1,1),N=l*l+u*u+1e-9),N=1/Math.sqrt(N),l*=N,u*=N,s+=l,c+=u,s<m||s>=h||c<m||c>=h)break;let P=Math.floor(s),F=Math.floor(c),I=s-P,L=c-F,R=F*t+P,z=(e[R]*(1-I)+e[R+1]*I)*(1-L)+(e[R+t]*(1-I)+e[R+t+1]*I)*L-M,B=-z*g*b*x*o.capacity;if(B<o.minCapacity&&(B=o.minCapacity),S>B||z>0){let n=z>0?z<S?z:S:(S-B)*o.depositSpeed;S-=n,e[T]+=n*(1-C)*(1-w),e[T+1]+=n*C*(1-w),e[T+t]+=n*(1-C)*w,e[T+t+1]+=n*C*w,v[T]+=n}else{let t=(B-S)*o.erodeSpeed;t>-z&&(t=-z),t>o.maxErode&&(t=o.maxErode);let n=0;for(let i=0;i<p;i++){let a=T+d[i],o=t*f[i]*(1-r[a]);e[a]-=o,n+=o}S+=n,_[T]+=n}let ee=b*b-z*o.gravity;(b=ee>0?Math.sqrt(ee):0)>o.maxSpeed&&(b=o.maxSpeed),x*=1-o.evaporate,y[R]+=x}},x=h-m-1,S=o.droplets>>1,C=t-1;for(let r=0;r<S;r++){let r=0,i=0;for(let o=0;o<4;o++){r=m+a.float()*x,i=m+a.float()*x;let o=Math.floor(i)*t+Math.floor(r),s=e[o+1]-e[o-1],c=e[o+t]-e[o-t];if(s*s+c*c>.02*n*n*4||a.float()<.25)break}b(r,i),b(C-r,C-i)}}function on(e,t,n,r,i,a,o,s=.45){let c=[-1,1,-t,t,-t-1,-t+1,t-1,t+1],l=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2].map(e=>e*n),u=a.talus;for(let n=0;n<o;n++){let a=!(n&1);for(let n=1;n<t-1;n++){let o=a?n:t-1-n;for(let n=1;n<t-1;n++){let d=a?n:t-1-n,f=o*t+d,p=e[f],m=0,h=-1,g=1;for(let t=0;t<8;t++){let n=f+c[t],r=(p-e[n])/l[t];r>m&&(m=r,h=n,g=l[t])}if(h<0)continue;let _=r(f,p);if(m<=_)continue;let v=(m-_)*g*.5*s*(1-i[f]);e[f]=p-v,e[h]+=v,u[h]+=v}}}}var sn={GrassClump:0,FlowerDrift:1,Shrub:2,Boulder:3,Pine:4,Maple:5},cn=.7071067811865476,ln=1.25,un=.03;function dn(e,t,n,r){let i=Math.floor((n+t*.5)/e.cell),a=Math.floor((r+t*.5)/e.cell);return i<0||a<0||i>=e.res||a>=e.res?!1:e.data[a*e.res+i]===1}function fn(e,n={}){let r=performance.now(),i={},a=r,o=e=>{let t=performance.now();i[e]=Math.round((t-a)*10)/10,a=t},s=n.size??384,c=n.spacing??.25,l=n.erosion??1,u=n.vegetation??1,d=Math.round(s/c)+1,f=Math.max(1,Math.round(.5/c));for(;f>1&&(d-1)%f!=0;)f--;let p=(d-1)/f+1,m=c*f,h=s/384,g=h<1?h:1,_=s*.5,v=pt(e),y=ht(v.u32()),b=ht(v.u32()),x=ht(v.u32()),S=ht(v.u32()),C=ht(v.u32()),w=ht(v.u32()),T=(e,t,n)=>(e(t,n)+e(-t,-n))*cn,E=(e,t,n,r)=>(_t(e,t,n,r)+_t(e,-t,-n,r))*cn,D={x:-118,z:-118,ox:-.7071067811865476,oz:-.7071067811865476,r:40,h:9,w:3.2,wob:5,und:.3},O={x:-124,z:-36,ox:-1,oz:0,r:35,h:4.5,w:2.4,wob:4,und:.3},k=[O,D,{x:-30,z:-12,ox:0,oz:0,r:15,h:7.5,w:2.6,wob:6,und:1.2},{x:-80,z:24,ox:0,oz:0,r:9,h:5.5,w:2.2,wob:4,und:1},{x:-6,z:-92,ox:0,oz:0,r:10,h:6,w:2.2,wob:4,und:1},{x:72,z:-112,ox:0,oz:0,r:8,h:5,w:2,wob:3.5,und:.9}],A=(e,t)=>{let n=1/Math.sqrt(e*e+t*t);return[e*n,t*n]},[j,M]=A(O.x-D.x,O.z-D.z),[N,P]=A(1,.32),F=[{ax:D.x+j*31,az:D.z+M*31,bx:D.x+j*52,bz:D.z+M*52,ha:D.h,hb:O.h,hw:6.5},{ax:O.x+N*27,az:O.z+P*27,bx:O.x+N*55,bz:O.z+P*55,ha:O.h,hb:.3,hw:9.5}],I=[[`main`,D.x-4,D.z-4,-.7071067811865476,-.7071067811865476],[`natural`,O.x+2,O.z+2,-1,0],[`third`,-36,-130,0,-1],[`pocket`,-126,80,-1,0],[`mid`,34,-56,.35,-.94]],L=I.filter(e=>e[0]!==`main`&&e[0]!==`natural`),R=e=>15*(y(e/75+9.1,3.7)-y(-e/75+9.1,3.7))+5*(b(e/24+2.3,7.9)-b(-e/24+2.3,7.9)),[z,B]=[F[0],F[1]],ee=[[D.x-4,D.z-4,z.ax,z.az,z.bx,z.bz,O.x+4,O.z+2,B.ax,B.az,B.bx+4,B.bz+1,-50,-31,-19,-35,0,0],[B.bx+4,B.bz+1,-57,-60,-45,-100,-36,-126],[B.bx+4,B.bz+1,-97,18,-117,54,-126,78],[-19,-35,10,-53,34,-56]],te=[];for(let e of ee)for(let t=0;t+3<e.length;t+=2)te.push(e[t],e[t+1],e[t+2],e[t+3]);let ne=(e,t)=>{let n=1e9;for(let r=0;r<te.length;r+=4){let i=te[r],a=te[r+1],o=te[r+2]-i,s=te[r+3]-a,c=((e-i)*o+(t-a)*s)/(o*o+s*s);c=c<0?0:c>1?1:c;let l=e-i-o*c,u=t-a-s*c,d=l*l+u*u;d<n&&(n=d)}return Math.sqrt(n)},re=bt(v.u32(),64),ie=new Float64Array(3),V=p*p,ae=new Float32Array(V),H=new Float32Array(V),oe=new Float32Array(V),se=new Float32Array(V),U=new Float32Array(V),ce=(e,t)=>1.8*E(y,e/105,t/105,3)+.34*E(b,e/26,t/26,2),le=e=>{let t=R(e);return ce((e+t)*cn,(t-e)*cn)-1.3-.5},ue=e=>2.7+.8*(b(e/17+3.3,5.1)+b(-e/17+3.3,5.1)),de=e=>G(.12,.42,(b(e/13+8.8,2.2)+b(-e/13+8.8,2.2))*cn),fe=new Float32Array(V),pe=new Float32Array(V),me=new Float32Array(V),he=1/h;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*he;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*he,i=e*p+n,a=1.8*E(y,r/105,t/105,3)+.34*E(b,r/26,t/26,2),o=(r-t)*cn,c=(r+t)*cn-R(o),l=Math.abs(c);se[i]=l,a-=1.3*(1-G(3,40,l));let u=0,d=0,f=99;for(let e=0;e<L.length;e++){let n=L[e];for(let e=1;e>=-1;e-=2){let i=r*e-n[1],o=t*e-n[2],s=i*i+o*o;if(s>784)continue;let c=1-G(13,27,Math.sqrt(s));a=St(a,.35,c*.7),c*.7>u&&(u=c*.7)}}if(l<14){let e=le(o),n=ue(o),s=de(o),u=l+.55*T(x,r/3.1+7,t/3.1+2);a=St(a,e+.42+.2*T(x,r/6.5,t/6.5),(1-G(n+1,n+7.5,l))*.85);let d=(c-.45*n*(b(o/21+4.2,1.7)-b(-o/21+4.2,1.7))*1.6)/n,f=.55+.5*(1-(d*d>1?1:d*d)),p=G(.05,.5,T(x,r/5.3+31,t/5.3+13))*G(.25,.9,d*d);f-=.55*p,f=St(f,.16+.12*T(x,r/1.9,t/1.9),s*.85);let m=1-G(n-.1,n+.75,u);a=St(a,e-f,m),U[i]=m}if(l<13){let e=o>=0?1:-1;re(r*e/4.2+300,t*e/4.2+300,ie);let n=.26*(1-G(3,13,l))*(.75+.25*G(.5,3.5,l));if(ie[2]<n){let e=ie[2]/n,t=.11+.36*e*e,r=ie[0]/t;if(r<1){let e=Math.sqrt(1-r*r);a+=(.45+1.9*t)*e,ae[i]=G(0,.35,e),u=1}}}for(let e=0;e<k.length;e++){let n=k[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=i-n.x,c=o-n.z,l=s*n.ox+c*n.oz;l=l<0?0:l>70?70:l,s-=n.ox*l,c-=n.oz*l;let d=s*s+c*c,f=n.r+n.wob+n.w+1;if(d>f*f)continue;let p=Math.sqrt(d)-n.r+n.wob*_t(S,i/21+n.x,o/21+n.z,2),m=G(n.w,-n.w,p);m=m*(2-m)*.6+m*.4;let h=n.h+n.und*_t(b,i/17+7.7,o/17+3.1,2);if(a=St(a,h,m),n.und<.5){let e=G(2,-6,p)*.55;e>u&&(u=e)}}}for(let e=0;e<F.length;e++){let n=F[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=n.bx-n.ax,c=n.bz-n.az,l=Math.sqrt(s*s+c*c);s/=l,c/=l;let d=(i-n.ax)*s+(o-n.az)*c;if(d<-8||d>l+8)continue;let f=Math.abs((i-n.ax)*-c+(o-n.az)*s),p=1.2*S(i/9+4.4,o/9+1.3);if(f>n.hw+6)continue;let m=(1-G(n.hw-1+p,n.hw+4.5+p,f))*G(-7,-1,d)*(1-G(l+1,l+7,d)),h=xt(d/l),g=St(n.ha,n.hb,St(h,h*h*(3-2*h),.35));a=St(a,g,m),m>u&&(u=m)}}{let e=2.3*(b(r/23+5.5,t/23+1.5)-b(-r/23+5.5,-t/23+1.5)),n=2.3*(b(r/23+9.5,t/23+7.5)-b(-r/23+9.5,-t/23+7.5)),i=Math.min(ne(r+e,t+n),ne(-r-e,-t-n));if(f=i,i<8){let e=.9*x(r/4.1+20,t/4.1)+.5*x(r/1.3,t/1.3+20),n=.55+.45*G(-.1,.35,b(r/6+3,t/6+8)),o=i+.5*e-.95*n;o<0&&(o=-o*(.4+.6*n)),d=(1-G(.3,1.05,o))*(.8+.2*G(-.4,.2,b(r/9,t/9))),a-=.1*(1-G(.5,3,i))}}let m=r*r,h=t*t,_=m*m,v=h*h,w=Math.sqrt(Math.sqrt(Math.sqrt(_*_+v*v)))-161+15*E(S,r/47,t/47,3);if(w>-1){let e=G(4.5,19,l),n=G(-1,15,w),i=xt(w/34),o=(vt(C,r/52,t/52,4)+vt(C,-r/52,-t/52,4))*.5;a+=(12.5*n+i*(7+24*o)+n*1.6*E(b,r/13,t/13,2))*e}H[i]=a*g,oe[i]=u,fe[i]=d,pe[i]=f,me[i]=.5*y(r/37+1.1,t/37+8.2)+.12*x(r/6,t/6)}}o(`layout`);let ge={eroded:new Float32Array(V),deposited:new Float32Array(V),flow:new Float32Array(V),talus:new Float32Array(V)},_e=(e,t)=>{let n=t*.42+me[e];return n-=Math.floor(n),.72+1.5*G(.3,.7,n<.5?n*2:2-n*2)},ve=H.slice();if(l>0){let t=pt(e^5352254);on(H,p,m,_e,oe,ge,5);let n={...rn};n.droplets=Math.round(rn.droplets*(V/591361)*l),an(H,p,m,oe,ge,t,n),o(`hydraulic`),on(H,p,m,_e,oe,ge,10),o(`thermal`)}for(let e=0;e<V;e++){let t=ae[e]>U[e]*.9?ae[e]:U[e]*.9;t>0&&(H[e]=St(H[e],ve[e],t))}let ye=e=>{let t=e.length;for(let n=0,r=t-1;n<r;n++,r--){let t=(e[n]+e[r])*.5;e[n]=t,e[r]=t}};ye(H),ye(ae),ye(U),ye(pe),ye(ge.flow),ye(ge.deposited),ye(ge.talus),ye(ge.eroded);{let e=new Float32Array(V);for(let t=0;t<2;t++){e.set(H);for(let t=1;t<p-1;t++)for(let n=1;n<p-1;n++){let r=t*p+n,i=e[r+1]-e[r-1],a=e[r+p]-e[r-p],o=(1-G(.12,.45,Math.sqrt(i*i+a*a)/(2*m)))*.7*(1-U[r]);if(o<=0)continue;let s=(e[r-1]+e[r+1]+e[r-p]+e[r+p])*.25;H[r]=St(e[r],s,o)}}}o(`symmetrize`);let be=new Float32Array(V),xe=new Float32Array(V);for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=e*p+t,r=t>0?n-1:n,i=t<p-1?n+1:n,a=e>0?n-p:n,o=e<p-1?n+p:n,s=(H[i]-H[r])/((i-r)*m||m),c=(H[o]-H[a])/((o-a)/p*m||m);be[n]=Math.sqrt(s*s+c*c);let l=t>=3?n-3:n,u=t<p-3?n+3:n,d=e>=3?n-3*p:n,f=e<p-3?n+3*p:n;xe[n]=(H[l]+H[u]+H[d]+H[f])*.25-H[n]}let Se=1e-6;for(let e=0;e<V;e++)ge.flow[e]>Se&&(Se=ge.flow[e]);let W={res:p,grass:new Uint8Array(V),soil:new Uint8Array(V),rock:new Uint8Array(V),scree:new Uint8Array(V),wet:new Uint8Array(V),ao:new Uint8Array(V),cavity:new Uint8Array(V),flow:new Uint8Array(V),track:new Uint8Array(V),flower:new Uint8Array(V),grassLong:new Uint8Array(V),dry:new Uint8Array(V),flowerHue:new Uint8Array(V),clover:new Uint8Array(V)},Ce=e=>(e=e*255+.5)<0?0:e>255?255:e|0;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*he;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*he,i=e*p+n,a=be[i],o=H[i]/g,c=T(x,r/7.3,t/7.3),l=E(b,r/31,t/31,3),u=T(x,r/2.9+40,t/2.9),d=Math.sqrt(ge.flow[i]/Se),f=ge.talus[i],m=ge.deposited[i],h=G(.62,.98,a+.14*c+.06*u);h=Math.max(h,G(19,30,o+5*l)*.85),h=Math.max(h,G(.25,.9,ge.eroded[i]*2.2)*G(.3,.6,a)*.8),h=Math.max(h,ae[i]);let _=se[i],v=1-G(7,10,_);h=St(h,ae[i],v);let S=Math.max(G(.36,.6,a+.1*u)*(.35+.65*G(.02,.35,f)),G(.15,.9,f)*.9);S=Math.max(S,G(.25,1,m*2)*G(.12,.3,a)*.7),S*=(1-h)*(1-.85*v);let C=1-G(1.3,5.2,_+1.5*c);C=Math.max(C,G(.3,.75,d)*(1-G(.1,.4,a))*.8),C*=1-G(8,13,o);let D=(1-G(2.4,6,_+2.5*c))*.9,O=xt(1-pe[i]/4)*(1-h),k=G(.4,.56,T(x,r/2.6+9,t/2.6+4))*G(.2,.5,l+.3*c);D=Math.max(D,k*.6),D=Math.max(D,G(.22,.4,a)*.6),D=Math.max(D,G(.12,.55,m)*.5),D=Math.max(D,G(14,22,o+4*l)*.7),D*=(1-h)*(1-S)*(1-C);let A=xt((1-h)*(1-S)*(1-C)-D);W.rock[i]=Ce(h),W.scree[i]=Ce(S),W.wet[i]=Ce(C),W.soil[i]=Ce(D),W.grass[i]=Ce(A),W.track[i]=Ce(O);{let e=1-G(4,22,_),n=E(y,r/61+17,t/61+5,3),a=xt(G(-.12,.3,n+.45*E(b,r/23+41,t/23+9,2))*.85+.5*e+.9*G(128,86,xe[i]*300+128)-.7*G(.3,.9,1-pe[i]/6)),o=xt(G(.02,.4,E(b,r/39+70,t/39+23,3)-.3*n)*(1-.75*a)*(1-e));W.grassLong[i]=Ce(a),W.dry[i]=Ce(o),W.clover[i]=Ce(G(.3,.5,T(x,r/9.5+3,t/9.5+77))*(1-o)*(1-.6*a)),W.flowerHue[i]=Ce(.5+.9*E(w,r/44+3.3,t/44+8.1,2))}{let e=G(-.08,.36,_t(w,r/21+11,t/21+4,2))*G(-.3,.25,w(r/5.5+60,t/5.5+13));W.flower[i]=Ce(e*G(.7,.95,A)*(1-G(.02,.2,fe[i])))}W.cavity[i]=Ce(.5-xe[i]*1.4),W.flow[i]=Ce(d)}}o(`masks`);{let e=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],t=[1,2,4,6,9,13,18,25,34,46],n=W.ao;for(let r=0;r<p;r++)for(let i=0;i<p;i++){let a=r*p+i,o=H[a],s=0;for(let n=0;n<8;n++){let a=e[n][0],c=e[n][1],l=(n<4?1:Math.SQRT2)*m,u=0;for(let e=0;e<t.length;e++){let n=i+a*t[e],s=r+c*t[e];if(n<0||s<0||n>=p||s>=p)break;let d=(H[s*p+n]-o)/(t[e]*l);d>u&&(u=d)}s+=u*u/(1+u*u)}n[a]=Ce(1-s/8)}}o(`ao`);let we=new Float32Array(d*d);{let e=new Int32Array(d),t=new Float32Array(d*4);for(let n=0;n<d;n++){let r=n/f,i=Math.min(p-2,Math.floor(r)),a=r-i;e[n]=i,t[n*4]=((-a+2)*a-1)*a*.5,t[n*4+1]=((3*a-5)*a*a+2)*.5,t[n*4+2]=((-3*a+4)*a+1)*a*.5,t[n*4+3]=(a-1)*a*a*.5}let n=new Float32Array(p*d);for(let r=0;r<p;r++){let i=r*p;for(let a=0;a<d;a++){let o=e[a],s=a*4,c=H[i+(o>0?o-1:0)],l=H[i+o],u=H[i+o+1],f=H[i+(o+2<p?o+2:p-1)];n[r*d+a]=c*t[s]+l*t[s+1]+u*t[s+2]+f*t[s+3]}}for(let r=0;r<d;r++){let i=e[r],a=r*4,o=(i>0?i-1:0)*d,c=i*d,l=(i+1)*d,u=(i+2<p?i+2:p-1)*d,m=t[a],_=t[a+1],v=t[a+2],y=t[a+3],b=(r/(d-1)-.5)*s*he,S=Math.min(p-1,Math.round(r/f))*p;for(let e=0;e<d;e++){let t=(e/(d-1)-.5)*s*he,i=S+Math.min(p-1,Math.round(e/f)),a=W.rock[i]/255,w=W.scree[i]/255,T=oe[i],E=(.035+.2*a+.07*w)*(1-.8*T)*(x(t/2.3,b/2.3)*.65+x(t/.9+31,b/.9+17)*.35);a>.02&&(E+=a*(1-T)*.3*(vt(C,t/7.5+3,b/7.5+9,3)-.45));let D=n[o+e]*m+n[c+e]*_+n[l+e]*v+n[u+e]*y+E*g;if(a>.05&&T<.5){let e=un*Math.abs(t+b)*cn*h,n=(D+e)/ln,r=Math.floor(n),i=r%5;i<0&&(i+=5);let o=i===1||i===4?r-1:r,s=i===2?1:2,c=(o+s*G(.38,.62,(n-o)/s+.3*x(t/8.5+13,b/8.5+o*1.7)))*ln-e;D=St(D,c,a*.6)}we[r*d+e]=D}}ye(we)}let Te={size:s,res:d,heights:we};o(`upsample`);let Ee=Math.round(+s),et=new Uint8Array(Ee*Ee);{let e=1/m;for(let t=0;t<Ee;t++)for(let n=0;n<Ee;n++){let r=(-_+(n+.5)*1)*he,i=(-_+(t+.5)*1)*he,a=r*r,o=i*i,s=a*a,c=o*o;if(Math.sqrt(Math.sqrt(Math.sqrt(s*s+c*c)))>176)continue;let l=Math.floor(n*e),u=Math.floor(t*e),d=Math.min(p-1,Math.ceil((n+1)*e)),f=Math.min(p-1,Math.ceil((t+1)*e)),m=0;for(let e=u;e<=f;e++)for(let t=l;t<=d;t++){let n=e*p+t,r=se[n]<6.5&&ae[n]<.2?be[n]*.3:be[n];r>m&&(m=r)}m<.52&&(et[t*Ee+n]=1)}let t=Ee*Ee;for(let e=0,n=t-1;e<n;e++,n--){let t=et[e]&et[n];et[e]=t,et[n]=t}}let tt=new Uint8Array(Ee*Ee);{let e=Math.floor((I[0][1]*h+_)/1),t=Math.floor((I[0][2]*h+_)/1),n=new Int32Array(Ee*Ee),r=0,i=t*Ee+e;for(et[i]&&(n[r++]=i,tt[i]=1);r>0;){let e=n[--r],t=e%Ee,i=(e-t)/Ee;t>0&&et[e-1]&&!tt[e-1]&&(tt[e-1]=1,n[r++]=e-1),t<Ee-1&&et[e+1]&&!tt[e+1]&&(tt[e+1]=1,n[r++]=e+1),i>0&&et[e-Ee]&&!tt[e-Ee]&&(tt[e-Ee]=1,n[r++]=e-Ee),i<Ee-1&&et[e+Ee]&&!tt[e+Ee]&&(tt[e+Ee]=1,n[r++]=e+Ee)}}let nt={res:Ee,cell:1,data:tt};o(`walk`);let rt=[],it=[],at=[],ot=.9702957262759965,st=.24192189559966773;for(let e=1;e>=-1;e-=2){let n=e===1?0:1;for(let r of I){let i=r[1]*h*e,a=r[2]*h*e,o=rt.length;rt.push({kind:r[0],team:n,x:i,y:t(Te,i,a),z:a}),r[0]===`main`&&at.push({team:n,x:i,y:t(Te,i,a),z:a});let s=1/Math.sqrt(r[3]*r[3]+r[4]*r[4]),c=r[3]*s*e,l=r[4]*s*e,u=.992546151641322,d=.12186934340514748,f=c,p=l;for(let e=0;e<7;e++){let e=f*u+p*d,t=-f*d+p*u;f=e,p=t}let m=12.5*h;for(let e=0;e<8;e++){let n=m+(e&1?1.4*h:0),r=i+f*n,s=a+p*n;it.push({kind:`crystal`,base:o,x:r,y:t(Te,r,s),z:s});let c=f*ot-p*st,l=f*st+p*ot;f=c,p=l}let g=r[0]===`main`||r[0]===`mid`?2:1;for(let e=0;e<g;e++){let n=e===0?1:-1,r=i+(-l*n*.92+c*.38)*m*1.08,s=a+(c*n*.92+l*.38)*m*1.08;it.push({kind:`flux`,base:o,x:r,y:t(Te,r,s),z:s})}}}o(`sites`);let ct=function(){let n=pt(e^8298106),r=[],i=[],a=[],o=[],c=(e,t,n)=>{let r=Math.round((t/s+.5)*(p-1)),i=Math.round((n/s+.5)*(p-1));return e[Math.min(p-1,Math.max(0,i))*p+Math.min(p-1,Math.max(0,r))]/255},l=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return be[Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))]},d=(e,t,n)=>{for(let r of rt){let i=e-r.x,a=t-r.z;if(i*i+a*a<n*n)return!0}for(let n of it){let r=e-n.x,i=t-n.z;if(r*r+i*i<9)return!0}return!1},f=(e,s,c,l)=>{r.push(e,t(Te,e,s),s),i.push(c),a.push(n.float()*6.283185307179586),o.push(l)},m=(e,t)=>{let r=Math.floor(s/e);for(let i=0;i<r;i++)for(let a=0;a<r;a++)t(-_+(a+n.float())*e,-_+(i+n.float())*e)};return m(4.2/Math.sqrt(u),(e,r)=>{let i=n.float(),a=n.float();if(dn(nt,s,e,r)||Math.abs(e)>_-3||Math.abs(r)>_-3)return;let o=l(e,r);if(o>.75||c(W.rock,e,r)>.45||c(W.wet,e,r)>.3)return;let u=t(Te,e,r)/g,d=_t(w,e*he/34,r*he/34,2);if(i>xt(.55+d*1.3)*(1-G(20,31,u)))return;let p=u+d*7>12||o>.42;f(e,r,.75+a*.6,p?sn.Pine:sn.Maple)}),m(3/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,20*h))return;let a=c(W.scree,e,t);if(c(W.rock,e,t)>.4||c(W.wet,e,t)>.4||l(e,t)>.8||c(W.track,e,t)>.15)return;let o=Math.round((e/s+.5)*(p-1)),u=Math.round((t/s+.5)*(p-1)),m=Math.min(p-1,Math.max(0,u))*p+Math.min(p-1,Math.max(0,o));if(oe[m]>.3)return;let g=dn(nt,s,e,t)?0:.3,_=_t(w,e*he/19+50,t*he/19,2);r>xt(.05+g+_*.45+a*.25)||f(e,t,.6+i*.8,sn.Shrub)}),m(3.6/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,17*h)||c(W.track,e,t)>.1)return;let a=Math.round((e/s+.5)*(p-1)),o=Math.round((t/s+.5)*(p-1)),l=Math.min(p-1,Math.max(0,o))*p+Math.min(p-1,Math.max(0,a));oe[l]>.3&&ae[l]<.5||r>xt(c(W.scree,e,t)*.55+ae[l]*.9+(c(W.wet,e,t)>.2?.12:0)+.012)||f(e,t,.35+i*i*1.1,sn.Boulder)}),m(2.2/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();r>c(W.flower,e,t)*.9||f(e,t,.6+i*.9,sn.FlowerDrift)}),m(1.5/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float(),a=c(W.grass,e,t);if(a<.45)return;let o=_t(w,e*he/12+20,t*he/12+70,2);r>xt((a-.35)*1.1*(.6+o*.8))||f(e,t,.7+i*.7,sn.GrassClump)}),{count:i.length,positions:new Float32Array(r),scales:new Float32Array(i),rotations:new Float32Array(a),species:new Uint8Array(o)}}();o(`vegetation`),i.total=Math.round((performance.now()-r)*10)/10;let lt=1024,ut=s*cn+2,dt=2*ut/1023,ft=new Float32Array(lt*4);for(let e=0;e<lt;e++){let t=(-ut+e*dt)*he;ft[e*4]=R(t)*h,ft[e*4+1]=ue(t)*h,ft[e*4+2]=le(t)*g,ft[e*4+3]=de(t)}return{seed:e,size:s,height:Te,walk:nt,masks:W,starts:at,bases:rt,resources:it,vegetation:ct,stream:{n:lt,sMin:-ut,step:dt,data:ft},timings:i}}var pn={short:[.082,.118,.026],long:[.036,.074,.021],dry:[.185,.165,.052],clover:[.03,.098,.028],thatch:[.075,.058,.028],flowers:[[.8,.78,.7],[.78,.25,.42],[.38,.22,.7]],heightShort:.09,heightLong:.42},mn=[1.7,2.6,4.5,3.2,1.4];function hn(e,t,n,r=.5){let i=[],a=[],o=t;for(let t=0;t<n;t++)i.push(ht(e+t*7919,Math.min(o,256))),a.push(o),o*=2;let s=0,c=1;for(let e=0;e<n;e++)s+=c,c*=r;return(e,t)=>{let o=0,c=1;for(let s=0;s<n;s++)o+=c*i[s](e*a[s],t*a[s]),c*=r;return o/s}}function gn(e,t,n,r){for(let i=0;i<n;i++){let a=(i+n-1)%n*n,o=(i+1)%n*n,s=i*n;for(let i=0;i<n;i++){let c=(i+n-1)%n,l=(t[s+(i+1)%n]-t[s+c])*r,u=(t[o+i]-t[a+i])*r,d=1/Math.sqrt(l*l+u*u+1);l*=-d,u*=-d;let f=(s+i)*4;e[f]=Math.max(0,Math.min(255,Math.round(l*127.5+127.5))),e[f+1]=Math.max(0,Math.min(255,Math.round(u*127.5+127.5)))}}}var _n=e=>e<=0?0:e>=1?255:Math.round(e*255);function vn(e,t=1024){let n=performance.now(),r=t,i=r*r,a=pt(e^0xde7a11),o=[],s=new Float32Array(i),c=new Float32Array(i),l=new Float64Array(3),u=new Float64Array(3);{let e=new Uint8Array(i*4),t=hn(a.u32(),16,4),n=hn(a.u32(),128,2);for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=e*r+i;s[a]=.12+.1*t(i/r,e/r)+.05*n(i/r,e/r),c[a]=0}let l=r/1024,u=r/21,d=(e,t,n,i,a,o,u,d,f)=>{let p=Math.ceil(a/.8);for(let m=0;m<=p;m++){let h=m/p,g=e+n*a*h-i*u*a*h*h,_=t+i*a*h+n*u*a*h*h,v=o*(1-.9*h*h*h)*(.55+.45*Math.min(1,h*6))+.4*l,y=f+(1-f)*(h*(2-h)),b=Math.ceil(v),x=Math.round(g),S=Math.round(_);for(let e=-b;e<=b;e++)for(let t=-b;t<=b;t++){let n=x+t-g,i=S+e-_,a=(n*n+i*i)/(v*v);if(a>=1)continue;let o=y*(1-a*.55),l=((x+t)%r+r)%r,u=((S+e)%r+r)%r*r+l;o>s[u]&&(s[u]=o,c[u]=d)}}};for(let e=0;e<21;e++)for(let t=0;t<21;t++){let n=(t+a.float())*u,r=(e+a.float())*u,i=a.float(),o=11+a.int(8),s=.3+.5*a.float(),c=0,f=0,p=2;for(;p>1||p<.05;)c=a.range(-1,1),f=a.range(-1,1),p=c*c+f*f;p=1/Math.sqrt(p),c*=p,f*=p;for(let e=0;e<o;e++){let t=c*-.7373688780783197-f*.6754902942615238,u=c*.6754902942615238+f*-.7373688780783197;c=t,f=u;let p=c+a.range(-.3,.3),m=f+a.range(-.3,.3),h=1/Math.sqrt(p*p+m*m+1e-6),g=e<o*.45,_=(g?16+22*a.float():34+46*a.float()*(.6+.7*i))*l,v=Math.min(1,Math.max(.12,s+a.range(-.2,.2)+(g?.12:0)));d(n+a.range(-4,4)*l,r+a.range(-4,4)*l,p*h,m*h,_,(3.6+2.4*a.float())*l,a.range(-.5,.5),v,g?.55:.28+.2*a.float())}}gn(e,s,r,5.5/l);for(let t=0;t<i;t++)e[t*4+2]=_n(s[t]),e[t*4+3]=_n(c[t]);o.push(e)}{let e=new Uint8Array(i*4),t=hn(a.u32(),6,6,.55),n=hn(a.u32(),96,3,.6),u=bt(a.u32(),22),d=bt(a.u32(),70);for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=e*r+i,o=i/r,f=e/r,p=.42+.3*t(o,f)+.07*n(o,f),m=0;if(u(o*22,f*22,l),l[2]<.15){let e=.16+l[2]*1.7,t=l[0]/e;if(t<1){let e=Math.sqrt(1-t*t);p=Math.max(p,p*.5+.25+.42*e),m=Math.max(m,G(0,.25,e))}}if(d(o*70,f*70,l),l[2]<.28){let e=.2+l[2]*.9,t=l[0]/e;if(t<1){let e=Math.sqrt(1-t*t);p+=.12*e,m=Math.max(m,.6*G(0,.3,e))}}s[a]=p,c[a]=m}gn(e,s,r,6*r/1024);for(let t=0;t<i;t++)e[t*4+2]=_n(s[t]),e[t*4+3]=_n(c[t]);o.push(e)}{let e=new Uint8Array(i*4),t=hn(a.u32(),3,6,.55),n=hn(a.u32(),5,3),d=hn(a.u32(),64,3,.6),f=[],p=[4,8,16,32,64];for(let e of p)f.push(ht(a.u32(),e));let m=bt(a.u32(),5),h=bt(a.u32(),13);for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=e*r+i,o=i/r,g=e/r,_=0,v=1,y=0,b=1;for(let e=0;e<5;e++){let t=f[e](o*p[e],g*p[e]);t=1-Math.abs(t),t*=t,_+=v*t*b,y+=v,b=t,v*=.5}_/=y;let x=n(o,g)*.05,S=n(g+.37,o+.11)*.05;m((o+x)*5,(g+S)*5,l),h((o-S)*13,(g+x)*13,u);let C=1-G(0,.05,l[1]-l[0]),w=1-G(0,.06,u[1]-u[0]),T=l[2]*.12*G(0,.14,l[1]-l[0]),E=G(-.05,.25,t(o+.31,g+.67)),D=C*(.25+.75*E),O=w*(1-E)*.6;s[a]=.3+.24*t(o,g)+.4*_+T*1.4+.06*d(o,g)-.16*D-.07*O,c[a]=Math.max(D,O*.6)}gn(e,s,r,7*r/1024);for(let t=0;t<i;t++)e[t*4+2]=_n(s[t]),e[t*4+3]=_n(c[t]);o.push(e)}{let e=new Uint8Array(i*4),t=bt(a.u32(),11),n=bt(a.u32(),34),u=bt(a.u32(),90),d=hn(a.u32(),4,4),f=hn(a.u32(),48,3,.6),p=hn(a.u32(),5,3);for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=e*r+i,o=i/r,m=e/r;t(o*11,m*11,l);let h=G(-.05,.25,p(o,m)),g=G(.02,.3,l[1]-l[0])*(.55+.45*l[2])*h,_=l[2];n(o*34,m*34,l);let v=G(.03,.34,l[1]-l[0])*(.28+.3*l[2]);v>g&&(g=v,_=l[2]),u(o*90,m*90,l);let y=G(.03,.4,l[1]-l[0])*(.1+.12*l[2]);y>g&&(g=y,_=l[2]*.6+.2),s[a]=g+.08*d(o,m)+.035*f(o,m)*G(.1,.3,g),c[a]=_}gn(e,s,r,7*r/1024);for(let t=0;t<i;t++)e[t*4+2]=_n(s[t]),e[t*4+3]=_n(c[t]);o.push(e)}{let e=new Uint8Array(i*4),t=[],n=[64,128,256];for(let e of n)t.push(ht(a.u32(),e));let u=ht(a.u32(),4),d=hn(a.u32(),4,6,.55),f=bt(a.u32(),96),p=new Float32Array(i);for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=e*r+i,o=i/r,m=e/r,h=0,g=0;for(let e=0;e<3;e++)h+=t[e](.5+e*3.1,m*n[e])/(1+e),g+=t[e](17.5+e*3.1,m*n[e])/(1+e);let _=.5+.9*u(o*4,m*4),v=_<0?0:_>1?1:_,y=(h*(1-v)+g*v)*(.8+.2*u(o*4+1.7,m*4+2.2));f(o*96,m*96,l);let b=l[2]<.1?1-G(.05,.2,l[0]):0;s[a]=.5+.16*y-.35*b,p[a]=b,c[a]=.5+.5*d(o,m)}for(let e=0;e<r/1024*170*(r/1024);e++){let e=0,t=0,n=2;for(;n>1||n<.05;)e=a.range(-1,1),t=a.range(-1,1),n=e*e+t*t;n=1/Math.sqrt(n),e*=n,t*=n;let i=40+a.float()*a.float()*520,o=.1+.3*a.float(),c=a.float()*r,l=a.float()*r,u=.6+a.float()*.7;for(let n=0;n<i;n+=.5){let a=c+e*n,d=l+t*n,f=Math.min(1,n/12,(i-n)/12),m=Math.floor(a),h=Math.floor(d);for(let e=-1;e<=2;e++)for(let t=-1;t<=2;t++){let n=m+t-a,i=h+e-d,c=Math.sqrt(n*n+i*i)/u;if(c>=1)continue;let l=((m+t)%r+r)%r,g=((h+e)%r+r)%r*r+l,_=o*f*(1-c);_>p[g]&&(s[g]-=_-p[g]>0?(_-p[g])*.5:0,p[g]=_)}}}gn(e,s,r,5*r/1024);for(let t=0;t<i;t++)e[t*4+2]=_n(p[t]),e[t*4+3]=_n(c[t]);o.push(e)}let d=t>>1,f=new Uint8Array(d*d*4);{let e=hn(a.u32(),4,6,.55),t=hn(a.u32(),6,5,.5),n=hn(a.u32(),6,3),r=bt(a.u32(),10),i=[],o=[3,6,12,24,48];for(let e of o)i.push(ht(a.u32(),e));for(let a=0;a<d;a++)for(let s=0;s<d;s++){let c=(a*d+s)*4,u=s/d,p=a/d;f[c]=_n(.5+.62*e(u,p)),f[c+1]=_n(.5+.62*t(u,p)),r((u+.04*n(u,p))*10,(p+.04*n(p+.5,u))*10,l),f[c+2]=_n(G(0,.22,l[1]-l[0]));let m=0,h=1,g=0;for(let e=0;e<5;e++){let t=i[e](u*o[e],p*o[e]);t=1-Math.abs(t),m+=h*t*t,g+=h,h*=.5}f[c+3]=_n(m/g)}}return{size:r,layers:o,noiseSize:d,noise:f,ms:performance.now()-n}}function yn(e,t){let n=[e],r=t,i=e;for(;r>1;){let e=r>>1,t=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=(n*2*r+a*2)*4,s=o+4,c=o+r*4,l=c+4,u=(n*e+a)*4;for(let e=0;e<4;e++)t[u+e]=i[o+e]+i[s+e]+i[c+e]+i[l+e]+2>>2}n.push(t),i=t,r=e}return n}function bn(e,t){let n=`@group(${e})`,r=e=>Number.isInteger(e)?e.toFixed(1):String(e),i=e=>`vec3f(${e.map(r).join(`, `)})`;return`
struct TerrainSurface { albedo: vec3f, normal: vec3f, roughness: f32, metallic: f32, emissive: vec3f, ao: f32 }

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

const TER_GRASS_SHORT = ${i(pn.short)};
const TER_GRASS_LONG = ${i(pn.long)};
const TER_GRASS_DRY = ${i(pn.dry)};
const TER_CLOVER = ${i(pn.clover)};
const TER_THATCH = ${i(pn.thatch)};
const TER_FLOWER0 = ${i(pn.flowers[0])};
const TER_FLOWER1 = ${i(pn.flowers[1])};
const TER_FLOWER2 = ${i(pn.flowers[2])};

const TER_AMBER = vec3f(1.0, 0.50, 0.11);
const TER_GAP = ${r(Ct)};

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
  let cleft = terDetail(2, p * 0.55 + s.h * 7.0, ${r(mn[2])}, px);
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
    let br = terDetail(4, select(p, p.yx, s.h.x < 0.5), ${r(mn[4])}, px);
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
    let br = terDetail(4, vec2f(along, across), ${r(mn[4])}, px);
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
    let br = terDetail(4, p, ${r(mn[4])}, px);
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
    let br = terDetail(4, s.l, ${r(mn[4])}, px);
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
    let T0 = ${r(mn[0])};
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
    let sd = terDetail(1, p, ${r(mn[1])}, px);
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
    let T = ${r(mn[2]*1.6)};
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
    let sy = (y + ${r(un)} * abs(sc)) / ${r(ln)} + (nM.r - 0.5) * 0.22 + (nL.g - 0.5) * 0.5;
    let b0 = floor(sy); let bm5 = b0 - 5.0 * floor(b0 / 5.0);
    let bi = select(b0, b0 - 1.0, bm5 == 1.0 || bm5 == 4.0);
    let bth = select(2.0, 1.0, bm5 == 2.0);
    let bt = (sy - bi) / bth;                                             // 0 at the bed's base, 1 at its top
    let bedM = bth * ${r(ln)};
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
    let sc = terDetail(3, p, ${r(mn[3])}, px);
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
      let gv = terDetail(3, p + 1.9, ${r(mn[3]*.85)}, px);            // cobbles
      let gs = terDetail(1, p + 4.4, ${r(mn[1])}, px);                   // sand and pebbles between them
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
      let kt = terDetail(2, p * 0.9 + kh * 5.0, ${r(mn[2])}, px);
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
      let bn = terDetail(1, p + 2.2, ${r(mn[1]*.7)}, px);                // raked grit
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
    // 3. ahead of a moving front: the layout is projected on the meadow as a blueprint, and a hot line leads
    let aheadF = smoothstep(-6.0, -0.3, e) * (1.0 - cover) * act * buildable;
    if (aheadF > 0.0) {
      let scan = 0.55 + 0.45 * sin(e * 2.6 + time * 5.0);
      let bl = terLine(slab.d, 0.018, px) * scan;
      emisExtra += TER_AMBER * terU.glow * bl * aheadF * 2.2;
    }
    let crawl = 0.7 + 0.6 * terNoise(p + vec2f(time * 0.7, -time * 0.4), 3.3, px).r;
    emisExtra += TER_AMBER * terU.glow * act * buildable * crawl * (9.0 * terLine(e - 0.03, 0.04, px) + 0.7 * exp(-abs(e) * select(2.2, 9.0, e > 0.0)));
    // territory edge: a thin team-colour line just inside the kerb, burning bright where a rival plaza presses on it
    let rival = select(mm.y, mm.x, conv.y > 0.5);
    let clash = smoothstep(-TER_GAP - 5.0, -TER_GAP - 0.5, rival);
    let edgeD = e - 0.5;
    emisExtra += team * terU.glow * buildable * (terLine(edgeD, 0.03, px) * (1.6 + 8.0 * clash) + clash * 0.7 * exp(-abs(edgeD) * 3.0) * step(0.0, e));
    // trampled bare earth along the kerb
    dirt = smoothstep(-0.75, 0.05, e + (terNoise(p, 4.1, px).r - 0.5) * 0.9) * buildable;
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
`}var xn=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Sn=new Float32Array(1),Cn=new Uint32Array(Sn.buffer);function wn(e){Sn[0]=e;let t=Cn[0],n=t>>>16&32768,r=(t>>>23&255)-112,i=t&8388607;return r<=0?r<-10?n:(i=(i|8388608)>>1-r,n|i+4096>>13):r>=31?n|31744:(n|r<<10|i>>13)+(i&4096?1:0)}function Tn(e,t,n={}){let i=n.detailSize??1024,a={detailSize:i,noiseSize:i>>1},o={pixelAngle:2*Math.tan(35*Math.PI/360)/1440,wetness:.25,glow:1,teamColors:r.map(e=>[xn(e[0]),xn(e[1]),xn(e[2])]),eye:null},s=t,c=null,l=null,u=null,d=null,f=!0,p=new Float32Array(24),m={x0:0,z0:0,x1:-1,z1:-1,empty:!0},h={params:o,detailMs:0,wgsl:e=>bn(e,a),createBindGroupLayout(e){let t=(e,t=`float`,n=`2d`)=>({binding:e,visibility:GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE,texture:{sampleType:t,viewDimension:n}}),n=GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE;return e.createBindGroupLayout({label:`terrain material`,entries:[{binding:0,visibility:n,buffer:{type:`uniform`}},t(1),t(2),t(3),t(4,`float`,`2d-array`),t(5),t(6,`unfilterable-float`),t(7,`uint`),t(8,`unfilterable-float`),{binding:9,visibility:n,sampler:{type:`filtering`}},{binding:10,visibility:n,sampler:{type:`filtering`}},t(11),t(12)]})},createBindGroup(t,r){let a=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST;c=t.createBuffer({label:`terrain material uniforms`,size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let o=e.height,p=o.res,m=o.size/(p-1),g=new Uint16Array(p*p*4),_=o.heights,v=1/(2*m);for(let e=0;e<p;e++){let t=e>0?e-1:e,n=e<p-1?e+1:e,r=n-t===2?v:v*2;for(let i=0;i<p;i++){let a=i>0?i-1:i,o=i<p-1?i+1:i,s=o-a===2?v:v*2,c=(e*p+i)*4;g[c]=wn((_[e*p+o]-_[e*p+a])*s),g[c+1]=wn((_[n*p+i]-_[t*p+i])*r),g[c+2]=wn(_[e*p+i]),g[c+3]=15360}}let y=t.createTexture({label:`terrain height+slope`,size:[p,p],format:`rgba16float`,usage:a});t.queue.writeTexture({texture:y},g,{bytesPerRow:p*8},[p,p]);let b=e.masks,x=b.res,S=new Uint8Array(x*x*4),C=new Uint8Array(x*x*4),w=new Uint8Array(x*x*4);for(let e=0;e<x*x;e++)S[e*4]=b.flower[e],S[e*4+1]=b.soil[e],S[e*4+2]=b.rock[e],S[e*4+3]=b.scree[e],C[e*4]=b.wet[e],C[e*4+1]=b.ao[e],C[e*4+2]=b.cavity[e],C[e*4+3]=b.track[e],w[e*4]=b.grassLong[e],w[e*4+1]=b.dry[e],w[e*4+2]=b.flowerHue[e],w[e*4+3]=b.clover[e];let T=t.createTexture({label:`terrain masks C`,size:[x,x],format:`rgba8unorm`,usage:a});t.queue.writeTexture({texture:T},w,{bytesPerRow:x*4},[x,x]);let E=e.stream,D=new Uint16Array(E.n*4);for(let e=0;e<E.n*4;e++)D[e]=wn(E.data[e]);let O=t.createTexture({label:`terrain stream profile`,size:[E.n,1],format:`rgba16float`,usage:a});t.queue.writeTexture({texture:O},D,{bytesPerRow:E.n*8},[E.n,1]);let k=t.createTexture({label:`terrain masks A`,size:[x,x],format:`rgba8unorm`,usage:a}),A=t.createTexture({label:`terrain masks B`,size:[x,x],format:`rgba8unorm`,usage:a});t.queue.writeTexture({texture:k},S,{bytesPerRow:x*4},[x,x]),t.queue.writeTexture({texture:A},C,{bytesPerRow:x*4},[x,x]);let j=vn(n.detailSeed??e.seed,i);h.detailMs=j.ms;let M=Math.floor(Math.log2(j.size))+1,N=t.createTexture({label:`terrain detail`,size:[j.size,j.size,5],format:`rgba8unorm`,mipLevelCount:M,usage:a});j.layers.forEach((e,n)=>{yn(e,j.size).forEach((e,r)=>{let i=j.size>>r;t.queue.writeTexture({texture:N,mipLevel:r,origin:[0,0,n]},e,{bytesPerRow:i*4},[i,i,1])})});let P=Math.floor(Math.log2(j.noiseSize))+1,F=t.createTexture({label:`terrain noise`,size:[j.noiseSize,j.noiseSize],format:`rgba8unorm`,mipLevelCount:P,usage:a});yn(j.noise,j.noiseSize).forEach((e,n)=>{let r=j.noiseSize>>n;t.queue.writeTexture({texture:F,mipLevel:n},e,{bytesPerRow:r*4},[r,r])});let I=s.res;l=t.createTexture({label:`conversion margin`,size:[I,I],format:`rg32float`,usage:a}),u=t.createTexture({label:`conversion owner`,size:[I,I],format:`rgba8uint`,usage:a}),d=t.createTexture({label:`conversion sources`,size:[512,1],format:`rgba32float`,usage:a}),f=!0;let L=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),R=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`});return t.createBindGroup({label:`terrain material`,layout:r,entries:[{binding:0,resource:{buffer:c}},{binding:1,resource:y.createView()},{binding:2,resource:k.createView()},{binding:3,resource:A.createView()},{binding:4,resource:N.createView({dimension:`2d-array`})},{binding:5,resource:F.createView()},{binding:6,resource:l.createView()},{binding:7,resource:u.createView()},{binding:8,resource:d.createView()},{binding:9,resource:L},{binding:10,resource:R},{binding:11,resource:T.createView()},{binding:12,resource:O.createView()}]})},update(t){if(!c||!l||!u||!d)return;let n=o.teamColors[0],r=o.teamColors[1]??o.teamColors[0];p[0]=e.size,p[1]=1/e.size,p[2]=s.res,p[3]=s.cell,p[4]=o.pixelAngle,p[5]=o.wetness,p[6]=s.tick,p[7]=o.glow,p[8]=n[0],p[9]=n[1],p[10]=n[2],p[11]=1,p[12]=r[0],p[13]=r[1],p[14]=r[2],p[15]=1;let i=o.eye;p[16]=i?i[0]:0,p[17]=i?i[1]:0,p[18]=i?i[2]:0,p[19]=+!!i,p[20]=e.stream.sMin,p[21]=1/(e.stream.step*e.stream.n),p[22]=e.stream.step,p[23]=0,t.queue.writeBuffer(c,0,p);let a=s.res,h=s.takeDirty(m);if(f&&=(m.x0=0,m.z0=0,m.x1=a-1,m.z1=a-1,h=!0,!1),h){let e=m.x1-m.x0+1,n=m.z1-m.z0+1;t.queue.writeTexture({texture:l,origin:[m.x0,m.z0]},s.margin,{offset:(m.z0*a+m.x0)*8,bytesPerRow:a*8},[e,n]),t.queue.writeTexture({texture:u,origin:[m.x0,m.z0]},s.owner,{offset:(m.z0*a+m.x0)*4,bytesPerRow:a*4},[e,n])}t.queue.writeTexture({texture:d},s.sources,{bytesPerRow:8192},[512,1])},setConversion(e){s=e,f=!0}};return h}function En(e,t={}){let n=t.cell??1,r=Math.round(e.size/n),i=e.masks,a=new Float32Array(r*r),o=new Float32Array(r*r),s=e.height;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=Math.min(i.res-1,Math.round((t+.5)/r*(i.res-1))),c=Math.min(i.res-1,Math.round((e+.5)/r*(i.res-1)))*i.res+n,l=i.rock[c]/255,u=i.scree[c]/255,d=i.wet[c]/255;a[e*r+t]=2.2*l+.9*u+(d>.55?1.6*(d-.55)/.45:0);let f=Math.min(s.res-1,Math.round((t+.5)/r*(s.res-1))),p=Math.min(s.res-1,Math.round((e+.5)/r*(s.res-1)));o[e*r+t]=s.heights[p*s.res+f]}return nn({size:e.size,cell:n,seed:e.seed,resistance:a,height:o,...t})}var er=3.141592653589793,tr=6.283185307179586,nr=1.5707963267948966;function rr(e){let t=Math.floor(e/tr+.5);(e-=t*tr)>nr?e=er-e:e<-1.5707963267948966&&(e=-3.141592653589793-e);let n=e*e;return e*(1+n*(-1/6+n*(1/120+n*(-1/5040+n*(1/362880+n*(-1/39916800+n*(1/6227020800+-1/1307674368e3*n)))))))}function ir(e){return rr(e+nr)}var ar=1.4142135623730951,or=4;function sr(e,t,n){let r=Math.round(e/t);if(r<1||n.length<r*r)throw Error(`SimMap: walkable grid smaller than size / cellSize squared`);let i=r*r,a=new Uint8Array(i);for(let e=0;e<i;e++)a[e]=+!n[e];let o=new Float32Array(i),s=Math.ceil(or/t);for(let e=0;e<r;e++)for(let n=0;n<r;n++){let i=e*r+n;if(a[i]){o[i]=0;continue}let s=Math.min(n+.5,r-n-.5,e+.5,r-e-.5)*t;s>or&&(s=or),o[i]=s}for(let e=0;e<r;e++)for(let n=0;n<r;n++){if(!a[e*r+n])continue;let i=!1;for(let t=-1;t<=1&&!i;t++)for(let o=-1;o<=1;o++){let s=n+o,c=e+t;if(s>=0&&c>=0&&s<r&&c<r&&!a[c*r+s]){i=!0;break}}if(!i)continue;let c=Math.max(0,e-s),l=Math.min(r-1,e+s),u=Math.max(0,n-s),d=Math.min(r-1,n+s);for(let i=c;i<=l;i++){let s=Math.max(Math.abs(i-e)-.5,0);for(let e=u;e<=d;e++){let c=i*r+e;if(a[c])continue;let l=Math.max(Math.abs(e-n)-.5,0),u=Math.sqrt(l*l+s*s)*t;u<o[c]&&(o[c]=u)}}}return{res:r,cs:t,invCs:1/t,half:e*.5,blocked:a,clearance:o,layers:[]}}var cr=.3;function lr(e,t){for(let n=0;n<e.layers.length;n++)if(e.layers[n].radius===t)return e.layers[n];let{res:n}=e,r=n*n,i=2*t+cr,a=new Uint8Array(r);for(let t=0;t<r;t++)a[t]=+!e.blocked[t];if(e.cs<i){let t=new Uint8Array(r);for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[o*n+r-1]&&a[o*n+r])){o++;continue}let s=o;for(;s<n&&a[s*n+r-1]&&a[s*n+r];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[e*n+r-1]=1,t[e*n+r]=1;o=s}for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[(r-1)*n+o]&&a[r*n+o])){o++;continue}let s=o;for(;s<n&&a[(r-1)*n+s]&&a[r*n+s];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[(r-1)*n+e]=1,t[r*n+e]=1;o=s}for(let e=0;e<r;e++)t[e]&&(a[e]=0)}let o=sr(n*e.cs,e.cs,a),s=new Uint8Array(r),c=new Int32Array(r).fill(-1),l=new Int32Array(r),u=0;for(let e=0;e<r;e++)!o.blocked[e]&&o.clearance[e]>=t-1e-6&&(s[e]=1,c[e]=e,l[u++]=e);for(let e=0;e<u;e++){let t=l[e],r=t%n,i=(t-r)/n;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let o=r+a,s=i+e;if(o<0||s<0||o>=n||s>=n)continue;let d=s*n+o;c[d]<0&&(c[d]=c[t],l[u++]=d)}}let d={grid:o,radius:t,rCheck:t*.9,nav:s,nearest:c,fields:[],maxFields:24};return e.layers.push(d),d}function ur(e,t,n){let r=Math.floor((t+e.half)*e.invCs),i=Math.floor((n+e.half)*e.invCs),a=e.res-1;return r<0?r=0:r>a&&(r=a),i<0?i=0:i>a&&(i=a),i*e.res+r}function dr(e,t){return-e.half+(t%e.res+.5)*e.cs}function fr(e,t){return-e.half+(Math.floor(t/e.res)+.5)*e.cs}function pr(e,t,n,r){let i=Math.floor((t[r]+e.half)*e.invCs),a=Math.floor((n[r]+e.half)*e.invCs),o=e.res-1;return i<0?i=0:i>o&&(i=o),a<0?a=0:a>o&&(a=o),a*e.res+i}var mr=new Float64Array(5);function hr(e,t,n,r,i,a){return mr[0]=t,mr[1]=n,mr[2]=r,mr[3]=i,mr[4]=a,gr(e)}function gr(e){let t=mr[0],n=mr[1],r=mr[2],i=mr[3],a=mr[4],o=e.invCs,s=e.half,c=e.res,l=e.blocked,u=e.clearance,d=(t+s)*o,f=(n+s)*o,p=(r+s)*o,m=(i+s)*o,h=Math.floor(d),g=Math.floor(f),_=Math.floor(p),v=Math.floor(m),y=p-d,b=m-f,x=y>0?1:-1,S=b>0?1:-1,C=y>0?y:-y,w=b>0?b:-b,T=C>1e-12?1/C:1/0,E=w>1e-12?1/w:1/0,D=C>1e-12?(x>0?h+1-d:d-h)*T:1/0,O=w>1e-12?(S>0?g+1-f:f-g)*E:1/0,k=a+.7072*e.cs,A=a*o,j=A*A,M=Math.floor(A)+1,N=y*y+b*b,P=N>1e-18?1/N:0,F=(_>h?_-h:h-_)+(v>g?v-g:g-v);for(;;){if(h<0||g<0||h>=c||g>=c)return!1;let e=g*c+h;if(l[e])return!1;if(u[e]<k)for(let e=g-M;e<=g+M;e++)for(let t=h-M;t<=h+M;t++){if(t>=0&&e>=0&&t<c&&e<c&&!l[e*c+t])continue;let n=t-d;n<0&&(n=d-t-1)<0&&(n=0);let r=e-f;if(r<0&&(r=f-e-1)<0&&(r=0),n*n+r*r<j||((n=t-p)<0&&(n=p-t-1)<0&&(n=0),(r=e-m)<0&&(r=m-e-1)<0&&(r=0),n*n+r*r<j))return!1;for(let n=0;n<4;n++){let r=t+(n&1),i=e+(n>>1),a=((r-d)*y+(i-f)*b)*P;a<0?a=0:a>1&&(a=1);let o=d+y*a-r,s=f+b*a-i;if(o*o+s*s<j)return!1}}if(F<=0)return!0;F--,D<O?(h+=x,D+=T):(g+=S,O+=E)}}function _r(e,t,n){let r=e.g[t],i=e.g[n];return r<i||r===i&&t<n}function vr(e,t){let n=e.heap,r=e.heapPos,i=n[t];for(;t>0;){let a=t-1>>1,o=n[a];if(!_r(e,i,o))break;n[t]=o,r[o]=t,t=a}n[t]=i,r[i]=t}function yr(e,t){let n=e.heap,r=e.heapPos,i=e.heapSize,a=n[t];for(;;){let o=t*2+1;if(o>=i)break;o+1<i&&_r(e,n[o+1],n[o])&&o++;let s=n[o];if(!_r(e,s,a))break;n[t]=s,r[s]=t,t=o}n[t]=a,r[a]=t}var br=[1,-1,0,0,1,-1,1,-1],xr=[0,0,1,-1,1,1,-1,-1];function Sr(e,t){let n=e.grid,r=n.res,i=e.nav,a=t.g,o=t.parent,s=t.state,c=t.heap,l=c[0];t.heapSize--,t.heapSize>0&&(c[0]=c[t.heapSize],t.heapPos[c[0]]=0,yr(t,0));let u=l%r,d=(l-u)/r;if(l!==t.goalCell){let t=o[l];if(!hr(n,dr(n,l),fr(n,l),dr(n,t),fr(n,t),e.rCheck)){let e=1/0,t=-1;for(let n=0;n<8;n++){let o=u+br[n],c=d+xr[n];if(o<0||c<0||o>=r||c>=r)continue;let l=c*r+o;if(s[l]!==2||n>=4&&(!i[d*r+o]||!i[c*r+u]))continue;let f=a[l]+(n<4?1:ar);f<e&&(e=f,t=l)}t>=0&&(o[l]=t,a[l]=e)}}s[l]=2,a[l]>t.frontier&&(t.frontier=a[l]);let f=o[l],p=f%r,m=(f-p)/r,h=a[f];for(let e=0;e<8;e++){let n=u+br[e],l=d+xr[e];if(n<0||l<0||n>=r||l>=r)continue;let g=l*r+n;if(!i[g]||s[g]===2||e>=4&&(!i[d*r+n]||!i[l*r+u]))continue;let _=n-p,v=l-m,y=h+Math.sqrt(_*_+v*v);s[g]===0?(a[g]=y,o[g]=f,s[g]=1,c[t.heapSize]=g,t.heapPos[g]=t.heapSize,t.heapSize++,vr(t,t.heapSize-1)):y<a[g]&&(a[g]=y,o[g]=f,vr(t,t.heapPos[g]))}}function Cr(e,t,n){if(t.state[n]===2)return!0;for(;t.heapSize>0&&t.state[n]!==2;)Sr(e,t);if(t.state[n]!==2)return!1;let r=t.g[n]+6;for(;t.heapSize>0&&t.g[t.heap[0]]<=r;)Sr(e,t);return!0}function wr(e,t,n){var r;let i=e.fields,a=-1,o=n,s;for(let e=0;e<i.length;e++){let r=i[e];if(r.goalCell===t)return r.lastUsed=n,r;r.lastUsed<o&&(o=r.lastUsed,a=e)}return i.length<e.maxFields||a<0?(s=(r=e.nav.length,{goalCell:-1,lastUsed:-1,g:new Float32Array(r),parent:new Int32Array(r),state:new Uint8Array(r),heap:new Int32Array(r),heapPos:new Int32Array(r),heapSize:0,frontier:0}),i.push(s)):(s=i[a]).state.fill(0),s.goalCell=t,s.lastUsed=n,s.heapSize=0,s.frontier=0,s.g[t]=0,s.parent[t]=t,s.state[t]=1,s.heap[0]=t,s.heapPos[t]=0,s.heapSize=1,s}var Tr=48,Er=1e-5,ei=new Float64Array(Tr),ti=new Float64Array(Tr),ni=new Float64Array(Tr),ri=new Float64Array(Tr),ii=new Float64Array(Tr),ai=new Float64Array(Tr),oi=new Float64Array(Tr),si=new Float64Array(Tr),ci=0,li=0,ui=new Float64Array(2),di=new Float64Array(10);function fi(){li=ci=0}function pi(){if(ci>=Tr)return;let e=di[0],t=di[1],n=di[2];ei[ci]=e*n,ti[ci]=t*n,ni[ci]=t,ri[ci]=-e,ci++,li=ci}function mi(e,t){if(ci>=Tr)return;let n=di[0],r=di[1],i=di[2],a=di[3],o=di[4],s=di[5],c=di[6],l=di[7],u=di[8],d=i-o,f=a-s,p=n*n+r*r,m=c*c,h,g,_,v;if(p>m){let e=d-l*n,t=f-l*r,i=e*e+t*t,a=e*n+t*r;if(a<0&&a*a>m*i){let n=Math.sqrt(i),r=e/n,a=t/n;h=a,g=-r;let o=c*l-n;_=o*r,v=o*a}else{let i=Math.sqrt(p-m);n*t-r*e>0?(h=(n*i-r*c)/p,g=(n*c+r*i)/p):(h=-(n*i+r*c)/p,g=-(-n*c+r*i)/p);let a=d*h+f*g;_=a*h-d,v=a*g-f}}else{p<1e-12&&(n=t>0?.001:-.001,r=.001,p=n*n+r*r);let i=d-e*n,a=f-e*r,o=Math.sqrt(i*i+a*a);o<1e-9&&(o=1e-9);let s=i/o,l=a/o;h=l,g=-s;let u=c*e-o;_=u*s,v=u*l}ei[ci]=i+u*_,ti[ci]=a+u*v,ni[ci]=h,ri[ci]=g,ci++}var hi=new Float64Array(3);function gi(e,t,n,r,i,a){let o=hi[0],s=hi[1],c=hi[2],l=e[i],u=t[i],d=n[i],f=r[i],p=l*d+u*f,m=p*p+o*o-(l*l+u*u);if(m<0)return!1;let h=Math.sqrt(m),g=-p-h,_=-p+h,v;for(let a=0;a<i;a++){let i=d*r[a]-f*n[a],o=n[a]*(u-t[a])-r[a]*(l-e[a]);if(i<=Er&&i>=-1e-5){if(o<0)return!1;continue}let s=o/i;if(i>=0?s<_&&(_=s):s>g&&(g=s),g>_)return!1}return a?v=s*d+c*f>0?_:g:(v=d*(s-l)+f*(c-u))<g?v=g:v>_&&(v=_),ui[0]=l+v*d,ui[1]=u+v*f,!0}function _i(e,t,n,r,i,a){let o=hi[0],s=hi[1],c=hi[2];if(a)ui[0]=s*o,ui[1]=c*o;else{let e=s*s+c*c;if(e>o*o){let t=o/Math.sqrt(e);ui[0]=s*t,ui[1]=c*t}else ui[0]=s,ui[1]=c}for(let o=0;o<i;o++)if(n[o]*(t[o]-ui[1])-r[o]*(e[o]-ui[0])>0){let i=ui[0],s=ui[1];if(!gi(e,t,n,r,o,a))return ui[0]=i,ui[1]=s,o}return i}function vi(e){let t=0;for(let n=e;n<ci;n++)if(ni[n]*(ti[n]-ui[1])-ri[n]*(ei[n]-ui[0])>t){let e=0;for(let t=0;t<li;t++)ii[e]=ei[t],ai[e]=ti[t],oi[e]=ni[t],si[e]=ri[t],e++;for(let t=li;t<n;t++){let r=ni[n]*ri[t]-ri[n]*ni[t];if(r<=Er&&r>=-1e-5){if(ni[n]*ni[t]+ri[n]*ri[t]>0)continue;ii[e]=.5*(ei[n]+ei[t]),ai[e]=.5*(ti[n]+ti[t])}else{let i=(ni[t]*(ti[n]-ti[t])-ri[t]*(ei[n]-ei[t]))/r;ii[e]=ei[n]+i*ni[n],ai[e]=ti[n]+i*ri[n]}let i=ni[t]-ni[n],a=ri[t]-ri[n],o=Math.sqrt(i*i+a*a);o>1e-12&&(i/=o,a/=o),oi[e]=i,si[e]=a,e++}let r=ui[0],i=ui[1];hi[1]=-ri[n],hi[2]=ni[n],_i(ii,ai,oi,si,e,!0)<e&&(ui[0]=r,ui[1]=i),t=ni[n]*(ti[n]-ui[1])-ri[n]*(ei[n]-ui[0])}}function yi(){let e=di[0],t=di[1];hi[0]=di[2],hi[1]=e,hi[2]=t;let n=_i(ei,ti,ni,ri,ci,!1);n<ci&&vi(n)}var bi={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5},K={None:0,Move:1,AttackMove:2,AttackTarget:3,Stop:4,Hold:5,Patrol:6,Spawn:7},xi={Spawn:1,OrderAck:2,AttackStart:3,Shot:4,Hit:5,Death:6},Si={Hitscan:0,Projectile:1},Ci={Ground:0,Air:1},wi={Ground:1,Air:2,Both:3},Ti={Rush:0},Ei=[{name:`rush`,radius:.45,layer:Ci.Ground,speed:5.6,accel:1/0,turnRate:30,hp:45,shield:0,armor:0,pushable:!0,immobile:!1,weapon:{range:9,cooldown:.6,damagePoint:.05,backswing:.2,damage:6,delivery:Si.Hitscan,projectileSpeed:0,splashRadius:0,splashFalloff:0,splashFriendly:!1,acquireBonus:2,aimCos:-1,targets:wi.Both},abilities:[]}],ea=60,ta=n,na=12,ra=2,ia=4.5,aa=10,oa=.7,sa=.35,ca=.5,la=.2,ua=.5,da=.3,fa=.02,pa=.14,ma=.01,ha=6,ga=24,_a=360,va=1800,ya=4,ba=0,xa=1,Sa=2,Ca=0,wa=1,Ta=2,Ea=3,eo=4,to=5,no=6,ro=.002,io=0,ao=1,oo=2,so=0,co=1,lo=2,uo=3,fo=8192,po=2048,mo=2401,ho=new Float64Array(mo),go=new Float64Array(mo);{let e=[],t=0;for(let n=-24;n<=24;n++)for(let r=-24;r<=24;r++){let i=r+n*.5,a=n*.8660254037844386;e.push({x:i,z:a,d:i*i+a*a,i:t++})}e.sort((e,t)=>e.d===t.d?e.i-t.i:e.d-t.d);for(let t=0;t<mo;t++)ho[t]=e[t].x,go[t]=e[t].z}var _o=class{map;seed;capacity;unitDefs;grid;view;events;tick=0;slotEnd=0;unitCount=0;freeCount=0;deadCount=0;projCount=0;randCounter=0;nextGroup=1;evBase=0;alive;id;gen;kind;team;px;pz;ppx;ppz;vx;vz;fx;fz;pfx;pfz;hp;state;stateTick;target;targetId;attackStart;fired;cooldownReady;lastShot;oType;oTarget;destX;destZ;goalX;goalZ;auxX;auxZ;auxGX;auxGZ;goalCell;arriveR;directOK;directTick;chaseOK;chaseTick;bestRemain;stuck;anchorX;anchorZ;forceScan;kick;group;qGroup;soft;settle;returning;resigned;jamTick;swaps;patience;calmTick;mob;qHead;qLen;qType;qTarget;qArrive;qX;qZ;qGX;qGZ;qAX;qAZ;qAGX;qAGZ;freeSlots;deadList;jX;jZ;jTX;jTZ;jSX;jSZ;jTarget;jTargetId;jOwner;jOwnerId;jKind;jTeam;stateArrays=[];stateStride=[];hashViews=[];pvx;pvz;nvx;nvz;wfx;wfz;wantFace;following;remainNow;finalStep;remT;softWant;jam;polite;homing;offPost;gridRes;gStart;gItems;gCell;gFill;wake;nbc;nbcN;nbcTick;nbIdx=new Int32Array(aa);nbD2=new Float64Array(aa);nbKey=new Float64Array(aa);sel;orgX;orgZ;slotX;slotZ;slot2X;slot2Z;claimX;claimZ;claimMov;inSel;candX;candZ;used;taken;keyD;planGX=0;planGZ=0;planArrive=0;scr=new Float64Array(8);dqN=0;dqTarget;dqOwner;dqOwnerId;dqKind;dqTeam;dqX;dqZ;dqSX;dqSZ;kRadius;kSpeed;kAccelDt;kTurnCos;kTurnSin;kTurnInstant;kHp;kArmor;kPushable;kImmobile;kWeapon;wRange;wAcq;wCd;wDp;wBs;wDamage;wDelivery;wProjStep;wSplashR;wSplashFall;wSplashFriendly;wAimCos;kAir;wTargets;kLayer=[];maxRadius=0;constructor(e){this.map=e.map,this.seed=e.seed>>>0;let t=this.capacity=e.maxUnits??1024;this.unitDefs=e.unitDefs??Ei,this.grid=sr(e.map.size,e.map.cellSize,e.map.walkable);let n=(e,t=1)=>(this.stateArrays.push(e),this.stateStride.push(t),e),r=(e=t)=>new Float64Array(e),i=(e=t)=>new Int32Array(e),a=(e=t)=>new Uint8Array(e),o=(e=t)=>new Float32Array(e);this.alive=n(a()),this.id=n(i()),this.gen=n(i()),this.kind=n(a()),this.team=n(a()),this.px=n(r()),this.pz=n(r()),this.ppx=n(r()),this.ppz=n(r()),this.vx=n(r()),this.vz=n(r()),this.fx=n(r()),this.fz=n(r()),this.pfx=n(r()),this.pfz=n(r()),this.hp=n(o()),this.state=n(a()),this.stateTick=n(i()),this.target=n(i()),this.targetId=n(i()),this.attackStart=n(i()),this.fired=n(a()),this.cooldownReady=n(i()),this.lastShot=n(i()),this.oType=n(a()),this.oTarget=n(i()),this.destX=n(r()),this.destZ=n(r()),this.goalX=n(r()),this.goalZ=n(r()),this.auxX=n(r()),this.auxZ=n(r()),this.auxGX=n(r()),this.auxGZ=n(r()),this.goalCell=n(i()),this.arriveR=n(o()),this.nbc=n(i(t*aa),aa),this.nbcN=n(a()),this.nbcTick=n(i()),this.directOK=n(a()),this.directTick=n(i()),this.chaseOK=n(a()),this.chaseTick=n(i()),this.bestRemain=n(r()),this.stuck=n(i()),this.anchorX=n(r()),this.anchorZ=n(r()),this.forceScan=n(a()),this.kick=n(a()),this.mob=n(a()),this.group=n(i()),this.soft=n(o()),this.settle=n(a()),this.returning=n(a()),this.resigned=n(a()),this.jamTick=n(i()),this.swaps=n(a()),this.patience=n(a()),this.calmTick=n(i()),this.qHead=n(a()),this.qLen=n(a());let s=t*na;this.qGroup=n(i(s),na),this.qType=n(a(s),na),this.qTarget=n(i(s),na),this.qArrive=n(o(s),na),this.qX=n(r(s),na),this.qZ=n(r(s),na),this.qGX=n(r(s),na),this.qGZ=n(r(s),na),this.qAX=n(r(s),na),this.qAZ=n(r(s),na),this.qAGX=n(r(s),na),this.qAGZ=n(r(s),na),this.freeSlots=n(i()),this.deadList=n(i());let c=po;this.jX=n(r(c),0),this.jZ=n(r(c),0),this.jTX=n(r(c),0),this.jTZ=n(r(c),0),this.jSX=n(r(c),0),this.jSZ=n(r(c),0),this.jTarget=n(i(c),0),this.jTargetId=n(i(c),0),this.jOwner=n(i(c),0),this.jOwnerId=n(i(c),0),this.jKind=n(a(c),0),this.jTeam=n(a(c),0);for(let e of this.stateArrays)this.hashViews.push(e instanceof Uint8Array?e:new Uint32Array(e.buffer));this.pvx=r(),this.pvz=r(),this.nvx=r(),this.nvz=r(),this.wfx=r(),this.wfz=r(),this.wantFace=a(),this.following=a(),this.remainNow=r(),this.finalStep=a(),this.remT=r(),this.softWant=a(),this.jam=a(),this.polite=a(),this.homing=a(),this.offPost=a(),this.gridRes=Math.max(1,Math.ceil(e.map.size/ra)),this.gStart=new Int32Array(this.gridRes*this.gridRes+1),this.gFill=new Int32Array(this.gridRes*this.gridRes),this.wake=new Uint8Array(this.gridRes*this.gridRes),this.gItems=i(),this.gCell=i(),this.sel=i(),this.orgX=r(),this.orgZ=r(),this.slotX=r(),this.slotZ=r(),this.slot2X=r(),this.slot2Z=r(),this.claimX=r(),this.claimZ=r(),this.claimMov=a(),this.inSel=a(),this.candX=r(),this.candZ=r(),this.used=a(),this.taken=a(),this.keyD=r();let l=t*4;this.dqTarget=i(l),this.dqOwner=i(l),this.dqOwnerId=i(l),this.dqKind=a(l),this.dqTeam=a(l),this.dqX=r(l),this.dqZ=r(l),this.dqSX=r(l),this.dqSZ=r(l);let u=this.unitDefs.length;this.kRadius=r(u),this.kSpeed=r(u),this.kAccelDt=r(u),this.kTurnCos=r(u),this.kTurnSin=r(u),this.kTurnInstant=a(u),this.kHp=o(u),this.kArmor=o(u),this.kPushable=a(u),this.kImmobile=a(u),this.kWeapon=a(u),this.wRange=r(u),this.wAcq=r(u),this.wCd=i(u),this.wDp=i(u),this.wBs=i(u),this.wDamage=o(u),this.wDelivery=a(u),this.wProjStep=r(u),this.wSplashR=r(u),this.wSplashFall=r(u),this.wSplashFriendly=a(u),this.wAimCos=r(u),this.kAir=a(u),this.wTargets=a(u);for(let e=0;e<u;e++){let t=this.unitDefs[e];this.kRadius[e]=t.radius,this.kSpeed[e]=t.speed,this.kAccelDt[e]=t.accel===1/0?1/0:t.accel*ta;let n=t.turnRate*ta;t.turnRate===1/0||n>=3.14?this.kTurnInstant[e]=1:(this.kTurnCos[e]=ir(n),this.kTurnSin[e]=rr(n)),this.kHp[e]=t.hp,this.kArmor[e]=t.armor,this.kAir[e]=+(t.layer===Ci.Air),this.kPushable[e]=t.pushable&&!t.immobile?1:0,this.kImmobile[e]=+!!t.immobile,t.radius>this.maxRadius&&(this.maxRadius=t.radius),this.kLayer.push(lr(this.grid,t.radius));let r=t.weapon;r&&(this.kWeapon[e]=1,this.wRange[e]=r.range,this.wAcq[e]=r.acquireBonus,this.wCd[e]=Math.max(1,Math.round(r.cooldown*ea)),this.wDp[e]=Math.max(0,Math.round(r.damagePoint*ea)),this.wBs[e]=Math.max(0,Math.round(r.backswing*ea)),this.wDamage[e]=r.damage,this.wDelivery[e]=r.delivery,this.wProjStep[e]=r.projectileSpeed*ta,this.wSplashR[e]=r.splashRadius,this.wSplashFall[e]=r.splashFalloff,this.wSplashFriendly[e]=+!!r.splashFriendly,this.wAimCos[e]=r.aimCos,this.wTargets[e]=r.targets)}let d=fo;this.events={count:0,dropped:0,type:new Uint8Array(d),unit:new Int32Array(d),unitSlot:new Int32Array(d),other:new Int32Array(d),otherSlot:new Int32Array(d),x0:new Float32Array(d),z0:new Float32Array(d),x1:new Float32Array(d),z1:new Float32Array(d),value:new Float32Array(d)};let f=this;this.view={get tick(){return f.tick},get slotEnd(){return f.slotEnd},get unitCount(){return f.unitCount},alive:this.alive,id:this.id,kind:this.kind,team:this.team,prevX:this.ppx,prevZ:this.ppz,x:this.px,z:this.pz,dirX:this.fx,dirZ:this.fz,prevDirX:this.pfx,prevDirZ:this.pfz,velX:this.vx,velZ:this.vz,hp:this.hp,state:this.state,stateTick:this.stateTick,target:this.target,lastShotTick:this.lastShot,order:this.oType,destX:this.destX,destZ:this.destZ}}step(e){let t=this.tick,n=this.events,r=this.evBase,i=n.count-r;if(i>0&&r>0){let e=n.count;n.type.copyWithin(0,r,e),n.unit.copyWithin(0,r,e),n.unitSlot.copyWithin(0,r,e),n.other.copyWithin(0,r,e),n.otherSlot.copyWithin(0,r,e),n.x0.copyWithin(0,r,e),n.z0.copyWithin(0,r,e),n.x1.copyWithin(0,r,e),n.z1.copyWithin(0,r,e),n.value.copyWithin(0,r,e)}n.count=i>0?i:0,n.dropped=0;for(let e=0;e<this.deadCount;e++){let t=this.deadList[e];this.state[t]=bi.Idle,this.freeSlots[this.freeCount++]=t}if(this.deadCount=0,e)for(let n=0;n<e.length;n++)this.applyCommand(e[n],t);let a=this.slotEnd,{alive:o,px:s,pz:c,ppx:l,ppz:u,fx:d,fz:f,pfx:p,pfz:m}=this;for(let e=0;e<a;e++)o[e]&&(l[e]=s[e],u[e]=c[e],p[e]=d[e],m[e]=f[e]);this.buildGrid(),this.tradeSlots(t),this.dqN=0;for(let e=0;e<a;e++)o[e]&&this.think(e,t);this.stepProjectiles(),this.applyDamage(t),this.markAwake();for(let e=0;e<a;e++)o[e]&&this.steer(e);this.integrate();for(let e=0;e<a;e++)o[e]&&this.post(e,t);this.tick=t+1,this.evBase=n.count}spawn(e,t,n,r){let i;if(this.freeCount>0)i=this.freeSlots[--this.freeCount];else if(this.slotEnd<this.capacity)i=this.slotEnd++;else return-1;let a=++this.gen[i]*this.capacity+i;return this.alive[i]=1,this.id[i]=a,this.kind[i]=e,this.team[i]=t,this.px[i]=n,this.pz[i]=r,this.ppx[i]=n,this.ppz[i]=r,this.vx[i]=0,this.vz[i]=0,this.fx[i]=0,this.fz[i]=t===0?1:-1,this.pfx[i]=0,this.pfz[i]=this.fz[i],this.hp[i]=this.kHp[e],this.state[i]=bi.Idle,this.stateTick[i]=this.tick,this.target[i]=-1,this.targetId[i]=-1,this.attackStart[i]=-1,this.fired[i]=0,this.cooldownReady[i]=-1e6,this.lastShot[i]=-1,this.oType[i]=K.None,this.oTarget[i]=-1,this.destX[i]=n,this.destZ[i]=r,this.goalX[i]=n,this.goalZ[i]=r,this.goalCell[i]=-1,this.directOK[i]=0,this.directTick[i]=0,this.chaseOK[i]=0,this.chaseTick[i]=0,this.bestRemain[i]=1/0,this.stuck[i]=0,this.anchorX[i]=n,this.anchorZ[i]=r,this.forceScan[i]=1,this.kick[i]=0,this.group[i]=0,this.soft[i]=1,this.settle[i]=0,this.returning[i]=0,this.resigned[i]=0,this.patience[i]=0,this.calmTick[i]=0,this.jamTick[i]=-1e5,this.nbcTick[i]=-1e5,this.nbcN[i]=0,this.swaps[i]=0,this.mob[i]=this.kPushable[e]?io:oo,this.qHead[i]=0,this.qLen[i]=0,this.unitCount++,this.emit(xi.Spawn,i,-1,e),a}slotOf(e){if(e<0)return-1;let t=e%this.capacity;return this.alive[t]&&this.id[t]===e?t:-1}hash(){let e=dt(this.tick,this.slotEnd);e=dt(e,this.unitCount),e=dt(e,this.freeCount),e=dt(e,this.deadCount),e=dt(e,this.projCount),e=dt(e,this.randCounter),e=dt(e,this.nextGroup);let t=this.slotEnd;for(let n=0;n<this.stateArrays.length;n++){let r=this.stateArrays[n],i=this.hashViews[n],a=this.stateStride[n],o=a===0?this.projCount:t*a,s=r instanceof Uint8Array?o:o*(r.BYTES_PER_ELEMENT>>2),c=n+1;for(let e=0;e<s;e++)c=Math.imul(c^i[e],0x9e3779b1)+0x7f4a7c15|0,c^=c>>>15;e=ut(e^c)}return e>>>0}save(){return{buffers:this.stateArrays.map(e=>e.buffer.slice(0)),meta:Int32Array.of(this.tick,this.slotEnd,this.unitCount,this.freeCount,this.deadCount,this.projCount,this.randCounter,this.nextGroup)}}restore(e){for(let t=0;t<this.stateArrays.length;t++){let n=this.stateArrays[t];new Uint8Array(n.buffer).set(new Uint8Array(e.buffers[t]))}let t=e.meta;this.tick=t[0],this.slotEnd=t[1],this.unitCount=t[2],this.freeCount=t[3],this.deadCount=t[4],this.projCount=t[5],this.randCounter=t[6],this.nextGroup=t[7],this.events.count=0,this.evBase=0}applyCommand(e,t){if(e.type===K.Spawn){this.spawn(e.kind??0,e.team??0,e.x??0,e.z??0);return}let n=e.units;if(!n)return;let r=0,i=this.sel;for(let e=0;e<n.length&&r<this.capacity;e++){let t=this.slotOf(n[e]);t>=0&&!this.kImmobile[this.kind[t]]&&(i[r++]=t)}if(r===0)return;let a=!!e.queue;switch(e.type){case K.Stop:for(let e=0;e<r;e++){let n=i[e];this.qLen[n]=0,this.beginOrder(n,K.None,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(xi.OrderAck,n,-1,K.Stop)}break;case K.Hold:for(let e=0;e<r;e++){let n=i[e];this.giveOrder(n,a,K.Hold,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(xi.OrderAck,n,-1,K.Hold)}break;case K.AttackTarget:{let n=e.target??-1,o=this.slotOf(n);if(o<0)break;for(let e=0;e<r;e++){let r=i[e];r!==o&&(this.giveOrder(r,a,K.AttackTarget,this.px[o],this.pz[o],this.px[o],this.pz[o],0,0,0,0,n,0,0,t),this.emit(xi.OrderAck,r,o,K.AttackTarget))}break}case K.Move:case K.AttackMove:case K.Patrol:{let n=e.x??0,o=e.z??0;for(let e=0;e<r;e++){let t=i[e],n=this.px[t],r=this.pz[t];if(a){let e=this.qLen[t];if(e>0){let i=t*na+(this.qHead[t]+e-1)%na,a=this.qType[i];(a===K.Move||a===K.AttackMove)&&(n=this.qX[i],r=this.qZ[i])}else{let e=this.oType[t];(e===K.Move||e===K.AttackMove)&&(n=this.destX[t],r=this.destZ[t])}}this.orgX[e]=n,this.orgZ[e]=r}if(e.type===K.Patrol){this.planGroup(r,n,o,!1);let e=this.planGX,s=this.planGZ,c=this.planArrive;for(let e=0;e<r;e++)this.slot2X[e]=this.slotX[e],this.slot2Z[e]=this.slotZ[e];let l=0,u=0;for(let e=0;e<r;e++)l+=this.orgX[e],u+=this.orgZ[e];this.planGroup(r,l/r,u/r,!0);for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,K.Patrol,this.slot2X[n],this.slot2Z[n],e,s,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,-1,Math.max(c,this.planArrive),0,t);{let t=this.emit(xi.OrderAck,r,-1,K.Patrol);t>=0&&(this.events.x1[t]=e,this.events.z1[t]=s)}}}else{this.planGroup(r,n,o,!1);let s=this.nextGroup++;for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,e.type,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,0,0,0,0,-1,this.planArrive,s,t);{let t=this.emit(xi.OrderAck,r,-1,e.type);t>=0&&(this.events.x1[t]=this.planGX,this.events.z1[t]=this.planGZ)}}}}}}planGroup(e,t,n,r){let i=this.sel,a=this.orgX,o=this.orgZ,s=this.slotX,c=this.slotZ,l=this.kLayer[this.kind[i[0]]],u=0,d=!1;for(let t=0;t<e;t++){let e=this.kind[i[t]];this.kRadius[e]>u&&(u=this.kRadius[e],l=this.kLayer[e]),this.kAir[e]||(d=!0)}let f=l.grid,p=ur(f,t,n),m=l.nearest[p],h=t,g=n;d&&m>=0&&(m!==p||!this.inMap(t,n))&&(h=dr(f,m),g=fr(f,m)),this.planGX=h,this.planGZ=g;let _=0,v=0,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let t=0;t<e;t++){let e=a[t],n=o[t];_+=e,v+=n,e<y&&(y=e),e>b&&(b=e),n<x&&(x=n),n>S&&(S=n)}_/=e,v/=e;let C=0;for(let t=0;t<e;t++){let e=a[t]-_,n=o[t]-v,r=e*e+n*n;r>C&&(C=r)}let w=2*u+pa,T=w*Math.sqrt(.2757*e),E=T*1.7+2,D=r||C<=E*E&&!(h>=y&&h<=b&&g>=x&&g<=S),O=this.claimX,k=this.claimZ,A=this.claimMov,j=r?0:this.collectClaims(e,h,g,w*Math.sqrt(.2757*(e+this.unitCount))+2*w+E,d),M=.81*w*w;if(e===1&&!r){let e=!0;for(let t=0;t<j;t++){let n=O[t]-h,r=k[t]-g;if(n*n+r*r<M){e=!1;break}}if(e){s[0]=h,c[0]=g,this.planArrive=1;return}D=!1}if(D){for(let t=0;t<e&&D;t++){let e=h+a[t]-_,n=g+o[t]-v;if(!this.inMap(e,n)||d&&!hr(f,h,g,e,n,l.radius+.01)){D=!1;break}for(let t=0;t<j;t++){if(!A[t])continue;let r=O[t]-e,i=k[t]-n;if(r*r+i*i<M){D=!1;break}}s[t]=e,c[t]=n}if(D){this.planArrive=1.5;return}}let N=this.candX,P=this.candZ,F=this.used,I=this.taken,L=this.keyD,R=0;for(let t=0;t<mo&&R<e;t++){let e=h+ho[t]*w,n=g+go[t]*w;if(!this.inMap(e,n)||d&&!hr(f,h,g,e,n,l.radius+.01))continue;let r=!0;for(let t=0;t<j;t++){let i=O[t]-e,a=k[t]-n;if(i*i+a*a<M){r=!1;break}}r&&(N[R]=e,P[R]=n,F[R]=0,R++)}for(let t=0;t<e;t++){let e=a[t]-h,n=o[t]-g;L[t]=e*e+n*n,I[t]=0}for(let t=0;t<e;t++){let t=-1,n=-1;for(let r=0;r<e;r++)!I[r]&&L[r]>n&&(n=L[r],t=r);I[t]=1;let r=-1,i=1/0,l=a[t],u=o[t];for(let e=0;e<R;e++){if(F[e])continue;let t=N[e]-l,n=P[e]-u,a=t*t+n*n;a<i&&(i=a,r=e)}r>=0?(F[r]=1,s[t]=N[r],c[t]=P[r]):(s[t]=h,c[t]=g)}this.planArrive=1.2+.4*T}collectClaims(e,t,n,r,i){let a=this.sel,o=this.inSel,s=this.oType,c=this.team[a[0]],l=r*r;for(let t=0;t<e;t++)o[a[t]]=1;let u=0;for(let e=0,r=this.slotEnd;e<r;e++){if(!this.alive[e]||o[e]||this.team[e]!==c||this.kAir[this.kind[e]]===1===i)continue;let r=s[e],a,d,f=0;if(r===K.None||r===K.Hold)a=this.anchorX[e],d=this.anchorZ[e];else if((r===K.Move||r===K.AttackMove)&&this.qLen[e]===0)a=this.destX[e],d=this.destZ[e],f=1;else continue;let p=a-t,m=d-n;p*p+m*m>l||(this.claimX[u]=a,this.claimZ[u]=d,this.claimMov[u]=f,u++)}for(let t=0;t<e;t++)o[a[t]]=0;return u}inMap(e,t){let n=this.grid.half;return e>-n&&e<n&&t>-n&&t<n}tradeSlots(e){let t=this.slotEnd,{alive:n,oType:r,group:i,kind:a,px:o,pz:s,destX:c,destZ:l,nbIdx:u}=this;for(let d=e%3;d<t;d+=3){if(!n[d])continue;let t=r[d],f=i[d];if(t===K.None){if(f===0||this.settle[d]===0||this.attackStart[d]>=0||this.swaps[d]>=ya)continue;let e=this.gather(d,ba);for(let t=0;t<e;t++){let e=u[t];if(i[e]!==f||a[e]!==a[d]||r[e]!==K.None||this.mob[e]===oo||this.attackStart[e]>=0||this.swaps[e]>=ya)continue;let n=o[d],c=s[d],l=o[e],p=s[e],m=this.anchorX[d],h=this.anchorZ[d],g=this.anchorX[e],_=this.anchorZ[e],v=(m-n)*(m-n)+(h-c)*(h-c)+(g-l)*(g-l)+(_-p)*(_-p);if((g-n)*(g-n)+(_-c)*(_-c)+(m-l)*(m-l)+(h-p)*(h-p)<v*.92-.02){if(this.anchorX[d]=g,this.anchorZ[d]=_,this.anchorX[e]=m,this.anchorZ[e]=h,this.returning[d]=0,this.returning[e]=0,this.swaps[d]++,this.swaps[e]++,this.swaps[d]>=ya)break;this.settle[e]===0&&(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.calmTick[d])}}continue}if(f===0||t!==K.Move&&t!==K.AttackMove)continue;let p=this.gather(d,ba);for(let n=0;n<p;n++){let p=u[n];if(a[p]!==a[d])continue;if(i[p]!==f){if(r[p]!==t||this.team[p]!==this.team[d]||this.qLen[d]!==0||this.qLen[p]!==0)continue;let e=this.goalX[p]-this.goalX[d],n=this.goalZ[p]-this.goalZ[d];if(e*e+n*n>4)continue}let m=o[d],h=s[d],g=o[p],_=s[p],v=c[d],y=l[d],b=(v-m)*(v-m)+(y-h)*(y-h);if(r[p]===t){let e=c[p],t=l[p],n=b+(e-g)*(e-g)+(t-_)*(t-_);(e-m)*(e-m)+(t-h)*(t-h)+(v-g)*(v-g)+(y-_)*(y-_)<n*.92-.02&&(c[d]=e,l[d]=t,c[p]=v,l[p]=y,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.directTick[p]=0,this.bestRemain[p]=1/0,this.stuck[p]=0)}else if(r[p]===K.None&&this.mob[p]===io&&this.attackStart[p]<0&&this.qLen[p]===0&&!this.resigned[p]){let n=this.anchorX[p],r=this.anchorZ[p];(n-m)*(n-m)+(r-h)*(r-h)+(v-g)*(v-g)+(y-_)*(y-_)<b*.92-.02&&(c[d]=n,l[d]=r,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.beginOrder(p,t,v,y,this.goalX[d],this.goalZ[d],0,0,0,0,-1,this.arriveR[d],f,e))}}}}giveOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=this.oType[e];if(t&&h!==K.None&&h!==K.Hold){let t=this.qLen[e];if(t>=na)return;let m=e*na+(this.qHead[e]+t)%na;this.qType[m]=n,this.qTarget[m]=d,this.qArrive[m]=f,this.qGroup[m]=p,this.qX[m]=r,this.qZ[m]=i,this.qGX[m]=a,this.qGZ[m]=o,this.qAX[m]=s,this.qAZ[m]=c,this.qAGX[m]=l,this.qAGZ[m]=u,this.qLen[e]=t+1}else this.qLen[e]=0,this.beginOrder(e,n,r,i,a,o,s,c,l,u,d,f,p,m)}beginOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p){this.attackStart[e]=-1,this.fired[e]=0,this.oType[e]=t,this.oTarget[e]=u,this.group[e]=f,this.destX[e]=n,this.destZ[e]=r,this.goalX[e]=i,this.goalZ[e]=a,this.auxX[e]=o,this.auxZ[e]=s,this.auxGX[e]=c,this.auxGZ[e]=l,this.arriveR[e]=d,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[ur(this.grid,i,a)],this.directTick[e]=0,this.chaseTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.forceScan[e]=1,this.kick[e]=1,this.settle[e]=0,this.returning[e]=0,this.resigned[e]=0,this.jamTick[e]=-1e5,this.swaps[e]=0,this.target[e]=-1,this.targetId[e]=-1,t===K.None||t===K.Hold?(this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.setState(e,bi.Idle,p)):this.setState(e,bi.Moving,p)}finishOrder(e,t){if(this.oType[e]===K.Patrol){let t=this.destX[e],n=this.destZ[e],r=this.goalX[e],i=this.goalZ[e];this.destX[e]=this.auxX[e],this.destZ[e]=this.auxZ[e],this.goalX[e]=this.auxGX[e],this.goalZ[e]=this.auxGZ[e],this.auxX[e]=t,this.auxZ[e]=n,this.auxGX[e]=r,this.auxGZ[e]=i,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[ur(this.grid,this.goalX[e],this.goalZ[e])],this.directTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1;return}let n=this.qLen[e];if(n>0){let r=e*na+this.qHead[e];this.qHead[e]=(this.qHead[e]+1)%na,this.qLen[e]=n-1,this.beginOrder(e,this.qType[r],this.qX[r],this.qZ[r],this.qGX[r],this.qGZ[r],this.qAX[r],this.qAZ[r],this.qAGX[r],this.qAGZ[r],this.qTarget[r],this.qArrive[r],this.qGroup[r],t)}else this.oType[e]=K.None,this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.forceScan[e]=1,this.setState(e,bi.Idle,t)}setState(e,t,n){this.state[e]!==t&&(this.state[e]=t,this.stateTick[e]=n)}emit(e,t,n,r){let i=this.events,a=i.count;if(a>=fo)return i.dropped++,-1;let o=n>=0?n:t;return i.type[a]=e,i.unit[a]=this.id[t],i.unitSlot[a]=t,i.other[a]=n>=0?this.id[n]:-1,i.otherSlot[a]=n,i.x0[a]=this.px[t],i.z0[a]=this.pz[t],i.x1[a]=this.px[o],i.z1[a]=this.pz[o],i.value[a]=r,i.count=a+1,a}think(e,t){let n=this.mob[e];this.decide(e,t),this.mob[e]===ao?(this.kick[e]||n!==ao)&&(this.vx[e]=this.pvx[e],this.vz[e]=this.pvz[e]):n===ao&&(this.vx[e]=0,this.vz[e]=0),this.kick[e]=0}decide(e,t){let n=this.kind[e];this.pvx[e]=0,this.pvz[e]=0,this.wantFace[e]=0,this.following[e]=0,this.finalStep[e]=0,this.remT[e]=1/0,this.polite[e]=0,this.homing[e]=0,this.offPost[e]=0;let r=this.target[e];if(r>=0&&(!this.alive[r]||this.id[r]!==this.targetId[e])&&(r=-1,this.target[e]=-1,this.targetId[e]=-1,this.forceScan[e]=1),this.attackStart[e]>=0){let i=t-this.attackStart[e];if(this.fired[e]||(r<0?this.attackStart[e]=-1:i>=this.wDp[n]&&this.fire(e,r,t)),this.fired[e]&&i>=this.wDp[n]+this.wBs[n]&&(this.attackStart[e]=-1,this.fired[e]=0),this.attackStart[e]>=0){this.mob[e]=oo,this.setState(e,this.fired[e]?bi.Backswing:bi.Windup,t),r>=0&&this.faceUnit(e,r);return}}let i=this.kWeapon[n]===1;switch(this.oType[e]){case K.Move:this.follow(e,t);return;case K.AttackMove:case K.Patrol:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,co))return;this.follow(e,t);return;case K.AttackTarget:{let r=this.slotOf(this.oTarget[e]);if(r<0||!i||!(this.wTargets[n]&1<<this.kAir[this.kind[r]])){this.finishOrder(e,t),this.standIdle(e,n);return}this.target[e]!==r&&(this.target[e]=r,this.targetId[e]=this.id[r],this.chaseTick[e]=0),this.engage(e,r,t,lo)||this.standIdle(e,n);return}case K.Hold:if(this.mob[e]=oo,i&&(r=this.acquire(e,r,t,0))>=0&&this.engage(e,r,t,so))return;this.setState(e,bi.Idle,t);return;default:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,uo)){this.returning[e]=0,this.mob[e]===ao&&this.unsettle(e,t);return}if(this.settle[e]>0&&(this.offPost[e]=1,this.goHome(e,n,t)))return;this.standIdle(e,n)}}unsettle(e,t){this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=t-30,this.resigned[e]=0}goHome(e,t,n){let r=this.anchorX[e]-this.px[e],i=this.anchorZ[e]-this.pz[e],a=r*r+i*i;if(a<=ma*ma)return this.settle[e]=0,this.returning[e]=0,!1;let o=this.kSpeed[t];if(o<=0)return this.settle[e]=0,!1;if(!this.returning[e]){if(n-this.calmTick[e]<30||(n+e)%8!=0)return!1;let r=this.occupant(e);if(r>=0){if(this.team[r]===this.team[e]&&this.kind[r]===t&&this.oType[r]===K.None&&this.mob[r]===io&&!this.returning[r]){let t=this.anchorX[r]-this.px[r],i=this.anchorZ[r]-this.pz[r];if(t*t+i*i>.06&&this.swaps[e]<ya&&this.swaps[r]<ya){this.swaps[e]++,this.swaps[r]++;let t=this.anchorX[r],i=this.anchorZ[r];return this.anchorX[r]=this.anchorX[e],this.anchorZ[r]=this.anchorZ[e],this.settle[r]=1,this.patience[r]=30,this.resigned[r]=0,this.calmTick[r]=n-30,this.anchorX[e]=t,this.anchorZ[e]=i,this.settle[e]=3,this.patience[e]=30,this.resigned[e]=0,!1}}return this.oType[r]===K.None&&!this.returning[r]&&(this.settle[r]===0||this.team[r]!==this.team[e])?this.stayPut(e):--this.patience[e]===0&&this.resign(e),!1}if(mr[0]=this.px[e],mr[1]=this.pz[e],mr[2]=this.anchorX[e],mr[3]=this.anchorZ[e],mr[4]=this.kLayer[t].rCheck,!this.kAir[t]&&!gr(this.kLayer[t].grid))return this.stayPut(e),!1;this.returning[e]=1,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1}let s=Math.sqrt(a);return s<=o*ta?(this.pvx[e]=r*ea,this.pvz[e]=i*ea):(this.pvx[e]=r/s*o,this.pvz[e]=i/s*o),this.remT[e]=s/o,this.remainNow[e]=s,this.mob[e]=ao,this.polite[e]=1,this.homing[e]=1,this.setState(e,bi.Moving,n),!0}resign(e){this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}stayPut(e){this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}claimed(e,t,n){let r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=this.team[e],o=this.grid.half,s=this.gridRes,c=1/ra,l=Math.floor((t-3+o)*c),u=Math.floor((t+3+o)*c),d=Math.floor((n-3+o)*c),f=Math.floor((n+3+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let o=d;o<=f;o++)for(let c=l;c<=u;c++){let l=o*s+c;for(let o=this.gStart[l],s=this.gStart[l+1];o<s;o++){let s=this.gItems[o];if(s===e||!this.alive[s]||this.team[s]!==a||this.oType[s]!==K.None||this.kAir[this.kind[s]]!==i)continue;let c=this.anchorX[s]-t,l=this.anchorZ[s]-n,u=(r+this.kRadius[this.kind[s]])*.9;if(c*c+l*l<u*u)return!0}}return!1}occupant(e){let t=this.anchorX[e],n=this.anchorZ[e],r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=r+this.maxRadius,o=this.grid.half,s=this.gridRes,c=1/ra,l=Math.floor((t-a+o)*c),u=Math.floor((t+a+o)*c),d=Math.floor((n-a+o)*c),f=Math.floor((n+a+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let a=d;a<=f;a++)for(let o=l;o<=u;o++){let c=a*s+o;for(let a=this.gStart[c],o=this.gStart[c+1];a<o;a++){let o=this.gItems[a];if(o===e||!this.alive[o]||this.kAir[this.kind[o]]!==i||this.team[o]===this.team[e]&&this.oType[o]===K.None&&this.settle[o]>0&&!this.returning[o]&&this.attackStart[o]<0)continue;let s=this.px[o]-t,c=this.pz[o]-n,l=(r+this.kRadius[this.kind[o]])*.9;if(s*s+c*c<l*l)return o}}return-1}standIdle(e,t){this.mob[e]=this.kPushable[t]?io:oo}faceUnit(e,t){let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e],i=Math.sqrt(n*n+r*r);i>1e-6&&(this.wfx[e]=n/i,this.wfz[e]=r/i,this.wantFace[e]=1)}acquire(e,t,n,r){let i=this.kind[e],a=r?this.wRange[i]+this.wAcq[i]:this.wRange[i],o=this.kRadius[i],s=1/0;if(t>=0){if(this.team[t]===this.team[e])t=-1;else{let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e];if((s=Math.sqrt(n*n+r*r)-o-this.kRadius[this.kind[t]])<=this.wRange[i]+.3)return t;s>a+1.5&&(t=-1,s=1/0)}}if(this.forceScan[e]||(n+e)%ha===0){this.forceScan[e]=0;let n=this.scanEnemy(e,r);n>=0&&(t=n)}return t!==this.target[e]&&(this.target[e]=t,this.targetId[e]=t>=0?this.id[t]:-1,this.chaseTick[e]=0),t}scanEnemy(e,t){let n=t?this.wRange[this.kind[e]]+this.wAcq[this.kind[e]]:this.wRange[this.kind[e]],r=this.px[e],i=this.pz[e],a=this.team[e],o=this.kRadius[this.kind[e]],s=n+o+this.maxRadius,c=this.grid.half,l=this.gridRes,u=1/ra,d=Math.floor((r-s+c)*u),f=Math.floor((r+s+c)*u),p=Math.floor((i-s+c)*u),m=Math.floor((i+s+c)*u);d<0&&(d=0),p<0&&(p=0),f>=l&&(f=l-1),m>=l&&(m=l-1);let h=-1,g=n,{gStart:_,gItems:v,alive:y,px:b,pz:x,kRadius:S,kind:C,kAir:w}=this,T=this.wTargets[this.kind[e]];for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*l+t;for(let e=_[n],t=_[n+1];e<t;e++){let t=v[e];if(this.team[t]===a||!y[t]||!(T&1<<w[C[t]]))continue;let n=b[t]-r,s=x[t]-i,c=Math.sqrt(n*n+s*s)-o-S[C[t]];c<g&&(g=c,h=t)}}return h}engage(e,t,n,r){let i=this.kind[e],a=this.px[t]-this.px[e],o=this.pz[t]-this.pz[e],s=Math.sqrt(a*a+o*o),c=this.state[e],l=c===bi.Aiming||c===bi.Windup||c===bi.Backswing;if(s<=this.wRange[i]+this.kRadius[i]+this.kRadius[this.kind[t]]+(l?.3:0)){this.mob[e]=oo;let r=s>1e-6?a/s:this.fx[e],c=s>1e-6?o/s:this.fz[e];this.wfx[e]=r,this.wfz[e]=c,this.wantFace[e]=1;let l=this.wAimCos[i],u=n>=this.cooldownReady[e]&&(l<=-1||this.fx[e]*r+this.fz[e]*c>=l),d=u&&n-this.cooldownReady[e]>=this.wCd[i]?dt(this.seed,this.id[e])%no:0;return d>0?(this.cooldownReady[e]=n+d,this.setState(e,bi.Aiming,n)):u?(this.attackStart[e]=n,this.fired[e]=0,l<=-1&&(this.fx[e]=r,this.fz[e]=c),this.setState(e,bi.Windup,n),this.emit(xi.AttackStart,e,t,0),this.wDp[i]===0&&this.fire(e,t,n)):this.setState(e,bi.Aiming,n),!0}if(r===so)return!1;if(r===uo){let t=this.px[e]-this.anchorX[e],n=this.pz[e]-this.anchorZ[e];if(t*t+n*n>36)return!1}let u=this.kSpeed[i];if(u<=0)return!1;if(n>=this.chaseTick[e]&&(mr[0]=this.px[e],mr[1]=this.pz[e],mr[2]=this.px[t],mr[3]=this.pz[t],mr[4]=this.kLayer[i].rCheck,this.chaseOK[e]=this.kAir[i]||gr(this.kLayer[i].grid)?1:0,this.chaseTick[e]=n+6),this.chaseOK[e])this.pvx[e]=a/s*u,this.pvz[e]=o/s*u;else{if(r!==lo)return!1;let a=this.kLayer[i],o=a.nearest[pr(this.grid,this.px,this.pz,t)];if(this.scr[Ea]=this.px[t],this.scr[eo]=this.pz[t],o<0||!this.steerField(e,a,o,n))return!1;let s=this.scr[Ca]-this.px[e],c=this.scr[wa]-this.pz[e],l=Math.sqrt(s*s+c*c);if(l<1e-6)return!1;this.pvx[e]=s/l*u,this.pvz[e]=c/l*u}return this.mob[e]=ao,this.setState(e,bi.Moving,n),!0}fire(e,t,n){let r=this.kind[e];this.fired[e]=1,this.cooldownReady[e]=this.attackStart[e]+this.wCd[r],this.lastShot[e]=n;let i=this.wDelivery[r]===Si.Hitscan;if(this.emit(xi.Shot,e,t,+!i),i){let n=this.queueDamage(t,e,this.id[e],r,this.team[e]);n>=0&&(this.dqX[n]=this.px[t],this.dqZ[n]=this.pz[t],this.dqSX[n]=this.px[e],this.dqSZ[n]=this.pz[e])}else if(this.projCount<po){let n=this.projCount++;this.jX[n]=this.px[e],this.jZ[n]=this.pz[e],this.jTX[n]=this.px[t],this.jTZ[n]=this.pz[t],this.jSX[n]=this.px[e],this.jSZ[n]=this.pz[e],this.jTarget[n]=t,this.jTargetId[n]=this.id[t],this.jOwner[n]=e,this.jOwnerId[n]=this.id[e],this.jKind[n]=r,this.jTeam[n]=this.team[e]}}queueDamage(e,t,n,r,i){let a=this.dqN;return a>=this.dqTarget.length?-1:(this.dqTarget[a]=e,this.dqOwner[a]=t,this.dqOwnerId[a]=n,this.dqKind[a]=r,this.dqTeam[a]=i,this.dqN=a+1,a)}stepProjectiles(){for(let e=0;e<this.projCount;e++){let t=this.jTarget[e];t>=0&&this.alive[t]&&this.id[t]===this.jTargetId[e]?(this.jTX[e]=this.px[t],this.jTZ[e]=this.pz[t]):t=-1;let n=this.jTX[e]-this.jX[e],r=this.jTZ[e]-this.jZ[e],i=Math.sqrt(n*n+r*r),a=this.wProjStep[this.jKind[e]];if(i<=a||a<=0){let n=this.queueDamage(t,this.jOwner[e],this.jOwnerId[e],this.jKind[e],this.jTeam[e]);n>=0&&(this.dqX[n]=this.jTX[e],this.dqZ[n]=this.jTZ[e],this.dqSX[n]=this.jSX[e],this.dqSZ[n]=this.jSZ[e]);let r=--this.projCount;e!==r&&(this.jX[e]=this.jX[r],this.jZ[e]=this.jZ[r],this.jTX[e]=this.jTX[r],this.jTZ[e]=this.jTZ[r],this.jSX[e]=this.jSX[r],this.jSZ[e]=this.jSZ[r],this.jTarget[e]=this.jTarget[r],this.jTargetId[e]=this.jTargetId[r],this.jOwner[e]=this.jOwner[r],this.jOwnerId[e]=this.jOwnerId[r],this.jKind[e]=this.jKind[r],this.jTeam[e]=this.jTeam[r]),e--}else this.jX[e]+=n/i*a,this.jZ[e]+=r/i*a}}applyDamage(e){for(let t=0;t<this.dqN;t++){let n=this.dqKind[t],r=this.wDamage[n],i=this.wSplashR[n],a=this.dqOwner[t];if(a>=0&&this.id[a]!==this.dqOwnerId[t]&&(a=-1),i<=0){let n=this.dqTarget[t];n>=0&&this.alive[n]&&(this.scr[to]=r,this.hurt(n,t,a,e));continue}let o=this.dqX[t],s=this.dqZ[t],c=this.grid.half,l=this.gridRes,u=1/ra,d=i+this.maxRadius+.2,f=Math.floor((o-d+c)*u),p=Math.floor((o+d+c)*u),m=Math.floor((s-d+c)*u),h=Math.floor((s+d+c)*u);f<0&&(f=0),m<0&&(m=0),p>=l&&(p=l-1),h>=l&&(h=l-1);let g=this.wSplashFriendly[n]===1,_=this.wSplashFall[n],v=this.dqTeam[t];for(let n=m;n<=h;n++)for(let c=f;c<=p;c++){let u=n*l+c;for(let n=this.gStart[u],c=this.gStart[u+1];n<c;n++){let c=this.gItems[n];if(!this.alive[c]||!g&&this.team[c]===v)continue;let l=this.px[c]-o,u=this.pz[c]-s,d=Math.sqrt(l*l+u*u)-this.kRadius[this.kind[c]];d>i||(d<0&&(d=0),this.scr[to]=r*(1-(1-_)*d/i),this.hurt(c,t,a,e))}}}this.dqN=0}hurt(e,t,n,r){let i=this.scr[to]-this.kArmor[this.kind[e]];i<.5&&(i=.5);let a=this.hp[e]-i;this.hp[e]=a>0?a:0;let o=this.emit(xi.Hit,e,n,0);if(o>=0){let n=this.events;n.x0[o]=this.dqSX[t],n.z0[o]=this.dqSZ[t],n.x1[o]=this.px[e],n.z1[o]=this.pz[e],n.value[o]=i}if(a<=0){this.alive[e]=0,this.state[e]=bi.Dead,this.stateTick[e]=r,this.vx[e]=0,this.vz[e]=0,this.unitCount--,this.deadList[this.deadCount++]=e;let t=this.emit(xi.Death,e,n,0);if(t>=0){let n=this.events;n.x0[t]=this.px[e],n.z0[t]=this.pz[e],n.x1[t]=this.fx[e],n.z1[t]=this.fz[e]}}}follow(e,t){let n=this.kind[e],r=this.kSpeed[n],i=this.px[e],a=this.pz[e],o=this.destX[e]-i,s=this.destZ[e]-a,c=Math.sqrt(o*o+s*s);if(this.mob[e]=ao,this.following[e]=1,this.setState(e,bi.Moving,t),c<=ma||r<=0){this.remainNow[e]=0;return}let l=this.kLayer[n],u,d,f,p;if(t>=this.directTick[e]){mr[0]=i,mr[1]=a,mr[2]=this.destX[e],mr[3]=this.destZ[e],mr[4]=l.rCheck;let r=this.kAir[n]===1||gr(l.grid);this.directOK[e]=+!!r,this.directTick[e]=t+(r?8:4)}if(this.directOK[e])u=o,d=s,f=c,p=!0,this.remainNow[e]=c,this.remT[e]=c/r;else{let n=this.goalCell[e];if(this.scr[Ea]=this.goalX[e],this.scr[eo]=this.goalZ[e],n<0||!this.steerField(e,l,n,t)){this.destX[e]=i,this.destZ[e]=a,this.remainNow[e]=0;return}u=this.scr[Ca]-i,d=this.scr[wa]-a,f=Math.sqrt(u*u+d*d),p=!1;let r=this.destX[e]-this.goalX[e],o=this.destZ[e]-this.goalZ[e];if(this.remainNow[e]=this.scr[Ta]+Math.sqrt(r*r+o*o),f<1e-6)return}let m=r*ta;p&&f<=m?(this.pvx[e]=u*ea,this.pvz[e]=d*ea,this.finalStep[e]=1):!p&&f<=m?(this.pvx[e]=u*ea,this.pvz[e]=d*ea):(this.pvx[e]=u/f*r,this.pvz[e]=d/f*r)}steerField(e,t,n,r){let i=t.grid,a=this.px[e],o=this.pz[e],s=this.scr[Ea],c=this.scr[eo],l=t.nearest[pr(i,this.px,this.pz,e)];if(l<0)return!1;let u=wr(t,n,r);if(!Cr(t,u,l))return!1;let d=u.parent[l];if(d===n)this.scr[Ca]=s,this.scr[wa]=c;else{this.scr[Ca]=dr(i,d),this.scr[wa]=fr(i,d);let e=this.scr[Ca]-a,r=this.scr[wa]-o;if(e*e+r*r<16){let e=u.parent[d],r=e===n?s:dr(i,e),l=e===n?c:fr(i,e);mr[0]=a,mr[1]=o,mr[2]=r,mr[3]=l,mr[4]=t.rCheck,gr(i)&&(d=e,this.scr[Ca]=r,this.scr[wa]=l)}}let f=this.scr[Ca]-a,p=this.scr[wa]-o;return this.scr[Ta]=u.g[d]*i.cs+Math.sqrt(f*f+p*p),!0}buildGrid(){let e=this.gridRes,t=this.grid.half,n=1/ra,{gStart:r,gFill:i,gItems:a,gCell:o,alive:s,px:c,pz:l}=this,u=this.slotEnd;r.fill(0);for(let i=0;i<u;i++){if(!s[i])continue;let a=Math.floor((c[i]+t)*n),u=Math.floor((l[i]+t)*n);a<0?a=0:a>=e&&(a=e-1),u<0?u=0:u>=e&&(u=e-1);let d=u*e+a;o[i]=d,r[d+1]++}let d=e*e;for(let e=0;e<d;e++)r[e+1]+=r[e],i[e]=r[e];for(let e=0;e<u;e++)s[e]&&(a[i[o[e]]++]=e)}gather(e,t){let n=t===Sa,r=t===Sa?ia:t===xa?2*this.maxRadius+2.3:2.4,i=this.px[e],a=this.pz[e],o=r*r,s=this.grid.half,c=this.gridRes,l=1/ra,u=Math.floor((i-r+s)*l),d=Math.floor((i+r+s)*l),f=Math.floor((a-r+s)*l),p=Math.floor((a+r+s)*l);u<0&&(u=0),f<0&&(f=0),d>=c&&(d=c-1),p>=c&&(p=c-1);let{gStart:m,gItems:h,alive:g,px:_,pz:v,nbIdx:y,nbD2:b,nbKey:x,pvx:S,pvz:C,mob:w}=this,T=S[e],E=C[e],D=0;for(let t=f;t<=p;t++)for(let r=u;r<=d;r++){let s=t*c+r;for(let t=m[s],r=m[s+1];t<r;t++){let r=h[t];if(r===e||!g[r])continue;let s=_[r]-i,c=v[r]-a,l=s*s+c*c;if(l>=o)continue;let u=l,d;if(n&&w[r]===ao&&T*S[r]+E*C[r]<0&&s*T+c*E>0&&(u=l*.2),D<aa)d=D++;else if(u>=x[D-1])continue;else d=D-1;for(;d>0&&x[d-1]>u;)x[d]=x[d-1],b[d]=b[d-1],y[d]=y[d-1],d--;x[d]=u,b[d]=l,y[d]=r}}return D}markAwake(){let{wake:e,alive:t,mob:n,vx:r,vz:i,gCell:a}=this,o=this.gridRes,s=Math.ceil((2*this.maxRadius+2.3)/ra);e.fill(0);for(let c=0,l=this.slotEnd;c<l;c++){if(!t[c])continue;let l=n[c];if(l!==ao&&(l!==io||r[c]===0&&i[c]===0))continue;let u=a[c],d=u%o,f=(u-d)/o,p=d-s<0?0:d-s,m=d+s>=o?o-1:d+s,h=f-s<0?0:f-s,g=f+s>=o?o-1:f+s;for(let t=h;t<=g;t++)for(let n=p,r=t*o;n<=m;n++)e[r+n]=1}}neighbours(e){let t=this.tick,n=e*aa,{nbIdx:r,nbD2:i,nbc:a,px:o,pz:s,alive:c}=this;if(this.nbcTick[e]===t-1&&(e+t&1)==1){let t=this.nbcN[e],l=o[e],u=s[e],d=0;for(let e=0;e<t;e++){let t=a[n+e];if(!c[t])continue;let f=o[t]-l,p=s[t]-u;r[d]=t,i[d]=f*f+p*p,d++}return d}let l=this.gather(e,Sa);for(let e=0;e<l;e++)a[n+e]=r[e];return this.nbcN[e]=l,this.nbcTick[e]=t,l}steer(e){let t=this.mob[e];if(this.nvx[e]=0,this.nvz[e]=0,this.softWant[e]=0,this.jam[e]=0,t===oo)return;let n=this.kind[e],r=this.kRadius[n],i=this.team[e],a=this.kAir[n],o=this.group[e],s=this.kSpeed[n],{px:c,pz:l,vx:u,vz:d,mob:f,nbIdx:p,nbD2:m,kRadius:h,kind:g,pvx:_,pvz:v,group:y}=this,b=c[e],x=l[e],S=u[e],C=d[e],w=_[e],T=v[e],E,D=0,O=!1;if(t===io){if(!this.wake[this.gCell[e]])return;E=this.gather(e,xa);let t=!1,n=0,o=0,y=0;O=!1;let S=this.offPost[e]===1;for(let s=0;s<E;s++){let C=p[s];if(this.team[C]!==i||this.kAir[g[C]]!==a)continue;let w=b-c[C],T=x-l[C],E=Math.sqrt(m[s]),D=r+h[g[C]];if(f[C]===ao){if(this.polite[C]&&!S)continue;let r=_[C],i=v[C],a=Math.sqrt(r*r+i*i);if(a<1e-6)continue;let s=r/a,c=i/a,l=w*s+T*c,u=s*T-c*w;this.polite[C]||(O=!0,E-D<.9&&(y=1));let d=D+.3,f=u<0?-u:u;if(l>-.3&&l<2.6&&f<d&&l-D<this.remT[C]*a){t=!0;let r=u>0?1:u<0||e+C&1?-1:1,i=1.25-f/d;n+=(-c*r+s*.15)*i,o+=(s*r+c*.15)*i}}else if(E-D<.15&&(u[C]!==0||d[C]!==0)){let e=w*u[C]+T*d[C];if(e>.3*E&&E>1e-6){t=!0;let r=Math.sqrt(u[C]*u[C]+d[C]*d[C]),i=.7*e/(E*r);n+=u[C]/r*i,o+=d[C]/r*i}}}if(this.softWant[e]=y,!t)return;D=y;let C=Math.sqrt(n*n+o*o);if(C>1e-6){let e=s*(C<1?C:1)/C;w=n*e,T=o*e}}else E=this.neighbours(e);let k=this.remT[e],A=w*w+T*T,j=this.soft,M=j[e],N=di,P=D,F=0,I=!1;fi(),a||this.addWalls(e);for(let n=0;n<E;n++){let s=p[n];if(this.kAir[g[s]]!==a)continue;let E=f[s],D=this.team[s]===i,O=o!==0&&y[s]===o,L=r+h[g[s]],R,z;if(E===ao){if(t===io){if(!D||this.polite[s]&&!this.offPost[e])continue;R=1,z=ca,this.remT[s]<z&&(z=this.remT[s])}else{R=.5,z=oa;let e=_[s],t=v[s],r=w*e+T*t;r<0&&r*r>.09*A*(e*e+t*t)&&(c[s]-b)*w+(l[s]-x)*T>0&&(I=!0,D&&!O&&(P=1)),Math.sqrt(m[n])-L<.6&&(F=1)}}else E===io&&D?(t===ao?this.polite[e]?R=this.offPost[s]?la:1:(R=la,!O&&Math.sqrt(m[n])-L<.9&&(P=1)):R=.5,z=sa):(R=1,z=sa);D&&!O&&(L*=M>j[s]?M:j[s]),t===ao&&k<z&&(z=k),z<ta&&(z=ta),N[0]=c[s]-b,N[1]=l[s]-x,N[2]=S,N[3]=C,N[4]=u[s],N[5]=d[s],N[6]=L+fa,N[7]=1/z,N[8]=R,mi(ea,e<s?1:-1)}if(this.softWant[e]=P,this.jam[e]=F,I&&(this.nbcTick[e]=-1e5),I&&A>1e-9){let e=Math.sqrt(A),t=w-T*da,n=T+w*da,r=Math.sqrt(t*t+n*n);w=t/r*e,T=n/r*e}N[0]=w,N[1]=T,N[2]=s,yi();let L=ui[0],R=ui[1];t===io&&(L*L+R*R<.05*.05?R=L=0:O?(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.tick,this.resigned[e]=0,this.swaps[e]=0):this.settle[e]===0&&(this.resigned[e]||(this.settle[e]=1,this.patience[e]=12))),this.polite[e]&&L*L+R*R<.05*.05&&(R=L=0);let z=this.kAccelDt[n];if(z!==1/0){let e=L-S,t=R-C,n=Math.sqrt(e*e+t*t);n>z&&(L=S+e/n*z,R=C+t/n*z)}this.nvx[e]=L,this.nvz[e]=R}addWalls(e){let t=this.px[e],n=this.pz[e],r=this.kRadius[this.kind[e]],i=this.grid,a=i.res,o=i.cs,s=i.half,c=i.blocked,l=(t+s)*i.invCs,u=(n+s)*i.invCs,d=Math.floor(l),f=Math.floor(u);if(d>=0&&f>=0&&d<a&&f<a&&i.clearance[f*a+d]>r+.75*o+.3)return;let p=r+.3,m=Math.floor(p*i.invCs)+1,h=this.kSpeed[this.kind[e]]*.5;for(let e=f-m;e<=f+m;e++)for(let t=d-m;t<=d+m;t++){if(t>=0&&e>=0&&t<a&&e<a&&!c[e*a+t])continue;let n=l<t?-1:+(l>t+1),i=u<e?-1:+(u>e+1);if(n===0&&i===0||n!==0&&i!==0&&(this.solid(t+n,e)||this.solid(t,e+i)))continue;let s=n<0?t:n>0?t+1:l,d=i<0?e:i>0?e+1:u,f=(l-s)*o,m=(u-d)*o,g=Math.sqrt(f*f+m*m);if(g>=p||g<1e-9)continue;let _=(r-g)*ea;_>h&&(_=h),di[0]=f/g,di[1]=m/g,di[2]=_,pi()}}solid(e,t){let n=this.grid.res;return e<0||t<0||e>=n||t>=n||this.grid.blocked[t*n+e]===1}integrate(){let e=this.slotEnd,{alive:t,px:n,pz:r,ppx:i,ppz:a,nvx:o,nvz:s,vx:c,vz:l,mob:u,kRadius:d,kind:f,team:p,gStart:m,gItems:h,gCell:g,soft:_,group:v,polite:y,offPost:b}=this;for(let i=0;i<e;i++)t[i]&&(n[i]+=o[i]*ta,r[i]+=s[i]*ta);let x=this.gridRes;for(let i=0;i<e;i++){if(!t[i])continue;let e=g[i],a=e%x,o=(e-a)/x,s=d[f[i]],c=o>0?o-1:0,l=o<x-1?o+1:o,S=a>0?a-1:0,C=a<x-1?a+1:a;for(let e=c;e<=l;e++)for(let a=S;a<=C;a++){let o=e*x+a;for(let e=m[o],a=m[o+1];e<a;e++){let a=h[e];if(a<=i||!t[a]||this.kAir[f[a]]!==this.kAir[f[i]])continue;let o=p[i]===p[a],c=s+d[f[a]];o&&(v[i]===0||v[i]!==v[a])&&(c*=_[i]>_[a]?_[i]:_[a]);let l=n[a]-n[i],m=r[a]-r[i],g=l*l+m*m;if(g>=c*c)continue;let x=Math.sqrt(g),S=c-x;if(S<=ro)continue;x<1e-9&&(l=1,m=0,x=1);let C=u[i]===oo||u[i]===io&&!o?0:1,w=u[a]===oo||u[a]===io&&!o?0:1;C+w===0?(C=1,w=1):o&&u[i]!==u[a]&&(u[i]===ao&&w?y[i]&&!b[a]?w=0:C=.25:u[a]===ao&&C&&(y[a]&&!b[i]?C=0:w=.25));let T=(S-ro)*.8/(x*(C+w));n[i]-=l*T*C,r[i]-=m*T*C,n[a]+=l*T*w,r[a]+=m*T*w}}}for(let o=0;o<e;o++)t[o]&&(this.pushOutOfWalls(o),c[o]=(n[o]-i[o])*ea,l[o]=(r[o]-a[o])*ea)}pushOutOfWalls(e){let t=this.kRadius[this.kind[e]],n=this.grid,r=n.res,i=n.cs,a=n.half,o=n.blocked;if(this.kAir[this.kind[e]]){let n=a-t;this.px[e]<-n?this.px[e]=-n:this.px[e]>n&&(this.px[e]=n),this.pz[e]<-n?this.pz[e]=-n:this.pz[e]>n&&(this.pz[e]=n);return}let s=(this.px[e]+a)*n.invCs,c=(this.pz[e]+a)*n.invCs,l=Math.floor(s),u=Math.floor(c),d=l>=0&&u>=0&&l<r&&u<r;if(d&&n.clearance[u*r+l]>t+.75*i)return;if(!d||o[u*r+l]){let t=this.kLayer[this.kind[e]].nearest[pr(n,this.px,this.pz,e)];t>=0&&(this.px[e]=dr(n,t),this.pz[e]=fr(n,t));return}let f=t*n.invCs,p=Math.floor(f)+1,m=!1;for(let e=0;e<2;e++){for(let e=u-p;e<=u+p;e++)for(let t=l-p;t<=l+p;t++){if(t>=0&&e>=0&&t<r&&e<r&&!o[e*r+t])continue;let n=s<t?t:s>t+1?t+1:s,i=c<e?e:c>e+1?e+1:c,a=s-n,l=c-i,u=a*a+l*l;if(u>=f*f||u<1e-18)continue;let d=Math.sqrt(u),p=(f-d)/d;s+=a*p,c+=l*p,m=!0}if(!m)break;l=Math.floor(s),u=Math.floor(c)}m&&(this.px[e]=s*i-a,this.pz[e]=c*i-a)}post(e,t){let n=this.kind[e],r=this.mob[e],i=this.vx[e],a=this.vz[e],o=i*i+a*a;if(this.following[e]){let n=this.destX[e]-this.px[e],r=this.destZ[e]-this.pz[e],i=n*n+r*r,a=i<=ma*ma;if(!a){let n=this.remainNow[e];if(n<this.bestRemain[e]-.04)this.bestRemain[e]=n,this.stuck[e]=0;else{let n=++this.stuck[e],r=this.arriveR[e];this.jam[e]&&(this.jamTick[e]=t),(n>ga&&i<r*r||n>(t-this.jamTick[e]<90?va:_a))&&(a=!0)}}if(a){let n=i>ma*ma&&this.stuck[e]<=_a,r=i>ma*ma&&!n,a=this.destX[e],o=this.destZ[e];this.finishOrder(e,t),r&&this.oType[e]===K.None&&(this.resigned[e]=1),n&&this.oType[e]===K.None&&!this.claimed(e,a,o)&&(this.anchorX[e]=a,this.anchorZ[e]=o,this.unsettle(e,t))}}else if(this.homing[e]){let n=this.anchorX[e]-this.px[e],r=this.anchorZ[e]-this.pz[e],i=n*n+r*r,a=Math.sqrt(i);a<=ma?(this.settle[e]=0,this.returning[e]=0):a<this.bestRemain[e]-.04?(this.bestRemain[e]=a,this.stuck[e]=0):++this.stuck[e]>20&&(this.returning[e]=0,this.calmTick[e]=t-15,--this.settle[e]===0&&this.resign(e))}let s=this.soft[e];this.softWant[e]?(s-=.05)<ua&&(s=ua):s<1&&(s+=.02)>1&&(s=1),this.soft[e]=s;let c=0,l=0,u=!1;if(this.wantFace[e])c=this.wfx[e],l=this.wfz[e],u=!0;else if(o>1){let e=Math.sqrt(o);c=i/e,l=a/e,u=!0}if(u){if(this.kTurnInstant[n])this.fx[e]=c,this.fz[e]=l;else{let t=this.fx[e],r=this.fz[e];if(t*c+r*l>=this.kTurnCos[n])this.fx[e]=c,this.fz[e]=l;else{let i=this.kTurnCos[n],a=t*l-r*c>=0?this.kTurnSin[n]:-this.kTurnSin[n],o=t*i-r*a,s=t*a+r*i,u=Math.sqrt(o*o+s*s);this.fx[e]=o/u,this.fz[e]=s/u}}}r===io&&this.oType[e]===K.None&&this.setState(e,o>.25?bi.Moving:bi.Idle,t)}rand(){return ft(dt(this.seed,this.randCounter++))}};function vo(e){return new _o(e)}var yo={command:67,tactical:23,macro:3.6},bo=2.8,xo=82,So=Math.PI/180;function Co(e){let t=u(Math.log(bo),Math.log(yo.tactical),Math.log(e));return l(11*So,42*So,t)}function wo(e){return l(1.15,0,u(Math.log(bo),Math.log(12),Math.log(e)))}var To=0;function Eo(e,t,n,r,i){let a=4*Math.LN2/Math.max(r,1e-5)/2,o=e-t,s=n+o*a,c=Math.exp(-a*i);return To=c*(n-s*a*i),c*(o+s*i)+t}var es=class e{goalX=0;goalZ=0;goalDist=yo.tactical;goalYaw=0;x=0;z=0;dist=yo.tactical;yaw=0;groundY=0;vx=0;vz=0;vd=0;vyaw=0;vg=0;fovY=30*So;near=.25;bound=180;aspect=16/9;eye=i.create();target=i.create();view=o.create();proj=o.create();viewProj=o.create();invViewProj=o.create();static UP=i.create(0,1,0);setPreset(e,t=!1){this.goalDist=yo[e],t&&this.snap()}lookAt(e,t,n=!1){this.goalX=e,this.goalZ=t,n&&this.snap()}snap(){this.x=this.goalX,this.z=this.goalZ,this.dist=this.goalDist,this.yaw=this.goalYaw,this.vx=this.vz=this.vd=this.vyaw=this.vg=0}pan(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);this.goalX+=-e*r+t*n,this.goalZ+=e*n+t*r,this.goalX=s(this.goalX,-this.bound,this.bound),this.goalZ=s(this.goalZ,-this.bound,this.bound)}zoomBy(e,t){let n=this.goalDist;if(this.goalDist=s(n*e,bo,xo),t){let e=1-this.goalDist/n;this.goalX=s(this.goalX+(t[0]-this.goalX)*e,-this.bound,this.bound),this.goalZ=s(this.goalZ+(t[2]-this.goalZ)*e,-this.bound,this.bound)}}update(n,r){let a=.07;this.x=Eo(this.x,this.goalX,this.vx,a,n),this.vx=To,this.z=Eo(this.z,this.goalZ,this.vz,a,n),this.vz=To,this.yaw=Eo(this.yaw,this.goalYaw,this.vyaw,a,n),this.vyaw=To;let s=Eo(Math.log(this.dist),Math.log(this.goalDist),this.vd,.09,n);this.vd=To,this.dist=Math.exp(s);let c=r?t(r,this.x,this.z):0;this.groundY=Eo(this.groundY,c,this.vg,.12,n),this.vg=To;let l=Co(this.dist),u=this.groundY+wo(this.dist),d=Math.cos(l)*this.dist,f=Math.sin(l)*this.dist,p=Math.sin(this.yaw),m=Math.cos(this.yaw);if(i.set(this.target,this.x,u,this.z),i.set(this.eye,this.x-p*d,u+f,this.z-m*d),r){let e=t(r,this.eye[0],this.eye[2])+.4;this.eye[1]<e&&(this.eye[1]=e)}o.lookAt(this.view,this.eye,this.target,e.UP),o.perspectiveReverseZ(this.proj,this.fovY,this.aspect,this.near),o.mul(this.viewProj,this.proj,this.view),o.invert(this.invViewProj,this.viewProj)}screenRay(e,t,n,r,a){let s=e/n*2-1,c=1-t/r*2;i.set(a,s,c,.5);let l=o.transformPoint(a,this.invViewProj,a);return i.sub(l,l,this.eye),i.normalize(l,l)}pickGround(n,r,a,o,s,c){let l=this.screenRay(n,r,a,o,e.tmp),u=this.eye;if(!c){if(l[1]>=-1e-5)return!1;let e=-u[1]/l[1];return i.addScaled(s,u,l,e),!0}let d=0,f=0,p=Math.max(.25,this.dist*.02),m=!1;for(;f<600;)if(d=f,f+=p,p*=1.03,u[1]+l[1]*f<t(c,u[0]+l[0]*f,u[2]+l[2]*f)){m=!0;break}if(!m)return!1;for(let e=0;e<24;e++){let e=(d+f)*.5;u[1]+l[1]*e<t(c,u[0]+l[0]*e,u[2]+l[2]*e)?f=e:d=e}return i.addScaled(s,u,l,(d+f)*.5),!0}static tmp=i.create();project(e,t,n,r){let i=this.viewProj,a=e[0],o=e[1],s=e[2],c=i[3]*a+i[7]*o+i[11]*s+i[15];return c<=1e-6?!1:(r[0]=((i[0]*a+i[4]*o+i[8]*s+i[12])/c*.5+.5)*t,r[1]=(.5-(i[1]*a+i[5]*o+i[9]*s+i[13])/c*.5)*n,r[2]=c,!0)}pixelsFor(e,t,n){return e/(2*Math.hypot(t[0]-this.eye[0],t[1]-this.eye[1],t[2]-this.eye[2])*Math.tan(this.fovY*.5))*n}},ts=3.4,ns=.07,rs=.06,is=[[16,8.2,1.7],[16,2.6,5]],as=class{count=0;capacity;shooter;team;birth;started;sx;sy;sz;dx;dy;dz;ex;ey;ez;len;constructor(e){this.capacity=e,this.shooter=new Int32Array(e),this.team=new Uint8Array(e),this.birth=new Float32Array(e),this.started=new Uint8Array(e);let t=()=>new Float32Array(e);this.sx=t(),this.sy=t(),this.sz=t(),this.dx=t(),this.dy=t(),this.dz=t(),this.ex=t(),this.ey=t(),this.ez=t(),this.len=t()}clear(){this.count=0}add(e,t,n,r,i,a){this.count>=this.capacity&&this.remove(0);let o=this.count++;this.shooter[o]=e,this.team[o]=t,this.birth[o]=n,this.started[o]=0,this.ex[o]=r,this.ey[o]=i,this.ez[o]=a}start(e,t,n,r){let i=this.ex[e]-t,a=this.ey[e]-n,o=this.ez[e]-r,s=Math.hypot(i,a,o);s>1e-4?(i/=s,a/=s,o/=s):(a=i=0,o=1),this.sx[e]=t,this.sy[e]=n,this.sz[e]=r,this.dx[e]=i,this.dy[e]=a,this.dz[e]=o,this.len[e]=s,this.started[e]=1}remove(e){let t=--this.count;e!==t&&(this.shooter[e]=this.shooter[t],this.team[e]=this.team[t],this.birth[e]=this.birth[t],this.started[e]=this.started[t],this.sx[e]=this.sx[t],this.sy[e]=this.sy[t],this.sz[e]=this.sz[t],this.dx[e]=this.dx[t],this.dy[e]=this.dy[t],this.dz[e]=this.dz[t],this.ex[e]=this.ex[t],this.ey[e]=this.ey[t],this.ez[e]=this.ez[t],this.len[e]=this.len[t])}life(e){return(this.len[e]+ts)/95+rs}emit(e,t,n){for(let t=this.count-1;t>=0;t--)this.started[t]&&e-this.birth[t]>this.life(t)&&this.remove(t);let r=t.data,i=n.data;for(let a=0;a<this.count;a++){if(!this.started[a])continue;let o=Math.max(0,e-this.birth[a]),s=is[this.team[a]]??is[0],c=this.sx[a],l=this.sy[a],u=this.sz[a],d=this.dx[a],f=this.dy[a],p=this.dz[a],m=this.len[a],h=o*95+.5,g=h<m?h:m,_=Math.max(0,h-ts);if(_<m&&t.count<t.capacity){let e=t.count++*12;r[e]=c+d*_,r[e+1]=l+f*_,r[e+2]=u+p*_,r[e+3]=.032,r[e+4]=c+d*g,r[e+5]=l+f*g,r[e+6]=u+p*g,r[e+7]=0,r[e+8]=s[0],r[e+9]=s[1],r[e+10]=s[2],r[e+11]=0}if(o<.07){let e=1-o/ns;if(t.count<t.capacity){let n=t.count++*12;r[n]=c-d*.04,r[n+1]=l-f*.04,r[n+2]=u-p*.04,r[n+3]=.1,r[n+4]=c+d*.46,r[n+5]=l+f*.46,r[n+6]=u+p*.46,r[n+7]=1,r[n+8]=22*e,r[n+9]=13*e,r[n+10]=4.5*e,r[n+11]=0}if(n.count<n.capacity){let t=n.count++*8;i[t]=c+d*.25,i[t+1]=l+f*.25+.05,i[t+2]=u+p*.25,i[t+3]=4.5,i[t+4]=5.5*e,i[t+5]=3.4*e,i[t+6]=1.3*e,i[t+7]=0}}let v=o-m/95;if(v>=0&&v<.06&&t.count<t.capacity){let e=1-v/rs,n=t.count++*12,i=this.ex[a],o=this.ey[a],c=this.ez[a];r[n]=i-d*.18,r[n+1]=o-f*.18,r[n+2]=c-p*.18,r[n+3]=.07,r[n+4]=i+d*.1,r[n+5]=o+f*.1,r[n+6]=c+p*.1,r[n+7]=1,r[n+8]=s[0]*.9*e,r[n+9]=s[1]*.9*e,r[n+10]=s[2]*.9*e,r[n+11]=0}}}},os=.55,ss={Move:0,Attack:1,Patrol:2},cs=class{count=0;capacity;x;y;z;birth;kind;constructor(e=16){this.capacity=e,this.x=new Float32Array(e),this.y=new Float32Array(e),this.z=new Float32Array(e),this.birth=new Float32Array(e),this.kind=new Uint8Array(e)}clear(){this.count=0}add(e,t,n,r,i){this.count>=this.capacity&&this.remove(0);let a=this.count++;this.x[a]=e,this.y[a]=t,this.z[a]=n,this.kind[a]=r,this.birth[a]=i}remove(e){let t=--this.count;for(let n=e;n<t;n++)this.x[n]=this.x[n+1],this.y[n]=this.y[n+1],this.z[n]=this.z[n+1],this.kind[n]=this.kind[n+1],this.birth[n]=this.birth[n+1]}prune(e){for(let t=this.count-1;t>=0;t--)e-this.birth[t]>.55&&this.remove(t)}progress(e,t){let n=(t-this.birth[e])/os;return n<0?0:n>1?1:n}},ls=class{sat;res;cell;half;hf;constructor(e,t,n=null){let r=e.res;this.res=r,this.cell=e.cell,this.half=t*.5,this.hf=n;let i=this.sat=new Int32Array((r+1)*(r+1));for(let t=0;t<r;t++){let n=0;for(let a=0;a<r;a++)n+=+!e.data[t*r+a],i[(t+1)*(r+1)+a+1]=i[t*(r+1)+a+1]+n}}blockedIn(e,t,n,r=n){let i=this.res,a=Math.floor((e-n+this.half)/this.cell),o=Math.floor((e+n+this.half)/this.cell),s=Math.floor((t-r+this.half)/this.cell),c=Math.floor((t+r+this.half)/this.cell),l=Math.max(0,a),u=Math.max(0,s),d=Math.min(i-1,o),f=Math.min(i-1,c),p=(o-a+1)*(c-s+1);if(d<l||f<u)return p;let m=this.sat,h=i+1,g=(d-l+1)*(f-u+1);return m[(f+1)*h+d+1]-m[u*h+d+1]-m[(f+1)*h+l]+m[u*h+l]+(p-g)}relief(e,n,r,i=r){if(!this.hf)return 0;let a=1/0,o=-1/0;for(let s=-3;s<=3;s++)for(let c=-3;c<=3;c++){let l=t(this.hf,e+c*r/3,n+s*i/3);l<a&&(a=l),l>o&&(o=l)}return o-a}find(e,t,n,r,i,a,o){let s=Math.ceil(a/2),c=1/0,l=!1;for(let a=-s;a<=s;a++)for(let u=-s;u<=s;u++){let d=u*u+a*a;if(d>=c||d>s*s)continue;let f=e+u*2,p=t+a*2;this.blockedIn(f,p,n,r)>0||this.relief(f,p,n,r)>i||(c=d,o[0]=f,o[1]=p,l=!0)}return l}};function us(e,t,n,r,i,a,o,s){let c=Math.ceil(e/t),l=o,u=-a;for(let d=0;d<e;d++){let e=d%t,f=Math.floor(d/t),p=(e-(t-1)/2)*n,m=((c-1)/2-f)*n;s[d*2]=r+l*p+a*m,s[d*2+1]=i+u*p+o*m}}var ds=n,fs={None:0,Alive:1,Corpse:2},ps=1.2,ms=class{world;hf;map;maxUnits;open;sim;view;conversion;onConversion=null;pending=[];simMs=0;volleyTick=-1e3;vis;visId;visTeam;fresh;shot;hit;hitDirX;hitDirZ;hitTime;deathTime;deathX;deathZ;deathYaw;selected;selectedCount=0;selTime;hovered=-1;activeGroup=-1;rx;ry;rz;groups=[];groupCount=new Int32Array(10);tracers=new as(512);markers=new cs(16);renderT=0;scratch;constructor(e,t=512){this.world=e,this.hf=e.height,this.maxUnits=t,this.map={size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},this.open=new ls(e.walk,e.size,e.height);let n=()=>new Uint8Array(t),r=()=>new Float32Array(t);this.vis=n(),this.visId=new Int32Array(t),this.visTeam=n(),this.fresh=n(),this.shot=n(),this.hit=n(),this.hitDirX=r(),this.hitDirZ=r(),this.hitTime=r(),this.deathTime=r(),this.deathX=r(),this.deathZ=r(),this.deathYaw=r(),this.selected=n(),this.selTime=r(),this.rx=r(),this.ry=r(),this.rz=r();for(let e=0;e<10;e++)this.groups.push(new Int32Array(t));this.scratch=new Float32Array(t*2),this.reset(1)}reset(e){this.sim=vo({map:this.map,seed:e,maxUnits:this.maxUnits}),this.view=this.sim.view,this.conversion=En(this.world);for(let e of this.world.starts)this.conversion.addSource(e.x,e.z,e.team,34);this.onConversion?.(this.conversion),this.pending.length=0,this.vis.fill(0),this.fresh.fill(0),this.shot.fill(0),this.hit.fill(0),this.hitTime.fill(-1),this.selected.fill(0),this.selectedCount=0,this.groupCount.fill(0),this.hovered=-1,this.activeGroup=-1,this.tracers.clear(),this.markers.clear(),this.renderT=0,this.simMs=0,this.volleyTick=-1e3}groundY(e,n){return t(this.hf,e,n)}spawn(e,t,n){let r=this.sim.spawn(Ti.Rush,e,t,n);return r>=0&&this.occupy(this.sim.slotOf(r),r,e),r}occupy(e,t,n){e<0||(this.vis[e]=fs.Alive,this.visId[e]=t,this.visTeam[e]=n,this.fresh[e]=1,this.shot[e]=0,this.hit[e]=0,this.hitTime[e]=-1,this.selected[e]&&(this.selected[e]=0,this.selectedCount--))}spawnSquad(e,t,n,r,i,a,o=6,s=1.5){let c=this.scratch;us(t,o,s,n,r,i,a,c);let l=new Int32Array(t),u=0;for(let n=0;n<t;n++){let t=c[n*2],r=c[n*2+1];if(this.open.blockedIn(t,r,.45)>0)continue;let i=this.spawn(e,t,r);i>=0&&(l[u++]=i)}return l.subarray(0,u)}animSeed(e){return dt(this.visId[e],this.sim.seed)}issue(e){this.pending.push(e)}get pendingCommands(){return this.pending.length}step(){let e=performance.now(),t=this.sim;t.step(this.pending.length>0?this.pending:void 0),this.pending.length=0,this.conversion.step();let n=(t.tick-1)*ds,r=t.events,i=this.view,a=0;for(let e=0;e<r.count;e++){let t=r.unitSlot[e];switch(r.type[e]){case xi.Spawn:this.occupy(t,r.unit[e],i.team[t]);break;case xi.Shot:{this.shot[t]=1,a++;let o=r.x1[e],s=r.z1[e];this.tracers.add(t,i.team[t],n,o,this.groundY(o,s)+ps,s);break}case xi.Hit:{let i=r.x1[e]-r.x0[e],a=r.z1[e]-r.z0[e],o=Math.hypot(i,a);o>1e-5?(i/=o,a/=o):(i=0,a=0),this.hit[t]=1,this.hitDirX[t]=i,this.hitDirZ[t]=a,this.hitTime[t]=n;break}case xi.Death:this.vis[t]===fs.Alive&&(this.vis[t]=fs.Corpse,this.deathTime[t]=n,this.deathX[t]=r.x0[e],this.deathZ[t]=r.z0[e],this.deathYaw[t]=Math.atan2(r.x1[e],r.z1[e]),this.selected[t]&&(this.selected[t]=0,this.selectedCount--))}}a>=4&&(this.volleyTick=t.tick),this.simMs=performance.now()-e}release(e){this.vis[e]===fs.Corpse&&(this.vis[e]=fs.None)}clearSelection(){this.activeGroup=-1,this.selectedCount>0&&(this.selected.fill(0),this.selectedCount=0)}setSelected(e,t){this.vis[e]===fs.Alive&&this.selected[e]===1!==t&&(this.selected[e]=+!!t,this.selectedCount+=t?1:-1,t&&(this.selTime[e]=this.renderT))}selectIds(e,t=e.length){this.clearSelection();for(let n=0;n<t;n++){let t=this.sim.slotOf(e[n]);t>=0&&this.setSelected(t,!0)}}selectionIds(){let e=new Int32Array(this.selectedCount),t=0,n=this.view.slotEnd;for(let r=0;r<n&&t<e.length;r++)this.selected[r]&&this.vis[r]===fs.Alive&&(e[t++]=this.visId[r]);return t===e.length?e:e.subarray(0,t)}assignGroup(e){let t=this.groups[e],n=0,r=this.view.slotEnd;for(let e=0;e<r;e++)this.selected[e]&&this.vis[e]===fs.Alive&&(t[n++]=this.visId[e]);this.groupCount[e]=n}recallGroup(e){let t=this.groups[e],n=0;for(let r=0;r<this.groupCount[e];r++)this.sim.slotOf(t[r])>=0&&(t[n++]=t[r]);return this.groupCount[e]=n,n!==0&&(this.selectIds(t,n),this.activeGroup=e,!0)}idleCount(e){let t=0,n=this.view,r=n.slotEnd;for(let i=0;i<r;i++)n.alive[i]&&n.team[i]===e&&n.state[i]===bi.Idle&&n.order[i]===K.None&&t++;return t}selectIdle(e){this.clearSelection();let t=this.view,n=t.slotEnd;for(let r=0;r<n;r++)t.alive[r]&&t.team[r]===e&&t.state[r]===bi.Idle&&t.order[r]===K.None&&this.setSelected(r,!0)}selectionCentre(e){let t=0,n=0,r=0,i=this.view.slotEnd;for(let e=0;e<i;e++)this.selected[e]&&this.vis[e]===fs.Alive&&(n+=this.view.x[e],r+=this.view.z[e],t++);return t!==0&&(e[0]=n/t,e[1]=0,e[2]=r/t,!0)}aliveOf(e){let t=0,n=this.view.slotEnd;for(let r=0;r<n;r++)this.view.alive[r]&&this.view.team[r]===e&&t++;return t}},q=new Float64Array(53),J=new Float64Array(24),hs=Math.PI*2;function gs(e){return(e>Math.PI||e<-Math.PI)&&(e-=hs*Math.round(e/hs)),e}function _s(e,t,n){return e<t?t:e>n?n:e}function vs(e){return e<0?0:e>1?1:e}function ys(e){return(e=e<0?0:e>1?1:e)*e*(3-2*e)}function bs(e,t,n){return ys((n-e)/(t-e))}function xs(e,t,n){return e+(t-e)*n}function Ss(e,t,n,r,i){if(r>=.999){let r=Math.exp(-n*i);e[t]=r*(1+n*i),e[t+1]=r*i,e[t+2]=-r*n*n*i,e[t+3]=r*(1-n*i)}else{let a=n*Math.sqrt(1-r*r),o=Math.exp(-r*n*i),s=Math.cos(a*i),c=Math.sin(a*i),l=r*n/a;e[t]=o*(s+l*c),e[t+1]=o*c/a,e[t+2]=-o*c*n*n/a,e[t+3]=o*(s-l*c)}}function Cs(e,t,n,r,i){let a=q[39],o=e[t]-a,s=e[n];e[t]=a+r[i]*o+r[i+1]*s,e[n]=r[i+2]*o+r[i+3]*s}function ws(e,t,n,r){e[t]=n[r],e[t+1]=n[r+1],e[t+2]=n[r+2],e[t+3]=n[r+3]}function Ts(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function Es(e,t,n,r,i,a){let o=-n[r],s=-n[r+1],c=-n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function ec(e,t,n,r){let i=q[33],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o-l*a,e[t+1]=u*a+c*o,e[t+2]=l*o+s*a,e[t+3]=u*o-c*a}function tc(e,t,n,r){let i=q[34],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=u*a+s*o,e[t+1]=c*o+l*a,e[t+2]=l*o-c*a,e[t+3]=u*o-s*a}function nc(e,t,n,r){let i=q[35],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o+c*a,e[t+1]=c*o-s*a,e[t+2]=u*a+l*o,e[t+3]=u*o-l*a}function rc(e,t,n,r){let i=q[36],a=q[37],o=Math.sqrt(i*i+a*a);if(o<1e-6){(e!==n||t!==r)&&ws(e,t,n,r);return}let s=Math.sin(o*.5)/o,c=Math.cos(o*.5),l=a*s,u=-i*s,d=n[r],f=n[r+1],p=n[r+2],m=n[r+3];e[t]=c*d+l*m-u*f,e[t+1]=c*f+u*d-l*p,e[t+2]=c*p+l*f+u*m,e[t+3]=c*m-l*d-u*p}function ic(e,t){let n=q[38];e[t]=0,e[t+1]=Math.sin(n*.5),e[t+2]=0,e[t+3]=Math.cos(n*.5)}function ac(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3],o=Math.sqrt(n*n+r*r+i*i+a*a);if(o>1e-12){let s=1/o;e[t]=n*s,e[t+1]=r*s,e[t+2]=i*s,e[t+3]=a*s}else e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=1}function oc(e,t,n,r,i,a){let o=q[52],s=n[r]*i[a]+n[r+1]*i[a+1]+n[r+2]*i[a+2]+n[r+3]*i[a+3]<0?-o:o,c=1-o;e[t]=n[r]*c+i[a]*s,e[t+1]=n[r+1]*c+i[a+1]*s,e[t+2]=n[r+2]*c+i[a+2]*s,e[t+3]=n[r+3]*c+i[a+3]*s,ac(e,t)}function Y(e,t){let n=q[0],r=q[1],i=q[2],a=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);J[0]=n+c*l+(o*d-s*u),J[1]=r+c*u+(s*l-a*d),J[2]=i+c*d+(a*u-o*l)}function sc(e,t){let n=q[3],r=q[4],i=q[5],a=-e[t],o=-e[t+1],s=-e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);J[0]=n+c*l+(o*d-s*u),J[1]=r+c*u+(s*l-a*d),J[2]=i+c*d+(a*u-o*l)}function cc(e,t){let n=q[43],r=q[44],i=q[45],a=q[46],o=q[47],s=q[48],c=q[49],l=q[50],u=q[51],d=n+o+u;if(d>0){let n=Math.sqrt(d+1)*2;e[t+3]=.25*n,e[t]=(s-l)/n,e[t+1]=(c-i)/n,e[t+2]=(r-a)/n}else if(n>o&&n>u){let d=Math.sqrt(1+n-o-u)*2;e[t+3]=(s-l)/d,e[t]=.25*d,e[t+1]=(a+r)/d,e[t+2]=(c+i)/d}else if(o>u){let d=Math.sqrt(1+o-n-u)*2;e[t+3]=(c-i)/d,e[t]=(a+r)/d,e[t+1]=.25*d,e[t+2]=(l+s)/d}else{let d=Math.sqrt(1+u-n-o)*2;e[t+3]=(r-a)/d,e[t]=(c+i)/d,e[t+1]=(l+s)/d,e[t+2]=.25*d}}var lc=new Float64Array(576);function uc(e,t,n,r,i,a,o){let s=Math.hypot(t,n,r);t/=s,n/=s,r/=s;let c=i*t+a*n+o*r;i-=t*c,a-=n*c,o-=r*c,s=Math.hypot(i,a,o),i/=s,a/=s,o/=s;let l=e*9;lc[l]=t,lc[l+1]=n,lc[l+2]=r,lc[l+3]=i,lc[l+4]=a,lc[l+5]=o,lc[l+6]=n*o-r*a,lc[l+7]=r*i-t*o,lc[l+8]=t*a-n*i}function dc(e,t,n){let r=q[6],i=q[7],a=q[8],o=q[9],s=q[10],c=q[11],l=o*r+s*i+c*a;o-=r*l,s-=i*l,c-=a*l;let u=Math.sqrt(o*o+s*s+c*c);if(u<1e-6){Math.abs(i)<.9?(o=-a,s=0,c=r):(o=1,c=s=0);let e=o*r+s*i+c*a;o-=r*e,s-=i*e,c-=a*e,u=Math.sqrt(o*o+s*s+c*c)}o/=u,s/=u,c/=u;let d=i*c-a*s,f=a*o-r*c,p=r*s-i*o,m=n*9,h=lc,g=h[m],_=h[m+1],v=h[m+2],y=h[m+3],b=h[m+4],x=h[m+5],S=h[m+6],C=h[m+7],w=h[m+8];q[43]=r*g+o*y+d*S,q[44]=i*g+s*y+f*S,q[45]=a*g+c*y+p*S,q[46]=r*_+o*b+d*C,q[47]=i*_+s*b+f*C,q[48]=a*_+c*b+p*C,q[49]=r*v+o*x+d*w,q[50]=i*v+s*x+f*w,q[51]=a*v+c*x+p*w,cc(e,t)}function fc(){let e=q[12],t=q[13],n=q[14],r=q[15],i=q[16],a=q[17],o=q[18],s=q[19],c=q[20],l=q[21],u=q[22],d=q[23],f=r-e,p=i-t,m=a-n,h=Math.sqrt(f*f+p*p+m*m),g=o+s;if(J[9]=h/g,h<1e-6)f=0,p=-1,m=0,h=1e-6;else{let e=1/h;f*=e,p*=e,m*=e}let _=Math.abs(o-s)+.02,v=g*d,y=h<_?_:h>v?v:h,b=c*f+l*p+u*m,x=c-f*b,S=l-p*b,C=u-m*b,w=Math.sqrt(x*x+S*S+C*C);w<1e-5&&(Math.abs(p)<.9?(x=-f*p,S=1-p*p,C=-m*p):(x=1-f*f,S=-p*f,C=-m*f),w=Math.sqrt(x*x+S*S+C*C)),x/=w,S/=w,C/=w;let T=(o*o+y*y-s*s)/(2*o*y),E=o*T,D=o*Math.sqrt(Math.max(0,1-T*T));J[0]=e+f*E+x*D,J[1]=t+p*E+S*D,J[2]=n+m*E+C*D,J[3]=e+f*y,J[4]=t+p*y,J[5]=n+m*y,J[6]=x,J[7]=S,J[8]=C}function pc(e,t,n,r,i,a,o,s,c){q[6]=r,q[7]=i,q[8]=a,q[9]=o,q[10]=s,q[11]=c,dc(e,t,n)}var mc=[{name:`cape_l`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[.14,1.45,-.095],dir:[.04,-1,-.09]},{name:`cape_c`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[0,1.47,-.115],dir:[0,-1,-.1]},{name:`cape_r`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[-.14,1.45,-.095],dir:[-.04,-1,-.09]},{name:`hair`,kind:`hair`,parent:`head`,segments:3,segLen:.075,origin:[0,1.71,-.085],dir:[0,-.45,-.9]}],hc=[[`root`,null,0,0,0],[`pelvis`,`root`,0,1,0],[`spine`,`pelvis`,0,1.12,.005],[`chest`,`spine`,0,1.27,0],[`neck`,`chest`,0,1.49,-.01],[`head`,`neck`,0,1.57,0],[`clavicle_l`,`chest`,.03,1.44,0],[`upperarm_l`,`clavicle_l`,.19,1.45,-.01],[`forearm_l`,`upperarm_l`,.376,1.228,-.01],[`hand_l`,`forearm_l`,.543,1.029,-.01],[`clavicle_r`,`chest`,-.03,1.44,0],[`upperarm_r`,`clavicle_r`,-.19,1.45,-.01],[`forearm_r`,`upperarm_r`,-.376,1.228,-.01],[`hand_r`,`forearm_r`,-.543,1.029,-.01],[`thigh_l`,`pelvis`,.095,.97,0],[`shin_l`,`thigh_l`,.1,.52,.01],[`foot_l`,`shin_l`,.1,.09,-.015],[`toe_l`,`foot_l`,.1,.025,.115],[`thigh_r`,`pelvis`,-.095,.97,0],[`shin_r`,`thigh_r`,-.1,.52,.01],[`foot_r`,`shin_r`,-.1,.09,-.015],[`toe_r`,`foot_r`,-.1,.025,.115],[`weapon`,`hand_r`,-.543,1.029,-.01]];for(let e of mc){let t=Math.hypot(e.dir[0],e.dir[1],e.dir[2]);for(let n=0;n<e.segments;n++){let r=n*e.segLen/t;hc.push([`${e.name}_${n}`,n===0?e.parent:`${e.name}_${n-1}`,e.origin[0]+e.dir[0]*r,e.origin[1]+e.dir[1]*r,e.origin[2]+e.dir[2]*r])}}var gc=hc.map(e=>e[0]),_c=Object.fromEntries(hc.map((e,t)=>[e[0],t]));function vc(e=1){let t=hc.length,n=new Int16Array(t),r=new Float32Array(t*3);for(let i=0;i<t;i++){let[,t,a,o,s]=hc[i];n[i]=t===null?-1:_c[t],r[i*3]=a*e,r[i*3+1]=o*e,r[i*3+2]=s*e}return{names:gc.slice(),parents:n,restPos:r}}var yc=vc(1),bc=yc.names.length,xc=_c.root,Sc=_c.pelvis,Cc=_c.spine,wc=_c.chest,Tc=_c.neck,Ec=_c.head,el=_c.clavicle_l,tl=_c.upperarm_l,nl=_c.forearm_l,rl=_c.hand_l,il=_c.clavicle_r,al=_c.upperarm_r,ol=_c.forearm_r,sl=_c.hand_r,cl=_c.thigh_l,ll=_c.shin_l,ul=_c.foot_l,dl=_c.toe_l,fl=_c.thigh_r,pl=_c.shin_r,ml=_c.foot_r,hl=_c.toe_r,gl=_c.weapon,_l=new Float64Array(bc*3),vl=new Float64Array(bc*3);for(let e=0;e<bc;e++){let t=yc.parents[e];for(let n=0;n<3;n++)_l[e*3+n]=yc.restPos[e*3+n],vl[e*3+n]=yc.restPos[e*3+n]-(t>=0?yc.restPos[t*3+n]:0)}var yl=(e,t)=>Math.hypot(_l[e*3]-_l[t*3],_l[e*3+1]-_l[t*3+1],_l[e*3+2]-_l[t*3+2]),bl=yl(cl,ll),xl=yl(ll,ul),Sl=bl+xl,Cl=yl(tl,nl),wl=yl(nl,rl);Cl+wl;var Tl=_l[ul*3+1]-_l[dl*3+1],El=_l[ul*3+2]-_l[dl*3+2],eu=_l[dl*3+1],tu=Math.hypot(Tl,El),nu=Math.atan2(Tl,-El),ru=-eu,iu=-.2,au=_l[cl*3]-_l[Sc*3],ou=_l[cl*3+1]-_l[Sc*3+1],su=_l[cl*3+2]-_l[Sc*3+2],cu={boreY:.05,muzzle:[0,.05,.5],stock:[0,.028,-.27],foregrip:[0,.005,.235],sightY:.105};function lu(e,t,n,r,i,a){uc(e,_l[n*3]-_l[t*3],_l[n*3+1]-_l[t*3+1],_l[n*3+2]-_l[t*3+2],r,i,a)}lu(0,cl,ll,0,0,1),lu(1,ll,ul,0,0,1),lu(2,fl,pl,0,0,1),lu(3,pl,ml,0,0,1),lu(4,tl,nl,0,0,-1),lu(5,nl,rl,0,0,-1),lu(6,al,ol,0,0,-1),lu(7,ol,sl,0,0,-1),uc(11,0,1,0,1,0,0),uc(14,0,1,0,1,0,0),uc(12,0,-Tl,-El,1,0,0),uc(13,0,0,1,0,1,0);var uu=_l[rl*3]-_l[nl*3],du=_l[rl*3+1]-_l[nl*3+1],fu=Math.hypot(uu,du),pu=uu/fu,mu=du/fu;uc(9,pu,mu,0,mu,-pu,0),uc(10,-pu,mu,0,-mu,-pu,0);var hu=new Float64Array(4),gu=new Float64Array(4);pc(hu,0,10,0,.42,.9075,1,0,0),pc(gu,0,9,-.62,.12,.775,.1,1,0);var _u=new Float64Array([-hu[0],-hu[1],-hu[2],hu[3]]),vu=new Float64Array([-pu*.078-mu*.028,mu*.078-pu*.028,0]),yu=new Float64Array([pu*.07+mu*.028,mu*.07-pu*.028,0]),bu=[];{let e=0,t=0;for(let n of mc){let r=Math.hypot(n.dir[0],n.dir[1],n.dir[2]),i=_c[n.parent];bu.push({kind:n.kind===`cape`?0:1,bone0:_c[`${n.name}_0`],segs:n.segments,segLen:n.segLen,parent:i,ax:n.origin[0]-_l[i*3],ay:n.origin[1]-_l[i*3+1],az:n.origin[2]-_l[i*3+2],dx:n.dir[0]/r,dy:n.dir[1]/r,dz:n.dir[2]/r,p0:e,col:n.kind===`cape`?t++:-1}),e+=n.segments+1}}var xu=bu.reduce((e,t)=>e+t.segs+1,0),Su=bu.filter(e=>e.kind===0),Cu=Math.min(...bu.map(e=>e.bone0));bu.reduce((e,t)=>e+t.segs,0);var wu=new Float64Array(xu*3);for(let e of bu)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*3;wu[n]=_l[e.parent*3]+e.ax+e.dx*e.segLen*t,wu[n+1]=_l[e.parent*3+1]+e.ay+e.dy*e.segLen*t,wu[n+2]=_l[e.parent*3+2]+e.az+e.dz*e.segLen*t}var Tu=new Float64Array(3);function Eu(e,t,n,r){let i=Su[n>0?n-1:n],a=Su[n<Su.length-1?n+1:n],o=r+1<=i.segs?r+1:i.segs,s=r+1<=a.segs?r+1:a.segs,c=t+(i.p0+r)*3,l=t+(i.p0+o)*3,u=t+(a.p0+r)*3,d=t+(a.p0+s)*3;Tu[0]=e[c]+e[l]-e[u]-e[d],Tu[1]=e[c+1]+e[l+1]-e[u+1]-e[d+1],Tu[2]=e[c+2]+e[l+2]-e[u+2]-e[d+2]}for(let e of bu)for(let t=0;t<e.segs;t++){let n=16+(e.bone0+t-Cu);e.kind===0&&Su.length>1?(Eu(wu,0,e.col,t),uc(n,e.dx,e.dy,e.dz,Tu[0],Tu[1],Tu[2])):uc(n,e.dx,e.dy,e.dz,1,0,0)}var ed=1/60,td=xu,nd=1.15,rd=24,id=1.5,ad=9.4,od=.06,sd=-.07,cd=.26,ld=bu.length,ud=0,dd=1,fd=2,pd=3,md=4,hd=5,gd=6,_d=7,vd=8,yd=9,bd=10,xd=11,Sd=12,Cd=13,wd=14,Td=wd+ld,Ed=[[ud,dd,.118],[fd,pd,.095],[md,hd,.095],[gd,_d,.066],[vd,yd,.066],[bd,xd,.105],[Sd,Cd,.105],[ud,ud,.155]],ef=new Int32Array(Ed.map(e=>e[0]*3)),tf=new Int32Array(Ed.map(e=>e[1]*3)),nf=new Float64Array(Ed.map(e=>e[2])),rf=new Float64Array(td),af=new Int32Array(td),of=new Int32Array(td),sf=new Int32Array(td+1),cf=[],lf=new Int32Array(td),uf=new Int32Array(td),df=new Int32Array(td),ff=new Int32Array(td);for(let e=0;e<ld;e++){let t=bu[e];for(let n=0;n<=t.segs;n++){let r=t.p0+n;if(rf[r]=n===0?0:1,af[r]=e,of[r]=n,sf[r]=cf.length,lf[r]=t.p0+Math.max(0,n-1),uf[r]=t.p0+Math.min(t.segs,n+1),df[r]=r,ff[r]=r,t.kind===0&&n>0){let e=wu[t.p0*3]>.03?1:wu[t.p0*3]<-.03?-1:0;e>=0&&cf.push(1),e<=0&&cf.push(2),cf.push(0),e>0&&n<=3&&cf.push(3),e<0&&n<=3&&cf.push(4),n>=2&&cf.push(7),n>=3&&(e>=0&&cf.push(5),e<=0&&cf.push(6));let i=Su[Math.max(0,t.col-1)],a=Su[Math.min(Su.length-1,t.col+1)];df[r]=i.p0+Math.min(i.segs,n),ff[r]=a.p0+Math.min(a.segs,n)}}}sf[td]=cf.length;var pf=new Int32Array(cf),mf=[],hf=(e,t)=>Math.hypot(wu[e*3]-wu[t*3],wu[e*3+1]-wu[t*3+1],wu[e*3+2]-wu[t*3+2]),gf=(e,t,n,r,i=1)=>{mf.push(e,t,hf(e,t)*i,n,r)};for(let e of bu)for(let t=0;t<e.segs;t++)gf(e.p0+t,e.p0+t+1,1,1);for(let e=0;e+1<Su.length;e++){let t=Su[e],n=Su[e+1],r=Math.min(t.segs,n.segs);for(let e=1;e<=r;e++)gf(t.p0+e,n.p0+e,1,.3)}var _f=mf.length/5;for(let e=0;e+1<Su.length;e++){let t=Su[e],n=Su[e+1],r=Math.min(t.segs,n.segs);for(let e=0;e<r;e++)gf(t.p0+e,n.p0+e+1,.7,.15),gf(t.p0+e+1,n.p0+e,.7,.15)}if(Su.length>=3){let e=Su[0],t=Su[Su.length-1],n=Math.min(e.segs,t.segs);for(let r=1;r<=n;r++)gf(e.p0+r,t.p0+r,1,.12)}for(let e of Su)for(let t=0;t+2<=e.segs;t++)gf(e.p0+t,e.p0+t+2,0,.5,.8);var vf=mf.length/5,yf=_f,bf=new Int32Array(vf),xf=new Int32Array(vf),Sf=new Float64Array(vf),Cf=new Float64Array(vf),wf=new Float64Array(vf),Tf=new Float64Array(vf),Ef=new Float64Array(vf);for(let e=0;e<vf;e++){bf[e]=mf[e*5]*3,xf[e]=mf[e*5+1]*3,Sf[e]=mf[e*5+2],Cf[e]=mf[e*5+3],wf[e]=mf[e*5+4];let t=rf[mf[e*5]],n=rf[mf[e*5+1]],r=t+n;Tf[e]=r>0?t/r:0,Ef[e]=r>0?n/r:0}var ep=new Float64Array(vf);for(let e=0;e<vf;e++)ep[e]=Sf[e]*Sf[e];var tp=new Float64Array(td*4);for(let e of bu)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*4,r=t*1.25-e.col*.8,i=t*.8+e.col*1.3;tp[n]=Math.cos(r),tp[n+1]=Math.sin(r),tp[n+2]=Math.cos(i),tp[n+3]=Math.sin(i)}var np=ef.length,rp=new Float64Array(np*7),ip=bu.reduce((e,t)=>e+t.segs,0);function ap(e){return{p:new Float64Array(e*td*3),q:new Float64Array(e*td*3),prevKey:new Float64Array(e*Td*3),acc:new Float64Array(e),time:new Float64Array(e),step:new Float64Array(e).fill(ed),init:new Uint8Array(e)}}var op=new Float64Array(Td*3),sp=new Float64Array(Td*3),cp=new Float64Array(td*3),lp=new Float64Array(td*3);function up(e,t,n){op[e*3]=t[n],op[e*3+1]=t[n+1],op[e*3+2]=t[n+2]}function dp(e,t,n,r,i){let a=q[40],o=q[41],s=q[42];q[0]=a,q[1]=o,q[2]=s,Y(r,i),op[e*3]=t[n]+J[0],op[e*3+1]=t[n+1]+J[1],op[e*3+2]=t[n+2]+J[2]}function fp(e,t){let n=e.p,r=t*td*3,i=0;for(let e of bu)for(let t=1;t<=e.segs;t++){let a=r+(e.p0+t)*3,o=a-3,s=Math.abs(Math.hypot(n[a]-n[o],n[a+1]-n[o+1],n[a+2]-n[o+2])-e.segLen);s>i&&(i=s)}return i}function pp(e,t){let n=e.p,r=t*td*3,i=0;for(let e=ip;e<vf;e++){if(Cf[e]<1)continue;let t=r+bf[e],a=r+xf[e],o=Math.hypot(n[t]-n[a],n[t+1]-n[a+1],n[t+2]-n[a+2])/Sf[e]-1;o>i&&(i=o)}return i}function mp(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=e.p,m=e.q,h=t*td*3,g=t*Td*3,_=a+wc*4,v=o+wc*3,y=a+Sc*4,b=o+Sc*3;up(ud,i,b),q[40]=0,q[41]=.14,q[42]=0,dp(dd,i,v,r,_),q[40]=.105,q[41]=.02,q[42]=0,dp(fd,i,b,r,y),q[40]=-.105,q[41]=.02,q[42]=0,dp(md,i,b,r,y),q[40]=.125,q[41]=.13,q[42]=-.005,dp(pd,i,v,r,_),q[40]=-.125,q[41]=.13,q[42]=-.005,dp(hd,i,v,r,_),up(gd,i,o+tl*3),up(_d,i,o+nl*3),up(vd,i,o+al*3),up(yd,i,o+ol*3),up(bd,i,o+cl*3),up(xd,i,o+ll*3),up(Sd,i,o+fl*3),up(Cd,i,o+pl*3);for(let e=0;e<ld;e++){let t=bu[e];q[40]=t.ax,q[41]=t.ay,q[42]=t.az,dp(wd+e,i,o+t.parent*3,r,a+t.parent*4)}let x=e.prevKey,S=e.init[t]===0;if(!S){let e=op[42]-x[g+42],t=op[43]-x[g+42+1],n=op[44]-x[g+42+2];e*e+t*t+n*n>2.25&&(S=!0)}if(S){for(let e=0;e<ld;e++){let t=bu[e];q[0]=t.dx*t.segLen,q[1]=t.dy*t.segLen,q[2]=t.dz*t.segLen,Y(r,a+t.parent*4);let n=J[0],i=J[1],o=J[2];for(let r=0;r<=t.segs;r++){let a=h+(t.p0+r)*3,s=(wd+e)*3;p[a]=m[a]=op[s]+n*r,p[a+1]=m[a+1]=op[s+1]+i*r,p[a+2]=m[a+2]=op[s+2]+o*r}}for(let e=0;e<Td*3;e++)x[g+e]=op[e];e.init[t]=1,e.acc[t]=0,e.step[t]=d}if(e.step[t]!==d){let n=d/e.step[t];for(let e=h;e<h+td*3;e++)m[e]=p[e]-(p[e]-m[e])*n;e.step[t]=d,e.acc[t]=0}let C=e.acc[t]+n,w=Math.floor(C/d),T=e.acc[t];if(w>f&&(w=f,C=w*d),w>0)for(let e=0;e<ld;e++){let t=bu[e];if(t.kind===1){q[0]=t.dx*t.segLen,q[1]=t.dy*t.segLen,q[2]=t.dz*t.segLen,Y(r,a+t.parent*4);for(let e=1;e<=t.segs;e++){let n=(t.p0+e)*3;lp[n]=J[0]*e,lp[n+1]=J[1]*e,lp[n+2]=J[2]*e}}}let E=d*d,D=1/d;q[0]=0,q[1]=0,q[2]=1,Y(r,_);let O=J[0],k=J[1],A=J[2];for(let r=0;r<w;r++){let i=n>1e-9?((r+1)*d-T)/n:1;i=i<0?0:i>1?1:i;for(let e=0;e<Td*3;e++)sp[e]=x[g+e]+(op[e]-x[g+e])*i;let a=e.time[t]+=d,o=.6+.4*Math.sin(a*.83+l)+.25*Math.sin(a*2.3+l*1.7),f=s*o,_=c*o,v=a*10.5+l,y=a*6.7+l*.6,b=.1*Math.sin(v),S=.1*Math.cos(v),C=.06*Math.sin(y),w=.06*Math.cos(y);for(let e=0;e<np;e++){let t=ef[e],n=tf[e],r=e*7,i=sp[n]-sp[t],a=sp[n+1]-sp[t+1],o=sp[n+2]-sp[t+2],s=i*i+a*a+o*o;rp[r]=sp[t],rp[r+1]=sp[t+1],rp[r+2]=sp[t+2],rp[r+3]=i,rp[r+4]=a,rp[r+5]=o,rp[r+6]=s>1e-9?1/s:0}for(let e=0;e<ld;e++){let t=bu[e],n=h+t.p0*3,r=(wd+e)*3;if(m[n]=p[n],m[n+1]=p[n+1],m[n+2]=p[n+2],p[n]=sp[r],p[n+1]=sp[r+1],p[n+2]=sp[r+2],t.kind===1)for(let e=1;e<=t.segs;e++){let i=n+e*3,a=(t.p0+e)*3,o=(p[i]-m[i])*.93,s=(p[i+1]-m[i+1])*.93,c=(p[i+2]-m[i+2])*.93;m[i]=p[i],m[i+1]=p[i+1],m[i+2]=p[i+2];let l=(.2-.035*e)*(d*120);p[i]+=o+(sp[r]+lp[a]-p[i])*l+(f-o*D)*.6*E,p[i+1]+=s+(sp[r+1]+lp[a+1]-p[i+1])*l-4*E,p[i+2]+=c+(sp[r+2]+lp[a+2]-p[i+2])*l+(_-c*D)*.6*E}else for(let e=1;e<=t.segs;e++){let n=t.p0+e,r=h+n*3,i=p[r]-m[r],a=p[r+1]-m[r+1],o=p[r+2]-m[r+2],s=i*i+a*a+o*o,c=14*d;if(s>c*c){let e=c/Math.sqrt(s);i*=e,a*=e,o*=e}let l=h+lf[n]*3,u=h+uf[n]*3,g=h+df[n]*3,v=h+ff[n]*3,y=p[u]-p[l],x=p[u+1]-p[l+1],T=p[u+2]-p[l+2],O=p[g]-p[v],k=p[g+1]-p[v+1],A=p[g+2]-p[v+2],j=k*T-A*x,M=A*y-O*T,N=O*x-k*y,P=Math.sqrt(j*j+M*M+N*N);P>1e-9?(j/=P,M/=P,N/=P):(j=0,M=0,N=-1);let F=f-i*D,I=-a*D,L=_-o*D,R=Math.sqrt(F*F+I*I+L*L),z=e/t.segs,B=(F*j+I*M+L*N)*R*nd;B>rd?B=rd:B<-24&&(B=-24);let ee=n*4;B+=R*R*z*(b*tp[ee]-S*tp[ee+1]+C*tp[ee+2]-w*tp[ee+3]);let te=j*B+F*id,ne=M*B+I*id-ad+R*od,re=N*B+L*id;m[r]=p[r],m[r+1]=p[r+1],m[r+2]=p[r+2],p[r]+=i+te*E,p[r+1]+=a+ne*E,p[r+2]+=o+re*E}}for(let e=0;e<2;e++){let t=e===0?vf:yf;for(let e=0;e<t;e++){let t=h+bf[e],n=h+xf[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=ep[e],c=o>s?Cf[e]:wf[e];if(c===0)continue;let l=(o-s)/(o+s)*c,u=l*Tf[e],d=l*Ef[e];p[t]+=r*u,p[t+1]+=i*u,p[t+2]+=a*u,p[n]-=r*d,p[n+1]-=i*d,p[n+2]-=a*d}if(e!==0)for(let e=0;e<td;e++){let t=h+e*3;for(let n=sf[e];n<sf[e+1];n++){let e=pf[n],r=nf[e],i=e*7,a=rp[i+3],o=rp[i+4],s=rp[i+5],c=p[t]-rp[i],l=p[t+1]-rp[i+1],u=p[t+2]-rp[i+2],d=(c*a+l*o+u*s)*rp[i+6];d=d<0?0:d>1?1:d;let f=c-a*d,h=l-o*d,g=u-s*d,_=f*f+h*h+g*g;if(_<r*r&&_>1e-12){let e=Math.sqrt(_),n=(r-e)/e;p[t]+=f*n,p[t+1]+=h*n,p[t+2]+=g*n,m[t]+=(p[t]-m[t])*.22,m[t+1]+=(p[t+1]-m[t+1])*.22,m[t+2]+=(p[t+2]-m[t+2])*.22}}if(u===null&&sf[e+1]>sf[e]){let e=(p[t]-sp[3])*O+(p[t+1]-sp[4])*k+(p[t+2]-sp[5])*A-sd;e>0&&(p[t]-=O*e,p[t+1]-=k*e,p[t+2]-=A*e,m[t]+=(p[t]-m[t])*.3,m[t+1]+=(p[t+1]-m[t+1])*.3,m[t+2]+=(p[t+2]-m[t+2])*.3);let n=p[t+1]-(sp[4]+cd);n>0&&(p[t+1]-=n*.22,m[t+1]+=(p[t+1]-m[t+1])*.25)}if(u!==null&&rf[e]>0){let e=u(p[t],p[t+2])+.025;p[t+1]<e&&(p[t+1]=e,m[t]+=(p[t]-m[t])*.5,m[t+1]=e,m[t+2]+=(p[t+2]-m[t+2])*.5)}}}for(let e=0;e<2;e++){for(let e=ip;e<yf;e++){let t=h+bf[e],n=h+xf[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=Sf[e]*1.1;if(o<=s*s)continue;let c=1-s/Math.sqrt(o),l=c*Tf[e],u=c*Ef[e];p[t]+=r*l,p[t+1]+=i*l,p[t+2]+=a*l,p[n]-=r*u,p[n+1]-=i*u,p[n+2]-=a*u}for(let e=0;e<ld;e++){let t=bu[e];for(let e=1;e<=t.segs;e++){let n=h+(t.p0+e)*3,r=n-3,i=p[n]-p[r],a=p[n+1]-p[r+1],o=p[n+2]-p[r+2],s=Math.sqrt(i*i+a*a+o*o);s<1e-9&&(i=0,a=-1,o=0,s=1);let c=t.segLen/s;p[n]=p[r]+i*c,p[n+1]=p[r+1]+a*c,p[n+2]=p[r+2]+o*c}}}}e.acc[t]=C-w*d;for(let e=0;e<Td*3;e++)x[g+e]=op[e];let j=e.acc[t]/d;for(let e=0;e<ld;e++){let t=bu[e],n=(wd+e)*3,r=t.p0*3;cp[r]=op[n],cp[r+1]=op[n+1],cp[r+2]=op[n+2];for(let e=1;e<=t.segs;e++){let n=h+(t.p0+e)*3,r=(t.p0+e)*3;cp[r]=p[n]+(p[n]-m[n])*j,cp[r+1]=p[n+1]+(p[n+1]-m[n+1])*j,cp[r+2]=p[n+2]+(p[n+2]-m[n+2])*j}}for(let e=0;e<ld;e++){let t=bu[e],n=t.p0*3,s=cp[n],c=cp[n+1],l=cp[n+2],u=1,d=0,f=0;(t.kind===1||Su.length<2)&&(q[0]=1,q[1]=0,q[2]=0,Y(r,a+t.parent*4),u=J[0],d=J[1],f=J[2]);for(let e=0;e<t.segs;e++){let n=(t.p0+e+1)*3,p=cp[n]-s,m=cp[n+1]-c,h=cp[n+2]-l,g=Math.sqrt(p*p+m*m+h*h);if(g>1e-9?(p/=g,m/=g,h/=g):(p=0,m=-1,h=0),t.kind===0&&Su.length>1)Eu(cp,0,t.col,e),u=Tu[0],d=Tu[1],f=Tu[2];else{let e=u*p+d*m+f*h,t=u-p*e,n=d-m*e,r=f-h*e,i=Math.sqrt(t*t+n*n+r*r);i>.05&&(u=t/i,d=n/i,f=r/i)}let _=t.bone0+e;q[6]=p,q[7]=m,q[8]=h,q[9]=u,q[10]=d,q[11]=f,dc(r,a+_*4,16+(_-Cu)),i[o+_*3]=s,i[o+_*3+1]=c,i[o+_*3+2]=l,s+=p*t.segLen,c+=m*t.segLen,l+=h*t.segLen}}}var hp=0,gp=1,_p=2,vp=3,yp=4,bp=5,xp=6,Sp=7,Cp=8,wp=9,Tp=10,Ep=11,em=12,tm=13,nm=14,rm=15,im=16,am=17,om=18,sm=new Float64Array([.11,.11,.09,.09,.06,.07,.11,.05,.045,.05,.045,.065,.055,.035,.065,.055,.035,.03,.04]),cm=1/120,lm=5,um=[],dm=(e,t,n=1)=>um.push(0,e,t,n,0),fm=(e,t,n)=>um.push(1,e,t,1,n),pm=[hp,gp,_p,vp,yp,bp];for(let e=0;e<pm.length;e++)for(let t=e+1;t<pm.length;t++){let n=pm[e]<=gp!=pm[t]<=gp&&pm[e]<yp&&pm[t]<yp;dm(pm[e],pm[t],n?.8:1)}dm(xp,_p),dm(xp,vp),dm(xp,yp,.6),dm(xp,bp,.3),dm(_p,Sp),dm(Sp,Cp),dm(vp,wp),dm(wp,Tp),dm(hp,Ep),dm(Ep,em),dm(em,tm),dm(Ep,tm,.5),dm(gp,nm),dm(nm,rm),dm(rm,im),dm(nm,im,.5),dm(Tp,am),dm(Tp,om),dm(am,om);var mm=um.length/5;dm(hp,em,.5),dm(gp,rm,.5),fm(Cp,_p,.15),fm(Tp,vp,.15),fm(Ep,nm,.16),fm(em,rm,.12),fm(Ep,yp,.28),fm(nm,yp,.28),fm(Ep,bp,.44),fm(nm,bp,.44),fm(Sp,yp,.16),fm(wp,yp,.16),fm(Cp,yp,.1),fm(Tp,yp,.1),fm(em,hp,.25),fm(rm,gp,.25),fm(em,bp,.2),fm(rm,bp,.2),fm(xp,Ep,.2),fm(xp,nm,.2);var hm=um.length/5,gm=new Uint8Array(hm),_m=new Int32Array(hm),vm=new Int32Array(hm),ym=new Float64Array(hm),bm=new Float64Array(hm);for(let e=0;e<hm;e++)gm[e]=um[e*5],_m[e]=um[e*5+1]*3,vm[e]=um[e*5+2]*3,ym[e]=um[e*5+3],bm[e]=um[e*5+4];var xm=[Sc,Cc,wc,Tc,Ec,el,il,tl,nl,rl,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl],Sm=xm.length*4+3;function Cm(e){return{p:new Float64Array(e*19*3),q:new Float64Array(e*19*3),rest:new Float64Array(e*hm),off:new Float64Array(e*Sm),acc:new Float64Array(e),time:new Float64Array(e),quiet:new Float64Array(e),state:new Uint8Array(e)}}var wm=new Float64Array(57),Tm=new Float64Array(24),Em=0,eh=4,th=8,nh=12;function rh(e,t,n,r,i,a){e[t+n*3]=r,e[t+n*3+1]=i,e[t+n*3+2]=a}function ih(e,t,n,r,i){e[t+n*3]=r[i],e[t+n*3+1]=r[i+1],e[t+n*3+2]=r[i+2]}function ah(e,t,n,r,i,a){let o=e*r+t*i+n*a;if(o<-.9999){let r=0,i=-n,a=t;Math.abs(e)>.9&&(r=-t,i=e,a=0);let o=Math.hypot(r,i,a)||1;Tm[eh]=r/o,Tm[5]=i/o,Tm[6]=a/o,Tm[7]=0}else Tm[eh]=t*a-n*i,Tm[5]=n*r-e*a,Tm[6]=e*i-t*r,Tm[7]=1+o,ac(Tm,eh)}var oh,sh,ch=0,lh,uh,dh=0,fh=0,ph=0,mh=0,hh=!1;function gh(e){let t=ph+mh*4;mh++,hh?Es(oh.off,t,Tm,Em,lh,dh+e*4):(Ts(lh,dh+e*4,Tm,Em,oh.off,t),ac(lh,dh+e*4))}function _h(e,t){let n=uh,r=fh;q[0]=vl[e*3],q[1]=vl[e*3+1],q[2]=vl[e*3+2],Y(lh,dh+t*4),n[r+e*3]=n[r+t*3]+J[0],n[r+e*3+1]=n[r+t*3+1]+J[1],n[r+e*3+2]=n[r+t*3+2]+J[2]}function vh(e,t,n,r){let i=sh,a=ch,o=uh,s=fh,c=n<0?0:vl[n*3],l=n<0?1:vl[n*3+1],u=n<0?0:vl[n*3+2],d=Math.hypot(c,l,u);q[0]=c/d,q[1]=l/d,q[2]=u/d,Y(lh,dh+t*4);let f=J[0],p=J[1],m=J[2],h=i[a+r*3]-o[s+e*3],g=i[a+r*3+1]-o[s+e*3+1],_=i[a+r*3+2]-o[s+e*3+2],v=Math.hypot(h,g,_);v>1e-6?(h/=v,g/=v,_/=v,ah(f,p,m,h,g,_)):(Tm[eh]=0,Tm[5]=0,Tm[6]=0,Tm[7]=1),Ts(Tm,Em,Tm,eh,lh,dh+t*4),gh(e)}function yh(e,t,n){let r=sh,i=ch,a=r[i+e*3]-r[i+t*3],o=r[i+e*3+1]-r[i+t*3+1],s=r[i+e*3+2]-r[i+t*3+2],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=r[i+6]+r[i+9]-r[i+0]-r[i+3],u=r[i+6+1]+r[i+9+1]-r[i+0+1]-r[i+3+1],d=r[i+6+2]+r[i+9+2]-r[i+0+2]-r[i+3+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;c=Math.hypot(f,p,m)||1,f/=c,p/=c,m/=c;let h=p*s-m*o,g=m*a-f*s,_=f*o-p*a;q[43]=a,q[44]=o,q[45]=s,q[46]=h,q[47]=g,q[48]=_,q[49]=f,q[50]=p,q[51]=m,cc(Tm,n)}function bh(e,t,n,r,i,a,o,s,c){let l=e.off,u=t*Sm;oh=e,sh=n,ch=r,lh=i,uh=a,dh=o,fh=s,ph=u,mh=0,hh=c,yh(hp,gp,Em),gh(Sc),q[0]=0,q[1]=-vl[cl*3+1],q[2]=-vl[cl*3+2],Y(i,o+Sc*4),a[s+Sc*3]=(n[r+0]+n[r+3])*.5+J[0],a[s+Sc*3+1]=(n[r+0+1]+n[r+3+1])*.5+J[1],a[s+Sc*3+2]=(n[r+0+2]+n[r+3+2])*.5+J[2],yh(_p,vp,th),ws(Tm,nh,Tm,Em),q[52]=.5,oc(Tm,Em,Tm,nh,Tm,th),gh(Cc),_h(Cc,Sc),ws(Tm,Em,Tm,th),gh(wc),_h(wc,Cc),_h(Tc,wc),vh(Tc,wc,-1,xp),_h(Ec,Tc),ws(Tm,Em,i,o+Tc*4),gh(Ec),_h(el,wc),ws(Tm,Em,i,o+wc*4),gh(el),_h(il,wc),ws(Tm,Em,i,o+wc*4),gh(il),_h(tl,el),vh(tl,el,nl,Sp),_h(nl,tl),vh(nl,tl,rl,Cp),_h(rl,nl),ws(Tm,Em,i,o+nl*4),gh(rl),_h(al,il),vh(al,il,ol,wp),_h(ol,al),vh(ol,al,sl,Tp),_h(sl,ol);{let e=u+xm.length*4,t=n[r+51]-n[r+54],a=n[r+51+1]-n[r+54+1],s=n[r+51+2]-n[r+54+2],d=Math.hypot(t,a,s)||1;t/=d,a/=d,s/=d,c&&(q[3]=t,q[4]=a,q[5]=s,sc(i,o+ol*4),l[e]=J[0],l[e+1]=J[1],l[e+2]=J[2]),q[0]=l[e],q[1]=l[e+1],q[2]=l[e+2],Y(i,o+ol*4),ah(J[0],J[1],J[2],t,a,s),Ts(Tm,Em,Tm,eh,i,o+ol*4),gh(sl)}Ts(i,o+gl*4,i,o+sl*4,_u,0),q[0]=vu[0],q[1]=vu[1],q[2]=vu[2],Y(i,o+sl*4),a[s+gl*3]=a[s+sl*3]+J[0],a[s+gl*3+1]=a[s+sl*3+1]+J[1],a[s+gl*3+2]=a[s+sl*3+2]+J[2],_h(cl,Sc),vh(cl,Sc,ll,Ep),_h(ll,cl),vh(ll,cl,ul,em),_h(ul,ll),vh(ul,ll,dl,tm),_h(dl,ul),ws(Tm,Em,i,o+ul*4),gh(dl),_h(fl,Sc),vh(fl,Sc,pl,nm),_h(pl,fl),vh(pl,fl,ml,rm),_h(ml,pl),vh(ml,pl,hl,im),_h(hl,ml),ws(Tm,Em,i,o+ml*4),gh(hl),a[s+xc*3]=a[s+Sc*3],a[s+xc*3+2]=a[s+Sc*3+2]}function xh(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.p,p=e.q,m=t*19*3;ih(f,m,hp,r,a+cl*3),ih(f,m,gp,r,a+fl*3),ih(f,m,_p,r,a+tl*3),ih(f,m,vp,r,a+al*3),q[0]=0,q[1]=.1,q[2]=.13,Y(n,i+wc*4),rh(f,m,yp,r[a+wc*3]+J[0],r[a+wc*3+1]+J[1],r[a+wc*3+2]+J[2]),q[0]=0,q[1]=0,q[2]=-.13,Y(n,i+Sc*4),rh(f,m,bp,r[a+Sc*3]+J[0],r[a+Sc*3+1]+J[1],r[a+Sc*3+2]+J[2]),q[0]=0,q[1]=.1,q[2]=.02,Y(n,i+Ec*4),rh(f,m,xp,r[a+Ec*3]+J[0],r[a+Ec*3+1]+J[1],r[a+Ec*3+2]+J[2]),ih(f,m,Sp,r,a+nl*3),ih(f,m,Cp,r,a+rl*3),ih(f,m,wp,r,a+ol*3),ih(f,m,Tp,r,a+sl*3),ih(f,m,Ep,r,a+ll*3),ih(f,m,em,r,a+ul*3),ih(f,m,tm,r,a+dl*3),ih(f,m,nm,r,a+pl*3),ih(f,m,rm,r,a+ml*3),ih(f,m,im,r,a+hl*3);let h=i+gl*4,g=a+gl*3;q[0]=cu.muzzle[0],q[1]=cu.muzzle[1],q[2]=cu.muzzle[2],Y(n,h),rh(f,m,am,r[g]+J[0],r[g+1]+J[1],r[g+2]+J[2]),q[0]=cu.stock[0],q[1]=cu.stock[1],q[2]=cu.stock[2],Y(n,h),rh(f,m,om,r[g]+J[0],r[g+1]+J[1],r[g+2]+J[2]);let _=t*hm;for(let t=0;t<hm;t++){let n=m+_m[t],r=m+vm[t],i=Math.hypot(f[n]-f[r],f[n+1]-f[r+1],f[n+2]-f[r+2]);e.rest[_+t]=gm[t]===0?i:Math.min(bm[t],i)}let v=d<.5?-1:1,y=.5+d,b=-l,x=c;for(let e=0;e<19;e++){let t=0,n=0,r=0;e===xp?(t=2.7,n=.9):e===_p?(t=2.4,n=.7,r=v):e===vp?(t=2.4,n=.7,r=-v):e===yp?(t=2.5,n=.6):e===hp||e===gp||e===bp?(t=1.1,n=.1):e===Sp||e===wp||e===Cp||e===Tp||e===am||e===om?(t=1.6,n=.9):(e===Ep||e===nm)&&(t=.4);let i=o*Sh+(c*t+b*r*y)*u+(e===xp?b*(d-.5)*1.2:0),a=s*Sh+(l*t+x*r*y)*u+(e===xp?x*(d-.5)*1.2:0),h=n*u;p[m+e*3]=f[m+e*3]-i*cm,p[m+e*3+1]=f[m+e*3+1]-h*cm,p[m+e*3+2]=f[m+e*3+2]-a*cm}e.state[t]=1,e.acc[t]=0,e.time[t]=0,e.quiet[t]=0,bh(e,t,f,m,n,r,i,a,!0)}var Sh=.5;function Ch(e,t,n,r,i,a,o,s){if(e.state[t]!==1)return!1;let c=e.p,l=e.q,u=t*19*3,d=t*hm,f=e.acc[t]+n,p=Math.floor(f/cm);p>4&&(p=4,f=p*cm);let m=-9.8*cm*cm;for(let n=0;n<p;n++){let i=e.time[t]+=cm,o=i<.28?1-i/.28:0,h=0,g=.992-.07*(i<1.4?0:i>3.2?1:(i-1.4)/1.8);for(let e=0;e<19;e++){let t=u+e*3,n=(c[t]-l[t])*g,r=(c[t+1]-l[t+1])*g,i=(c[t+2]-l[t+2])*g;l[t]=c[t],l[t+1]=c[t+1],l[t+2]=c[t+2],c[t]+=n,c[t+1]+=r+m,c[t+2]+=i}q[0]=0,q[1]=0,q[2]=1,Y(r,a+cl*4);let _=J[0],v=J[1],y=J[2];q[0]=1,q[1]=0,q[2]=0,Y(r,a+cl*4);let b=J[0],x=J[1],S=J[2];q[0]=0,q[1]=0,q[2]=1,Y(r,a+fl*4);let C=J[0],w=J[1],T=J[2];q[0]=1,q[1]=0,q[2]=0,Y(r,a+fl*4);let E=J[0],D=J[1],O=J[2];for(let t=0;t<lm;t++){for(let t=0;t<hm;t++){let n=u+_m[t],r=u+vm[t],i=c[r]-c[n],a=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=Math.sqrt(i*i+a*a+s*s);if(l<1e-9)continue;let f=l-e.rest[d+t],p=ym[t];if(gm[t]===1){if(f>=0)continue}else if(t>=mm&&t<mm+2&&(p*=o)<=0)continue;let m=f/l*.5*p;c[n]+=i*m,c[n+1]+=a*m,c[n+2]+=s*m,c[r]-=i*m,c[r+1]-=a*m,c[r+2]-=s*m}for(let e=0;e<2;e++){let t=u+(e===0?Ep:nm)*3,n=u+(e===0?em:rm)*3,r=u+(e===0?hp:gp)*3,i=e===0?_:C,a=e===0?v:w,o=e===0?y:T,s=e===0?b:E,l=e===0?x:D,d=e===0?S:O,f=c[n]-c[t],p=c[n+1]-c[t+1],m=c[n+2]-c[t+2],h=f*i+p*a+m*o;h>0&&(c[n]-=i*h*.4,c[n+1]-=a*h*.4,c[n+2]-=o*h*.4,c[t]+=i*h*.6,c[t+1]+=a*h*.6,c[t+2]+=o*h*.6,c[r]-=i*h*.2,c[r+1]-=a*h*.2,c[r+2]-=o*h*.2);let g=(f*s+p*l+m*d)*.15;c[n]-=s*g,c[n+1]-=l*g,c[n+2]-=d*g,c[t]+=s*g,c[t+1]+=l*g,c[t+2]+=d*g}if(t>=2)for(let e=0;e<19;e++){let t=u+e*3,n=s(c[t],c[t+2])+sm[e];c[t+1]<n&&(c[t+1]=n,l[t+1]<n&&(l[t+1]=n),l[t]+=(c[t]-l[t])*.5,l[t+2]+=(c[t+2]-l[t+2])*.5)}}for(let e=0;e<57;e++){let t=c[u+e]-l[u+e];h+=t*t}if(h<19*11e-8?e.quiet[t]+=cm:e.quiet[t]=0,e.quiet[t]>.4||i>5){for(let e=0;e<57;e++)l[u+e]=c[u+e];e.state[t]=2,f=0,p=n+1;break}}e.acc[t]=e.state[t]===1?f-p*cm:0;let h=e.acc[t]/cm;for(let e=0;e<57;e++)wm[e]=c[u+e]+(c[u+e]-l[u+e])*h;return bh(e,t,wm,0,r,i,a,o,!1),e.state[t]===1}var wh={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5};function Th(){return{x:0,z:0,vx:0,vz:0,yaw:0,state:0,hasAim:!1,aimX:0,aimY:0,aimZ:0,hasLook:!1,lookX:0,lookY:0,lookZ:0,shot:!1,hit:!1,hitDirX:0,hitDirZ:0,hitStrength:1,lod:0}}var X=0,Eh=X++,eg=X++,tg=X++,ng=X++,rg=X++,ig=X++,ag=X++,og=X++,sg=X++,cg=X++,lg=X++,ug=X++,dg=X++,fg=X++,pg=X++,mg=X++,hg=X++,gg=X++,_g=X++,vg=X++,yg=X++,bg=X++,xg=X++,Sg=X++,Cg=X++,wg=X++,Tg=X++,Eg=X++,e_=X++,t_=X++,n_=X++,r_=X++,i_=X++,a_=X++,o_=X++,s_=X++,c_=X++,l_=X++,u_=X++,d_=X++,f_=X++,p_=X++,m_=X++,h_=X++,g_=X++,__=X++,v_=X++,y_=X++,b_=X++,x_=X++,S_=X++,C_=X++,w_=X++,T_=X++,E_=X++,e1=X++,t1=X++,n1=X++,r1=X++,i1=X++,a1=X++,o1=X++,s1=X++,c1=X++,l1=X++,u1=X++,d1=X++,f1=X++,p1=X++,m1=X++,h1=X++,g1=X++,_1=X++,v1=X++,y1=X++,b1=X++,x1=X++,S1=X++,C1=X++,w1=X++,T1=X++,E1=X++;X++;var e0=X++,t0=X;X+=6;var n0=X++,r0=X++,i0=X++,a0=X++,o0=X++,s0=X++,c0=X++,l0=X++,u0=X++,d0=X++,f0=X++,p0=X++,m0=0,h0=1,g0=2,_0=3,v0=4,y0=5,b0=6,x0=7,S0=8,C0=9,w0=10,T0=11,E0=12,ev=13,tv=14,nv=15,rv=16,iv=17,av=18,ov=19,sv=20,cv=21,lv=22,uv=23,dv=24,fv=25,pv=26,mv=27,hv=X;X+=54;var gv=X,_v=0,vv=_v++,yv=_v++,bv=_v++,xv=_v++,Sv=_v++,Cv=_v++,wv=_v++,Tv=_v++,Ev=_v++,ey=_v++,ty=_v++,ny=_v++,ry=_v++,iy=_v++,ay=[.045,.13,.07,.07,.11,.03,.16,.016,.03,.045,.022,.03,4,.022],oy=0,sy=oy++,cy=oy++,ly=oy++,uy=oy++,dy=oy++,fy=oy++,py=oy++,my=oy++,hy=oy++,gy=oy++,_y=oy++,vy=oy++,yy=[[27,.64],[15,.5],[17,.5],[21,.4],[52,.5],[46,.82],[30,.72],[17,.38],[23,.42],[28,.28],[4.2,1],[24,1]],Z=new Float64Array(48),by=0,xy=4,Sy=8,Cy=12,wy=16,Ty=20,Ey=24,e2=28,t2=32;Z[39]=1;var n2=Sl*.985,r2=.992,i2=1.08,a2=Math.PI*2,o2=fl-cl;function s2(){J[10]=c2(q[24],q[25],q[26],q[27],q[28],q[29],q[30],q[31],q[32])}function c2(e,t,n,r,i,a,o,s,c){let l=e-r,u=t-i,d=n-a,f=-(l*o+d*s),p=(l*l+u*u+d*d+tu*tu-n2*n2)/(2*tu),m=nu+c;if(f*Math.cos(m)+u*Math.sin(m)>=p)return 0;let h=Math.sqrt(f*f+u*u);if(p>h)return 99;let g=Math.atan2(u,f)-Math.acos(p/h)-m;return g<0?99:g}function l2(e,t,n,r){let i=e[t+w0],a=e[t+T0];return i===0&&a===0?0:Math.atan((i*n+a*r)/Math.sqrt(1-i*i-a*a))}var u2=class{skeleton=yc;boneCount=bc;maxUnits;origin;secondary;S;BQ;BP;cloth;rag;terrain;flat=!0;windX=.9;windZ=.35;ke=new Float64Array(ay.length);sc=new Float64Array(yy.length*4);coefDt=-1;frame=0;constructor(e,t={}){this.maxUnits=e,this.S=new Float64Array(e*gv),this.BQ=new Float64Array(e*bc*4),this.BP=new Float64Array(e*bc*3),this.origin=new Float32Array(e*3),this.secondary=new Float32Array(e*4),this.cloth=ap(e),this.rag=Cm(e),this.terrain=t.terrain??(()=>0),this.flat=!t.terrain}setTerrain(e){this.terrain=e??(()=>0),this.flat=!e}setWind(e,t){this.windX=e,this.windZ=t}beginFrame(){this.frame++}lodForDistance(e){return e<45?0:e<90?1:2}spawn(e,t,n,r,i){let a=this.S,o=e*gv;a.fill(0,o,o+gv);let s=e=>ft(dt(t,e));a[o+tg]=t>>>0,a[o+i0]=.9+.22*s(1),a[o+a0]=.8+.4*s(2),a[o+o0]=.21+.1*s(3),a[o+s0]=-.03+.07*s(4),a[o+c0]=-.05+.1*s(5),a[o+l0]=.7+.7*s(6),a[o+u0]=-.09+.18*s(7),a[o+d0]=.93+.14*s(8),a[o+f0]=s(9)*6.283,a[o+p0]=s(10)<.82?1:-1,a[o+c1]=a[o+p0],a[o+gg]=s(11),a[o+o1]=s(12)*6.283,a[o+ng]=s(13)*50,a[o+T_]=.3+2.5*s(14),a[o+t1]=1+5*s(15),a[o+n1]=s(16)<.5?-1:1,a[o+r1]=a[o+n1],a[o+ig]=n,a[o+ag]=r;let c=this.terrain(n,r);a[o+fg]=c;let l=i+this.blade(o);a[o+pg]=l,a[o+hg]=l,a[o+__]=i-.2,a[o+x_]=i;for(let e=0;e<2;e++){let t=o+hv+e*mv;this.home(o,e,n,r,l),a[t+m0]=1,a[t+h0]=J[0],a[t+_0]=J[1],a[t+v0]=J[2],a[t+g0]=this.terrain(J[0],J[1]),a[t+x0]=1,a[t+av]=1,a[t+rv]=1,this.groundNormal(t),a[t+w0]=a[t+E0],a[t+T0]=a[t+ev]}a[o+C1]=n,a[o+w1]=c,a[o+T1]=r,this.origin[e*3]=n,this.origin[e*3+1]=c,this.origin[e*3+2]=r,this.cloth.init[e]=0,this.rag.state[e]=0,a[o+Eh]=1;let u=e*bc*4;for(let e=0;e<bc;e++)this.BQ[u+e*4]=0,this.BQ[u+e*4+1]=0,this.BQ[u+e*4+2]=0,this.BQ[u+e*4+3]=1;d2.x=n,d2.z=r,d2.yaw=i,this.update(e,d2,1e-4)}blade(e){return this.S[e+c1]>0?-.36:.1}home(e,t,n,r,i){let a=this.S,o=t===0?1:-1,s=a[e+c1]>0==(t===0),c=e+hv+t*mv,l=o*(s?.135:.165)*a[e+i0]+a[c+fv],u=.13+(s?.17:-.19)*a[e+a0]+a[c+pv],d=Math.cos(i),f=Math.sin(i);J[0]=n+d*l+f*u,J[1]=r-f*l+d*u,J[2]=i+o*(s?.1:.44)}groundNormal(e){let t=this.S;if(this.flat){t[e+E0]=0,t[e+ev]=0;return}let n=t[e+h0],r=t[e+_0],i=this.terrain,a=.12,o=(i(n+a,r)-i(n-a,r))/(2*a),s=(i(n,r+a)-i(n,r-a))/(2*a),c=1/Math.sqrt(1+o*o+s*s);t[e+E0]=_s(-o*c,-.5,.5),t[e+ev]=_s(-s*c,-.5,.5)}rnd(e){let t=this.S;return ft(ut((t[e+tg]^Math.imul(t[e+rg]++|0,0x9e3779b1))>>>0))}prepare(e){if(e!==this.coefDt){this.coefDt=e;for(let t=0;t<ay.length;t++)this.ke[t]=1-Math.exp(-e/ay[t]);for(let t=0;t<yy.length;t++)Ss(this.sc,t*4,yy[t][0],yy[t][1],e)}}update(e,t,n){let r=this.S,i=e*gv;r[i+Eh]===0&&this.spawn(e,e*7919+17,t.x,t.z,t.yaw);let a=this.flat?0:this.terrain(t.x,t.z);this.origin[e*3]=t.x,this.origin[e*3+1]=a,this.origin[e*3+2]=t.z;let o=t.lod|0;if(o>0&&!t.shot&&!t.hit&&(t.state!==wh.Dead||r[i+eg]!==0)){if(r[i+E1]+=n,(this.frame+e)%(o+1)!==0)return!1;n=r[i+E1]}else o=o>0?o:0;r[i+E1]=0,n>.1&&(n=.1),n<1e-6&&(n=1e-6);let s=e*bc*4,c=e*bc*3;if(t.state===wh.Dead){if(r[i+eg]===0){r[i+eg]=1;let n=t.hit?t.hitDirX:0,a=t.hit?t.hitDirZ:0,o=Math.hypot(n,a);o>1e-6?(n/=o,a/=o):(n=-Math.sin(r[i+pg])*.4,a=-Math.cos(r[i+pg])*.4),xh(this.rag,e,this.BQ,this.BP,s,c,r[i+og],r[i+sg],n,a,t.hit?Math.max(.6,t.hitStrength):.8,this.rnd(i))}return Ch(this.rag,e,n,this.BQ,this.BP,s,c,this.terrain),mp(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+f0],this.terrain,ed,4),!0}return r[i+eg]!==0&&this.spawn(e,r[i+tg],t.x,t.z,t.yaw),this.prepare(n),this.alive(e,t,n),mp(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+f0],null,o<2?ed:ed*2,o===0?3:2),r[i+C1]=t.x,r[i+w1]=a,r[i+T1]=t.z,!0}alive(e,t,n){let r=this.S,i=e*gv,a=this.ke,o=this.sc,s=this.BQ,c=this.BP,l=e*bc*4,u=e*bc*3,d=this.terrain,f=this.flat,p=t.x,m=t.z,h=t.vx,g=t.vz,_=t.state;r[i+ng]+=n;let v=Math.sqrt(h*h+g*g),y=r[i+_g]>.5,b=v>(y?.2:.4);r[i+_g]=+!!b;let x=r[i+og],S=r[i+sg],C=h-x,w=g-S,T=Math.sqrt(C*C+w*w),E=Math.sqrt(x*x+S*S),D=p-r[i+ig],O=m-r[i+ag];if(D*D+O*O>2.25+4*v*v*n*n){this.spawn(e,r[i+tg],p,m,t.yaw);return}let k=b&&y&&T>.3*Math.max(v,E)+.4;r[i+ig]=p,r[i+ag]=m,r[i+og]=h,r[i+sg]=g,r[i+cg]+=(h-r[i+cg])*a[vv],r[i+lg]+=(g-r[i+lg])*a[vv],r[i+ug]+=(h-r[i+ug])*a[yv],r[i+dg]+=(g-r[i+dg])*a[yv];let A=r[i+cg],j=r[i+lg],M=A-r[i+ug],N=j-r[i+dg],P=f?0:d(p,m);r[i+fg]+=(P-r[i+fg])*a[bv];let F=r[i+fg],I=r[i+vg]+=(+!!b-r[i+vg])*a[xv],L=r[i+yg]+=((b?bs(1.4,4.4,v):0)-r[i+yg])*a[Sv];if(r[i+s1]+=((b?vs(v/5):0)-r[i+s1])*a[ry]*(b?1:.35),T>.5&&(r[i+d1]-=C*.5,r[i+f1]-=w*.5,r[i+g1]-=C*.14,r[i+v1]-=w*.14,r[i+_1]-=T*.1,r[i+x1]-=C*.5,r[i+S1]-=w*.5,!b&&y?r[i+a_]-=.2*E:b&&!y?r[i+a_]-=.13*v:r[i+a_]-=.05*T),t.hit){let e=t.hitDirX,n=t.hitDirZ,a=Math.hypot(e,n),o=t.hitStrength>0?t.hitStrength:1;a>1e-6?(e/=a,n/=a):(e=-Math.sin(r[i+pg]),n=-Math.cos(r[i+pg])),r[i+d_]+=e*13*o,r[i+f_]+=n*13*o,r[i+v_]+=(e*Math.cos(r[i+pg])-n*Math.sin(r[i+pg]))*7*o,r[i+d1]-=e*6*o,r[i+f1]-=n*6*o,r[i+a_]-=.7*o,r[i+g1]+=e*.5*o,r[i+v1]+=n*.5*o,r[i+_1]-=.35*o,r[i+x1]+=e*1.5,r[i+S1]+=n*1.5}q[39]=0,Cs(r,i+l1,i+d1,o,my*4),q[39]=0,Cs(r,i+u1,i+f1,o,my*4),q[39]=0,Cs(r,i+p1,i+g1,o,hy*4),q[39]=0,Cs(r,i+m1,i+_1,o,hy*4),q[39]=0,Cs(r,i+h1,i+v1,o,hy*4),q[39]=0,Cs(r,i+y1,i+x1,o,gy*4),q[39]=0,Cs(r,i+b1,i+S1,o,gy*4),q[39]=0,Cs(r,i+l_,i+d_,o,uy*4),q[39]=0,Cs(r,i+u_,i+f_,o,uy*4),q[39]=0,Cs(r,i+i_,i+a_,o,ly*4),q[39]=0,Cs(r,i+p_,i+m_,o,dy*4);let R=r[i+l_],z=r[i+u_],B=r[i+p_];this.secondary[e*4]=r[i+y1]*.012,this.secondary[e*4+1]=r[i+a_]*-.01,this.secondary[e*4+2]=r[i+b1]*.012,this.secondary[e*4+3]=B>0?B>1?1:B:0;{let e=Math.sqrt(M*M+N*N),t=Math.sqrt(A*A+j*j),n=e>1e-4&&t>1e-4?.5+.5*(M*A+N*j)/(e*t):.5,a=.114*r[i+d0],s=.075*n,c=A*a+M*s,l=j*a+N*s,u=Math.sqrt(c*c+l*l);u>.78&&(c*=.78/u,l*=.78/u),q[39]=c,Cs(r,i+e_,i+n_,o,cy*4),q[39]=l,Cs(r,i+t_,i+r_,o,cy*4)}let ee=r[i+e_],te=r[i+t_],ne=t.yaw,re=t.hasAim,ie=ne;if(re){let e=t.aimX-p,n=t.aimZ-m;e*e+n*n<.16?re=!1:ie=Math.atan2(e,n)}re||t.shot||_===wh.Windup||_===wh.Backswing||_===wh.Aiming?r[i+xg]=2.5:r[i+xg]>0&&(r[i+xg]-=n);{let e=+!!re,n=r[i+bg];r[i+bg]=t.shot&&re?1:n+(e-n)*(e>n?a[Cv]:a[wv])}let V=r[i+bg],ae=re?ie:b?Math.atan2(h,g):ne,H;if(b){let e=gs(Math.atan2(h,g)-ae),t=Math.abs(e),n=r[i+Sg]>.5;(n?t<1.75:t>2.15)&&(n=!n),r[i+Sg]=+!!n,H=n?ae+(e-(e>0?Math.PI:-Math.PI))*.6:ae+_s(e,-.9,.9)*.8}else r[i+Sg]=0,H=ae+this.blade(i);r[i+hg]=H;{let e=-gs(H-r[i+pg]),t=r[i+mg],n=sy*4,a=o[n]*e+o[n+1]*t;r[i+mg]=o[n+2]*e+o[n+3]*t,r[i+pg]+=a-e}let oe=r[i+pg],se=ae+xs(xs(-.2,0,I),-.36,V);{let e=-gs(se-r[i+__]),t=r[i+v_],n=fy*4,a=o[n]*e+o[n+1]*t;r[i+v_]=o[n+2]*e+o[n+3]*t,r[i+__]+=a-e;let s=gs(r[i+__]-oe);s>1.3?(r[i+__]=oe+1.3,r[i+v_]>0&&(r[i+v_]*=.5)):s<-1.3&&(r[i+__]=oe-1.3,r[i+v_]<0&&(r[i+v_]*=.5))}let U=gs(r[i+__]-oe),ce=Math.cos(H),le=Math.sin(H),ue=.3,de=.2,fe=.5,pe=0,me=.4,he=0,ge=0;if(b){ue=.262+.19*Math.exp(-v/2.2),he=h/v,ge=g/v;let e=he*le+ge*ce,t=e>0?e:0,a=.6+.24*t;de=Math.min(1.2*ue,a/v),fe=de/(2*ue),pe=v*de,me=xs(.5,.37,t);let o=!y||k,s=n;if(o){let e=D-x*n,t=O-S*n;s=T>1e-6?_s((e*C+t*w)/(T*T),0,n):0,this.resync(i,p-h*s,m-g*s,he,ge,ue,fe,pe,me,H)}let c=r[i+gg]+s/(2*ue);c-=Math.floor(c),r[i+gg]=c,r[i+Cg]=fe}else y&&this.onStop(i,x,S,E);let _e=r[i+gg];{let e=_e*a2,t=a[ty],n=r[i+Cg]*.5;r[i+wg]+=(Math.cos(e)*I-r[i+wg])*t,r[i+Tg]+=(Math.sin(e)*I-r[i+Tg])*t,r[i+Eg]+=(Math.cos(2*(e-n*a2))*I-r[i+Eg])*t}let ve=r[i+wg],ye=r[i+Tg],be=r[i+Eg],xe=r[i+Cg]*Math.PI,Se=ve*Math.cos(xe)+ye*Math.sin(xe),W=r[i+s1];r[i+o1]+=n*a2*(r[i+o0]+.55*W);let Ce=Math.sin(r[i+o1])*(.7+1.5*W),we=(1-I)*(1-.7*V),Te=r[i+ng],Ee=r[i+f0]*40,et=Math.sin(Te*.83+Ee)*we,tt=Math.sin(Te*.47+Ee*1.7)*we;if(!b&&((r[i+t1]-=n)<=0&&(r[i+t1]=2.6+5.5*this.rnd(i),r[i+n1]=(r[i+n1]>0?-1:1)*(.55+.45*this.rnd(i)),this.rnd(i)<.6&&(r[i+a1]=.35+.3*this.rnd(i))),(r[i+T_]-=n)<=0)){r[i+T_]=(.9+3.4*this.rnd(i))*r[i+l0];let e=this.rnd(i);r[i+E_]=e<.3?0:(this.rnd(i)-.5)*1.5,r[i+e1]=(this.rnd(i)-.55)*.3}q[39]=r[i+n1],Cs(r,i+r1,i+i1,o,_y*4);let nt=r[i+r1]*(1-I),rt=.034+.062*L+.016*V*(1-I)+.016*Math.abs(nt),it=xs(-.012,.036,bs(1.5,3.5,v)),at=Math.cos(oe),ot=Math.sin(oe),st=Se*xs(.026,.01,L)+nt*.05,ct=p+(r[i+ug]-A)*.03+at*st+R*.13,lt=m+(r[i+dg]-j)*.03-ot*st+z*.13;f?r[i+o_]=0:(q[39]=r[i+c_],Cs(r,i+o_,i+s_,o,vy*4));let ut=0,dt=F+_l[Sc*3+1]-rt-it*be+r[i+i_]+Ce*.004-r[i+o_],ft=-.11*L*ve-.05*(I-L)*ve,pt=.05*Se+.07*nt;q[38]=oe+ft,ic(Z,by),q[35]=pt,nc(Z,by,Z,by),q[36]=ee*.24+R*.12,q[37]=te*.24+z*.12,rc(s,l+Sc*4,Z,by),q[0]=au,q[1]=ou,q[2]=su,Y(s,l+Sc*4);let mt=J[0],ht=J[1],gt=J[2];q[0]=-au,q[1]=ou,q[2]=su,Y(s,l+Sc*4);let _t=J[0],vt=J[1],yt=J[2],bt=!1;for(let e=0;e<2;e++){let t=i+hv+e*mv,o=e===0?1:-1,s=ct+(e===0?mt:_t),c=dt+(e===0?ht:vt),l=lt+(e===0?gt:yt),u=r[t+m0]>.5,_=0,v=0,y=0,x=0,S=!1;if(b){let a=_e+.5*e;a-=Math.floor(a);let b=r[t+tv];if(r[t+tv]=a,_=(1-a)*2*ue,u){r[t+iv]+=n;let e=a>=fe;if(!e){let n=r[t+v0];q[24]=s,q[25]=c,q[26]=l,q[27]=r[t+h0],q[28]=r[t+g0]+eu,q[29]=r[t+_0],q[30]=Math.sin(n),q[31]=Math.cos(n),q[32]=l2(r,t,Math.sin(n),Math.cos(n)),s2(),J[10]>i2&&(e=!0)}e&&(u=!1,r[t+m0]=0,r[t+x0]=0,r[t+dv]=0,r[t+S0]=Math.max(_,.06),r[t+nv]=xs(.07,.25,L))}else a<b-.3&&(S=!0,_=-a*2*ue);if(!u){x=H+o*.07;let e=o*xs(.1,.05,L),n=p+h*_,a=m+g*_;if(v=n+he*me*pe+ce*e+Math.sin(x)*-El,y=a+ge*me*pe-le*e+Math.cos(x)*-El,!f){let e=v+Math.sin(x)*El-(s+h*(_>0?_:0)),n=y+Math.cos(x)*El-(l+g*(_>0?_:0)),a=e*e+n*n,o=n2*.97,u=d(v,y)+Tl+eu+(a<o*o?Math.sqrt(o*o-a):0),f=(c+r[i+o_]-u)*ys(r[t+x0]*1.6);f>ut&&(ut=f)}}}else u?r[t+iv]+=n:(_=r[t+C0]-=n,this.home(i,e,p,m,H),v=J[0],y=J[1],x=J[2],_<=0&&(S=!0));if(!u){if(S)r[t+h0]=v,r[t+_0]=y,r[t+v0]=r[t+v0]+gs(x-r[t+v0]),r[t+g0]=f?0:d(v,y),r[t+m0]=1,r[t+x0]=1,r[t+iv]=0,r[t+rv]++,this.groundNormal(t),u=!0,b?r[i+a_]-=.05*L:r[i+e0]=.05;else{bt=!0;let e=r[t+S0],n=1-_/e;n=n<0?0:n>1?1:n;let i=r[t+x0];n<i&&(n=i);let a=ys(n),o=ys(i),s=o<.9995?(a-o)/(1-o):1;r[t+h0]+=(v-r[t+h0])*s,r[t+_0]+=(y-r[t+_0])*s,r[t+v0]+=gs(x-r[t+v0])*s,r[t+x0]=n,r[t+g0]=f?0:d(r[t+h0],r[t+_0])}}let C=r[t+x0],w=u?0:(r[t+dv]+r[t+nv]*6.75*C)*(1-C)*(1-C);if(r[t+b0]+=(w-r[t+b0])*a[Tv],u){let e=gs(r[t+v0]-oe-o*.2);e>1.15?r[t+v0]-=e-1.15:e<-1.15&&(r[t+v0]-=e+1.15)}}if(!b&&(r[i+e0]>0&&(r[i+e0]-=n),r[i+a1]>0&&(r[i+a1]-=n)<=0&&(r[i+a1]=-1),!bt&&r[i+e0]<=0)){let e=-1,t=.15,n=0;for(let a=0;a<2;a++){let o=i+hv+a*mv;this.home(i,a,p,m,H);let s=Math.hypot(r[o+h0]-J[0],r[o+_0]-J[1]),c=s+.22*Math.abs(gs(r[o+v0]-J[2])),l=ct+(a===0?mt:_t),u=dt+(a===0?ht:vt),d=lt+(a===0?gt:yt),f=r[o+v0];q[24]=l,q[25]=u,q[26]=d,q[27]=r[o+h0],q[28]=r[o+g0]+eu,q[29]=r[o+_0],q[30]=Math.sin(f),q[31]=Math.cos(f),q[32]=l2(r,o,Math.sin(f),Math.cos(f)),s2(),J[10]>i2&&(c+=1),r[i+a1]<0&&r[i+n1]>0==(a===1)&&(r[o+fv]=(this.rnd(i)-.5)*.08,r[o+pv]=(this.rnd(i)-.5)*.11,this.home(i,a,p,m,H),c=1+Math.hypot(r[o+h0]-J[0],r[o+_0]-J[1])),c>t&&(t=c,e=a,n=s)}if(r[i+a1]<0&&(r[i+a1]=0),e>=0){let t=i+hv+e*mv,a=_s(.115+.2*n,.115,.23);r[t+m0]=0,r[t+x0]=0,r[t+dv]=0,r[t+S0]=a,r[t+C0]=a,r[t+nv]=.03+.11*Math.min(n,.7)}}for(let e=0;e<2;e++){let t=i+hv+e*mv;if(r[t+uv]=0,r[t+m0]<.5)continue;let n=ct+(e===0?mt:_t),a=dt+(e===0?ht:vt),o=lt+(e===0?gt:yt),s=r[t+v0],c=Math.sin(s),l=Math.cos(s),u=r[t+h0],d=r[t+g0]+eu,p=r[t+_0],m=l2(r,t,c,l);if(!f){let e=u+c*El-n,t=p+l*El-o;if(e*c+t*l>0){let n=e*e+t*t,o=n2*.97,s=a+r[i+o_]-(d+Tl+(n<o*o?Math.sqrt(o*o-n):0));s>ut&&(ut=s)}}let h=(q[24]=n,q[25]=a,q[26]=o,q[27]=u,q[28]=d,q[29]=p,q[30]=c,q[31]=l,q[32]=m,s2(),J[10]);if(h>i2){let e=h>50&&(n-u)*c+(o-p)*l<0?0:i2,t=nu+e+m,r=u-c*tu*Math.cos(t),i=d+tu*Math.sin(t),s=p-l*tu*Math.cos(t),f=r-n,g=i-a,_=s-o,v=Math.sqrt(f*f+g*g+_*_),y=v-n2*.998;y>0&&(ct+=f/v*y,dt+=g/v*y,lt+=_/v*y),h=e}r[t+uv]=h}r[i+c_]=ut>.45?.45:ut,c[u+xc*3]=p,c[u+xc*3+1]=F,c[u+xc*3+2]=m,q[38]=oe,ic(s,l+xc*4),c[u+Sc*3]=ct,c[u+Sc*3+1]=dt,c[u+Sc*3+2]=lt;let G=0;if(re){let e=t.aimX-p,n=t.aimZ-m;G=Math.atan2(t.aimY-(dt+.42),Math.sqrt(e*e+n*n)),G=_s(G,-1,1)}q[39]=G,Cs(r,i+y_,i+b_,o,fy*4),t.shot&&re&&(r[i+y_]=G);let xt=r[i+y_];U+=(.11*L+.05*(I-L)+.13*L)*ve,U-=.05*B,U+=.06*et,r[i+r0]=U;let St=r[i+s0]*(1-.6*I);q[33]=U*.4-ft*.5,ec(Z,by,s,l+Sc*4),q[34]=St+.03*V-xt*.12-Ce*.01+.02*tt,tc(Z,by,Z,by),q[35]=-pt*.8,nc(Z,by,Z,by),q[36]=ee*.3+R*.3,q[37]=te*.3+z*.3,rc(s,l+Cc*4,Z,by),q[33]=U*.6-ft*.5,ec(Z,by,s,l+Cc*4),q[34]=St*.6+.05*V-xt*.2-Ce*.022-.035*B+.015*tt,tc(Z,by,Z,by),q[35]=-pt*.6+.03*Se*L,nc(Z,by,Z,by),q[36]=ee*.46+R*.5,q[37]=te*.46+z*.5,rc(s,l+wc*4,Z,by),this.fk(l,u,Cc,Sc),this.fk(l,u,wc,Cc);let Ct=oe+U,wt=c[u+wc*3],Tt=c[u+wc*3+1],Et=c[u+wc*3+2];{let e,n=0,a=Tt+.38;if(re)e=ie,n=G*.9;else if(t.hasLook){let r=t.lookX-p,i=t.lookZ-m;e=Math.atan2(r,i),n=_s(Math.atan2(t.lookY-a,Math.sqrt(r*r+i*i)+.3),-.6,.6)}else b?(e=Math.atan2(h,g),n=.04):(e=ne+r[i+E_],n=r[i+e1]);{let t=-gs(e-r[i+x_]),n=r[i+S_],a=py*4,s=o[a]*t+o[a+1]*n;r[i+S_]=o[a+2]*t+o[a+3]*n,r[i+x_]+=s-t;let c=gs(r[i+x_]-Ct);c>1.25?r[i+x_]=Ct+1.25:c<-1.25&&(r[i+x_]=Ct-1.25)}q[39]=n,Cs(r,i+C_,i+w_,o,py*4),q[38]=r[i+x_],ic(Z,e2),q[34]=-r[i+C_]+.1*V-.05*L+.02*B,tc(Z,e2,Z,e2);let c=gs(r[i+x_]-Ct);q[35]=r[i+c0]*(1-V)+.13*V-c*.08+.035*Se*L,nc(Z,e2,Z,e2),q[36]=ee*.26+r[i+l1]*.02-R*.35,q[37]=te*.26+r[i+u1]*.02-z*.35,rc(s,l+Ec*4,Z,e2),q[52]=.45,oc(s,l+Tc*4,s,l+wc*4,s,l+Ec*4),this.fk(l,u,Tc,wc),this.fk(l,u,Ec,Tc)}for(let e=0;e<2;e++){let t=i+hv+e*mv,n=e===0?1:-1,o=e*o2,d=cl+o,p=ll+o,m=ul+o,h=dl+o,g=ct+(e===0?mt:_t),_=dt+(e===0?ht:vt),v=lt+(e===0?gt:yt),y=r[t+m0]>.5,x=1;y||(x=ys(r[t+x0]*2-1),!f&&x>0&&this.groundNormal(t)),r[t+w0]+=(r[t+E0]*x-r[t+w0])*a[ey],r[t+T0]+=(r[t+ev]*x-r[t+T0])*a[ey];let S=r[t+w0],C=r[t+T0],w=Math.sqrt(1-S*S-C*C),T=r[t+v0],E=Math.sin(T),D=Math.cos(T);q[38]=T,ic(Z,by);{let e=1+w,t=1/Math.sqrt(C*C+S*S+e*e);Z[t2]=C*t,Z[33]=0,Z[34]=-S*t,Z[35]=e*t,Ts(Z,xy,Z,t2,Z,by)}let O=r[t+b0],k=r[t+h0],A=r[t+g0]+eu+O,j=r[t+_0],M=r[t+y0];if(y){q[0]=0,q[1]=Tl,q[2]=El,Y(Z,xy);let e=(g-k-J[0])*E+(v-j-J[2])*D,n=r[t+uv],i=bs(.1,.5,e)*xs(.55,.95,L)*(b?1:.8);(M+=((i>n?i:n)-M)*a[Ev])<n&&(M=n),r[t+av]+=(1-r[t+av])*a[ny]}else{let e=r[t+x0],n=xs(.45,1.25,L),i=-xs(.3,.1,L),o=e<.3?n:xs(n,i,ys((e-.3)/.6));M+=(o-M)*a[iy],r[t+av]+=(0-r[t+av])*a[ny]}r[t+y0]=M,q[34]=M,tc(Z,Sy,Z,xy);let N=k,P=A,F=j;if(M<0){q[0]=0,q[1]=ru,q[2]=iu,Y(Z,xy);let e=J[0],t=J[1],n=J[2];q[0]=0,q[1]=ru,q[2]=iu,Y(Z,Sy),N+=e-J[0],P+=t-J[1],F+=n-J[2]}q[0]=0,q[1]=Tl,q[2]=El,Y(Z,Sy);let I=N+J[0],R=P+J[1],z=F+J[2],B=at*n*.1+ot*.5+E*.5,ee=-ot*n*.1+at*.5+D*.5;q[12]=g,q[13]=_,q[14]=v,q[15]=I,q[16]=R,q[17]=z,q[18]=bl,q[19]=xl,q[20]=B,q[21]=.06,q[22]=ee,q[23]=r2,fc(),r[t+lv]=J[9];let te=J[0],ne=J[1],re=J[2],ie=J[6],V=J[7],ae=J[8];I=J[3],R=J[4],z=J[5],q[6]=(te-g)/bl,q[7]=(ne-_)/bl,q[8]=(re-v)/bl,q[9]=ie,q[10]=V,q[11]=ae,dc(s,l+d*4,0+e*2),q[6]=(I-te)/xl,q[7]=(R-ne)/xl,q[8]=(z-re)/xl,q[9]=ie,q[10]=V,q[11]=ae,dc(s,l+p*4,1+e*2),ws(s,l+m*4,Z,Sy);let H=r[t+av];q[34]=M>0?-M*H:0,tc(s,l+h*4,Z,Sy),c[u+d*3]=g,c[u+d*3+1]=_,c[u+d*3+2]=v,c[u+p*3]=te,c[u+p*3+1]=ne,c[u+p*3+2]=re,c[u+m*3]=I,c[u+m*3+1]=R,c[u+m*3+2]=z,q[0]=0,q[1]=-Tl,q[2]=-El,Y(Z,Sy);let oe=I+J[0],se=R+J[1],U=z+J[2];c[u+h*3]=oe,c[u+h*3+1]=se,c[u+h*3+2]=U,M<0?(q[0]=0,q[1]=ru,q[2]=iu,Y(Z,Sy),r[t+ov]=oe+J[0],r[t+sv]=se+J[1],r[t+cv]=U+J[2]):(r[t+ov]=oe-S*eu,r[t+sv]=se-w*eu,r[t+cv]=U-C*eu)}let en=l+wc*4;{let e=L,n=xs(-.13,-.155,I)+.022*e*ve,a=xs(.075,0,I)+.016*e*be+Ce*.0035,o=xs(.06,.09,I)-.035*e*ve,d=xs(.74,1.12,I)+r[i+u0]+.1*e*ye,f=xs(.56,.1,I)-.07*e*be,p=xs(.12,.32,I);q[33]=d,ec(Z,Cy,s,en),q[34]=f,tc(Z,Cy,Z,Cy),q[35]=p,nc(Z,Cy,Z,Cy),q[0]=n,q[1]=a,q[2]=o,Y(s,en);let m=wt+J[0],h=Tt+J[1],g=Et+J[2],_=1-.75*V;if(m+=r[i+p1]*_,h+=r[i+m1]*_,g+=r[i+h1]*_,V>.001){q[0]=-.135,q[1]=.19,q[2]=.075,Y(s,en);let e=wt+J[0],n=Tt+J[1],r=Et+J[2],i=re?t.aimX-e:Math.sin(ae),a=re?t.aimY-n-cu.boreY:0,o=re?t.aimZ-r:Math.cos(ae),c=Math.sqrt(i*i+o*o);c<1e-4&&(i=Math.sin(ae),o=Math.cos(ae)),q[38]=Math.atan2(i,o),ic(Z,wy),q[34]=-Math.atan2(a,c>1e-4?c:1),tc(Z,wy,Z,wy),q[35]=.07,nc(Z,wy,Z,wy),q[52]=V,oc(Z,Cy,Z,Cy,Z,wy),m+=(e-m)*V,h+=(n-h)*V,g+=(r-g)*V}if(re){q[0]=0,q[1]=0,q[2]=1,Y(Z,Cy);let e=J[0],n=J[1],a=J[2];q[0]=cu.muzzle[0]-cu.stock[0],q[1]=cu.muzzle[1]-cu.stock[1],q[2]=cu.muzzle[2]-cu.stock[2],Y(Z,Cy);let o=t.aimX-m-J[0],s=t.aimY-h-J[1],c=t.aimZ-g-J[2],l=Math.sqrt(o*o+s*s+c*c)||1;r[i+n0]=Math.acos(_s((e*o+n*s+a*c)/l,-1,1))}else r[i+n0]=0;(B>.001||B<-.001)&&(q[34]=-.075*B,tc(Z,Cy,Z,Cy),q[33]=.03*B*r[i+h_],ec(Z,Cy,Z,Cy),q[0]=0,q[1]=0,q[2]=-.05*B,Y(Z,Cy),m+=J[0],h+=J[1],g+=J[2]),q[0]=-cu.stock[0],q[1]=-cu.stock[1],q[2]=-cu.stock[2],Y(Z,Cy);let v=m+J[0],y=h+J[1],b=g+J[2];q[33]=-.16*V-.1*L-.05*B,ec(Z,by,s,en),q[35]=.05*V+.028*Ce+.05*L,nc(s,l+el*4,Z,by),q[33]=-.06*V+.1*L-.1*B,ec(Z,by,s,en),q[35]=-.13*V-.028*Ce-.05*L,nc(s,l+il*4,Z,by),this.fk(l,u,el,wc),this.fk(l,u,il,wc),this.fk(l,u,tl,el),this.fk(l,u,al,il),Ts(Z,Ty,Z,Cy,hu,0),q[0]=vu[0],q[1]=vu[1],q[2]=vu[2],Y(Z,Ty);let x=v-J[0],S=y-J[1],C=b-J[2],w=c[u+al*3],T=c[u+al*3+1],E=c[u+al*3+2];q[0]=xs(-.5,-.78,V),q[1]=xs(-.8,-.55,V),q[2]=-.3+.15*V,Y(s,en),q[12]=w,q[13]=T,q[14]=E,q[15]=x,q[16]=S,q[17]=C,q[18]=Cl,q[19]=wl,q[20]=J[0],q[21]=J[1],q[22]=J[2],q[23]=.985,fc();let D=J[0],O=J[1],k=J[2],A=J[3],j=J[4],M=J[5],N=J[6],P=J[7],F=J[8];q[6]=(D-w)/Cl,q[7]=(O-T)/Cl,q[8]=(k-E)/Cl,q[9]=N,q[10]=P,q[11]=F,dc(s,l+al*4,6),q[6]=(A-D)/wl,q[7]=(j-O)/wl,q[8]=(M-k)/wl,q[9]=N,q[10]=P,q[11]=F,dc(s,l+ol*4,7),c[u+ol*3]=D,c[u+ol*3+1]=O,c[u+ol*3+2]=k,c[u+sl*3]=A,c[u+sl*3+1]=j,c[u+sl*3+2]=M,ws(s,l+sl*4,Z,Ty);let R=v+(A-x),z=y+(j-S),ee=b+(M-C);c[u+gl*3]=R,c[u+gl*3+1]=z,c[u+gl*3+2]=ee,ws(s,l+gl*4,Z,Cy),q[0]=cu.muzzle[0],q[1]=cu.muzzle[1],q[2]=cu.muzzle[2],Y(Z,Cy),r[i+t0]=R+J[0],r[i+t0+1]=z+J[1],r[i+t0+2]=ee+J[2],q[0]=0,q[1]=0,q[2]=1,Y(Z,Cy),r[i+t0+3]=J[0],r[i+t0+4]=J[1],r[i+t0+5]=J[2],Ts(Z,Ey,Z,Cy,gu,0),q[0]=cu.foregrip[0],q[1]=cu.foregrip[1],q[2]=cu.foregrip[2],Y(Z,Cy);let te=R+J[0],ne=z+J[1],ie=ee+J[2];q[0]=yu[0],q[1]=yu[1],q[2]=yu[2],Y(Z,Ey);let H=te-J[0],oe=ne-J[1],se=ie-J[2],U=c[u+tl*3],ce=c[u+tl*3+1],le=c[u+tl*3+2];q[0]=xs(.45,.3,V),q[1]=xs(-.85,-.95,V),q[2]=-.25+.3*V,Y(s,en),q[12]=U,q[13]=ce,q[14]=le,q[15]=H,q[16]=oe,q[17]=se,q[18]=Cl,q[19]=wl,q[20]=J[0],q[21]=J[1],q[22]=J[2],q[23]=.985,fc();let ue=J[0],de=J[1],fe=J[2],pe=J[3],me=J[4],he=J[5],ge=J[6],_e=J[7],xe=J[8];q[6]=(ue-U)/Cl,q[7]=(de-ce)/Cl,q[8]=(fe-le)/Cl,q[9]=ge,q[10]=_e,q[11]=xe,dc(s,l+tl*4,4),q[6]=(pe-ue)/wl,q[7]=(me-de)/wl,q[8]=(he-fe)/wl,q[9]=ge,q[10]=_e,q[11]=xe,dc(s,l+nl*4,5),c[u+nl*3]=ue,c[u+nl*3+1]=de,c[u+nl*3+2]=fe,c[u+rl*3]=pe,c[u+rl*3+1]=me,c[u+rl*3+2]=he,ws(s,l+rl*4,Z,Ey)}if(t.shot){r[i+m_]+=92,r[i+h_]=this.rnd(i)<.5?-1:1,r[i+g_]=r[i+ng],r[i+a_]-=.12;let e=Math.sin(ae),t=Math.cos(ae);r[i+d_]-=e*.6,r[i+f_]-=t*.6,r[i+d1]+=e*.8,r[i+f1]+=t*.8}}fk(e,t,n,r){let i=this.BP;q[0]=vl[n*3],q[1]=vl[n*3+1],q[2]=vl[n*3+2],Y(this.BQ,e+r*4),i[t+n*3]=i[t+r*3]+J[0],i[t+n*3+1]=i[t+r*3+1]+J[1],i[t+n*3+2]=i[t+r*3+2]+J[2]}resync(e,t,n,r,i,a,o,s,c,l){let u=this.S,d=e+hv,f=d+mv;for(let e=0;e<2;e++){let t=d+e*mv;u[t+m0]>.5||u[t+x0]<.5||(u[t+m0]=1,u[t+x0]=1,u[t+iv]=0,u[t+rv]++,u[t+g0]=this.flat?0:this.terrain(u[t+h0],u[t+_0]),this.groundNormal(t))}let p=u[d+m0]>.5,m=u[f+m0]>.5,h=(u[d+h0]+Math.sin(u[d+v0])*El-t)*r+(u[d+_0]+Math.cos(u[d+v0])*El-n)*i,g=(u[f+h0]+Math.sin(u[f+v0])*El-t)*r+(u[f+_0]+Math.cos(u[f+v0])*El-n)*i,_;if(p||m){let e=p&&m?h>=g?0:1:+!p,t=e===0?h:g,n=s>1e-4?(c*s-t)/s:.5;n=n<0?0:n>.92?.92:n;let r=n*o;if(u[(e===0?f:d)+m0]<.5){let e=r+.5;e-=Math.floor(e);let t=(1-e)*2*a,n=.09;t<n&&(r=Math.max(0,r-(n-t)/(2*a)))}_=r-.5*e}else{let e=u[d+x0]>=u[f+x0]?0:1;_=1-.085/(2*a)-.5*e}_-=Math.floor(_),u[e+gg]=_;for(let e=0;e<2;e++){let t=d+e*mv,n=_+.5*e;if(n-=Math.floor(n),u[t+tv]=n,u[t+m0]<.5){let e=(1-n)*2*a;u[t+S0]=Math.max(.06,e),u[t+dv]=u[t+b0],u[t+x0]=0,u[t+nv]=.1}}}onStop(e,t,n,r){let i=this.S,a=e+hv,o=a+mv,s=i[a+m0]>.5,c=i[o+m0]>.5,l=i[e+gg],u=.262+.19*Math.exp(-r/2.2),d=l+.5;d-=Math.floor(d);let f=(1-l)*2*u,p=(1-d)*2*u,m;if(!s&&!c)m=f<=p?0:1;else if(!s)m=0;else if(!c)m=1;else{let e=r>1e-6?1/r:0;m=i[a+h0]*t*e+i[a+_0]*n*e>=i[o+h0]*t*e+i[o+_0]*n*e?0:1}i[e+c1]=m===0?1:-1;for(let e=0;e<2;e++){let t=a+e*mv;if(i[t+m0]>.5)continue;let n=i[t+x0],r=_s(e===0?f:p,.07,.12);e!==m&&(r+=.07),i[t+C0]=r,i[t+S0]=r/Math.max(.08,1-n)}i[e+e0]=.04}writeSkinMatrices(e,t,n=0,r=16){this.writeMatrices(e,t,n,r,!0)}writeBoneMatrices(e,t,n=0,r=16){this.writeMatrices(e,t,n,r,!1)}writeMatrices(e,t,n,r,i){let a=this.BQ,o=this.BP,s=this.S,c=e*gv,l=s[c+C1],u=s[c+w1],d=s[c+T1],f=e*bc*4,p=e*bc*3,m=n,h=r===16;for(let e=0;e<bc;e++,f+=4,p+=3,m+=r){let n=a[f],r=a[f+1],s=a[f+2],c=a[f+3],g=n*n,_=r*r,v=s*s,y=n*r,b=n*s,x=r*s,S=c*n,C=c*r,w=c*s,T=1-2*(_+v),E=2*(y+w),D=2*(b-C),O=2*(y-w),k=1-2*(g+v),A=2*(x+S),j=2*(b+C),M=2*(x-S),N=1-2*(g+_),P=o[p]-l,F=o[p+1]-u,I=o[p+2]-d;if(i){let t=_l[e*3],n=_l[e*3+1],r=_l[e*3+2];P-=T*t+O*n+j*r,F-=E*t+k*n+M*r,I-=D*t+A*n+N*r}h?(t[m]=T,t[m+1]=E,t[m+2]=D,t[m+3]=0,t[m+4]=O,t[m+5]=k,t[m+6]=A,t[m+7]=0,t[m+8]=j,t[m+9]=M,t[m+10]=N,t[m+11]=0,t[m+12]=P,t[m+13]=F,t[m+14]=I,t[m+15]=1):(t[m]=T,t[m+1]=E,t[m+2]=D,t[m+3]=O,t[m+4]=k,t[m+5]=A,t[m+6]=j,t[m+7]=M,t[m+8]=N,t[m+9]=P,t[m+10]=F,t[m+11]=I)}}getPoseOrigin(e,t){let n=this.S,r=e*gv;t[0]=n[r+C1],t[1]=n[r+w1],t[2]=n[r+T1]}getPose(e,t){let n=t??{rot:new Float32Array(bc*4),pos:new Float32Array(bc*3)},r=this.BQ,i=this.BP,a=this.S,o=e*gv,s=e*bc*4,c=e*bc*3,l=yc.parents;for(let e=0;e<bc;e++){let t=l[e];t<0?(n.rot[e*4]=r[s+e*4],n.rot[e*4+1]=r[s+e*4+1],n.rot[e*4+2]=r[s+e*4+2],n.rot[e*4+3]=r[s+e*4+3],n.pos[e*3]=i[c+e*3]-a[o+C1],n.pos[e*3+1]=i[c+e*3+1]-a[o+w1],n.pos[e*3+2]=i[c+e*3+2]-a[o+T1]):(Es(Z,by,r,s+t*4,r,s+e*4),n.rot[e*4]=Z[by],n.rot[e*4+1]=Z[1],n.rot[e*4+2]=Z[2],n.rot[e*4+3]=Z[3],q[3]=i[c+e*3]-i[c+t*3],q[4]=i[c+e*3+1]-i[c+t*3+1],q[5]=i[c+e*3+2]-i[c+t*3+2],sc(r,s+t*4),n.pos[e*3]=J[0],n.pos[e*3+1]=J[1],n.pos[e*3+2]=J[2])}return n}getMuzzle(e,t){let n=this.S,r=e*gv+t0;for(let e=0;e<6;e++)t[e]=n[r+e]}getBoneWorld(e,t,n){let r=e*bc*4+t*4,i=e*bc*3+t*3;n[0]=this.BP[i],n[1]=this.BP[i+1],n[2]=this.BP[i+2],n[3]=this.BQ[r],n[4]=this.BQ[r+1],n[5]=this.BQ[r+2],n[6]=this.BQ[r+3]}getFoot(e,t,n){let r=this.S,i=e*gv+hv+t*mv;return n.planted=r[i+m0]>.5,n.x=r[i+ov],n.y=r[i+sv],n.z=r[i+cv],n.ax=r[i+h0],n.ay=r[i+g0],n.az=r[i+_0],n.yaw=r[i+v0],n.pitch=r[i+y0],n.plants=r[i+rv],n.stretch=r[i+lv],n}aimError(e){return this.S[e*gv+n0]}clothLengthError(e){return fp(this.cloth,e)}clothWidthStretch(e){return pp(this.cloth,e)}ragdollState(e){return this.rag.state[e]}gaitPhase(e){return this.S[e*gv+gg]}},d2=Th();function f2(e,t){return new u2(e,t)}function p2(e,t,n,r=1){let i=e=>Math.max(0,Math.min(255,Math.round(e*255)));return r>=1?`rgb(${i(e)},${i(t)},${i(n)})`:`rgba(${i(e)},${i(t)},${i(n)},${r})`}function m2(e){let[t,n,r]=e,i=.92/Math.max(t,n,r,.001),a=[t*i*.86+.14,n*i*.86+.14,r*i*.86+.14];return{base:p2(t,n,r),bright:p2(a[0],a[1],a[2]),deep:p2(t*.42,n*.42,r*.42),rgb:a}}var h2=r.map(m2),g2=m2([.78,.74,.66]),_2=e=>h2[e]??g2,Q={panelTop:`rgba(27,28,32,0.93)`,panelBottom:`rgba(14,15,17,0.95)`,well:`rgba(7,8,9,0.72)`,raised:`#26282d`,raisedHi:`#34373d`,keyline:`rgba(0,0,0,0.72)`,line:`rgba(239,230,210,0.10)`,lineStrong:`rgba(239,230,210,0.22)`,ivory:`#efe6d2`,ivoryDim:`#b8b09e`,muted:`#8a8477`,faint:`#5d594f`,gold:`#c8a45c`,goldBright:`#ecd08a`,goldDim:`#7f6b40`,amber:`#ffb23a`,amberHot:`#ffd98a`,amberDeep:`#e2701c`,amberGlow:`rgba(255,170,50,0.55)`,danger:`#ff5a48`,dangerDeep:`#b3201c`,violet:`#b08cff`,violetDeep:`#5d3fc0`,ok:`#7fe08a`},v2={radiusScale:1.55,thicknessPx:2.25,outlinePx:1.25,outlineAlpha:.55,own:[.9,.97,.72],ally:[.99,.84,.36],enemy:[1,.33,.26],neutral:[.94,.9,.82],alpha:.95,notches:4,notchFraction:.035,notchPhase:.125,hoverDashes:12,hoverDuty:.55,hoverAlpha:.7,facingTickLength:3.2,facingTickWidth:1.6,innerGlow:.35,innerGlowAlpha:.16,popScale:1.22,popSeconds:.12,emissive:1.4},y2=`modulepreload`,b2=function(e,t){return new URL(e,t).href},x2={},S2={},C2=function(e){return e.pathname.endsWith(`.css`)},w2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},T2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=b2(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=C2(i);return w2(x2,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?S2[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:y2,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete S2[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(S2[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function E2(){let{makeDemoTrooper:e}=await T2(async()=>{let{makeDemoTrooper:e}=await import(`./model-D5hTq732.js`);return{makeDemoTrooper:e}},[],import.meta.url);return{source:`stand-in`,asset:e()}}var e4=class{anim;boneCount;paletteFloats;scratch;tmp=new Float64Array(8);constructor(e,t){this.anim=f2(e,{terrain:t}),this.boneCount=this.anim.boneCount,this.paletteFloats=this.boneCount*12,this.scratch=new Float32Array(this.paletteFloats)}spawn(e,t,n,r,i,a,o){this.anim.spawn(e,t,n,r,i),this.write(e,a,o)}beginFrame(){this.anim.beginFrame()}update(e,t,n,r,i){return this.anim.update(e,t,n)?(this.write(e,r,i),!0):!1}write(e,t,n){let r=this.scratch,i=this.boneCount;this.anim.writeSkinMatrices(e,r,0,12);for(let e=0,a=0,o=n;e<i;e++,a+=12,o+=12)t[o]=r[a],t[o+1]=r[a+3],t[o+2]=r[a+6],t[o+3]=r[a+9],t[o+4]=r[a+1],t[o+5]=r[a+4],t[o+6]=r[a+7],t[o+7]=r[a+10],t[o+8]=r[a+2],t[o+9]=r[a+5],t[o+10]=r[a+8],t[o+11]=r[a+11]}origin(e,t,n,r){if(t)this.anim.getPoseOrigin(e,this.tmp),n[r]=this.tmp[0],n[r+1]=this.tmp[1],n[r+2]=this.tmp[2];else{let t=this.anim.origin;n[r]=t[e*3],n[r+1]=t[e*3+1],n[r+2]=t[e*3+2]}}muzzle(e,t){this.anim.getMuzzle(e,t)}lodForDistance(e){return this.anim.lodForDistance(e)}},t4={Selected:0,Hover:1,Marker:2},n4=e=>Number.isInteger(e)?e.toFixed(1):String(e),r4=v2,i4=`
${_(0)}
${v}
${S}
${C}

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
    let halfW = max(${n4(r4.thicknessPx)} * ui, 1.25) * 0.5 * foot;
    let e = abs(dist - R);
    // Angle around the ring in turns, measured from the facing.
    let turns = atan2(fwd.x * rdir.y - fwd.y * rdir.x, dot(fwd, rdir)) / (2.0 * PI);
    var mask = 1.0;
    if (kind < 0.5) {
      let q = fract((turns - ${n4(r4.notchPhase)}) * ${n4(r4.notches)});
      let arc = min(q, 1.0 - q) / ${n4(r4.notches)} * 2.0 * PI * R;
      let gapHalf = ${n4(r4.notchFraction*.5)} * 2.0 * PI * R;
      mask = smoothstep(gapHalf - mpp * 0.5, gapHalf + mpp * 0.5, arc);
    } else {
      let q = fract(turns * ${n4(r4.hoverDashes)});
      let aa = mpp * ${n4(r4.hoverDashes)} / (2.0 * PI * R);
      mask = smoothstep(0.0, aa, q) * (1.0 - smoothstep(${n4(r4.hoverDuty)}, ${n4(r4.hoverDuty)} + aa, q));
    }
    line = (1.0 - smoothstep(halfW - foot * 0.5, halfW + foot * 0.5, e)) * mask;
    let outW = halfW + ${n4(r4.outlinePx)} * ui * foot;
    keyline = (1.0 - smoothstep(outW - foot * 0.5, outW + foot * 0.5, e)) * mask * ${n4(r4.outlineAlpha)};
    if (kind < 0.5) {
      // Facing tick just outside the ring.
      let a = dot(d.xz, fwd); let c = abs(fwd.x * d.z - fwd.y * d.x);
      let th = halfW * 2.0;
      let a0 = R + halfW; let a1 = a0 + th * ${n4(r4.facingTickLength)};
      let tick = smoothstep(a0 - mpp, a0, a) * (1.0 - smoothstep(a1, a1 + mpp, a)) * (1.0 - smoothstep(th * ${n4(r4.facingTickWidth*.5)}, th * ${n4(r4.facingTickWidth*.5)} + mpp, c));
      line = max(line, tick);
      keyline = max(keyline, tick * ${n4(r4.outlineAlpha)});
      glow = smoothstep(R * ${n4(1-r4.innerGlow)}, R, dist) * (1.0 - smoothstep(R - foot, R, dist)) * ${n4(r4.innerGlowAlpha)};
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
  // Albedo: the line in its colour over a dark keyline. Emissive keeps it readable in shade and at dusk.
  return Out(vec4f(dc.color.rgb * (lit / a), a), vec4f(dc.color.rgb * (line * ${n4(r4.emissive)} + glow * 0.6) * op, 1.0));
}
`,a4=`
${_(0)}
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
`;function o4(e,t,n){let r=e.device,i={data:new Float32Array(t*12),count:0,capacity:t},a={data:new Float32Array(n*12),count:0,capacity:n},o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,s=r.createBuffer({label:`app-decals`,size:i.data.byteLength,usage:o}),c=r.createBuffer({label:`app-streaks`,size:a.data.byteLength,usage:o}),l=r.createBindGroupLayout({label:`app-fx`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),u=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:s}}]}),d=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:c}}]}),f={color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}},p=r.createShaderModule({label:`app-decals`,code:i4}),m=r.createRenderPipeline({label:`app-decals`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l,e.layouts.depth]}),vertex:{module:p,entryPoint:`vs`},fragment:{module:p,entryPoint:`fs`,targets:[{format:e.formats.gbuffer[0],blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}},{format:e.formats.emissive,blend:f}]},primitive:{cullMode:`front`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`always`}}),h=r.createShaderModule({label:`app-streaks`,code:a4}),g=r.createRenderPipeline({label:`app-streaks`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l]}),vertex:{module:h,entryPoint:`vs`},fragment:{module:h,entryPoint:`fs`,targets:[{format:e.formats.hdr,blend:f}]},primitive:{cullMode:`none`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`greater-equal`}}),_=e.addHooks({decals(e,t){let n=Math.min(i.count,i.capacity);n!==0&&(r.queue.writeBuffer(s,0,i.data,0,n*12),e.setPipeline(m),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,u),e.setBindGroup(2,t.depthBindGroup),e.draw(36,n))},forward(e,t){let n=Math.min(a.count,a.capacity);n!==0&&(r.queue.writeBuffer(c,0,a.data,0,n*12),e.setPipeline(g),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,d),e.draw(6,n))}});return{decals:i,streaks:a,dispose(){_(),s.destroy(),c.destroy()}}}var s4={move:K.Move,attackMove:K.AttackMove,stop:K.Stop,hold:K.Hold,patrol:K.Patrol},c4=e=>e===`move`||e===`attackMove`||e===`patrol`;function l4(e,t,n,r,i,a=-1){return e===`stop`?{type:K.Stop,units:t}:e===`hold`?{type:K.Hold,units:t,queue:i}:e===`move`&&a>=0?{type:K.AttackTarget,units:t,target:a,queue:i}:{type:s4[e],units:t,x:n,z:r,queue:i}}var u4=(()=>{let e=[[bi.Idle,wh.Idle],[bi.Moving,wh.Moving],[bi.Windup,wh.Windup],[bi.Backswing,wh.Backswing],[bi.Aiming,wh.Aiming],[bi.Dead,wh.Dead]],t=new Uint8Array(16).fill(wh.Idle);for(let[n,r]of e)t[n]=r;return t})(),d4=e=>e===bi.Windup||e===bi.Backswing||e===bi.Aiming,f4=class{acc=0;alpha=0;step;maxSteps;constructor(e=n,t=5){this.step=e,this.maxSteps=t}advance(e){if(!(e>0))return this.alpha=this.acc/this.step,0;this.acc+=e;let t=Math.floor(this.acc/this.step+1e-9);return t>this.maxSteps?(t=this.maxSteps,this.acc=0):(this.acc-=t*this.step,this.acc<0&&(this.acc=0)),this.alpha=this.acc/this.step,t}reset(){this.acc=0,this.alpha=0}};function p4(e,t,n,r,i){let a=e+(n-e)*i,o=t+(r-t)*i;return a*a+o*o<1e-4?Math.atan2(n,r):Math.atan2(a,o)}var m4=6,h4=1.2,g4=.12,_4=1.8,v4=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,y4=class{renderer;game;cam;poser;batch;lights;fx;art;overlay=null;groundMarkers=!0;animMs=0;posed=0;drawn=0;inp=Th();ringOwn=new Float32Array(3);ringEnemy=new Float32Array(3);markerColor=new Float32Array([.62,.86,.42,1,.1,.07,.1,.75,.62]);muz=new Float64Array(8);scr=new Float32Array(3);pt=new Float32Array(3);camInput;frame;dirtyReset=!1;ringRadius;constructor(e,t,n,r){this.renderer=e,this.game=t,this.cam=n,this.art=r;let i=e.addModel(r.asset);if(this.batch=e.createBatch(i,t.maxUnits),this.lights=e.createPointLights(256),this.fx=o4(e,t.maxUnits+t.markers.capacity+1,t.tracers.capacity*3),this.poser=new e4(t.maxUnits,(e,n)=>t.groundY(e,n)),this.poser.boneCount!==i.boneCount)throw Error(`unit model has ${i.boneCount} bones, the animator drives ${this.poser.boneCount}`);for(let e=0;e<3;e++)this.ringOwn[e]=v4(v2.own[e]),this.ringEnemy[e]=v4(v2.enemy[e]);this.ringRadius=v2.radiusScale,this.camInput={eye:n.eye,target:n.target,fovY:n.fovY,near:n.near},this.frame={camera:this.camInput,lighting:null,time:0,batches:[this.batch],lights:this.lights,cut:!1};for(let e=0;e<t.maxUnits;e++)this.hide(e)}restart(){let e=this.game;this.poser=new e4(e.maxUnits,(t,n)=>e.groundY(t,n));for(let t=0;t<e.maxUnits;t++)this.hide(t);this.batch.count=0,this.fx.decals.count=0,this.fx.streaks.count=0,this.lights.count=0}hide(e){let t=this.batch.transforms,n=e*16;t[n+12]=0,t[n+13]=-1e5,t[n+14]=0}update(e,t,n,i,a){let o=performance.now(),s=this.game,c=s.view,l=this.cam,u=this.poser,d=this.inp,f=this.batch,p=f.transforms,m=f.teamColors,h=f.params,g=f.bones,_=u.paletteFloats,v=c.slotEnd,y=l.eye,b=this.fx.decals,x=b.data,S=this.overlay,C=s.sim.unitDefs,w=s.hovered,T=this.ringRadius,E=+(s.selectedCount===1),D=this.pt,O=this.scr,k=0,A=0,j=0,M=0;f.count=v,u.beginFrame();for(let o=0;o<v;o++){let f=s.vis[o];if(f===fs.None){this.hide(o);continue}let v=o*4,N,P,F,I=0;if(f===fs.Alive)N=c.prevX[o]+(c.x[o]-c.prevX[o])*t,P=c.prevZ[o]+(c.z[o]-c.prevZ[o])*t,F=p4(c.prevDirX[o],c.prevDirZ[o],c.dirX[o],c.dirZ[o],t);else{let e=n-s.deathTime[o];if(e>7.2){s.release(o),this.hide(o);continue}I=e>m4?(e-m4)/h4:0,N=s.deathX[o],P=s.deathZ[o],F=s.deathYaw[o]}if(s.fresh[o]?(s.fresh[o]=0,u.spawn(o,s.animSeed(o),N,P,F,g,o*_),h[v+3]=1,this.dirtyReset=!0):h[v+3]=0,d.x=N,d.z=P,d.yaw=F,d.hasAim=!1,d.hasLook=!1,f===fs.Alive){let e=c.state[o];d.state=u4[e],d.vx=c.velX[o],d.vz=c.velZ[o];let n=c.target[o];if(n>=0&&s.vis[n]===fs.Alive){let r=c.prevX[n]+(c.x[n]-c.prevX[n])*t,i=c.prevZ[n]+(c.z[n]-c.prevZ[n])*t,a=s.groundY(r,i)+ps;d4(e)?(d.hasAim=!0,d.aimX=r,d.aimY=a,d.aimZ=i):(d.hasLook=!0,d.lookX=r,d.lookY=a+.4,d.lookZ=i)}}else d.state=wh.Dead,d.vx=0,d.vz=0;d.shot=s.shot[o]===1,s.shot[o]=0,d.hit=s.hit[o]===1,s.hit[o]=0,d.hitDirX=s.hitDirX[o],d.hitDirZ=s.hitDirZ[o],d.hitStrength=1;let L=N-y[0],R=P-y[2],z=Math.sqrt(L*L+R*R+y[1]*y[1]);d.lod=u.lodForDistance(z),u.update(o,d,e,g,o*_)&&j++,M++;let B=o*16;p[B]=1,p[B+5]=1,p[B+10]=1,p[B+15]=1,u.origin(o,f===fs.Corpse,p,B+12);let ee=s.visTeam[o],te=r[ee]??r[0];m[v]=te[0],m[v+1]=te[1],m[v+2]=te[2];let ne=s.hitTime[o],re=ne>=0&&f===fs.Alive?1-(n-ne)/g4:0,ie=s.selected[o]===1,V=o===w;if(h[v]=re>0?re>1?1:re:0,h[v+1]=+!!ie,h[v+2]=I,f!==fs.Alive)continue;let ae=p[B+13];if(s.rx[o]=N,s.ry[o]=ae,s.rz[o]=P,(ie||V)&&k<b.capacity){let e=k++*12,t=ee===0?this.ringOwn:this.ringEnemy,r=ie?(n-s.selTime[o])/v2.popSeconds:1;x[e]=N,x[e+1]=ae,x[e+2]=P,x[e+3]=T*C[c.kind[o]].radius,x[e+4]=t[0],x[e+5]=t[1],x[e+6]=t[2],x[e+7]=ie?t4.Selected:t4.Hover,x[e+8]=Math.sin(F),x[e+9]=Math.cos(F),x[e+10]=r>=0&&r<1?v2.popScale+(1-v2.popScale)*(1-(1-r)*(1-r)):1,x[e+11]=ie?v2.alpha:v2.hoverAlpha}S&&A<S.x.length&&(D[0]=N,D[1]=ae+_4+.12,D[2]=P,l.project(D,i,a,O)&&O[0]>-40&&O[0]<i+40&&O[1]>-20&&O[1]<a+40&&(S.x[A]=O[0],S.y[A]=O[1],S.health[A]=c.hp[o]/C[c.kind[o]].hp,S.team[A]=ee,S.flags[A]=(ie?E:0)|(V?2:0),S.dist[A]=z,A++))}S&&(S.count=A),this.posed=j,this.drawn=M;let N=s.markers;if(N.prune(n),this.groundMarkers)for(let e=0;e<N.count&&k<b.capacity;e++){let t=k++*12,r=N.kind[e]===ss.Attack?3:N.kind[e]===ss.Patrol?6:0;x[t]=N.x[e],x[t+1]=N.y[e],x[t+2]=N.z[e],x[t+3]=1.15,x[t+4]=this.markerColor[r],x[t+5]=this.markerColor[r+1],x[t+6]=this.markerColor[r+2],x[t+7]=t4.Marker,x[t+8]=0,x[t+9]=1,x[t+10]=N.progress(e,n),x[t+11]=1}b.count=k;let P=s.tracers,F=this.muz;for(let e=0;e<P.count;e++)P.started[e]||(u.muzzle(P.shooter[e],F),P.start(e,F[0],F[1],F[2]));let I=this.fx.streaks,L=this.lights;I.count=0,L.count=0,P.emit(n,I,L),this.animMs=performance.now()-o}poseHash(){let e=new Uint32Array(this.batch.bones.buffer,this.batch.bones.byteOffset,this.batch.count*this.poser.paletteFloats),t=new Uint32Array(this.batch.transforms.buffer,this.batch.transforms.byteOffset,this.batch.count*16),n=0x811c9dc5;for(let t=0;t<e.length;t++)n=Math.imul(n^e[t],16777619);for(let e=0;e<t.length;e++)n=Math.imul(n^t[e],16777619);return n>>>0}hold(){if(!this.dirtyReset)return;let e=this.batch.params;for(let t=0;t<this.batch.count;t++)e[t*4+3]=0;this.dirtyReset=!1}draw(e,t,n){let r=this.camInput,i=this.frame;r.fovY=this.cam.fovY,r.near=this.cam.near,i.lighting=e,i.time=t,i.cut=n,this.renderer.render(i)}},b4=class{box={active:!1,x0:0,y0:0,x1:0,y1:0};mouseX=-1;mouseY=-1;armed=null;terrain=void 0;anchor=new Float32Array(3);keys=new Set;panDrag=!1;leftDown=!1;lastGroupKey=-1;lastGroupTime=0;lastClickTime=0;lastClickX=0;lastClickY=0;cleanup=[];canvas;cam;h;constructor(e,t,n){this.canvas=e,this.cam=t,this.h=n;let r=(e,t,n,r)=>{e.addEventListener(t,n,r),this.cleanup.push(()=>e.removeEventListener(t,n,r))};r(e,`contextmenu`,e=>e.preventDefault()),r(e,`pointerdown`,e=>this.pointerDown(e)),r(window,`pointermove`,e=>this.pointerMove(e)),r(window,`pointerup`,e=>this.pointerUp(e)),r(e,`pointerleave`,()=>{!this.leftDown&&!this.panDrag&&(this.mouseX=-1,this.mouseY=-1)}),r(e,`wheel`,e=>this.wheel(e),{passive:!1}),r(window,`keydown`,e=>this.keyDown(e)),r(window,`keyup`,e=>this.keys.delete(e.code)),r(window,`blur`,()=>{this.keys.clear(),this.box.active=!1,this.leftDown=!1,this.panDrag=!1})}dispose(){for(let e of this.cleanup)e();this.cleanup.length=0}pos(e){let t=this.canvas.getBoundingClientRect();return[(e.clientX-t.left)*(this.canvas.width/t.width),(e.clientY-t.top)*(this.canvas.height/t.height)]}pointerDown(e){let[t,n]=this.pos(e);this.mouseX=t,this.mouseY=n;try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(e.button===0){if(this.armed){this.h.order(this.armed,t,n,e.shiftKey),e.shiftKey||(this.armed=null);return}this.leftDown=!0,this.box.active=!0,this.box.x0=this.box.x1=t,this.box.y0=this.box.y1=n}else if(e.button===2){if(this.armed){this.armed=null;return}this.h.order(`move`,t,n,e.shiftKey)}else e.button===1&&(this.panDrag=!0,e.preventDefault())}pointerMove(e){let[t,n]=this.pos(e);if(this.panDrag){let e=2*this.cam.dist*Math.tan(this.cam.fovY*.5)/this.canvas.height;this.cam.pan(-(t-this.mouseX)*e,(n-this.mouseY)*e*1.35)}this.mouseX=t,this.mouseY=n,this.leftDown&&(this.box.x1=t,this.box.y1=n)}pointerUp(e){if(e.button===1){this.panDrag=!1;return}if(e.button!==0||!this.leftDown)return;this.leftDown=!1,this.box.active=!1;let t=this.box,n=Math.abs(t.x1-t.x0)<5&&Math.abs(t.y1-t.y0)<5,r=performance.now();n&&r-this.lastClickTime<280&&Math.hypot(t.x1-this.lastClickX,t.y1-this.lastClickY)<8&&this.h.selectAllOfType?this.h.selectAllOfType(t.x1,t.y1):this.h.select(Math.min(t.x0,t.x1),Math.min(t.y0,t.y1),Math.max(t.x0,t.x1),Math.max(t.y0,t.y1),n,e.shiftKey),n&&(this.lastClickTime=r,this.lastClickX=t.x1,this.lastClickY=t.y1)}wheel(e){e.preventDefault();let[t,n]=this.pos(e),r=Math.exp(Math.sign(e.deltaY)*Math.min(Math.abs(e.deltaY),240)*.0016),i=this.anchor;r<1&&this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,i,this.terrain)?this.cam.zoomBy(r,i):this.cam.zoomBy(r)}keyDown(e){if(e.repeat)return;this.keys.add(e.code);let t=this.mouseX,n=this.mouseY;switch(e.code){case`KeyA`:this.armed=`attackMove`;break;case`KeyP`:this.armed=`patrol`;break;case`KeyS`:this.armed=null,this.h.order(`stop`,t,n,e.shiftKey);break;case`KeyH`:this.armed=null,this.h.order(`hold`,t,n,e.shiftKey);break;case`Escape`:this.armed=null;break;case`F1`:this.cam.setPreset(`command`),e.preventDefault();break;case`F2`:this.cam.setPreset(`tactical`),e.preventDefault();break;case`F3`:this.cam.setPreset(`macro`),e.preventDefault();break;default:if(e.code.startsWith(`Digit`)){let t=+e.code.slice(5),n=performance.now(),r=!e.ctrlKey&&this.lastGroupKey===t&&n-this.lastGroupTime<320;this.h.group(t,e.ctrlKey,r),this.lastGroupKey=t,this.lastGroupTime=n,e.ctrlKey&&e.preventDefault()}}}update(e,t=!0){let n=0,r=0;if(this.keys.has(`ArrowLeft`)&&--n,this.keys.has(`ArrowRight`)&&(n+=1),this.keys.has(`ArrowUp`)&&(r+=1),this.keys.has(`ArrowDown`)&&--r,t&&!this.panDrag&&this.mouseX>=0&&document.hasFocus()){let e=this.canvas.width,t=this.canvas.height;this.mouseX<=6?--n:this.mouseX>=e-6&&(n+=1),this.mouseY<=6?r+=1:this.mouseY>=t-6&&--r}if(n||r){let t=this.cam.dist*1.15,i=Math.hypot(n,r);this.cam.pan(n/i*t*e,r/i*t*e)}this.keys.has(`KeyQ`)&&(this.cam.goalYaw-=1.6*e),this.keys.has(`KeyE`)&&(this.cam.goalYaw+=1.6*e)}};function x4(e){return{count:0,slot:new Int32Array(e),fx:new Float32Array(e),fy:new Float32Array(e),hx:new Float32Array(e),hy:new Float32Array(e),r:new Float32Array(e),depth:new Float32Array(e)}}function S4(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-9?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+o*l-e,d=r+s*l-t;return u*u+d*d}function C4(e,t,n,r,i,a,o,s){let c=0,l=1,u=n-e,d=r-t;for(let n=0;n<4;n++){let r=n===0?-u:n===1?u:n===2?-d:d,f=n===0?e-i:n===1?o-e:n===2?t-a:s-t;if(r===0){if(f<0)return!1;continue}let p=f/r;if(r<0){if(p>l)return!1;p>c&&(c=p)}else{if(p<c)return!1;p<l&&(l=p)}}return!0}function w4(e,t,n,r=4){let i=-1,a=1/0;for(let o=0;o<e.count;o++){let s=e.r[o]+r;S4(t,n,e.fx[o],e.fy[o],e.hx[o],e.hy[o])>s*s||e.depth[o]<a&&(a=e.depth[o],i=o)}return i}function T4(e,t,n,r,i,a){if(t>r){let e=t;t=r,r=e}if(n>i){let e=n;n=i,i=e}let o=0;for(let s=0;s<e.count&&o<a.length;s++){let c=e.fx[s]+(e.hx[s]-e.fx[s])*.66,l=e.fy[s]+(e.hy[s]-e.fy[s])*.66,u=e.r[s]*.6;C4(e.fx[s],e.fy[s],c,l,t-u,n-u,r+u,i+u)&&(a[o++]=s)}return o}function E4(e,t,n,r){let i=0;for(let a=0;a<e.count&&i<r.length;a++)e.fx[a]>=0&&e.fx[a]<=t&&e.hy[a]<=n&&e.fy[a]>=0&&(r[i++]=a);return i}var e3=class{input;onOrder=null;hoverKind=`none`;canvas;cam;game;own;foes;hits;p=new Float32Array(3);s0=new Float32Array(3);s1=new Float32Array(3);ground=new Float32Array(3);constructor(e,t,n){this.canvas=e,this.cam=t,this.game=n,this.own=x4(n.maxUnits),this.foes=x4(n.maxUnits),this.hits=new Int32Array(n.maxUnits),this.input=new b4(e,t,{select:(e,t,n,r,i,a)=>this.select(e,t,n,r,i,a),order:(e,t,n,r)=>this.order(e,t,n,r),group:(e,t,n)=>this.group(e,t,n),selectAllOfType:(e,t)=>this.selectAll(e,t)}),this.input.terrain=n.hf}dispose(){this.input.dispose()}project(e,t){let n=this.game,r=this.cam,i=this.canvas.width,a=this.canvas.height,o=this.p,s=this.s0,c=this.s1,l=n.view.slotEnd,u=0;for(let d=0;d<l;d++)n.vis[d]===fs.Alive&&n.visTeam[d]===0===t&&(o[0]=n.rx[d],o[1]=n.ry[d],o[2]=n.rz[d],r.project(o,i,a,s)&&(o[1]+=_4,r.project(o,i,a,c)&&(e.slot[u]=d,e.fx[u]=s[0],e.fy[u]=s[1],e.hx[u]=c[0],e.hy[u]=c[1],e.depth[u]=s[2],e.r[u]=r.pixelsFor(.42,o,a),u++)));e.count=u}hover(e){let t=this.game,n=this.input;if(t.hovered=-1,this.hoverKind=`none`,e||n.mouseX<0||n.box.active&&(Math.abs(n.box.x1-n.box.x0)>4||Math.abs(n.box.y1-n.box.y0)>4))return;this.project(this.foes,!1);let r=w4(this.foes,n.mouseX,n.mouseY,6);r>=0?(t.hovered=this.foes.slot[r],this.hoverKind=`enemy`):(this.project(this.own,!0),(r=w4(this.own,n.mouseX,n.mouseY,6))>=0&&(t.hovered=this.own.slot[r],this.hoverKind=`own`))}select(e,t,n,r,i,a){let o=this.game,s=this.own;if(this.project(s,!0),i){let n=w4(s,e,t,6);if(n<0){a||o.clearSelection();return}let r=s.slot[n];a?o.setSelected(r,o.selected[r]===0):(o.clearSelection(),o.setSelected(r,!0));return}let c=T4(s,e,t,n,r,this.hits);if(c===0)a||o.clearSelection();else{a||o.clearSelection();for(let e=0;e<c;e++)o.setSelected(s.slot[this.hits[e]],!0)}}selectAll(e,t){let n=this.game,r=this.own;if(this.project(r,!0),w4(r,e,t,6)<0){n.clearSelection();return}let i=E4(r,this.canvas.width,this.canvas.height,this.hits);n.clearSelection();for(let e=0;e<i;e++)n.setSelected(r.slot[this.hits[e]],!0)}order(e,t,n,r){let i=this.game;if(i.selectedCount===0)return;if(!c4(e)){i.issue(l4(e,i.selectionIds(),0,0,r)),this.onOrder?.(e,-1,t,n);return}let a=-1;if(e===`move`){this.project(this.foes,!1);let e=w4(this.foes,t,n,6);e>=0&&(a=this.foes.slot[e])}let o=this.ground;if(a>=0)o[0]=i.rx[a],o[1]=i.ry[a],o[2]=i.rz[a];else if(!this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,o,i.hf))return;this.orderAt(e,o[0],o[2],r,a,t,n)}orderAt(e,t,n,r,i=-1,a=NaN,o=NaN){let s=this.game;if(s.selectedCount===0)return;let c=s.selectionIds();if(c.length===0)return;s.issue(l4(e,c,t,n,r,i>=0?s.visId[i]:-1));let l=i>=0||e===`attackMove`?ss.Attack:e===`patrol`?ss.Patrol:ss.Move;s.markers.add(t,s.groundY(t,n),n,l,s.renderT),this.onOrder?.(e,l,a,o)}command(e){let t=this.input;c4(e)?t.armed=e:(t.armed=null,this.order(e,t.mouseX,t.mouseY,!1))}group(e,t,n){let r=this.game;t?r.assignGroup(e):r.recallGroup(e)&&n&&r.selectionCentre(this.p)&&this.cam.lookAt(this.p[0],this.p[2])}},t3=.5523;function n3(e,t=1,n=1,r=0,i=0){let a=new Path2D,o=0,s=e.length;for(;o<s;)switch(e[o]){case 0:a.moveTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 1:a.lineTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 2:a.quadraticCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i),o+=5;break;case 3:a.bezierCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i,e[o+5]*t+r,e[o+6]*n+i),o+=7;break;default:a.closePath(),o+=1}return a}function r3(e,t,n,r,i,a,o){let s=0,c=e.length;for(;s<c;){let c=e[s],l=c===0||c===1?1:c===2?2:c===3?3:0;for(let c=0;c<l;c++){let l=e[s+1+c*2],u=e[s+2+c*2];e[s+1+c*2]=t*l+r*u+a,e[s+2+c*2]=n*l+i*u+o}s+=1+l*2}return e}var i3=class{d=[];k;constructor(e=t3){this.k=e}poly(e,t=!1){let n=e.length/3;if(n<3)return this;let r=0;for(let t=0;t<n;t++){let i=(t+1)%n;r+=e[t*3]*e[i*3+1]-e[i*3]*e[t*3+1]}let i=r>0!==t,a=this.d,o=this.k;for(let t=0;t<n;t++){let r=i?n-1-t:t,s=i?(r+1)%n:(r+n-1)%n,c=i?(r+n-1)%n:(r+1)%n,l=e[r*3],u=e[r*3+1],d=e[r*3+2];if(d>0){let n=e[s*3]-l,r=e[s*3+1]-u,i=e[c*3]-l,f=e[c*3+1]-u,p=Math.hypot(n,r),m=Math.hypot(i,f),h=e[s*3+2]>0?p*.5:p,g=e[c*3+2]>0?m*.5:m;d=Math.min(d,h,g),n/=p,r/=p,i/=m,f/=m;let _=l+n*d,v=u+r*d,y=l+i*d,b=u+f*d;a.push(t===0?0:1,_,v),a.push(3,_+(l-_)*o,v+(u-v)*o,y+(l-y)*o,b+(u-b)*o,y,b)}else a.push(t===0?0:1,l,u)}return a.push(4),this}rect(e,t,n,r,i=0,a=!1){return this.poly([e,t,i,n,t,i,n,r,i,e,r,i],a)}ellipse(e,t,n,r,i=!1,a=t3){let o=this.d,s=i?-1:1;return o.push(0,e,t+r),o.push(3,e+s*n*a,t+r,e+s*n,t+r*a,e+s*n,t),o.push(3,e+s*n,t-r*a,e+s*n*a,t-r,e,t-r),o.push(3,e-s*n*a,t-r,e-s*n,t-r*a,e-s*n,t),o.push(3,e-s*n,t+r*a,e-s*n*a,t+r,e,t+r),o.push(4),this}},a3=16,o3=3.2,s3=class{subs=[];cur=null;x=0;y=0;w=1;k;constructor(e=t3){this.k=e}m(e,t,n=1){return this.cur={pts:[e,t,n],closed:!1,cap0:0,cap1:0},this.subs.push(this.cur),this.x=e,this.y=t,this.w=n,this}l(e,t,n=this.w){return this.cur.pts.push(e,t,n),this.x=e,this.y=t,this.w=n,this}c(e,t,n,r,i,a,o=this.w){let s=this.cur.pts,c=this.x,l=this.y,u=this.w;for(let d=1;d<=a3;d++){let f=d/a3,p=1-f,m=p*p*p,h=3*p*p*f,g=3*p*f*f,_=f*f*f;s.push(m*c+h*e+g*n+_*i,m*l+h*t+g*r+_*a,u+(o-u)*f)}return this.x=i,this.y=a,this.w=o,this}a(e,t,n,r,i=this.w,a=this.k){let o=this.x,s=this.y;return this.c(o+(e-o)*a,s+(t-s)*a,n+(e-n)*a,r+(t-r)*a,n,r,i)}ap(e,t,n,r,i,a,o,s,c=!1,l=this.w,u=this.k){let d=e+(n-e)*u,f=t+(r-t)*u,p=i+(n-i)*u,m=a+(r-a)*u,h=this.w;for(let n=0;n<=a3;n++){let r=n/a3,u=o+(s-o)*r,g=1-u,_=g*g*g,v=3*g*g*u,y=3*g*u*u,b=u*u*u,x=_*e+v*d+y*p+b*i,S=_*t+v*f+y*m+b*a;n===0?c&&this.m(x,S,l):(this.cur.pts.push(x,S,c?l:h+(l-h)*r),this.x=x,this.y=S)}return this.w=l,this}z(){return this.cur.closed=!0,this}caps(e,t){return this.cur.cap0=e,this.cur.cap1=t,this}map(e){for(let t of this.subs)for(let n=0;n<t.pts.length;n+=3){let r=e(t.pts[n],t.pts[n+1]);t.pts[n]=r[0],t.pts[n+1]=r[1]}return this}expand(e,t){for(let n of this.subs)c3(n,e,t);return t}};function c3(e,t,n){let r=e.pts,i=[];for(let e=0;e<r.length;e+=3){let t=i.length;t&&Math.abs(i[t-3]-r[e])<1e-4&&Math.abs(i[t-2]-r[e+1])<1e-4||i.push(r[e],r[e+1],r[e+2])}let a=i.length/3;if(e.closed&&a>2&&Math.abs(i[0]-i[a*3-3])<1e-4&&Math.abs(i[1]-i[a*3-2])<1e-4&&(i.length-=3,a--),a<2)return;let o=[],s=[],c=(e,t)=>{let n=i[t*3]-i[e*3],r=i[t*3+1]-i[e*3+1],a=Math.hypot(n,r)||1;return[n/a,r/a]};for(let n=0;n<a;n++){let r=i[n*3],l=i[n*3+1],u=t*i[n*3+2],d=n===0,f=n===a-1;if(!e.closed&&(d||f)){let[t,n]=d?c(0,1):c(a-2,a-1),i=-n,f=t,p=d?e.cap0:e.cap1,m=0,h=0;p===1&&Math.abs(n)>.05?(m=-(f*u)/n,h=f*u/n):p===2&&Math.abs(t)>.05&&(m=-(i*u)/t,h=i*u/t),o.push(r+i*u+t*m,l+f*u+n*m),s.push(r-i*u+t*h,l-f*u+n*h);continue}let[p,m]=c((n+a-1)%a,n),[h,g]=c(n,(n+1)%a),_=-m,v=p,y=-g,b=h,x=_+y,S=v+b,C=x*x+S*S;if(C<1e-5)o.push(r+y*u,l+b*u),s.push(r-y*u,l-b*u);else if(2/Math.sqrt(C)<=o3){let e=2*u/C;o.push(r+x*e,l+S*e),s.push(r-x*e,l-S*e)}else{let e=o3*u/Math.sqrt(C);p*g-m*h>0?(o.push(r+x*e,l+S*e),s.push(r-_*u,l-v*u,r-y*u,l-b*u)):(o.push(r+_*u,l+v*u,r+y*u,l+b*u),s.push(r-x*e,l-S*e))}}if(e.closed){n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);n.push(4),n.push(0,s[s.length-2],s[s.length-1]);for(let e=s.length-4;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}else{n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);for(let e=s.length-2;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}}function l3(e,t){let n=t.size/1e3;return t.hint===!1||t.size>28?n:Math.max(1,Math.round(e.cap*n))/e.cap}function u3(e,t,n,r,i){let a=i.tracking??0,o=i.kerning!==!1,s=0,c=0;for(let i=0;i<r;i++){let l=t===null?n[i]:t.charCodeAt(i),u=e.glyphs.get(l)??e.missing;o&&c&&(s+=e.kern.get(c<<16|l)??0),s+=u.adv,i<r-1&&(s+=a),c=l}return s}function d3(e,t,n){return u3(e,t,null,t.length,n)*l3(e,n)}function f3(e,t,n,r,i,a,o,s){let c=l3(t,s),l=u3(t,n,r,i,s)*c;if(i===0)return 0;let u=s.hint!==!1&&s.size<=28;s.align===`center`?a-=l*.5:s.align===`right`&&(a-=l),s.baseline===`middle`?o+=t.cap*c*.5:s.baseline===`top`&&(o+=t.cap*c),u&&(a=Math.round(a),o=Math.round(o));let d=s.tracking??0,f=s.kerning!==!1,p=t.glyphs,m=t.kern,h=t.missing,g=s.stroke&&s.strokeWidth?2:1;e.save(),e.translate(a,o),e.scale(c,-c);for(let t=0;t<g;t++){let a=g===2&&t===0;if(a)e.strokeStyle=s.stroke,e.lineWidth=s.strokeWidth*2/c,e.lineJoin=`round`;else{if(s.fill===null)break;s.fill!==void 0&&(e.fillStyle=s.fill),s.glow&&(e.shadowColor=s.glow,e.shadowBlur=s.glowBlur??8)}let o=0,l=0,u=0;for(let t=0;t<i;t++){let i=n===null?r[t]:n.charCodeAt(t),s=p.get(i)??h;f&&u&&(o+=m.get(u<<16|i)??0),s.d.length&&(s.p===null&&(s.p=n3(s.d)),o!==l&&(e.translate(o-l,0),l=o),a?e.stroke(s.p):e.fill(s.p)),o+=s.adv+d,u=i}t===0&&g===2&&e.translate(-l,0)}return e.restore(),l}function p3(e,t,n,r,i,a){return f3(e,t,n,null,n.length,r,i,a)}var m3=class{codes;len=0;constructor(e=48){this.codes=new Uint16Array(e)}clear(){return this.len=0,this}ch(e){return this.len<this.codes.length&&(this.codes[this.len++]=e),this}str(e){for(let t=0;t<e.length;t++)this.ch(e.charCodeAt(t));return this}int(e,t=1,n=0){e=Math.max(0,Math.floor(e+1e-6));let r=1;for(let t=e;t>=10;t=Math.floor(t/10))r++;r<t&&(r=t);let i=this.len,a=n?Math.floor((r-1)/3):0,o=r+a;if(i+o>this.codes.length)return this;let s=i+o-1;for(let t=0;t<r;t++)n&&t>0&&t%3==0&&(this.codes[s--]=n),this.codes[s--]=48+e%10,e=Math.floor(e/10);return this.len=i+o,this}fixed(e,t){let n=1;for(let e=0;e<t;e++)n*=10;let r=Math.max(0,Math.round(e*n));return this.int(Math.floor(r/n)),t>0&&(this.ch(46),this.int(r%n,t)),this}clock(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?this.int(n).ch(58).int(r,2):this.int(r,2),this.ch(58).int(i,2)}toString(){return String.fromCharCode(...this.codes.subarray(0,this.len))}};function h3(e,t,n){return u3(e,null,t.codes,t.len,n)*l3(e,n)}function g3(e,t,n,r,i,a){return f3(e,t,null,n.codes,n.len,r,i,a)}function _3(e,t,n,r){let i=[];for(let a of t.split(`
`)){let t=``;for(let o of a.split(` `)){let a=t?t+` `+o:o;t&&d3(e,a,n)>r?(i.push(t),t=o):t=a}i.push(t)}return i}function v3(e,t,n,r,i){return{name:e,cap:t,xh:n,asc:r,desc:i,glyphs:new Map,kern:new Map,missing:{adv:500,d:[],p:null}}}function y3(e,t,n,r){for(let i=0;i<t.length;i++)for(let a=0;a<n.length;a++)e.kern.set(t.charCodeAt(i)<<16|n.charCodeAt(a),r)}var b3=700,x3=548,S3=.205,C3=-.205*b3*.36,w3=class{o=new i3(.6);put(e,t){let n=[];for(let t of e)n.push(t[0],t[1],t[2]??0);this.o.poly(n,t)}solid(...e){return this.put(e,!1),this}hole(...e){return this.put(e,!0),this}bar(e,t,n,r,i){return this.solid([e,t],[e+i,t],[n+i,r],[n,r])}box(e,t,n,r,i=0){return this.solid([e,t,i],[n,t,i],[n,r,i],[e,r,i])}},$=700,T3=510,E3=736,e6=-190,t6=10,n6=.61,r6=570;function i6(e,t){let n=v3(e,$,T3,E3,e6),r=t,i=r/2,a=i,o=T3-i,s=$-i,c=e6+i,l=s+t6,u=a-t6,d=o+t6,f=.8,p=r*1.24,m=(e,t,r,a,o)=>{let s=new s3(n6),c=new i3;o(s,c,r,r+t);let l=[];s.expand(i,l);for(let e=0;e<c.d.length;e++)l.push(c.d[e]);for(let i=0;i<e.length;i++)n.glyphs.set(e.charCodeAt(i),{adv:r+t+a,d:l,p:null})},h=(e,t,n,r=0)=>{let i=(r6-t)/2+r;m(e,t,i,r6-t-i,n)},g=(e,t,n,r,a,o=0,s=0,c=1,l=1,u=1)=>{let d=t,f=r;for(let e=0;e<4;e++){let e=f-d,c=a-n,l=Math.hypot(e,c),p=i*u*l/Math.abs(c);d=t-o*p,f=r-s*p}e.m(d,n,u).l(f,a).caps(c,l)},_=(e,t,n,r,i,a=1)=>{let o=(t+r)/2,s=(n+i)/2;e.m(o,i,a).a(r,i,r,s).a(r,n,o,n).a(t,n,t,s).a(t,i,o,i).z()},v=(e,t,n,r=p)=>e.rect(t-r/2,n,t+r/2,n+r);n.glyphs.set(32,{adv:248,d:[],p:null}),n.glyphs.set(160,{adv:248,d:[],p:null}),n.glyphs.set(8199,{adv:r6,d:[],p:null}),n.glyphs.set(8201,{adv:120,d:[],p:null}),m(`A`,604,16,16,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,0,i,$,-1,0),g(e,r,0,i,$,1,0);let a=196/$,o=n+52+(i-n-52)*a;e.m(o,196).l(n+r-o,196)}),m(`B`,492,74,40,(e,t,n,r)=>{let o=n+i,c=r-i,l=c-34,u=o+(l-o)*.44,d=o+(c-o)*.44;e.m(o,366).l(o,s).l(u,s).a(l,s,l,(s+366)/2).a(l,366,u,366).z(),e.m(o,a).l(o,366).l(d,366).a(c,366,c,(366+a)/2).a(c,a,d,a).z()}),m(`C`,520,46,28,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+10,c=(l+u)/2;e.ap(o,c,o,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.62)}),m(`D`,540,74,46,(e,t,n,r)=>{let o=n+i,c=r-i,l=o+(c-o)*.3;e.m(o,a).l(o,s).l(l,s).a(c,s,c,$/2).a(c,a,l,a).z()}),m(`E`,424,74,38,(e,t,n,r)=>{let o=n+i;e.m(r,s).l(o,s).l(o,a).l(r,a),e.m(o,358).l(r-36,358)}),m(`F`,408,74,28,(e,t,n,r)=>{let a=n+i;e.m(r,s).l(a,s).l(a,0),e.m(a,344).l(r-44,344)}),m(`G`,548,46,62,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+6,c=(l+u)/2;e.ap(o-6,c,o-6,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).a(o,u,o,212).l(o,322).l(s+30,322)}),m(`H`,524,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,$),e.m(o,0).l(o,$),e.m(a,358).l(o,358)}),m(`I`,r,78,78,(e,t,n)=>{e.m(n+i,0).l(n+i,$)}),m(`J`,336,6,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,$).l(o,206).a(o,u,s,u).ap(s,u,a,u,a,206,0,.6)}),m(`K`,524,74,14,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,$),g(e,a,262,r,$,0,1,0,1);let o=438/(r-60-a),s=a+142,c=262+142*o;g(e,s,c,r+6,0,0,1,0,1)}),m(`L`,396,74,22,(e,t,n,r)=>{e.m(n+i,$).l(n+i,a).l(r,a)}),m(`M`,684,74,74,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,0).l(a,$),e.m(o,0).l(o,$),g(e,n,$,s,130,-1,0),g(e,r,$,s,130,1,0)}),m(`N`,544,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,$),e.m(o,0).l(o,$),g(e,n,$,r,0,-1,1)}),m(`O`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),m(`P`,476,74,34,(e,t,n,r)=>{let a=n+i,o=r-i,c=a+(o-a)*.44;e.m(a,316).l(a,s).l(c,s).a(o,s,o,(s+316)/2).a(o,316,c,316).z(),e.m(a,0).l(a,316)}),m(`Q`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l),e.m((n+r)/2+44,196).l(r-2,-52)}),m(`R`,500,74,28,(e,t,n,r)=>{let a=n+i,o=r-i-22,c=a+(o-a)*.44;e.m(a,338).l(a,s).l(c,s).a(o,s,o,(s+338)/2).a(o,338,c,338).z(),e.m(a,0).l(a,338),g(e,c+26,338,r,0,0,1,0,1)}),m(`S`,484,40,42,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+10,d=o-14,f=(l+360)/2,p=(360+u)/2;e.ap(d,f,d,l,s,l,.36,1,!0).a(c,l,c,f).a(c,360,s,360).a(o,360,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.64)}),m(`T`,504,22,22,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,s).l(r,s),e.m(i,0).l(i,s)}),m(`U`,520,70,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,$).l(a,236).a(a,u,s,u).a(o,u,o,236).l(o,$)}),m(`V`,560,14,14,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,$,i,0,-1,0),g(e,r,$,i,0,1,0)}),m(`W`,836,16,16,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.272,o=r-(r-n)*.272;g(e,n,$,a,0,-1,0),g(e,i,$,a,0,0,0),g(e,i,$,o,0,0,0),g(e,r,$,o,0,1,0)}),m(`X`,540,18,18,(e,t,n,r)=>{g(e,n,$,r,0,-1,1),g(e,r,$,n,0,1,-1)}),m(`Y`,540,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,$,i,296,-1,0,1,0),g(e,r,$,i,296,1,0,1,0),e.m(i,0).l(i,316)}),m(`Z`,480,34,34,(e,t,n,r)=>{e.m(n+10,s).l(r,s),e.m(n,a).l(r+4,a),g(e,r,$,n,0,1,-1)}),m(`a`,416,42,66,(e,t,n,r)=>{let a=n+i,s=r-i,c=(n+r)/2;e.m(a+22,o-92).c(a+62,o-18,c-70,d,c+2,d).a(s,d,s,o-172).l(s,0),e.m(s,300,f).l(c-6,300,1).a(a,300,a,(300+u)/2).a(a,u,c-14,u).a(s,u,s,186,f)});let y=(e,t,n)=>{let r=(t+n)/2+6,i=(d+u)/2;e.m(t,o-150,f).a(t,d,r,d,1).a(n,d,n,i).a(n,u,r,u).a(t,u,t,150,f)},b=(e,t,n)=>{let r=(t+n)/2-6,i=(d+u)/2;e.m(n,o-150,f).a(n,d,r,d,1).a(t,d,t,i).a(t,u,r,u).a(n,u,n,150,f)};m(`b`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,E3),y(e,a,o)}),m(`c`,410,44,24,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+8,c=(d+u)/2;e.ap(o,c,o,d,s,d,.4,1,!0).a(a,d,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.6)}),m(`d`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,0).l(o,E3),b(e,a,o)}),m(`e`,444,44,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=(d+u)/2;e.m(a,268).l(o,268).a(o,d,s,d).a(a,d,a,c).a(a,u,s+4,u).ap(s+4,u,o,u,o,c-20,0,.6)}),m(`f`,296,22,4,(e,t,n,r)=>{let a=n+86+i,s=E3-i;e.m(r,s).l(a+122,s).a(a,s,a,s-136).l(a,0),e.m(n,o).l(r-24,o)}),m(`g`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,T3).l(o,c+138).a(o,c-t6,s,c-t6).ap(s,c-t6,a,c-t6,a,c+138,0,.58),b(e,a,o)});let x=(e,t,n)=>{let r=(t+n)/2+8;e.m(t,o-156,f).a(t,d,r,d,1).a(n,d,n,o-166).l(n,0)};m(`h`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,E3),x(e,a,o)}),m(`i`,r,68,68,(e,t,n)=>{e.m(n+i,0).l(n+i,T3),v(t,n+i,602)}),m(`j`,196,-40,68,(e,t,n,r)=>{let a=r-i;e.m(a,T3).l(a,c+122).a(a,c,a-118,c).l(n,c),v(t,a,602)}),m(`k`,428,68,10,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,E3),g(e,a,196,r-8,T3,0,1,0,1);let o=314/(r-62-a),s=a+118,c=196+118*o;g(e,s,c,r+4,0,0,1,0,1)}),m(`l`,186,68,26,(e,t,n,r)=>{let o=n+i;e.m(o,E3).l(o,132).a(o,a,o+112,a).l(r,a)}),m(`m`,692,68,64,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2;e.m(a,0).l(a,T3),x(e,a,s),x(e,s,o)}),m(`n`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,T3),x(e,a,o)}),m(`o`,470,44,44,(e,t,n,r)=>{_(e,n+i,u,r-i,d)}),m(`p`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,e6).l(a,T3),y(e,a,o)}),m(`q`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,e6).l(o,T3),b(e,a,o)}),m(`r`,276,68,16,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,T3),e.m(a,o-156,f).a(a,o+4,r-36,o+4,1).l(r,o+4)}),m(`s`,384,36,36,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+6,l=o-10,f=(d+258)/2,p=(258+u)/2;e.ap(l,f,l,d,s,d,.3,1,!0).a(c,d,c,f).a(c,258,s,258).a(o,258,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.7)}),m(`t`,292,16,22,(e,t,n,r)=>{let s=n+84+i;e.m(s,660).l(s,136).a(s,a,s+112,a).l(r,a),e.m(n,o).l(r-12,o)}),m(`u`,432,64,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2-8;e.m(a,T3).l(a,166).a(a,u,s,u).a(o,u,o,156,f),e.m(o,0).l(o,T3)}),m(`v`,444,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,T3,i,0,-1,0),g(e,r,T3,i,0,1,0)}),m(`w`,680,14,14,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.268,o=r-(r-n)*.268;g(e,n,T3,a,0,-1,0),g(e,i,T3,a,0,0,0),g(e,i,T3,o,0,0,0),g(e,r,T3,o,0,1,0)}),m(`x`,424,16,16,(e,t,n,r)=>{g(e,n,T3,r,0,-1,1),g(e,r,T3,n,0,1,-1)}),m(`y`,444,12,12,(e,t,n,r)=>{let a=(n+r)/2,o=a-(r-i*1.1-a)*(190/T3);g(e,r,T3,o,e6,1,0),g(e,n,T3,a+4,6,-1,0,1,0)}),m(`z`,384,34,34,(e,t,n,r)=>{e.m(n+8,o).l(r,o),e.m(n,a).l(r+4,a),g(e,r,T3,n,0,1,-1)}),h(`0`,452,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),h(`1`,268,(e,t,n,r)=>{let a=r-i;e.m(a,0).l(a,$),g(e,n+24,532,r,$,0,1,0,1)},-34),h(`2`,436,(e,t,n,r)=>{let o=n+i,s=r-i,c=(n+r)/2;e.ap(o+4,500,o+4,l,c,l,.42,1,!0).a(s,l,s,506).c(s,372,o+170,196,o+18,0).caps(0,1),e.m(n,a).l(r,a)}),h(`3`,436,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=o-14;e.ap(a+12,520,a+12,l,s-4,l,.44,1,!0).a(c,l,c,(l+374)/2).a(c,374,s-28,374),e.m(s-28,374).a(o,374,o,(374+u)/2).a(o,u,s-4,u).ap(s-4,u,a,u,a,(374+u)/2-10,0,.6)}),h(`4`,476,(e,t,n,r)=>{let a=r-104-i;e.m(a,0).l(a,$),g(e,a+i,$,n,184-i,1,-1),e.m(n,184).l(r,184)}),h(`5`,436,(e,t,n,r)=>{let a=n+i,o=r-i,c=(n+r)/2;e.m(r-22,s).l(a+28,s).l(a+12,352),e.m(a+10,356).c(a+76,420,c-78,452,c-4,452).a(o,452,o,(452+u)/2).a(o,u,c-4,u).ap(c-4,u,a,u,a,(452+u)/2-10,0,.6)});let S=(e,t,n)=>{let r=t+i,a=n-i,o=(t+n)/2,s=(446+u)/2;e.ap(a-8,520,a-8,l,o+8,l,.42,1,!0).a(r,l,r,330).l(r,s).a(r,u,o,u).a(a,u,a,s).a(a,446,o,446).a(r,446,r,s-10,f)};h(`6`,448,(e,t,n,r)=>{S(e,n,r)}),h(`7`,432,(e,t,n,r)=>{e.m(n,s).l(r,s),g(e,r,$,(n+r)/2-76,0,1,0)}),h(`8`,452,(e,t,n,r)=>{let a=n+i,o=r-i;_(e,a+18,374,o-18,l),_(e,a,u,o,374)}),h(`9`,448,(e,t,n,r)=>{S(e,n,r),e.map((e,t)=>[n+r-e,$-t])}),m(`.`,p,62,62,(e,t,n)=>{v(t,n+p/2,0)});let C=(e,t)=>{e.m(t+10,p,1.22).l(t-36,-126,.9).caps(1,0)};m(`,`,p,62,62,(e,t,n)=>{C(e,n+p/2)}),m(`:`,p,70,70,(e,t,n)=>{v(t,n+p/2,0),v(t,n+p/2,T3-p-30)}),m(`;`,p,70,70,(e,t,n)=>{C(e,n+p/2),v(t,n+p/2,T3-p-30)}),m(`!`,p,82,82,(e,t,n)=>{let r=n+p/2;e.m(r,$).l(r,208),v(t,r,0)}),m(`?`,388,36,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.ap(a+4,520,a+4,l,s,l,.42,1,!0).a(o,l,o,528).c(o,424,s-6,420,s-6,300).l(s-6,212),v(t,s-6,0)}),m(`/`,330,14,14,(e,t,n,r)=>{g(e,r,740,n,-110,1,-1)}),m(`\\`,330,14,14,(e,t,n,r)=>{g(e,n,740,r,-110,-1,1)}),m(`|`,r,100,100,(e,t,n)=>{e.m(n+i,-150).l(n+i,760)}),m(`_`,460,0,0,(e,t,n,r)=>{e.m(n,-90).l(r,-90)}),h(`+`,420,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,330).l(r,330),e.m(i,120).l(i,540)}),h(`=`,420,(e,t,n,r)=>{e.m(n,422).l(r,422),e.m(n,238).l(r,238)}),h(`<`,400,(e,t,n,r)=>{e.m(r,566).l(n+i*1.5,330).l(r,94).caps(2,2)}),h(`>`,400,(e,t,n,r)=>{e.m(n,566).l(r-i*1.5,330).l(n,94).caps(2,2)}),h(`×`,380,(e,t,n,r)=>{e.m(n+30,490).l(r-30,170),e.m(r-30,490).l(n+30,170)}),m(`-`,268,50,50,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`–`,500,40,40,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`·`,p,90,90,(e,t,n)=>{v(t,n+p/2,268-p/2)}),m(`•`,p*1.5,80,80,(e,t,n)=>{v(t,n+p*.75,268-p*.75,p*1.5)}),m(`%`,720,40,40,(e,t,n,r)=>{let a=.86,o=i*a;_(e,n+o,384+o,n+236-o,s+t6-(i-o),a),_(e,r-236+o,u+(i-o),r-o,316-o,a),g(e,r-150,$,n+150,0,1,-1,1,1,a)}),m(`(`,236,56,22,(e,t,n,r)=>{let a=n+i;e.m(r-20,770).c(a-26,560,a-26,60,r-20,-150)}),m(`)`,236,22,56,(e,t,n,r)=>{let a=r-i;e.m(n+20,770).c(a+26,560,a+26,60,n+20,-150)}),m(`[`,220,78,26,(e,t,n,r)=>{let a=n+i;e.m(r,760-i).l(a,760-i).l(a,-150+i).l(r,-150+i)}),m(`]`,220,26,78,(e,t,n,r)=>{let a=r-i;e.m(n,760-i).l(a,760-i).l(a,-150+i).l(n,-150+i)}),m(`'`,r,64,64,(e,t,n)=>{e.m(n+i,710).l(n+i,484)}),m(`"`,r+170,64,64,(e,t,n,r)=>{e.m(n+i,710).l(n+i,484),e.m(r-i,710).l(r-i,484)}),m(`#`,580,30,30,(e,t,n,r)=>{let i=.9;g(e,n+220,$,n+130,0,0,0,1,1,i),g(e,r-130,$,r-220,0,0,0,1,1,i),e.m(n+26,470,i).l(r,470),e.m(n,230,i).l(r-26,230)}),m(`&`,612,40,14,(e,t,n,r)=>{let a=n+i,o=r-i-44,s=a+56,c=o-110,d=(s+c)/2;e.m(r-8,0).l(s+46,478).c(s+6,536,s,560,s,572).a(s,l,d,l).a(c,l,c,566).c(c,452,a,388,a,196).a(a,u,(a+o)/2-20,u).c((a+o)/2+110,u,o-6,150,o+6,340).caps(1,0)}),m(`*`,330,40,40,(e,t,n,r)=>{let i=(n+r)/2,a=.86;e.m(i,390,a).l(i,690),e.m(i-129.9,465,a).l(i+129.9,615),e.m(i-129.9,615,a).l(i+129.9,465)}),m(`@`,800,50,50,(e,t,n,r)=>{let a=.84,o=i*a,s=n+o,c=r-o,l=(n+r)/2,u=-120,d=l-150,f=l+110;_(e,d,110,f,450,a),e.m(f,480,a).l(f,170).a(f,100,f+80,100).a(c,100,c,288).a(c,656,l,656).a(s,656,s,268).a(s,u,l,u).ap(l,u,c,u,c,268,0,.42)}),m(`→`,620,50,50,(e,t,n,r)=>{e.m(n,320).l(r-i,320),e.m(r-190,498).l(r-i*1.3,320).l(r-190,142)}),m(`←`,620,50,50,(e,t,n,r)=>{e.m(r,320).l(n+i,320),e.m(n+190,498).l(n+i*1.3,320).l(n+190,142)}),m(`↑`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,10).l(a,630-i),e.m(n+32,440).l(a,630-i*1.3).l(r-32,440)}),m(`↓`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,630).l(a,10+i),e.m(n+32,200).l(a,10+i*1.3).l(r-32,200)});{let e=new s3(n6),t=[];e.m(60+i,a).l(60+i,s).l(440-i,s).l(440-i,a).z(),e.expand(i*.7,t),n.missing={adv:500,d:t,p:null}}let w=(e,t,r)=>y3(n,e,t,r),T=`acdegoqs`,E=`mnprux`,D=`CGOQ`;return w(`A`,`TY`,-72),w(`A`,`VW`,-52),w(`A`,`vwy`,-30),w(`A`,`CGOQU`,-14),w(`A`,`'"`,-70),w(`TY`,`A`,-72),w(`VW`,`A`,-52),w(`CGOQD`,`AVWXY`,-14),w(`D`,`T`,-10),w(`L`,`TVWY`,-74),w(`L`,`vwy`,-40),w(`L`,D,-24),w(`L`,`'"`,-90),w(`T`,T,-88),w(`T`,`mnpruxvwyz`,-62),w(`T`,`.,`,-84),w(`T`,`:;`,-40),w(`T`,`-–`,-60),w(`T`,D,-16),w(`Y`,T,-80),w(`Y`,`mnpruxvwyz`,-46),w(`Y`,`.,`,-100),w(`Y`,`-–`,-56),w(`Y`,D,-20),w(`V`,T,-46),w(`V`,E,-28),w(`V`,`.,`,-92),w(`V`,`-–`,-30),w(`W`,T,-30),w(`W`,E,-16),w(`W`,`.,`,-60),w(`F`,`A`,-54),w(`F`,`.,`,-104),w(`F`,T,-22),w(`F`,`J`,-60),w(`P`,`A`,-58),w(`P`,`.,`,-116),w(`P`,T,-12),w(`P`,`J`,-70),w(`K`,T+D,-26),w(`K`,`vwy`,-36),w(`X`,T+D,-22),w(`X`,`vwy`,-24),w(`R`,`TVWY`,-22),w(`R`,T,-8),w(`r`,`.,`,-76),w(`r`,T,-10),w(`f`,`.,`,-50),w(`f`,T,-8),w(`vwy`,`.,`,-62),w(`vwy`,T,-10),w(T+`bp`,`vwyx`,-10),w(`k`,T,-22),w(`x`,T,-14),w(`/`,`/`,-60),w(`-–`,`TVWY`,-50),w(`.,`,`'"`,-60),n}var a6=function(e){let t=v3(e,b3,x3,b3,-150),n=(e,n,r,i,a)=>{let o=new w3;a(o);let s=r3(o.o.d,1,0,S3,1,r+C3,0);for(let a=0;a<e.length;a++)t.glyphs.set(e.charCodeAt(a),{adv:r+n+i,d:s,p:null})};t.glyphs.set(32,{adv:200,d:[],p:null}),t.glyphs.set(160,{adv:200,d:[],p:null}),t.glyphs.set(8201,{adv:90,d:[],p:null});let r=(e,t)=>{let{H:r,S:i,T:a,W:o,rA:s,rB:c,RI:l,bs:u,br:d,bd:f}=e,p=e=>t?e.toLowerCase():e,m=a*.4,h=i*.34,g=r/2-a/2+4,_=g+a;n(p(`A`),o+44,f,f,e=>{let t=o+44,n=t/2,s=i*.97,c=n-i*.5,l=e=>s+c*e/r,u=(n-s)*r/c,d=r*.19,f=d+a*.9;e.solid([0,0],[c,r],[t-c,r],[t,0],[t-s,0],[t-l(d),d],[l(d),d],[s,0]),e.hole([l(f),f],[t-l(f),f],[n,Math.min(u,r-a*.9)])}),n(p(`B`),o,u,d,e=>{let t=o-16,n=r/2+8;e.solid([0,0],[o,0,s],[o,n-36,34],[o-26,n],[t,n+36,34],[t,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,n-a/2,l],[i,n-a/2]),e.hole([i,n+a/2],[t-i,n+a/2,l],[t-i,r-a,l],[i,r-a])}),n(p(`C`),o-8,d,d-4,e=>{let t=o-8,n=r*.32,u=r-n;e.solid([t,0,s],[t,n],[t-i,n-h],[t-i,a,l],[i,a,l],[i,r-a,l],[t-i,r-a,l],[t-i,u],[t,u+h],[t,r,c],[0,r,s],[0,0,c])}),n(p(`D`),o,u,d,e=>{e.solid([0,0],[o,0,s],[o,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,r-a,l],[i,r-a])}),n(p(`E`),o*.88,u,d-8,e=>{let t=o*.88,n=t-34;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,g],[n-m,g],[n,_],[i,_],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`F`),o*.86,u,d-14,e=>{let t=o*.86,n=t-40,s=g-14,c=s+a;e.solid([0,0],[i,0],[i,s],[n-m,s],[n,c],[i,c],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`G`),o,d,d,e=>{let t=r*.53,n=r-r*.3,u=o*.5;e.solid([o,0,s],[o,t],[u,t],[u,t-a*.86],[o-i,t-a*.86],[o-i,a,l],[i,a,l],[i,r-a,l],[o-i,r-a,l],[o-i,n],[o,n+h],[o,r,c],[0,r,s],[0,0,c])}),n(p(`H`),o+6,u,u,e=>{let t=o+6;e.solid([0,0],[i,0],[i,g],[t-i,g],[t-i,0],[t,0],[t,r],[t-i,r],[t-i,_],[i,_],[i,r],[0,r])}),n(p(`I`),i,u,u,e=>{e.box(0,0,i,r)}),n(p(`J`),o*.84,d-8,u,e=>{let t=o*.84,n=r*.36;e.solid([t-i,r],[t,r],[t,0,s],[0,0,c],[0,n-h],[i,n],[i,a,l],[t-i,a,l])}),n(p(`K`),o+26,u,f-6,e=>{let t=o+26,n=i*.98,a=i*1.04,s=r*.26,c=r*.5;e.box(0,0,i,r),e.bar(i-n,s,t-n,r,n),e.bar(t+8-a,0,(e=>i-n+(t-i)*(e-s)/(r-s))(c),c,a)}),n(p(`L`),o*.82,u,d-12,e=>{let t=o*.82;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,r],[0,r])}),n(p(`M`),o*1.36,u,u,e=>{let t=o*1.36,n=t/2,a=i+30,s=r*.4,c=i*.9,l=(n-a)/(r-s),u=r-(c-(a-i))/l,d=Math.max(34,n-i-u*l);e.solid([0,0],[0,r],[a,r],[n,s],[t-a,r],[t,r],[t,0],[t-i,0],[t-i,u],[n+d,0],[n-d,0],[i,u],[i,0])}),n(p(`N`),o+20,u,u,e=>{let t=o+20,n=i+36,a=r*.39;e.solid([0,0],[0,r],[n,r],[t-i,a],[t-i,r],[t,r],[t,0],[t-n,0],[i,r-a],[i,0])}),n(p(`O`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l])}),n(p(`P`),o-6,u,d-6,e=>{let t=o-6,n=r*.36;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a])}),n(p(`Q`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l]),e.bar(o-96,-r*.11,o*.5,r*.25,i*.84)}),n(p(`R`),o,u,d-6,e=>{let t=o-8,n=r*.39,u=i*1.03;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a]),e.bar(o+10-u,0,o*.36,n+a*.5,u)}),n(p(`S`),o-10,d,d,e=>{let t=o-10,n=r*.115,u=r-a-n,d=a+n;e.solid([0,r,s],[t,r,c],[t,u+h],[t-i,u],[t-i,r-a,l],[i,r-a,l],[i,_,l],[t,_,c],[t,0,s],[0,0,c],[0,d-h],[i,d],[i,a,l],[t-i,a,l],[t-i,g,l],[0,g,c])}),n(p(`T`),o*.98,d-10,d-10,e=>{let t=o*.98,n=t/2;e.solid([0,r-a],[0,r],[t,r],[t-m,r-a],[n+i/2,r-a],[n+i/2,0],[n-i/2,0],[n-i/2,r-a])}),n(p(`U`),o+2,u,u-2,e=>{let t=o+2;e.solid([0,r],[i,r],[i,a,l],[t-i,a,l],[t-i,r],[t,r],[t,0,s],[0,0,c])});let v=(e,t,n,i,a)=>{let o=n/2,s=(o-a)/r,c=r-(o-i)/s;e.solid([t,r],[t+i,r],[t+o,c],[t+n-i,r],[t+n,r],[t+o+a,0],[t+o-a,0])};n(p(`V`),o+40,f,f,e=>{v(e,0,o+40,i*.96,i*.37)}),n(p(`W`),o*1.56,f,f,e=>{let t=o*1.56,n=i*.88,r=(t+n*.86)/4;v(e,0,r*2,n,n*.36),v(e,t-r*2,r*2,n,n*.36)}),n(p(`X`),o+36,f,f,e=>{let t=o+36,n=t/2,a=+i,s=r*n/(t-a);e.solid([0,r],[a,r],[n,s],[t-a,r],[t,r],[n+a/2,r/2],[t,0],[t-a,0],[n,r-s],[a,0],[0,0],[n-a/2,r/2])}),n(p(`Y`),o+36,f,f,e=>{let t=o+36,n=t/2,a=i*.98,s=r*.4,c=(n-i/2)/(r-s),l=r-(n-a)/c;e.solid([0,r],[a,r],[n,l],[t-a,r],[t,r],[n+i/2,s],[n+i/2,0],[n-i/2,0],[n-i/2,s])}),n(p(`Z`),o-6,d,d,e=>{let t=o-6,n=i*1.08;e.solid([0,r-a],[0,r],[t,r],[t,r-a],[n,a],[t,a],[t-m,0],[0,0],[0,a],[t-n,r-a])})};r({H:b3,S:150,T:122,W:452,rA:122,rB:122,RI:36,bs:34,br:27,bd:10},!1),r({H:x3,S:140,T:110,W:408,rA:104,rB:104,RI:30,bs:32,br:26,bd:10},!0);{let e=b3,t=499.5,r=200.5,i=(e,t)=>n(e,436,30,30,t);i(`0`,t=>{t.solid([0,0,118],[436,0,118],[436,e,118],[0,e,118]),t.hole([146,120,34],[290,120,34],[290,580,34],[146,580,34])}),i(`1`,t=>{let n=174.4;t.solid([320.4,0],[320.4,e],[208.4,e],[38.400000000000006,572],[38.400000000000006,450],[n,504],[n,0])}),i(`2`,n=>{n.solid([0,e,118],[436,e,118],[436,294,118],[146,294,34],[146,120],[436,120],[388,0],[0,0],[0,414,118],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`3`,n=>{let i=148.24;n.solid([0,e,118],[436,e,118],[436,390,34],[412,354],[436,318,34],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,294,34],[i-48*.6,294],[i,414],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`4`,t=>{let n=e*.2;t.solid([228,0],[374,0],[374,n],[436,n],[436,260],[374,260],[374,e],[204,e],[0,284],[0,n],[228,n]),t.hole([134.23076923076923,260],[228,260],[228,451.21568627450984])}),i(`5`,t=>{t.solid([0,e],[422,e],[374,580],[146,580],[146,440],[436,440,118],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,320,34],[0,320])});let a=(n,r)=>{let i=t=>r?t.map(t=>[436-t[0],e-t[1],t[2]]):t;n.solid(...i([[0,0,118],[436,0,118],[436,432,118],[146,432,34],[146,580,34],[290,580,34],[290,t],[436,549.14],[436,e,118],[0,e,118]])),n.hole(...i([[146,120,34],[290,120,34],[290,312,34],[146,312,34]]))};i(`6`,e=>a(e,!1)),i(`7`,t=>{t.solid([0,580],[0,e],[436,e],[436,574],[224.52000000000004,0],[69.76,0],[277.24,580])}),i(`8`,t=>{t.solid([0,0,118],[436,0,118],[436,326,32],[409,360],[426,394,32],[426,e,118],[10,e,118],[10,394,32],[27,360],[0,326,32]),t.hole([146,120,34],[290,120,34],[290,300,34],[146,300,34]),t.hole([156,420,34],[280,420,34],[280,580,34],[156,580,34])}),i(`9`,e=>a(e,!0));let o=e/2,s=(e,t)=>e.solid([t,146],[t+146,146],[t+146,6],[t+67.16,-150],[t-8,-150],[t+49.64,0],[t,0]);n(`.`,146,28,28,e=>{e.box(0,0,146,146)}),n(`,`,146,28,28,e=>{s(e,0)}),n(`:`,146,32,32,e=>{e.box(0,0,146,146),e.box(0,330,146,476)}),n(`;`,146,32,32,e=>{s(e,0),e.box(0,330,146,476)}),n(`!`,146,36,36,t=>{t.solid([0,222],[146,222],[146,e],[0,e]),t.box(0,0,146,146)}),n(`?`,406,26,26,n=>{let r=e*.36,i=121.8;n.solid([0,e,118],[406,e,118],[406,r,118],[267.8,r],[267.8,222],[i,222],[i,372,34],[260,372,34],[260,580,34],[146,580,34],[146,t],[0,449.86]),n.box(i,0,267.8,146)}),n(`/`,300,4,4,e=>{e.bar(0,-70,176,750,124)}),n(`\\`,300,4,4,e=>{e.bar(176,-70,0,750,124)}),n(`|`,116,40,40,e=>{e.box(0,-90,116,760)}),n(`_`,420,0,0,e=>{e.box(0,-150,420,-54)});let c=110.4,l=(e,t)=>n(e,356,70,70,t);l(`+`,e=>{e.solid([0,294.8],[122.8,294.8],[122.8,172],[233.2,172],[233.2,294.8],[356,294.8],[356,405.2],[233.2,405.2],[233.2,528],[122.8,528],[122.8,405.2],[0,405.2])}),l(`=`,e=>{e.box(0,384,356,494.4),e.box(0,205.6,356,316)}),l(`<`,e=>{e.solid([356,600],[356,450],[176,o],[356,250],[356,100],[0,298],[0,402])}),l(`>`,e=>{e.solid([0,600],[0,450],[180,o],[0,250],[0,100],[356,298],[356,402])}),l(`×`,e=>{e.solid([13,520],[133,520],[178,447.14285714285717],[223,520],[343,520],[238,o],[343,180],[223,180],[178,252.85714285714283],[133,180],[13,180],[118,o])}),n(`-`,250,30,30,e=>{e.solid([0,o-c/2],[202,o-c/2],[250,405.2],[48,405.2])}),n(`–`,420,30,30,e=>{e.solid([0,o-c/2],[372,o-c/2],[420,405.2],[48,405.2])}),n(`·`,146,40,40,e=>{e.box(0,o-73,146,423)}),n(`•`,189.8,40,40,e=>{e.box(0,o-94.9,189.8,444.9)}),n(`%`,690,24,24,t=>{let n=(e,n)=>{t.solid([e,n,70],[e+250,n,70],[e+250,n+318,70],[e,n+318,70]),t.hole([e+82,n+74,14],[e+250-82,n+74,14],[e+250-82,n+318-74,14],[e+82,n+318-74,14])};n(0,382),n(440,0),t.bar(145,0,435,e,110)});let u=(e,t)=>{let n=-100,r=[[216,n],[0,n,150],[0,760,150],[216,760],[216,668],[128,668,46],[128,-8,46],[216,-8]];e.solid(...t?r.map(e=>[216-e[0],e[1],e[2]]):r)};n(`(`,216,30,14,e=>u(e,!1)),n(`)`,216,14,30,e=>u(e,!0)),n(`[`,216,34,14,e=>{let t=-100;e.solid([200,t],[0,t],[0,760],[200,760],[200,668],[125.56,668],[125.56,-8],[200,-8])}),n(`]`,216,14,34,e=>{let t=-100;e.solid([0,t],[200,t],[200,760],[0,760],[0,668],[74.44,668],[74.44,-8],[0,-8])}),n(`'`,120,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460])}),n(`"`,290,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460]),t.solid([170,e],[290,e],[268,460],[184,460])}),n(`#`,520,24,24,t=>{t.box(96,0,192,e),t.box(328,0,424,e),t.box(0,180,520,276),t.box(0,424,520,520)}),n(`&`,540,26,10,t=>{t.solid([0,0,118],[392,0,20],[392,354,30],[340,384],[344,414,30],[344,e,118],[44,e,118],[44,414,30],[64,384],[0,354,30]),t.hole([146,120,34],[246,120,34],[246,324,34],[146,324,34]),t.hole([182,444,34],[206,444,34],[206,580,34],[182,580,34]),t.solid([296,196],[414,196],[540,0],[408,0]),t.solid([332,150],[436,150],[540,356],[428,356])}),n(`*`,340,30,30,e=>{for(let t=0;t<3;t++){let n=t*Math.PI/3,r=Math.cos(n),i=Math.sin(n);e.solid([170-i*172-r*52,520+r*172-i*52],[170-i*172+r*52,520+r*172+i*52],[170+i*172+r*52,520-r*172+i*52],[170+i*172-r*52,520-r*172-i*52])}}),n(`@`,760,28,28,e=>{let t=-130;e.solid([760,60,60],[760,680,190],[0,680,190],[0,t,190],[670,t,30],[644,-38],[152,-38,110],[92,22,0],[92,588,110],[668,588,110],[668,96,0],[524,96,0],[524,0,60]),e.solid([236,96,40],[534,96,0],[534,470,0],[236,470,40]),e.hole([340,184,10],[428,184,10],[428,382,10],[340,382,10])});let d=(e,t)=>{let n=[[0,o-59],[370,o-59],[370,o-59-150],[600,o],[370,559],[370,409],[0,409]];e.solid(...n.map(e=>{let n=e[0]-300,r=e[1]-o;return t===0?[300+n,o+r]:t===1?[300-r,o+n]:t===2?[300-n,o-r]:[300+r,o-n]}))};n(`→`,600,30,30,e=>d(e,0)),n(`↑`,600,30,30,e=>d(e,1)),n(`←`,600,30,30,e=>d(e,2)),n(`↓`,600,30,30,e=>d(e,3))}{let e=new w3;e.box(0,0,380,b3),e.hole([70,70],[310,70],[310,630],[70,630]),t.missing={adv:440,d:r3(e.o.d,1,0,S3,1,-21.659999999999997,0),p:null}}let i=(e,n,r)=>{y3(t,e,n,r),y3(t,e.toLowerCase(),n.toLowerCase(),Math.round(r*.8)),y3(t,e,n.toLowerCase(),Math.round(r*.6))};return i(`A`,`TVWY`,-58),i(`TVWY`,`A`,-58),i(`L`,`TVWY`,-62),i(`L`,`OCGQU`,-12),i(`T`,`OCGQS`,-10),i(`FP`,`A`,-52),i(`K`,`OCGQ`,-18),i(`R`,`TVWY`,-14),i(`A`,`OCGQU`,-8),i(`OCGQD`,`AVWXY`,-10),i(`T`,`J`,-40),i(`Y`,`OCGQS`,-22),i(`V`,`OCGQS`,-12),y3(t,`FPTVWY`,`.,`,-70),y3(t,`fptvwy`,`.,`,-56),y3(t,`L`,`'"`,-60),y3(t,`A`,`'"`,-44),t}(`Sunbreak Display`);i6(`Sunbreak Text`,84);var o6=i6(`Sunbreak Text Medium`,98),s6=i6(`Sunbreak Text Bold`,118),c6={main:Q.ivory,accent:Q.amber,shade:`rgba(0,0,0,0.34)`,team:`#12b8a2`,skin:`#e2b48c`,dark:`#17181b`,gold:Q.gold};function l6(e){return{...c6,...e}}var u6=1;function d6(e,t,n=u6){let r=new s3,i=new i3;t(r,i);let a=[];r.expand(n,a);for(let e=0;e<i.d.length;e++)a.push(i.d[e]);return{role:e,d:a,p:null}}var f6=(e,...t)=>({grid:e,layers:t}),p6=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},m6=(e,t,n,r,i=1)=>{e.m(t,n-r,i).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()},h6=(e,t,n,r,i,a,o=1)=>{let s=Math.max(4,Math.ceil(Math.abs(a-i)*48));for(let c=0;c<=s;c++){let l=(i+(a-i)*c/s)*Math.PI*2,u=t+Math.sin(l)*r,d=n-Math.cos(l)*r;c===0?e.m(u,d,o):e.l(u,d)}e.caps(0,0)},g6=(e,t,n,r,i,a)=>{let o=Math.acos(a/r),s=i*Math.PI*2,c=[];for(let e=0;e<=28;e++){let i=s-o+2*o*e/28;c.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}e.poly(c)},_6=(e,t,n,r,i,a)=>{let o=[],s=a*Math.PI*2,c=t+Math.sin(s)*i,l=n-Math.cos(s)*i,u=Math.acos(i/(2*r));for(let e=0;e<=24;e++){let i=s+u+(2*Math.PI-2*u)*e/24;o.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}for(let e=1;e<24;e++){let t=s-(Math.PI-u)-2*u*e/24;o.push(c+Math.sin(t)*r,l-Math.cos(t)*r,0)}e.poly(o)},v6=f6(24,d6(`accent`,(e,t)=>{g6(t,12,12,8.6,-.1,1.5),g6(t,12,12,8.6,.4,1.5)}),d6(`main`,(e,t)=>{let n=.15*Math.PI*2,r=Math.sin(n),i=-Math.cos(n),a=12.4,o=.62;p6(t,[12-r*a,12-i*a],[12+i*o,12-r*o],[12+r*a,12+i*a],[12-i*o,12+r*o])})),y6=f6(24,d6(`main`,e=>{e.m(8,12).l(19,12),e.m(13.5,5.6).l(20,12).l(13.5,18.4)}),d6(`accent`,e=>{e.m(3,8).l(7.5,8),e.m(3,16).l(7.5,16),e.m(2,12).l(5,12)})),b6=f6(24,d6(`main`,e=>{e.m(8.2,3).l(15.8,3).l(21,8.2).l(21,15.8).l(15.8,21).l(8.2,21).l(3,15.8).l(3,8.2).z()}),d6(`accent`,(e,t)=>{t.rect(8.6,8.6,15.4,15.4)})),x6=f6(24,d6(`main`,e=>{e.m(12,2.6).l(20,5.6).l(20,12.4).l(12,21.6).l(4,12.4).l(4,5.6).z()}),d6(`accent`,(e,t)=>{p6(t,[12,7],[15.6,10.4],[12,15.6],[8.4,10.4])})),S6=f6(24,d6(`main`,e=>{m6(e,12,12,6.6),e.m(12,1.5).l(12,7.4),e.m(12,16.6).l(12,22.5),e.m(1.5,12).l(7.4,12),e.m(16.6,12).l(22.5,12)}),d6(`accent`,(e,t)=>{p6(t,[12,9.6],[14.4,12],[12,14.4],[9.6,12])})),C6=f6(24,d6(`main`,e=>{e.m(3,8).l(18.5,8),e.m(14.4,3.6).l(19.4,8).l(14.4,12.4),e.m(21,16).l(5.5,16),e.m(9.6,11.6).l(4.6,16).l(9.6,20.4)})),w6=f6(24,d6(`accent`,(e,t)=>{p6(t,[10.4,1.6],[15.6,8.6],[13.2,22],[6.6,22],[4.6,10.4]),p6(t,[18.2,9.8],[21.6,14.6],[20,22],[15,22],[15.8,13.4])}),d6(`shade`,(e,t)=>{p6(t,[10.4,1.6],[15.6,8.6],[13.2,22],[9.8,22],[10.2,10.2]),p6(t,[18.2,9.8],[21.6,14.6],[20,22],[17.8,22],[18,14.6])}),d6(`main`,(e,t)=>{p6(t,[10.4,1.6],[10.2,10.2],[4.6,10.4])})),T6=f6(24,d6(`main`,e=>{h6(e,12,12,8.8,.17,.53),h6(e,12,12,8.8,.67,1.03)}),d6(`accent`,(e,t)=>{p6(t,[15.4,1.6],[6.6,13.4],[11.3,13.4],[8.6,22.4],[17.4,10.6],[12.7,10.6])})),E6=f6(24,d6(`main`,(e,t)=>{p6(t,[8.4,3,3],[15.6,3,3],[15.6,10.6,3],[8.4,10.6,3]),p6(t,[3.6,21.5],[5.6,14.2,2.4],[18.4,14.2,2.4],[20.4,21.5])}));d6(`main`,e=>{e.m(6,2.5).l(6,21.5)}),d6(`accent`,(e,t)=>{p6(t,[7,4],[20.5,4],[16.6,9],[20.5,14],[7,14])});var eb=f6(24,d6(`main`,e=>{e.m(3.4,10).l(12,10).l(4.2,20).l(12.8,20)}),d6(`accent`,e=>{e.m(14.2,3.4).l(20.4,3.4).l(14.8,10.6).l(21,10.6)},.85)),tb=f6(24,d6(`main`,e=>{e.m(12,2.5).l(13,2.5).a(18,2.5,18,7.5).l(18,16).a(18,21.5,12,21.5).a(6,21.5,6,16).l(6,7.5).a(6,2.5,11,2.5).z(),e.m(6,10.5).l(18,10.5)},.75),d6(`accent`,(e,t)=>{p6(t,[12.4,3.2],[13.2,3.2,0],[17.3,3.2,4],[17.3,9.8],[12.4,9.8])}));d6(`main`,e=>{e.m(8,4).l(16,12).l(8,20)});var nb=e=>p6(e,[32.4,8.8,.5],[30.4,4.4,2],[24,2.6,2.4],[17.4,3.8,1],[9.2,1.2],[14.4,7.4,1.1],[2.6,7.2],[12,12.2,1.1],[.8,15.6],[12.6,16.8,1.1],[5,23],[15.6,20.8,1.1],[12.6,26.8],[20.6,23.8,1],[23.6,24.2],[24.6,16.6,1],[26.6,12.6,.6],[30.4,11.6,.4],[34.2,11.4]),rb=e=>p6(e,[24.4,9.4,1.5],[30.6,9,1.5],[32.6,12.4,.6],[35.4,17,.5],[33.2,18.2,.3],[33.6,20.4,.4],[32.4,23.8,1.6],[27.6,25.8,1.6],[23.4,22.4,1],[22.6,14,1]),ib=e=>p6(e,[23,21],[29.4,24.6],[30,30.5],[22.6,30.5]),ab=e=>{p6(e,[26.4,12.4,.5],[33.2,12.8,.5],[34.6,15.8,.8],[27.2,16.2,.8]),p6(e,[22.6,13],[26.6,13.4],[26.8,14.6],[22.4,14.4])},ob=e=>p6(e,[20.6,24.2,.6],[25.6,29,.6],[31.8,27.2,.5],[33.4,32.6],[20,34]),sb=e=>p6(e,[19.6,28.6,1],[26,31.2,1],[33,30,1],[41,35.6,1.4],[44.6,48],[7.6,48],[9.6,44.2,.8],[.4,44.6],[8.2,39.4,.8],[1.6,34.2],[12.6,32.4,1.4]),cb=e=>{p6(e,[17.4,42.6,.6],[38.6,33.4,.5],[47.2,32.2,.4],[47.6,35.8,.4],[41.6,37.8],[40.4,41.4],[36.6,41.8],[36,40.2],[22.4,46.6],[22,48],[17,48])},lb=f6(48,d6(`team`,(e,t)=>sb(t)),d6(`shade`,(e,t)=>{p6(t,[26,31.2],[33,30],[41,35.6],[44.6,48],[31,48])}),d6(`main`,(e,t)=>{_6(t,15.2,38.6,3.9,2.5,.2)}),d6(`skin`,(e,t)=>{ib(t),rb(t)}),d6(`shade`,(e,t)=>{p6(t,[23,21.6],[29.4,24.9],[29.8,28],[23.4,26])}),d6(`dark`,(e,t)=>{ob(t),nb(t)}),d6(`accent`,(e,t)=>ab(t)),d6(`main`,(e,t)=>cb(t)),d6(`gold`,(e,t)=>{p6(t,[21.6,42.2],[38.6,34.9],[39,36],[22,43.4])}),d6(`accent`,(e,t)=>{p6(t,[43.4,33.4],[46.4,33],[46.6,34.6],[43.6,35])}),d6(`dark`,(e,t)=>{p6(t,[27.6,39.2,1.2],[32.6,37,1.2],[34.4,41,1.2],[29.4,43.2,1.2])})),ub=f6(48,d6(`main`,(e,t)=>{sb(t),ib(t),rb(t),ob(t),nb(t),cb(t)}),d6(`accent`,(e,t)=>ab(t)));function db(e,t,n,r,i,a=c6,o=1){let s=i/t.grid;e.save(),e.translate(n,r),e.scale(s,s),o<1&&(e.globalAlpha*=o);for(let n=0;n<t.layers.length;n++){let r=t.layers[n];r.p===null&&(r.p=n3(r.d)),e.fillStyle=a[r.role],e.fill(r.p)}e.restore()}var fb=32;function pb(e,t,n,r){let i=new s3,a=new i3;r(i,a);let o=[];i.expand(n,o);for(let e=0;e<a.d.length;e++)o.push(a.d[e]);return{d:o,fill:e,outline:t,p:null}}var mb=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},hb=(e,t,n,r)=>{e.m(t,n-r).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()};function gb(e,t,n){let r=[pb(e,!0,0,(e,t)=>mb(t,[2.5,2],[24.5,13.2,.8],[14.6,15.8],[11.2,25.6,.8])),pb(t,!1,0,(e,t)=>mb(t,[2.5,2],[14.6,15.8],[11.2,25.6,.8]))];return n&&r.push(n),{hotX:2.5,hotY:2,layers:r}}function _b(e,t,n){return{hotX:16,hotY:16,layers:[pb(e,!0,1.15,e=>{if(n)for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.m(16+t*5,16+n*11).l(16+t*11,16+n*11).l(16+t*11,16+n*5);else for(let[t,n]of[[0,-1],[1,0],[0,1],[-1,0]]){let r=-n,i=t;e.m(16+t*12.5+r*4.6,16+n*12.5+i*4.6).l(16+t*7,16+n*7).l(16+t*12.5-r*4.6,16+n*12.5-i*4.6)}}),pb(t,!0,0,(e,t)=>mb(t,[16,13.4],[18.6,16],[16,18.6],[13.4,16]))]}}var vb=p2(v2.own[0],v2.own[1],v2.own[2]),yb={default:gb(Q.ivory,`#b9ad94`),friendly:gb(_2(0).bright,_2(0).base,pb(vb,!0,1,e=>{hb(e,23.5,23.5,4.4)})),enemy:_b(Q.danger,Q.amberHot,!0),attack:_b(Q.amber,Q.danger,!1),patrol:_b(_2(0).bright,Q.ivory,!1),move:_b(vb,Q.ivory,!1),invalid:{hotX:16,hotY:16,layers:[pb(`#9a948a`,!0,1.3,e=>{hb(e,16,16,9.4),e.m(9.4,22.6).l(22.6,9.4)})]}},bb=`rgba(8,8,10,0.92)`;function xb(e,t,n,r,i=32){let a=yb[t],o=i/fb;e.save(),e.translate(n-a.hotX*o,r-a.hotY*o),e.scale(o,o),e.lineJoin=`round`,e.strokeStyle=bb,e.lineWidth=2.6;for(let t of a.layers)t.outline&&(t.p===null&&(t.p=n3(t.d)),e.stroke(t.p));for(let t of a.layers)t.p===null&&(t.p=n3(t.d)),e.fillStyle=t.fill,e.fill(t.p);e.restore()}function Sb(e,t=32){let n=yb[e];return[n.hotX*t/fb,n.hotY*t/fb]}var Cb=new Map;function wb(e,t=32){let n=e+`@`+t,r=Cb.get(n);if(r===void 0){let i=document.createElement(`canvas`);i.width=i.height=t+6;let[a,o]=Sb(e,t);xb(i.getContext(`2d`),e,a+3,o+3,t),r=`url(${i.toDataURL(`image/png`)}) ${Math.round(a+3)} ${Math.round(o+3)}, ${e==="default"||e===`friendly`?`default`:`crosshair`}`,Cb.set(n,r)}return r}var Tb=()=>({x:0,y:0,w:0,h:0}),Eb=(e,t,n,r,i)=>(e.x=Math.round(t),e.y=Math.round(n),e.w=Math.round(r),e.h=Math.round(i),e),e8=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h;function t8(){let e=[];for(let t=0;t<15;t++)e.push(Tb());return{width:0,height:0,u:1,resources:Tb(),resCrystal:Tb(),resFlux:Tb(),resSupply:Tb(),clock:Tb(),dev:Tb(),minimap:Tb(),map:Tb(),idle:Tb(),selection:Tb(),portrait:Tb(),tile0:Tb(),tileStepX:0,tileStepY:0,group0:Tb(),groupStep:0,card:Tb(),buttons:e,buttonCount:0,tipX:0,tipY:0}}function n8(e,t,n=1){let r=Math.min(t/1080,e/1500)*n;return Math.max(.6,Math.min(4,r))}function r8(e,t,n,r,i=1){let a=n8(t,n,i);e.width=t,e.height=n,e.u=a;let o=Math.round(12*a),s=366*a,c=36*a;Eb(e.resources,t-o-s,o,s,c);let l=e.resources.w/3;Eb(e.resCrystal,e.resources.x,e.resources.y,l*1.02,e.resources.h),Eb(e.resFlux,e.resources.x+l*1.02,e.resources.y,l*.9,e.resources.h),Eb(e.resSupply,e.resources.x+l*1.92,e.resources.y,l*1.08,e.resources.h);let u=118*a;Eb(e.clock,(t-u)/2,o,u,32*a),Eb(e.dev,o,o,388*a,24*a);let d=224*a,f=7*a;Eb(e.minimap,o,n-o-d,d,d),Eb(e.map,e.minimap.x+f,e.minimap.y+f,e.minimap.w-Math.round(f)*2,e.minimap.h-Math.round(f)*2),Eb(e.idle,e.minimap.x,e.minimap.y-34*a,62*a,26*a);let p=548*a,m=96*a;Eb(e.selection,(t-p)/2,n-o-m,p,m),Eb(e.portrait,e.selection.x+10*a,e.selection.y+10*a,76*a,76*a);let h=32*a,g=35*a,_=3*a;e.tileStepX=Math.round(h+_),e.tileStepY=Math.round(g+_),Eb(e.tile0,e.selection.x+e.selection.w-11*a-e.tileStepX*12+_,e.selection.y+(m-(e.tileStepY*2-_))/2,h,g),e.groupStep=Math.round(54*a),Eb(e.group0,e.selection.x+2*a,e.selection.y-28*a,50*a,22*a);let v=54*a,y=6*a,b=9*a,x=Math.max(0,Math.min(r,15)),S=Math.max(1,Math.ceil(x/5)),C=5*v+4*y+b*2,w=S*v+(S-1)*y+b*2;Eb(e.card,t-o-C,n-o-w,C,w),e.buttonCount=x;for(let t=0;t<e.buttons.length;t++){let n=t%5,r=Math.floor(t/5);Eb(e.buttons[t],e.card.x+b+n*(v+y),e.card.y+b+r*(v+y),v,v)}return e.tipX=e.card.x+e.card.w,e.tipY=e.card.y-Math.round(8*a),e}function i8(e,t,n,r){return e8(e.minimap,n,r)?`minimap`:t.commands&&e8(e.card,n,r)?`commands`:t.selection&&e8(e.selection,n,r)?`selection`:t.groupMask&&s8(e,t.groupMask,n,r)>=0?`groups`:e8(e.resources,n,r)?`resources`:e8(e.clock,n,r)?`clock`:t.idle&&e8(e.idle,n,r)?`idle`:t.dev&&e8(e.dev,n,r)?`dev`:null}function a8(e,t,n){for(let r=0;r<e.buttonCount;r++)if(e8(e.buttons[r],t,n))return r;return-1}function o8(e,t,n,r){let i=Math.floor((n-e.tile0.x)/e.tileStepX),a=Math.floor((r-e.tile0.y)/e.tileStepY);if(i<0||a<0||i>=12||a>=2||n-(e.tile0.x+i*e.tileStepX)>=e.tile0.w||r-(e.tile0.y+a*e.tileStepY)>=e.tile0.h)return-1;let o=a*12+i;return o<t?o:-1}function s8(e,t,n,r){if(r<e.group0.y||r>=e.group0.y+e.group0.h)return-1;let i=0;for(let r=0;r<10;r++){let a=(r+1)%10;if(!(t&1<<a))continue;let o=e.group0.x+i*e.groupStep;if(n>=o&&n<o+e.group0.w)return a;i++}return-1}function c8(e,t,n,r,i,a,o){let s=(i-e.map.x)/e.map.w,c=(a-e.map.y)/e.map.h;return s=s<0?0:s>1?1:s,c=c<0?0:c>1?1:c,o[0]=((n?1-s:s)-.5)*t,o[1]=((r?1-c:c)-.5)*t,o}var l8=[{id:`move`,name:`Move`,hotkey:``,icon:y6,description:`Go to the target point. Units will not stop to fight on the way.`},{id:`stop`,name:`Stop`,hotkey:`S`,icon:b6,description:`Cancel all orders. The squad stands and returns fire.`},{id:`hold`,name:`Hold`,hotkey:`H`,icon:x6,description:`Hold position. Fire at enemies in range without giving chase.`},{id:`attackMove`,name:`Attack`,hotkey:`A`,icon:S6,description:`Advance to the target point and engage everything on the way.`},{id:`patrol`,name:`Patrol`,hotkey:`P`,icon:C6,description:`March between here and the target point, engaging on contact.`}],u8={name:`Rush`,index:`01`,role:`Core infantry`,portrait:lb,mark:ub,maxHealth:45,damage:6,range:9,speed:5.6,armor:0,cooldown:.6,segments:5};function d8(e=2048,t=512){return{crystal:0,flux:0,supplyUsed:0,supplyCap:0,clock:0,selection:{count:0,type:new Uint8Array(t),health:new Float32Array(t)},groups:{count:new Uint16Array(10),active:-1},idleCount:0,commands:null,commandsDisabled:0,armed:null,units:{count:0,x:new Float32Array(e),y:new Float32Array(e),health:new Float32Array(e),team:new Uint8Array(e),flags:new Uint8Array(e),dist:new Float32Array(e)},dragBox:{active:!1,x0:0,y0:0,x1:0,y1:0},markers:{count:0,kind:new Uint8Array(16),x:new Float32Array(16),y:new Float32Array(16)},groundSquash:.67,cursor:{x:-1,y:-1,visible:!1,mode:`default`},minimap:{image:null,imageVersion:0,worldSize:256,unitCount:0,unitX:new Float32Array(e),unitZ:new Float32Array(e),unitTeam:new Uint8Array(e),view:new Float32Array(8),pings:{count:0,kind:new Uint8Array(8),x:new Float32Array(8),z:new Float32Array(8)}},dev:{visible:!1,frameMs:0,gpuMs:0,unitCount:0}}}var f8=class{c;g;x=0;y=0;w=0;h=0;dirty=!0;constructor(){this.c=document.createElement(`canvas`),this.c.width=this.c.height=1,this.g=this.c.getContext(`2d`)}place(e,t){let n=e.w+t*2,r=e.h+t*2;(n!==this.c.width||r!==this.c.height)&&(this.c.width=Math.max(1,n),this.c.height=Math.max(1,r)),this.x=e.x-t,this.y=e.y-t,this.w=n,this.h=r,this.dirty=!0}begin(){let e=this.g;return e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.w,this.h),e.setTransform(1,0,0,1,-this.x,-this.y),e.globalAlpha=1,e.shadowBlur=0,e.shadowColor=`transparent`,this.dirty=!1,e}};function p8(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i-a),e.lineTo(t+r-a,n+i),e.lineTo(t,n+i),e.lineTo(t,n+a),e.closePath()}function m8(e,t,n,r,i=!0){let{x:a,y:o,w:s,h:c}=t;e.save(),i&&(e.shadowColor=`rgba(0,0,0,0.5)`,e.shadowBlur=16*n,e.shadowOffsetY=3*n);let l=e.createLinearGradient(0,o,0,o+c);l.addColorStop(0,Q.panelTop),l.addColorStop(1,Q.panelBottom),e.fillStyle=l,p8(e,a,o,s,c,r),e.fill(),e.restore(),e.lineWidth=1,e.strokeStyle=Q.keyline,p8(e,a-.5,o-.5,s+1,c+1,r),e.stroke(),e.strokeStyle=Q.line,p8(e,a+.5,o+.5,s-1,c-1,r),e.stroke();let u=e.createLinearGradient(a,0,a+s,0);u.addColorStop(0,`rgba(236,208,138,0.95)`),u.addColorStop(.35,`rgba(200,164,92,0.75)`),u.addColorStop(1,`rgba(200,164,92,0.12)`),e.strokeStyle=u,e.lineWidth=Math.max(1,Math.round(n));let d=e.lineWidth/2;e.beginPath(),e.moveTo(a+d,o+r+d),e.lineTo(a+r+d,o+d),e.lineTo(a+s,o+d),e.stroke()}function h8(e,t,n,r,i){e.fillStyle=Q.well,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,0.5)`,e.fillRect(t,n,r,1),e.fillStyle=`rgba(239,230,210,0.07)`,e.fillRect(t,n+i-1,r,1)}function g8(e,t,n,r,i,a){let o=(r-n)*.21;e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.moveTo(t-o/2,r),e.lineTo(t+o/2,n),e.stroke()}var _8=l6({accent:Q.violet,main:`#eee4ff`,shade:`rgba(40,14,110,0.45)`}),v8=l6({main:Q.gold,accent:Q.amber}),y8=l6({main:Q.ivoryDim}),b8=l6({main:Q.ivory,accent:Q.amber}),x8=l6({main:`#fffaf0`,accent:Q.amberHot}),S8=l6({main:Q.amberHot,accent:`#fff6dc`}),C8=l6({main:Q.faint,accent:Q.faint});l6({main:Q.muted,accent:Q.gold});var w8=l6({main:Q.ivory,accent:Q.amber}),T8=l6({main:Q.goldBright,accent:Q.goldBright}),E8=l6({main:`#ddd5c2`,accent:Q.amber}),ex=l6({main:Q.amber,accent:`#fff3d0`}),tx=l6({main:Q.danger,accent:`#ffe1d6`}),nx=p2(v2.own[0],v2.own[1],v2.own[2]),rx=[],ix=24,ax=12,ox=.5,sx=1.4,cx=8;function lx(e,t={},n={}){let r=e.getContext(`2d`),i=t8(),a=n.unitTypes??[u8],o=n.scale??1,s=n.minimapFlipX??!0,c=n.minimapFlipZ??!0,l=n.barFadeStart??105,u=n.barFadeEnd??150,d=n.cursorTarget===void 0?e.parentElement:n.cursorTarget,f={cpuMs:0,maxMs:0,frames:0},p=new m3(48),m=new Float32Array(2),h=0,g=1,_=new f8,v=new f8,y=new f8,b=new f8,x=new f8,S=new f8,C=new f8,w=new f8,T=new f8,E=new f8,D=new f8,O=[_,v,y,b,x,S,C,w,T,E,D],k={size:20,fill:Q.ivory,tracking:12,baseline:`middle`},A={size:16,fill:Q.muted,tracking:12,baseline:`middle`},j={size:20,fill:Q.amber,tracking:12,baseline:`middle`},M={size:20,fill:Q.ivory,tracking:14,baseline:`middle`},N={size:10,fill:Q.muted,tracking:130},P={size:10.5,fill:Q.gold,tracking:150},F={size:14,fill:Q.ivory},I={size:9.5,fill:Q.muted,tracking:120,baseline:`middle`},L={size:12.5,fill:Q.ivory,baseline:`middle`},R={size:28,fill:Q.amber,tracking:10},z={size:28,fill:Q.ivory,tracking:12},B={size:22,fill:Q.ivory,tracking:12,align:`right`},ee={size:15,fill:Q.muted,tracking:12,align:`right`},te={size:40,fill:Q.ivory,tracking:8},ne={size:15,fill:Q.amber,tracking:14},re={size:15,fill:Q.ivory,tracking:14},ie={size:12,fill:Q.muted},V={size:15,fill:Q.amber,baseline:`middle`},ae={size:11.5,fill:Q.ivory,baseline:`middle`,align:`right`},H={size:11.5,fill:Q.goldBright},oe={size:11.5,fill:Q.faint},se={size:19,fill:Q.ivory,tracking:14},U={size:12.5,fill:Q.ivoryDim},ce={size:11.5,fill:Q.goldBright,align:`center`,baseline:`middle`},le={size:14,fill:Q.muted,align:`center`,baseline:`middle`,tracking:10},ue={size:10.5,fill:Q.amberHot,tracking:150,baseline:`middle`,stroke:`rgba(8,8,10,0.9)`,strokeWidth:2},de={size:15,fill:Q.ivory,baseline:`middle`,tracking:10},fe=[[k,20],[A,15],[j,20],[M,20],[N,9.5],[P,10.5],[F,14],[I,9.5],[L,12.5],[R,28],[z,28],[B,22],[ee,15],[te,40],[ne,15],[re,15],[ie,12],[V,15],[ae,11.5],[H,11.5],[oe,11.5],[se,19],[U,12.5],[ce,11.5],[le,14],[ue,10.5],[de,15]],pe=-1,me=-1,he=-1,ge=-1,_e=-1,ve=-1,ye=-1,be=null,xe=1e9,Se=0,W=-1,Ce=-1,we=0,Te=0,Ee=new Uint16Array(24),et=new Int16Array(24).fill(-1),tt=new Uint8Array(cx),nt=new Uint16Array(cx),rt=0,it=-1,at=0,ot=-1,st=rx,ct=rx,lt=-2,ut=null,dt=-1,ft=null,pt=``,mt=-1,ht=-1,gt=-1,_t=-1,vt=-1,yt=-1,bt=!1,G=-1,xt=-1,St=-1,Ct=0,wt={selection:!1,commands:!1,dev:!1,idle:!1,groupMask:0},Tt=null,Et=new Uint8Array(ix),en=new Float32Array(ix),tn=new Float32Array(ix),nn=new Float32Array(ix).fill(9),rn=new Uint8Array(ax),an=new Float32Array(ax),on=new Float32Array(ax),sn=new Float32Array(ax).fill(9),cn=new Map,ln=32;function un(e,t,n){r8(i,e,t,n,o),g=i.u;for(let e=0;e<fe.length;e++)fe[e][0].size=fe[e][1]*g;ue.strokeWidth=Math.max(1.5,2*g);let r=Math.ceil(22*g);_.place(i.resources,r),v.place(i.clock,r),y.place(i.dev,r),b.place(i.minimap,r),x.place(i.map,0),S.place(i.selection,r),w.place(i.card,r),E.place(i.idle,r),dn.x=i.group0.x,dn.y=i.group0.y,dn.w=i.groupStep*10,dn.h=i.group0.h,C.place(dn,Math.ceil(8*g)),cn.clear(),ln=Math.round(32*Math.max(1,g)),pe=_e=ve=ye=it=ot=dt=-1,lt=-2,W=-1,ft=null,pt=``,xe=1e9}let dn={x:0,y:0,w:0,h:0},fn={x:0,y:0,w:0,h:0},pn={x:0,y:0,w:0,h:0};function mn(e){if(!_.dirty&&e.crystal===pe&&e.flux===me&&e.supplyUsed===he&&e.supplyCap===ge)return;pe=e.crystal,me=e.flux,he=e.supplyUsed,ge=e.supplyCap;let t=_.begin();m8(t,i.resources,g,9*g);let n=i.resources.y+i.resources.h/2,r=Math.round(19*g),a=Math.round(13*g),o=Math.round(9*g),s=i.resCrystal.x+a;db(t,w6,s,Math.round(n-r/2),r,_8),g3(t,a6,p.clear().int(e.crystal,1,44),s+r+o,n,k),g8(t,i.resFlux.x,i.resources.y+9*g,i.resources.y+i.resources.h-9*g,Q.lineStrong,Math.max(1,g)),s=i.resFlux.x+a,db(t,T6,s,Math.round(n-r/2),r,v8),g3(t,a6,p.clear().int(e.flux,1,44),s+r+o,n,k),g8(t,i.resSupply.x,i.resources.y+9*g,i.resources.y+i.resources.h-9*g,Q.lineStrong,Math.max(1,g)),s=i.resSupply.x+a,db(t,E6,s,Math.round(n-r/2),r,y8);let c=e.supplyCap>0&&e.supplyUsed>=e.supplyCap;s+=r+o,s+=g3(t,a6,p.clear().int(e.supplyUsed),s,n,c?j:k),g3(t,a6,p.clear().ch(47).int(e.supplyCap),s+2*g,n+1.5*g,A)}function hn(e){let t=Math.floor(e.clock);if(!v.dirty&&t===_e)return;_e=t;let n=v.begin();m8(n,i.clock,g,8*g);let r=i.clock.y+i.clock.h/2,a=Math.round(18*g);p.clear().clock(t);let o=h3(a6,p,M),s=a+9*g+o,c=Math.round(i.clock.x+(i.clock.w-s)/2);db(n,v6,c,Math.round(r-a/2),a),g3(n,a6,p,c+a+9*g,r,M)}function gn(e){if(!e.dev.visible||!y.dirty&&h-ve<.25)return;ve=h;let t=y.begin(),n=i.dev;t.fillStyle=`rgba(14,15,17,0.78)`,p8(t,n.x,n.y,n.w,n.h,6*g),t.fill(),t.fillStyle=Q.goldDim,t.fillRect(n.x+6*g,n.y,n.w-6*g,Math.max(1,Math.round(g))),_n=t,yn=n.y+n.h/2+.5*g,vn=n.x+12*g,bn(`FRAME`,e.dev.frameMs,2,` ms`),bn(`GPU`,e.dev.gpuMs,2,` ms`),bn(`UNITS`,e.dev.unitCount,0,``),bn(`HUD`,f.cpuMs,2,` ms`)}let _n=r,vn=0,yn=0;function bn(e,t,n,r){vn+=p3(_n,s6,e,vn,yn,I)+6*g,p.clear().fixed(t,n),r&&p.str(r),g3(_n,s6,p,vn,yn,L),vn+=h3(s6,p.clear().str(n?`00.00`:`0000`).str(r),L)+12*g}function xn(e){let t=e.minimap;if(!b.dirty&&t.imageVersion===ye)return;if(t.image&&t.imageVersion!==ye){be||=document.createElement(`canvas`),be.width=t.image.width,be.height=t.image.height;let e=new ImageData(new Uint8ClampedArray(t.image.data),t.image.width,t.image.height);be.getContext(`2d`).putImageData(e,0,0)}ye=t.imageVersion;let n=b.begin();m8(n,i.minimap,g,11*g);let r=i.map;n.save(),p8(n,r.x,r.y,r.w,r.h,6*g),n.clip(),n.fillStyle=`#101214`,n.fillRect(r.x,r.y,r.w,r.h),t.image&&be&&(n.imageSmoothingEnabled=!0,n.imageSmoothingQuality=`high`,n.translate(r.x+(s?r.w:0),r.y+(c?r.h:0)),n.scale(s?-1:1,c?-1:1),n.drawImage(be,0,0,r.w,r.h),n.setTransform(1,0,0,1,-b.x,-b.y));let a=n.createRadialGradient(r.x+r.w/2,r.y+r.h/2,r.w*.38,r.x+r.w/2,r.y+r.h/2,r.w*.78);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,0.5)`),n.fillStyle=a,n.fillRect(r.x,r.y,r.w,r.h),n.restore(),n.strokeStyle=`rgba(0,0,0,0.8)`,n.lineWidth=1,p8(n,r.x+.5,r.y+.5,r.w-1,r.h-1,6*g),n.stroke()}let Sn=(e,t)=>i.map.x+(s?.5-e/t:.5+e/t)*i.map.w,Cn=(e,t)=>i.map.y+(c?.5-e/t:.5+e/t)*i.map.h;function wn(e,t){if((xe+=t)<.066&&!x.dirty)return;xe=0;let n=x.begin(),r=e.minimap,i=r.unitCount,a=r.worldSize,o=Math.max(2,Math.round(3.2*g)),s=o/2;n.fillStyle=`rgba(0,0,0,0.75)`;for(let e=0;e<i;e++)n.fillRect(Math.round(Sn(r.unitX[e],a)-s)-1,Math.round(Cn(r.unitZ[e],a)-s)-1,o+2,o+2);for(let e=h2.length;e>=0;e--){n.fillStyle=e<h2.length?h2[e].bright:g2.bright;for(let t=0;t<i;t++)(r.unitTeam[t]<h2.length?r.unitTeam[t]:h2.length)===e&&n.fillRect(Math.round(Sn(r.unitX[t],a)-s),Math.round(Cn(r.unitZ[t],a)-s),o,o)}}function Tn(e,t){let n=e.minimap,a=n.worldSize,o=i.map;r.drawImage(x.c,x.x,x.y),r.save(),r.beginPath(),r.rect(o.x,o.y,o.w,o.h),r.clip();let s=n.view;r.beginPath(),r.moveTo(Sn(s[0],a),Cn(s[1],a)),r.lineTo(Sn(s[2],a),Cn(s[3],a)),r.lineTo(Sn(s[4],a),Cn(s[5],a)),r.lineTo(Sn(s[6],a),Cn(s[7],a)),r.closePath(),r.lineJoin=`miter`,r.strokeStyle=`rgba(0,0,0,0.6)`,r.lineWidth=Math.max(2,2.6*g)+1,r.stroke(),r.strokeStyle=Q.ivory,r.lineWidth=Math.max(1,1.4*g),r.stroke();for(let e=0;e<ax;e++){if(sn[e]>=sx)continue;let n=sn[e]/sx;sn[e]+=t;let i=Sn(an[e],a),o=Cn(on[e],a),s=rn[e]===1?Q.danger:rn[e]===2?Q.ivory:Q.amber;r.strokeStyle=s,r.fillStyle=s;for(let e=0;e<2;e++){let t=n*2-e*.5;t<=0||t>=1||(r.globalAlpha=(1-t)*.95,r.lineWidth=Math.max(1.5,2*g),r.beginPath(),r.arc(i,o,(3+t*22)*g,0,6.2832),r.stroke())}r.globalAlpha=Math.min(1,(1-n)*3);let c=2.6*g;r.beginPath(),r.moveTo(i,o-c),r.lineTo(i+c,o),r.lineTo(i,o+c),r.lineTo(i-c,o),r.closePath(),r.fill()}r.restore()}function En(e){if(e.idleCount<=0||!E.dirty&&e.idleCount===dt)return;dt=e.idleCount;let t=E.begin(),n=i.idle;m8(t,n,g,6*g);let r=Math.round(16*g),a=n.y+n.h/2;db(t,eb,n.x+Math.round(9*g),Math.round(a-r/2),r,w8),g3(t,a6,p.clear().int(e.idleCount),n.x+9*g+r+6*g,a,de)}let er=e=>Math.max(0,Math.min(32,Math.ceil(e*32))),tr=e=>e>.66?E8:e>.33?ex:tx;function nr(e,t,n,r,a){let o=i.tile0.x+t%12*i.tileStepX,s=i.tile0.y+Math.floor(t/12)*i.tileStepY,c=i.tile0.w,l=i.tile0.h;e.fillStyle=a?`#2b2d33`:`#1c1d21`,e.fillRect(o,s,c,l),e.fillStyle=a?`rgba(239,230,210,0.5)`:`rgba(239,230,210,0.09)`,e.fillRect(o,s,c,1),e.fillStyle=`rgba(0,0,0,0.45)`,e.fillRect(o,s+l-1,c,1);let u=tr(r),d=Math.round(Math.min(c-4*g,l-8*g));db(e,n.mark,o+Math.round((c-d)/2),s+Math.round(2*g),d,u);let f=Math.max(2,Math.round(3*g)),p=o+Math.round(3*g),m=c-Math.round(3*g)*2,h=s+l-f-Math.round(3*g);e.fillStyle=`#08090a`,e.fillRect(p-1,h-1,m+2,f+2),e.fillStyle=r>.66?_2(0).bright:r>.33?Q.amber:Q.danger,e.fillRect(p,h,Math.max(1,Math.round(m*r)),f)}function rr(e){let t=S.begin(),n=i.selection,r=e.selection;if(m8(t,n,g,11*g),r.count===1){let e=a[r.type[0]]??a[0],o=r.health[0],s=i.portrait,c=_2(0);t.save(),p8(t,s.x,s.y,s.w,s.h,7*g),t.clip();let l=t.createLinearGradient(s.x,s.y,s.x+s.w*.4,s.y+s.h);l.addColorStop(0,`#3b4a48`),l.addColorStop(1,`#161b1c`),t.fillStyle=l,t.fillRect(s.x,s.y,s.w,s.h);let u=t.createRadialGradient(s.x+s.w*.78,s.y+s.h*.2,0,s.x+s.w*.78,s.y+s.h*.2,s.w*.8);u.addColorStop(0,`rgba(255,190,90,0.42)`),u.addColorStop(1,`rgba(255,170,50,0)`),t.fillStyle=u,t.fillRect(s.x,s.y,s.w,s.h),db(t,e.portrait,s.x+Math.round(+g),s.y+Math.round(2*g),s.w-Math.round(+g),ir),t.restore(),t.strokeStyle=`rgba(0,0,0,0.7)`,t.lineWidth=1,p8(t,s.x-.5,s.y-.5,s.w+1,s.h+1,7*g),t.stroke(),t.strokeStyle=`rgba(200,164,92,0.55)`,p8(t,s.x+.5,s.y+.5,s.w-1,s.h-1,7*g),t.stroke();let d=s.x+s.w+Math.round(16*g),f=n.x+n.w-Math.round(16*g),m=n.y+Math.round(36*g),h=d+p3(t,a6,e.index,d,m,R)+9*g;h+=p3(t,a6,e.name.toUpperCase(),h,m,z)+16*g,p3(t,s6,e.role.toUpperCase(),h,m,P);let _=Math.max(0,Math.ceil(o*e.maxHealth-1e-6));p.clear().ch(47).int(e.maxHealth);let v=g3(t,a6,p,f,m,ee);g3(t,a6,p.clear().int(_),f-v-3*g,m,B);let y=n.y+Math.round(46*g),b=Math.round(9*g),x=f-d;h8(t,d-1,y-1,x+2,b+2);let S=e.segments,C=Math.max(1,Math.round(1.5*g)),w=Math.round(x*Math.max(0,Math.min(1,o)));t.fillStyle=o>.66?c.bright:o>.33?Q.amber:Q.danger,t.fillRect(d,y,w,b),t.fillStyle=`rgba(255,255,255,0.28)`,t.fillRect(d,y,w,Math.max(1,Math.round(1.5*g))),t.fillStyle=`rgba(0,0,0,0.25)`,t.fillRect(d,y+b-Math.max(1,Math.round(2*g)),w,Math.max(1,Math.round(2*g))),t.fillStyle=`#0a0b0c`;for(let e=1;e<S;e++)t.fillRect(d+Math.round(x*e/S)-Math.floor(C/2),y,C,b);let T=n.y+Math.round(71*g),E=n.y+Math.round(87*g),D=x/5,O=(e,n,r,i,a)=>{let o=d+Math.round(D*e);e>0&&g8(t,o-10*g,T-8*g,E+1*g,Q.line,Math.max(1,g)),p3(t,s6,n,o,T,N),p.clear().fixed(r,i),a&&p.str(a),g3(t,s6,p,o,E,F)};O(0,`DAMAGE`,e.damage,0,``),O(1,`RANGE`,e.range,0,` m`),O(2,`SPEED`,e.speed,1,``),O(3,`ARMOR`,e.armor,0,``),O(4,`RELOAD`,e.cooldown,1,` s`);return}let o=n.x+Math.round(17*g);g3(t,a6,p.clear().int(r.count),o,n.y+Math.round(46*g),te);let s=n.y+Math.round(67*g);for(let e=0;e<rt&&e<2;e++){let n=a[tt[e]]??a[0],r=o+p3(t,a6,n.index,o,s,ne)+6*g;r+=p3(t,a6,n.name.toUpperCase(),r,s,re)+6*g,rt>1&&(p.clear().ch(215).int(nt[e]),g3(t,s6,p,r,s,ie)),s+=Math.round(17*g)}rt===1&&p3(t,s6,`SELECTED`,o,s-+g,N),g8(t,i.tile0.x-13*g,n.y+16*g,n.y+n.h-16*g,Q.lineStrong,Math.max(1,g));for(let e=0;e<we;e++){let n=Ee[e],i=r.health[n];nr(t,e,a[r.type[n]]??a[0],i,e===_t),et[e]=er(i)}if(Te>0){let e=i.tile0.x+11*i.tileStepX,n=i.tile0.y+1*i.tileStepY;t.fillStyle=`#16171a`,t.fillRect(e,n,i.tile0.w,i.tile0.h),g3(t,a6,p.clear().ch(43).int(Te),e+i.tile0.w/2-+g,n+i.tile0.h/2,le)}}let ir=function(e){return l6({team:e.base})}(_2(0));function ar(e){let t=e.selection,n=t.count;if(wt.selection=n>0,n===0){W=0;return}let r=n|0;for(let e=0;e<n;e++)r=Math.imul(r,33)+t.type[e]|0;let i=S.dirty;if(n!==W||r!==Se){W=n,Se=r,i=!0,rt=0;for(let e=0;e<n;e++){let n=t.type[e],r=0;for(;r<rt&&tt[r]!==n;)r++;if(r===rt){if(rt>=cx)continue;tt[r]=n,nt[r]=0,rt++}nt[r]++}for(let e=1;e<rt;e++)for(let t=e;t>0&&tt[t-1]>tt[t];t--){let e=tt[t];tt[t]=tt[t-1],tt[t-1]=e;let n=nt[t];nt[t]=nt[t-1],nt[t-1]=n}we=n>24?23:n,Te=n-we;let e=0;for(let r=0;r<rt&&e<we;r++)for(let i=0;i<n&&e<we;i++)t.type[i]===tt[r]&&(Ee[e++]=i);Ce=-1}if(n===1){let n=a[t.type[0]]??a[0],r=Math.ceil(t.health[0]*n.maxHealth-1e-6);r!==Ce&&(Ce=r,i=!0),i&&rr(e);return}if(_t!==G&&(i=!0,G=_t),i){rr(e);return}let o=null;for(let e=0;e<we;e++){let n=Ee[e],r=er(t.health[n]);r!==et[e]&&(o===null&&(o=S.g).setTransform(1,0,0,1,-S.x,-S.y),nr(o,e,a[t.type[n]]??a[0],t.health[n],e===_t),et[e]=r)}}function or(e){let t=e.groups.count,n=0,r=e.groups.active+2|0;for(let e=0;e<10;e++)t[e]>0&&(n|=1<<e),r=Math.imul(r,131)+t[e]|0;if(r=Math.imul(r,131)+vt+1|0,at=n,wt.groupMask=n,!C.dirty&&r===it)return;it=r;let a=C.begin(),o=0,s=i.group0.w,c=i.group0.h,l=Math.round(5*g);for(let r=0;r<10;r++){let u=(r+1)%10;if(!(n&1<<u))continue;let d=i.group0.x+o*i.groupStep,f=i.group0.y,m=u===e.groups.active,h=u===vt;o++,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-l,f+c),a.lineTo(d,f+c),a.closePath(),a.fillStyle=m?`rgba(52,47,36,0.95)`:h?`rgba(40,42,48,0.95)`:`rgba(18,19,22,0.9)`,a.fill(),a.strokeStyle=Q.keyline,a.lineWidth=1,a.stroke(),a.fillStyle=m?Q.goldBright:`rgba(200,164,92,0.45)`,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-.4*g,f+Math.max(1,Math.round((m?2:1)*g))),a.lineTo(d+l-.4*g,f+Math.max(1,Math.round((m?2:1)*g))),a.closePath(),a.fill();let _=f+c/2+.5*g;g3(a,a6,p.clear().int(u),d+l+5*g,_,V),ae.fill=m?Q.ivory:Q.ivoryDim,g3(a,s6,p.clear().int(t[u]),d+s-l-4*g,_,ae)}}function sr(e,t,n,r){p8(e,t.x+r,t.y+r,t.w-r*2,t.h-r*2,n)}function cr(e){if(wt.commands=ct.length>0,!wt.commands)return;let t=-1;if(e.armed!==null)for(let n=0;n<ct.length;n++)ct[n].id===e.armed&&(t=n);St>=0&&h>Ct&&(St=-1);let n=yt>=0&&yt===gt?yt:St,r=(gt+1|n+1<<5|t+1<<10)^Math.imul(e.commandsDisabled+1,0x9e3779b1);if(!w.dirty&&r===ot&&ct===st)return;ot=r,st=ct;let a=w.begin();m8(a,i.card,g,11*g);let o=6*g,s=Math.round(30*g);for(let r=0;r<i.buttonCount&&r<ct.length;r++){let c=i.buttons[r],l=ct[r],u=!!(e.commandsDisabled&1<<r),d=r===t,f=!u&&r===n,p=!u&&r===gt,m=a.createLinearGradient(0,c.y,0,c.y+c.h);u?(m.addColorStop(0,`#191a1d`),m.addColorStop(1,`#151619`)):f?(m.addColorStop(0,`#15161a`),m.addColorStop(1,`#1f2126`)):d?(m.addColorStop(0,`#4a3415`),m.addColorStop(1,`#2a1d0e`)):p?(m.addColorStop(0,`#3c3f47`),m.addColorStop(1,`#282a30`)):(m.addColorStop(0,`#2c2e34`),m.addColorStop(1,`#1e2024`)),a.fillStyle=m,sr(a,c,o,0),a.fill(),a.lineWidth=1,a.strokeStyle=`rgba(0,0,0,0.75)`,sr(a,c,o,-.5),a.stroke(),d?(a.save(),a.shadowColor=Q.amberGlow,a.shadowBlur=10*g,a.strokeStyle=Q.amber,a.lineWidth=Math.max(1,Math.round(1.5*g)),sr(a,c,o,a.lineWidth/2),a.stroke(),a.restore()):u||(a.strokeStyle=p?`rgba(239,230,210,0.55)`:`rgba(239,230,210,0.13)`,sr(a,c,o,.5),a.stroke(),f||(a.fillStyle=p?`rgba(255,255,255,0.20)`:`rgba(255,255,255,0.10)`,a.fillRect(c.x+o+1,c.y+1,c.w-o-2,1)));let h=f?Math.round(g):0,_=c.x+Math.round((c.w-s)/2),v=c.y+Math.round((c.h-s)/2+3*g)+h;d&&(a.save(),a.shadowColor=Q.amberGlow,a.shadowBlur=8*g),db(a,l.icon,_,v,s,u?C8:d?S8:p?x8:b8),d&&a.restore(),l.hotkey?p3(a,s6,l.hotkey,c.x+6*g,c.y+14*g+h,u?oe:H):db(a,tb,c.x+Math.round(3*g),c.y+Math.round(3.5*g)+h,Math.round(14*g),u?C8:T8)}}function lr(){let e=wt.commands&&gt>=0&&gt<ct.length?gt:-1;if(e===lt&&ct===ut&&!T.dirty||(lt=e,ut=ct,e<0))return;let t=ct[e],n=Math.round(292*g),r=Math.round(13*g),a=Math.round(18*g),o=_3(o6,t.description,U,n-r*2),s=Math.round(r+22*g+8*g+o.length*a+r-5*g);fn.w=n,fn.h=s,fn.x=i.tipX-n,fn.y=i.tipY-s,T.place(fn,Math.ceil(22*g));let c=T.begin();m8(c,fn,g,9*g);let l=fn.x+r,u=fn.y+r,d=p3(c,a6,t.name.toUpperCase(),l,u+15*g,se),f=Math.round(18*g),p=fn.x+n-r,m=u+Math.round(+g);if(t.hotkey){let e=Math.max(f,Math.round(d3(s6,t.hotkey,ce)+12*g));c.fillStyle=`rgba(200,164,92,0.14)`,c.fillRect(p-e,m,e,f),c.strokeStyle=Q.goldDim,c.lineWidth=1,c.strokeRect(p-e+.5,m+.5,e-1,f-1),p3(c,s6,t.hotkey,p-e/2,m+f/2+.5,ce)}else db(c,tb,p-Math.round(18*g),m-Math.round(+g),Math.round(20*g),T8);c.fillStyle=Q.line,c.fillRect(l,u+Math.round(24*g),n-r*2,1),c.fillStyle=Q.amber,c.fillRect(l,u+Math.round(24*g),Math.min(d,n-r*2),Math.max(1,Math.round(g)));let h=u+Math.round(24*g)+Math.round(19*g);for(let e of o)p3(c,o6,e,l,h,U),h+=a}function ur(e){let t=cn.get(e);if(t)return t;let n=Math.round(34*g),r=Math.max(3,Math.round(4.5*g)),i=n+4,a=r+4,o=h2.length+1,s=document.createElement(`canvas`);s.width=i*(n+1),s.height=a*o;let c=s.getContext(`2d`),l=Math.max(1,Math.round(g));for(let t=0;t<o;t++){let o=t<h2.length?h2[t]:g2;for(let s=0;s<=n;s++){let u=s*i,d=t*a;c.fillStyle=`rgba(0,0,0,0.9)`,c.fillRect(u+1,d+1,i-2,a-2),c.fillStyle=`rgba(0,0,0,0.35)`,c.fillRect(u,d,i,a),c.fillStyle=o.deep,c.globalAlpha=.55,c.fillRect(u+2,d+2,n,r),c.globalAlpha=1,c.fillStyle=o.bright,c.fillRect(u+2,d+2,s,r),c.fillStyle=`rgba(255,255,255,0.38)`,c.fillRect(u+2,d+2,s,1),c.fillStyle=`rgba(0,0,0,0.9)`;for(let t=1;t<e;t++)c.fillRect(u+2+Math.round(n*t/e)-(l>>1),d+2,l,r)}}return t={c:s,cw:i,ch:a,inner:n},cn.set(e,t),t}function dr(e){let t=e.units,n=t.count;if(n===0)return;let{c:i,cw:o,ch:s,inner:c}=ur((a[0]??u8).segments),d=Math.round(3*g),f=1/(u-l),p=h2.length;for(let e=0;e<n;e++){let n=t.health[e],a=t.flags[e];if(n<=0||n>=.999&&!(a&3))continue;let u=1-(t.dist[e]-l)*f;if(u<=.03)continue;u>1&&(u=1),a&3||(u*=.9);let m=Math.ceil(n*c);m>c&&(m=c),m<1&&(m=1);let h=t.team[e]<p?t.team[e]:p;r.globalAlpha=u,r.drawImage(i,m*o,h*s,o,s,Math.round(t.x[e]-o/2),Math.round(t.y[e]-s-d),o,s)}r.globalAlpha=1}function fr(e){let t=e.dragBox;if(!t.active)return;let n=Math.round(Math.min(t.x0,t.x1)),i=Math.round(Math.min(t.y0,t.y1)),a=Math.round(Math.max(t.x0,t.x1)),o=Math.round(Math.max(t.y0,t.y1)),s=a-n,c=o-i;if(s<3&&c<3)return;r.fillStyle=`rgba(230,247,184,0.075)`,r.fillRect(n,i,s,c);let l=Math.max(1,Math.round(1.25*g));r.strokeStyle=`rgba(0,0,0,0.55)`,r.lineWidth=l+2,r.strokeRect(n+.5,i+.5,s-1,c-1),r.strokeStyle=`rgba(232,246,190,0.85)`,r.lineWidth=l,r.strokeRect(n+l/2,i+l/2,s-l,c-l);let u=Math.min(Math.round(9*g),s/2,c/2),d=Math.max(2,Math.round(2.5*g));r.fillStyle=nx,r.fillRect(n,i,u,d),r.fillRect(n,i,d,u),r.fillRect(a-u,i,u,d),r.fillRect(a-d,i,d,u),r.fillRect(n,o-d,u,d),r.fillRect(n,o-u,d,u),r.fillRect(a-u,o-d,u,d),r.fillRect(a-d,o-u,d,u)}function pr(e,t,n){r.beginPath();for(let i=0;i<4;i++){let a=.7854+i*1.5708,o=Math.cos(a),s=Math.sin(a),c=-s,l=o;r.moveTo(o*(e+t)+c*n,s*(e+t)+l*n),r.lineTo(o*e,s*e),r.lineTo(o*(e+t)-c*n,s*(e+t)-l*n)}}function mr(e,t){let n=e.markers;for(let e=0;e<n.count;e++)hr(n.kind[e],n.x[e],n.y[e]);n.count=0;let i=e.groundSquash;for(let e=0;e<ix;e++){let n=nn[e];if(n>=ox)continue;nn[e]=n+t;let a=n/ox,o=1-(1-a)*(1-a)*(1-a),s=Et[e],c=s===1,l=a<.55?1:1-(a-.55)/.45,u=c?Q.danger:s===2?_2(0).bright:nx,d=c?Q.amber:Q.ivory;r.save(),r.translate(Math.round(en[e]),Math.round(tn[e])),r.scale(g,g*i),r.globalAlpha=l,r.lineJoin=`miter`,r.lineCap=`butt`,pr(30-20*o,9,6.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.6,r.stroke(),r.strokeStyle=u,r.lineWidth=3,r.stroke(),r.globalAlpha=l*(1-o)*.9,r.beginPath(),r.arc(0,0,8+30*o,0,6.2832),r.strokeStyle=u,r.lineWidth=1.6,r.stroke(),r.globalAlpha=l;let f=4.2*(1-.35*o);r.beginPath(),c?(r.moveTo(-f*1.5,-f*1.5),r.lineTo(f*1.5,f*1.5),r.moveTo(f*1.5,-f*1.5),r.lineTo(-f*1.5,f*1.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.4,r.stroke(),r.strokeStyle=d,r.lineWidth=2.8,r.stroke()):(r.moveTo(0,-f*1.2),r.lineTo(f*1.2,0),r.lineTo(0,f*1.2),r.lineTo(-f*1.2,0),r.closePath(),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=2.6,r.stroke(),r.fillStyle=d,r.fill()),r.restore()}}function hr(e,t,n){let r=0,i=-1;for(let e=0;e<ix;e++){if(nn[e]>=ox){r=e,i=1e9;break}nn[e]>i&&(i=nn[e],r=e)}Et[r]=e,en[r]=t,tn[r]=n,nn[r]=0}function gr(e,t,n){let r=0,i=-1;for(let e=0;e<ax;e++){if(sn[e]>=sx){r=e;break}sn[e]>i&&(i=sn[e],r=e)}rn[r]=e,an[r]=t,on[r]=n,sn[r]=0}function _r(e,t){let i=e.cursor,a=i.mode;if(t?a=`default`:a!==`invalid`&&e.armed!==null&&(a=e.armed===`attackMove`?`attack`:e.armed===`patrol`?`patrol`:`move`),e.armed!==null&&!t&&i.visible){if(e.armed!==ft||D.dirty){ft=e.armed;let t=function(e){return e===`attackMove`?`ATTACK-MOVE`:e===`patrol`?`PATROL`:e===`move`?`MOVE`:e.toUpperCase()}(e.armed);ue.fill=e.armed===`attackMove`?Q.amberHot:Q.ivory,pn.w=Math.ceil(d3(s6,t,ue))+8,pn.h=Math.ceil(16*g),pn.x=0,pn.y=0,D.place(pn,0);let n=D.begin();n.setTransform(1,0,0,1,0,0),p3(n,s6,t,4,pn.h/2,ue)}r.drawImage(D.c,Math.round(i.x-pn.w/2),Math.round(i.y+20*g))}if(n.softwareCursor)i.visible&&xb(r,a,i.x,i.y,ln);else if(d){let e=wb(a,ln>64?64:ln);e!==pt&&(pt=e,d.style.cursor=e)}}function vr(e,t){mt=e,ht=t,gt=wt.commands?a8(i,e,t):-1,_t=wt.selection&&W>1?o8(i,we,e,t):-1,(vt=at?s8(i,at,e,t):-1)!==xt&&(xt=vt,it=-1)}function yr(e,t){return i8(i,wt,e,t)}function br(e,n,r){let a=Tt?Tt.minimap.worldSize:1;c8(i,a,s,c,e,n,m),r?t.onMinimapOrder?.(m[0],m[1]):t.onMinimapNavigate?.(m[0],m[1])}function xr(e,n,r,a=!1){vr(e,n);let o=yr(e,n);return o!==null&&(o===`minimap`?e8(i.map,e,n)&&(r===0?(bt=!0,br(e,n,!1)):r===2&&br(e,n,!0)):r===0&&(o===`commands`?gt>=0&&!(Tt&&Tt.commandsDisabled&1<<gt)&&(yt=gt):o===`selection`?_t>=0&&t.onSelectTile?.(Ee[_t],a):o===`groups`?vt>=0&&t.onControlGroup?.(vt):o===`idle`&&t.onIdle?.()),!0)}function Sr(e,t){return vr(e,t),bt?(br(e,t,!1),!0):yt>=0}function Cr(e,n,r){if(r!==0)return yr(e,n)!==null;if(vr(e,n),bt)return bt=!1,!0;if(yt>=0){let e=yt;return yt=-1,e===gt&&e<ct.length&&t.onCommand?.(ct[e].id),!0}return yr(e,n)!==null}function wr(e){r.drawImage(e.c,e.x,e.y)}return un(e.width,e.height,0),{render:function(t,n){let a=performance.now();Tt=t,h+=n;let o=e.width,s=e.height;ct=t.commands??(t.selection.count>0?l8:rx),(o!==i.width||s!==i.height||Math.min(ct.length,i.buttons.length)!==i.buttonCount)&&un(o,s,ct.length),wt.dev=t.dev.visible,wt.idle=t.idleCount>0,wt.commands=ct.length>0,wt.selection=t.selection.count>0,t.cursor.visible&&(t.cursor.x!==mt||t.cursor.y!==ht)&&!bt&&vr(t.cursor.x,t.cursor.y);for(let e=0;e<t.minimap.pings.count;e++)gr(t.minimap.pings.kind[e],t.minimap.pings.x[e],t.minimap.pings.z[e]);t.minimap.pings.count=0,mn(t),hn(t),gn(t),xn(t),wn(t,n),En(t),ar(t),or(t),cr(t),lr(),r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.clearRect(0,0,o,s),mr(t,n),dr(t),fr(t),wr(_),wr(v),wt.dev&&wr(y),wr(b),Tn(t,n),wt.idle&&wr(E),at&&wr(C),wt.selection&&wr(S),wt.commands&&(wr(w),lt>=0&&wr(T)),_r(t,t.cursor.visible&&yr(t.cursor.x,t.cursor.y)!==null);let c=performance.now()-a;f.frames++,f.cpuMs+=(c-f.cpuMs)*(f.frames<20?1/f.frames:.05),c>f.maxMs&&(f.maxMs=c)},hitTest:yr,pointerDown:xr,pointerMove:Sr,pointerUp:Cr,attach:function(){let t=e.getBoundingClientRect(),n=()=>{t=e.getBoundingClientRect()},r=n=>(n.clientX-t.left)*e.width/(t.width||1),i=n=>(n.clientY-t.top)*e.height/(t.height||1),a=e=>{n(),xr(r(e),i(e),e.button,e.shiftKey)&&(e.stopPropagation(),e.preventDefault())},o=e=>{Sr(r(e),i(e))&&(bt||yt>=0)&&e.stopPropagation()},s=e=>{Cr(r(e),i(e),e.button)&&e.stopPropagation()},c=r=>{let i=r;n(),yr((i.clientX-t.left)*e.width/(t.width||1),(i.clientY-t.top)*e.height/(t.height||1))!==null&&r.preventDefault()};return window.addEventListener(`pointerdown`,a,!0),window.addEventListener(`pointermove`,o,!0),window.addEventListener(`pointerup`,s,!0),window.addEventListener(`contextmenu`,c,!0),window.addEventListener(`resize`,n),()=>{window.removeEventListener(`pointerdown`,a,!0),window.removeEventListener(`pointermove`,o,!0),window.removeEventListener(`pointerup`,s,!0),window.removeEventListener(`contextmenu`,c,!0),window.removeEventListener(`resize`,n)}},spawnMarker:hr,ping:gr,flashCommand(e){for(let t=0;t<ct.length;t++)ct[t].id===e&&(St=t,Ct=h+.12)},setUnitTypes(e){a=e;for(let e of O)e.dirty=!0;W=-1,cn.clear()},layout:i,stats:f,dispose(){d&&(d.style.cursor=``);for(let e of O)e.c.width=e.c.height=1;cn.clear()}}}var ux={crystal:450,flux:125,supplyCap:60,supplyCapLarge:200},dx=[0,1,2],fx=[`move`,`attackMove`,`stop`,`hold`,`patrol`],px=class{hud;state;visible=!0;canvas;game;cam;view;controls;minimap;hudPress=!1;wasArmed=null;ray=new Float32Array(3);detach;cleared=!0;constructor(e,t,n,r,i,a,o,s={}){this.canvas=e,this.game=n,this.cam=r,this.view=i,this.controls=a,this.minimap=o;let c=a.input;this.hud=lx(e,{onCommand:e=>{fx.includes(e)&&a.command(e)},onMinimapNavigate:(e,t)=>r.lookAt(e,t),onMinimapOrder:(e,t)=>a.orderAt(c.armed&&c4(c.armed)?c.armed:`move`,e,t,!1),onSelectTile:(e,t)=>this.selectTile(e,t),onControlGroup:e=>{n.recallGroup(e)},onIdle:()=>n.selectIdle(0)},{softwareCursor:s.softwareCursor??!1,cursorTarget:t});let l=this.state=d8(n.maxUnits,n.maxUnits);l.dragBox=c.box,l.minimap.worldSize=n.world.size,l.minimap.image=o.image,l.dev.visible=s.dev??!1,l.crystal=ux.crystal,l.flux=ux.flux,i.overlay=l.units,i.groundMarkers=!1,a.onOrder=(e,t,r,i)=>{this.hud.flashCommand(e),t>=0&&r===r?this.hud.spawnMarker(dx[t]??0,r,i):t>=0&&this.hud.ping(2,n.markers.x[n.markers.count-1],n.markers.z[n.markers.count-1])},this.detach=this.attach()}dispose(){this.detach(),this.hud.dispose(),this.view.overlay=null,this.view.groundMarkers=!0,this.controls.onOrder=null}overInterface(){let e=this.controls.input;return this.visible&&e.mouseX>=0&&this.hud.hitTest(e.mouseX,e.mouseY)!==null}attach(){let e=this.canvas,t=this.hud,n=e.getBoundingClientRect(),r=t=>(t.clientX-n.left)*e.width/(n.width||1),i=t=>(t.clientY-n.top)*e.height/(n.height||1),a=a=>{this.visible&&(n=e.getBoundingClientRect(),t.pointerDown(r(a),i(a),a.button,a.shiftKey)&&(this.hudPress=!0,a.stopPropagation(),a.preventDefault()))},o=e=>{this.visible&&t.pointerMove(r(e),i(e))},s=e=>{this.visible&&(t.pointerUp(r(e),i(e),e.button),this.hudPress&&(this.hudPress=!1,e.stopPropagation()))},c=a=>{this.visible&&(n=e.getBoundingClientRect(),t.hitTest(r(a),i(a))!==null&&a.preventDefault())};return window.addEventListener(`pointerdown`,a,!0),window.addEventListener(`pointermove`,o,!0),window.addEventListener(`pointerup`,s,!0),window.addEventListener(`contextmenu`,c,!0),()=>{window.removeEventListener(`pointerdown`,a,!0),window.removeEventListener(`pointermove`,o,!0),window.removeEventListener(`pointerup`,s,!0),window.removeEventListener(`contextmenu`,c,!0)}}selectTile(e,t){let n=this.game,r=n.view.slotEnd,i=0;for(let a=0;a<r;a++)if(n.selected[a]&&n.vis[a]===fs.Alive&&i++===e){t?n.setSelected(a,!1):(n.clearSelection(),n.setSelected(a,!0));return}}resize(e,t){this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t)}frame(e,t,n){if(!this.visible){this.cleared||=(this.canvas.getContext(`2d`).clearRect(0,0,this.canvas.width,this.canvas.height),!0);return}this.cleared=!1;let r=this.state,i=this.game,a=i.view,o=this.cam,s=this.controls.input,c=i.sim.unitDefs,l=a.slotEnd,u=this.canvas.width,d=this.canvas.height,f=0,p=0,m=0,h=0,g=r.selection,_=r.minimap;for(let e=0;e<l;e++){if(!a.alive[e])continue;let t=a.team[e];_.unitX[h]=a.x[e],_.unitZ[h]=a.z[e],_.unitTeam[h]=t,h++,t===0&&(f++,a.state[e]===bi.Idle&&a.order[e]===K.None&&p++,i.selected[e]&&m<g.type.length&&(g.type[m]=0,g.health[m]=a.hp[e]/c[a.kind[e]].hp,m++))}_.unitCount=h,g.count=m,r.supplyUsed=f,r.supplyCap=f>ux.supplyCap?ux.supplyCapLarge:ux.supplyCap,r.clock=a.tick/60,r.idleCount=p;for(let e=0;e<10;e++)r.groups.count[e]=i.groupCount[e];r.groups.active=i.activeGroup;let v=s.armed;v!==this.wasArmed&&(v&&this.hud.flashCommand(v),this.wasArmed=v),r.armed=v,r.cursor.x=s.mouseX,r.cursor.y=s.mouseY,r.cursor.visible=s.mouseX>=0;let y=`default`;v===`attackMove`?y=`attack`:v===`patrol`?y=`patrol`:v===`move`?y=`move`:this.controls.hoverKind===`enemy`?y=i.selectedCount>0?`attack`:`enemy`:this.controls.hoverKind===`own`&&(y=`friendly`),r.cursor.mode=y,r.groundSquash=Math.sin(Co(o.dist)),this.minimap.update(i.conversion),_.imageVersion=this.minimap.version,this.corner(0,0,u,d,0),this.corner(u,0,u,d,1),this.corner(u,d,u,d,2),this.corner(0,d,u,d,3),r.dev.frameMs=t,r.dev.gpuMs=n,r.dev.unitCount=a.unitCount,this.hud.render(r,e)}corner(e,t,n,r,i){let a=this.cam,o=a.screenRay(e,t,n,r,this.ray),s=a.eye,c=this.state.minimap.view,l=s[1]-a.groundY,u=o[1]<-.03?Math.min(l/-o[1],500):500;c[i*2]=s[0]+o[0]*u,c[i*2+1]=s[2]+o[2]*u}restart(){this.minimap.refresh(this.game.conversion),this.hudPress=!1}},mx=[.36,.5,.2],hx=[.22,.37,.15],gx=[.55,.56,.26],_x=[.42,.33,.22],vx=[.44,.42,.39],yx=[.5,.46,.4],bx=[.6,.5,.33],xx=[.2,.42,.5],Sx=[.17,.18,.2],Cx=[[.1,.62,.56],[.86,.2,.2]],wx=class{image;version=1;base;world;res;row=0;changed=!1;settle=0;sample={team:0,amount:0};constructor(e,t=256){this.world=e,this.res=t,this.base=new Uint8ClampedArray(t*t*4),this.image={width:t,height:t,data:new Uint8ClampedArray(t*t*4)},this.renderBase(),this.image.data.set(this.base)}renderBase(){let e=this.world,n=e.masks,r=n.res,i=this.res,a=e.size,o=e.height,s=this.base,c=e.walk,l=a/i;for(let e=0;e<i;e++){let u=((e+.5)/i-.5)*a,d=Math.min(r-1,Math.max(0,Math.round((u/a+.5)*(r-1))));for(let f=0;f<i;f++){let p=((f+.5)/i-.5)*a,m=d*r+Math.min(r-1,Math.max(0,Math.round((p/a+.5)*(r-1)))),h=n.grassLong[m]/255,g=n.dry[m]/255,_=mx[0]+(hx[0]-mx[0])*h,v=mx[1]+(hx[1]-mx[1])*h,y=mx[2]+(hx[2]-mx[2])*h;_+=(gx[0]-_)*g*.6,v+=(gx[1]-v)*g*.6,y+=(gx[2]-y)*g*.6;let b=n.soil[m]/255,x=n.rock[m]/255,S=n.scree[m]/255;_+=(_x[0]-_)*b,v+=(_x[1]-v)*b,y+=(_x[2]-y)*b,_+=(yx[0]-_)*S,v+=(yx[1]-v)*S,y+=(yx[2]-y)*S,_+=(vx[0]-_)*x,v+=(vx[1]-v)*x,y+=(vx[2]-y)*x;let C=Math.max(0,n.track[m]/255-.45)/.55*(1-x);_+=(bx[0]-_)*C*.8,v+=(bx[1]-v)*C*.8,y+=(bx[2]-y)*C*.8;let w=Math.min(1,Math.max(0,(n.wet[m]/255-.35)/.4));_+=(xx[0]-_)*w,v+=(xx[1]-v)*w,y+=(xx[2]-y)*w;let T=1+(t(o,p+l,u)-t(o,p-l,u)-(t(o,p,u+l)-t(o,p,u-l)))/(2*l)*.55;T=Math.min(1.45,Math.max(.45,T))*(.62+.38*(n.ao[m]/255));let E=Math.min(c.res-1,Math.floor((p+a*.5)/c.cell)),D=Math.min(c.res-1,Math.floor((u+a*.5)/c.cell));!c.data[D*c.res+E]&&w<.5&&(T*=.8);let O=(e*i+f)*4;s[O]=_*T*255,s[O+1]=v*T*255,s[O+2]=y*T*255,s[O+3]=255}}}refresh(e){for(let t=0;t<this.res;t++)this.rows(e,t,1);this.row=0,this.changed=!1,this.settle=0,this.version++}rows(e,t,n){let r=this.res,i=this.world.size,a=this.base,o=this.image.data,s=this.sample;for(let c=0;c<n;c++){let n=(t+c)%r,l=((n+.5)/r-.5)*i;for(let t=0;t<r;t++){let c=((t+.5)/r-.5)*i,u=(n*r+t)*4;e.sample(c,l,s);let d=a[u],f=a[u+1],p=a[u+2],m=s.amount;if(m>.02){let e=Cx[s.team]??Cx[0],t=m<.85?.75:.16,n=(Sx[0]+(e[0]-Sx[0])*t)*255,r=(Sx[1]+(e[1]-Sx[1])*t)*255,i=(Sx[2]+(e[2]-Sx[2])*t)*255,a=Math.min(1,m*1.6);d+=(n-d)*a,f+=(r-f)*a,p+=(i-p)*a}let h=d+.5|0,g=f+.5|0,_=p+.5|0;(o[u]!==h||o[u+1]!==g||o[u+2]!==_)&&(o[u]=h,o[u+1]=g,o[u+2]=_,this.changed=!0)}}}update(e,t=4){e.activeCount===0&&this.settle>=2||(this.rows(e,this.row,t),this.row+=t,this.row>=this.res&&(this.row=0,this.changed?(this.version++,this.changed=!1,this.settle=0):e.activeCount===0&&this.settle++))}},Tx=`
.sb-load{position:fixed;inset:0;z-index:10;background:#0b0c0e;display:flex;align-items:center;justify-content:center;
  transition:opacity .45s ease;opacity:1}
.sb-load.sb-done{opacity:0;pointer-events:none}
.sb-load canvas{position:static;display:block;width:min(46vw,620px);height:auto;inset:auto}
.sb-stack{display:flex;flex-direction:column;align-items:center}
.sb-track{position:relative;width:min(22vw,300px);height:2px;margin-top:3.2vh;background:rgba(239,230,210,.10);overflow:hidden}
.sb-fill{position:absolute;inset:0;background:${Q.amber};transform-origin:0 50%;transform:scaleX(0);
  transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.sb-sheen{position:absolute;top:0;bottom:0;left:0;width:34%;
  background:linear-gradient(90deg,rgba(255,217,138,0),rgba(255,217,138,.85),rgba(255,217,138,0));
  animation:sb-sweep 1.25s cubic-bezier(.45,0,.55,1) infinite;will-change:transform}
@keyframes sb-sweep{from{transform:translateX(-110%)}to{transform:translateX(400%)}}
.sb-fail .sb-sheen{animation:none;opacity:0}.sb-fail .sb-fill{background:${Q.danger};transform:scaleX(1)}
`,Ex=[`skirmish`,`seam`,`battle`,`stress`];function e5(e,t){let[n,...r]=e.split(`-`),i=r.includes(`more`)?47:40,a=r.find(e=>/^t\d+$/.test(e)),o=a?Number(a.slice(1)):-1,s=(e,n,r=!1,a=!1,s=t)=>({scenario:e,zoom:n,dusk:r,hud:a,units:s,rest:i,ticks:o});switch(n){case`command`:return s(`seam`,`command`);case`tactical`:return s(`seam`,`tactical`);case`macro`:return s(`seam`,`macro`);case`dusk_tactical`:return s(`seam`,`tactical`,!0);case`dusk_command`:return s(`seam`,`command`,!0);case`battle_tactical`:return s(`battle`,`tactical`);case`battle_command`:return s(`battle`,`command`);case`battle_macro`:return s(`battle`,`macro`);case`dusk_battle`:return s(`battle`,`tactical`,!0);case`stress`:return s(`stress`,`command`,!1,!1,250);case`stress_tactical`:return s(`stress`,`tactical`,!1,!1,250);case`hud_tactical`:return s(`seam`,`tactical`,!1,!0);case`hud_command`:return s(`seam`,`command`,!1,!0);case`hud_battle`:return s(`battle`,`tactical`,!1,!0);case`skirmish`:return s(`skirmish`,`tactical`);default:return null}}var t5=Math.SQRT1_2,n5=e=>Math.max(1,Math.min(e,Math.ceil(Math.sqrt(e*2.2))));function r5(e,t,n,r){let i=e.world,a=i.starts[0],o=En(i);o.addSource(a.x,a.z,a.team,34);for(let e=0;e<r;e++)o.step();let s={team:0,amount:0},c=2;for(;c<40&&!(o.sample(a.x+t*c,a.z+n*c,s).amount<.5);c+=.25);return c}function i5(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=r.starts[1],o=Math.hypot(i.x,i.z)||1,s=Math.hypot(a.x,a.z)||1,c=-i.x/o,l=-i.z/o,u=-a.x/s,d=-a.z/s,f=e.spawnSquad(0,n,i.x+c*12,i.z+l*12,c,l,n5(n)),p=e.spawnSquad(1,n,a.x+u*12,a.z+d*12,u,d,n5(n)),m=t.enemyAdvance?[{tick:1200,run:e=>e.issue({type:K.AttackMove,units:p,x:i.x+c*10,z:i.z+l*10})}]:[];return{focusX:i.x+c*12,focusZ:i.z+l*12,yaw:0,ticks:0,follow:-1,heroSlot:e.sim.slotOf(f[0]??-1),volley:!1,script:m}}function a5(e,t){let n=Math.max(2,t.units>>1),r=e.world,i=r.starts[0],a=[[t5,-t5],[.26,-.966],[.966,-.26],[t5,t5],[0,1],[1,0]],o=a[0][0],s=a[0][1],c=0;for(let t of a){let n=r5(e,t[0],t[1],590),r=i.x+t[0]*n,a=i.z+t[1]*n;if(e.open.blockedIn(r,a,13)===0&&e.open.relief(r,a,13)<1.2){o=t[0],s=t[1],c=n;break}c===0&&(o=t[0],s=t[1],c=n)}for(let t=0;t<440;t++)e.conversion.step();let l=i.x+o*c,u=i.z+s*c,d=s,f=-o,p=n>>1,m=n-p,h=e.spawnSquad(0,p,l-o*6,u-s*6,o,s,n5(p),1.6);e.issue({type:K.Move,units:h,x:l+o*.4,z:u+s*.4}),e.selectIds(h);let g=-13.5,_=4.4,v=e.spawnSquad(0,m,l+d*g-o*_,u+f*g-s*_,d,f,2,1.5);e.issue({type:K.Move,units:v,x:l+d*24-o*_,z:u+f*24-s*_});let y=r.starts[1],b=Math.hypot(y.x,y.z)||1;e.spawnSquad(1,Math.max(1,t.units-n),y.x-y.x/b*12,y.z-y.z/b*12,-y.x/b,-y.z/b,n5(t.units-n));let x=h[Math.min(h.length-1,n5(p)>>1)]??-1;return{focusX:l,focusZ:u,yaw:0,ticks:150,follow:-1,heroSlot:e.sim.slotOf(x),volley:!1,script:[]}}function o5(e,t,n){let r=Math.max(1,t.units>>1),i=[0,0],a=n?Math.ceil(Math.sqrt(r*1.4)):n5(r),o=Math.ceil(r/a)*1.5,s=a*1.5,c=n?13:22,l=c+o+3,u=s*.5+4;e.open.find(0,0,l,u,2,120,i)||e.open.find(0,0,l,u,6,150,i)||e.open.find(0,0,l*.7,u*.7,8,170,i)||(i[0]=0,i[1]=0);let d=i[0],f=i[1],p=c+o*.5,m=e.spawnSquad(0,r,d+p,f,-1,0,a),h=e.spawnSquad(1,r,d-p,f,1,0,a);return n?(e.issue({type:K.Move,units:m,x:d-p,z:f}),e.issue({type:K.Move,units:h,x:d+p,z:f})):(e.issue({type:K.AttackMove,units:m,x:d-4,z:f}),e.issue({type:K.AttackMove,units:h,x:d+4,z:f}),e.selectIds(m)),{focusX:d,focusZ:f,yaw:0,ticks:n?Math.round((c+o*.5)/5.6*60):440,follow:n?-1:2,heroSlot:e.sim.slotOf(m[a>>1]??-1),volley:!n,script:[]}}function s5(e,t,n,r=1){switch(e.reset(r),t){case`seam`:return a5(e,n);case`battle`:return o5(e,n,!1);case`stress`:return o5(e,n,!0);default:return i5(e,n)}}function c5(e,t,n){let r=e.view,i=r.slotEnd,a=0,o=0,s=0;for(let n=0;n<i;n++)e.vis[n]!==fs.Alive||t<2&&r.team[n]!==t||(o+=r.x[n],s+=r.z[n],a++);return a!==0&&(n[0]=o/a,n[1]=0,n[2]=s/a,!0)}async function l5(e){let{canvas:t,game:n,cam:r,controls:i,hud:a}=e,o=i.input,s={},c=[],l=(e,t,n)=>{s[e]=n===void 0?t:{ok:t,detail:n},t||c.push(e)},u=()=>t.getBoundingClientRect(),d=e=>u().left+e/t.width*u().width,f=e=>u().top+e/t.height*u().height,p=(e,n,r,i=0,a={})=>{(e===`pointerdown`?t:window).dispatchEvent(new PointerEvent(e,{clientX:d(n),clientY:f(r),button:i,buttons:e===`pointerup`?0:i===2?2:1,pointerId:77,pointerType:`mouse`,bubbles:!0,cancelable:!0,shiftKey:!!a.shift,ctrlKey:!!a.ctrl}))},m=(e,t={})=>{window.dispatchEvent(new KeyboardEvent(`keydown`,{code:e,bubbles:!0,cancelable:!0,ctrlKey:!!t.ctrl,shiftKey:!!t.shift})),window.dispatchEvent(new KeyboardEvent(`keyup`,{code:e,bubbles:!0,cancelable:!0}))},h=async(t=1)=>{for(let n=0;n<t;n++)e.tick();e.render(.5),await e.nextFrame()},g=new Float32Array(3),_=new Float32Array(3),v=(e,n,i)=>(_[0]=e,_[1]=n,_[2]=i,r.project(_,t.width,t.height,g),[g[0],g[1]]);await h(2);let y=n.view,b=[];for(let e=0;e<y.slotEnd;e++)n.vis[e]===fs.Alive&&y.team[e]===0&&n.selected[e]&&b.push(e);n.clearSelection(),l(`standingUnitsFound`,b.length>=2,b.length);let x=1/0,S=1/0,C=-1/0,w=-1/0;for(let e of b){let[t,r]=v(n.rx[e],n.ry[e],n.rz[e]),[,i]=v(n.rx[e],n.ry[e]+_4,n.rz[e]);x=Math.min(x,t),C=Math.max(C,t),S=Math.min(S,i),w=Math.max(w,r)}p(`pointerdown`,x-30,S-20),p(`pointermove`,(x+C)/2,(S+w)/2),l(`dragBoxActiveWhileDragging`,o.box.active),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20),l(`boxSelectsSquad`,n.selectedCount>=b.length,{selected:n.selectedCount,standing:b.length}),l(`dragBoxClearedOnRelease`,!o.box.active),e.render(.5),l(`ringsOnNextFrame`,e.hud.state.selection.count===n.selectedCount&&e.view.fx.decals.count===n.selectedCount,{rings:e.view.fx.decals.count,hudSelection:e.hud.state.selection.count}),await e.nextFrame();let T=b[0],E=b[b.length-1],[D,O]=v(n.rx[T],n.ry[T]+1,n.rz[T]);p(`pointerdown`,D,O),p(`pointerup`,D,O),l(`clickSelectsOne`,n.selectedCount===1&&n.selected[T]===1,n.selectedCount);let[k,A]=v(n.rx[E],n.ry[E]+1,n.rz[E]);p(`pointerdown`,k,A,0,{shift:!0}),p(`pointerup`,k,A,0,{shift:!0}),l(`shiftClickAdds`,n.selectedCount===2&&n.selected[E]===1,n.selectedCount),await h(1),p(`pointerdown`,x-30,S-20),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20);let j=n.selectedCount;m(`Digit1`,{ctrl:!0}),l(`groupAssigned`,n.groupCount[1]===j,n.groupCount[1]),p(`pointerdown`,40,t.height*.45),p(`pointerup`,40,t.height*.45),l(`clickOnGroundDeselects`,n.selectedCount===0,n.selectedCount),m(`Digit1`),l(`groupRecalled`,n.selectedCount===j,n.selectedCount),await h(1);let M=0,N=0;for(let e of b)M+=y.x[e],N+=y.z[e];M/=b.length,N/=b.length;let[P,F]=[t.width*.5,t.height*.3],I=new Float32Array(3);r.pickGround(P,F,t.width,t.height,I,n.hf);let L=n.pendingCommands,R=n.markers.count;p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2),l(`orderQueuedInsideEvent`,n.pendingCommands===L+1,n.pendingCommands),l(`markerPlacedInsideEvent`,n.markers.count===R+1,n.markers.count),e.tick();let z=0;for(let e of b)y.order[e]===K.Move&&z++;l(`orderObeyedOnNextTick`,z===b.length,{moving:z,of:b.length}),l(`destinationMatchesClick`,Math.hypot(y.destX[b[0]]-I[0],y.destZ[b[0]]-I[2])<6,{dest:[y.destX[b[0]],y.destZ[b[0]]],click:[I[0],I[2]]});let B=Math.hypot(M-I[0],N-I[2]);await h(1);for(let e=0;e<6;e++)await h(10);let ee=0,te=0;for(let e of b)ee+=y.x[e],te+=y.z[e];let ne=Math.hypot(ee/b.length-I[0],te/b.length-I[2]);l(`unitsTravelTowardsClick`,ne<B-3,{before:+B.toFixed(2),after:+ne.toFixed(2)}),m(`KeyA`),l(`attackMoveArmed`,o.armed===`attackMove`),e.render(.5),l(`cursorShowsAttack`,e.hud.state.cursor.mode===`attack`||e.hud.state.armed===`attackMove`),p(`pointerdown`,t.width*.42,t.height*.36),p(`pointerup`,t.width*.42,t.height*.36),l(`armedClickDoesNotStartBox`,!o.box.active&&o.armed===null),e.tick();let re=0;for(let e of b)y.order[e]===K.AttackMove&&re++;l(`attackMoveObeyed`,re===b.length,re),l(`selectionKeptAfterOrder`,n.selectedCount===j,n.selectedCount),m(`KeyS`),e.tick();let ie=0;for(let e of b)(y.order[e]===K.None||y.order[e]===K.Stop)&&ie++;l(`stopObeyed`,ie===b.length,ie),m(`KeyH`),e.tick();let V=0;for(let e of b)y.order[e]===K.Hold&&V++;l(`holdObeyed`,V===b.length,V),await h(1);let ae=a.hud.layout,H=ae.buttons[1],oe=n.pendingCommands;p(`pointerdown`,H.x+H.w/2,H.y+H.h/2),l(`cardPressStartsNoBox`,!o.box.active),p(`pointerup`,H.x+H.w/2,H.y+H.h/2),l(`cardButtonIssuesItsOrder`,n.pendingCommands===oe+1,n.pendingCommands-oe),l(`cardClickKeepsSelection`,n.selectedCount===j,n.selectedCount),e.tick();let se=ae.buttons[3];p(`pointerdown`,se.x+se.w/2,se.y+se.h/2),p(`pointerup`,se.x+se.w/2,se.y+se.h/2),l(`cardAttackArmsLikeHotkey`,o.armed===`attackMove`&&n.pendingCommands===0,{armed:o.armed,pending:n.pendingCommands}),m(`Escape`);let U=ae.map,ce=new Float32Array(2),le=U.x+U.w*.42,ue=U.y+U.h*.6;c8(ae,n.world.size,!0,!0,le,ue,ce);let de=[r.goalX,r.goalZ];p(`pointerdown`,le,ue),p(`pointerup`,le,ue),l(`minimapClickMovesCamera`,Math.hypot(r.goalX-ce[0],r.goalZ-ce[1])<.5,{goal:[r.goalX,r.goalZ],expected:[ce[0],ce[1]]}),l(`minimapClickLeavesBattlefieldAlone`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0),r.lookAt(de[0],de[1],!0),r.update(0,n.hf);let fe=c8(ae,n.world.size,!0,!0,U.x+U.w*.3,U.y+U.h*.5,new Float32Array(2)),pe=c8(ae,n.world.size,!0,!0,U.x+U.w*.7,U.y+U.h*.5,new Float32Array(2)),me=c8(ae,n.world.size,!0,!0,U.x+U.w*.5,U.y+U.h*.3,new Float32Array(2)),he=c8(ae,n.world.size,!0,!0,U.x+U.w*.5,U.y+U.h*.7,new Float32Array(2)),ge=Math.cos(r.yaw),_e=Math.sin(r.yaw),ve=e=>-e[0]*ge+e[1]*_e,ye=e=>e[0]*_e+e[1]*ge;l(`minimapOrientationMatchesCamera`,ve(pe)>ve(fe)&&ye(me)>ye(he),{rightDelta:ve(pe)-ve(fe),upDelta:ye(me)-ye(he)}),p(`pointerdown`,le,ue,2),p(`pointerup`,le,ue,2),l(`minimapRightClickOrders`,n.pendingCommands===1,n.pendingCommands),e.tick(),l(`minimapOrderDestination`,Math.hypot(y.destX[b[0]]-ce[0],y.destZ[b[0]]-ce[1])<8,{dest:[y.destX[b[0]],y.destZ[b[0]]],expected:[ce[0],ce[1]]}),m(`KeyS`),e.tick(),p(`pointerdown`,t.width*.5,t.height*.5),p(`pointermove`,H.x+4,H.y+4),p(`pointerup`,H.x+4,H.y+4),l(`dragReleasedOverPanelEnds`,!o.box.active),m(`Digit1`),p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2);for(let e=0;e<20;e++)await h(1);return s.failed=c,s.passed=c.length===0,s}var u5=n,d5=new URLSearchParams(location.search),f5=(e,t)=>d5.has(e)&&Number.isFinite(Number(d5.get(e)))?Number(d5.get(e)):t,p5=()=>new Promise(e=>requestAnimationFrame(e));function m5(e){return d5.get(`worker`)===`0`||typeof Worker>`u`?Promise.resolve(fn(e)):new Promise(t=>{let n,r=()=>{try{n?.terminate()}catch{}t(fn(e))};try{n=new Worker(new URL(new URL(`worldWorker-Dd8rlU_d.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{r();return}n.onmessage=e=>{n.terminate(),t(e.data)},n.onerror=r,n.postMessage({seed:e})})}async function h5(e){let t=vo({map:{size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},seed:99,maxUnits:128}),n=e.starts[0],r=e.starts[1],i=[],a=[];for(let e=0;e<24;e++){let o=e%6*1.5-4,s=Math.floor(e/6)*1.5+8,c=t.spawn(Ti.Rush,0,n.x+o,n.z+s),l=t.spawn(Ti.Rush,1,r.x-o,r.z-s);c>=0&&i.push(c),l>=0&&a.push(l)}t.step([{type:K.AttackMove,units:i,x:r.x,z:r.z},{type:K.Move,units:a,x:n.x,z:n.z}]);for(let e=0;e<4;e++){for(let e=0;e<90;e++)t.step();await p5()}}var g5=function(e=document.body){let t=document.createElement(`style`);t.textContent=Tx,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`sb-load`;let r=document.createElement(`div`);r.className=`sb-stack`;let i=document.createElement(`canvas`),a=1240;i.width=a,i.height=420;let o=document.createElement(`div`);o.className=`sb-track`;let s=document.createElement(`div`);s.className=`sb-fill`;let c=document.createElement(`div`);c.className=`sb-sheen`,o.append(s,c),r.append(i,o),n.append(r),e.appendChild(n);let l=i.getContext(`2d`),u=(e,t)=>{l.clearRect(0,0,a,420),db(l,v6,a/2-78,6,156),p3(l,a6,`SUNBREAK`,a/2,286,{size:92,fill:Q.ivory,tracking:150,align:`center`}),p3(l,s6,e,a/2,366,{size:22,fill:t,tracking:260,align:`center`})};return u(``,Q.muted),{stage(e,t){s.style.transform=`scaleX(${Math.min(1,Math.max(0,e)).toFixed(3)})`,u(t,Q.muted)},done(){n.classList.add(`sb-done`),setTimeout(()=>{n.remove(),t.remove()},520)},fail(e){n.classList.add(`sb-fail`),u(e.toUpperCase().slice(0,64),Q.danger)}}}();(async function(e){let t=document.getElementById(`game`),r=document.getElementById(`hud`),i=()=>[Math.max(1,Math.round(innerWidth*devicePixelRatio)),Math.max(1,Math.round(innerHeight*devicePixelRatio))];if([t.width,t.height]=i(),e.stage(.08,`SURVEYING THE VALLEY`),await p5(),d5.get(`loading`)===`hold`){e.stage(.42,`SURVEYING THE VALLEY`),window.__ready=!0;return}let a=performance.now(),o=m5(f5(`seed`,7)),[s,c]=await Promise.all([ct(t),E2()]);e.stage(.3,`SURVEYING THE VALLEY`);let l=await o,u=performance.now()-a;e.stage(.55,`MUSTERING`),await p5();let d=new ms(l,512);await h5(l),e.stage(.7,`LAYING GROUND`),await p5(),await p5();let f=performance.now(),p=Tn(l,d.conversion);s.setTerrain(l.height,{wgsl:e=>p.wgsl(e).replace(/struct TerrainSurface\s*\{[^}]*\}/,``),createBindGroupLayout:e=>p.createBindGroupLayout(e),createBindGroup:(e,t)=>p.createBindGroup(e,t)}),d.onConversion=e=>p.setConversion(e);let m=performance.now()-f;e.stage(.88,`RAISING BANNERS`),await p5();let h=new es;h.bound=l.size*.5-12;let g=new y4(s,d,h,c),_=new e3(t,h,d),v=new wx(l),y={active:!1},b=new px(r,t,d,h,g,_,v,{dev:d5.get(`dev`)===`1`}),x=d5.get(`hud`)!==`0`;b.visible=x,g.groundMarkers=!x;let S=()=>{let[e,n]=i();(t.width!==e||t.height!==n)&&s.resize(e,n),b.resize(e,n),h.aspect=e/n};addEventListener(`resize`,S),S();let C=d5.get(`preset`)===`dusk`?tt.dusk:tt.goldenHour,w,T=0,E=new f4,D=new Float32Array(3),O={frameMs:0,cpuMs:0,gpuMs:0};function k(e){C=e?tt.dusk:tt.goldenHour,p.params.wetness=e?1:.3,p.params.glow=e?1.2:1}k(d5.get(`preset`)===`dusk`);function A(e,t){w=s5(d,e,{units:Math.max(2,Math.min(250,t)),enemyAdvance:d5.get(`enemy`)!==`hold`}),T=0,E.reset(),g.restart(),b.restart()}function j(e,t){if(h.goalYaw=t.yaw,h.lookAt(t.focusX,t.focusZ),t.follow>=0&&c5(d,t.follow,D)&&h.lookAt(D[0],D[2]),e===`macro`&&t.heroSlot>=0&&d.vis[t.heroSlot]===fs.Alive){let e=d.view,n=t.heroSlot;h.lookAt(e.x[n],e.z[n]),h.goalYaw=Math.atan2(e.dirX[n],e.dirZ[n])+Math.PI+.62}h.setPreset(e),h.snap(),h.update(10,l.height),h.update(0,l.height)}function M(){for(;T<w.script.length&&w.script[T].tick<=d.sim.tick;)w.script[T++].run(d);d.step()}function N(e,r,i){let a=t.width,o=t.height,c=Math.max(0,function(e,t){return(e-1+t)*n}(d.sim.tick,r));d.renderT=c,h.update(e,l.height),_.hover(y.active||b.overInterface()),g.update(e,r,c,a,o);let u=p.params;u.pixelAngle=2*Math.tan(h.fovY*.5)/o;let f=u.eye??=[0,0,0];f[0]=h.eye[0],f[1]=h.eye[1],f[2]=h.eye[2],p.update(s.device),g.draw(C,c,i),b.frame(e,O.frameMs,O.gpuMs)}let P={width:t.width,height:t.height,unitModel:c.source,bones:c.asset.skeleton.names.length,load:{worldMs:+u.toFixed(0),terrainMaterialMs:+m.toFixed(0),detailTexturesMs:+p.detailMs.toFixed(0)},shots:{}};window.__metrics=P;let F=0,I=!0;window.__shot=async e=>{let n=++F;if(I=!1,y.active=!0,e.split(`-`)[0]===`input`){for(A(`seam`,f5(`units`,48)),k(!1),b.visible=!0,g.groundMarkers=!1,j(`tactical`,w);d.sim.tick<w.ticks;)M(),d.renderT=d.sim.tick*u5,g.update(u5,1,d.renderT,t.width,t.height);b.restart(),P.input=await l5({canvas:t,hudCanvas:r,game:d,cam:h,controls:_,hud:b,view:g,tick:M,render:e=>N(u5,e,!1),nextFrame:p5});return}let i=e5(e,f5(`units`,48));if(!i)throw Error(`unknown shot "${e}"`);A(i.scenario,i.units),i.ticks>=0&&(w.ticks=i.ticks,w.volley=!1),k(i.dusk),b.visible=i.hud,g.groundMarkers=!i.hud,j(i.zoom,w);let a=t.width,o=t.height;for(;d.sim.tick<Math.max(0,w.ticks-72);)M(),d.renderT=d.sim.tick*u5,g.update(u5,1,d.renderT,a,o);i.hud&&b.restart();let c={},l=0,u=s.stats.gpuSerial,f=0,m=0,v=0,x=0,S=0,T=0,E=0,O=0,L=0;for(let e=0;e<72||w.volley&&e<222&&d.sim.tick-d.volleyTick!==2;e++){if(n!==F)return;let t=performance.now();M(),w.follow>=0&&i.zoom!==`macro`&&c5(d,w.follow,D)?(h.lookAt(D[0],D[2]),h.snap()):i.zoom===`macro`&&j(`macro`,w),N(u5,.5,e===0);let r=performance.now();if(O=await p5(),e===12&&(L=O),e<12)u=s.stats.gpuSerial;else if(E++,f+=r-t,m+=d.simMs,v+=g.animMs,x+=s.stats.cpuMs,d.simMs>S&&(S=d.simMs),r-t>T&&(T=r-t),s.stats.gpuSerial!==u){u=s.stats.gpuSerial,l++;for(let e in s.stats.gpuMs)c[e]=(c[e]??0)+s.stats.gpuMs[e]}}let R={},z=0;for(let e in c)R[e]=+(c[e]/l).toFixed(3),z+=c[e]/l;P.shots[e]={rafIntervalMs:+((O-L)/Math.max(1,E-1)).toFixed(3),cpuFrameMs:+(f/E).toFixed(3),cpuFrameMaxMs:+T.toFixed(3),simTickMs:+(m/E).toFixed(3),simTickMaxMs:+S.toFixed(3),animMs:+(v/E).toFixed(3),renderCpuMs:+(x/E).toFixed(3),hudMs:b.visible?+b.hud.stats.cpuMs.toFixed(3):0,gpuPassMs:R,gpuTotalMs:+z.toFixed(3),gpuSamples:l,units:d.view.unitCount,drawn:g.drawn,posed:g.posed,alive:[d.aliveOf(0),d.aliveOf(1)],drawCalls:s.stats.drawCalls,triangles:s.stats.triangles,visibleInstances:s.stats.visibleInstances,tick:d.sim.tick,simHash:d.sim.hash(),poseHash:g.poseHash()};for(let e=0;e<i.rest;e++){if(n!==F)return;g.hold(),p.update(s.device),g.draw(C,d.renderT,!1),await p5()}await s.device.queue.onSubmittedWorkDone(),await p5()};let L=d5.get(`scenario`),R=L&&Ex.includes(L)?L:`skirmish`;A(R,f5(`units`,R===`stress`?250:48)),j(R===`stress`?`command`:`tactical`,w);for(let e=0;e<6;e++)N(u5,0,e===0),await p5();await s.device.queue.onSubmittedWorkDone(),e.stage(1,``),e.done(),window.__ready=!0;let z=performance.now(),B=s.stats.gpuSerial,ee=e=>{if(!I)return;let t=Math.min(.25,Math.max(0,(e-z)/1e3));O.frameMs+=(e-z-O.frameMs)*.1,z=e,_.input.update(t,document.hasFocus());let n=E.advance(t);for(let e=0;e<n;e++)M();w.follow===2&&d.sim.tick<w.ticks&&c5(d,2,D)&&h.lookAt(D[0],D[2]),N(t,E.alpha,!1),s.stats.gpuSerial!==B&&(B=s.stats.gpuSerial,O.gpuMs+=(s.stats.gpuTotalMs-O.gpuMs)*.2),requestAnimationFrame(ee)};addEventListener(`keydown`,e=>{e.code===`F9`?(b.state.dev.visible=!b.state.dev.visible,e.preventDefault()):e.code===`F10`?(b.visible=!b.visible,g.groundMarkers=!b.visible,e.preventDefault()):e.code===`F6`&&(k(C!==tt.dusk),e.preventDefault())}),requestAnimationFrame(ee)})(g5).catch(e=>{console.error(e),g5.fail(e instanceof Error?e.message:String(e))});export{i as a,a as i,_c as n,e as o,vc as r,mc as t};