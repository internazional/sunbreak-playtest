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
const MAT_FOLIAGE = 33u;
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
@group(0) @binding(0) var gDepth: texture_depth_2d;
@group(0) @binding(1) var gMaterial: texture_2d<f32>;
@group(0) @binding(2) var gAlbedo: texture_2d<f32>;
${C}
${x}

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
`,F=`
${g}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var curTex: texture_2d<f32>;
@group(0) @binding(2) var histTex: texture_2d<f32>;
@group(0) @binding(3) var motionTex: texture_2d<f32>;
@group(0) @binding(4) var gDepth: texture_depth_2d;
@group(0) @binding(5) var linSamp: sampler;
@group(0) @binding(6) var gMaterial: texture_2d<f32>;
@group(0) @binding(7) var albedoBefore: texture_2d<f32>;   // albedo before the decal pass (the same texture when no decals)
@group(0) @binding(8) var albedoAfter: texture_2d<f32>;
${v}
${C}
${x}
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
`,I=.82,L=`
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
`,R=`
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
  return vec4f(textureSampleLevel(base, samp, i.uv, 0.0).rgb + c * (${I} / 16.0), 1.0);
}
`,z=`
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
`;function B(){return{count:0,splits:new Float32Array(5),viewProj:new Float32Array(64),uvProj:new Float32Array(64),spheres:new Float32Array(16),info:new Float32Array(16),right:new Float32Array(3),up:new Float32Array(3)}}function V(e,t,n,r,i){for(let a=0;a<=r;a++){let o=a/r,s=t*(n/t)**+o,c=t+(n-t)*o;e[a]=i*s+(1-i)*c}return e}function ee(e,t,n,r){let i=n*n*(1+r*r);if(i>=(t-e)/(t+e))return[t,t*Math.sqrt(i)];let a=.5*(t+e)*(1+i);return[a,Math.sqrt((t-a)*(t-a)+t*t*i)]}function te(e,t=4){return 2**(Math.ceil(Math.log2(Math.max(e,1e-6))*t-1e-6)/t)}function ne(e,t=4){return 2**(Math.floor(Math.log2(Math.max(e,1e-6))*t+1e-6)/t)}function re(e,t,n){let r=n[0],i=n[1],a=n[2],o,s,c;Math.abs(a)<.95?(o=-i,s=r,c=0):(o=0,s=-a,c=i);let l=Math.hypot(o,s,c)||1;o/=l,s/=l,c/=l,e[0]=o,e[1]=s,e[2]=c,t[0]=i*c-a*s,t[1]=a*o-r*c,t[2]=r*s-i*o}function H(e,t,n,r,i,a,o,s,c,l,u,d){e.count=l,V(e.splits,a,o,l,u),re(e.right,e.up,s);let f=e.right,p=e.up,m=s;for(let a=0;a<l;a++){let[o,s]=ee(e.splits[0],e.splits[a+1],r,i);s=te(s*1.02,8);let l=t[0]+n[0]*o,u=t[1]+n[1]*o,h=t[2]+n[2]*o,g=2*s/c,_=Math.round((l*f[0]+u*f[1]+h*f[2])/g)*g,v=Math.round((l*p[0]+u*p[1]+h*p[2])/g)*g,y=l*m[0]+u*m[1]+h*m[2],b=y+s+d,x=2*s+d,S=e.viewProj,C=a*16;S[C]=f[0]/s,S[C+4]=f[1]/s,S[C+8]=f[2]/s,S[C+12]=-_/s,S[C+1]=p[0]/s,S[C+5]=p[1]/s,S[C+9]=p[2]/s,S[C+13]=-v/s,S[C+2]=-m[0]/x,S[C+6]=-m[1]/x,S[C+10]=-m[2]/x,S[C+14]=b/x,S[C+3]=0,S[C+7]=0,S[C+11]=0,S[C+15]=1;let w=e.uvProj;for(let e=0;e<4;e++)w[C+e*4]=S[C+e*4]*.5+(e===3?.5:0),w[C+e*4+1]=-S[C+e*4+1]*.5+(e===3?.5:0),w[C+e*4+2]=S[C+e*4+2],w[C+e*4+3]=S[C+e*4+3];e.spheres[a*4]=f[0]*_+p[0]*v+m[0]*y,e.spheres[a*4+1]=f[1]*_+p[1]*v+m[1]*y,e.spheres[a*4+2]=f[2]*_+p[2]*v+m[2]*y,e.spheres[a*4+3]=s,e.info[a*4]=g,e.info[a*4+1]=x,e.info[a*4+2]=1/(2*s),e.info[a*4+3]=c}return e}function U(e,t,n,r,i,a,o,s,c,l,u){let d=1/0,f=0,p=a,m=a*o;for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,h=n[1]+r[1]*m*a+i[1]*p*o,g,_;if(t[1]>c){if(h>=-1e-6)continue;g=(c-t[1])/h,_=(s-t[1])/h}else if(t[1]<s){if(h<=1e-6)continue;g=(s-t[1])/h,_=(c-t[1])/h}else g=l,_=h<-1e-6?(s-t[1])/h:h>1e-6?(c-t[1])/h:u;d=Math.min(d,g),f=Math.max(f,_)}d<1/0||(d=l,f=u);for(let e=0;e<4;e++){let a=e&1?1:-1,o=e&2?1:-1,l=n[1]+r[1]*m*a+i[1]*p*o;(t[1]>c&&l>=-1e-6||t[1]<s&&l<=1e-6)&&(f=u)}return e[0]=Math.max(l,Math.min(d,u*.5)),e[1]=Math.max(e[0]*1.5,Math.min(f,u)),e}function W(e,t,n,r){return e*n*.5*r/Math.max(t,1e-4)}function ie(e,t,n=-1,r=.12){let i=0;for(let n=1;n<t.length&&e<t[n];n++)i=n;if(n>=0&&n<t.length&&i!==n){if(i>n){if(e>t[n+1]*(1-r))return n}else if(e<t[n]*(1+r))return n}return i}function ae(e,t){let n=(t,n,r,i,a)=>{let o=Math.hypot(n,r,i);o<1e-9?(e[t*4]=0,e[t*4+1]=0,e[t*4+2]=0,e[t*4+3]=1):(e[t*4]=n/o,e[t*4+1]=r/o,e[t*4+2]=i/o,e[t*4+3]=a/o)};return n(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),n(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),n(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),n(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),n(4,t[2],t[6],t[10],t[14]),n(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14]),e}function G(e,t,n,r,i,a,o){for(let s=0;s<n;s++){let n=t+s*4;if(e[n]*r+e[n+1]*i+e[n+2]*a+e[n+3]<-o)return!1}return!0}function oe(e,t,n,r,i,a,o,s,c){for(let l=0;l<n;l++){let n=t+l*4,u=e[n],d=e[n+1],f=e[n+2];if(u*(u>=0?o:r)+d*(d>=0?s:i)+f*(f>=0?c:a)+e[n+3]<0)return!1}return!0}var se=`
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
`,le=`
${se}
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
`,ue=5,de=6,fe=class{model;capacity;count=0;transforms;teamColors;params;bones;prevRows;prevCount=0;instData;instF32;instU32;lod;lastLod;mask;visible;segOffset=new Uint32Array(30);segCount=new Uint32Array(30);instBuf;boneBufs;visBuf;bindGroups;parity=0;constructor(e,t,n,r){this.model=n,this.capacity=r,this.transforms=new Float32Array(r*16),this.teamColors=new Float32Array(r*4),this.params=new Float32Array(r*4),this.bones=new Float32Array(r*n.boneCount*12);for(let e=0;e<r;e++){let t=e*16;this.transforms[t]=this.transforms[t+5]=this.transforms[t+10]=this.transforms[t+15]=1}for(let e=0;e<r*n.boneCount;e++){let t=e*12;this.bones[t]=this.bones[t+5]=this.bones[t+10]=1}this.prevRows=new Float32Array(r*12),this.instData=new ArrayBuffer(r*144),this.instF32=new Float32Array(this.instData),this.instU32=new Uint32Array(this.instData),this.lod=new Uint8Array(r),this.lastLod=new Int8Array(r).fill(-1),this.mask=new Uint8Array(r),this.visible=new Uint32Array(r*ue);let i=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST;this.instBuf=e.createBuffer({label:`unit-instances`,size:this.instData.byteLength,usage:i});let a=this.bones.byteLength;this.boneBufs=[e.createBuffer({label:`unit-bones-a`,size:a,usage:i}),e.createBuffer({label:`unit-bones-b`,size:a,usage:i})],this.visBuf=e.createBuffer({label:`unit-visible`,size:this.visible.byteLength,usage:i});let o=n=>e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.instBuf}},{binding:1,resource:{buffer:this.boneBufs[n]}},{binding:2,resource:{buffer:this.boneBufs[1-n]}},{binding:3,resource:{buffer:this.visBuf}}]});this.bindGroups=[o(0),o(1)]}destroy(){this.instBuf.destroy(),this.boneBufs[0].destroy(),this.boneBufs[1].destroy(),this.visBuf.destroy()}},pe=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,me=class{bgl;device;gbufferPipeline;shadowPipeline;drawCalls=0;triangles=0;visibleInstances=0;constructor(e,t,n,r,i){this.device=e;let a={type:`read-only-storage`};this.bgl=e.createBindGroupLayout({label:`unit-batch`,entries:[0,1,2,3].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX,buffer:a}))});let o=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`unorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`uint8x4`},{shaderLocation:5,offset:36,format:`unorm8x4`}]}],s=e.createPipelineLayout({bindGroupLayouts:[t,this.bgl]}),c=e.createShaderModule({label:`unit-gbuffer`,code:le});this.gbufferPipeline=e.createRenderPipeline({label:`unit-gbuffer`,layout:s,vertex:{module:c,entryPoint:`vs`,buffers:o},fragment:{module:c,entryPoint:`fs`,targets:n},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:r,depthWriteEnabled:!0,depthCompare:`greater`}});let l=e.createShaderModule({label:`unit-shadow`,code:ce});this.shadowPipeline=e.createRenderPipeline({label:`unit-shadow`,layout:s,vertex:{module:l,entryPoint:`vs`,buffers:o},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:i,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:1.75}})}addModel(e){let t=this.device,n=[],r=[];for(let i of e.lods.slice(0,de)){let a=i.positions.length/3,o=new ArrayBuffer(a*40),s=new Float32Array(o),c=new Uint8Array(o);for(let e=0;e<a;e++){let t=e*10,n=e*40;s[t]=i.positions[e*3],s[t+1]=i.positions[e*3+1],s[t+2]=i.positions[e*3+2],s[t+3]=i.normals[e*3],s[t+4]=i.normals[e*3+1],s[t+5]=i.normals[e*3+2];for(let t=0;t<4;t++)c[n+24+t]=i.albedo[e*4+t],c[n+28+t]=i.surface[e*4+t],c[n+32+t]=i.skinIndices[e*4+t],c[n+36+t]=i.skinWeights[e*4+t];c[n+36]+c[n+37]+c[n+38]+c[n+39]===0&&(c[n+36]=255)}let l=t.createBuffer({label:`${e.name}-vb`,size:o.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(l,0,o);let u=a<=65535,d=u?new Uint16Array(i.indices):i.indices,f=t.createBuffer({label:`${e.name}-ib`,size:Math.ceil(d.byteLength/4)*4,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(f,0,d),n.push({vb:l,ib:f,indexCount:i.indices.length,format:u?`uint16`:`uint32`}),r.push(i.indices.length/3)}let i=e.lods[0].boundsMin,a=e.lods[0].boundsMax;return{name:e.name,boneCount:e.skeleton.names.length,lodCount:n.length,triangles:r,lods:n,lodPixels:e.lodPixels.slice(0,n.length),cx:(i[0]+a[0])/2,cy:(i[1]+a[1])/2,cz:(i[2]+a[2])/2,radius:.5*Math.hypot(a[0]-i[0],a[1]-i[1],a[2]-i[2])*1.35,height:a[1]-i[1]}}createBatch(e,t){return new fe(this.device,this.bgl,e,t)}beginFrame(){this.drawCalls=0,this.triangles=0,this.visibleInstances=0}prepare(e,t,n,r,i,a,o,s,c){let l=Math.min(e.count,e.capacity),u=e.model,d=e.transforms,f=e.instF32,p=e.instU32,m=e.prevRows,h=e.segCount,g=e.segOffset,_=u.lodCount;h.fill(0);for(let g=0;g<l;g++){let l=g*16,v=g*36,y=g*12;f[v]=d[l],f[v+1]=d[l+4],f[v+2]=d[l+8],f[v+3]=d[l+12],f[v+4]=d[l+1],f[v+5]=d[l+5],f[v+6]=d[l+9],f[v+7]=d[l+13],f[v+8]=d[l+2],f[v+9]=d[l+6],f[v+10]=d[l+10],f[v+11]=d[l+14];let b=!s&&g<e.prevCount&&e.params[g*4+3]<.5;for(let e=0;e<12;e++)f[v+12+e]=b?m[y+e]:f[v+e],m[y+e]=f[v+e];f[v+24]=pe(e.teamColors[g*4]),f[v+25]=pe(e.teamColors[g*4+1]),f[v+26]=pe(e.teamColors[g*4+2]),f[v+27]=1,f[v+28]=e.params[g*4],f[v+29]=e.params[g*4+1],f[v+30]=e.params[g*4+2],f[v+31]=+!!b,p[v+32]=u.boneCount,p[v+33]=0,p[v+34]=0,p[v+35]=0;let x=Math.hypot(d[l],d[l+1],d[l+2]),S=d[l]*u.cx+d[l+4]*u.cy+d[l+8]*u.cz+d[l+12],C=d[l+1]*u.cx+d[l+5]*u.cy+d[l+9]*u.cz+d[l+13],w=d[l+2]*u.cx+d[l+6]*u.cy+d[l+10]*u.cz+d[l+14],T=u.radius*x,E=(S-r[0])*i[0]+(C-r[1])*i[1]+(w-r[2])*i[2],D=ie(W(u.height*x,E,a,o),u.lodPixels,e.lastLod[g]);e.lastLod[g]=D,e.lod[g]=D;let O=0;if(G(t,0,6,S,C,w,T)&&(O|=1,h[D]++),e.params[g*4+2]<.5){let e=Math.min(D+1,_-1),r=S,i=C,a=w;if(c){let e=Math.min((C+T-c.groundY)/Math.max(c.toLight[1],.08),90);r-=c.toLight[0]*e,i-=c.toLight[1]*e,a-=c.toLight[2]*e}for(let o=1;o<n;o++)if(G(t,o*24,6,S,C,w,T)){if(c&&o>=2){let e=(o-2)*4,t=c.spheres[e+3]*.84-T-.6;if(t>0&&Math.hypot(S-c.spheres[e],C-c.spheres[e+1],w-c.spheres[e+2])<t&&Math.hypot(r-c.spheres[e],i-c.spheres[e+1],a-c.spheres[e+2])<t)continue}O|=1<<o,h[o*de+e]++}}e.mask[g]=O}let v=0;for(let e=0;e<30;e++)g[e]=v,v+=h[e],h[e]=0;for(let t=0;t<l;t++){let r=e.mask[t];if(r===0)continue;let i=e.lod[t],a=Math.min(i+1,_-1);r&1&&(e.visible[g[i]+h[i]++]=t);for(let i=1;i<n;i++)if(r&1<<i){let n=i*de+a;e.visible[g[n]+h[n]++]=t}}e.prevCount=l,e.parity^=1;let y=this.device.queue;l>0&&(y.writeBuffer(e.instBuf,0,e.instData,0,l*144),y.writeBuffer(e.boneBufs[e.parity],0,e.bones,0,l*u.boneCount*12),y.writeBuffer(e.visBuf,0,e.visible,0,Math.max(v,1)))}draw(e,t,n){let r=t.model,i=!1;for(let a=0;a<r.lodCount;a++){let o=n*de+a,s=t.segCount[o];if(s===0)continue;i||=(e.setPipeline(n===0?this.gbufferPipeline:this.shadowPipeline),e.setBindGroup(1,t.bindGroups[t.parity]),!0);let c=r.lods[a];e.setVertexBuffer(0,c.vb),e.setIndexBuffer(c.ib,c.format),e.drawIndexed(c.indexCount,s,0,0,t.segOffset[o]),this.drawCalls++,this.triangles+=c.indexCount/3*s,n===0&&(this.visibleInstances+=s)}}},he=`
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
`,ge=`
${he}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(rtVertex(vi, ii), 1.0);
}
`,_e=e=>`
${he}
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
`,ve=`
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
`;function ye(){return{wgsl:()=>ve,createBindGroupLayout:e=>e.createBindGroupLayout({label:`terrain-default-material`,entries:[]}),createBindGroup:(e,t)=>e.createBindGroup({layout:t,entries:[]})}}var be=5,xe=5,Se=1536,Ce=class{minY;maxY;size;device;levels;leafSize;minH=[];maxH=[];r0=32;cam=new Float32Array(3);cap=2048;nodeData=new Float32Array(this.cap*4);nodePart=new Uint8Array(this.cap);nodeMinY=new Float32Array(this.cap);nodeMaxY=new Float32Array(this.cap);nodeCount=0;visible=new Uint32Array(this.cap*be);segOffset=new Uint32Array(25);segCount=new Uint32Array(25);nodeBuf;visBuf;paramBuf;params=new Float32Array(4);heightTex;normalTex;indexBuf;bgl;bindGroup;materialBindGroup;gbufferPipeline;shadowPipeline;sampler;constructor(e,t,n,r,i,a,o){this.device=e,this.size=t.size;let s=t.res;this.levels=Math.max(0,Math.ceil(Math.log2((s-1)/32))),this.leafSize=t.size/(1<<this.levels),this.heightTex=e.createTexture({label:`terrain-height`,size:[s,s],format:`r32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.heightTex},t.heights,{bytesPerRow:s*4},[s,s]);let c=t.size/(s-1),l=new Int8Array(s*s*4),u=t.heights,d=1/0,f=-1/0;for(let e=0;e<s;e++){let t=e>0?e-1:e,n=e<s-1?e+1:e;for(let r=0;r<s;r++){let i=r>0?r-1:r,a=r<s-1?r+1:r,o=u[e*s+r];o<d&&(d=o),o>f&&(f=o);let p=(u[e*s+a]-u[e*s+i])/((a-i)*c),m=(u[n*s+r]-u[t*s+r])/((n-t)*c),h=1/Math.hypot(p,1,m),g=(e*s+r)*4;l[g]=Math.round(-p*h*127),l[g+1]=Math.round(h*127),l[g+2]=Math.round(-m*h*127),l[g+3]=127}}this.minY=d,this.maxY=f,this.normalTex=e.createTexture({label:`terrain-normal`,size:[s,s],format:`rgba8snorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.normalTex},l,{bytesPerRow:s*4},[s,s]);let p=1<<this.levels,m=new Float32Array(p*p),h=new Float32Array(p*p),g=(s-1)/p;for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=Math.max(0,Math.floor(t*g)),r=Math.min(s-1,Math.ceil((t+1)*g)),i=Math.max(0,Math.floor(e*g)),a=Math.min(s-1,Math.ceil((e+1)*g)),o=1/0,c=-1/0;for(let e=i;e<=a;e++)for(let t=n;t<=r;t++){let n=u[e*s+t];n<o&&(o=n),n>c&&(c=n)}m[e*p+t]=o,h[e*p+t]=c}this.minH.push(m),this.maxH.push(h);for(let e=1;e<=this.levels;e++){let t=1<<this.levels-e,n=t*2,r=new Float32Array(t*t),i=new Float32Array(t*t);for(let e=0;e<t;e++)for(let a=0;a<t;a++){let o=e*2*n+a*2;r[e*t+a]=Math.min(m[o],m[o+1],m[o+n],m[o+n+1]),i[e*t+a]=Math.max(h[o],h[o+1],h[o+n],h[o+n+1])}this.minH.push(r),this.maxH.push(i),m=r,h=i}let _=new Uint16Array(6144),v=0;for(let e=0;e<4;e++){let t=(e&1)*16,n=(e>>1)*16;for(let e=n;e<n+16;e++)for(let n=t;n<t+16;n++){let t=e*33+n,r=t+33,i=t+1,a=r+1;_[v++]=t,_[v++]=r,_[v++]=i,_[v++]=i,_[v++]=r,_[v++]=a}}this.indexBuf=e.createBuffer({label:`terrain-index`,size:_.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(this.indexBuf,0,_),this.paramBuf=e.createBuffer({label:`terrain-params`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.params[0]=t.size,this.params[1]=s,this.params[2]=this.r0,this.params[3]=32,this.sampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});let y=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT;this.bgl=e.createBindGroupLayout({label:`terrain`,entries:[{binding:0,visibility:y,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.VERTEX,texture:{sampleType:`unfilterable-float`}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:3,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),this.allocNodeBuffers();let b=n.createBindGroupLayout(e);this.materialBindGroup=n.createBindGroup(e,b);let x=e.createShaderModule({label:`terrain-gbuffer`,code:_e(n.wgsl(2))});this.gbufferPipeline=e.createRenderPipeline({label:`terrain-gbuffer`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl,b]}),vertex:{module:x,entryPoint:`rtVs`},fragment:{module:x,entryPoint:`rtFs`,targets:i},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:a,depthWriteEnabled:!0,depthCompare:`greater`}});let S=e.createShaderModule({label:`terrain-shadow`,code:ge});this.shadowPipeline=e.createRenderPipeline({label:`terrain-shadow`,layout:e.createPipelineLayout({bindGroupLayouts:[r,this.bgl]}),vertex:{module:S,entryPoint:`vs`},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:o,depthWriteEnabled:!0,depthCompare:`less`,depthBias:1,depthBiasSlopeScale:2}})}allocNodeBuffers(){let e=this.device;this.nodeBuf?.destroy(),this.visBuf?.destroy(),this.nodeBuf=e.createBuffer({label:`terrain-nodes`,size:this.cap*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.visBuf=e.createBuffer({label:`terrain-visible`,size:this.cap*be*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bindGroup=e.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.paramBuf}},{binding:1,resource:this.heightTex.createView()},{binding:2,resource:{buffer:this.nodeBuf}},{binding:3,resource:{buffer:this.visBuf}},{binding:4,resource:this.normalTex.createView()},{binding:5,resource:this.sampler}]})}addNode(e,t,n,r,i,a){if(this.nodeCount>=this.cap)return;let o=this.leafSize*(1<<e),s=this.nodeCount*4;this.nodeData[s]=-this.size*.5+t*o,this.nodeData[s+1]=-this.size*.5+n*o,this.nodeData[s+2]=o,this.nodeData[s+3]=e,this.nodePart[this.nodeCount]=r,this.nodeMinY[this.nodeCount]=i,this.nodeMaxY[this.nodeCount]=a,this.nodeCount++}overflow=0;dist2(e,t,n){let r=this.leafSize*(1<<e),i=1<<this.levels-e,a=-this.size*.5+t*r,o=-this.size*.5+n*r,s=this.minH[e][n*i+t],c=this.maxH[e][n*i+t],l=this.cam,u=l[0]<a?a-l[0]:l[0]>a+r?l[0]-a-r:0,d=l[2]<o?o-l[2]:l[2]>o+r?l[2]-o-r:0,f=l[1]<s?s-l[1]:l[1]>c?l[1]-c:0;return u*u+f*f+d*d}selectNode(e,t,n){let r=this.dist2(e,t,n),i=this.r0*(1<<e);if(e<this.levels&&r>i*i)return!1;let a=1<<this.levels-e,o=i*.5;if(e===0||r>o*o)return this.addNode(e,t,n,4,this.minH[e][n*a+t],this.maxH[e][n*a+t]),!0;let s=a*2;for(let r=0;r<4;r++){let i=t*2+(r&1),a=n*2+(r>>1);this.selectNode(e-1,i,a)||this.addNode(e,t,n,r,this.minH[e-1][a*s+i],this.maxH[e-1][a*s+i])}return!0}prepare(e,t,n,r,i=14){let a=this.leafSize/32,o=this.maxY-this.minY;this.r0=Math.max(a*r/i,this.leafSize*3.6+Math.min(o,this.leafSize)*.5),this.params[2]=this.r0,this.device.queue.writeBuffer(this.paramBuf,0,this.params),this.cam[0]=e[0],this.cam[1]=e[1],this.cam[2]=e[2],this.nodeCount=0,this.selectNode(this.levels,0,0),this.nodeCount>=this.cap&&this.overflow++;let s=this.segCount,c=this.segOffset;s.fill(0);let l=e=>this.leafSize*(1<<e)*.5;for(let e=0;e<2;e++){if(e===1){let e=0;for(let t=0;t<25;t++)c[t]=e,e+=s[t],s[t]=0}for(let r=0;r<this.nodeCount;r++){let i=this.nodePart[r],a=r*4,o=this.nodeData[a],u=this.nodeData[a+1],d=this.nodeData[a+2];if(i<4){let e=l(this.nodeData[a+3]);o+=(i&1)*e,u+=(i>>1)*e,d=e}for(let a=0;a<n;a++){if(!oe(t,a*24,6,o,this.nodeMinY[r],u,o+d,this.nodeMaxY[r],u+d))continue;let n=a*xe+i;e===1&&(this.visible[c[n]+s[n]]=r),s[n]++}}}let u=0;for(let e=0;e<25;e++)u+=s[e];this.device.queue.writeBuffer(this.nodeBuf,0,this.nodeData,0,Math.max(this.nodeCount,1)*4),this.device.queue.writeBuffer(this.visBuf,0,this.visible,0,Math.max(u,1)),this.overflow>0&&(this.overflow=0,this.cap*=2,this.nodeData=new Float32Array(this.cap*4),this.nodePart=new Uint8Array(this.cap),this.nodeMinY=new Float32Array(this.cap),this.nodeMaxY=new Float32Array(this.cap),this.visible=new Uint32Array(this.cap*be),this.allocNodeBuffers())}draw(e,t,n){e.setPipeline(n?this.shadowPipeline:this.gbufferPipeline),e.setBindGroup(1,this.bindGroup),n||e.setBindGroup(2,this.materialBindGroup),e.setIndexBuffer(this.indexBuf,`uint16`);let r=0;for(let n=0;n<xe;n++){let i=t*xe+n,a=this.segCount[i];if(a===0)continue;let o=n===4?Se*4:Se;e.drawIndexed(o,a,n===4?0:n*Se,0,this.segOffset[i]),r+=o/3*a}return r}drawCount(e){let t=0;for(let n=0;n<xe;n++)this.segCount[e*xe+n]>0&&t++;return t}destroy(){this.heightTex.destroy(),this.normalTex.destroy(),this.nodeBuf.destroy(),this.visBuf.destroy(),this.indexBuf.destroy(),this.paramBuf.destroy()}},we=`rgba16float`;function Te(e){let t=6460,n=6360.05,r=Math.max(e,-.05),i=-6360.05*r+Math.sqrt(Math.max(n*n*(r*r-1)+t*t,0)),a=0,o=0,s=0;for(let e=0;e<48;e++){let t=i*(e+.5)/48,c=Math.max(Math.sqrt(n*n+t*t+2*n*t*r)-6360,0);a+=Math.exp(-c/8),o+=Math.exp(-c/1.2),s+=Math.max(0,1-Math.abs(c-25)/15)}let c=i/48;return a*=c,o*=c,s*=c,[Math.exp(-(.005802*a+.00444*o+65e-5*s)),Math.exp(-(.013558*a+.00444*o+.001881*s)),Math.exp(-(.0331*a+.00444*o+85e-6*s))]}var Ee=class{envView;shBuffer;device;skyTex;envTex;params=new Float32Array(12);paramBuf;skyPipeline;downPipeline;prePipeline;shPipeline;skyBG;downBGs=[];preBG;shBG;skyFaceViews=[];envFaceViews=[];skyMips;key=``;constructor(e){this.device=e,this.skyMips=Math.log2(256)+1;let t=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;this.skyTex=e.createTexture({label:`sky-cube`,size:[256,256,6],format:we,usage:t,mipLevelCount:this.skyMips}),this.envTex=e.createTexture({label:`env-cube`,size:[256,256,6],format:we,usage:t,mipLevelCount:7}),this.envView=this.envTex.createView({dimension:`cube`}),this.shBuffer=e.createBuffer({label:`env-sh`,size:144,usage:GPUBufferUsage.STORAGE}),this.paramBuf=e.createBuffer({label:`sky-params`,size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let n=(e,t)=>{let n=[];for(let r=0;r<t;r++)n.push([0,1,2,3,4,5].map(t=>e.createView({dimension:`2d`,baseMipLevel:r,mipLevelCount:1,baseArrayLayer:t,arrayLayerCount:1})));return n};this.skyFaceViews=n(this.skyTex,this.skyMips),this.envFaceViews=n(this.envTex,7);let r=e.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`}),i=(t,n)=>{let r=e.createShaderModule({label:t,code:n});return e.createRenderPipeline({label:t,layout:`auto`,vertex:{module:r,entryPoint:`vsFace`},fragment:{module:r,entryPoint:`fs`,targets:[{format:we}]}})};this.skyPipeline=i(`sky-face`,E),this.downPipeline=i(`sky-downsample`,D),this.prePipeline=i(`env-prefilter`,O),this.skyBG=e.createBindGroup({layout:this.skyPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.paramBuf}}]});for(let t=1;t<this.skyMips;t++)this.downBGs.push(e.createBindGroup({layout:this.downPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`,baseMipLevel:t-1,mipLevelCount:1})},{binding:1,resource:r}]}));this.preBG=e.createBindGroup({layout:this.prePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`cube`})},{binding:1,resource:r}]}),this.shPipeline=e.createComputePipeline({label:`sh-project`,layout:`auto`,compute:{module:e.createShaderModule({code:k}),entryPoint:`main`}}),this.shBG=e.createBindGroup({layout:this.shPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.skyTex.createView({dimension:`2d-array`,baseMipLevel:4,mipLevelCount:1})},{binding:1,resource:{buffer:this.shBuffer}}]})}update(e,t,n,r,i){let a=this.params;a[0]=t[0],a[1]=t[1],a[2]=t[2],a[3]=i,a[4]=n[0],a[5]=n[1],a[6]=n[2],a[7]=0,a[8]=r[0],a[9]=r[1],a[10]=r[2],a[11]=0;let o=``;for(let e=0;e<12;e++)o+=a[e].toFixed(4)+`,`;if(o===this.key)return!1;this.key=o,this.device.queue.writeBuffer(this.paramBuf,0,a);let s=(t,n,r,i)=>{let a=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}]});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3,1,0,i),a.end()};for(let e=0;e<6;e++)s(this.skyFaceViews[0][e],this.skyPipeline,this.skyBG,e);for(let e=1;e<this.skyMips;e++)for(let t=0;t<6;t++)s(this.skyFaceViews[e][t],this.downPipeline,this.downBGs[e-1],t);for(let e=0;e<7;e++)for(let t=0;t<6;t++)s(this.envFaceViews[e][t],this.prePipeline,this.preBG,t+8*e);let c=e.beginComputePass();return c.setPipeline(this.shPipeline),c.setBindGroup(0,this.shBG),c.dispatchWorkgroups(1),c.end(),!0}},et=(e,t,n)=>{let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]},tt={goldenHour:{sunDirection:et(.8,.37,.3),sunIntensity:4.6,keyColor:[4.9,3.25,1.75],skyIntensity:1.35,skyTint:[1,.95,.9],groundAlbedo:[.13,.12,.06],cloudCoverage:.42,sunDisc:1,exposure:.56,bloom:.05,fog:{density:9e-4,heightFalloff:.05,baseHeight:0,sunScatter:.55,patchiness:0,startDistance:20,maxOpacity:.7}},dusk:{sunDirection:et(-.75,-.035,.65),sunIntensity:4.6,keyDirection:et(.45,.8,.35),keyColor:[.085,.125,.18],skyIntensity:3.2,skyTint:[.78,.96,1.08],groundAlbedo:[.05,.06,.05],cloudCoverage:.6,sunDisc:0,exposure:1.15,bloom:.09,fog:{density:.01,heightFalloff:.22,baseHeight:0,sunScatter:.6,patchiness:.8,startDistance:6,maxOpacity:.7}}},nt=`rgba16float`,rt=`depth32float`,it=`depth32float`,at=6,ot={taa:!0,sharpen:.7,aoRadius:.7,aoStrength:1,shadowDistance:260,shadowSoftness:.05,shadowMaxPenumbra:.22,contactShadows:.9,ssr:1,tonemapper:`agx`,saturation:1.22,contrast:1.12,vignette:.12,terrainTrianglePx:14,debugView:0},st=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r};async function ct(e,t={}){if(!navigator.gpu)throw Error(`WebGPU is not available`);let n=await navigator.gpu.requestAdapter({powerPreference:`high-performance`});if(!n)throw Error(`No WebGPU adapter`);let r=[];for(let e of[`timestamp-query`,`rg11b10ufloat-renderable`,`float32-filterable`,`indirect-first-instance`])n.features.has(e)&&r.push(e);let i=await n.requestDevice({requiredFeatures:r,requiredLimits:{maxColorAttachmentBytesPerSample:Math.min(n.limits.maxColorAttachmentBytesPerSample,64)}});return i.addEventListener(`uncapturederror`,e=>console.error(`[webgpu]`,e.error.message)),new lt(e,i,t)}var lt=class{device;canvas;settings;stats={cpuMs:0,gpuMs:{},gpuTotalMs:0,gpuSerial:0,drawCalls:0,triangles:0,visibleInstances:0};formats;layouts;features;context;canvasFormat;timer;units;terrain=null;sky;hooks=[];width=0;height=0;frameIndex=0;historyValid=!1;parity=0;gbufferTargets;frameData=new Float32Array(112);frameBufs=[];frameBGs=[];csmData=new Float32Array(104);csmBuf;envData=new Float32Array(20);envBuf;postData=new Float32Array(8);postBuf;aoData=new Float32Array(4);aoBuf;lightBuf;maxLights;emptyLights;view=o.create();proj=o.create();projJ=o.create();viewProj=o.create();viewProjNJ=o.create();prevViewProjNJ=o.create();invViewProj=o.create();fwd=new Float32Array(3);right=new Float32Array(3);upv=new Float32Array(3);planes=new Float32Array(120);cascades=B();depthRange=[0,0];prevJitter=[0,0];keyDir=new Float32Array(3);keyColor=new Float32Array(3);e0=new Float32Array(3);shadowCull={spheres:this.cascades.spheres,toLight:this.keyDir,groundY:0};linear;linearMip;shadowSampler;shadowMapSize;shadowTex;shadowLayerViews=[];shadowArrayView;gtaoPipe;aoBlurPipe;lightingPipe;lightVolPipe;taaPipe;bloomFirstPipe;bloomDownPipe;bloomUpPipe;finalPipe;tDepth;tAlbedo;tNormal;tMaterial;tEmissive;tMotion;tHdr;tHistory=[];tAoRaw;tAoBlur;tBloomDown;tBloomUp;vDepth;vAlbedo;vNormal;vMaterial;vEmissive;vMotion;vHdr;vHistory=[];vAoRaw;vAoBlur;vBloomDown=[];vBloomUp=[];bgGtao;bgAoBlur;bgLighting=[];bgLightVol;bgTaa=[];bgBloomDown=[];bgBloomUp=[];bgFinal=[];bgDepth;ctx;decalSurfacePipe;tDecalDepth=null;tDecalId=null;vDecalDepth;vDecalId;bgDecalResolve;bgDecalSurface;tAlbedoBefore=null;vAlbedoBefore;bgTaaDecal=[];cascadeInfo;constructor(e,t,n){this.canvas=e,this.device=t,this.settings={...ot,...n.settings},this.shadowMapSize=n.shadowMapSize??2048,this.maxLights=n.maxLights??1024,this.context=e.getContext(`webgpu`),this.canvasFormat=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:t,format:this.canvasFormat,alphaMode:`opaque`}),this.timer=new h(t),this.features={timestampQuery:t.features.has(`timestamp-query`),float32Filterable:t.features.has(`float32-filterable`),indirectFirstInstance:t.features.has(`indirect-first-instance`)};let r=t.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:nt;this.formats={gbuffer:[`rgba8unorm-srgb`,`rgba16float`,`rgba8unorm`,r,`rg16float`],depth:rt,hdr:nt,emissive:r,shadow:it},this.gbufferTargets=this.formats.gbuffer.map(e=>({format:e}));let i=t.createBindGroupLayout({label:`frame`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,buffer:{type:`uniform`}}]}),a=t.createBindGroupLayout({label:`scene-depth`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`depth`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`}}]});this.layouts={frame:i,depth:a};let o=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST;for(let e=0;e<5;e++){let n=t.createBuffer({label:`frame-${e}`,size:448,usage:o});this.frameBufs.push(n),this.frameBGs.push(t.createBindGroup({layout:i,entries:[{binding:0,resource:{buffer:n}}]}))}this.csmBuf=t.createBuffer({label:`csm`,size:416,usage:o}),this.envBuf=t.createBuffer({label:`env`,size:80,usage:o}),this.postBuf=t.createBuffer({label:`post`,size:32,usage:o}),this.aoBuf=t.createBuffer({label:`ao`,size:16,usage:o}),this.lightBuf=t.createBuffer({label:`lights`,size:this.maxLights*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.emptyLights={count:0,capacity:0,data:new Float32Array(8)},this.linear=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.linearMip=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.shadowSampler=t.createSampler({compare:`less-equal`,magFilter:`linear`,minFilter:`linear`}),this.shadowTex=t.createTexture({label:`shadow-cascades`,size:[this.shadowMapSize,this.shadowMapSize,4],format:it,usage:f});for(let e=0;e<4;e++)this.shadowLayerViews.push(this.shadowTex.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1}));this.shadowArrayView=this.shadowTex.createView({dimension:`2d-array`}),this.units=new me(t,i,this.gbufferTargets,rt,it),this.sky=new Ee(t),this.gtaoPipe=p(t,`gtao`,M,[{format:`rg16float`}]),this.aoBlurPipe=p(t,`ao-blur`,N,[{format:`rg16float`}]),this.lightingPipe=p(t,`lighting`,A,[{format:nt}]);let s=t.createShaderModule({label:`light-volumes`,code:j});this.lightVolPipe=t.createRenderPipeline({label:`light-volumes`,layout:`auto`,vertex:{module:s,entryPoint:`vs`},fragment:{module:s,entryPoint:`fs`,targets:[{format:nt,blend:{color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`,cullMode:`front`},depthStencil:{format:rt,depthWriteEnabled:!1,depthCompare:`less`}}),this.taaPipe=p(t,`taa`,F,[{format:nt}]),this.bloomFirstPipe=p(t,`bloom-down-first`,L,[{format:nt}],`fsDownFirst`),this.bloomDownPipe=p(t,`bloom-down`,L,[{format:nt}],`fsDown`),this.bloomUpPipe=p(t,`bloom-up`,R,[{format:nt}]),this.finalPipe=p(t,`final`,z,[{format:this.canvasFormat}]),this.decalSurfacePipe=p(t,`decal-surface`,P,[{format:`r8unorm`},{format:`rgba8unorm-srgb`}],`fs`,{format:rt,depthWriteEnabled:!0,depthCompare:`always`});let c=this.cascades;this.cascadeInfo={count:0,splits:c.splits,viewProj:c.viewProj,uvProj:c.uvProj,spheres:c.spheres,info:c.info,mapSize:this.shadowMapSize,toLight:this.keyDir,lightRight:c.right,lightUp:c.up,shadowView:this.shadowArrayView,shadowSampler:this.shadowSampler},this.ctx={device:t,frameBindGroup:this.frameBGs[0],depthBindGroup:null,time:0,cascades:this.cascadeInfo,frustumPlanes:this.planes.subarray(0,24)},this.resize(e.width,e.height)}resize(e,t){if(e=Math.max(8,Math.floor(e)),t=Math.max(8,Math.floor(t)),e===this.width&&t===this.height)return;this.width=e,this.height=t,this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t);let n=this.device;for(let e of[this.tDepth,this.tAlbedo,this.tNormal,this.tMaterial,this.tEmissive,this.tMotion,this.tHdr,this.tAoRaw,this.tAoBlur,this.tBloomDown,this.tBloomUp,...this.tHistory])e?.destroy();this.tDecalDepth?.destroy(),this.tDecalId?.destroy(),this.tAlbedoBefore?.destroy(),this.tDecalDepth=null,this.tDecalId=null,this.tAlbedoBefore=null;let r=this.formats.gbuffer;this.tDepth=d(n,`depth`,e,t,rt,f),this.tAlbedo=d(n,`g-albedo`,e,t,r[0],f),this.tNormal=d(n,`g-normal`,e,t,r[1],f),this.tMaterial=d(n,`g-material`,e,t,r[2],f),this.tEmissive=d(n,`g-emissive`,e,t,r[3],f),this.tMotion=d(n,`g-motion`,e,t,r[4],f),this.tHdr=d(n,`hdr`,e,t,nt,f|GPUTextureUsage.COPY_SRC),this.tHistory=[0,1].map(r=>d(n,`history-${r}`,e,t,nt,f|GPUTextureUsage.COPY_DST));let i=Math.ceil(e/2),a=Math.ceil(t/2);this.tAoRaw=d(n,`ao-raw`,i,a,`rg16float`,f),this.tAoBlur=d(n,`ao-blur`,i,a,`rg16float`,f),this.tBloomDown=d(n,`bloom-down`,i,a,nt,f,at),this.tBloomUp=d(n,`bloom-up`,i,a,nt,f,5),this.vDepth=this.tDepth.createView(),this.vAlbedo=this.tAlbedo.createView(),this.vNormal=this.tNormal.createView(),this.vMaterial=this.tMaterial.createView(),this.vEmissive=this.tEmissive.createView(),this.vMotion=this.tMotion.createView(),this.vHdr=this.tHdr.createView(),this.vHistory=this.tHistory.map(e=>e.createView()),this.vAoRaw=this.tAoRaw.createView(),this.vAoBlur=this.tAoBlur.createView();let o=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1});this.vBloomDown=[],this.vBloomUp=[];for(let e=0;e<at;e++)this.vBloomDown.push(o(this.tBloomDown,e));for(let e=0;e<5;e++)this.vBloomUp.push(o(this.tBloomUp,e));let s={buffer:this.frameBufs[0]};this.bgGtao=m(n,this.gtaoPipe,[s,this.vDepth,this.vNormal,{buffer:this.aoBuf}]),this.bgAoBlur=m(n,this.aoBlurPipe,[this.vAoRaw]);let c=this.tBloomDown.createView();this.bgLighting=[0,1].map(e=>m(n,this.lightingPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,this.vEmissive,this.vAoBlur,this.shadowArrayView,this.shadowSampler,{buffer:this.csmBuf},this.sky.envView,this.linearMip,{buffer:this.sky.shBuffer},{buffer:this.envBuf},this.vHistory[1-e],c,this.vMotion])),this.bgLightVol=m(n,this.lightVolPipe,[s,this.vDepth,this.vAlbedo,this.vNormal,this.vMaterial,{buffer:this.lightBuf}]),this.bgTaa=[0,1].map(e=>m(n,this.taaPipe,[s,this.vHdr,this.vHistory[1-e],this.vMotion,this.vDepth,this.linear,this.vMaterial,this.vAlbedo,this.vAlbedo])),this.bgBloomDown=[0,1].map(e=>{let t=[m(n,this.bloomFirstPipe,[this.vHistory[e],this.linear])];for(let e=1;e<at;e++)t.push(m(n,this.bloomDownPipe,[this.vBloomDown[e-1],this.linear]));return t}),this.bgBloomUp=[];for(let e=0;e<5;e++){let t=e===4?this.vBloomDown[5]:this.vBloomUp[e+1];this.bgBloomUp.push(m(n,this.bloomUpPipe,[t,this.linear,this.vBloomDown[e]]))}this.bgFinal=[0,1].map(e=>m(n,this.finalPipe,[s,this.vHistory[e],this.vBloomUp[0],this.linear,{buffer:this.postBuf}])),this.bgDepth=n.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDepth},{binding:1,resource:this.vMaterial}]}),this.ctx.depthBindGroup=this.bgDepth,this.historyValid=!1}ensureDecalSurface(){if(this.tDecalDepth)return;let e=this.device;this.tDecalDepth=d(e,`decal-depth`,this.width,this.height,rt,f),this.tDecalId=d(e,`decal-id`,this.width,this.height,`r8unorm`,f),this.vDecalDepth=this.tDecalDepth.createView(),this.vDecalId=this.tDecalId.createView(),this.tAlbedoBefore=d(e,`albedo-before-decals`,this.width,this.height,`rgba8unorm-srgb`,f),this.vAlbedoBefore=this.tAlbedoBefore.createView(),this.bgDecalResolve=m(e,this.decalSurfacePipe,[this.vDepth,this.vMaterial,this.vAlbedo]),this.bgTaaDecal=[0,1].map(t=>m(e,this.taaPipe,[{buffer:this.frameBufs[0]},this.vHdr,this.vHistory[1-t],this.vMotion,this.vDepth,this.linear,this.vMaterial,this.vAlbedoBefore,this.vAlbedo])),this.bgDecalSurface=e.createBindGroup({layout:this.layouts.depth,entries:[{binding:0,resource:this.vDecalDepth},{binding:1,resource:this.vDecalId}]})}addModel(e){return this.units.addModel(e)}createBatch(e,t){return this.units.createBatch(e,t)}createPointLights(e){return{count:0,capacity:e,data:new Float32Array(e*8)}}setTerrain(e,t){this.terrain?.destroy(),this.terrain=new Ce(this.device,e,t??ye(),this.layouts.frame,this.gbufferTargets,rt,it)}addHooks(e){return this.hooks.push(e),()=>{let t=this.hooks.indexOf(e);t>=0&&this.hooks.splice(t,1)}}writeFrame(e,t){let n=this.frameData;n.set(t,0),this.device.queue.writeBuffer(this.frameBufs[e],0,n)}render(e){let t=performance.now(),n=this.device,r=n.queue,i=this.settings,a=e.lighting,s=e.camera,c=this.width,l=this.height;this.timer.beginFrame(),e.cut&&(this.historyValid=!1),this.parity^=1;let u=this.parity,d=s.up??[0,1,0];o.lookAt(this.view,s.eye,s.target,d),o.perspectiveReverseZ(this.proj,s.fovY,c/l,s.near),o.copy(this.projJ,this.proj);let f=0,p=0;if(i.taa){let e=this.frameIndex%16+1;f=(st(e,2)-.5)*2/c,p=(st(e,3)-.5)*2/l,this.projJ[8]=-f,this.projJ[9]=-p}o.mul(this.viewProjNJ,this.proj,this.view),o.mul(this.viewProj,this.projJ,this.view),o.invert(this.invViewProj,this.viewProj),this.historyValid||o.copy(this.prevViewProjNJ,this.viewProjNJ);let m=this.view;this.right[0]=m[0],this.right[1]=m[4],this.right[2]=m[8],this.upv[0]=m[1],this.upv[1]=m[5],this.upv[2]=m[9],this.fwd[0]=-m[2],this.fwd[1]=-m[6],this.fwd[2]=-m[10];let h=Math.tan(s.fovY*.5),g=c/l,_=l/(2*h),v=a.sunDirection,y=a.keyDirection??v,b=Math.hypot(y[0],y[1],y[2])||1;this.keyDir[0]=y[0]/b,this.keyDir[1]=y[1]/b,this.keyDir[2]=y[2]/b;let x=Te(v[1]);if(a.keyColor)this.keyColor[0]=a.keyColor[0],this.keyColor[1]=a.keyColor[1],this.keyColor[2]=a.keyColor[2];else{let e=a.sunIntensity*Math.min(1,Math.max(0,v[1]*12+.6));this.keyColor[0]=e*x[0],this.keyColor[1]=e*x[1],this.keyColor[2]=e*x[2]}for(let e=0;e<3;e++)this.e0[e]=Math.PI*a.sunIntensity*a.skyIntensity*a.skyTint[e];let S=n.createCommandEncoder();this.sky.update(S,v,this.e0,a.groundAlbedo,a.cloudCoverage);let C=this.terrain?this.terrain.minY-.5:-1,w=this.terrain?this.terrain.maxY+4:6;U(this.depthRange,s.eye,this.fwd,this.right,this.upv,h,g,C,w,s.near,i.shadowDistance);let T=Math.max(s.near,ne(this.depthRange[0],4)),E=Math.min(i.shadowDistance,te(this.depthRange[1],4)),D=Math.max(60,(w-C)/Math.max(this.keyDir[1],.08)+20),O=H(this.cascades,s.eye,this.fwd,h,g,T,Math.max(E,T*1.5),this.keyDir,this.shadowMapSize,4,.8,D);ae(this.planes,this.viewProjNJ);for(let e=0;e<O.count;e++)ae(this.planes.subarray((e+1)*24,(e+2)*24),O.viewProj.subarray(e*16,e*16+16));let k=this.frameData;k.set(this.viewProjNJ,16),k.set(this.prevViewProjNJ,32),k.set(this.invViewProj,48),k.set(this.view,64),k[80]=s.eye[0],k[81]=s.eye[1],k[82]=s.eye[2],k[83]=e.time,k[84]=this.keyDir[0],k[85]=this.keyDir[1],k[86]=this.keyDir[2],k[87]=0,k[88]=this.keyColor[0],k[89]=this.keyColor[1],k[90]=this.keyColor[2],k[91]=0,k[92]=c,k[93]=l,k[94]=1/c,k[95]=1/l,k[96]=f,k[97]=p,k[98]=this.prevJitter[0],k[99]=this.prevJitter[1],k[100]=this.frameIndex,k[101]=s.near,k[102]=a.exposure,k[103]=+!!this.historyValid,k[104]=this.proj[0],k[105]=this.proj[5],k[106]=+!!i.taa,k[107]=i.debugView,k[108]=s.eye[0],k[109]=s.eye[1],k[110]=s.eye[2],k[111]=_,this.writeFrame(0,this.viewProj);for(let e=0;e<O.count;e++)this.writeFrame(e+1,O.viewProj.subarray(e*16,e*16+16));let A=this.csmData;A.set(O.uvProj,0),A.set(O.spheres,64),A.set(O.info,80),A[96]=O.right[0],A[97]=O.right[1],A[98]=O.right[2],A[99]=O.count,A[100]=O.up[0],A[101]=O.up[1],A[102]=O.up[2],A[103]=0,r.writeBuffer(this.csmBuf,0,A);let j=this.envData,M=a.fog;j[0]=v[0],j[1]=v[1],j[2]=v[2],j[3]=a.sunDisc,j[4]=a.sunIntensity*x[0]*60,j[5]=a.sunIntensity*x[1]*60,j[6]=a.sunIntensity*x[2]*60,j[7]=0,j[8]=M.density,j[9]=M.heightFalloff,j[10]=M.baseHeight,j[11]=M.sunScatter,j[12]=M.patchiness,j[13]=M.startDistance,j[14]=M.maxOpacity,j[15]=i.ssr,j[16]=i.shadowMaxPenumbra,j[17]=i.contactShadows,j[18]=i.aoStrength,j[19]=i.shadowSoftness,r.writeBuffer(this.envBuf,0,j);let N=this.postData,P=0;for(let e=0,t=1;e<at;e++,t*=I)P+=t;N[0]=i.taa?i.sharpen:i.sharpen*.4,N[1]=a.bloom,N[2]=1/P,N[3]=+(i.tonemapper===`aces`),N[4]=i.vignette,N[5]=i.saturation,N[6]=i.contrast,N[7]=0,r.writeBuffer(this.postBuf,0,N),this.aoData[0]=i.aoRadius,this.aoData[1]=.615,this.aoData[2]=l/1440*220,this.aoData[3]=1.35,r.writeBuffer(this.aoBuf,0,this.aoData);let F=e.lights??this.emptyLights,L=Math.min(F.count,this.maxLights);L>0&&r.writeBuffer(this.lightBuf,0,F.data,0,L*8);let R=1+O.count;this.units.beginFrame(),this.shadowCull.groundY=this.terrain?this.terrain.minY:-1e3;for(let t of e.batches)this.units.prepare(t,this.planes,R,s.eye,this.fwd,this.proj[5],l,!this.historyValid,this.shadowCull);this.terrain?.prepare(s.eye,this.planes,R,_,i.terrainTrianglePx);let z=0,B=0,V=this.ctx;V.time=e.time,V.frameBindGroup=this.frameBGs[0],V.depthBindGroup=this.bgDepth,this.cascadeInfo.count=O.count;for(let e of this.hooks)e.prepare?.(V);for(let t=0;t<O.count;t++){let n=S.beginRenderPass({label:`shadow-${t}`,colorAttachments:[],depthStencilAttachment:{view:this.shadowLayerViews[t],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`shadows`)});n.setBindGroup(0,this.frameBGs[t+1]);for(let r of e.batches)this.units.draw(n,r,t+1);this.terrain&&(z+=this.terrain.draw(n,t+1,!0),B+=this.terrain.drawCount(t+1)),V.frameBindGroup=this.frameBGs[t+1];for(let e of this.hooks)e.shadow?.(n,V,t);n.end()}V.frameBindGroup=this.frameBGs[0];{let t={r:0,g:0,b:0,a:0},n=e=>({view:e,clearValue:t,loadOp:`clear`,storeOp:`store`}),r=S.beginRenderPass({label:`gbuffer`,colorAttachments:[n(this.vAlbedo),n(this.vNormal),n(this.vMaterial),n(this.vEmissive),n(this.vMotion)],depthStencilAttachment:{view:this.vDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`gbuffer`)});r.setBindGroup(0,this.frameBGs[0]);for(let t of e.batches)this.units.draw(r,t,0);for(let e of this.hooks)e.gbuffer?.(r,V);this.terrain&&(r.setBindGroup(0,this.frameBGs[0]),z+=this.terrain.draw(r,0,!1),B+=this.terrain.drawCount(0)),r.end()}let ee=this.hooks.some(e=>e.decals);if(ee){{this.ensureDecalSurface();let e=S.beginRenderPass({label:`decal-surface`,colorAttachments:[{view:this.vDecalId,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]},{view:this.vAlbedoBefore,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}],depthStencilAttachment:{view:this.vDecalDepth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:this.timer.pass(`decals`)});e.setPipeline(this.decalSurfacePipe),e.setBindGroup(0,this.bgDecalResolve),e.draw(3),e.end(),V.depthBindGroup=this.bgDecalSurface}let e=S.beginRenderPass({label:`decals`,colorAttachments:[{view:this.vAlbedo,loadOp:`load`,storeOp:`store`},{view:this.vEmissive,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`decals`)});e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.decals?.(e,V);e.end(),V.depthBindGroup=this.bgDepth}let re=(e,t,n,r,i=e)=>{let a=S.beginRenderPass({label:e,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}],timestampWrites:this.timer.pass(i)});a.setPipeline(n),a.setBindGroup(0,r),a.draw(3),a.end()};if(re(`gtao`,this.vAoRaw,this.gtaoPipe,this.bgGtao,`ao`),re(`ao-blur`,this.vAoBlur,this.aoBlurPipe,this.bgAoBlur,`ao`),re(`lighting`,this.vHdr,this.lightingPipe,this.bgLighting[u]),L>0||this.hooks.some(e=>e.forward)){let e=S.beginRenderPass({label:`forward`,colorAttachments:[{view:this.vHdr,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:this.vDepth,depthReadOnly:!0},timestampWrites:this.timer.pass(`lights+forward`)});L>0&&(e.setPipeline(this.lightVolPipe),e.setBindGroup(0,this.bgLightVol),e.draw(36,L)),e.setBindGroup(0,this.frameBGs[0]);for(let t of this.hooks)t.forward?.(e,V);e.end()}i.taa?re(`taa`,this.vHistory[u],this.taaPipe,ee?this.bgTaaDecal[u]:this.bgTaa[u]):S.copyTextureToTexture({texture:this.tHdr},{texture:this.tHistory[u]},[c,l]);for(let e=0;e<at;e++)re(`bloom-down`,this.vBloomDown[e],e===0?this.bloomFirstPipe:this.bloomDownPipe,this.bgBloomDown[u][e],`bloom`);for(let e=4;e>=0;e--)re(`bloom-up`,this.vBloomUp[e],this.bloomUpPipe,this.bgBloomUp[e],`bloom`);re(`final`,this.context.getCurrentTexture().createView(),this.finalPipe,this.bgFinal[u],`post`);let W=this.timer.resolve(S);r.submit([S.finish()]),W?.(),o.copy(this.prevViewProjNJ,this.viewProjNJ),this.prevJitter[0]=f,this.prevJitter[1]=p,this.historyValid=!0,this.frameIndex++;let ie=this.stats;ie.drawCalls=this.units.drawCalls+B+9+12,ie.triangles=this.units.triangles+z,ie.visibleInstances=this.units.visibleInstances,ie.gpuMs=this.timer.ms,ie.gpuTotalMs=this.timer.totalMs,ie.gpuSerial=this.timer.serial,ie.cpuMs=performance.now()-t}};function ut(e){return e=Math.imul(e^e>>>16,0x7feb352d),((e=Math.imul(e^e>>>15,0x846ca68b))^e>>>16)>>>0}var dt=(e,t)=>ut((Math.imul(e|0,0x9e3779b1)^ut(t|0))>>>0),ft=(e,t,n)=>dt(dt(e,t),n),pt=e=>(e>>>8)/16777216;function mt(e){let t=ut(e>>>0),n=ut(t^0x68bc21eb),r=ut(n^48610963),i=1,a=()=>{let e=(t+n|0)+i|0;return i=i+1|0,t=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+e|0,e>>>0};for(let e=0;e<12;e++)a();let o=()=>(a()>>>8)/16777216;return{u32:a,float:o,range:(e,t)=>e+(t-e)*o(),int:e=>Math.floor(o()*e),fork:()=>mt(a())}}function ht(e,t){let n=mt(e),r=t;if(r<=64){let e=new Float64Array(r*r),t=new Float64Array(r*r);for(let i=0;i<r*r;i++){let r=0,a=0,o=0;do r=n.range(-1,1),a=n.range(-1,1),o=r*r+a*a;while(o>1||o<.01);o=1/Math.sqrt(o),e[i]=r*o,t[i]=a*o}return{P:r,small:!0,tx:e,ty:t,perm:new Uint16Array}}let i=new Uint16Array(r*2+2),a=new Uint16Array(r);for(let e=0;e<r;e++)a[e]=e;for(let e=r-1;e>0;e--){let t=n.int(e+1),r=a[e];a[e]=a[t],a[t]=r}for(let e=0;e<r*2+2;e++)i[e]=a[e%r];let o=new Float64Array(r),s=new Float64Array(r);for(let e=0;e<r;e++){let t=0,r=0,i=0;do t=n.range(-1,1),r=n.range(-1,1),i=t*t+r*r;while(i>1||i<.01);i=1/Math.sqrt(i),o[e]=t*i,s[e]=r*i}return{P:r,small:!1,tx:o,ty:s,perm:i}}function gt(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=ht(e,t);if(r)return(e,t)=>{let r=Math.floor(e),o=Math.floor(t),s=r%n,c=o%n;s<0&&(s+=n),c<0&&(c+=n);let l=s+1===n?0:s+1,u=c+1===n?0:c+1,d=e-r,f=t-o,p=d*d*d*(d*(d*6-15)+10),m=f*f*f*(f*(f*6-15)+10),h=c*n+s,g=c*n+l,_=u*n+s,v=u*n+l,y=i[h]*d+a[h]*f,b=i[g]*(d-1)+a[g]*f,x=i[_]*d+a[_]*(f-1),S=i[v]*(d-1)+a[v]*(f-1),C=y+(b-y)*p;return(C+(x+(S-x)*p-C)*m)*1.5};let s=i,c=a;return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=r%n,l=i%n;a<0&&(a+=n),l<0&&(l+=n);let u=e-r,d=t-i,f=u*u*u*(u*(u*6-15)+10),p=d*d*d*(d*(d*6-15)+10),m=o[a],h=o[a+1],g=o[m+l],_=o[h+l],v=o[m+l+1],y=o[h+l+1],b=s[g]*u+c[g]*d,x=s[_]*(u-1)+c[_]*d,S=s[v]*u+c[v]*(d-1),C=s[y]*(u-1)+c[y]*(d-1),w=b+(x-b)*f;return(w+(S+(C-S)*f-w)*p)*1.5}}var _t=4096,vt=new Int32Array(_t),yt=new Int32Array(_t),bt=new Float64Array(_t),xt=new Float64Array(_t);function St(e,t=256){let{P:n,small:r,tx:i,ty:a,perm:o}=ht(e,t);return(e,t,s,c,l,u)=>{for(let e=0;e<t;e++){let t=c[e],i=Math.floor(t),a=i%n;a<0&&(a+=n);let s=t-i;bt[e]=s,xt[e]=s*s*s*(s*(s*6-15)+10),r?(vt[e]=a,yt[e]=a+1===n?0:a+1):(vt[e]=o[a],yt[e]=o[a+1])}for(let c=0;c<s;c++){let s=l[c],d=Math.floor(s),f=d%n;f<0&&(f+=n);let p=s-d,m=p-1,h=p*p*p*(p*(p*6-15)+10),g=c*t;if(r){let r=f*n,o=(f+1===n?0:f+1)*n;for(let n=0;n<t;n++){let t=bt[n],s=t-1,c=xt[n],l=r+vt[n],d=r+yt[n],f=o+vt[n],_=o+yt[n],v=i[l]*t+a[l]*p,y=i[d]*s+a[d]*p,b=i[f]*t+a[f]*m,x=i[_]*s+a[_]*m,S=v+(y-v)*c,C=b+(x-b)*c;e[g+n]+=u*((S+(C-S)*h)*1.5)}}else for(let n=0;n<t;n++){let t=bt[n],r=t-1,s=xt[n],c=vt[n],l=yt[n],d=o[c+f],_=o[l+f],v=o[c+f+1],y=o[l+f+1],b=i[d]*t+a[d]*p,x=i[_]*r+a[_]*p,S=i[v]*t+a[v]*m,C=i[y]*r+a[y]*m,w=b+(x-b)*s,T=S+(C-S)*s;e[g+n]+=u*((w+(T-w)*h)*1.5)}}}}function Ct(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1;for(let u=0;u<r;u++)s+=o*e(t*l+u*17.31,n*l-u*9.73),c+=o,o*=a,l*=i;return s/c}function wt(e,t,n,r,i=2,a=.5){let o=1,s=0,c=0,l=1,u=1;for(let d=0;d<r;d++){let r=e(t*l+d*31.7,n*l+d*12.9);r=1-(r<0?-r:r),r*=r,s+=o*r*u,c+=o,u=r,o*=a,l*=i}return s/c}function Tt(e,t){let n=mt(e),r=new Float32Array(t*t),i=new Float32Array(t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)r[e]=n.float(),i[e]=n.float(),a[e]=n.float();return{px:r,py:i,ph:a}}function Et(e,t){let{px:n,py:r,ph:i}=Tt(e,t);return(e,a,o)=>{let s=Math.floor(e),c=Math.floor(a),l=s%t,u=c%t;l<0&&(l+=t),u<0&&(u+=t);let d=(l===0?t:l)-1,f=l+1===t?0:l+1,p=1e9,m=1e9,h=0;for(let o=-1;o<=1;o++){let g=u+o;g<0?g+=t:g>=t&&(g-=t);let _=g*t,v=c+o;for(let t=-1;t<=1;t++){let o=_+(t<0?d:t>0?f:l),c=s+t+n[o]-e,u=v+r[o]-a,g=c*c+u*u;g<p?(m=p,p=g,h=i[o]):g<m&&(m=g)}}o[0]=Math.sqrt(p),o[1]=Math.sqrt(m),o[2]=h}}var en=new Int32Array(_t),tn=new Int32Array(_t),nn=new Int32Array(_t),rn=new Float64Array(_t);function an(e,t){let{px:n,py:r,ph:i}=Tt(e,t);return(e,a,o,s,c,l,u)=>{for(let e=0;e<s;e++){let n=Math.floor(l[e]),r=n%t;r<0&&(r+=t),rn[e]=n,tn[e]=r,en[e]=(r===0?t:r)-1,nn[e]=r+1===t?0:r+1}for(let d=0;d<c;d++){let c=u[d],f=Math.floor(c),p=f%t;p<0&&(p+=t);let m=((p===0?t:p)-1)*t,h=p*t,g=(p+1===t?0:p+1)*t,_=d*s;for(let t=0;t<s;t++){let s=l[t],u=rn[t],d=en[t],p=tn[t],v=nn[t],y=1e9,b=1e9,x=0;for(let e=-1;e<=1;e++){let t=e<0?m:e>0?g:h,a=f+e,o=t+d,l=u-1+n[o]-s,_=a+r[o]-c,S=l*l+_*_;S<y?(b=y,y=S,x=i[o]):S<b&&(b=S),o=t+p,l=u+0+n[o]-s,_=a+r[o]-c,(S=l*l+_*_)<y?(b=y,y=S,x=i[o]):S<b&&(b=S),o=t+v,l=u+1+n[o]-s,_=a+r[o]-c,(S=l*l+_*_)<y?(b=y,y=S,x=i[o]):S<b&&(b=S)}e[_+t]=Math.sqrt(y),a[_+t]=Math.sqrt(b),o[_+t]=x}}}}var K=(e,t,n)=>{let r=(n-e)/(t-e);return(r=r<0?0:r>1?1:r)*r*(3-2*r)},on=e=>e<0?0:e>1?1:e,sn=(e,t,n)=>e+(t-e)*n,cn=2.6,ln={Free:0,Growing:1,Settled:2,Receding:3},un=8,dn=new Int32Array,fn=new Float32Array;function pn(e){let t=e*.3;return t<5?5:t>12?12:t}function mn(e){let t=e.size,r=e.cell??1,i=Math.round(t/r),a=i*i,o=t*.5,s=(e.growSpeed??2.4)*n,c=(e.recedeSpeed??3.2)*n,l=new Float32Array(a),u=new Float32Array(a);{let t=e.seed??1,n=gt(t*2+101),a=gt(t*2+202),s=e.resistance;for(let e=0;e<i;e++)for(let t=0;t<i;t++){let c=-o+(t+.5)*r,d=-o+(e+.5)*r,f=e*i+t,p=Ct(n,c/19,d/19,3)*1.25;p=p<-1?-1:p>1?1:p;let m=Ct(a,c/5.5,d/5.5,2)*1.25;m=m<-1?-1:m>1?1:m;let h=1+.3*p;s&&(h*=1+s[f]),l[f]=h,u[f]=2*m}}let d=new Float32Array(a*2).fill(-8),f=new Uint8Array(a*4).fill(255),p=new Float32Array(a*2).fill(-8),m=new Uint8Array(a*2).fill(255),h=new Float32Array(2048),g=Array(255).fill(null),_=[],v={x0:0,z0:0,x1:-1,z1:-1,empty:!0},y={x0:0,z0:0,x1:-1,z1:-1,empty:!0},b=0,x=new Float32Array,S=(e,t)=>{e.empty?(e.x0=t.x0,e.z0=t.z0,e.x1=t.x1,e.z1=t.z1,e.empty=!1):(t.x0<e.x0&&(e.x0=t.x0),t.z0<e.z0&&(e.z0=t.z0),t.x1>e.x1&&(e.x1=t.x1),t.z1>e.z1&&(e.z1=t.z1))},C=e=>{S(v,e),S(y,e)},w=e.height,T=e.stepHeight??1.6,E=e.heightPenalty??5,D=(e,t,n,i,a,s)=>{let c=-o+(t+.5)*r-i,d=-o+(n+.5)*r-a,f=Math.sqrt(c*c+d*d)*l[e]+u[e];if(w){let t=w[e]-s;t<0&&(t=-t),t>T&&(f+=(t-T)*E)}return f},O=(e,t)=>{if(!w)return 0;let n=Math.floor((e+o)/r),a=Math.floor((t+o)/r);return n=n<0?0:n>i-1?i-1:n,a=a<0?0:a>i-1?i-1:a,w[a*i+n]},k=(e,t)=>{let n=t*un|0;return t<0?0:(n>=e.bucketEnd.length&&(n=e.bucketEnd.length-1),e.bucketEnd[n])};function A(e){let t=e*8,n=h[t],a=h[t+1],s=pn(h[t+2])+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);if(c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1),!(l<c||d<u)){for(let t=u;t<=d;t++)for(let u=c;u<=l;u++){let c=-o+(u+.5)*r,l=-o+(t+.5)*r,d=c-n,p=l-a,m=d*d+p*p;if(m>s*s)continue;let g=(t*i+u)*4+2,_=f[g];if(_!==255&&_!==e){let e=_*8,t=c-h[e],n=l-h[e+1];if(t*t+n*n<=m)continue}f[g]=e}C({cells:dn,dist:fn,bucketEnd:dn,x0:c,z0:u,x1:l,z1:d,nPrev:0,minDist:0})}}function j(e){let t=e*8,n=h[t],a=h[t+1],s=pn(h[t+2])+r*1.5,c=Math.floor((n-s+o)/r),l=Math.floor((n+s+o)/r),u=Math.floor((a-s+o)/r),d=Math.floor((a+s+o)/r);c<0&&(c=0),u<0&&(u=0),l>i-1&&(l=i-1),d>i-1&&(d=i-1);for(let t=u;t<=d;t++)for(let n=c;n<=l;n++){let r=(t*i+n)*4+2;f[r]===e&&(f[r]=255)}for(let t=0;t<255;t++)t!==e&&g[t]&&A(t)}function M(e){let t=0;for(;t<_.length&&_[t]<e;)t++;_[t]!==e&&_.splice(t,0,e)}let N={team:-1,amount:0};return{size:t,cell:r,res:i,margin:d,owner:f,sources:h,dirty:v,get tick(){return b},get activeCount(){return _.length},addSource:function(e,t,n,a,s=-4){let c=-1;for(let e=0;e<255;e++)if(g[e]===null){c=e;break}if(c<0)return-1;n=+!!n;let l=a+8,u=(l+2)/.7+r,d=Math.floor((e-u+o)/r),f=Math.floor((e+u+o)/r),p=Math.floor((t-u+o)/r),m=Math.floor((t+u+o)/r);d<0&&(d=0),p<0&&(p=0),f>i-1&&(f=i-1),m>i-1&&(m=i-1);let _=(l*un|0)+2,v=new Int32Array(_),y=0,S=1e9,C=O(e,t),w=f-d+1,T=w*(m-p+1);x.length<T&&(x=new Float32Array(T));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let a=D(n*i+r,r,n,e,t,C);x[(n-p)*w+r-d]=a,a>=l||(v[a<=0?0:a*un|0]++,y++,a<S&&(S=a))}let E=new Int32Array(_),k=0;for(let e=0;e<_;e++){let t=v[e];v[e]=k,k+=t,E[e]=k}let j=new Int32Array(y),N=new Float32Array(y),P=i,F=i,I=-1,L=-1;for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*i+t,r=x[(e-p)*w+t-d];if(r>=l)continue;let a=v[r<=0?0:r*un|0]++;j[a]=n,N[a]=r,t<P&&(P=t),t>I&&(I=t),e<F&&(F=e),e>L&&(L=e)}g[c]={cells:j,dist:N,bucketEnd:E,x0:P,z0:F,x1:I,z1:L,nPrev:0,minDist:y?S:0};let R=c*8;return h[R]=e,h[R+1]=t,h[R+2]=a,h[R+3]=s<a?s:a,h[R+4]=n,h[R+5]=ln.Growing,h[R+6]=b,h[R+7]=b,M(c),A(c),c},removeSource:function(e){let t=g[e];if(!t)return;let n=e*8,r=h[n+5];if(r!==ln.Receding){if(r===ln.Settled){let r=h[n+4],a=h[n],o=h[n+1],s=h[n+2]+8,c=[];for(let t=0;t<255;t++){if(t===e||!g[t])continue;let n=t*8;if(h[n+5]!==ln.Settled||h[n+4]!==r)continue;let i=h[n]-a,l=h[n+1]-o,u=(s+h[n+2]+8+4)/.7+2;i*i+l*l<u*u&&c.push(t)}let l=t.cells;for(let e=0;e<l.length;e++){let t=l[e],n=t%i,a=(t-n)/i,o=-8,s=255;for(let e=0;e<c.length;e++){let r=c[e]*8,i=h[r+2]-D(t,n,a,h[r],h[r+1],O(h[r],h[r+1]));i>o&&(o=i,s=c[e])}p[t*2+r]=o,m[t*2+r]=s}t.nPrev=l.length,M(e)}h[n+5]=ln.Receding,h[n+7]=b}},step:function(){b++,v.empty=!0,v.x1=-1,v.z1=-1;let e=_.length;if(e===0)return;for(let t=0;t<e;t++){let e=_[t],n=g[e],r=h[e*8+4],i=n.cells,a=n.nPrev;for(let e=0;e<a;e++){let t=i[e],n=t*2+r;d[n]=p[n],f[t*4+r]=m[n]}C(n)}let t=0;for(let n=0;n<e;n++){let e=_[n],r=g[e],i=e*8,a=h[i+4],o=h[i+3];h[i+5]===ln.Growing?(o+=s)>=h[i+2]&&(o=h[i+2],t++):(o-=c)<=r.minDist-8&&t++,h[i+3]=o;let l=r.cells,u=r.dist,p=k(r,o+8);for(let t=0;t<p;t++){let n=o-u[t],r=l[t],i=r*2+a;n>d[i]&&(d[i]=n,f[r*4+a]=e)}r.nPrev=p}if(t>0)for(let e=_.length-1;e>=0;e--){let t=_[e],n=g[t],r=t*8,i=h[r+4];if(h[r+5]===ln.Growing){if(h[r+3]<h[r+2])continue;let e=h[r+2],a=n.cells,o=n.dist;for(let n=0;n<a.length;n++){let r=e-o[n],s=a[n]*2+i;r>p[s]&&(p[s]=r,m[s]=t)}h[r+5]=ln.Settled,h[r+7]=b,n.nPrev=0}else{if(h[r+3]>n.minDist-8)continue;h[r+5]=ln.Free,h[r+7]=b,g[t]=null,j(t)}_.splice(e,1)}},sample:function(e,t,n=N){let a=(e+o)/r-.5,s=(t+o)/r-.5,c=i-1;a=a<0?0:a>c?c:a,s=s<0?0:s>c?c:s;let l=a|0,u=s|0;l>=c&&(l=c-1),u>=c&&(u=c-1);let f=a-l,p=s-u,m=(u*i+l)*2,h=i*2,g=(1-f)*(1-p),_=f*(1-p),v=(1-f)*p,y=f*p,b=d[m]*g+d[m+2]*_+d[m+h]*v+d[m+h+2]*y,x=d[m+1]*g+d[m+3]*_+d[m+h+1]*v+d[m+h+3]*y,S=x+cn,C=b+cn,w=b-(S>0?S:0),T=x-(C>0?C:0),E=(w>=T?w:T)/1;return n.amount=E<0?0:E>1?1:E,n.team=E>0?w>=T?0:1:-1,n},takeDirty:function(e){return y.empty?(e.empty=!0,!1):(e.x0=y.x0,e.z0=y.z0,e.x1=y.x1,e.z1=y.z1,e.empty=!1,y.empty=!0,!0)},hash:function(){let e=0x811c9dc5,t=new Uint32Array(d.buffer,d.byteOffset,d.length);for(let n=0;n<t.length;n++)e=Math.imul(e^t[n],16777619)>>>0;for(let t=0;t<f.length;t++)e=Math.imul(e^f[t],16777619)>>>0;let n=new Uint32Array(h.buffer,h.byteOffset,h.length);for(let t=0;t<n.length;t++)e=Math.imul(e^n[t],16777619)>>>0;return e}}}var hn={droplets:22e4,maxLife:72,inertia:.08,capacity:.22,minCapacity:.004,erodeSpeed:.3,depositSpeed:.28,evaporate:.018,gravity:5,radius:2.4,maxErode:.12,maxSpeed:7};function gn(e,t,n,r,i,a,o){let s=Math.ceil(o.radius),c=[],l=[],u=0;for(let e=-s;e<=s;e++)for(let n=-s;n<=s;n++){let r=Math.sqrt(n*n+e*e);if(r<o.radius){let i=o.radius-r;c.push(e*t+n),l.push(i),u+=i}}let d=new Int32Array(c),f=new Float32Array(l.map(e=>e/u)),p=d.length,m=s+1,h=t-s-2,g=1/n,{eroded:_,deposited:v,flow:y}=i,b=(n,i)=>{let s=n,c=i,l=0,u=0,b=1,x=1,S=0;for(let n=0;n<o.maxLife;n++){let n=Math.floor(s),i=Math.floor(c),C=s-n,w=c-i,T=i*t+n,E=e[T],D=e[T+1],O=e[T+t],k=e[T+t+1],A=(D-E)*(1-w)+(k-O)*w,j=(O-E)*(1-C)+(k-D)*C,M=(E*(1-C)+D*C)*(1-w)+(O*(1-C)+k*C)*w;l=l*o.inertia-A*(1-o.inertia),u=u*o.inertia-j*(1-o.inertia);let N=l*l+u*u;if(N<1e-14&&(l=a.range(-1,1),u=a.range(-1,1),N=l*l+u*u+1e-9),N=1/Math.sqrt(N),l*=N,u*=N,s+=l,c+=u,s<m||s>=h||c<m||c>=h)break;let P=Math.floor(s),F=Math.floor(c),I=s-P,L=c-F,R=F*t+P,z=(e[R]*(1-I)+e[R+1]*I)*(1-L)+(e[R+t]*(1-I)+e[R+t+1]*I)*L-M,B=-z*g*b*x*o.capacity;if(B<o.minCapacity&&(B=o.minCapacity),S>B||z>0){let n=z>0?z<S?z:S:(S-B)*o.depositSpeed;S-=n,e[T]+=n*(1-C)*(1-w),e[T+1]+=n*C*(1-w),e[T+t]+=n*(1-C)*w,e[T+t+1]+=n*C*w,v[T]+=n}else{let t=(B-S)*o.erodeSpeed;t>-z&&(t=-z),t>o.maxErode&&(t=o.maxErode);let n=0;for(let i=0;i<p;i++){let a=T+d[i],o=t*f[i]*(1-r[a]);e[a]-=o,n+=o}S+=n,_[T]+=n}let V=b*b-z*o.gravity;(b=V>0?Math.sqrt(V):0)>o.maxSpeed&&(b=o.maxSpeed),x*=1-o.evaporate,y[R]+=x}},x=h-m-1,S=o.droplets>>1,C=t-1;for(let r=0;r<S;r++){let r=0,i=0;for(let o=0;o<4;o++){r=m+a.float()*x,i=m+a.float()*x;let o=Math.floor(i)*t+Math.floor(r),s=e[o+1]-e[o-1],c=e[o+t]-e[o-t];if(s*s+c*c>.02*n*n*4||a.float()<.25)break}b(r,i),b(C-r,C-i)}}function _n(e,t,n,r,i,a,o,s=.45){let c=[-1,1,-t,t,-t-1,-t+1,t-1,t+1],l=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2].map(e=>e*n),u=a.talus;for(let n=0;n<o;n++){let a=!(n&1);for(let n=1;n<t-1;n++){let o=a?n:t-1-n;for(let n=1;n<t-1;n++){let d=a?n:t-1-n,f=o*t+d,p=e[f],m=0,h=-1,g=1;for(let t=0;t<8;t++){let n=f+c[t],r=(p-e[n])/l[t];r>m&&(m=r,h=n,g=l[t])}if(h<0)continue;let _=r(f,p);if(m<=_)continue;let v=(m-_)*g*.5*s*(1-i[f]);e[f]=p-v,e[h]+=v,u[h]+=v}}}}var vn={GrassClump:0,FlowerDrift:1,Shrub:2,Boulder:3,Pine:4,Maple:5},yn=.7071067811865476,bn=1.25,xn=.03;function Sn(e,t,n,r){let i=Math.floor((n+t*.5)/e.cell),a=Math.floor((r+t*.5)/e.cell);return i<0||a<0||i>=e.res||a>=e.res?!1:e.data[a*e.res+i]===1}function Cn(e,n={}){let r=performance.now(),i={},a=r,o=e=>{let t=performance.now();i[e]=Math.round((t-a)*10)/10,a=t},s=n.size??384,c=n.spacing??.25,l=n.erosion??1,u=n.vegetation??1,d=Math.round(s/c)+1,f=Math.max(1,Math.round(.5/c));for(;f>1&&(d-1)%f!=0;)f--;let p=(d-1)/f+1,m=c*f,h=s/384,g=h<1?h:1,_=s*.5,v=mt(e),y=gt(v.u32()),b=gt(v.u32()),x=gt(v.u32()),S=gt(v.u32()),C=gt(v.u32()),w=gt(v.u32()),T=(e,t,n)=>(e(t,n)+e(-t,-n))*yn,E=(e,t,n,r)=>(Ct(e,t,n,r)+Ct(e,-t,-n,r))*yn,D={x:-118,z:-118,ox:-.7071067811865476,oz:-.7071067811865476,r:40,h:9,w:3.2,wob:5,und:.3},O={x:-124,z:-36,ox:-1,oz:0,r:35,h:4.5,w:2.4,wob:4,und:.3},k=[O,D,{x:-30,z:-12,ox:0,oz:0,r:15,h:7.5,w:2.6,wob:6,und:1.2},{x:-80,z:24,ox:0,oz:0,r:9,h:5.5,w:2.2,wob:4,und:1},{x:-6,z:-92,ox:0,oz:0,r:10,h:6,w:2.2,wob:4,und:1},{x:72,z:-112,ox:0,oz:0,r:8,h:5,w:2,wob:3.5,und:.9}],A=(e,t)=>{let n=1/Math.sqrt(e*e+t*t);return[e*n,t*n]},[j,M]=A(O.x-D.x,O.z-D.z),[N,P]=A(1,.32),F=[{ax:D.x+j*31,az:D.z+M*31,bx:D.x+j*52,bz:D.z+M*52,ha:D.h,hb:O.h,hw:6.5},{ax:O.x+N*27,az:O.z+P*27,bx:O.x+N*55,bz:O.z+P*55,ha:O.h,hb:.3,hw:9.5}],I=[[`main`,D.x-4,D.z-4,-.7071067811865476,-.7071067811865476],[`natural`,O.x+2,O.z+2,-1,0],[`third`,-36,-130,0,-1],[`pocket`,-126,80,-1,0],[`mid`,34,-56,.35,-.94]],L=I.filter(e=>e[0]!==`main`&&e[0]!==`natural`),R=e=>15*(y(e/75+9.1,3.7)-y(-e/75+9.1,3.7))+5*(b(e/24+2.3,7.9)-b(-e/24+2.3,7.9)),[z,B]=[F[0],F[1]],V=[[D.x-4,D.z-4,z.ax,z.az,z.bx,z.bz,O.x+4,O.z+2,B.ax,B.az,B.bx+4,B.bz+1,-50,-31,-19,-35,0,0],[B.bx+4,B.bz+1,-57,-60,-45,-100,-36,-126],[B.bx+4,B.bz+1,-97,18,-117,54,-126,78],[-19,-35,10,-53,34,-56]],ee=[];for(let e of V)for(let t=0;t+3<e.length;t+=2)ee.push(e[t],e[t+1],e[t+2],e[t+3]);let te=(e,t)=>{let n=1e9;for(let r=0;r<ee.length;r+=4){let i=ee[r],a=ee[r+1],o=ee[r+2]-i,s=ee[r+3]-a,c=((e-i)*o+(t-a)*s)/(o*o+s*s);c=c<0?0:c>1?1:c;let l=e-i-o*c,u=t-a-s*c,d=l*l+u*u;d<n&&(n=d)}return Math.sqrt(n)},ne=Et(v.u32(),64),re=new Float64Array(3),H=p*p,U=new Float32Array(H),W=new Float32Array(H),ie=new Float32Array(H),ae=new Float32Array(H),G=new Float32Array(H),oe=(e,t)=>1.8*E(y,e/105,t/105,3)+.34*E(b,e/26,t/26,2),se=e=>{let t=R(e);return oe((e+t)*yn,(t-e)*yn)-1.3-.5},ce=e=>2.7+.8*(b(e/17+3.3,5.1)+b(-e/17+3.3,5.1)),le=e=>K(.12,.42,(b(e/13+8.8,2.2)+b(-e/13+8.8,2.2))*yn),ue=new Float32Array(H),de=new Float32Array(H),fe=new Float32Array(H),pe=1/h;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*pe;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*pe,i=e*p+n,a=1.8*E(y,r/105,t/105,3)+.34*E(b,r/26,t/26,2),o=(r-t)*yn,c=(r+t)*yn-R(o),l=Math.abs(c);ae[i]=l,a-=1.3*(1-K(3,40,l));let u=0,d=0,f=99;for(let e=0;e<L.length;e++){let n=L[e];for(let e=1;e>=-1;e-=2){let i=r*e-n[1],o=t*e-n[2],s=i*i+o*o;if(s>784)continue;let c=1-K(13,27,Math.sqrt(s));a=sn(a,.35,c*.7),c*.7>u&&(u=c*.7)}}if(l<14){let e=se(o),n=ce(o),s=le(o),u=l+.55*T(x,r/3.1+7,t/3.1+2);a=sn(a,e+.42+.2*T(x,r/6.5,t/6.5),(1-K(n+1,n+7.5,l))*.85);let d=(c-.45*n*(b(o/21+4.2,1.7)-b(-o/21+4.2,1.7))*1.6)/n,f=.55+.5*(1-(d*d>1?1:d*d)),p=K(.05,.5,T(x,r/5.3+31,t/5.3+13))*K(.25,.9,d*d);f-=.55*p,f=sn(f,.16+.12*T(x,r/1.9,t/1.9),s*.85);let m=1-K(n-.1,n+.75,u);a=sn(a,e-f,m),G[i]=m}if(l<13){let e=o>=0?1:-1;ne(r*e/4.2+300,t*e/4.2+300,re);let n=.26*(1-K(3,13,l))*(.75+.25*K(.5,3.5,l));if(re[2]<n){let e=re[2]/n,t=.11+.36*e*e,r=re[0]/t;if(r<1){let e=Math.sqrt(1-r*r);a+=(.45+1.9*t)*e,U[i]=K(0,.35,e),u=1}}}for(let e=0;e<k.length;e++){let n=k[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=i-n.x,c=o-n.z,l=s*n.ox+c*n.oz;l=l<0?0:l>70?70:l,s-=n.ox*l,c-=n.oz*l;let d=s*s+c*c,f=n.r+n.wob+n.w+1;if(d>f*f)continue;let p=Math.sqrt(d)-n.r+n.wob*Ct(S,i/21+n.x,o/21+n.z,2),m=K(n.w,-n.w,p);m=m*(2-m)*.6+m*.4;let h=n.h+n.und*Ct(b,i/17+7.7,o/17+3.1,2);if(a=sn(a,h,m),n.und<.5){let e=K(2,-6,p)*.55;e>u&&(u=e)}}}for(let e=0;e<F.length;e++){let n=F[e];for(let e=1;e>=-1;e-=2){let i=r*e,o=t*e,s=n.bx-n.ax,c=n.bz-n.az,l=Math.sqrt(s*s+c*c);s/=l,c/=l;let d=(i-n.ax)*s+(o-n.az)*c;if(d<-8||d>l+8)continue;let f=Math.abs((i-n.ax)*-c+(o-n.az)*s),p=1.2*S(i/9+4.4,o/9+1.3);if(f>n.hw+6)continue;let m=(1-K(n.hw-1+p,n.hw+4.5+p,f))*K(-7,-1,d)*(1-K(l+1,l+7,d)),h=on(d/l),g=sn(n.ha,n.hb,sn(h,h*h*(3-2*h),.35));a=sn(a,g,m),m>u&&(u=m)}}{let e=2.3*(b(r/23+5.5,t/23+1.5)-b(-r/23+5.5,-t/23+1.5)),n=2.3*(b(r/23+9.5,t/23+7.5)-b(-r/23+9.5,-t/23+7.5)),i=Math.min(te(r+e,t+n),te(-r-e,-t-n));if(f=i,i<8){let e=.9*x(r/4.1+20,t/4.1)+.5*x(r/1.3,t/1.3+20),n=.55+.45*K(-.1,.35,b(r/6+3,t/6+8)),o=i+.5*e-.95*n;o<0&&(o=-o*(.4+.6*n)),d=(1-K(.3,1.05,o))*(.8+.2*K(-.4,.2,b(r/9,t/9))),a-=.1*(1-K(.5,3,i))}}let m=r*r,h=t*t,_=m*m,v=h*h,w=Math.sqrt(Math.sqrt(Math.sqrt(_*_+v*v)))-161+15*E(S,r/47,t/47,3);if(w>-1){let e=K(4.5,19,l),n=K(-1,15,w),i=on(w/34),o=(wt(C,r/52,t/52,4)+wt(C,-r/52,-t/52,4))*.5;a+=(12.5*n+i*(7+24*o)+n*1.6*E(b,r/13,t/13,2))*e}W[i]=a*g,ie[i]=u,ue[i]=d,de[i]=f,fe[i]=.5*y(r/37+1.1,t/37+8.2)+.12*x(r/6,t/6)}}o(`layout`);let me={eroded:new Float32Array(H),deposited:new Float32Array(H),flow:new Float32Array(H),talus:new Float32Array(H)},he=(e,t)=>{let n=t*.42+fe[e];return n-=Math.floor(n),.72+1.5*K(.3,.7,n<.5?n*2:2-n*2)},ge=W.slice();if(l>0){let t=mt(e^5352254);_n(W,p,m,he,ie,me,5);let n={...hn};n.droplets=Math.round(hn.droplets*(H/591361)*l),gn(W,p,m,ie,me,t,n),o(`hydraulic`),_n(W,p,m,he,ie,me,10),o(`thermal`)}for(let e=0;e<H;e++){let t=U[e]>G[e]*.9?U[e]:G[e]*.9;t>0&&(W[e]=sn(W[e],ge[e],t))}let _e=e=>{let t=e.length;for(let n=0,r=t-1;n<r;n++,r--){let t=(e[n]+e[r])*.5;e[n]=t,e[r]=t}};_e(W),_e(U),_e(G),_e(de),_e(me.flow),_e(me.deposited),_e(me.talus),_e(me.eroded);{let e=new Float32Array(H);for(let t=0;t<2;t++){e.set(W);for(let t=1;t<p-1;t++)for(let n=1;n<p-1;n++){let r=t*p+n,i=e[r+1]-e[r-1],a=e[r+p]-e[r-p],o=(1-K(.12,.45,Math.sqrt(i*i+a*a)/(2*m)))*.7*(1-G[r]);if(o<=0)continue;let s=(e[r-1]+e[r+1]+e[r-p]+e[r+p])*.25;W[r]=sn(e[r],s,o)}}}o(`symmetrize`);let ve=new Float32Array(H),ye=new Float32Array(H);for(let e=0;e<p;e++)for(let t=0;t<p;t++){let n=e*p+t,r=t>0?n-1:n,i=t<p-1?n+1:n,a=e>0?n-p:n,o=e<p-1?n+p:n,s=(W[i]-W[r])/((i-r)*m||m),c=(W[o]-W[a])/((o-a)/p*m||m);ve[n]=Math.sqrt(s*s+c*c);let l=t>=3?n-3:n,u=t<p-3?n+3:n,d=e>=3?n-3*p:n,f=e<p-3?n+3*p:n;ye[n]=(W[l]+W[u]+W[d]+W[f])*.25-W[n]}let be=1e-6;for(let e=0;e<H;e++)me.flow[e]>be&&(be=me.flow[e]);let xe={res:p,grass:new Uint8Array(H),soil:new Uint8Array(H),rock:new Uint8Array(H),scree:new Uint8Array(H),wet:new Uint8Array(H),ao:new Uint8Array(H),cavity:new Uint8Array(H),flow:new Uint8Array(H),track:new Uint8Array(H),flower:new Uint8Array(H),grassLong:new Uint8Array(H),dry:new Uint8Array(H),flowerHue:new Uint8Array(H),clover:new Uint8Array(H)},Se=e=>(e=e*255+.5)<0?0:e>255?255:e|0;for(let e=0;e<p;e++){let t=(e/(p-1)-.5)*s*pe;for(let n=0;n<p;n++){let r=(n/(p-1)-.5)*s*pe,i=e*p+n,a=ve[i],o=W[i]/g,c=T(x,r/7.3,t/7.3),l=E(b,r/31,t/31,3),u=T(x,r/2.9+40,t/2.9),d=Math.sqrt(me.flow[i]/be),f=me.talus[i],m=me.deposited[i],h=K(.62,.98,a+.14*c+.06*u);h=Math.max(h,K(19,30,o+5*l)*.85),h=Math.max(h,K(.25,.9,me.eroded[i]*2.2)*K(.3,.6,a)*.8),h=Math.max(h,U[i]);let _=ae[i],v=1-K(7,10,_);h=sn(h,U[i],v);let S=Math.max(K(.36,.6,a+.1*u)*(.35+.65*K(.02,.35,f)),K(.15,.9,f)*.9);S=Math.max(S,K(.25,1,m*2)*K(.12,.3,a)*.7),S*=(1-h)*(1-.85*v);let C=1-K(1.3,5.2,_+1.5*c);C=Math.max(C,K(.3,.75,d)*(1-K(.1,.4,a))*.8),C*=1-K(8,13,o);let D=(1-K(2.4,6,_+2.5*c))*.9,O=on(1-de[i]/4)*(1-h),k=K(.4,.56,T(x,r/2.6+9,t/2.6+4))*K(.2,.5,l+.3*c);D=Math.max(D,k*.6),D=Math.max(D,K(.22,.4,a)*.6),D=Math.max(D,K(.12,.55,m)*.5),D=Math.max(D,K(14,22,o+4*l)*.7),D*=(1-h)*(1-S)*(1-C);let A=on((1-h)*(1-S)*(1-C)-D);xe.rock[i]=Se(h),xe.scree[i]=Se(S),xe.wet[i]=Se(C),xe.soil[i]=Se(D),xe.grass[i]=Se(A),xe.track[i]=Se(O);{let e=1-K(4,22,_),n=E(y,r/61+17,t/61+5,3),a=on(K(-.12,.3,n+.45*E(b,r/23+41,t/23+9,2))*.85+.5*e+.9*K(128,86,ye[i]*300+128)-.7*K(.3,.9,1-de[i]/6)),o=on(K(.02,.4,E(b,r/39+70,t/39+23,3)-.3*n)*(1-.75*a)*(1-e));xe.grassLong[i]=Se(a),xe.dry[i]=Se(o),xe.clover[i]=Se(K(.3,.5,T(x,r/9.5+3,t/9.5+77))*(1-o)*(1-.6*a)),xe.flowerHue[i]=Se(.5+.9*E(w,r/44+3.3,t/44+8.1,2))}{let e=K(-.08,.36,Ct(w,r/21+11,t/21+4,2))*K(-.3,.25,w(r/5.5+60,t/5.5+13));xe.flower[i]=Se(e*K(.7,.95,A)*(1-K(.02,.2,ue[i])))}xe.cavity[i]=Se(.5-ye[i]*1.4),xe.flow[i]=Se(d)}}o(`masks`);{let e=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],t=[1,2,4,6,9,13,18,25,34,46],n=xe.ao;for(let r=0;r<p;r++)for(let i=0;i<p;i++){let a=r*p+i,o=W[a],s=0;for(let n=0;n<8;n++){let a=e[n][0],c=e[n][1],l=(n<4?1:Math.SQRT2)*m,u=0;for(let e=0;e<t.length;e++){let n=i+a*t[e],s=r+c*t[e];if(n<0||s<0||n>=p||s>=p)break;let d=(W[s*p+n]-o)/(t[e]*l);d>u&&(u=d)}s+=u*u/(1+u*u)}n[a]=Se(1-s/8)}}o(`ao`);let Ce=new Float32Array(d*d);{let e=new Int32Array(d),t=new Float32Array(d*4);for(let n=0;n<d;n++){let r=n/f,i=Math.min(p-2,Math.floor(r)),a=r-i;e[n]=i,t[n*4]=((-a+2)*a-1)*a*.5,t[n*4+1]=((3*a-5)*a*a+2)*.5,t[n*4+2]=((-3*a+4)*a+1)*a*.5,t[n*4+3]=(a-1)*a*a*.5}let n=new Float32Array(p*d);for(let r=0;r<p;r++){let i=r*p;for(let a=0;a<d;a++){let o=e[a],s=a*4,c=W[i+(o>0?o-1:0)],l=W[i+o],u=W[i+o+1],f=W[i+(o+2<p?o+2:p-1)];n[r*d+a]=c*t[s]+l*t[s+1]+u*t[s+2]+f*t[s+3]}}for(let r=0;r<d;r++){let i=e[r],a=r*4,o=(i>0?i-1:0)*d,c=i*d,l=(i+1)*d,u=(i+2<p?i+2:p-1)*d,m=t[a],_=t[a+1],v=t[a+2],y=t[a+3],b=(r/(d-1)-.5)*s*pe,S=Math.min(p-1,Math.round(r/f))*p;for(let e=0;e<d;e++){let t=(e/(d-1)-.5)*s*pe,i=S+Math.min(p-1,Math.round(e/f)),a=xe.rock[i]/255,w=xe.scree[i]/255,T=ie[i],E=(.035+.2*a+.07*w)*(1-.8*T)*(x(t/2.3,b/2.3)*.65+x(t/.9+31,b/.9+17)*.35);a>.02&&(E+=a*(1-T)*.3*(wt(C,t/7.5+3,b/7.5+9,3)-.45));let D=n[o+e]*m+n[c+e]*_+n[l+e]*v+n[u+e]*y+E*g;if(a>.05&&T<.5){let e=xn*Math.abs(t+b)*yn*h,n=(D+e)/bn,r=Math.floor(n),i=r%5;i<0&&(i+=5);let o=i===1||i===4?r-1:r,s=i===2?1:2,c=(o+s*K(.38,.62,(n-o)/s+.3*x(t/8.5+13,b/8.5+o*1.7)))*bn-e;D=sn(D,c,a*.6)}Ce[r*d+e]=D}}_e(Ce)}let we={size:s,res:d,heights:Ce};o(`upsample`);let Te=Math.round(+s),Ee=new Uint8Array(Te*Te);{let e=1/m;for(let t=0;t<Te;t++)for(let n=0;n<Te;n++){let r=(-_+(n+.5)*1)*pe,i=(-_+(t+.5)*1)*pe,a=r*r,o=i*i,s=a*a,c=o*o;if(Math.sqrt(Math.sqrt(Math.sqrt(s*s+c*c)))>176)continue;let l=Math.floor(n*e),u=Math.floor(t*e),d=Math.min(p-1,Math.ceil((n+1)*e)),f=Math.min(p-1,Math.ceil((t+1)*e)),m=0;for(let e=u;e<=f;e++)for(let t=l;t<=d;t++){let n=e*p+t,r=ae[n]<6.5&&U[n]<.2?ve[n]*.3:ve[n];r>m&&(m=r)}m<.52&&(Ee[t*Te+n]=1)}let t=Te*Te;for(let e=0,n=t-1;e<n;e++,n--){let t=Ee[e]&Ee[n];Ee[e]=t,Ee[n]=t}}let et=new Uint8Array(Te*Te);{let e=Math.floor((I[0][1]*h+_)/1),t=Math.floor((I[0][2]*h+_)/1),n=new Int32Array(Te*Te),r=0,i=t*Te+e;for(Ee[i]&&(n[r++]=i,et[i]=1);r>0;){let e=n[--r],t=e%Te,i=(e-t)/Te;t>0&&Ee[e-1]&&!et[e-1]&&(et[e-1]=1,n[r++]=e-1),t<Te-1&&Ee[e+1]&&!et[e+1]&&(et[e+1]=1,n[r++]=e+1),i>0&&Ee[e-Te]&&!et[e-Te]&&(et[e-Te]=1,n[r++]=e-Te),i<Te-1&&Ee[e+Te]&&!et[e+Te]&&(et[e+Te]=1,n[r++]=e+Te)}}let tt={res:Te,cell:1,data:et};o(`walk`);let nt=[],rt=[],it=[],at=.9702957262759965,ot=.24192189559966773;for(let e=1;e>=-1;e-=2){let n=e===1?0:1;for(let r of I){let i=r[1]*h*e,a=r[2]*h*e,o=nt.length;nt.push({kind:r[0],team:n,x:i,y:t(we,i,a),z:a}),r[0]===`main`&&it.push({team:n,x:i,y:t(we,i,a),z:a});let s=1/Math.sqrt(r[3]*r[3]+r[4]*r[4]),c=r[3]*s*e,l=r[4]*s*e,u=.992546151641322,d=.12186934340514748,f=c,p=l;for(let e=0;e<7;e++){let e=f*u+p*d,t=-f*d+p*u;f=e,p=t}let m=12.5*h;for(let e=0;e<8;e++){let n=m+(e&1?1.4*h:0),r=i+f*n,s=a+p*n;rt.push({kind:`crystal`,base:o,x:r,y:t(we,r,s),z:s});let c=f*at-p*ot,l=f*ot+p*at;f=c,p=l}let g=r[0]===`main`||r[0]===`mid`?2:1;for(let e=0;e<g;e++){let n=e===0?1:-1,r=i+(-l*n*.92+c*.38)*m*1.08,s=a+(c*n*.92+l*.38)*m*1.08;rt.push({kind:`flux`,base:o,x:r,y:t(we,r,s),z:s})}}}o(`sites`);let st=function(){let n=mt(e^8298106),r=[],i=[],a=[],o=[],c=(e,t,n)=>{let r=Math.round((t/s+.5)*(p-1)),i=Math.round((n/s+.5)*(p-1));return e[Math.min(p-1,Math.max(0,i))*p+Math.min(p-1,Math.max(0,r))]/255},l=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return ve[Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))]},d=(e,t,n)=>{for(let r of nt){let i=e-r.x,a=t-r.z;if(i*i+a*a<n*n)return!0}for(let n of rt){let r=e-n.x,i=t-n.z;if(r*r+i*i<9)return!0}return!1},f=(e,s,c,l)=>{r.push(e,t(we,e,s),s),i.push(c),a.push(n.float()*6.283185307179586),o.push(l)},m=(e,t)=>{let r=Math.floor(s/e);for(let i=0;i<r;i++)for(let a=0;a<r;a++)t(-_+(a+n.float())*e,-_+(i+n.float())*e)};return m(4.2/Math.sqrt(u),(e,r)=>{let i=n.float(),a=n.float();if(Sn(tt,s,e,r)||Math.abs(e)>_-3||Math.abs(r)>_-3)return;let o=l(e,r);if(o>.75||c(xe.rock,e,r)>.45||c(xe.wet,e,r)>.3)return;let u=t(we,e,r)/g,d=Ct(w,e*pe/34,r*pe/34,2);if(i>on(.55+d*1.3)*(1-K(20,31,u)))return;let p=u+d*7>12||o>.42;f(e,r,.75+a*.6,p?vn.Pine:vn.Maple)}),m(3/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,20*h))return;let a=c(xe.scree,e,t);if(c(xe.rock,e,t)>.4||c(xe.wet,e,t)>.4||l(e,t)>.8||c(xe.track,e,t)>.15)return;let o=Math.round((e/s+.5)*(p-1)),u=Math.round((t/s+.5)*(p-1)),m=Math.min(p-1,Math.max(0,u))*p+Math.min(p-1,Math.max(0,o));if(ie[m]>.3)return;let g=Sn(tt,s,e,t)?0:.3,_=Ct(w,e*pe/19+50,t*pe/19,2);r>on(.05+g+_*.45+a*.25)||f(e,t,.6+i*.8,vn.Shrub)}),m(3.6/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();if(d(e,t,17*h)||c(xe.track,e,t)>.1)return;let a=Math.round((e/s+.5)*(p-1)),o=Math.round((t/s+.5)*(p-1)),l=Math.min(p-1,Math.max(0,o))*p+Math.min(p-1,Math.max(0,a));ie[l]>.3&&U[l]<.5||r>on(c(xe.scree,e,t)*.55+U[l]*.9+(c(xe.wet,e,t)>.2?.12:0)+.012)||f(e,t,.35+i*i*1.1,vn.Boulder)}),m(2.2/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float();r>c(xe.flower,e,t)*.9||f(e,t,.6+i*.9,vn.FlowerDrift)}),m(1.5/Math.sqrt(u),(e,t)=>{let r=n.float(),i=n.float(),a=c(xe.grass,e,t);if(a<.45)return;let o=Ct(w,e*pe/12+20,t*pe/12+70,2);r>on((a-.35)*1.1*(.6+o*.8))||f(e,t,.7+i*.7,vn.GrassClump)}),ft(r,i,a,o),{count:i.length,positions:new Float32Array(r),scales:new Float32Array(i),rotations:new Float32Array(a),species:new Uint8Array(o)}}();o(`vegetation`),i.total=Math.round((performance.now()-r)*10)/10;let ct=1024,lt=s*yn+2,ut=2*lt/1023,dt=new Float32Array(ct*4);for(let e=0;e<ct;e++){let t=(-lt+e*ut)*pe;dt[e*4]=R(t)*h,dt[e*4+1]=ce(t)*h,dt[e*4+2]=se(t)*g,dt[e*4+3]=le(t)}return{seed:e,size:s,height:we,walk:tt,masks:xe,starts:it,bases:nt,resources:rt,vegetation:st,stream:{n:ct,sMin:-lt,step:ut,data:dt},timings:i};function ft(n,r,i,a){let o=mt(e^335591),c=Te,l=et,d=l.slice(),f=new Uint8Array(c*c),m=(e,t)=>{let n=Math.round((e/s+.5)*(p-1)),r=Math.round((t/s+.5)*(p-1));return Math.min(p-1,Math.max(0,r))*p+Math.min(p-1,Math.max(0,n))},g=[B.bx+4,B.bz+1,-19,-35],v=(e,t)=>{if(e<3||t<3||e>=c-3||t>=c-3)return!1;let n=c-1-e,r=c-1-t;if(Math.abs(n-e)<4&&Math.abs(r-t)<4)return!1;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++){let i=(t+n)*c+e+r;if(f[i]||r>=-2&&r<=2&&n>=-2&&n<=2&&!d[i])return!1}let i=-_+(e+.5)*1,a=-_+(t+.5)*1,o=i*pe,s=a*pe;if(o*o+s*s<576)return!1;let l=m(i,a);if(de[l]<7.5||ie[l]>.15||ae[l]<6.5||ve[l]>.3||xe.rock[l]>70||xe.scree[l]>90)return!1;for(let e of nt){let t=i-e.x,n=a-e.z,r=(e.kind===`main`||e.kind===`natural`?46:31)*h;if(t*t+n*n<r*r)return!1}for(let e of rt){let t=i-e.x,n=a-e.z;if(t*t+n*n<144*h*h)return!1}return!0},y=(e,s,u,d)=>{for(let p=0;p<2;p++){let m=p?c-1-e:e,h=p?c-1-s:s,g=(o.float()-.5)*.16,v=(o.float()-.5)*.16,y=-_+(m+.5)*1+g,b=-_+(h+.5)*1+v;n.push(y,t(we,y,b),b),r.push(u*(.94+.12*o.float())),i.push(o.float()*6.283185307179586),a.push(d),f[h*c+m]=1,l[h*c+m]=0}},b=(e,t)=>{let n=99;for(let r=-16;r<=16;r+=2)for(let i=-16;i<=16;i+=2){let a=e+i,o=t+r;if(a<0||o<0||a>=c||o>=c||d[o*c+a])continue;let s=-_+(a+.5)*1,l=-_+(o+.5)*1;if(ae[m(s,l)]<13)continue;let u=Math.sqrt(i*i+r*r);u<n&&(n=u)}return n},x=15*h/Math.sqrt(u),S=Math.floor(s/x);for(let e=0;e<S;e++)for(let t=0;t<S;t++){let n=o.float(),r=o.float(),i=o.float(),a=o.float(),s=o.float(),l=-_+(t+n)*x,u=-_+(e+r)*x,f=l*pe,p=u*pe;if(f+p>=0)continue;let h=Math.floor((l+_)/1),S=Math.floor((u+_)/1);if(h<3||S<3||h>=c-3||S>=c-3||!d[S*c+h])continue;let C=m(l,u),T=ae[C],E=1e9;for(let e=0;e<g.length;e+=2){let t=f-g[e],n=p-g[e+1],r=Math.sqrt(t*t+n*n);r<E&&(E=r)}let D=Ct(w,f/40+90,p/40+30,2),O=vn.Maple,k=0,A=1,j=6;T<24?i<.62&&(k=1+Math.floor(a*2.6),A=.95+.3*s,j=6):E<22?i<.85&&(k=1+Math.floor(a*1.8),A=1.05+.3*s,j=5):b(h,S)<15?i<on(.42+D*.9)&&(O=vn.Pine,k=2+Math.floor(a*3.4),A=.85+.4*s,j=7):i<.16&&(O=a<.6?vn.Maple:vn.Pine,k=1,A=1.3+.25*s);for(let e=0;e<k;e++)for(let t=0;t<4;t++){let n=e===0&&t===0?0:Math.round((o.float()*2-1)*j),r=e===0&&t===0?0:Math.round((o.float()*2-1)*j);if(v(h+n,S+r)){y(h+n,S+r,e===0?A:A*(.7+.25*o.float()),O);break}}}{let e=new Uint8Array(c*c),t=new Int32Array(c*c),n=0,r=Math.floor((I[0][2]*h+_)/1)*c+Math.floor((I[0][1]*h+_)/1);for(l[r]&&(t[n++]=r,e[r]=1);n>0;){let r=t[--n],i=r%c;i>0&&l[r-1]&&!e[r-1]&&(e[r-1]=1,t[n++]=r-1),i<c-1&&l[r+1]&&!e[r+1]&&(e[r+1]=1,t[n++]=r+1),r>=c&&l[r-c]&&!e[r-c]&&(e[r-c]=1,t[n++]=r-c),r<c*(c-1)&&l[r+c]&&!e[r+c]&&(e[r+c]=1,t[n++]=r+c)}for(let t=0;t<c*c;t++)l[t]&&!e[t]&&(l[t]=0)}}}var wn={short:[.082,.118,.026],long:[.036,.074,.021],dry:[.185,.165,.052],clover:[.03,.098,.028],thatch:[.075,.058,.028],flowers:[[.8,.78,.7],[.78,.25,.42],[.38,.22,.7]],heightShort:.09,heightLong:.42},Tn=(e,t,n)=>e+(t-e)*n;function En(e,t=[0,0,0]){let n=wn.flowers,r=e<0?0:e>1?1:e,i=r<.5?n[0]:n[1],a=r<.5?n[1]:n[2],o=(r<.5?r:r-.5)*2;return o=(o-.3)/.4,o=o<0?0:o>1?1:o,t[0]=Tn(i[0],a[0],o),t[1]=Tn(i[1],a[1],o),t[2]=Tn(i[2],a[2],o),t}function er(e,t,n,r){let i=e.masks,a=i.res,o=(t/e.size+.5)*(a-1),s=(n/e.size+.5)*(a-1);o=o<0?0:o>a-1.001?a-1.001:o,s=s<0?0:s>a-1.001?a-1.001:s;let c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*a+c,p=e=>Tn(Tn(e[f],e[f+1],u),Tn(e[f+a],e[f+a+1],u),d)/255,m=r??{density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0},h=p(i.grassLong),g=p(i.dry)*.75,_=p(i.clover),v=1-p(i.track)*4/1.9;v=v<0?0:v>1?1:v,m.density=p(i.grass)*v,m.height=Tn(wn.heightShort,wn.heightLong,h)*(1-.45*g);for(let e=0;e<3;e++)m.tint[e]=Tn(Tn(Tn(wn.short[e],wn.long[e],h),wn.dry[e],g),wn.clover[e],_*.5);return m.flowers=p(i.flower)*v,En(p(i.flowerHue),m.flowerColor),m.clover=_,m}var tr=[1.7,2.6,4.5,3.2,1.4],nr=32;function rr(e,t,n,r=.5){let i=[],a=[],o=t;for(let t=0;t<n;t++)i.push(St(e+t*7919,Math.min(o,256))),a.push(o),o*=2;let s=0,c=1;for(let e=0;e<n;e++)s+=c,c*=r;return{rasters:i,fr:a,gain:r,norm:s}}var ir=new Float64Array(4096),ar=new Float64Array(4096);function or(e,t,n,r,i,a){let o=n*r;t.fill(0,0,o);let s=1;for(let o=0;o<e.rasters.length;o++){let c=e.fr[o];for(let e=0;e<n;e++)ir[e]=i[e]*c;for(let e=0;e<r;e++)ar[e]=a[e]*c;e.rasters[o](t,n,r,ir,ar,s),s*=e.gain}let c=e.norm;for(let e=0;e<o;e++)t[e]=t[e]/c}function sr(e,t,n,r,i,a,o,s=0,c=0){if(t.fill(0,0,n*r),s===0&&c===0){for(let e=0;e<n;e++)ir[e]=i[e]*o;for(let e=0;e<r;e++)ar[e]=a[e]*o}else{for(let e=0;e<n;e++)ir[e]=i[e]*o+s;for(let e=0;e<r;e++)ar[e]=a[e]*o+c}e(t,n,r,ir,ar,1)}function cr(e,t,n,r,i,a,o,s,c){for(let e=0;e<i;e++)ir[e]=o[e]*c;for(let e=0;e<a;e++)ar[e]=s[e]*c;e(t,n,r,i,a,ir,ar)}function lr(e,t,n,r){for(let i=0;i<n;i++){let a=(i+n-1)%n*n,o=(i+1)%n*n,s=i*n;for(let i=0;i<n;i++){let c=(i+n-1)%n,l=(t[s+(i+1)%n]-t[s+c])*r,u=(t[o+i]-t[a+i])*r,d=1/Math.sqrt(l*l+u*u+1);l*=-d,u*=-d;let f=(s+i)*4;e[f]=Math.max(0,Math.min(255,Math.round(l*127.5+127.5))),e[f+1]=Math.max(0,Math.min(255,Math.round(u*127.5+127.5)))}}}var ur=e=>e<=0?0:e>=1?255:Math.round(e*255);function dr(e,t=1024){let n=performance.now(),r={},i=n,a=e=>{let t=performance.now();r[e]=Math.round(t-i),i=t},o=t,s=o*o,c=mt(e^0xde7a11),l=[],u=new Float32Array(s),d=new Float32Array(s),f=new Float64Array(3),p=new Float64Array(3),m=[];for(let e=0;e<12;e++)m.push(new Float64Array(o*nr));let h=new Float64Array(o),g=new Float64Array(nr),_=new Float64Array(o),v=new Float64Array(nr);for(let e=0;e<o;e++)h[e]=e/o;let y=(e,t)=>{for(let n=0;n<e;n+=nr){let r=Math.min(nr,e-n);for(let t=0;t<r;t++)g[t]=(n+t)/e;t(n,r)}};{let e=new Uint8Array(s*4),t=rr(c.u32(),16,4),n=rr(c.u32(),128,2);y(o,(e,r)=>{or(t,m[0],o,r,h,g),or(n,m[1],o,r,h,g);for(let t=0,n=e*o;t<r*o;t++,n++)u[n]=.12+.1*m[0][t]+.05*m[1][t],d[n]=0});let r=o/1024,i=o/21,f=(e,t,n,i,a,s,c,l,f)=>{let p=Math.ceil(a/.8);for(let m=0;m<=p;m++){let h=m/p,g=e+n*a*h-i*c*a*h*h,_=t+i*a*h+n*c*a*h*h,v=s*(1-.9*h*h*h)*(.55+.45*Math.min(1,h*6))+.4*r,y=f+(1-f)*(h*(2-h)),b=Math.ceil(v),x=Math.round(g),S=Math.round(_),C=v*v;for(let e=-b;e<=b;e++){let t=S+e-_,n=t*t;if(n/C>=1)continue;let r=((S+e)%o+o)%o*o;for(let e=-b;e<=b;e++){let t=x+e-g,i=(t*t+n)/C;if(i>=1)continue;let a=y*(1-i*.55),s=x+e;(s<0||s>=o)&&(s=(s%o+o)%o);let c=r+s;a>u[c]&&(u[c]=a,d[c]=l)}}}};for(let e=0;e<21;e++)for(let t=0;t<21;t++){let n=(t+c.float())*i,a=(e+c.float())*i,o=c.float(),s=11+c.int(8),l=.3+.5*c.float(),u=0,d=0,p=2;for(;p>1||p<.05;)u=c.range(-1,1),d=c.range(-1,1),p=u*u+d*d;p=1/Math.sqrt(p),u*=p,d*=p;for(let e=0;e<s;e++){let t=u*-.7373688780783197-d*.6754902942615238,i=u*.6754902942615238+d*-.7373688780783197;u=t,d=i;let p=u+c.range(-.3,.3),m=d+c.range(-.3,.3),h=1/Math.sqrt(p*p+m*m+1e-6),g=e<s*.45,_=(g?16+22*c.float():34+46*c.float()*(.6+.7*o))*r,v=Math.min(1,Math.max(.12,l+c.range(-.2,.2)+(g?.12:0)));f(n+c.range(-4,4)*r,a+c.range(-4,4)*r,p*h,m*h,_,(3.6+2.4*c.float())*r,c.range(-.5,.5),v,g?.55:.28+.2*c.float())}}lr(e,u,o,5.5/r);for(let t=0;t<s;t++)e[t*4+2]=ur(u[t]),e[t*4+3]=ur(d[t]);l.push(e),a(`grass`)}{let e=new Uint8Array(s*4),t=rr(c.u32(),6,6,.55),n=rr(c.u32(),96,3,.6),r=an(c.u32(),22),i=an(c.u32(),70);y(o,(e,a)=>{or(t,m[0],o,a,h,g),or(n,m[1],o,a,h,g),cr(r,m[2],m[3],m[4],o,a,h,g,22),cr(i,m[5],m[6],m[7],o,a,h,g,70);for(let t=0,n=e*o;t<a*o;t++,n++){let e=.42+.3*m[0][t]+.07*m[1][t],r=0,i=m[4][t];if(i<.15){let n=.16+i*1.7,a=m[2][t]/n;if(a<1){let t=Math.sqrt(1-a*a);e=Math.max(e,e*.5+.25+.42*t),r=Math.max(r,K(0,.25,t))}}let a=m[7][t];if(a<.28){let n=.2+a*.9,i=m[5][t]/n;if(i<1){let t=Math.sqrt(1-i*i);e+=.12*t,r=Math.max(r,.6*K(0,.3,t))}}u[n]=e,d[n]=r}}),lr(e,u,o,6*o/1024);for(let t=0;t<s;t++)e[t*4+2]=ur(u[t]),e[t*4+3]=ur(d[t]);l.push(e),a(`soil`)}{let e=new Uint8Array(s*4),t=rr(c.u32(),3,6,.55),n=rr(c.u32(),5,3),r=rr(c.u32(),64,3,.6),i=[],b=[4,8,16,32,64];for(let e of b)i.push(St(c.u32(),e));let x=Et(c.u32(),5),S=Et(c.u32(),13);for(let e=0;e<o;e++)_[e]=h[e]+.31;let C=new Float64Array(o),w=new Float64Array(nr);for(let e=0;e<o;e++)C[e]=h[e]+.11;y(o,(e,a)=>{for(let e=0;e<a;e++)v[e]=g[e]+.67,w[e]=g[e]+.37;or(t,m[0],o,a,h,g),or(t,m[1],o,a,_,v),or(n,m[2],o,a,h,g),or(n,m[3],a,o,w,C),or(r,m[4],o,a,h,g);for(let e=0;e<5;e++)sr(i[e],m[5+e],o,a,h,g,b[e]);for(let t=0;t<a;t++){let n=g[t];for(let r=0;r<o;r++){let i=t*o+r,s=(e+t)*o+r,c=h[r],l=0,g=1,_=0,v=1;for(let e=0;e<5;e++){let t=m[5+e][i];t=1-Math.abs(t),t*=t,l+=g*t*v,_+=g,v=t,g*=.5}l/=_;let y=m[2][i]*.05,b=m[3][r*a+t]*.05;x((c+y)*5,(n+b)*5,f),S((c-b)*13,(n+y)*13,p);let C=1-K(0,.05,f[1]-f[0]),w=1-K(0,.06,p[1]-p[0]),T=f[2]*.12*K(0,.14,f[1]-f[0]),E=K(-.05,.25,m[1][i]),D=C*(.25+.75*E),O=w*(1-E)*.6,k=.3+.24*m[0][i]+.4*l+T*1.4+.06*m[4][i]-.16*D-.07*O;u[s]=k,d[s]=Math.max(D,O*.6)}}}),lr(e,u,o,7*o/1024);for(let t=0;t<s;t++)e[t*4+2]=ur(u[t]),e[t*4+3]=ur(d[t]);l.push(e),a(`rock`)}{let e=new Uint8Array(s*4),t=an(c.u32(),11),n=an(c.u32(),34),r=an(c.u32(),90),i=rr(c.u32(),4,4),f=rr(c.u32(),48,3,.6),p=rr(c.u32(),5,3);y(o,(e,a)=>{cr(t,m[0],m[1],m[2],o,a,h,g,11),cr(n,m[3],m[4],m[5],o,a,h,g,34),cr(r,m[6],m[7],m[8],o,a,h,g,90),or(i,m[9],o,a,h,g),or(f,m[10],o,a,h,g),or(p,m[11],o,a,h,g);for(let t=0,n=e*o;t<a*o;t++,n++){let e=K(-.05,.25,m[11][t]),r=K(.02,.3,m[1][t]-m[0][t])*(.55+.45*m[2][t])*e,i=m[2][t],a=K(.03,.34,m[4][t]-m[3][t])*(.28+.3*m[5][t]);a>r&&(r=a,i=m[5][t]);let o=K(.03,.4,m[7][t]-m[6][t])*(.1+.12*m[8][t]);o>r&&(r=o,i=m[8][t]*.6+.2),u[n]=r+.08*m[9][t]+.035*m[10][t]*K(.1,.3,r),d[n]=i}}),lr(e,u,o,7*o/1024);for(let t=0;t<s;t++)e[t*4+2]=ur(u[t]),e[t*4+3]=ur(d[t]);l.push(e),a(`scree`)}{let e=new Uint8Array(s*4),t=[],n=[64,128,256];for(let e of n)t.push(gt(c.u32(),e));let r=St(c.u32(),4),i=rr(c.u32(),4,6,.55),f=an(c.u32(),96),p=new Float32Array(s);y(o,(e,a)=>{sr(r,m[0],o,a,h,g,4),sr(r,m[1],o,a,h,g,4,1.7,2.2),or(i,m[2],o,a,h,g),cr(f,m[3],m[4],m[5],o,a,h,g,96);for(let r=0;r<a;r++){let i=g[r],a=0,s=0;for(let e=0;e<3;e++)a+=t[e](.5+e*3.1,i*n[e])/(1+e),s+=t[e](17.5+e*3.1,i*n[e])/(1+e);for(let t=0;t<o;t++){let n=r*o+t,i=(e+r)*o+t,c=.5+.9*m[0][n],l=c<0?0:c>1?1:c,f=(a*(1-l)+s*l)*(.8+.2*m[1][n]),h=m[5][n]<.1?1-K(.05,.2,m[3][n]):0;u[i]=.5+.16*f-.35*h,p[i]=h,d[i]=.5+.5*m[2][n]}}});for(let e=0;e<o/1024*170*(o/1024);e++){let e=0,t=0,n=2;for(;n>1||n<.05;)e=c.range(-1,1),t=c.range(-1,1),n=e*e+t*t;n=1/Math.sqrt(n),e*=n,t*=n;let r=40+c.float()*c.float()*520,i=.1+.3*c.float(),a=c.float()*o,s=c.float()*o,l=.6+c.float()*.7;for(let n=0;n<r;n+=.5){let c=a+e*n,d=s+t*n,f=Math.min(1,n/12,(r-n)/12),m=Math.floor(c),h=Math.floor(d);for(let e=-1;e<=2;e++)for(let t=-1;t<=2;t++){let n=m+t-c,r=h+e-d,a=Math.sqrt(n*n+r*r)/l;if(a>=1)continue;let s=((m+t)%o+o)%o,g=((h+e)%o+o)%o*o+s,_=i*f*(1-a);_>p[g]&&(u[g]-=_-p[g]>0?(_-p[g])*.5:0,p[g]=_)}}}lr(e,u,o,5*o/1024);for(let t=0;t<s;t++)e[t*4+2]=ur(p[t]),e[t*4+3]=ur(d[t]);l.push(e),a(`metal`)}let b=t>>1,x=new Uint8Array(b*b*4);{let e=rr(c.u32(),4,6,.55),t=rr(c.u32(),6,5,.5),n=rr(c.u32(),6,3),r=Et(c.u32(),10),i=[],a=[3,6,12,24,48];for(let e of a)i.push(St(c.u32(),e));let o=new Float64Array(b),s=new Float64Array(nr);for(let e=0;e<b;e++)o[e]=e/b;y(b,(c,l)=>{for(let e=0;e<l;e++)s[e]=g[e]+.5;or(e,m[0],b,l,o,g),or(t,m[1],b,l,o,g),or(n,m[2],b,l,o,g),or(n,m[3],l,b,s,o);for(let e=0;e<5;e++)sr(i[e],m[4+e],b,l,o,g,a[e]);for(let e=0;e<l;e++){let t=g[e];for(let n=0;n<b;n++){let i=e*b+n,a=((c+e)*b+n)*4,s=o[n];x[a]=ur(.5+.62*m[0][i]),x[a+1]=ur(.5+.62*m[1][i]),r((s+.04*m[2][i])*10,(t+.04*m[3][n*l+e])*10,f),x[a+2]=ur(K(0,.22,f[1]-f[0]));let u=0,d=1,p=0;for(let e=0;e<5;e++){let t=m[4+e][i];t=1-Math.abs(t),u+=d*t*t,p+=d,d*=.5}x[a+3]=ur(u/p)}}})}return a(`noise`),{size:o,layers:l,noiseSize:b,noise:x,ms:performance.now()-n,timings:r}}function fr(e,t){let n=[e],r=t,i=e;for(;r>1;){let e=r>>1,t=new Uint8Array(e*e*4);for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=(n*2*r+a*2)*4,s=o+4,c=o+r*4,l=c+4,u=(n*e+a)*4;for(let e=0;e<4;e++)t[u+e]=i[o+e]+i[s+e]+i[c+e]+i[l+e]+2>>2}n.push(t),i=t,r=e}return n}var pr=new Float32Array(1),mr=new Uint32Array(pr.buffer);function hr(e){pr[0]=e;let t=mr[0],n=t>>>16&32768,r=(t>>>23&255)-112,i=t&8388607;return r<=0?r<-10?n:(i=(i|8388608)>>1-r,n|i+4096>>13):r>=31?n|31744:(n|r<<10|i>>13)+(i&4096?1:0)}function gr(e,t={}){let n=performance.now(),r=dr(t.detailSeed??e.seed,t.detailSize??1024),i=r.layers.map(e=>fr(e,r.size)),a=fr(r.noise,r.noiseSize),o=performance.now()-n,s=e.height,c=s.res,l=s.size/(c-1),u=new Uint16Array(c*c*4),d=s.heights,f=1/(2*l);for(let e=0;e<c;e++){let t=e>0?e-1:e,n=e<c-1?e+1:e,r=n-t===2?f:f*2;for(let i=0;i<c;i++){let a=i>0?i-1:i,o=i<c-1?i+1:i,s=o-a===2?f:f*2,l=(e*c+i)*4;u[l]=hr((d[e*c+o]-d[e*c+a])*s),u[l+1]=hr((d[n*c+i]-d[t*c+i])*r),u[l+2]=hr(d[e*c+i]),u[l+3]=15360}}let p=e.masks,m=p.res,h=new Uint8Array(m*m*4),g=new Uint8Array(m*m*4),_=new Uint8Array(m*m*4);for(let e=0;e<m*m;e++)h[e*4]=p.flower[e],h[e*4+1]=p.soil[e],h[e*4+2]=p.rock[e],h[e*4+3]=p.scree[e],g[e*4]=p.wet[e],g[e*4+1]=p.ao[e],g[e*4+2]=p.cavity[e],g[e*4+3]=p.track[e],_[e*4]=p.grassLong[e],_[e*4+1]=p.dry[e],_[e*4+2]=p.flowerHue[e],_[e*4+3]=p.clover[e];let v=e.stream,y=new Uint16Array(v.n*4);for(let e=0;e<v.n*4;e++)y[e]=hr(v.data[e]);return{detailSize:r.size,detailMips:i,noiseSize:r.noiseSize,noiseMips:a,heightRes:c,heightSlope:u,maskRes:m,maskA:h,maskB:g,maskC:_,streamN:v.n,stream:y,detailMs:o,ms:performance.now()-n}}function _r(e,t){let n=`@group(${e})`,r=e=>Number.isInteger(e)?e.toFixed(1):String(e),i=e=>`vec3f(${e.map(r).join(`, `)})`;return`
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

const TER_GRASS_SHORT = ${i(wn.short)};
const TER_GRASS_LONG = ${i(wn.long)};
const TER_GRASS_DRY = ${i(wn.dry)};
const TER_CLOVER = ${i(wn.clover)};
const TER_THATCH = ${i(wn.thatch)};
const TER_FLOWER0 = ${i(wn.flowers[0])};
const TER_FLOWER1 = ${i(wn.flowers[1])};
const TER_FLOWER2 = ${i(wn.flowers[2])};

const TER_AMBER = vec3f(1.0, 0.50, 0.11);
const TER_GAP = ${r(cn)};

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
  let cleft = terDetail(2, p * 0.55 + s.h * 7.0, ${r(tr[2])}, px);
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
    let br = terDetail(4, select(p, p.yx, s.h.x < 0.5), ${r(tr[4])}, px);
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
    let br = terDetail(4, vec2f(along, across), ${r(tr[4])}, px);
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
    let br = terDetail(4, p, ${r(tr[4])}, px);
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
    let br = terDetail(4, s.l, ${r(tr[4])}, px);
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
    let T0 = ${r(tr[0])};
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
    let sd = terDetail(1, p, ${r(tr[1])}, px);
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
    let T = ${r(tr[2]*1.6)};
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
    let sy = (y + ${r(xn)} * abs(sc)) / ${r(bn)} + (nM.r - 0.5) * 0.22 + (nL.g - 0.5) * 0.5;
    let b0 = floor(sy); let bm5 = b0 - 5.0 * floor(b0 / 5.0);
    let bi = select(b0, b0 - 1.0, bm5 == 1.0 || bm5 == 4.0);
    let bth = select(2.0, 1.0, bm5 == 2.0);
    let bt = (sy - bi) / bth;                                             // 0 at the bed's base, 1 at its top
    let bedM = bth * ${r(bn)};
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
    let sc = terDetail(3, p, ${r(tr[3])}, px);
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
      let gv = terDetail(3, p + 1.9, ${r(tr[3]*.85)}, px);            // cobbles
      let gs = terDetail(1, p + 4.4, ${r(tr[1])}, px);                   // sand and pebbles between them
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
      let kt = terDetail(2, p * 0.9 + kh * 5.0, ${r(tr[2])}, px);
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
      let bn = terDetail(1, p + 2.2, ${r(tr[1]*.7)}, px);                // raked grit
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
`}var vr=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function yr(e,t,n={}){let i=n.data?n.data.detailSize:n.detailSize??1024,a=n.data,o={detailSize:i,noiseSize:i>>1},s={pixelAngle:2*Math.tan(35*Math.PI/360)/1440,wetness:.25,glow:1,teamColors:r.map(e=>[vr(e[0]),vr(e[1]),vr(e[2])]),eye:null},c=t,l=null,u=null,d=null,f=null,p=!0,m=new Float32Array(24),h={x0:0,z0:0,x1:-1,z1:-1,empty:!0},g={params:s,detailMs:0,wgsl:e=>_r(e,o),createBindGroupLayout(e){let t=(e,t=`float`,n=`2d`)=>({binding:e,visibility:GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE,texture:{sampleType:t,viewDimension:n}}),n=GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX|GPUShaderStage.COMPUTE;return e.createBindGroupLayout({label:`terrain material`,entries:[{binding:0,visibility:n,buffer:{type:`uniform`}},t(1),t(2),t(3),t(4,`float`,`2d-array`),t(5),t(6,`unfilterable-float`),t(7,`uint`),t(8,`unfilterable-float`),{binding:9,visibility:n,sampler:{type:`filtering`}},{binding:10,visibility:n,sampler:{type:`filtering`}},t(11),t(12)]})},createBindGroup(t,r){let i=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST;l=t.createBuffer({label:`terrain material uniforms`,size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let o=a??gr(e,n);a=void 0,g.detailMs=o.detailMs;let s=o.heightRes,m=o.maskRes,h=t.createTexture({label:`terrain height+slope`,size:[s,s],format:`rgba16float`,usage:i});t.queue.writeTexture({texture:h},o.heightSlope,{bytesPerRow:s*8},[s,s]);let _=(e,n)=>{let r=t.createTexture({label:e,size:[m,m],format:`rgba8unorm`,usage:i});return t.queue.writeTexture({texture:r},n,{bytesPerRow:m*4},[m,m]),r},v=_(`terrain masks A`,o.maskA),y=_(`terrain masks B`,o.maskB),b=_(`terrain masks C`,o.maskC),x=t.createTexture({label:`terrain stream profile`,size:[o.streamN,1],format:`rgba16float`,usage:i});t.queue.writeTexture({texture:x},o.stream,{bytesPerRow:o.streamN*8},[o.streamN,1]);let S=t.createTexture({label:`terrain detail`,size:[o.detailSize,o.detailSize,5],format:`rgba8unorm`,mipLevelCount:o.detailMips[0].length,usage:i});o.detailMips.forEach((e,n)=>e.forEach((e,r)=>{let i=o.detailSize>>r;t.queue.writeTexture({texture:S,mipLevel:r,origin:[0,0,n]},e,{bytesPerRow:i*4},[i,i,1])}));let C=t.createTexture({label:`terrain noise`,size:[o.noiseSize,o.noiseSize],format:`rgba8unorm`,mipLevelCount:o.noiseMips.length,usage:i});o.noiseMips.forEach((e,n)=>{let r=o.noiseSize>>n;t.queue.writeTexture({texture:C,mipLevel:n},e,{bytesPerRow:r*4},[r,r])});let w=c.res;u=t.createTexture({label:`conversion margin`,size:[w,w],format:`rg32float`,usage:i}),d=t.createTexture({label:`conversion owner`,size:[w,w],format:`rgba8uint`,usage:i}),f=t.createTexture({label:`conversion sources`,size:[512,1],format:`rgba32float`,usage:i}),p=!0;let T=t.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),E=t.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`});return t.createBindGroup({label:`terrain material`,layout:r,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:h.createView()},{binding:2,resource:v.createView()},{binding:3,resource:y.createView()},{binding:4,resource:S.createView({dimension:`2d-array`})},{binding:5,resource:C.createView()},{binding:6,resource:u.createView()},{binding:7,resource:d.createView()},{binding:8,resource:f.createView()},{binding:9,resource:T},{binding:10,resource:E},{binding:11,resource:b.createView()},{binding:12,resource:x.createView()}]})},update(t){if(!l||!u||!d||!f)return;let n=s.teamColors[0],r=s.teamColors[1]??s.teamColors[0];m[0]=e.size,m[1]=1/e.size,m[2]=c.res,m[3]=c.cell,m[4]=s.pixelAngle,m[5]=s.wetness,m[6]=c.tick,m[7]=s.glow,m[8]=n[0],m[9]=n[1],m[10]=n[2],m[11]=1,m[12]=r[0],m[13]=r[1],m[14]=r[2],m[15]=1;let i=s.eye;m[16]=i?i[0]:0,m[17]=i?i[1]:0,m[18]=i?i[2]:0,m[19]=+!!i,m[20]=e.stream.sMin,m[21]=1/(e.stream.step*e.stream.n),m[22]=e.stream.step,m[23]=0,t.queue.writeBuffer(l,0,m);let a=c.res,o=c.takeDirty(h);if(p&&=(h.x0=0,h.z0=0,h.x1=a-1,h.z1=a-1,o=!0,!1),o){let e=h.x1-h.x0+1,n=h.z1-h.z0+1;t.queue.writeTexture({texture:u,origin:[h.x0,h.z0]},c.margin,{offset:(h.z0*a+h.x0)*8,bytesPerRow:a*8},[e,n]),t.queue.writeTexture({texture:d,origin:[h.x0,h.z0]},c.owner,{offset:(h.z0*a+h.x0)*4,bytesPerRow:a*4},[e,n])}t.queue.writeTexture({texture:f},c.sources,{bytesPerRow:8192},[512,1])},setConversion(e){c=e,p=!0}};return g}function br(e,t={}){let n=t.cell??1,r=Math.round(e.size/n),i=e.masks,a=new Float32Array(r*r),o=new Float32Array(r*r),s=e.height;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=Math.min(i.res-1,Math.round((t+.5)/r*(i.res-1))),c=Math.min(i.res-1,Math.round((e+.5)/r*(i.res-1)))*i.res+n,l=i.rock[c]/255,u=i.scree[c]/255,d=i.wet[c]/255;a[e*r+t]=2.2*l+.9*u+(d>.55?1.6*(d-.55)/.45:0);let f=Math.min(s.res-1,Math.round((t+.5)/r*(s.res-1))),p=Math.min(s.res-1,Math.round((e+.5)/r*(s.res-1)));o[e*r+t]=s.heights[p*s.res+f]}return mn({size:e.size,cell:n,seed:e.seed,resistance:a,height:o,...t})}var xr=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Sr=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Cr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],wr=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],Tr=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Er=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ei=e=>Math.hypot(e[0],e[1],e[2]),ti=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},ni=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function ri(e){return ti(Er(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e))}function ii(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=Tr(t,e)*(1-r),o=Er(t,e);return[e[0]*r+o[0]*i+t[0]*a,e[1]*r+o[1]*i+t[1]*a,e[2]*r+o[2]*i+t[2]*a]}var ai=e=>e<0?0:e>1?1:e,oi=class{cap=4096;buf=new ArrayBuffer(this.cap*36);f32=new Float32Array(this.buf);u8=new Uint8Array(this.buf);i8=new Int8Array(this.buf);icap=8192;idx=new Uint32Array(this.icap);vertexCount=0;indexCount=0;minY=1/0;maxY=-1/0;maxR=0;grow(){this.cap*=2;let e=new ArrayBuffer(this.cap*36);new Uint8Array(e).set(this.u8),this.buf=e,this.f32=new Float32Array(e),this.u8=new Uint8Array(e),this.i8=new Int8Array(e)}vertex(e,t,n,r,i,a,o,s=0){this.vertexCount>=this.cap&&this.grow();let c=this.vertexCount++,l=c*36,u=l>>2;this.f32[u]=e[0],this.f32[u+1]=e[1],this.f32[u+2]=e[2],this.f32[u+3]=t[0],this.f32[u+4]=t[1],this.f32[u+5]=t[2];let d=Math.hypot(n[0],n[1],n[2])||1;this.i8[l+24]=Math.round(n[0]/d*127),this.i8[l+25]=Math.round(n[1]/d*127),this.i8[l+26]=Math.round(n[2]/d*127),this.i8[l+27]=0,this.u8[l+28]=Math.round(ai(r[0])*255),this.u8[l+29]=Math.round(ai(r[1])*255),this.u8[l+30]=Math.round(ai(r[2])*255),this.u8[l+31]=Math.round(ai(i)*255);let f=Math.round(ai(s)*65535);this.u8[l+32]=Math.round(ai(a)*255),this.u8[l+33]=Math.round(ai(o)*255),this.u8[l+34]=f>>8,this.u8[l+35]=f&255,e[1]<this.minY&&(this.minY=e[1]),e[1]>this.maxY&&(this.maxY=e[1]);let p=Math.hypot(e[0],e[2]);return p>this.maxR&&(this.maxR=p),c}tri(e,t,n){if(this.indexCount+3>this.icap){this.icap*=2;let e=new Uint32Array(this.icap);e.set(this.idx),this.idx=e}this.idx[this.indexCount++]=e,this.idx[this.indexCount++]=t,this.idx[this.indexCount++]=n}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}finish(e,t,n,r){let i=Math.min(this.minY,0),a=this.maxY,o=(i+a)*.5,s=(a-i)*.5;return{name:e,vertices:this.buf.slice(0,this.vertexCount*36),vertexCount:this.vertexCount,indices:this.idx.slice(0,this.indexCount),solid:t,foliage:n,radius:Math.hypot(this.maxR,s),centerY:o,height:Math.max(a,.01),solidKind:r}}};function si(e,t,n,r,i,a=.2,o=2){let s=[],c=()=>[e.range(-1,1),e.range(-1,1),e.range(-1,1)],l=e=>ti([r[0][0]*e[0]+r[1][0]*e[1]+r[2][0]*e[2],r[0][1]*e[0]+r[1][1]*e[1]+r[2][1]*e[2],r[0][2]*e[0]+r[1][2]*e[1]+r[2][2]*e[2]]),u=e=>Math.abs(Tr(e,r[0]))*n[0]+Math.abs(Tr(e,r[1]))*n[1]+Math.abs(Tr(e,r[2]))*n[2];for(let t=0;t<3;t++)for(let i=-1;i<=1;i+=2){let o=c(),l=ti([r[t][0]*i+o[0]*a,r[t][1]*i+o[1]*a,r[t][2]*i+o[2]*a]);s.push({n:l,d:n[t]*e.range(.84,1),tone:e.range(.88,1.08),rank:0})}for(let t=0;t<o;t++){let t=l([e.range(.35,1)*(e.float()<.5?-1:1),e.range(.25,1)*(e.float()<.22?-1:1),e.range(.35,1)*(e.float()<.5?-1:1)]);s.push({n:t,d:u(t)*e.range(.52,.7),tone:e.range(.84,1.1),rank:1})}let d=(t,n,r)=>{let i=[e.range(.3,1),e.range(.3,1),e.range(.3,1)];e.float()<.6&&(i[e.int(3)]=e.range(0,.1)),i[0]*=e.float()<.5?-1:1,i[1]*=e.float()<.3?-1:1,i[2]*=e.float()<.5?-1:1;let a=l(i);s.push({n:a,d:u(a)*e.range(t,n),tone:e.range(.82,1.14),rank:r})};for(let e=0;e<i;e++)d(.7,.86,2);for(let e=0;e<i*3;e++)d(.86,.95,3);return{c:t,planes:s,bed:r[1],reach:Math.hypot(n[0],n[1],n[2])}}function ci(e,t,n){let r=t[0]-e.c[0],i=t[1]-e.c[1],a=t[2]-e.c[2];for(let t of e.planes)if(t.rank<3&&t.n[0]*r+t.n[1]*i+t.n[2]*a>t.d*n)return!1;return!0}function li(e,t){let n=e.reach*3+1,r=e.c,i=e=>[r[0]+(e&1?n:-n),r[1]+(e&2?n:-n),r[2]+(e&4?n:-n)],a=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].map(e=>({pts:e.map(i),plane:-1})),o=1e-7;for(let n=0;n<e.planes.length;n++){let i=e.planes[n];if(i.rank>t)continue;let s=[],c=[],l=e=>i.n[0]*(e[0]-r[0])+i.n[1]*(e[1]-r[1])+i.n[2]*(e[2]-r[2])-i.d,u=!1;for(let e of a){let t=[],n=e.pts.length;for(let r=0;r<n;r++){let i=e.pts[r],a=e.pts[(r+1)%n],s=l(i),d=l(a);if(s<=o&&(t.push(i),s>=-1e-7&&c.push(i)),s<-1e-7&&d>o||s>o&&d<-1e-7){let e=s/(s-d),n=[i[0]+(a[0]-i[0])*e,i[1]+(a[1]-i[1])*e,i[2]+(a[2]-i[2])*e];t.push(n),c.push(n),u=!0}}t.length>=3&&s.push({pts:t,plane:e.plane})}if(u&&c.length>=3){let e=[0,0,0];for(let t of c)e[0]+=t[0]/c.length,e[1]+=t[1]/c.length,e[2]+=t[2]/c.length;let t=ri(i.n),r=Er(i.n,t),a=c.map(n=>Math.atan2(Tr(Sr(n,e),r),Tr(Sr(n,e),t))),o=c.map((e,t)=>t).sort((e,t)=>a[e]-a[t]),l=[];for(let e of o){let t=c[e],n=l[l.length-1];(!n||ei(Sr(t,n))>1e-5)&&l.push(t)}l.length>2&&ei(Sr(l[0],l[l.length-1]))<=1e-5&&l.pop(),l.length>=3&&s.push({pts:l,plane:n})}a=s}return a.filter(e=>e.plane>=0)}function ui(e,t,n,r){let i=e.indexCount;for(let i=0;i<t.length;i++){let a=t[i],o=li(a,n),s=new Map,c=e=>Math.round(e[0]*2e4)+`,`+Math.round(e[1]*2e4)+`,`+Math.round(e[2]*2e4);for(let e of o){let t=a.planes[e.plane].n;for(let n of e.pts){let e=c(n),r=s.get(e);r?(r[0]+=t[0],r[1]+=t[1],r[2]+=t[2]):s.set(e,[t[0],t[1],t[2]])}}for(let n of o){let o=a.planes[n.plane],l=n.pts.length,u=!0,d=!0;for(let e of n.pts){e[1]>=r&&(u=!1);let n=!1;for(let r=0;r<t.length&&!n;r++)r!==i&&ci(t[r],e,.98)&&(n=!0);n||(d=!1)}if(u||d)continue;let f=[0,0,0];for(let e of n.pts)f[0]+=e[0]/l,f[1]+=e[1]/l,f[2]+=e[2]/l;let p=Tr(Er(Sr(n.pts[1],n.pts[0]),Sr(n.pts[2],n.pts[0])),o.n)<0?n.pts.slice().reverse():n.pts,m=1e9;for(let e=0;e<l;e++){let t=p[e],n=Sr(p[(e+1)%l],t),r=ei(n)||1,i=Sr(f,t);m=Math.min(m,ei(Er(n,i))/r)}let h=.43*o.tone,g=[h*.985,h,h*1.045],_=e=>{let n=1;for(let r=0;r<t.length;r++)r!==i&&ci(t[r],e,1.25)&&(n=.6);return n},v=e.vertex(f,a.bed,o.n,g,_(f),0,Math.min(1,m/.5),0),y=p.map(t=>e.vertex(t,a.bed,ti(s.get(c(t))??o.n),g,_(t),0,0,0));for(let t=0;t<l;t++)e.tri(v,y[t],y[(t+1)%l])}}return{first:i,count:e.indexCount-i}}function di(e,t){let n=e.range(0,Math.PI*2),r=[Math.cos(n),0,Math.sin(n)],i=ii([0,1,0],r,t);return[r,i,ti(Er(r,i))]}function fi(e,t,n){let r=ti([t.range(-1,1),t.range(-1,1),t.range(-1,1)]),i=t.range(-n,n);return[ii(e[0],r,i),ii(e[1],r,i),ii(e[2],r,i)]}function pi(e,t,n){let r=[],i=(e,t,n,r)=>xr(xr(Cr(e[0],t),Cr(e[1],n)),Cr(e[2],r));if(e===`boulder`){let e=di(t,t.range(.12,.5)),n=[t.range(.62,.84),t.range(.5,.84),t.range(.5,.74)];r.push(si(t,[0,n[1]*t.range(.4,.58),0],n,e,10+t.int(5),.3,2+t.int(2)));let i=1+t.int(2),a=t.range(0,Math.PI*2);for(let o=0;o<i;o++){let i=a+o*t.range(1.7,2.6),s=t.range(.5,.74),c=t.range(.5,.72),l=[n[0]*s,n[1]*t.range(.5,.85),n[2]*s*t.range(.9,1.2)];r.push(si(t,[Math.cos(i)*c,l[1]*t.range(.3,.5),Math.sin(i)*c],l,fi(e,t,.28),8+t.int(4),.28,1+t.int(3)))}let o=2+t.int(3);for(let n=0;n<o;n++){let n=t.range(0,Math.PI*2),i=t.range(.66,.98),a=[t.range(.26,.5),t.range(.18,.4),t.range(.22,.42)];r.push(si(t,[Math.cos(n)*i,a[1]*.35,Math.sin(n)*i],a,fi(e,t,.5),5+t.int(3),.26,1+t.int(2)))}}else if(e===`outcrop`){let e=di(t,t.range(.3,.7)),n=3+t.int(3),a=-.85;for(let o=0;o<n;o++){let s=t.range(.24,.42),c=t.range(.45,1.1)*(.65+.55*Math.sin((o+.5)/n*Math.PI)),l=[s,c,t.range(.4,.72)];a+=s*.9;let u=i(e,a*.92,0,t.range(-.2,.2));r.push(si(t,[u[0],c*t.range(.3,.5)+u[1]*.3,u[2]],l,fi(e,t,.14),6+t.int(4),.14,1+t.int(2))),a+=s*.9}}else if(e===`slab`){let e=di(t,t.range(.06,.3)),n=[t.range(.82,1),t.range(.2,.3),t.range(.6,.8)];r.push(si(t,[0,n[1]*.4,0],n,e,6+t.int(3),.12,1));let i=[n[0]*t.range(.5,.75),t.range(.17,.26),n[2]*t.range(.55,.8)];if(r.push(si(t,[t.range(-.28,.28),n[1]*1.25+i[1]*.55,t.range(-.18,.18)],i,fi(e,t,.2),6+t.int(3),.14,1+t.int(2))),t.float()<.7){let n=[t.range(.28,.45),t.range(.18,.32),t.range(.26,.4)],i=t.range(0,Math.PI*2);r.push(si(t,[Math.cos(i)*.85,n[1]*.4,Math.sin(i)*.7],n,fi(e,t,.6),5,.24,2))}}else if(e===`spire`){let e=di(t,t.range(.9,1.25)),n=[t.range(.48,.66),t.range(.36,.52),t.range(.9,1.3)];r.push(si(t,[0,n[2]*.62,0],n,e,8+t.int(3),.16,2+t.int(2)));for(let n=0;n<2+t.int(2);n++){let n=t.range(0,Math.PI*2),i=t.range(.55,.9),a=[t.range(.28,.5),t.range(.22,.4),t.range(.35,.7)];r.push(si(t,[Math.cos(n)*i,a[2]*.4,Math.sin(n)*i],a,fi(e,t,.3),6+t.int(3),.2,1+t.int(2)))}}else{let e=di(t,t.range(0,.9)),n=[t.range(.72,1),t.range(.38,.7),t.range(.55,.9)];r.push(si(t,[0,n[1]*.45,0],n,e,4+t.int(3),.28,2+t.int(2)))}let a=new oi,o=(e===`stone`?[2,1]:[3,2,1]).map(e=>ui(a,r,e,-.42));return a.finish(n,o,null,0)}var mi=e=>e<0?0:e>1?1:e,hi=(e,t,n)=>e+(t-e)*n,gi=Math.PI*2;function _i(e,t,n,r,i,a,o,s){let c=[t],l=ti(n),u=t,d=r/i;for(let t=0;t<i;t++){let t=[e.range(-1,1),e.range(-1,1),e.range(-1,1)];l=ti(xr(xr(l,Cr(a,o)),Cr(t,s))),u=wr(u,l,d),c.push(u)}return c}function vi(e,t){let n=mi(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return ni(e[r],e[r+1],n-r)}function yi(e,t){let n=mi(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return ti(Sr(e[r+1],e[r]))}var bi=(e,t,n,r=1)=>Array.from({length:n},(i,a)=>hi(e,t,(a/(n-1))**r));function xi(e,t,n,r,i,a){let o=e.indexCount;for(let o of t){if(o.level>3-n)continue;let t=n===0?1:o.pts.length>4?2:1,s=[];for(let e=0;e<o.pts.length;e+=t)s.push(e);s[s.length-1]!==o.pts.length-1&&s.push(o.pts.length-1);let c=o.radii[0],l=Math.max(3,Math.round((c>.14?12:c>.06?8:5)/(1+n*.8))),u=null,d=[1,0,0],f=[],p=0;for(let t=0;t<s.length;t++){let n=s[t],c=o.pts[n],m=o.pts[Math.max(0,n-1)],h=ti(Sr(o.pts[Math.min(o.pts.length-1,n+1)],m));if(!u)d=ri(h);else{let e=Er(u,h),t=ei(e);t>1e-5&&(d=ii(d,Cr(e,1/t),Math.asin(Math.min(1,t)))),d=ti(Sr(d,Cr(h,Tr(d,h))))}u=h;let g=Er(h,d);t>0&&(p+=ei(Sr(c,o.pts[s[t-1]])));let _=[],v=mi(c[1]/r)**1.5,y=mi(Math.hypot(c[0],c[2])/i);for(let t=0;t<l;t++){let r=t/l*gi,i=o.radii[n];if(o.flare){let e=Math.exp(-Math.max(c[1],-.2)/.32)*o.flare;i*=1+e*(.55+.45*Math.cos(r*4+o.pts[0][0]*9))}let s=xr(Cr(d,Math.cos(r)),Cr(g,Math.sin(r))),u=(.55+.45*mi((c[1]+.1)/.6))*(o.level===0?1:.86);_.push(e.vertex(wr(c,s,i),h,s,a,u,v,y*.6,0))}f.push(_)}for(let t=0;t+1<f.length;t++){let n=f[t],r=f[t+1];for(let t=0;t<l;t++){let i=(t+1)%l;e.quad(n[t],n[i],r[i],r[t])}}}return{first:o,count:e.indexCount-o}}function Si(e,t,n,r){let i=ti(t.n),a=Sr(t.fwd,Cr(i,Tr(t.fwd,i)));a=ei(a)<1e-4?ri(i):ti(a);let o=Er(i,a),s=mi(t.p[1]/r)**1.5,c=t.size,l=(r,l,u,d,f=1)=>{let p=[t.p[0]+(o[0]*r+i[0]*l+a[0]*u)*c,t.p[1]+(o[1]*r+i[1]*l+a[1]*u)*c,t.p[2]+(o[2]*r+i[2]*l+a[2]*u)*c],m=ni(t.colA,t.colB,d),h=ti([t.shade[0]+i[0]*.35+(o[0]*r+a[0]*u)*.25,t.shade[1]+i[1]*.35+(o[1]*r+a[1]*u)*.25,t.shade[2]+i[2]*.35+(o[2]*r+a[2]*u)*.25]);return e.vertex(p,t.p,h,m,t.ao*f,s,1,n)};if(t.shape===`maple`){let t=[[0,1],[.95,.86],[-.95,.86],[2,.58],[-2,.58]],n=[4,2,0,1,3],r=l(0,.06,0,.1,.8),i=[];for(let e=0;e<n.length;e++){let[r,a]=t[n[e]];if(e===0){let e=r-.5;i.push(l(Math.sin(e)*.3,0,Math.cos(e)*.3,.3))}i.push(l(Math.sin(r)*a,-.16*a*a,Math.cos(r)*a,1));let o=e+1<n.length?(r+t[n[e+1]][0])*.5:r+.5;i.push(l(Math.sin(o)*.36,.02,Math.cos(o)*.36,.35))}for(let t=0;t+1<i.length;t++)e.tri(r,i[t],i[t+1])}else if(t.shape===`frond`){let t=[];for(let e=0;e<=5;e++){let n=.84*e/5;t.push(l(0,.05-.14*n*n,n,.15+.5*n,e===0?.7:.9))}for(let n=0;n<5;n++){let r=.84*(n+1)/5+.13,i=.32*(1-.5*n/5);for(let a of[-1,1])e.tri(t[n],l(a*i,-.03-.14*r*r,r,1),t[n+1])}e.tri(l(-.035,-.05,.8,.6),l(.035,-.05,.8,.6),l(0,-.16,1.06,1))}else if(t.shape===`spray`)for(let t=-1;t<=1;t++){let n=t*.85,r=Math.cos(n),i=Math.sin(n),a=t===0?1:.82,o=(e,t)=>[e*r+t*i,-e*i+t*r],s=o(0,.04),c=o(-.27,.45*a),u=o(.27,.45*a),d=o(0,a),f=t===0?.1:0,p=l(s[0],0,s[1],.1,.8),m=l(c[0],f-.05,c[1],.6),h=l(d[0],f-.2,d[1],1),g=l(u[0],f-.05,u[1],.6);e.tri(p,g,h),e.tri(p,h,m)}else{let t=l(0,0,0,0,.9),n=[];for(let e=0;e<5;e++){let t=e/5*gi;n.push(l(Math.sin(t-.42)*.72,.16,Math.cos(t-.42)*.72,.8)),n.push(l(+Math.sin(t),.24,+Math.cos(t),1)),n.push(l(Math.sin(t+.42)*.72,.16,Math.cos(t+.42)*.72,.8)),n.push(l(Math.sin(t+gi/10)*.3,.05,Math.cos(t+gi/10)*.3,.25))}for(let r=0;r<n.length;r++)e.tri(t,n[r],n[(r+1)%n.length])}}function Ci(e,t,n,r,i){for(let e=t.length-1;e>0;e--){let r=n.int(e+1),i=t[e];t[e]=t[r],t[r]=i}let a=e.indexCount,o=new Uint32Array(t.length);for(let n=0;n<t.length;n++)Si(e,t[n],(n+.5)/t.length,r),o[n]=e.indexCount-a;let s=[];for(let e=0;e<8;e++){let n=Math.max(1,Math.ceil(t.length/(1<<e)));s.push(t.length?o[Math.min(t.length,n)-1]:0)}return{first:a,count:e.indexCount-a,clusters:t.length,prefix:s,leafSpan:i}}var wi=(e,t,n)=>{let r=(e[0]-t.c[0])/(t.r[0]*n),i=(e[1]-t.c[1])/(t.r[1]*n),a=(e[2]-t.c[2])/(t.r[2]*n);return r*r+i*i+a*a<1};function Ti(e,t,n,r,i,a,o,s,c,l={}){let u=l.under??.22,d=l.droop??.35,f=l.up??.45;for(let p=0;p<t.length;p++){let m=t[p],h=2*Math.PI*(m.r[0]*m.r[2]+m.r[1]*(m.r[0]+m.r[2])*.5),g=Math.round(h*i*m.weight/(a*a));for(let i=0;i<g;i++){let i;for(;;){let t=e.range(-1,1),n=e.range(0,gi),r=Math.sqrt(1-t*t);if(i=[r*Math.cos(n),t,r*Math.sin(n)],i[1]>-.15||e.float()<u)break}let l=e.float()<.3?e.range(.45,.9):1-.25*e.float()*e.float(),h=[m.c[0]+i[0]*m.r[0]*l,m.c[1]+i[1]*m.r[1]*l,m.c[2]+i[2]*m.r[2]*l],g=!1;for(let e=0;e<t.length&&!g;e++)e!==p&&wi(h,t[e],.86)&&(g=!0);if(g)continue;let _=ti([i[0]/m.r[0],i[1]/m.r[1],i[2]/m.r[2]]),v=ti([(h[0]-n[0])/r[0],(h[1]-n[1])/r[1]+.25,(h[2]-n[2])/r[2]]),y=ti([_[0]*.6+e.range(-.4,.4),_[1]*.6+f+e.range(-.2,.3),_[2]*.6+e.range(-.4,.4)]),b=ti([i[0]+e.range(-.7,.7),-d+e.range(-.3,.3),i[2]+e.range(-.7,.7)]),x=mi(Math.hypot((h[0]-n[0])/r[0],(h[1]-n[1])/r[1],(h[2]-n[2])/r[2])*1.05),S=mi(.5+.5*_[1]),C=hi(.26,1,S*S)*hi(.5,1,x)*hi(.45,1,mi((l-.45)/.5)),w=mi((.2+.65*S+e.range(-.25,.25))*hi(.35,1,mi((l-.45)/.5))),[T,E]=s(m.hue+e.range(-.18,.18),w);c.push({p:h,n:y,fwd:b,size:a*e.range(.8,1.25),ao:C,colA:T,colB:E,shape:o,shade:ti([_[0]*.62+v[0]*.5,_[1]*.62+v[1]*.5,_[2]*.62+v[2]*.5])})}let _=Math.round(g*(l.fill??0));for(let i=0;i<_;i++){let i=e.range(0,gi),l=Math.sqrt(e.float())*.86,u=e.range(-.1,.5)*Math.sqrt(1-l*l),d=[m.c[0]+Math.cos(i)*l*m.r[0],m.c[1]+u*m.r[1],m.c[2]+Math.sin(i)*l*m.r[2]],f=!1;for(let e=0;e<t.length&&!f;e++)e!==p&&wi(d,t[e],.7)&&(f=!0);if(f)continue;let[h,g]=s(m.hue+e.range(-.15,.15),.12),_=ti([(d[0]-n[0])/r[0],(d[1]-n[1])/r[1]+.6,(d[2]-n[2])/r[2]]);c.push({p:d,n:ti([e.range(-.35,.35),1,e.range(-.35,.35)]),fwd:[Math.cos(i+e.range(-1,1)),0,Math.sin(i+e.range(-1,1))],size:a*e.range(1.7,2.3),ao:hi(.3,.5,l),colA:Cr(h,.6),colB:Cr(g,.72),shape:o,shade:ti([_[0]*.6,_[1]*.6+.5,_[2]*.6])})}}}var Ei=(e,t)=>{let n=mi(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return ni(e[r],e[r+1],n-r)};function ea(e,t,n){let r=[],i=[],a=e.range(0,gi),o=[Math.cos(a),0,Math.sin(a)],s=e.range(2.3,3),c=[];for(let t=0;t<=8;t++){let n=t/8,r=-.4+(s+.4)*n,i=.7*n*n-.22*Math.sin(n*Math.PI);c.push([o[0]*i+e.range(-.04,.04),r,o[2]*i+e.range(-.04,.04)])}r.push({pts:c,radii:bi(.36,.25,9,.7),level:0,flare:.8});let l=c[8],u=(t,n,r,a=1)=>{i.push({c:[t[0],t[1]+n*r*.35,t[2]],r:[n*e.range(.9,1.12),n*r,n*e.range(.9,1.12)],weight:a,hue:e.float()})},d=(t,n,i,a)=>{let o=_i(e,t,n,i,3,[0,1,0],.25,.3);return r.push({pts:o,radii:bi(a,a*.3,4),level:3}),o[3]},f=4+e.int(2),p=e.range(0,gi);for(let t=0;t<f;t++){let n=p+t/f*gi+e.range(-.3,.3),i=e.range(.6,1.05),a=[Math.cos(n)*Math.cos(i),Math.sin(i),Math.sin(n)*Math.cos(i)],o=e.range(2.7,3.7),s=_i(e,vi(c,e.range(.72,.98)),a,o,7,[Math.cos(n),0,Math.sin(n)],.2,.2);r.push({pts:s,radii:bi(.19,.05,8,.8),level:1}),u(s[7],e.range(1.1,1.45),e.range(.5,.62));let l=2+e.int(2);for(let t=0;t<l;t++){let n=.34+.52*(t+e.float()*.6)/l,i=vi(s,n),a=yi(s,n),o=(t%2==0?1:-1)*e.range(.75,1.3),c=t===l-1&&e.float()<.6?e.range(-.45,-.1):e.range(.1,.7),f=ti(xr(ii(a,[0,1,0],o),[0,c,0])),p=_i(e,i,f,e.range(1.2,2),5,[f[0],c<0?-.15:.05,f[2]],.25,.22);r.push({pts:p,radii:bi(.085,.026,6),level:2}),u(p[5],e.range(.8,1.15),e.range(.5,.66)),d(p[3],ti([f[0]+e.range(-.5,.5),.8,f[2]+e.range(-.5,.5)]),.6,.03)}d(s[5],[e.range(-.3,.3),1,e.range(-.3,.3)],.7,.035)}{let t=_i(e,l,ti([-o[0]*.3+e.range(-.15,.15),1,-o[2]*.3+e.range(-.15,.15)]),e.range(3,3.8),6,[0,1,0],.15,.22);r.push({pts:t,radii:bi(.2,.05,7,.8),level:1}),u(t[6],e.range(1.05,1.35),e.range(.55,.68));let n=4+e.int(2),i=e.range(0,gi);for(let a=0;a<n;a++){let o=.25+a/n*.6,s=i+a/n*gi*1.4+e.range(-.4,.4),c=e.range(.15,.6),l=[Math.cos(s)*Math.cos(c),Math.sin(c),Math.sin(s)*Math.cos(c)],d=_i(e,vi(t,o),l,e.range(1.3,2.1),5,[l[0],0,l[2]],.3,.2);r.push({pts:d,radii:bi(.09,.03,6),level:2}),u(d[5],e.range(.85,1.2),e.range(.5,.66))}}let m=0,h=0;for(let e of i)m=Math.max(m,e.c[1]+e.r[1]),h=Math.max(h,Math.hypot(e.c[0],e.c[2])+e.r[0]);let g=[o[0]*.3,s+(m-s)*.3,o[2]*.3],_=[h,(m-s)*.9,h],v=[[.27,.05,.05],[.47,.085,.045],[.68,.17,.05],[.82,.3,.06],[.9,.46,.1],[.94,.6,.17]],y=(e,t)=>{let r=mi(.1+n*.24+e*.38+t*.34);return[Ei(v,r-.22),Ei(v,r+.1)]},b=[];Ti(e,i,g,_,1,.128,`maple`,y,b,{under:.3,droop:.4,fill:.2});let x=new oi,S=m,C=[.27,.215,.18],w=[0,1,2].map(e=>xi(x,r,e,S,h,C)),T=Ci(x,b,e,S,.26);return x.finish(t,w,T,1)}function ta(e,t){let n=[],r=[],i=e.range(9.5,12.5),a=e.range(2.4,3),o=e.range(1.2,1.9),s=e.range(0,gi),c=[];for(let e=0;e<=10;e++){let t=e/10,n=-.4+(i+.4)*t,r=.25*t*t+.05*Math.sin(t*7+s);c.push([Math.cos(s)*r,n,Math.sin(s)*r])}n.push({pts:c,radii:bi(.25,.02,11,.85),level:0,flare:.5});let l=e=>vi(c,(e+.4)/(i+.4)),u=[.028,.085,.066],d=[.045,.135,.088],f=[.105,.235,.12],p=.31,m=(t,n,i,a,o,s,c)=>{let l=mi(s*.8+e.range(-.22,.22)),p=ni(u,d,mi(l+.1)),m=ni(d,f,mi(l*1.25-.3+o*.12)),h=ti([c[0]+e.range(-.3,.3),c[1],c[2]+e.range(-.3,.3)]);r.push({p:t,n:h,fwd:n,size:i,shape:`frond`,colA:p,colB:m,ao:hi(.28,1,s**.7)*hi(.7,1,o),shade:ti([a[0]*.7,.7,a[2]*.7])})},h=o,g=0;for(;h<i-.8;){let t=(h-o)/(i-o),r=a*(1-t)**.85*e.range(.9,1.08)+.35,s=Math.max(4,Math.round(hi(6.5,4,t)+e.range(-.5,.5))),c=g*.9+e.range(0,1);for(let i=0;i<s;i++){let a=c+i/s*gi+e.range(-.22,.22),o=[Math.cos(a),0,Math.sin(a)],u=[-o[2],0,o[0]],d=r*e.range(.8,1.12),f=l(h+e.range(-.12,.12)),g=[f],_=hi(.36,.1,t),v=hi(.12,.3,t);for(let e=1;e<=6;e++){let t=e/6;g.push([f[0]+o[0]*d*t,f[1]-_*d*Math.sin(t*Math.PI*.6)+v*d*t*t*t,f[2]+o[2]*d*t])}n.push({pts:g,radii:bi(hi(.07,.03,t),.012,7),level:2});let y=Math.max(2,Math.round(d/.24));for(let r=0;r<y;r++){let i=.14+.82*(r+.5)/y,a=vi(g,i),s=yi(g,i),c=ti(Er(u,s)),l=c[1]<0?[-c[0],-c[1],-c[2]]:c,f=d*(.1+.34*Math.sin(Math.min(1,i*1.15+.1)*Math.PI)*(1-.35*i))*e.range(.85,1.15);for(let r of[-1,1]){let c=ti([s[0]*.72+u[0]*r,s[1]*.72-.16,s[2]*.72+u[2]*r]),d=wr(a,c,f);f>.3&&n.push({pts:[a,wr(a,c,f*.5),d],radii:[.014,.01,.006],level:3});let h=ti(Er(l,c)),g=Math.max(1,Math.round(f/.115));for(let n=0;n<g;n++){let r=(n+.6)/g,s=wr(a,c,f*r),u=mi(i*.55+r*.55),d=p*e.range(.85,1.2)*hi(1,.8,t),_=n%2==0?1:-1;m(s,ti([c[0]*.8+h[0]*_*.75,c[1]*.8-.1,c[2]*.8+h[2]*_*.75]),d,o,t,u,l),n%2==1?m([s[0],s[1]+.02,s[2]],ti([c[0],c[1]+.25,c[2]]),d*.85,o,t,u,l):m([s[0],s[1]-.03,s[2]],ti([c[0]*.6+o[0]*.25,-.75,c[2]*.6+o[2]*.25]),d*.95,o,t,u*.7,ti([o[0],.35,o[2]]))}m(d,c,p*1.15,o,t,mi(i*.55+.6),l)}m([a[0],a[1]+.03,a[2]],ti([s[0],s[1]+.3,s[2]]),p*e.range(.8,1.05),o,t,i*.6,l)}m(g[6],ti([o[0],.25,o[2]]),p*1.3,o,t,1,[0,1,0])}h+=hi(.66,.4,t)*e.range(.9,1.15),g++}for(let e=0;e<40;e++){let t=e/40,n=i-.95+t*.9,r=e*2.4,a=[Math.cos(r),0,Math.sin(r)];m(l(n),ti([a[0],.45+1.6*t,a[2]]),p*hi(1.25,.8,t),a,1,.75,ti([a[0]*.5,1,a[2]*.5]))}let _=new oi,v=[0,1,2].map(e=>xi(_,n,e,i,a,[.21,.155,.125])),y=Ci(_,r,e,i,p*1.1);return _.finish(t,v,y,1)}function na(e,t,n,r){let i=[],a=[],o=5+e.int(4),s=e.range(0,gi),c=e.range(.85,1.15);for(let t=0;t<o;t++){let n=s+t/o*gi+e.range(-.4,.4),r=t===0?1.35:e.range(.6,1.1),l=[Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r)],u=(t===0?e.range(.85,1.1):e.range(.6,.95))*c,d=_i(e,[Math.cos(n)*.06,-.15,Math.sin(n)*.06],l,u+.15,4,[l[0],.2,l[2]],.2,.25);i.push({pts:d,radii:bi(.035,.012,5),level:2});let f=(t===0?e.range(.42,.52):e.range(.3,.44))*c;a.push({c:[d[4][0],d[4][1]+f*.2,d[4][2]],r:[f,f*e.range(.62,.8),f],weight:1,hue:e.float()})}let l=0,u=0;for(let e of a)l=Math.max(l,e.c[1]+e.r[1]),u=Math.max(u,Math.hypot(e.c[0],e.c[2])+e.r[0]);let d=[0,l*.3,0],f=[u,l*.8,u],p=[[.055,.14,.05],[.1,.23,.07],[.2,.36,.1],[.36,.47,.14]],m=(e,t)=>{let n=mi(.1+r*.3+e*.25+t*.4);return[Ei(p,n-.2),Ei(p,n+.12)]},h=[];if(Ti(e,a,d,f,n>0?.6:1.1,.078,`spray`,m,h,{under:.35,droop:.2,fill:.16}),n>0){let t=[[.8,.3,.5],[.93,.5,.68],[.98,.72,.82],[1,.9,.92]];Ti(e,a.map(e=>({...e,r:[e.r[0]*1.06,e.r[1]*1.08,e.r[2]*1.06],weight:n})),d,f,.9,.06,`blossom`,(e,n)=>{let r=mi(.15+e*.45+n*.4);return[Ei(t,r-.3),Ei(t,r+.1)]},h,{under:.06,droop:0,up:.75})}let g=new oi,_=[0,1].map(e=>xi(g,i,e===0?0:1,l,u,[.22,.17,.13])),v=Ci(g,h,e,l,.16);return g.finish(t,_,v,1)}var ra={Maple:0,Pine:1,Shrub:2,Blossom:3,Boulder:4,Outcrop:5,Slab:6,Spire:7,Stone:8},ia=.7071067811865476;function aa(e,t,n){let r=e.stream,i=(t-n)*ia,a=(t+n)*ia,o=(i-r.sMin)/r.step;o=o<0?0:o>r.n-1.001?r.n-1.001:o;let s=Math.floor(o),c=o-s,l=r.data[s*4]*(1-c)+r.data[s*4+4]*c;return Math.abs(a-l)}function oa(e,n=9){let r=e.masks,i=r.res,a=e.size,o=a/(i-1),s=new Uint8Array(i*i),c=[],l=[],u=e=>r.rock[e]>118;for(let r=1;r<i-1;r++)for(let d=1;d<i-1;d++){let f=r*i+d;if(s[f]||!u(f)||aa(e,(d/(i-1)-.5)*a,(r/(i-1)-.5)*a)>n)continue;let p=0,m=0,h=0,g=-1e9,_=0,v=0,y=!0;for(l.length=0,l.push(f),s[f]=1;l.length;){let n=l.pop(),r=n%i,o=(n-r)/i;if(p++,m+=r,h+=o,p>420){y=!1;continue}let c=t(e.height,(r/(i-1)-.5)*a,(o/(i-1)-.5)*a);c>g&&(g=c);for(let n=0;n<4;n++){let c=r+(n===0?1:n===1?-1:0),d=o+(n===2?1:n===3?-1:0);if(c<1||d<1||c>=i-1||d>=i-1)continue;let f=d*i+c;u(f)?s[f]||(s[f]=1,l.push(f)):(_+=t(e.height,(c/(i-1)-.5)*a,(d/(i-1)-.5)*a),v++)}}if(!y||p<3||v===0)continue;let b=m/p,x=h/p,S=Math.sqrt(p*o*o/Math.PI);g-_/v<.12*S||c.push({x:(b/(i-1)-.5)*a,z:(x/(i-1)-.5)*a,radius:Math.sqrt(p*o*o/Math.PI),base:_/v,top:g})}return c}function sa(e,n={}){let r=n.extras??1,i=e.vegetation,a=e.height,o=e.seed,s=[],c=[],l=[],u=[],d=[],f=(e,t,n,r,i,a,o,f,p,m,h)=>{s.push(n,r,i,a),c.push(o),l.push(f,p,m,h),u.push(e),d.push(t&255)},p=(t,n,r)=>{let i=e.masks.res,a=Math.min(i-1,Math.max(0,Math.round((n/e.size+.5)*(i-1))));return t[Math.min(i-1,Math.max(0,Math.round((r/e.size+.5)*(i-1))))*i+a]/255},m=mt(o^99538926),h=e=>e<.5?ra.Boulder:e<.72?ra.Outcrop:e<.88?ra.Slab:ra.Spire,g=e=>{let t=.9+.2*e;return[t,t,t*(.985+.03*e)]},_=oa(e);for(let e=0;e<_.length;e++){let t=_[e],n=pt(ft(o,e,81)),r=pt(ft(o,e,82)),i=Math.max(.55,t.radius*1.32),a=n<.62?ra.Boulder:n<.86?ra.Slab:ra.Outcrop,s=Math.max(0,t.top+.06-(t.base+i*.86)),c=g(r);f(a,ft(o,e,83),t.x,t.base-.1*i+s,t.z,i,r*6.2831853,c[0],c[1],c[2],r)}let v=(e,t)=>{for(let n of _){let r=e-n.x,i=t-n.z,a=n.radius*1.5+.4;if(r*r+i*i<a*a)return!0}return!1};for(let n=0;n<i.count;n++){let s=i.species[n],c=i.positions[n*3],l=i.positions[n*3+1],u=i.positions[n*3+2],d=i.scales[n],_=i.rotations[n],y=pt(ft(o,n,161)),b=pt(ft(o,n,162)),x=pt(ft(o,n,163));if(s===vn.Maple){if(f(ra.Maple,ft(o,n,164),c,l-.05,u,d,_,.92+.16*y,.85+.3*b,.9+.2*x,y),b<.7*r){let e=2+Math.floor(x*3);for(let n=0;n<e;n++){let r=y*6.283+n/e*6.283+m.range(-.5,.5),i=m.range(1,2.3)*d,o=c+Math.cos(r)*i,s=u+Math.sin(r)*i,l=m.range(.55,1.25)*d,p=m.float(),_=g(p);f(h(m.float()),m.int(64),o,t(a,o,s)-.12*l,s,l,m.range(0,6.283),_[0],_[1],_[2],p)}}}else if(s===vn.Pine){let e=.88+.2*y;f(ra.Pine,ft(o,n,164),c,l-.05,u,d,_,e,e*(.95+.1*b),e*(.92+.14*x),y)}else if(s===vn.Shrub){let e=y<.3,t=.88+.22*b;f(e?ra.Blossom:ra.Shrub,ft(o,n,164),c,l-.03,u,d,_,t,t*(.94+.12*x),t,b)}else if(s===vn.Boulder){if(v(c,u))continue;let i=g(b);f(h(y),ft(o,n,164),c,l-.12*d,u,d,_,i[0],i[1],i[2],x);let s=Math.floor(x*4*r);for(let n=0;n<s;n++){let n=m.range(0,6.283),r=d*m.range(1,2.4),o=c+Math.cos(n)*r,s=u+Math.sin(n)*r,l=m.range(.14,.36);p(e.masks.wet,o,s)>.6||f(ra.Stone,m.int(64),o,t(a,o,s)-.2*l,s,l,m.range(0,6.283),i[0],i[1],i[2],m.float())}}}if(r>0){let n=1.7/Math.sqrt(r),i=Math.floor(e.size/n),s=e.size*.5;for(let r=0;r<i;r++)for(let c=0;c<i;c++){let i=ft(o^87,c,r),l=-s+(c+pt(i))*n,u=-s+(r+pt(dt(i,1)))*n,d=p(e.masks.scree,l,u);if(d<.3||pt(dt(i,2))>d*.75||p(e.masks.track,l,u)>.1)continue;let m=pt(dt(i,3)),h=.12+.42*m*m,_=pt(dt(i,4)),v=g(_);f(ra.Stone,i>>>8,l,t(a,l,u)-.22*h,u,h,_*6.283,v[0],v[1],v[2],_)}}return{count:c.length,posScale:new Float32Array(s),yaw:new Float32Array(c),tint:new Float32Array(l),family:new Uint8Array(u),variant:new Uint8Array(d)}}var ca=e=>`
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
`,la=`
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
`,ua=`
${_(0)}
${v}
${y}
${ca(1)}
${la}
struct Inst {
  posScale: vec4f,   // xyz = world position of the ground point, w = uniform scale
  rot: vec4f,        // x = cos(yaw), y = sin(yaw), z = foliage keep fraction (LOD), w = dither fade (see vsFade)
  tint: vec4f,       // rgb = colour multiplier, w = seed 0..1
  misc: vec4f,       // x = height of the plant in metres (scaled), y = kind (0 rock, 1 wood), z = wetness, w = unused
}
@group(2) @binding(0) var<storage, read> insts: array<Inst>;

struct VIn {
  @location(0) pos: vec3f,
  @location(1) aux: vec3f,
  @location(2) nrm: vec4f,
  @location(3) col: vec4f,
  @location(4) par: vec4f,
}
fn yawRot(v: vec3f, r: vec4f) -> vec3f { return vec3f(v.x * r.x + v.z * r.y, v.y, -v.x * r.y + v.z * r.x); }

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

/** World position of a vertex at time t. */
fn placeVertex(v: VIn, inst: Inst, foliage: bool, t: f32) -> vec3f {
  var local = v.pos;
  var anchor = v.pos;
  var leaf = 0.0;
  if (foliage) {
    // LOD: clusters past the keep fraction shrink into their pivot while the survivors grow to hold the canopy closed.
    let rank = (v.par.z * 255.0 * 256.0 + v.par.w * 255.0) / 65535.0;
    let f = inst.rot.z;
    let keep = smoothstep(0.0, 1.0, saturate((f - rank) / (0.35 * f)));
    let boost = min(inverseSqrt(max(f, 1e-4)), 14.0);
    local = v.aux + (v.pos - v.aux) * (keep * boost);
    anchor = v.aux;
    leaf = 1.0;
  }
  let s = inst.posScale.w;
  let world = inst.posScale.xyz + yawRot(local, inst.rot) * s;
  return world + plantSway(inst, yawRot(anchor, inst.rot) * s, v.par.x, v.par.y, leaf, t);
}
`,da=`
${ua}
${C}
${b}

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
}

fn vsCommon(v: VIn, ii: u32, foliage: bool) -> V2F {
  let inst = insts[ii];
  let world = placeVertex(v, inst, foliage, vegU.times.x);
  let prev = placeVertex(v, inst, foliage, vegU.times.y);
  var o: V2F;
  o.pos = frame.viewProj * vec4f(world, 1.0);
  o.curClip = frame.viewProjNoJitter * vec4f(world, 1.0);
  o.prevClip = frame.prevViewProjNoJitter * vec4f(prev, 1.0);
  o.world = world;
  o.normal = yawRot(v.nrm.xyz, inst.rot);
  o.colour = vec4f(srgbToLinear(v.col.rgb), v.col.a);
  o.pm = v.pos * inst.posScale.w;
  o.axis = v.aux;
  o.idx = ii;
  o.edge = v.par.y * 0.5 * inst.posScale.w;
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
  if (inst.misc.y < 0.5) {
    // ---- limestone: flat facets carry the form; noise adds tone, bedding laminae, hairline cracks and pitting
    // Flat in the middle of a facet, rolling over into the neighbouring facets within a few centimetres of an edge.
    var fN = normalize(faceN + vec3f(0.0, 1e-9, 0.0));
    if (dot(fN, n) < 0.0) { fN = -fN; }
    let roll = 1.0 - smoothstep(0.0, 0.11, i.edge);
    n = normalize(mix(fN, n, roll * 0.9));
    let big = noised3(pm * 0.8);
    let mid = noised3(pm * 2.7 + 7.1);
    let fine = noised3(pm * 9.5 + 3.3);
    let grain = noised3(pm * 31.0 + 1.9);
    let bed = normalize(i.axis);
    var c = i.colour.rgb * (0.9 + 0.2 * big.x + 0.13 * mid.x);
    c *= 1.0 + 0.12 * fine.x * fineW + 0.09 * grain.x * grainW;
    let s = dot(pm, bed) * 5.2 + big.x * 0.16 + mid.x * 0.05;
    let fr = fract(s);
    let lamLine = (1.0 - smoothstep(0.0, 0.05 + px * 9.0, min(fr, 1.0 - fr))) * fineW * smoothstep(-0.05, 0.4, mid.x + big.x * 0.6) * 0.45;
    let bandTone = hashI2(vec2i(i32(floor(s)), i32(seed * 977.0)));
    c *= 0.9 + 0.18 * bandTone;
    let ck = abs(noised3(pm * 1.7 + vec3f(mid.x * 0.6, 0.0, big.x * 0.5)).x);
    let crack = (1.0 - smoothstep(0.0, 0.016 + px * 2.5, ck)) * fineW * smoothstep(0.25, 0.6, big.x) * smoothstep(-0.1, 0.3, mid.x);
    c *= 1.0 - 0.5 * max(lamLine * 0.7, crack);
    ao *= 1.0 - 0.45 * max(lamLine * 0.6, crack);
    // Edges of the facets are chipped and worn pale; the faces between them hold more grime.
    let wear = (1.0 - smoothstep(0.0, 0.03 + px * 1.5, i.edge + fine.x * 0.012 * fineW)) * (1.0 - smoothstep(0.03, 0.12, px));
    c = mix(c * (0.94 + 0.06 * smoothstep(0.0, 0.25, i.edge)), c * 1.32 + 0.02, wear * 0.75);
    var g = mid.yzw * 0.030 + fine.yzw * (0.034 * fineW) + grain.yzw * (0.03 * grainW);
    g += bed * (lamLine * 0.25 * sign(fr - 0.5));
    n = bump(n, g, inst.rot);
    // lichen in pale grey-green and ochre on faces that see the sky; moss on tops, ledges and around the foot
    let up = n.y;
    c *= mix(0.84, 1.14, smoothstep(-0.3, 0.8, up));
    let lich = smoothstep(0.08, 0.34, mid.x * 0.6 + big.x * 0.5 + fine.x * 0.25 * fineW) * smoothstep(-0.1, 0.55, up);
    c = mix(c, vec3f(0.36, 0.385, 0.30) * (0.8 + 0.3 * fine.x), lich * 0.5);
    let och = smoothstep(0.52, 0.74, noised3(pm * 3.9 + 11.0).x + fine.x * 0.3) * smoothstep(0.0, 0.5, up + 0.2);
    c = mix(c, vec3f(0.36, 0.26, 0.10), och * 0.3);
    let mossN = big.x * 0.55 + mid.x * 0.4 + fine.x * 0.2 * fineW;
    let foot = 1.0 - smoothstep(0.03, 0.42, hAbove + mid.x * 0.08);
    let moss = saturate(smoothstep(0.55, 0.9, up) * smoothstep(-0.05, 0.3, mossN) + foot * smoothstep(-0.5, 0.2, mossN) * smoothstep(-0.2, 0.4, up) * 0.9);
    c = mix(c, vec3f(0.050, 0.088, 0.026) * (0.75 + 0.5 * (0.5 + 0.5 * grain.x)), moss * 0.8);
    // earth staining where the stone meets the ground
    let dirt = 1.0 - smoothstep(0.0, 0.16, hAbove + fine.x * 0.04);
    c = mix(c, vec3f(0.10, 0.068, 0.04), dirt * 0.6);
    ao *= mix(1.0, 0.62, 1.0 - smoothstep(0.0, 0.3, hAbove));
    let wet = inst.misc.z;
    c *= 1.0 - 0.3 * wet;
    albedo = c * inst.tint.rgb;
    rough = mix(mix(0.82, 0.94, moss), 0.45, wet * (1.0 - moss));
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
    c = mix(c, c * vec3f(0.80, 0.95, 0.72), smoothstep(0.2, 0.6, noised3(pm * 2.1 + 4.0).x) * 0.5);   // green algae bloom
    ao *= mix(0.6, 1.0, smoothstep(0.2, 0.8, hgt));
    let sl = -sign(n1.x) * 2.0 * ridge * 0.7;
    var g = (n1.yzw - ax * dot(n1.yzw, ax)) * (sl * 0.33 * fineW) + (n2.yzw - ax * dot(n2.yzw, ax)) * (0.16 * grainW);
    n = bump(n, g, inst.rot);
    let foot = 1.0 - smoothstep(0.0, 0.5, hAbove);
    c = mix(c, vec3f(0.050, 0.082, 0.028), foot * smoothstep(-0.3, 0.3, n2.x) * 0.55);              // moss at the root flare
    albedo = c * mix(vec3f(1.0), inst.tint.rgb, 0.3) * (1.0 - 0.3 * inst.misc.z);
    rough = 0.88;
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
  var c = i.colour.rgb * inst.tint.rgb;
  c *= 1.0 - 0.25 * inst.misc.z;
  // Seen against the light, leaves carry it through: brighter and warmer.
  let back = saturate(-dot(v, frame.sunDir.xyz) * 1.3 - 0.1);
  c = c * (1.0 + 0.55 * back) + c * c * vec3f(0.5, 0.35, 0.1) * back;
  // Cloth BRDF: wrapped diffuse, soft sheen, and sunlight carried through the leaf when it is backlit.
  return packGBuffer(saturate(c), n, 0.62, 0.0, vec3f(0.0), i.colour.a, MAT_CLOTH, 0.62, i.curClip, i.prevClip);
}
`,fa=`
${ua}
@vertex fn vsSolid(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(placeVertex(v, insts[ii], false, vegU.times.x), 1.0);
}
@vertex fn vsFoliage(v: VIn, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  return frame.viewProj * vec4f(placeVertex(v, insts[ii], true, vegU.times.x), 1.0);
}
`,pa=(e,t,n)=>e*n/Math.max(t,.5);function ma(e,t,n=18,r=.004){let i=Math.min(n,.2*t);if(i<=e)return 1;let a=e/i,o=a*a;return o<r?r:o}function ha(e){let t=0;for(;t<7&&e<=1/(2<<t);)t++;return t}function ga(e,t,n,r,i=.09){let a=n-1;r.b=-1,r.fadeB=1,r.fadeA=1;for(let n=0;n<t.length;n++){let o=t[n],s=o*(1-i),c=o*(1+i);if(e>=c)return r.a=Math.min(n,a),r;if(e>s){let t=Math.min(n,a),i=Math.min(n+1,a);if(r.a=t,t!==i){let t=(e-s)/(c-s);r.fadeA=t,r.b=i,r.fadeB=-t}return r}}return r.a=Math.min(t.length,a),r}function _a(e,t,n,r,i,a){for(let o=0;o<6;o++){let s=t+o*4;if(e[s]*n+e[s+1]*r+e[s+2]*i+e[s+3]<-a)return!1}return!0}function va(e,t,n,r,i,a,o,s){for(let c=0;c<6;c++){let l=t+c*4,u=e[l],d=e[l+1],f=e[l+2];if(u*(u>=0?a:n)+d*(d>=0?o:r)+f*(f>=0?s:i)+e[l+3]<0)return!1}return!0}function ya(e,t,n,r,i,a,o){let s=i[a]-e,c=i[a+1]-t,l=i[a+2]-n,u=-(s*o[0]+c*o[1]+l*o[2]);u<0&&(u=0);let d=s+o[0]*u,f=c+o[1]*u,p=l+o[2]*u,m=i[a+3]+r;return d*d+f*f+p*p<=m*m}function ba(e,t,n,r,i=1.25){return(e<=t?1:(t/e)**+i)*(e<=n?1:e>=r?0:1-(e-n)/(r-n))}var xa=5,Sa=4,Ca=Sa+8,wa=16,Ta=32,Ea=class{stats={instances:0,shadowInstances:0,triangles:0,shadowTriangles:0,drawCalls:0};device;infos;vb;ib;baseVertex=[];baseIndex=[];instBuf;instData;cap;bgl;bg;pipeSolid;pipeFoliage;pipeSolidShadow;pipeFoliageShadow;n=0;px=new Float32Array;py=new Float32Array;pz=new Float32Array;scale=new Float32Array;cosY=new Float32Array;sinY=new Float32Array;tint=new Float32Array;meshOf=new Uint16Array;cells=[];mask=new Uint8Array;keep=new Float32Array;scaleK=new Float32Array;lodA=new Int8Array;lodB=new Int8Array;fadeA=new Float32Array;segCount;segOffset;pick={a:0,fadeA:1,b:-1,fadeB:1};drawTris;constructor(e,t,n){let r=this.device=e.device;this.infos=n;let i=0,a=0;for(let e of n)this.baseVertex.push(i/36),this.baseIndex.push(a),i+=e.mesh.vertices.byteLength,a+=e.mesh.indices.length;this.vb=r.createBuffer({label:`veg-static-vb`,size:Math.max(i,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.ib=r.createBuffer({label:`veg-static-ib`,size:Math.max(a*4,4),usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),n.forEach((e,t)=>{r.queue.writeBuffer(this.vb,this.baseVertex[t]*36,e.mesh.vertices),r.queue.writeBuffer(this.ib,this.baseIndex[t]*4,e.mesh.indices)}),this.cap=4096,this.instData=new Float32Array(this.cap*wa),this.instBuf=r.createBuffer({label:`veg-static-instances`,size:this.cap*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.bgl=r.createBindGroupLayout({label:`veg-static`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),this.makeBindGroup(),this.segCount=new Uint32Array(xa*n.length*Ca),this.segOffset=new Uint32Array(xa*n.length*Ca),this.drawTris=new Float64Array(2);let o=r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,this.bgl]}),s=[{arrayStride:36,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`snorm8x4`},{shaderLocation:3,offset:28,format:`unorm8x4`},{shaderLocation:4,offset:32,format:`unorm8x4`}]}],c=r.createShaderModule({label:`veg-static-gbuffer`,code:da}),l=r.createShaderModule({label:`veg-static-shadow`,code:fa}),u=e.formats.gbuffer.map(e=>({format:e})),d=(t,n,i)=>r.createRenderPipeline({label:`veg-${t}`,layout:o,vertex:{module:c,entryPoint:t,buffers:s},fragment:{module:c,entryPoint:n,targets:u},primitive:{cullMode:i},depthStencil:{format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`}}),f=(t,n,i,a)=>r.createRenderPipeline({label:`veg-${t}-shadow`,layout:o,vertex:{module:l,entryPoint:t,buffers:s},primitive:{cullMode:n},depthStencil:{format:e.formats.shadow,depthWriteEnabled:!0,depthCompare:`less`,depthBias:i,depthBiasSlopeScale:a}});this.pipeSolid=d(`vsSolid`,`fsSolid`,`back`),this.pipeFoliage=d(`vsFoliage`,`fsFoliage`,`none`),this.pipeSolidShadow=f(`vsSolid`,`back`,1,2),this.pipeFoliageShadow=f(`vsFoliage`,`none`,2,2.5)}makeBindGroup(){this.bg=this.device.createBindGroup({layout:this.bgl,entries:[{binding:0,resource:{buffer:this.instBuf}}]})}setInstances(e,t,n,r,i,a){let o=Math.ceil(a/Ta),s=a*.5,c=new Int32Array(e),l=new Uint32Array(e),u=new Int32Array(o*o+1);for(let n=0;n<e;n++){let e=Math.min(o-1,Math.max(0,Math.floor((t[n*4]+s)/Ta))),r=Math.min(o-1,Math.max(0,Math.floor((t[n*4+2]+s)/Ta)));c[n]=r*o+e,u[c[n]+1]++}for(let e=0;e<o*o;e++)u[e+1]+=u[e];let d=u.slice();for(let t=0;t<e;t++)l[d[c[t]]++]=t;this.n=e,this.px=new Float32Array(e),this.py=new Float32Array(e),this.pz=new Float32Array(e),this.scale=new Float32Array(e),this.cosY=new Float32Array(e),this.sinY=new Float32Array(e),this.tint=new Float32Array(e*4),this.meshOf=new Uint16Array(e),this.mask=new Uint8Array(e),this.keep=new Float32Array(e),this.scaleK=new Float32Array(e),this.lodA=new Int8Array(e),this.lodB=new Int8Array(e),this.fadeA=new Float32Array(e);for(let a=0;a<e;a++){let e=l[a];this.px[a]=t[e*4],this.py[a]=t[e*4+1],this.pz[a]=t[e*4+2],this.scale[a]=t[e*4+3],this.cosY[a]=Math.cos(n[e]),this.sinY[a]=Math.sin(n[e]),this.tint.set(r.subarray(e*4,e*4+4),a*4),this.meshOf[a]=i[e]}this.cells=[];for(let e=0;e<o*o;e++){let t=u[e],n=u[e+1];if(n===t)continue;let r=1e9,i=1e9,a=1e9,o=-1e9,s=-1e9,c=-1e9;for(let e=t;e<n;e++){let t=this.infos[this.meshOf[e]].mesh,n=this.scale[e],l=t.radius*n,u=this.py[e]+t.centerY*n;r=Math.min(r,this.px[e]-l),o=Math.max(o,this.px[e]+l),i=Math.min(i,u-l),s=Math.max(s,u+l),a=Math.min(a,this.pz[e]-l),c=Math.max(c,this.pz[e]+l)}this.cells.push({start:t,end:n,x0:r,y0:i,z0:a,x1:o,y1:s,z1:c})}}prepare(e){let t=this.infos,n=t.length,r=this.segCount,i=this.segOffset;r.fill(0);let a=e.eye,o=e.planes,s=this.pick,c=this.mask,l=this.stats;l.instances=0,l.shadowInstances=0,l.triangles=0,l.shadowTriangles=0,l.drawCalls=0;let u=[1,.6,.34,.2],d=e.conversion??null,f=e.conversionGap??2.6,p=(e,t,r)=>(e*n+t)*Ca+r;for(let n of this.cells){let i=+!!va(o,0,n.x0,n.y0,n.z0,n.x1,n.y1,n.z1),m=(n.x0+n.x1)*.5,h=(n.y0+n.y1)*.5,g=(n.z0+n.z1)*.5,_=Math.hypot(n.x1-n.x0,n.y1-n.y0,n.z1-n.z0)*.5;for(let t=0;t<e.cascadeCount;t++)ya(m,h,g,_,e.cascadeSpheres,t*4,e.toLight)&&(i|=2<<t);if(i===0)for(let e=n.start;e<n.end;e++)c[e]=0;else for(let m=n.start;m<n.end;m++){let n=t[this.meshOf[m]],h=n.mesh,g=this.scale[m],_=this.px[m],v=this.py[m]+h.centerY*g,y=this.pz[m],b=h.radius*g,x=Math.hypot(_-a[0],v-a[1],y-a[2]),S=pa(h.height*g,x,e.pxPerRad),C=0;if(S>=n.minPx&&(i&1&&_a(o,0,_,v,y,b)&&(C=1),n.shadows&&S>=5))for(let t=0;t<e.cascadeCount;t++)i&2<<t&&ya(_,v,y,b,e.cascadeSpheres,t*4,e.toLight)&&(C|=2<<t);if(c[m]=C,C===0)continue;let w=(S-n.minPx)/(n.minPx*1.5),T=w>=1?1:w*w*(3-2*w);if(n.dieback&&d){let e=Math.min(d.res-1,Math.max(0,Math.floor((_+d.size*.5)/d.cell))),t=Math.min(d.res-1,Math.max(0,Math.floor((y+d.size*.5)/d.cell))),n=d.margin[(t*d.res+e)*2],r=d.margin[(t*d.res+e)*2+1],i=Math.max(n-Math.max(0,r+f),r-Math.max(0,n+f));if(i>-2.4){let e=i>=-.6?0:(-.6-i)/1.8;if((T*=e*e*(3-2*e))<=.01){c[m]=0;continue}}}this.scaleK[m]=T;let E=this.meshOf[m];h.solid.length&&(ga(S,n.thresholds,h.solid.length,s),this.lodA[m]=s.a,this.lodB[m]=s.b,this.fadeA[m]=s.fadeA);let D=h.foliage?ma(pa(h.foliage.leafSpan*g,x,e.pxPerRad),S):0;this.keep[m]=D,C&1&&(l.instances++,h.solid.length&&(r[p(0,E,s.a)]++,s.b>=0&&r[p(0,E,s.b)]++),h.foliage&&r[p(0,E,Sa+ha(D))]++);for(let t=0;t<e.cascadeCount;t++)C&2<<t&&(l.shadowInstances++,h.solid.length&&r[p(t+1,E,Math.min(h.solid.length-1,Math.max(s.a,s.b)+ +(t>=2)))]++,h.foliage&&r[p(t+1,E,Sa+ha(Math.max(D*u[t],.004)))]++)}}let m=0;for(let e=0;e<r.length;e++)i[e]=m,m+=r[e],r[e]=0;if(m>this.cap){for(;this.cap<m;)this.cap*=2;this.instData=new Float32Array(this.cap*wa),this.instBuf.destroy(),this.instBuf=this.device.createBuffer({label:`veg-static-instances`,size:this.cap*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.makeBindGroup()}let h=this.instData,g=(n,a,o,s)=>{let c=t[this.meshOf[a]],l=(i[n]+r[n]++)*wa,u=this.scale[a]*this.scaleK[a];h[l]=this.px[a],h[l+1]=this.py[a],h[l+2]=this.pz[a],h[l+3]=u,h[l+4]=this.cosY[a],h[l+5]=this.sinY[a],h[l+6]=o,h[l+7]=s,h[l+8]=this.tint[a*4],h[l+9]=this.tint[a*4+1],h[l+10]=this.tint[a*4+2],h[l+11]=this.tint[a*4+3],h[l+12]=c.mesh.height*u,h[l+13]=c.mesh.solidKind,h[l+14]=e.wetness,h[l+15]=0};for(let n=0;n<this.n;n++){let r=c[n];if(r===0)continue;let i=this.meshOf[n],a=t[i].mesh,o=this.keep[n];r&1&&(a.solid.length&&(g(p(0,i,this.lodA[n]),n,1,this.fadeA[n]),this.lodB[n]>=0&&g(p(0,i,this.lodB[n]),n,1,-this.fadeA[n])),a.foliage&&g(p(0,i,Sa+ha(o)),n,o,1));for(let t=0;t<e.cascadeCount;t++)if(r&2<<t&&(a.solid.length&&g(p(t+1,i,Math.min(a.solid.length-1,Math.max(this.lodA[n],this.lodB[n])+ +(t>=2))),n,1,1),a.foliage)){let e=Math.max(o*u[t],.004);g(p(t+1,i,Sa+ha(e)),n,e,1)}}m>0&&this.device.queue.writeBuffer(this.instBuf,0,h,0,m*wa)}draw(e,t,n,r){let i=this.infos.length,a=r>0,o=this.stats;e.setBindGroup(0,t),e.setBindGroup(1,n),e.setBindGroup(2,this.bg),e.setVertexBuffer(0,this.vb),e.setIndexBuffer(this.ib,`uint32`);let s=0;for(let t=0;t<2;t++){let n=!1;for(let c=0;c<i;c++){let l=this.infos[c].mesh,u=t===0?0:Sa,d=t===0?Sa:Ca;for(let f=u;f<d;f++){let u=(r*i+c)*Ca+f,d=this.segCount[u],p,m;if(d!==0){if(t===0){let e=l.solid[f];if(!e)continue;p=e.first,m=e.count}else p=l.foliage.first,m=l.foliage.prefix[f-Sa];m!==0&&(n||=(e.setPipeline(t===0?a?this.pipeSolidShadow:this.pipeSolid:a?this.pipeFoliageShadow:this.pipeFoliage),!0),e.drawIndexed(m,d,this.baseIndex[c]+p,this.baseVertex[c],this.segOffset[u]),s+=m/3*d,o.drawCalls++)}}}}a?o.shadowTriangles+=s:o.triangles+=s}dispose(){this.vb.destroy(),this.ib.destroy(),this.instBuf.destroy()}},eo=[6,3,1,0],to=e=>Number.isInteger(e)?e.toFixed(1):String(e),no=e=>`vec3f(${e.map(to).join(`, `)})`,ro=`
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
`,io=`
${v}
${y}
${ca(0)}
${la}
${ro}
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

const FLOWER0 = ${no(wn.flowers[0])};
const FLOWER1 = ${no(wn.flowers[1])};
const FLOWER2 = ${no(wn.flowers[2])};
const CONV_GAP = ${to(cn)};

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
`,ao=`
${_(0)}
${v}
${y}
${ca(1)}
${ro}
@group(2) @binding(0) var<storage, read> blades: array<Blade>;
${C}
${b}

/** Turn a packed G-buffer fragment into ground cover.
 *  world = the fragment's world position, height = its height above the ground plane it grows from, measured along
 *  groundNormal (dot(world - root, groundNormal); 0 or less = lying on the ground). */
fn packGroundCover(g: GBufferOut, world: vec3f, height: f32, groundNormal: vec3f) -> GBufferOut {
  var o = g;
  let toP = world - frame.cameraPos.xyz;
  let camFwd = -vec3f(frame.view[0][2], frame.view[1][2], frame.view[2][2]);
  let z = dot(toP, camFwd);
  // Distance along the view ray from the fragment to the ground plane. Rays that skim the ground are held to a
  // slope of 1 in 8, so cover seen edge-on is not painted with decals lying metres behind it.
  let dir = toP / max(length(toP), 1e-5);
  let t = max(height, 0.0) / max(-dot(dir, groundNormal), 0.125);
  let q = clamp(z / max(z + t * dot(dir, camFwd), 1e-5), 0.0, 1.0);
  // 16 bits of (fragment view depth / ground view depth) in the two channels only hair uses otherwise.
  let v = q * 65535.0;
  let hi = floor(v / 256.0);
  o.material = vec4f((f32(MAT_FOLIAGE) + 0.25) / 255.0, g.material.g, hi / 255.0, floor(v - hi * 256.0) / 255.0);
  return o;
}

fn unpackCol(u: u32) -> vec4f {
  let q = vec4f(f32(u & 255u), f32((u >> 8u) & 255u), f32((u >> 16u) & 255u), f32(u >> 24u)) / 255.0;
  return vec4f(q.rgb * q.rgb * 2.0, q.a);
}
`,oo=`
${ao}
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
  @location(9) lift: f32,                 // height above the ground plane the blade grows from, metres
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
  o.lift = dot(world - bl.pos, o.ground.xyz);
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
  return packGroundCover(g, i.world, i.lift, gN);
}
`,so=`
${ao}
struct V2F {
  @builtin(position) pos: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) colour: vec4f,             // rgb, a = AO
  @location(3) curClip: vec4f,
  @location(4) prevClip: vec4f,
  @location(5) trans: f32,
  @location(6) ground: vec4f,             // xyz = ground normal, w = height above the ground plane, metres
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
  o.ground = vec4f(gN, dot(p - bl.pos, gN));
  return o;
}
@fragment fn fs(i: V2F) -> GBufferOut {
  let g = packGBuffer(saturate(i.colour.rgb), normalize(i.normal), 0.6, 0.0, vec3f(0.0), i.colour.a, MAT_CLOTH, i.trans, i.curClip, i.prevClip);
  return packGroundCover(g, i.world, i.ground.w, normalize(i.ground.xyz));
}
`,co=e=>e<0?0:e>1?1:e;function lo(e,t=.25){let n=e.masks,r=n.res,i=e.size,a=new Uint8Array(r*r*4),o=new Uint8Array(r*r*4),s={density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0};for(let t=0;t<r;t++)for(let c=0;c<r;c++){let l=t*r+c;er(e,(c/(r-1)-.5)*i,(t/(r-1)-.5)*i,s);let u=n.wet[l]/255,d=n.rock[l]/255,f=n.scree[l]/255,p=s.density*(1-co((u-.45)/.3))*(1-co((d-.25)/.35))*(1-.7*co((f-.3)/.5));p=co(p),a[l*4]=Math.round(p*255),a[l*4+1]=Math.round(co(s.height/.5)*255),a[l*4+2]=Math.round(co(s.flowers)*255),a[l*4+3]=n.flowerHue[l];for(let e=0;e<3;e++)o[l*4+e]=Math.round(co(Math.sqrt(s.tint[e]/.25))*255);o[l*4+3]=n.dry[l]}let c=Math.round(i/t),l=new Uint8Array(c*c*2),u=new Float32Array(c*c*2),d=e.vegetation;for(let e=0;e<d.count;e++){let n=d.species[e];if(n!==vn.GrassClump&&n!==vn.FlowerDrift)continue;let r=n===vn.GrassClump?0:1,a=d.positions[e*3],o=d.positions[e*3+2],s=d.scales[e],l=r===0?.42*s+.12:1.5*s+.4,f=(a/i+.5)*c-.5,p=(o/i+.5)*c-.5,m=l/t,h=Math.max(0,Math.floor(f-m)),g=Math.min(c-1,Math.ceil(f+m)),_=Math.max(0,Math.floor(p-m)),v=Math.min(c-1,Math.ceil(p+m));for(let e=_;e<=v;e++)for(let t=h;t<=g;t++){let n=Math.hypot(t-f,e-p)/m;if(n>=1)continue;let i=(1-n*n)*(1-n*n),a=(e*c+t)*2+r;u[a]=r===0?Math.max(u[a],i):Math.min(1,u[a]+i*.7)}}for(let e=0;e<u.length;e++)l[e]=Math.round(co(u[e])*255);return{res:r,a,b:o,fineRes:c,c:l}}function uo(e,n,r){let i=e.size,a=Math.ceil(i/r),o=n.res,s=new Float32Array(a*a),c=new Float32Array(a*a),l=new Float32Array(a*a);for(let u=0;u<a;u++)for(let d=0;d<a;d++){let f=-i/2+d*r,p=-i/2+u*r,m=Math.max(0,Math.floor((f/i+.5)*(o-1))-1),h=Math.min(o-1,Math.ceil(((f+r)/i+.5)*(o-1))+1),g=Math.max(0,Math.floor((p/i+.5)*(o-1))-1),_=Math.min(o-1,Math.ceil(((p+r)/i+.5)*(o-1))+1),v=0;for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let r=n.a[(e*o+t)*4];r>v&&(v=r)}let y=1/0,b=-1/0;for(let n=0;n<=6;n++)for(let i=0;i<=6;i++){let a=t(e.height,f+i/6*r,p+n/6*r);a<y&&(y=a),a>b&&(b=a)}let x=u*a+d,S=co((v/255-.1)/.45);s[x]=S<=0?0:Math.min(1,S*S*(3-2*S)+.25),c[x]=y-.3,l[x]=b+1.2}return{n:a,tile:r,maxDensity:s,minY:c,maxY:l}}var fo={fullDistance:10,fadeStart:105,fadeEnd:150,density:1,flowers:1,capacity:[262144,524288,786432,131072]},po=24576,mo=256,ho=class{stats={tiles:0,chunks:0,candidates:0,computeMs:0,capacity:0};opts;device;world;conversion;tiles;tileSeed;cullBuf;cullData=new ArrayBuffer(160);chunkBuf;chunkData=new ArrayBuffer(po*16);bladeBuf;argsBuf;argsInit=new Uint32Array(16);convTex;ownerTex;srcBuf;textures=[];computeBG;computePipe;finalizePipe;bladeBGs=[];pipes=[];base=[];chunkCount=0;lastTick=-1;uploadedAll=!1;srcF32=new Float32Array(mo*8);querySet=null;resolveBuf=null;readBuf=null;readPending=!1;constructor(e,t,n,r,i,a={}){let o=this.device=e.device;this.world=r,this.conversion=i,this.opts={...fo,...a};let s=lo(r);this.tiles=uo(r,s,6);let c=this.tiles.n;this.tileSeed=new Uint32Array(c*c);for(let e=0;e<c;e++)for(let t=0;t<c;t++)this.tileSeed[e*c+t]=ft(r.seed^27221,t,e);let l=(e,t,n,r,i,a)=>{let s=o.createTexture({label:e,format:t,size:[n,r],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return o.queue.writeTexture({texture:s},i,{bytesPerRow:n*a,rowsPerImage:r},[n,r]),this.textures.push(s),s},u=r.height,d=l(`veg-height`,`r32float`,u.res,u.res,u.heights,4),f=l(`veg-field-a`,`rgba8unorm`,s.res,s.res,s.a,4),p=l(`veg-field-b`,`rgba8unorm`,s.res,s.res,s.b,4),m=l(`veg-field-c`,`rg8unorm`,s.fineRes,s.fineRes,s.c,2),h=i?i.res:1;this.convTex=o.createTexture({label:`veg-conv`,format:`rg32float`,size:[h,h],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this.ownerTex=o.createTexture({label:`veg-conv-owner`,format:`rgba8uint`,size:[h,h],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this.textures.push(this.convTex,this.ownerTex),this.srcBuf=o.createBuffer({label:`veg-conv-sources`,size:mo*8*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let g=this.opts.capacity,_=0;for(let e=0;e<4;e++)this.base.push(_),_+=g[e];this.stats.capacity=_,this.bladeBuf=o.createBuffer({label:`veg-blades`,size:_*48,usage:GPUBufferUsage.STORAGE}),this.argsBuf=o.createBuffer({label:`veg-grass-args`,size:64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});for(let e=0;e<4;e++)this.argsInit[e*4]=e===3?66:eo[e]*2+1;this.cullBuf=o.createBuffer({label:`veg-grass-cull`,size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.chunkBuf=o.createBuffer({label:`veg-grass-chunks`,size:po*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let v=GPUShaderStage.COMPUTE,y=o.createBindGroupLayout({label:`veg-grass-compute`,entries:[{binding:0,visibility:v,buffer:{type:`uniform`}},{binding:1,visibility:v,buffer:{type:`uniform`}},{binding:2,visibility:v,buffer:{type:`read-only-storage`}},{binding:3,visibility:v,buffer:{type:`storage`}},{binding:4,visibility:v,buffer:{type:`storage`}},{binding:5,visibility:v,texture:{sampleType:`unfilterable-float`}},{binding:6,visibility:v,texture:{sampleType:`float`}},{binding:7,visibility:v,texture:{sampleType:`float`}},{binding:8,visibility:v,texture:{sampleType:`float`}},{binding:9,visibility:v,sampler:{type:`filtering`}},{binding:10,visibility:v,texture:{sampleType:`unfilterable-float`}},{binding:11,visibility:v,texture:{sampleType:`uint`}},{binding:12,visibility:v,buffer:{type:`read-only-storage`}}]}),b=o.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`});this.computeBG=o.createBindGroup({layout:y,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:{buffer:this.cullBuf}},{binding:2,resource:{buffer:this.chunkBuf}},{binding:3,resource:{buffer:this.bladeBuf}},{binding:4,resource:{buffer:this.argsBuf}},{binding:5,resource:d.createView()},{binding:6,resource:f.createView()},{binding:7,resource:p.createView()},{binding:8,resource:m.createView()},{binding:9,resource:b},{binding:10,resource:this.convTex.createView()},{binding:11,resource:this.ownerTex.createView()},{binding:12,resource:{buffer:this.srcBuf}}]});let x=o.createShaderModule({label:`veg-grass-compute`,code:io}),S=o.createPipelineLayout({bindGroupLayouts:[y]});this.computePipe=o.createComputePipeline({label:`veg-grass-compute`,layout:S,compute:{module:x,entryPoint:`main`}}),this.finalizePipe=o.createComputePipeline({label:`veg-grass-finalize`,layout:S,compute:{module:x,entryPoint:`finalize`}});let C=o.createBindGroupLayout({label:`veg-blades`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:`read-only-storage`}}]});for(let e=0;e<4;e++)this.bladeBGs.push(o.createBindGroup({layout:C,entries:[{binding:0,resource:{buffer:this.bladeBuf,offset:this.base[e]*48,size:g[e]*48}}]}));let w=o.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,t,C]}),T=e.formats.gbuffer.map(e=>({format:e})),E=o.createShaderModule({label:`veg-grass`,code:oo}),D=o.createShaderModule({label:`veg-flowers`,code:so}),O={format:e.formats.depth,depthWriteEnabled:!0,depthCompare:`greater`};for(let e=0;e<3;e++)this.pipes.push(o.createRenderPipeline({label:`veg-grass-${e}`,layout:w,vertex:{module:E,entryPoint:`vs`,constants:{SEGMENTS:eo[e]}},fragment:{module:E,entryPoint:`fs`,targets:T},primitive:{topology:`triangle-strip`,cullMode:`none`},depthStencil:O}));this.pipes.push(o.createRenderPipeline({label:`veg-flowers`,layout:w,vertex:{module:D,entryPoint:`vs`},fragment:{module:D,entryPoint:`fs`,targets:T},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:O})),o.features.has(`timestamp-query`)&&(this.querySet=o.createQuerySet({type:`timestamp`,count:2}),this.resolveBuf=o.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.readBuf=o.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}get conversionInfo(){let e=this.conversion;return e?[e.res,e.cell,e.tick,1]:[1,1,0,0]}get fieldInfo(){return[this.world.height.res,this.world.masks.res,0,0]}setConversion(e){this.conversion=e,this.uploadedAll=!1,this.lastTick=-1}uploadConversion(){let e=this.conversion;if(!e||e.tick===this.lastTick&&this.uploadedAll)return;let t=this.device.queue,n=e.res,r=n,i=-1;if(!this.uploadedAll)r=0,i=n-1,this.uploadedAll=!0;else{let t=e.sources,a=Math.min(mo,Math.floor(t.length/8));for(let n=0;n<a;n++){let a=n*8,o=t[a+5];if(o!==ln.Growing&&o!==ln.Receding&&!(t[a+7]>=this.lastTick)&&(o!==ln.Free||this.srcF32[a+5]===ln.Free))continue;let s=(o===ln.Free?this.srcF32[a+2]:t[a+2])+8+3,c=o===ln.Free?this.srcF32[a+1]:t[a+1];r=Math.min(r,Math.floor((c-s+e.size*.5)/e.cell)),i=Math.max(i,Math.ceil((c+s+e.size*.5)/e.cell))}r=Math.max(0,r),i=Math.min(n-1,i)}if(i>=r){let a=i-r+1;t.writeTexture({texture:this.convTex,origin:[0,r]},e.margin,{offset:r*n*8,bytesPerRow:n*8,rowsPerImage:a},[n,a]),t.writeTexture({texture:this.ownerTex,origin:[0,r]},e.owner,{offset:r*n*4,bytesPerRow:n*4,rowsPerImage:a},[n,a])}this.srcF32.fill(0),this.srcF32.set(e.sources.subarray(0,Math.min(e.sources.length,this.srcF32.length))),t.writeBuffer(this.srcBuf,0,this.srcF32),this.lastTick=e.tick}prepare(e,t,n,r){let i=this.opts,a=this.tiles,o=a.n,s=this.world.size*.5,c=this.device.queue;this.uploadConversion();let l=r/2687,u=i.fullDistance*l,d=i.fadeStart*Math.max(l,.6),f=i.fadeEnd*Math.max(l,.6),p=new DataView(this.chunkData),m=32768,h=0,g=0,_=Math.max(0,Math.floor((t[0]-f+s)/6)),v=Math.min(o-1,Math.floor((t[0]+f+s)/6)),y=Math.max(0,Math.floor((t[2]-f+s)/6)),b=Math.min(o-1,Math.floor((t[2]+f+s)/6));for(let e=y;e<=b&&h<po;e++)for(let r=_;r<=v;r++){let c=e*o+r,l=a.maxDensity[c];if(l<=0)continue;let _=-s+r*6,v=-s+e*6,y=_+6,b=v+6,x=t[0]<_?_-t[0]:t[0]>y?t[0]-y:0,S=t[2]<v?v-t[2]:t[2]>b?t[2]-b:0,C=t[1]<a.minY[c]?a.minY[c]-t[1]:t[1]>a.maxY[c]?t[1]-a.maxY[c]:0,w=Math.hypot(x,C,S);if(w>=f||!va(n,0,_-.7,a.minY[c],v-.7,y+.7,a.maxY[c],b+.7))continue;let T=Math.min(1,ba(w,u,d,f)*i.density),E=Math.min(128,Math.ceil(T*l*m/256));if(!(E<=0)){g++;for(let e=0;e<E&&h<po;e++,h++){let t=h*16;p.setFloat32(t,_,!0),p.setFloat32(t+4,v,!0),p.setUint32(t+8,e*256,!0),p.setUint32(t+12,this.tileSeed[c],!0)}}}this.chunkCount=h,this.stats.tiles=g,this.stats.chunks=h,this.stats.candidates=h*256,h>0&&c.writeBuffer(this.chunkBuf,0,this.chunkData,0,h*16);let x=new DataView(this.cullData);for(let e=0;e<24;e++)x.setFloat32(e*4,n[e],!0);for(let e=0;e<4;e++)x.setUint32(96+e*4,this.base[e],!0),x.setUint32(112+e*4,i.capacity[e],!0);x.setFloat32(128,7.5*l,!0),x.setFloat32(132,30*l,!0),x.setFloat32(136,i.density,!0),x.setFloat32(140,i.flowers,!0),x.setFloat32(144,6,!0),x.setFloat32(148,m,!0),x.setFloat32(152,.62,!0),x.setFloat32(156,0,!0),c.writeBuffer(this.cullBuf,0,this.cullData),c.writeBuffer(this.argsBuf,0,this.argsInit),this.grassU[0]=u,this.grassU[1]=d,this.grassU[2]=f,this.grassU[3]=i.density;let S=this.querySet&&!this.readPending,C=e.beginComputePass(S?{timestampWrites:{querySet:this.querySet,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}:void 0);C.setBindGroup(0,this.computeBG),h>0&&(C.setPipeline(this.computePipe),C.dispatchWorkgroups(h)),C.setPipeline(this.finalizePipe),C.dispatchWorkgroups(1),C.end(),S&&(e.resolveQuerySet(this.querySet,0,2,this.resolveBuf,0),e.copyBufferToBuffer(this.resolveBuf,0,this.readBuf,0,16)),this.timedThisFrame=!!S}grassU=new Float32Array(4);timedThisFrame=!1;distances(e){let t=this.opts,n=e/2687;return[t.fullDistance*n,t.fadeStart*Math.max(n,.6),t.fadeEnd*Math.max(n,.6),t.density]}afterSubmit(){if(!this.timedThisFrame||!this.readBuf)return;this.readPending=!0;let e=this.readBuf;e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigInt64Array(e.getMappedRange()),n=Number(t[1]-t[0])/1e6;n>=0&&n<100&&(this.stats.computeMs=this.stats.computeMs===0?n:this.stats.computeMs*.9+n*.1),e.unmap(),this.readPending=!1}).catch(()=>{this.readPending=!1})}draw(e,t,n){if(this.chunkCount!==0){e.setBindGroup(0,t),e.setBindGroup(1,n);for(let t=0;t<4;t++)e.setPipeline(this.pipes[t]),e.setBindGroup(2,this.bladeBGs[t]),e.drawIndirect(this.argsBuf,t*16)}}dispose(){for(let e of this.textures)e.destroy();this.bladeBuf.destroy(),this.argsBuf.destroy(),this.cullBuf.destroy(),this.chunkBuf.destroy(),this.srcBuf.destroy(),this.querySet?.destroy(),this.resolveBuf?.destroy(),this.readBuf?.destroy()}},go=[null,null,null,null,`boulder`,`outcrop`,`slab`,`spire`,`stone`];function _o(e,t=4){let n=[],r=[],i=[],a=Math.max(1,t);for(let t=0;t<9;t++){r.push(n.length);let o=t===ra.Stone?Math.max(3,a):t===ra.Boulder?a+1:a;for(let r=0;r<o;r++){let i=mt((e^32485)+t*7919+r*104729),a=`f${t}v${r}`,s,c,l=3,u=!0,d=!1;t===ra.Maple?(s=ea(i,a,r/Math.max(1,o-1)),c=[420,130]):t===ra.Pine?(s=ta(i,a),c=[520,150]):t===ra.Shrub?(s=na(i,a,0,r/Math.max(1,o-1)),c=[170],d=!0):t===ra.Blossom?(s=na(i,a,.55+.35*i.float(),.5),c=[170],d=!0):(s=pi(go[t],i,a),t===ra.Stone?(c=[42],l=3.5,u=!1,d=!0):(c=[150,50],l=2.5)),n.push({mesh:s,thresholds:c,minPx:l,shadows:u,dieback:d})}i.push(o)}return{infos:n,first:r,count:i}}function vo(e,t,n,r={}){let i=performance.now(),a=e.device,s=a.createBindGroupLayout({label:`veg-uniforms`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]}),c=a.createBuffer({label:`veg-uniforms`,size:608,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=a.createBindGroup({layout:s,entries:[{binding:0,resource:{buffer:c}}]}),u=new Float32Array(152),d=_o(t.seed,r.variants??4),f=new Ea(e,s,d.infos),p=sa(t,{extras:r.extras??1}),m=new Uint16Array(p.count);for(let e=0;e<p.count;e++)m[e]=d.first[p.family[e]]+p.variant[e]%d.count[p.family[e]];f.setInstances(p.count,p.posScale,p.yaw,p.tint,m,t.size);let h=0;for(let e of d.infos)h+=e.mesh.indices.length/3;let g=new ho(e,s,c,t,n,r.grass),_=r.grassEnabled??!0,v=r.staticsEnabled??!0,y={staticInstances:p.count,staticVisible:0,staticShadowCasters:0,staticTriangles:0,staticShadowTriangles:0,staticDrawCalls:0,grassTiles:0,grassCandidates:0,grassComputeMs:0,cpuMs:0,buildMs:performance.now()-i,catalogueTriangles:h},b=new Float32Array(16),x=new Float32Array(16),S=new Float32Array(16),C=new Float32Array(24),w=new Float32Array(16),T=new Float32Array(3),E={x:.8,z:.6,strength:1,speed:5.5},D=-1,O=0,k=0,A=!1;return{hooks:{get groundCover(){return _},prepare(e){if(!v||!A)return;let t=e.cascades,r=Math.min(t.count,4);for(let e=0;e<r;e++)w[e*4]=t.spheres[e*4],w[e*4+1]=t.spheres[e*4+1],w[e*4+2]=t.spheres[e*4+2],w[e*4+3]=t.spheres[e*4+3]*1.03+.5;f.prepare({eye:T,planes:C,pxPerRad:O,cascadeSpheres:w,cascadeCount:r,toLight:t.toLight,wetness:k,conversion:n,conversionGap:cn});let i=f.stats;y.staticVisible=i.instances,y.staticShadowCasters=i.shadowInstances},gbuffer(e,t){v&&(f.draw(e,t.frameBindGroup,l,0),y.staticTriangles=f.stats.triangles,y.staticShadowTriangles=f.stats.shadowTriangles,y.staticDrawCalls=f.stats.drawCalls),_&&g.draw(e,t.frameBindGroup,l)},shadow(e,t,n){v&&f.draw(e,t.frameBindGroup,l,n+1)}},update:function(n){let r=performance.now(),i=n.camera,s=e.canvas.width,l=e.canvas.height,d=s/l;o.lookAt(b,i.eye,i.target,i.up??[0,1,0]),o.perspectiveReverseZ(x,i.fovY,d,i.near),o.mul(S,x,b),ae(C,S);let f=l/(2*Math.tan(i.fovY*.5));if(T[0]=i.eye[0],T[1]=i.eye[1],T[2]=i.eye[2],O=f,k=n.wetness??0,A=!0,n.wind){let e=Math.hypot(n.wind.direction[0],n.wind.direction[1])||1;E.x=n.wind.direction[0]/e,E.z=n.wind.direction[1]/e,E.strength=n.wind.strength,E.speed=n.wind.gustSpeed??5.5}let p=n.time,m=D<0||Math.abs(p-D)>.25?p:D;D=p;let h=Math.min(32,n.flatteners?n.flattenerCount??Math.floor(n.flatteners.length/4):0),v=g.distances(f),w=g.conversionInfo,j=g.fieldInfo;u[0]=E.x,u[1]=E.z,u[2]=E.strength,u[3]=E.speed,u[4]=p,u[5]=m,u[6]=t.size,u[7]=h,u[8]=v[0],u[9]=v[1],u[10]=v[2],u[11]=v[3],u[12]=w[0],u[13]=w[1],u[14]=w[2],u[15]=w[3],u[16]=i.eye[0],u[17]=i.eye[1],u[18]=i.eye[2],u[19]=f,u[20]=j[0],u[21]=j[1],u[22]=j[2],u[23]=j[3];for(let e=0;e<h*4;e++)u[24+e]=n.flatteners[e];if(a.queue.writeBuffer(c,0,u),_){let e=a.createCommandEncoder({label:`veg-grass`});g.prepare(e,i.eye,C,f),a.queue.submit([e.finish()]),g.afterSubmit(),y.grassTiles=g.stats.tiles,y.grassCandidates=g.stats.candidates,y.grassComputeMs=g.stats.computeMs}y.cpuMs=performance.now()-r},stats:y,setEnabled(e,t){e===`grass`?_=t:v=t},setConversion(e){n=e,g.setConversion(e)},dispose(){f.dispose(),g.dispose(),c.destroy()}}}var yo=3.141592653589793,bo=6.283185307179586,xo=1.5707963267948966;function So(e){let t=Math.floor(e/bo+.5);(e-=t*bo)>xo?e=yo-e:e<-1.5707963267948966&&(e=-3.141592653589793-e);let n=e*e;return e*(1+n*(-1/6+n*(1/120+n*(-1/5040+n*(1/362880+n*(-1/39916800+n*(1/6227020800+-1/1307674368e3*n)))))))}function Co(e){return So(e+xo)}var wo=1.4142135623730951,To=4;function Eo(e,t,n){let r=Math.round(e/t);if(r<1||n.length<r*r)throw Error(`SimMap: walkable grid smaller than size / cellSize squared`);let i=r*r,a=new Uint8Array(i);for(let e=0;e<i;e++)a[e]=+!n[e];let o=new Float32Array(i),s=Math.ceil(To/t);for(let e=0;e<r;e++)for(let n=0;n<r;n++){let i=e*r+n;if(a[i]){o[i]=0;continue}let s=Math.min(n+.5,r-n-.5,e+.5,r-e-.5)*t;s>To&&(s=To),o[i]=s}for(let e=0;e<r;e++)for(let n=0;n<r;n++){if(!a[e*r+n])continue;let i=!1;for(let t=-1;t<=1&&!i;t++)for(let o=-1;o<=1;o++){let s=n+o,c=e+t;if(s>=0&&c>=0&&s<r&&c<r&&!a[c*r+s]){i=!0;break}}if(!i)continue;let c=Math.max(0,e-s),l=Math.min(r-1,e+s),u=Math.max(0,n-s),d=Math.min(r-1,n+s);for(let i=c;i<=l;i++){let s=Math.max(Math.abs(i-e)-.5,0);for(let e=u;e<=d;e++){let c=i*r+e;if(a[c])continue;let l=Math.max(Math.abs(e-n)-.5,0),u=Math.sqrt(l*l+s*s)*t;u<o[c]&&(o[c]=u)}}}return{res:r,cs:t,invCs:1/t,half:e*.5,blocked:a,clearance:o,layers:[]}}var es=.3;function ts(e,t){for(let n=0;n<e.layers.length;n++)if(e.layers[n].radius===t)return e.layers[n];let{res:n}=e,r=n*n,i=2*t+es,a=new Uint8Array(r);for(let t=0;t<r;t++)a[t]=+!e.blocked[t];if(e.cs<i){let t=new Uint8Array(r);for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[o*n+r-1]&&a[o*n+r])){o++;continue}let s=o;for(;s<n&&a[s*n+r-1]&&a[s*n+r];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[e*n+r-1]=1,t[e*n+r]=1;o=s}for(let r=1;r<n;r++)for(let o=0;o<n;){if(!(a[(r-1)*n+o]&&a[r*n+o])){o++;continue}let s=o;for(;s<n&&a[(r-1)*n+s]&&a[r*n+s];)s++;if((s-o)*e.cs<i)for(let e=o;e<s;e++)t[(r-1)*n+e]=1,t[r*n+e]=1;o=s}for(let e=0;e<r;e++)t[e]&&(a[e]=0)}let o=Eo(n*e.cs,e.cs,a),s=new Uint8Array(r),c=new Int32Array(r).fill(-1),l=new Int32Array(r),u=0;for(let e=0;e<r;e++)!o.blocked[e]&&o.clearance[e]>=t-1e-6&&(s[e]=1,c[e]=e,l[u++]=e);for(let e=0;e<u;e++){let t=l[e],r=t%n,i=(t-r)/n;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let o=r+a,s=i+e;if(o<0||s<0||o>=n||s>=n)continue;let d=s*n+o;c[d]<0&&(c[d]=c[t],l[u++]=d)}}let d={grid:o,radius:t,rCheck:t*.9,nav:s,nearest:c,fields:[],maxFields:24};return e.layers.push(d),d}function ns(e,t,n){let r=Math.floor((t+e.half)*e.invCs),i=Math.floor((n+e.half)*e.invCs),a=e.res-1;return r<0?r=0:r>a&&(r=a),i<0?i=0:i>a&&(i=a),i*e.res+r}function rs(e,t){return-e.half+(t%e.res+.5)*e.cs}function is(e,t){return-e.half+(Math.floor(t/e.res)+.5)*e.cs}function as(e,t,n,r){let i=Math.floor((t[r]+e.half)*e.invCs),a=Math.floor((n[r]+e.half)*e.invCs),o=e.res-1;return i<0?i=0:i>o&&(i=o),a<0?a=0:a>o&&(a=o),a*e.res+i}var os=new Float64Array(5);function ss(e,t,n,r,i,a){return os[0]=t,os[1]=n,os[2]=r,os[3]=i,os[4]=a,cs(e)}function cs(e){let t=os[0],n=os[1],r=os[2],i=os[3],a=os[4],o=e.invCs,s=e.half,c=e.res,l=e.blocked,u=e.clearance,d=(t+s)*o,f=(n+s)*o,p=(r+s)*o,m=(i+s)*o,h=Math.floor(d),g=Math.floor(f),_=Math.floor(p),v=Math.floor(m),y=p-d,b=m-f,x=y>0?1:-1,S=b>0?1:-1,C=y>0?y:-y,w=b>0?b:-b,T=C>1e-12?1/C:1/0,E=w>1e-12?1/w:1/0,D=C>1e-12?(x>0?h+1-d:d-h)*T:1/0,O=w>1e-12?(S>0?g+1-f:f-g)*E:1/0,k=a+.7072*e.cs,A=a*o,j=A*A,M=Math.floor(A)+1,N=y*y+b*b,P=N>1e-18?1/N:0,F=(_>h?_-h:h-_)+(v>g?v-g:g-v);for(;;){if(h<0||g<0||h>=c||g>=c)return!1;let e=g*c+h;if(l[e])return!1;if(u[e]<k)for(let e=g-M;e<=g+M;e++)for(let t=h-M;t<=h+M;t++){if(t>=0&&e>=0&&t<c&&e<c&&!l[e*c+t])continue;let n=t-d;n<0&&(n=d-t-1)<0&&(n=0);let r=e-f;if(r<0&&(r=f-e-1)<0&&(r=0),n*n+r*r<j||((n=t-p)<0&&(n=p-t-1)<0&&(n=0),(r=e-m)<0&&(r=m-e-1)<0&&(r=0),n*n+r*r<j))return!1;for(let n=0;n<4;n++){let r=t+(n&1),i=e+(n>>1),a=((r-d)*y+(i-f)*b)*P;a<0?a=0:a>1&&(a=1);let o=d+y*a-r,s=f+b*a-i;if(o*o+s*s<j)return!1}}if(F<=0)return!0;F--,D<O?(h+=x,D+=T):(g+=S,O+=E)}}function ls(e,t,n){let r=e.g[t],i=e.g[n];return r<i||r===i&&t<n}function us(e,t){let n=e.heap,r=e.heapPos,i=n[t];for(;t>0;){let a=t-1>>1,o=n[a];if(!ls(e,i,o))break;n[t]=o,r[o]=t,t=a}n[t]=i,r[i]=t}function ds(e,t){let n=e.heap,r=e.heapPos,i=e.heapSize,a=n[t];for(;;){let o=t*2+1;if(o>=i)break;o+1<i&&ls(e,n[o+1],n[o])&&o++;let s=n[o];if(!ls(e,s,a))break;n[t]=s,r[s]=t,t=o}n[t]=a,r[a]=t}var fs=[1,-1,0,0,1,-1,1,-1],ps=[0,0,1,-1,1,1,-1,-1];function ms(e,t){let n=e.grid,r=n.res,i=e.nav,a=t.g,o=t.parent,s=t.state,c=t.heap,l=c[0];t.heapSize--,t.heapSize>0&&(c[0]=c[t.heapSize],t.heapPos[c[0]]=0,ds(t,0));let u=l%r,d=(l-u)/r;if(l!==t.goalCell){let t=o[l];if(!ss(n,rs(n,l),is(n,l),rs(n,t),is(n,t),e.rCheck)){let e=1/0,t=-1;for(let n=0;n<8;n++){let o=u+fs[n],c=d+ps[n];if(o<0||c<0||o>=r||c>=r)continue;let l=c*r+o;if(s[l]!==2||n>=4&&(!i[d*r+o]||!i[c*r+u]))continue;let f=a[l]+(n<4?1:wo);f<e&&(e=f,t=l)}t>=0&&(o[l]=t,a[l]=e)}}s[l]=2,a[l]>t.frontier&&(t.frontier=a[l]);let f=o[l],p=f%r,m=(f-p)/r,h=a[f];for(let e=0;e<8;e++){let n=u+fs[e],l=d+ps[e];if(n<0||l<0||n>=r||l>=r)continue;let g=l*r+n;if(!i[g]||s[g]===2||e>=4&&(!i[d*r+n]||!i[l*r+u]))continue;let _=n-p,v=l-m,y=h+Math.sqrt(_*_+v*v);s[g]===0?(a[g]=y,o[g]=f,s[g]=1,c[t.heapSize]=g,t.heapPos[g]=t.heapSize,t.heapSize++,us(t,t.heapSize-1)):y<a[g]&&(a[g]=y,o[g]=f,us(t,t.heapPos[g]))}}function hs(e,t,n){if(t.state[n]===2)return!0;for(;t.heapSize>0&&t.state[n]!==2;)ms(e,t);if(t.state[n]!==2)return!1;let r=t.g[n]+6;for(;t.heapSize>0&&t.g[t.heap[0]]<=r;)ms(e,t);return!0}function gs(e,t,n){var r;let i=e.fields,a=-1,o=n,s;for(let e=0;e<i.length;e++){let r=i[e];if(r.goalCell===t)return r.lastUsed=n,r;r.lastUsed<o&&(o=r.lastUsed,a=e)}return i.length<e.maxFields||a<0?(s=(r=e.nav.length,{goalCell:-1,lastUsed:-1,g:new Float32Array(r),parent:new Int32Array(r),state:new Uint8Array(r),heap:new Int32Array(r),heapPos:new Int32Array(r),heapSize:0,frontier:0}),i.push(s)):(s=i[a]).state.fill(0),s.goalCell=t,s.lastUsed=n,s.heapSize=0,s.frontier=0,s.g[t]=0,s.parent[t]=t,s.state[t]=1,s.heap[0]=t,s.heapPos[t]=0,s.heapSize=1,s}var _s=48,vs=1e-5,ys=new Float64Array(_s),bs=new Float64Array(_s),xs=new Float64Array(_s),Ss=new Float64Array(_s),Cs=new Float64Array(_s),ws=new Float64Array(_s),Ts=new Float64Array(_s),Es=new Float64Array(_s),ec=0,tc=0,nc=new Float64Array(2),rc=new Float64Array(10);function ic(){tc=ec=0}function ac(){if(ec>=_s)return;let e=rc[0],t=rc[1],n=rc[2];ys[ec]=e*n,bs[ec]=t*n,xs[ec]=t,Ss[ec]=-e,ec++,tc=ec}function oc(e,t){if(ec>=_s)return;let n=rc[0],r=rc[1],i=rc[2],a=rc[3],o=rc[4],s=rc[5],c=rc[6],l=rc[7],u=rc[8],d=i-o,f=a-s,p=n*n+r*r,m=c*c,h,g,_,v;if(p>m){let e=d-l*n,t=f-l*r,i=e*e+t*t,a=e*n+t*r;if(a<0&&a*a>m*i){let n=Math.sqrt(i),r=e/n,a=t/n;h=a,g=-r;let o=c*l-n;_=o*r,v=o*a}else{let i=Math.sqrt(p-m);n*t-r*e>0?(h=(n*i-r*c)/p,g=(n*c+r*i)/p):(h=-(n*i+r*c)/p,g=-(-n*c+r*i)/p);let a=d*h+f*g;_=a*h-d,v=a*g-f}}else{p<1e-12&&(n=t>0?.001:-.001,r=.001,p=n*n+r*r);let i=d-e*n,a=f-e*r,o=Math.sqrt(i*i+a*a);o<1e-9&&(o=1e-9);let s=i/o,l=a/o;h=l,g=-s;let u=c*e-o;_=u*s,v=u*l}ys[ec]=i+u*_,bs[ec]=a+u*v,xs[ec]=h,Ss[ec]=g,ec++}var sc=new Float64Array(3);function cc(e,t,n,r,i,a){let o=sc[0],s=sc[1],c=sc[2],l=e[i],u=t[i],d=n[i],f=r[i],p=l*d+u*f,m=p*p+o*o-(l*l+u*u);if(m<0)return!1;let h=Math.sqrt(m),g=-p-h,_=-p+h,v;for(let a=0;a<i;a++){let i=d*r[a]-f*n[a],o=n[a]*(u-t[a])-r[a]*(l-e[a]);if(i<=vs&&i>=-1e-5){if(o<0)return!1;continue}let s=o/i;if(i>=0?s<_&&(_=s):s>g&&(g=s),g>_)return!1}return a?v=s*d+c*f>0?_:g:(v=d*(s-l)+f*(c-u))<g?v=g:v>_&&(v=_),nc[0]=l+v*d,nc[1]=u+v*f,!0}function lc(e,t,n,r,i,a){let o=sc[0],s=sc[1],c=sc[2];if(a)nc[0]=s*o,nc[1]=c*o;else{let e=s*s+c*c;if(e>o*o){let t=o/Math.sqrt(e);nc[0]=s*t,nc[1]=c*t}else nc[0]=s,nc[1]=c}for(let o=0;o<i;o++)if(n[o]*(t[o]-nc[1])-r[o]*(e[o]-nc[0])>0){let i=nc[0],s=nc[1];if(!cc(e,t,n,r,o,a))return nc[0]=i,nc[1]=s,o}return i}function uc(e){let t=0;for(let n=e;n<ec;n++)if(xs[n]*(bs[n]-nc[1])-Ss[n]*(ys[n]-nc[0])>t){let e=0;for(let t=0;t<tc;t++)Cs[e]=ys[t],ws[e]=bs[t],Ts[e]=xs[t],Es[e]=Ss[t],e++;for(let t=tc;t<n;t++){let r=xs[n]*Ss[t]-Ss[n]*xs[t];if(r<=vs&&r>=-1e-5){if(xs[n]*xs[t]+Ss[n]*Ss[t]>0)continue;Cs[e]=.5*(ys[n]+ys[t]),ws[e]=.5*(bs[n]+bs[t])}else{let i=(xs[t]*(bs[n]-bs[t])-Ss[t]*(ys[n]-ys[t]))/r;Cs[e]=ys[n]+i*xs[n],ws[e]=bs[n]+i*Ss[n]}let i=xs[t]-xs[n],a=Ss[t]-Ss[n],o=Math.sqrt(i*i+a*a);o>1e-12&&(i/=o,a/=o),Ts[e]=i,Es[e]=a,e++}let r=nc[0],i=nc[1];sc[1]=-Ss[n],sc[2]=xs[n],lc(Cs,ws,Ts,Es,e,!0)<e&&(nc[0]=r,nc[1]=i),t=xs[n]*(bs[n]-nc[1])-Ss[n]*(ys[n]-nc[0])}}function dc(){let e=rc[0],t=rc[1];sc[0]=rc[2],sc[1]=e,sc[2]=t;let n=lc(ys,bs,xs,Ss,ec,!1);n<ec&&uc(n)}var fc={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5},q={None:0,Move:1,AttackMove:2,AttackTarget:3,Stop:4,Hold:5,Patrol:6,Spawn:7},pc={Spawn:1,OrderAck:2,AttackStart:3,Shot:4,Hit:5,Death:6},mc={Hitscan:0,Projectile:1},hc={Ground:0,Air:1},gc={Ground:1,Air:2,Both:3},_c={Rush:0},vc=[{name:`rush`,radius:.45,layer:hc.Ground,speed:5.6,accel:1/0,turnRate:30,hp:45,shield:0,armor:0,pushable:!0,immobile:!1,weapon:{range:9,cooldown:.6,damagePoint:.05,backswing:.2,damage:6,delivery:mc.Hitscan,projectileSpeed:0,splashRadius:0,splashFalloff:0,splashFriendly:!1,acquireBonus:2,aimCos:-1,targets:gc.Both},abilities:[]}],yc=60,bc=n,xc=12,Sc=2,Cc=4.5,wc=10,Tc=.7,Ec=.35,el=.5,tl=.2,nl=.5,rl=.3,il=.02,al=.14,ol=.01,sl=6,cl=24,ll=360,ul=1800,dl=4,fl=0,pl=1,ml=2,hl=0,gl=1,_l=2,vl=3,yl=4,bl=5,xl=6,Sl=7,Cl=8,wl=30,Tl=4,El=0,eu=1,tu=2,nu=6,ru=.002,iu=0,au=1,ou=2,su=0,cu=1,lu=2,uu=3,du=8192,fu=2048,pu=2401,mu=new Float64Array(pu),hu=new Float64Array(pu);{let e=[],t=0;for(let n=-24;n<=24;n++)for(let r=-24;r<=24;r++){let i=r+n*.5,a=n*.8660254037844386;e.push({x:i,z:a,d:i*i+a*a,i:t++})}e.sort((e,t)=>e.d===t.d?e.i-t.i:e.d-t.d);for(let t=0;t<pu;t++)mu[t]=e[t].x,hu[t]=e[t].z}var gu=class{map;seed;capacity;unitDefs;grid;view;events;tick=0;slotEnd=0;unitCount=0;freeCount=0;deadCount=0;projCount=0;randCounter=0;nextGroup=1;evBase=0;alive;id;gen;kind;team;px;pz;ppx;ppz;vx;vz;fx;fz;pfx;pfz;hp;state;stateTick;target;targetId;attackStart;fired;cooldownReady;lastShot;oType;oTarget;destX;destZ;goalX;goalZ;auxX;auxZ;auxGX;auxGZ;goalCell;arriveR;directOK;directTick;chaseOK;chaseTick;bestRemain;stuck;anchorX;anchorZ;forceScan;kick;cmdTick;owesDelay;fpState;fpX;fpZ;fpTick;fpUsed;fpStuck;fpFails;group;qGroup;soft;settle;returning;resigned;jamTick;swaps;patience;calmTick;mob;qHead;qLen;qType;qTarget;qArrive;qX;qZ;qGX;qGZ;qAX;qAZ;qAGX;qAGZ;freeSlots;deadList;jX;jZ;jTX;jTZ;jSX;jSZ;jTarget;jTargetId;jOwner;jOwnerId;jKind;jTeam;stateArrays=[];stateStride=[];hashViews=[];pvx;pvz;nvx;nvz;wfx;wfz;wantFace;following;remainNow;finalStep;remT;softWant;jam;polite;homing;offPost;gridRes;gStart;gItems;gCell;gFill;wake;nbc;nbcN;nbcTick;nbIdx=new Int32Array(wc);nbD2=new Float64Array(wc);nbKey=new Float64Array(wc);sel;orgX;orgZ;slotX;slotZ;slot2X;slot2Z;claimX;claimZ;claimMov;inSel;candX;candZ;used;taken;keyD;planGX=0;planGZ=0;planArrive=0;scr=new Float64Array(8);fpEn=new Int32Array(128);fpAl=new Int32Array(256);fpBudget=0;latX;latZ;latD;dqN=0;dqTarget;dqOwner;dqOwnerId;dqKind;dqTeam;dqX;dqZ;dqSX;dqSZ;kRadius;kSpeed;kAccelDt;kTurnCos;kTurnSin;kTurnInstant;kHp;kArmor;kPushable;kImmobile;kWeapon;wRange;wAcq;wCd;wDp;wBs;wDamage;wDelivery;wProjStep;wSplashR;wSplashFall;wSplashFriendly;wAimCos;kAir;wTargets;kLayer=[];maxRadius=0;constructor(e){this.map=e.map,this.seed=e.seed>>>0;let t=this.capacity=e.maxUnits??1024;this.unitDefs=e.unitDefs??vc,this.grid=Eo(e.map.size,e.map.cellSize,e.map.walkable);let n=(e,t=1)=>(this.stateArrays.push(e),this.stateStride.push(t),e),r=(e=t)=>new Float64Array(e),i=(e=t)=>new Int32Array(e),a=(e=t)=>new Uint8Array(e),o=(e=t)=>new Float32Array(e);this.alive=n(a()),this.id=n(i()),this.gen=n(i()),this.kind=n(a()),this.team=n(a()),this.px=n(r()),this.pz=n(r()),this.ppx=n(r()),this.ppz=n(r()),this.vx=n(r()),this.vz=n(r()),this.fx=n(r()),this.fz=n(r()),this.pfx=n(r()),this.pfz=n(r()),this.hp=n(o()),this.state=n(a()),this.stateTick=n(i()),this.target=n(i()),this.targetId=n(i()),this.attackStart=n(i()),this.fired=n(a()),this.cooldownReady=n(i()),this.lastShot=n(i()),this.oType=n(a()),this.oTarget=n(i()),this.destX=n(r()),this.destZ=n(r()),this.goalX=n(r()),this.goalZ=n(r()),this.auxX=n(r()),this.auxZ=n(r()),this.auxGX=n(r()),this.auxGZ=n(r()),this.goalCell=n(i()),this.arriveR=n(o()),this.nbc=n(i(t*wc),wc),this.nbcN=n(a()),this.nbcTick=n(i()),this.directOK=n(a()),this.directTick=n(i()),this.chaseOK=n(a()),this.chaseTick=n(i()),this.bestRemain=n(r()),this.stuck=n(i()),this.anchorX=n(r()),this.anchorZ=n(r()),this.forceScan=n(a()),this.kick=n(a()),this.mob=n(a()),this.cmdTick=n(i()),this.owesDelay=n(a()),this.fpState=n(a()),this.fpX=n(r()),this.fpZ=n(r()),this.fpTick=n(i()),this.fpUsed=n(i()),this.fpStuck=n(a()),this.fpFails=n(a()),this.group=n(i()),this.soft=n(o()),this.settle=n(a()),this.returning=n(a()),this.resigned=n(a()),this.jamTick=n(i()),this.swaps=n(a()),this.patience=n(a()),this.calmTick=n(i()),this.qHead=n(a()),this.qLen=n(a());let s=t*xc;this.qGroup=n(i(s),xc),this.qType=n(a(s),xc),this.qTarget=n(i(s),xc),this.qArrive=n(o(s),xc),this.qX=n(r(s),xc),this.qZ=n(r(s),xc),this.qGX=n(r(s),xc),this.qGZ=n(r(s),xc),this.qAX=n(r(s),xc),this.qAZ=n(r(s),xc),this.qAGX=n(r(s),xc),this.qAGZ=n(r(s),xc),this.freeSlots=n(i()),this.deadList=n(i());let c=fu;this.jX=n(r(c),0),this.jZ=n(r(c),0),this.jTX=n(r(c),0),this.jTZ=n(r(c),0),this.jSX=n(r(c),0),this.jSZ=n(r(c),0),this.jTarget=n(i(c),0),this.jTargetId=n(i(c),0),this.jOwner=n(i(c),0),this.jOwnerId=n(i(c),0),this.jKind=n(a(c),0),this.jTeam=n(a(c),0);for(let e of this.stateArrays)this.hashViews.push(e instanceof Uint8Array?e:new Uint32Array(e.buffer));this.pvx=r(),this.pvz=r(),this.nvx=r(),this.nvz=r(),this.wfx=r(),this.wfz=r(),this.wantFace=a(),this.following=a(),this.remainNow=r(),this.finalStep=a(),this.remT=r(),this.softWant=a(),this.jam=a(),this.polite=a(),this.homing=a(),this.offPost=a(),this.gridRes=Math.max(1,Math.ceil(e.map.size/Sc)),this.gStart=new Int32Array(this.gridRes*this.gridRes+1),this.gFill=new Int32Array(this.gridRes*this.gridRes),this.wake=new Uint8Array(this.gridRes*this.gridRes),this.gItems=i(),this.gCell=i(),this.sel=i(),this.orgX=r(),this.orgZ=r(),this.slotX=r(),this.slotZ=r(),this.slot2X=r(),this.slot2Z=r(),this.claimX=r(),this.claimZ=r(),this.claimMov=a(),this.inSel=a(),this.candX=r(),this.candZ=r(),this.used=a(),this.taken=a(),this.keyD=r();let l=t*4;this.dqTarget=i(l),this.dqOwner=i(l),this.dqOwnerId=i(l),this.dqKind=a(l),this.dqTeam=a(l),this.dqX=r(l),this.dqZ=r(l),this.dqSX=r(l),this.dqSZ=r(l);{let e=[];for(let t=-16;t<=16;t++)for(let n=-24;n<=24;n++){if(n===0&&t===0)continue;let r=n+t*.5,i=t*.8660254037844386,a=Math.sqrt(r*r+i*i);a<=14&&e.push({x:r,z:i,d:a,n:e.length})}e.sort((e,t)=>e.d-t.d||e.n-t.n),this.latX=Float64Array.from(e,e=>e.x),this.latZ=Float64Array.from(e,e=>e.z),this.latD=Float64Array.from(e,e=>e.d)}let u=this.unitDefs.length;this.kRadius=r(u),this.kSpeed=r(u),this.kAccelDt=r(u),this.kTurnCos=r(u),this.kTurnSin=r(u),this.kTurnInstant=a(u),this.kHp=o(u),this.kArmor=o(u),this.kPushable=a(u),this.kImmobile=a(u),this.kWeapon=a(u),this.wRange=r(u),this.wAcq=r(u),this.wCd=i(u),this.wDp=i(u),this.wBs=i(u),this.wDamage=o(u),this.wDelivery=a(u),this.wProjStep=r(u),this.wSplashR=r(u),this.wSplashFall=r(u),this.wSplashFriendly=a(u),this.wAimCos=r(u),this.kAir=a(u),this.wTargets=a(u);for(let e=0;e<u;e++){let t=this.unitDefs[e];this.kRadius[e]=t.radius,this.kSpeed[e]=t.speed,this.kAccelDt[e]=t.accel===1/0?1/0:t.accel*bc;let n=t.turnRate*bc;t.turnRate===1/0||n>=3.14?this.kTurnInstant[e]=1:(this.kTurnCos[e]=Co(n),this.kTurnSin[e]=So(n)),this.kHp[e]=t.hp,this.kArmor[e]=t.armor,this.kAir[e]=+(t.layer===hc.Air),this.kPushable[e]=t.pushable&&!t.immobile?1:0,this.kImmobile[e]=+!!t.immobile,t.radius>this.maxRadius&&(this.maxRadius=t.radius),this.kLayer.push(ts(this.grid,t.radius));let r=t.weapon;r&&(this.kWeapon[e]=1,this.wRange[e]=r.range,this.wAcq[e]=r.acquireBonus,this.wCd[e]=Math.max(1,Math.round(r.cooldown*yc)),this.wDp[e]=Math.max(0,Math.round(r.damagePoint*yc)),this.wBs[e]=Math.max(0,Math.round(r.backswing*yc)),this.wDamage[e]=r.damage,this.wDelivery[e]=r.delivery,this.wProjStep[e]=r.projectileSpeed*bc,this.wSplashR[e]=r.splashRadius,this.wSplashFall[e]=r.splashFalloff,this.wSplashFriendly[e]=+!!r.splashFriendly,this.wAimCos[e]=r.aimCos,this.wTargets[e]=r.targets)}let d=du;this.events={count:0,dropped:0,type:new Uint8Array(d),unit:new Int32Array(d),unitSlot:new Int32Array(d),other:new Int32Array(d),otherSlot:new Int32Array(d),x0:new Float32Array(d),z0:new Float32Array(d),x1:new Float32Array(d),z1:new Float32Array(d),value:new Float32Array(d)};let f=this;this.view={get tick(){return f.tick},get slotEnd(){return f.slotEnd},get unitCount(){return f.unitCount},alive:this.alive,id:this.id,kind:this.kind,team:this.team,prevX:this.ppx,prevZ:this.ppz,x:this.px,z:this.pz,dirX:this.fx,dirZ:this.fz,prevDirX:this.pfx,prevDirZ:this.pfz,velX:this.vx,velZ:this.vz,hp:this.hp,state:this.state,stateTick:this.stateTick,target:this.target,lastShotTick:this.lastShot,order:this.oType,destX:this.destX,destZ:this.destZ}}step(e){let t=this.tick,n=this.events,r=this.evBase,i=n.count-r;if(i>0&&r>0){let e=n.count;n.type.copyWithin(0,r,e),n.unit.copyWithin(0,r,e),n.unitSlot.copyWithin(0,r,e),n.other.copyWithin(0,r,e),n.otherSlot.copyWithin(0,r,e),n.x0.copyWithin(0,r,e),n.z0.copyWithin(0,r,e),n.x1.copyWithin(0,r,e),n.z1.copyWithin(0,r,e),n.value.copyWithin(0,r,e)}n.count=i>0?i:0,n.dropped=0;for(let e=0;e<this.deadCount;e++){let t=this.deadList[e];this.state[t]=fc.Idle,this.freeSlots[this.freeCount++]=t}if(this.deadCount=0,e)for(let n=0;n<e.length;n++)this.applyCommand(e[n],t);let a=this.slotEnd,{alive:o,px:s,pz:c,ppx:l,ppz:u,fx:d,fz:f,pfx:p,pfz:m}=this;for(let e=0;e<a;e++)o[e]&&(l[e]=s[e],u[e]=c[e],p[e]=d[e],m[e]=f[e]);this.buildGrid(),this.tradeSlots(t),this.fpBudget=Tl,this.dqN=0;for(let e=0;e<a;e++)o[e]&&this.think(e,t);this.stepProjectiles(),this.applyDamage(t),this.markAwake();for(let e=0;e<a;e++)o[e]&&this.steer(e);this.integrate();for(let e=0;e<a;e++)o[e]&&this.post(e,t);this.tick=t+1,this.evBase=n.count}spawn(e,t,n,r){let i;if(this.freeCount>0)i=this.freeSlots[--this.freeCount];else if(this.slotEnd<this.capacity)i=this.slotEnd++;else return-1;let a=++this.gen[i]*this.capacity+i;return this.alive[i]=1,this.id[i]=a,this.kind[i]=e,this.team[i]=t,this.px[i]=n,this.pz[i]=r,this.ppx[i]=n,this.ppz[i]=r,this.vx[i]=0,this.vz[i]=0,this.fx[i]=0,this.fz[i]=t===0?1:-1,this.pfx[i]=0,this.pfz[i]=this.fz[i],this.hp[i]=this.kHp[e],this.state[i]=fc.Idle,this.stateTick[i]=this.tick,this.target[i]=-1,this.targetId[i]=-1,this.attackStart[i]=-1,this.fired[i]=0,this.cooldownReady[i]=-1e6,this.lastShot[i]=-1,this.cmdTick[i]=-1e6,this.owesDelay[i]=0,this.fpState[i]=El,this.fpUsed[i]=-1e6,this.fpStuck[i]=0,this.fpTick[i]=0,this.fpFails[i]=0,this.oType[i]=q.None,this.oTarget[i]=-1,this.destX[i]=n,this.destZ[i]=r,this.goalX[i]=n,this.goalZ[i]=r,this.goalCell[i]=-1,this.directOK[i]=0,this.directTick[i]=0,this.chaseOK[i]=0,this.chaseTick[i]=0,this.bestRemain[i]=1/0,this.stuck[i]=0,this.anchorX[i]=n,this.anchorZ[i]=r,this.forceScan[i]=1,this.kick[i]=0,this.group[i]=0,this.soft[i]=1,this.settle[i]=0,this.returning[i]=0,this.resigned[i]=0,this.patience[i]=0,this.calmTick[i]=0,this.jamTick[i]=-1e5,this.nbcTick[i]=-1e5,this.nbcN[i]=0,this.swaps[i]=0,this.mob[i]=this.kPushable[e]?iu:ou,this.qHead[i]=0,this.qLen[i]=0,this.unitCount++,this.emit(pc.Spawn,i,-1,e),a}slotOf(e){if(e<0)return-1;let t=e%this.capacity;return this.alive[t]&&this.id[t]===e?t:-1}hash(){let e=dt(this.tick,this.slotEnd);e=dt(e,this.unitCount),e=dt(e,this.freeCount),e=dt(e,this.deadCount),e=dt(e,this.projCount),e=dt(e,this.randCounter),e=dt(e,this.nextGroup);let t=this.slotEnd;for(let n=0;n<this.stateArrays.length;n++){let r=this.stateArrays[n],i=this.hashViews[n],a=this.stateStride[n],o=a===0?this.projCount:t*a,s=r instanceof Uint8Array?o:o*(r.BYTES_PER_ELEMENT>>2),c=n+1;for(let e=0;e<s;e++)c=Math.imul(c^i[e],0x9e3779b1)+0x7f4a7c15|0,c^=c>>>15;e=ut(e^c)}return e>>>0}save(){return{buffers:this.stateArrays.map(e=>e.buffer.slice(0)),meta:Int32Array.of(this.tick,this.slotEnd,this.unitCount,this.freeCount,this.deadCount,this.projCount,this.randCounter,this.nextGroup)}}restore(e){for(let t=0;t<this.stateArrays.length;t++){let n=this.stateArrays[t];new Uint8Array(n.buffer).set(new Uint8Array(e.buffers[t]))}let t=e.meta;this.tick=t[0],this.slotEnd=t[1],this.unitCount=t[2],this.freeCount=t[3],this.deadCount=t[4],this.projCount=t[5],this.randCounter=t[6],this.nextGroup=t[7],this.events.count=0,this.evBase=0}applyCommand(e,t){if(e.type===q.Spawn){this.spawn(e.kind??0,e.team??0,e.x??0,e.z??0);return}let n=e.units;if(!n)return;let r=0,i=this.sel;for(let e=0;e<n.length&&r<this.capacity;e++){let a=this.slotOf(n[e]);a>=0&&!this.kImmobile[this.kind[a]]&&(i[r++]=a,this.cmdTick[a]=t)}if(r===0)return;let a=!!e.queue;switch(e.type){case q.Stop:for(let e=0;e<r;e++){let n=i[e];this.qLen[n]=0,this.beginOrder(n,q.None,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(pc.OrderAck,n,-1,q.Stop)}break;case q.Hold:for(let e=0;e<r;e++){let n=i[e];this.giveOrder(n,a,q.Hold,this.px[n],this.pz[n],this.px[n],this.pz[n],0,0,0,0,-1,0,0,t),this.emit(pc.OrderAck,n,-1,q.Hold)}break;case q.AttackTarget:{let n=e.target??-1,o=this.slotOf(n);if(o<0)break;for(let e=0;e<r;e++){let r=i[e];r!==o&&(this.giveOrder(r,a,q.AttackTarget,this.px[o],this.pz[o],this.px[o],this.pz[o],0,0,0,0,n,0,0,t),this.emit(pc.OrderAck,r,o,q.AttackTarget))}break}case q.Move:case q.AttackMove:case q.Patrol:{let n=e.x??0,o=e.z??0;for(let e=0;e<r;e++){let t=i[e],n=this.px[t],r=this.pz[t];if(a){let e=this.qLen[t];if(e>0){let i=t*xc+(this.qHead[t]+e-1)%xc,a=this.qType[i];(a===q.Move||a===q.AttackMove)&&(n=this.qX[i],r=this.qZ[i])}else{let e=this.oType[t];(e===q.Move||e===q.AttackMove)&&(n=this.destX[t],r=this.destZ[t])}}this.orgX[e]=n,this.orgZ[e]=r}if(e.type===q.Patrol){this.planGroup(r,n,o,!1);let e=this.planGX,s=this.planGZ,c=this.planArrive;for(let e=0;e<r;e++)this.slot2X[e]=this.slotX[e],this.slot2Z[e]=this.slotZ[e];let l=0,u=0;for(let e=0;e<r;e++)l+=this.orgX[e],u+=this.orgZ[e];this.planGroup(r,l/r,u/r,!0);for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,q.Patrol,this.slot2X[n],this.slot2Z[n],e,s,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,-1,Math.max(c,this.planArrive),0,t);{let t=this.emit(pc.OrderAck,r,-1,q.Patrol);t>=0&&(this.events.x1[t]=e,this.events.z1[t]=s)}}}else{this.planGroup(r,n,o,!1);let s=this.nextGroup++;for(let n=0;n<r;n++){let r=i[n];this.giveOrder(r,a,e.type,this.slotX[n],this.slotZ[n],this.planGX,this.planGZ,0,0,0,0,-1,this.planArrive,s,t);{let t=this.emit(pc.OrderAck,r,-1,e.type);t>=0&&(this.events.x1[t]=this.planGX,this.events.z1[t]=this.planGZ)}}}}}}planGroup(e,t,n,r){let i=this.sel,a=this.orgX,o=this.orgZ,s=this.slotX,c=this.slotZ,l=this.kLayer[this.kind[i[0]]],u=0,d=!1;for(let t=0;t<e;t++){let e=this.kind[i[t]];this.kRadius[e]>u&&(u=this.kRadius[e],l=this.kLayer[e]),this.kAir[e]||(d=!0)}let f=l.grid,p=ns(f,t,n),m=l.nearest[p],h=t,g=n;d&&m>=0&&(m!==p||!this.inMap(t,n))&&(h=rs(f,m),g=is(f,m)),this.planGX=h,this.planGZ=g;let _=0,v=0,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let t=0;t<e;t++){let e=a[t],n=o[t];_+=e,v+=n,e<y&&(y=e),e>b&&(b=e),n<x&&(x=n),n>S&&(S=n)}_/=e,v/=e;let C=0;for(let t=0;t<e;t++){let e=a[t]-_,n=o[t]-v,r=e*e+n*n;r>C&&(C=r)}let w=2*u+al,T=w*Math.sqrt(.2757*e),E=T*1.7+2,D=r||C<=E*E&&!(h>=y&&h<=b&&g>=x&&g<=S),O=this.claimX,k=this.claimZ,A=this.claimMov,j=r?0:this.collectClaims(e,h,g,w*Math.sqrt(.2757*(e+this.unitCount))+2*w+E,d),M=.81*w*w;if(e===1&&!r){let e=!0;for(let t=0;t<j;t++){let n=O[t]-h,r=k[t]-g;if(n*n+r*r<M){e=!1;break}}if(e){s[0]=h,c[0]=g,this.planArrive=1;return}D=!1}if(D){for(let t=0;t<e&&D;t++){let e=h+a[t]-_,n=g+o[t]-v;if(!this.inMap(e,n)||d&&!ss(f,h,g,e,n,l.radius+.01)){D=!1;break}for(let t=0;t<j;t++){if(!A[t])continue;let r=O[t]-e,i=k[t]-n;if(r*r+i*i<M){D=!1;break}}s[t]=e,c[t]=n}if(D){this.planArrive=1.5;return}}let N=this.candX,P=this.candZ,F=this.used,I=this.taken,L=this.keyD,R=0;for(let t=0;t<pu&&R<e;t++){let e=h+mu[t]*w,n=g+hu[t]*w;if(!this.inMap(e,n)||d&&!ss(f,h,g,e,n,l.radius+.01))continue;let r=!0;for(let t=0;t<j;t++){let i=O[t]-e,a=k[t]-n;if(i*i+a*a<M){r=!1;break}}r&&(N[R]=e,P[R]=n,F[R]=0,R++)}for(let t=0;t<e;t++){let e=a[t]-h,n=o[t]-g;L[t]=e*e+n*n,I[t]=0}for(let t=0;t<e;t++){let t=-1,n=-1;for(let r=0;r<e;r++)!I[r]&&L[r]>n&&(n=L[r],t=r);I[t]=1;let r=-1,i=1/0,l=a[t],u=o[t];for(let e=0;e<R;e++){if(F[e])continue;let t=N[e]-l,n=P[e]-u,a=t*t+n*n;a<i&&(i=a,r=e)}r>=0?(F[r]=1,s[t]=N[r],c[t]=P[r]):(s[t]=h,c[t]=g)}this.planArrive=1.2+.4*T}collectClaims(e,t,n,r,i){let a=this.sel,o=this.inSel,s=this.oType,c=this.team[a[0]],l=r*r;for(let t=0;t<e;t++)o[a[t]]=1;let u=0;for(let e=0,r=this.slotEnd;e<r;e++){if(!this.alive[e]||o[e]||this.team[e]!==c||this.kAir[this.kind[e]]===1===i)continue;let r=s[e],a,d,f=0;if(r===q.None||r===q.Hold)a=this.anchorX[e],d=this.anchorZ[e];else if((r===q.Move||r===q.AttackMove)&&this.qLen[e]===0)a=this.destX[e],d=this.destZ[e],f=1;else continue;let p=a-t,m=d-n;p*p+m*m>l||(this.claimX[u]=a,this.claimZ[u]=d,this.claimMov[u]=f,u++)}for(let t=0;t<e;t++)o[a[t]]=0;return u}inMap(e,t){let n=this.grid.half;return e>-n&&e<n&&t>-n&&t<n}tradeSlots(e){let t=this.slotEnd,{alive:n,oType:r,group:i,kind:a,px:o,pz:s,destX:c,destZ:l,nbIdx:u}=this;for(let d=e%3;d<t;d+=3){if(!n[d])continue;let t=r[d],f=i[d];if(t===q.None){if(f===0||this.settle[d]===0||this.attackStart[d]>=0||this.swaps[d]>=dl)continue;let e=this.gather(d,fl);for(let t=0;t<e;t++){let e=u[t];if(i[e]!==f||a[e]!==a[d]||r[e]!==q.None||this.mob[e]===ou||this.attackStart[e]>=0||this.swaps[e]>=dl)continue;let n=o[d],c=s[d],l=o[e],p=s[e],m=this.anchorX[d],h=this.anchorZ[d],g=this.anchorX[e],_=this.anchorZ[e],v=(m-n)*(m-n)+(h-c)*(h-c)+(g-l)*(g-l)+(_-p)*(_-p);if((g-n)*(g-n)+(_-c)*(_-c)+(m-l)*(m-l)+(h-p)*(h-p)<v*.92-.02){if(this.anchorX[d]=g,this.anchorZ[d]=_,this.anchorX[e]=m,this.anchorZ[e]=h,this.returning[d]=0,this.returning[e]=0,this.swaps[d]++,this.swaps[e]++,this.swaps[d]>=dl)break;this.settle[e]===0&&(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.calmTick[d])}}continue}if(f===0||t!==q.Move&&t!==q.AttackMove)continue;let p=this.gather(d,fl);for(let n=0;n<p;n++){let p=u[n];if(a[p]!==a[d])continue;if(i[p]!==f){if(r[p]!==t||this.team[p]!==this.team[d]||this.qLen[d]!==0||this.qLen[p]!==0)continue;let e=this.goalX[p]-this.goalX[d],n=this.goalZ[p]-this.goalZ[d];if(e*e+n*n>4)continue}let m=o[d],h=s[d],g=o[p],_=s[p],v=c[d],y=l[d],b=(v-m)*(v-m)+(y-h)*(y-h);if(r[p]===t){let e=c[p],t=l[p],n=b+(e-g)*(e-g)+(t-_)*(t-_);(e-m)*(e-m)+(t-h)*(t-h)+(v-g)*(v-g)+(y-_)*(y-_)<n*.92-.02&&(c[d]=e,l[d]=t,c[p]=v,l[p]=y,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.directTick[p]=0,this.bestRemain[p]=1/0,this.stuck[p]=0)}else if(r[p]===q.None&&this.mob[p]===iu&&this.attackStart[p]<0&&this.qLen[p]===0&&!this.resigned[p]){let n=this.anchorX[p],r=this.anchorZ[p];(n-m)*(n-m)+(r-h)*(r-h)+(v-g)*(v-g)+(y-_)*(y-_)<b*.92-.02&&(c[d]=n,l[d]=r,this.directTick[d]=0,this.bestRemain[d]=1/0,this.stuck[d]=0,this.beginOrder(p,t,v,y,this.goalX[d],this.goalZ[d],0,0,0,0,-1,this.arriveR[d],f,e))}}}}giveOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=this.oType[e];if(t&&h!==q.None&&h!==q.Hold){let t=this.qLen[e];if(t>=xc)return;let m=e*xc+(this.qHead[e]+t)%xc;this.qType[m]=n,this.qTarget[m]=d,this.qArrive[m]=f,this.qGroup[m]=p,this.qX[m]=r,this.qZ[m]=i,this.qGX[m]=a,this.qGZ[m]=o,this.qAX[m]=s,this.qAZ[m]=c,this.qAGX[m]=l,this.qAGZ[m]=u,this.qLen[e]=t+1}else this.qLen[e]=0,this.beginOrder(e,n,r,i,a,o,s,c,l,u,d,f,p,m)}beginOrder(e,t,n,r,i,a,o,s,c,l,u,d,f,p){this.attackStart[e]=-1,this.fired[e]=0;let m=this.kind[e],h=this.lastShot[e]>=0?this.lastShot[e]-this.wDp[m]+this.wCd[m]:-1e6;this.cooldownReady[e]>h&&(this.cooldownReady[e]=h),this.oType[e]=t,this.oTarget[e]=u,this.group[e]=f,this.destX[e]=n,this.destZ[e]=r,this.goalX[e]=i,this.goalZ[e]=a,this.auxX[e]=o,this.auxZ[e]=s,this.auxGX[e]=c,this.auxGZ[e]=l,this.arriveR[e]=d,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[ns(this.grid,i,a)],this.directTick[e]=0,this.chaseTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.forceScan[e]=1,this.kick[e]=1,this.settle[e]=0,this.returning[e]=0,this.resigned[e]=0,this.jamTick[e]=-1e5,this.swaps[e]=0,this.target[e]=-1,this.targetId[e]=-1,t===q.None||t===q.Hold?(this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.setState(e,fc.Idle,p)):this.setState(e,fc.Moving,p)}finishOrder(e,t){if(this.oType[e]===q.Patrol){let t=this.destX[e],n=this.destZ[e],r=this.goalX[e],i=this.goalZ[e];this.destX[e]=this.auxX[e],this.destZ[e]=this.auxZ[e],this.goalX[e]=this.auxGX[e],this.goalZ[e]=this.auxGZ[e],this.auxX[e]=t,this.auxZ[e]=n,this.auxGX[e]=r,this.auxGZ[e]=i,this.goalCell[e]=this.kLayer[this.kind[e]].nearest[ns(this.grid,this.goalX[e],this.goalZ[e])],this.directTick[e]=0,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1;return}let n=this.qLen[e];if(n>0){let r=e*xc+this.qHead[e];this.qHead[e]=(this.qHead[e]+1)%xc,this.qLen[e]=n-1,this.beginOrder(e,this.qType[r],this.qX[r],this.qZ[r],this.qGX[r],this.qGZ[r],this.qAX[r],this.qAZ[r],this.qAGX[r],this.qAGZ[r],this.qTarget[r],this.qArrive[r],this.qGroup[r],t)}else this.oType[e]=q.None,this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.forceScan[e]=1,this.setState(e,fc.Idle,t)}setState(e,t,n){this.state[e]!==t&&(this.state[e]=t,this.stateTick[e]=n)}emit(e,t,n,r){let i=this.events,a=i.count;if(a>=du)return i.dropped++,-1;let o=n>=0?n:t;return i.type[a]=e,i.unit[a]=this.id[t],i.unitSlot[a]=t,i.other[a]=n>=0?this.id[n]:-1,i.otherSlot[a]=n,i.x0[a]=this.px[t],i.z0[a]=this.pz[t],i.x1[a]=this.px[o],i.z1[a]=this.pz[o],i.value[a]=r,i.count=a+1,a}think(e,t){let n=this.mob[e];this.decide(e,t),this.mob[e]===au?(this.kick[e]||n!==au)&&(this.vx[e]=this.pvx[e],this.vz[e]=this.pvz[e]):n===au&&(this.vx[e]=0,this.vz[e]=0),this.kick[e]=0}decide(e,t){let n=this.kind[e];this.pvx[e]=0,this.pvz[e]=0,this.wantFace[e]=0,this.following[e]=0,this.finalStep[e]=0,this.remT[e]=1/0,this.polite[e]=0,this.homing[e]=0,this.offPost[e]=0;let r=this.target[e];if(r>=0&&(!this.alive[r]||this.id[r]!==this.targetId[e])&&(r=-1,this.target[e]=-1,this.targetId[e]=-1,this.forceScan[e]=1),this.attackStart[e]>=0){let i=t-this.attackStart[e];if(this.fired[e]||(r<0?this.attackStart[e]=-1:i>=this.wDp[n]&&this.fire(e,r,t)),this.fired[e]&&i>=this.wDp[n]+this.wBs[n]&&(this.attackStart[e]=-1,this.fired[e]=0),this.attackStart[e]>=0){this.mob[e]=ou,this.setState(e,this.fired[e]?fc.Backswing:fc.Windup,t),r>=0&&this.faceUnit(e,r);return}}let i=this.kWeapon[n]===1;switch(this.oType[e]){case q.Move:this.follow(e,t);return;case q.AttackMove:case q.Patrol:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,cu))return;if(this.follow(e,t),i&&this.following[e]){let n=Math.sqrt(this.pvx[e]*this.pvx[e]+this.pvz[e]*this.pvz[e]);n>1e-6&&(this.scr[xl]=this.pvx[e]/n,this.scr[Sl]=this.pvz[e]/n,this.fireSpot(e,t,0,1)&&(this.following[e]=0,this.finalStep[e]=0))}return;case q.AttackTarget:{let r=this.slotOf(this.oTarget[e]);if(r<0||!i||!(this.wTargets[n]&1<<this.kAir[this.kind[r]])){this.finishOrder(e,t),this.standIdle(e,n);return}this.target[e]!==r&&(this.target[e]=r,this.targetId[e]=this.id[r],this.chaseTick[e]=0),this.engage(e,r,t,lu)||this.standIdle(e,n);return}case q.Hold:if(this.mob[e]=ou,i&&(r=this.acquire(e,r,t,0))>=0&&this.engage(e,r,t,su))return;this.setState(e,fc.Idle,t);return;default:if(i&&(r=this.acquire(e,r,t,1))>=0&&this.engage(e,r,t,uu)){this.returning[e]=0,this.mob[e]===au&&this.unsettle(e,t);return}if(this.settle[e]>0&&(this.offPost[e]=1,this.goHome(e,n,t)))return;this.standIdle(e,n)}}unsettle(e,t){this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=t-30,this.resigned[e]=0}goHome(e,t,n){let r=this.anchorX[e]-this.px[e],i=this.anchorZ[e]-this.pz[e],a=r*r+i*i;if(a<=ol*ol)return this.settle[e]=0,this.returning[e]=0,!1;let o=this.kSpeed[t];if(o<=0)return this.settle[e]=0,!1;if(!this.returning[e]){if(n-this.calmTick[e]<30||(n+e)%8!=0)return!1;let r=this.occupant(e);if(r>=0){if(this.team[r]===this.team[e]&&this.kind[r]===t&&this.oType[r]===q.None&&this.mob[r]===iu&&!this.returning[r]){let t=this.anchorX[r]-this.px[r],i=this.anchorZ[r]-this.pz[r];if(t*t+i*i>.06&&this.swaps[e]<dl&&this.swaps[r]<dl){this.swaps[e]++,this.swaps[r]++;let t=this.anchorX[r],i=this.anchorZ[r];return this.anchorX[r]=this.anchorX[e],this.anchorZ[r]=this.anchorZ[e],this.settle[r]=1,this.patience[r]=30,this.resigned[r]=0,this.calmTick[r]=n-30,this.anchorX[e]=t,this.anchorZ[e]=i,this.settle[e]=3,this.patience[e]=30,this.resigned[e]=0,!1}}return this.oType[r]===q.None&&!this.returning[r]&&(this.settle[r]===0||this.team[r]!==this.team[e])?this.stayPut(e):--this.patience[e]===0&&this.resign(e),!1}if(os[0]=this.px[e],os[1]=this.pz[e],os[2]=this.anchorX[e],os[3]=this.anchorZ[e],os[4]=this.kLayer[t].rCheck,!this.kAir[t]&&!cs(this.kLayer[t].grid))return this.stayPut(e),!1;this.returning[e]=1,this.bestRemain[e]=1/0,this.stuck[e]=0,this.kick[e]=1}let s=Math.sqrt(a);return s<=o*bc?(this.pvx[e]=r*yc,this.pvz[e]=i*yc):(this.pvx[e]=r/s*o,this.pvz[e]=i/s*o),this.remT[e]=s/o,this.remainNow[e]=s,this.mob[e]=au,this.polite[e]=1,this.homing[e]=1,this.setState(e,fc.Moving,n),!0}resign(e){this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}stayPut(e){this.anchorX[e]=this.px[e],this.anchorZ[e]=this.pz[e],this.settle[e]=0,this.returning[e]=0,this.resigned[e]=1}claimed(e,t,n){let r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=this.team[e],o=this.grid.half,s=this.gridRes,c=1/Sc,l=Math.floor((t-3+o)*c),u=Math.floor((t+3+o)*c),d=Math.floor((n-3+o)*c),f=Math.floor((n+3+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let o=d;o<=f;o++)for(let c=l;c<=u;c++){let l=o*s+c;for(let o=this.gStart[l],s=this.gStart[l+1];o<s;o++){let s=this.gItems[o];if(s===e||!this.alive[s]||this.team[s]!==a||this.oType[s]!==q.None||this.kAir[this.kind[s]]!==i)continue;let c=this.anchorX[s]-t,l=this.anchorZ[s]-n,u=(r+this.kRadius[this.kind[s]])*.9;if(c*c+l*l<u*u)return!0}}return!1}occupant(e){let t=this.anchorX[e],n=this.anchorZ[e],r=this.kRadius[this.kind[e]],i=this.kAir[this.kind[e]],a=r+this.maxRadius,o=this.grid.half,s=this.gridRes,c=1/Sc,l=Math.floor((t-a+o)*c),u=Math.floor((t+a+o)*c),d=Math.floor((n-a+o)*c),f=Math.floor((n+a+o)*c);l<0&&(l=0),d<0&&(d=0),u>=s&&(u=s-1),f>=s&&(f=s-1);for(let a=d;a<=f;a++)for(let o=l;o<=u;o++){let c=a*s+o;for(let a=this.gStart[c],o=this.gStart[c+1];a<o;a++){let o=this.gItems[a];if(o===e||!this.alive[o]||this.kAir[this.kind[o]]!==i||this.team[o]===this.team[e]&&this.oType[o]===q.None&&this.settle[o]>0&&!this.returning[o]&&this.attackStart[o]<0)continue;let s=this.px[o]-t,c=this.pz[o]-n,l=(r+this.kRadius[this.kind[o]])*.9;if(s*s+c*c<l*l)return o}}return-1}standIdle(e,t){this.mob[e]=this.kPushable[t]?iu:ou}faceUnit(e,t){let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e],i=Math.sqrt(n*n+r*r);i>1e-6&&(this.wfx[e]=n/i,this.wfz[e]=r/i,this.wantFace[e]=1)}acquire(e,t,n,r){let i=this.kind[e],a=r?this.wRange[i]+this.wAcq[i]:this.wRange[i],o=this.kRadius[i],s=1/0;if(t>=0){if(this.team[t]===this.team[e])t=-1;else{let n=this.px[t]-this.px[e],r=this.pz[t]-this.pz[e];if((s=Math.sqrt(n*n+r*r)-o-this.kRadius[this.kind[t]])<=this.wRange[i]+.3)return t;s>a+1.5&&(t=-1,s=1/0)}}if(this.forceScan[e]||(n+e)%sl===0){this.forceScan[e]=0;let n=this.scanEnemy(e,r);n>=0&&(t=n)}return t!==this.target[e]&&(this.target[e]=t,this.targetId[e]=t>=0?this.id[t]:-1,this.chaseTick[e]=0),t}scanEnemy(e,t){let n=t?this.wRange[this.kind[e]]+this.wAcq[this.kind[e]]:this.wRange[this.kind[e]],r=this.px[e],i=this.pz[e],a=this.team[e],o=this.kRadius[this.kind[e]],s=n+o+this.maxRadius,c=this.grid.half,l=this.gridRes,u=1/Sc,d=Math.floor((r-s+c)*u),f=Math.floor((r+s+c)*u),p=Math.floor((i-s+c)*u),m=Math.floor((i+s+c)*u);d<0&&(d=0),p<0&&(p=0),f>=l&&(f=l-1),m>=l&&(m=l-1);let h=-1,g=n,{gStart:_,gItems:v,alive:y,px:b,pz:x,kRadius:S,kind:C,kAir:w}=this,T=this.wTargets[this.kind[e]];for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=e*l+t;for(let e=_[n],t=_[n+1];e<t;e++){let t=v[e];if(this.team[t]===a||!y[t]||!(T&1<<w[C[t]]))continue;let n=b[t]-r,s=x[t]-i,c=Math.sqrt(n*n+s*s)-o-S[C[t]];c<g&&(g=c,h=t)}}return h}engage(e,t,n,r){let i=this.kind[e],a=this.px[t]-this.px[e],o=this.pz[t]-this.pz[e],s=Math.sqrt(a*a+o*o),c=this.state[e],l=c===fc.Aiming||c===fc.Windup||c===fc.Backswing;if(s<=this.wRange[i]+this.kRadius[i]+this.kRadius[this.kind[t]]+(l?.3:0)){this.mob[e]=ou;let r=s>1e-6?a/s:this.fx[e],c=s>1e-6?o/s:this.fz[e];this.wfx[e]=r,this.wfz[e]=c,this.wantFace[e]=1;let l=this.wAimCos[i],u=n>=this.cooldownReady[e]&&(l<=-1||this.fx[e]*r+this.fz[e]*c>=l),d=0;return u&&(n-this.cooldownReady[e]>=this.wCd[i]?n-this.cmdTick[e]>2?(d=dt(this.seed,this.id[e])%nu,this.owesDelay[e]=0):this.owesDelay[e]=1:this.owesDelay[e]&&this.cmdTick[e]<=this.lastShot[e]&&(d=dt(this.seed,this.id[e])%nu,this.owesDelay[e]=0)),d>0?(this.cooldownReady[e]=n+d,this.setState(e,fc.Aiming,n)):u?(this.attackStart[e]=n,this.fired[e]=0,l<=-1&&(this.fx[e]=r,this.fz[e]=c),this.setState(e,fc.Windup,n),this.emit(pc.AttackStart,e,t,0),this.wDp[i]===0&&this.fire(e,t,n)):this.setState(e,fc.Aiming,n),!0}if(r===su)return!1;if(r===uu){let t=this.px[e]-this.anchorX[e],n=this.pz[e]-this.anchorZ[e];if(t*t+n*n>36)return!1}let u=this.kSpeed[i];if(u<=0)return!1;if(r!==lu&&(this.scr[xl]=a/s,this.scr[Sl]=o/s,this.fireSpot(e,n,+(r===uu),0)))return!0;if(n>=this.chaseTick[e]&&(os[0]=this.px[e],os[1]=this.pz[e],os[2]=this.px[t],os[3]=this.pz[t],os[4]=this.kLayer[i].rCheck,this.chaseOK[e]=this.kAir[i]||cs(this.kLayer[i].grid)?1:0,this.chaseTick[e]=n+6),this.chaseOK[e])this.pvx[e]=a/s*u,this.pvz[e]=o/s*u;else{if(r!==lu)return!1;let a=this.kLayer[i],o=a.nearest[as(this.grid,this.px,this.pz,t)];if(this.scr[vl]=this.px[t],this.scr[yl]=this.pz[t],o<0||!this.steerField(e,a,o,n))return!1;let s=this.scr[hl]-this.px[e],c=this.scr[gl]-this.pz[e],l=Math.sqrt(s*s+c*c);if(l<1e-6)return!1;this.pvx[e]=s/l*u,this.pvz[e]=c/l*u}return this.mob[e]=au,this.setState(e,fc.Moving,n),!0}fireSpot(e,t,n,r){let i=this.kSpeed[this.kind[e]];this.fpUsed[e]!==t-1&&(this.fpState[e]=El,this.fpStuck[e]=0,this.fpFails[e]=0),this.fpUsed[e]=t;let a=this.vx[e]*this.vx[e]+this.vz[e]*this.vz[e]<.1225*i*i,o=this.fpState[e];if(o===tu?t>=this.fpTick[e]&&(o=this.seekSpot(e,t,n)):o===El&&(a?++this.fpStuck[e]>8&&(this.fpStuck[e]=0,!r||this.lineAhead(e,t))&&(o=this.seekSpot(e,t,n)):this.fpStuck[e]=0),o===eu){let n=this.fpX[e]-this.px[e],r=this.fpZ[e]-this.pz[e],s=Math.sqrt(n*n+r*r);if(a||(this.fpStuck[e]=0),s<=ol||a&&++this.fpStuck[e]>14)o=tu,this.fpState[e]=tu,this.fpTick[e]=t+(s<=ol?wl:90),this.forceScan[e]=1,this.fpStuck[e]=0;else return s<=i*bc?(this.pvx[e]=n*yc,this.pvz[e]=r*yc):(this.pvx[e]=n/s*i,this.pvz[e]=r/s*i),this.remT[e]=s/i,this.mob[e]=au,this.setState(e,fc.Moving,t),!0}return o===tu&&(this.pvx[e]=0,this.pvz[e]=0,this.mob[e]=ou,this.wfx[e]=this.scr[xl],this.wfz[e]=this.scr[Sl],this.wantFace[e]=1,this.setState(e,fc.Idle,t),!0)}wakeReserves(e,t){let n=this.px[e],r=this.pz[e],i=this.grid.half,a=this.gridRes,o=1/Sc,s=Math.floor((n-Cl+i)*o),c=Math.floor((n+Cl+i)*o),l=Math.floor((r-Cl+i)*o),u=Math.floor((r+Cl+i)*o);s<0&&(s=0),l<0&&(l=0),c>=a&&(c=a-1),u>=a&&(u=a-1);let{gStart:d,gItems:f,fpState:p,fpTick:m,fpFails:h}=this;for(let e=l;e<=u;e++)for(let n=s;n<=c;n++){let r=e*a+n;for(let e=d[r],n=d[r+1];e<n;e++){let n=f[e];if(p[n]!==tu)continue;let r=t+2+(n&7);m[n]>r&&(m[n]=r),h[n]=0}}}lineAhead(e,t){let n=this.gather(e,fl),r=this.team[e],i=this.nbIdx;for(let e=0;e<n;e++){let n=i[e];if(this.team[n]!==r)continue;let a=this.state[n];if(a===fc.Aiming||a===fc.Windup||a===fc.Backswing||this.fpState[n]!==El&&this.fpUsed[n]>=t-1)return!0}return!1}seekSpot(e,t,n){if(this.fpStuck[e]=0,this.fpState[e]=tu,this.fpBudget<=0)return this.fpTick[e]=t+1,tu;this.fpBudget--;let r=this.fpFails[e];this.fpTick[e]=t+wl*(r<3?r+1:4),r<3&&(this.fpFails[e]=r+1);let i=this.kind[e],a=this.kRadius[i],o=this.team[e],s=this.kAir[i],c=this.wTargets[i],l=this.px[e],u=this.pz[e],d=this.wRange[i],{gStart:f,gItems:p,alive:m,px:h,pz:g,kRadius:_,kind:v,kAir:y,fpEn:b,fpAl:x,mob:S,latX:C,latZ:w,latD:T,fpX:E,fpZ:D}=this,O=this.grid.half,k=this.gridRes,A=1/Sc,j=Cl+d+a+this.maxRadius,M=Math.floor((l-j+O)*A),N=Math.floor((l+j+O)*A),P=Math.floor((u-j+O)*A),F=Math.floor((u+j+O)*A);M<0&&(M=0),P<0&&(P=0),N>=k&&(N=k-1),F>=k&&(F=k-1);let I=Cl+a+this.maxRadius+.1,L=this.scr[xl],R=this.scr[Sl],z=0,B=0,V=!1;for(let n=P;n<=F;n++)for(let r=M;r<=N;r++){let i=n*k+r;for(let n=f[i],r=f[i+1];n<r;n++){let r=p[n];if(r===e||!m[r])continue;let i=this.team[r]===o;if(!i&&c&1<<y[v[r]]&&z<b.length&&(b[z++]=r),y[v[r]]!==s)continue;let d=this.fpState[r]===eu&&this.fpUsed[r]>=t-1;if(i&&S[r]===au&&!d)continue;let f=(d?E[r]:h[r])-l,C=(d?D[r]:g[r])-u;if(!(f*f+C*C>=I*I)&&(B<x.length&&(x[B++]=d?-1-r:r),i&&!d)){let e=f*L+C*R,t=f*R-C*L,n=a+_[v[r]]+.1;e>0&&e<2&&t<n&&t>-n&&(V=!0)}}}let ee=V?tu:El;if(z===0)return this.fpState[e]=ee,ee;let te=1/0;for(let e=0;e<z;e++){let t=b[e],n=h[t]-l,r=g[t]-u,i=Math.sqrt(n*n+r*r)-(d+a+_[v[t]]-.3);i<te&&(te=i)}let ne=this.kLayer[i],re=2*a+al,H=E[e],U=D[e];for(let t=0,r=C.length;t<r;t++){let r=T[t]*re;if(r>Cl)break;if(r<te)continue;let i=l+C[t]*re,o=u+w[t]*re,c=!1,f=!0;for(let e=0;e<z;e++){let t=b[e],n=h[t]-i,r=g[t]-o,s=n*n+r*r,l=a+_[v[t]];if(s<(l+1)*(l+1)){f=!1;break}let u=d+l-.3;s<=u*u&&(c=!0)}if(!c||!f)continue;let p=(i-l)/r,m=(o-u)/r;for(let e=0;e<B;e++){let t=x[e],n=t<0?-1-t:t,s=(t<0?E[n]:h[n])-l,c=(t<0?D[n]:g[n])-u,d=a+_[v[n]],y=s-(i-l),b=c-(o-u);if(y*y+b*b<(d+.04)*(d+.04)){f=!1;break}let S=s*p+c*m,C=s*m-c*p;if(S>0&&S<r&&C<d-.3&&C>.3-d){f=!1;break}}if(f){if(n){let t=i-this.anchorX[e],n=o-this.anchorZ[e];if(t*t+n*n>36)continue}if(E[e]=i,D[e]=o,!s){if(!this.inMap(i,o)||!ne.nav[as(ne.grid,E,D,e)]||(os[0]=l,os[1]=u,os[2]=i,os[3]=o,os[4]=ne.rCheck,!cs(ne.grid)))continue}else if(!this.inMap(i,o))continue;return this.fpState[e]=eu,this.fpFails[e]=0,eu}}return E[e]=H,D[e]=U,this.fpState[e]=ee,ee}fire(e,t,n){let r=this.kind[e];this.fired[e]=1,this.cooldownReady[e]=this.attackStart[e]+this.wCd[r],this.lastShot[e]=n;let i=this.wDelivery[r]===mc.Hitscan;if(this.emit(pc.Shot,e,t,+!i),i){let n=this.queueDamage(t,e,this.id[e],r,this.team[e]);n>=0&&(this.dqX[n]=this.px[t],this.dqZ[n]=this.pz[t],this.dqSX[n]=this.px[e],this.dqSZ[n]=this.pz[e])}else if(this.projCount<fu){let n=this.projCount++;this.jX[n]=this.px[e],this.jZ[n]=this.pz[e],this.jTX[n]=this.px[t],this.jTZ[n]=this.pz[t],this.jSX[n]=this.px[e],this.jSZ[n]=this.pz[e],this.jTarget[n]=t,this.jTargetId[n]=this.id[t],this.jOwner[n]=e,this.jOwnerId[n]=this.id[e],this.jKind[n]=r,this.jTeam[n]=this.team[e]}}queueDamage(e,t,n,r,i){let a=this.dqN;return a>=this.dqTarget.length?-1:(this.dqTarget[a]=e,this.dqOwner[a]=t,this.dqOwnerId[a]=n,this.dqKind[a]=r,this.dqTeam[a]=i,this.dqN=a+1,a)}stepProjectiles(){for(let e=0;e<this.projCount;e++){let t=this.jTarget[e];t>=0&&this.alive[t]&&this.id[t]===this.jTargetId[e]?(this.jTX[e]=this.px[t],this.jTZ[e]=this.pz[t]):t=-1;let n=this.jTX[e]-this.jX[e],r=this.jTZ[e]-this.jZ[e],i=Math.sqrt(n*n+r*r),a=this.wProjStep[this.jKind[e]];if(i<=a||a<=0){let n=this.queueDamage(t,this.jOwner[e],this.jOwnerId[e],this.jKind[e],this.jTeam[e]);n>=0&&(this.dqX[n]=this.jTX[e],this.dqZ[n]=this.jTZ[e],this.dqSX[n]=this.jSX[e],this.dqSZ[n]=this.jSZ[e]);let r=--this.projCount;e!==r&&(this.jX[e]=this.jX[r],this.jZ[e]=this.jZ[r],this.jTX[e]=this.jTX[r],this.jTZ[e]=this.jTZ[r],this.jSX[e]=this.jSX[r],this.jSZ[e]=this.jSZ[r],this.jTarget[e]=this.jTarget[r],this.jTargetId[e]=this.jTargetId[r],this.jOwner[e]=this.jOwner[r],this.jOwnerId[e]=this.jOwnerId[r],this.jKind[e]=this.jKind[r],this.jTeam[e]=this.jTeam[r]),e--}else this.jX[e]+=n/i*a,this.jZ[e]+=r/i*a}}applyDamage(e){for(let t=0;t<this.dqN;t++){let n=this.dqKind[t],r=this.wDamage[n],i=this.wSplashR[n],a=this.dqOwner[t];if(a>=0&&this.id[a]!==this.dqOwnerId[t]&&(a=-1),i<=0){let n=this.dqTarget[t];n>=0&&this.alive[n]&&(this.scr[bl]=r,this.hurt(n,t,a,e));continue}let o=this.dqX[t],s=this.dqZ[t],c=this.grid.half,l=this.gridRes,u=1/Sc,d=i+this.maxRadius+.2,f=Math.floor((o-d+c)*u),p=Math.floor((o+d+c)*u),m=Math.floor((s-d+c)*u),h=Math.floor((s+d+c)*u);f<0&&(f=0),m<0&&(m=0),p>=l&&(p=l-1),h>=l&&(h=l-1);let g=this.wSplashFriendly[n]===1,_=this.wSplashFall[n],v=this.dqTeam[t];for(let n=m;n<=h;n++)for(let c=f;c<=p;c++){let u=n*l+c;for(let n=this.gStart[u],c=this.gStart[u+1];n<c;n++){let c=this.gItems[n];if(!this.alive[c]||!g&&this.team[c]===v)continue;let l=this.px[c]-o,u=this.pz[c]-s,d=Math.sqrt(l*l+u*u)-this.kRadius[this.kind[c]];d>i||(d<0&&(d=0),this.scr[bl]=r*(1-(1-_)*d/i),this.hurt(c,t,a,e))}}}this.dqN=0}hurt(e,t,n,r){let i=this.scr[bl]-this.kArmor[this.kind[e]];i<.5&&(i=.5);let a=this.hp[e]-i;this.hp[e]=a>0?a:0;let o=this.emit(pc.Hit,e,n,0);if(o>=0){let n=this.events;n.x0[o]=this.dqSX[t],n.z0[o]=this.dqSZ[t],n.x1[o]=this.px[e],n.z1[o]=this.pz[e],n.value[o]=i}if(a<=0){this.alive[e]=0,this.state[e]=fc.Dead,this.stateTick[e]=r,this.vx[e]=0,this.vz[e]=0,this.unitCount--,this.deadList[this.deadCount++]=e,this.wakeReserves(e,r);let t=this.emit(pc.Death,e,n,0);if(t>=0){let n=this.events;n.x0[t]=this.px[e],n.z0[t]=this.pz[e],n.x1[t]=this.fx[e],n.z1[t]=this.fz[e]}}}follow(e,t){let n=this.kind[e],r=this.kSpeed[n],i=this.px[e],a=this.pz[e],o=this.destX[e]-i,s=this.destZ[e]-a,c=Math.sqrt(o*o+s*s);if(this.mob[e]=au,this.following[e]=1,this.setState(e,fc.Moving,t),c<=ol||r<=0){this.remainNow[e]=0;return}let l=this.kLayer[n],u,d,f,p;if(t>=this.directTick[e]){os[0]=i,os[1]=a,os[2]=this.destX[e],os[3]=this.destZ[e],os[4]=l.rCheck;let r=this.kAir[n]===1||cs(l.grid);this.directOK[e]=+!!r,this.directTick[e]=t+(r?8:4)}if(this.directOK[e])u=o,d=s,f=c,p=!0,this.remainNow[e]=c,this.remT[e]=c/r;else{let n=this.goalCell[e];if(this.scr[vl]=this.goalX[e],this.scr[yl]=this.goalZ[e],n<0||!this.steerField(e,l,n,t)){this.destX[e]=i,this.destZ[e]=a,this.remainNow[e]=0;return}u=this.scr[hl]-i,d=this.scr[gl]-a,f=Math.sqrt(u*u+d*d),p=!1;let r=this.destX[e]-this.goalX[e],o=this.destZ[e]-this.goalZ[e];if(this.remainNow[e]=this.scr[_l]+Math.sqrt(r*r+o*o),f<1e-6)return}let m=r*bc;p&&f<=m?(this.pvx[e]=u*yc,this.pvz[e]=d*yc,this.finalStep[e]=1):!p&&f<=m?(this.pvx[e]=u*yc,this.pvz[e]=d*yc):(this.pvx[e]=u/f*r,this.pvz[e]=d/f*r)}steerField(e,t,n,r){let i=t.grid,a=this.px[e],o=this.pz[e],s=this.scr[vl],c=this.scr[yl],l=t.nearest[as(i,this.px,this.pz,e)];if(l<0)return!1;let u=gs(t,n,r);if(!hs(t,u,l))return!1;let d=u.parent[l];if(d===n)this.scr[hl]=s,this.scr[gl]=c;else{this.scr[hl]=rs(i,d),this.scr[gl]=is(i,d);let e=this.scr[hl]-a,r=this.scr[gl]-o;if(e*e+r*r<16){let e=u.parent[d],r=e===n?s:rs(i,e),l=e===n?c:is(i,e);os[0]=a,os[1]=o,os[2]=r,os[3]=l,os[4]=t.rCheck,cs(i)&&(d=e,this.scr[hl]=r,this.scr[gl]=l)}}let f=this.scr[hl]-a,p=this.scr[gl]-o;return this.scr[_l]=u.g[d]*i.cs+Math.sqrt(f*f+p*p),!0}buildGrid(){let e=this.gridRes,t=this.grid.half,n=1/Sc,{gStart:r,gFill:i,gItems:a,gCell:o,alive:s,px:c,pz:l}=this,u=this.slotEnd;r.fill(0);for(let i=0;i<u;i++){if(!s[i])continue;let a=Math.floor((c[i]+t)*n),u=Math.floor((l[i]+t)*n);a<0?a=0:a>=e&&(a=e-1),u<0?u=0:u>=e&&(u=e-1);let d=u*e+a;o[i]=d,r[d+1]++}let d=e*e;for(let e=0;e<d;e++)r[e+1]+=r[e],i[e]=r[e];for(let e=0;e<u;e++)s[e]&&(a[i[o[e]]++]=e)}gather(e,t){let n=t===ml,r=t===ml?Cc:t===pl?2*this.maxRadius+2.3:2.4,i=this.px[e],a=this.pz[e],o=r*r,s=this.grid.half,c=this.gridRes,l=1/Sc,u=Math.floor((i-r+s)*l),d=Math.floor((i+r+s)*l),f=Math.floor((a-r+s)*l),p=Math.floor((a+r+s)*l);u<0&&(u=0),f<0&&(f=0),d>=c&&(d=c-1),p>=c&&(p=c-1);let{gStart:m,gItems:h,alive:g,px:_,pz:v,nbIdx:y,nbD2:b,nbKey:x,pvx:S,pvz:C,mob:w}=this,T=S[e],E=C[e],D=0;for(let t=f;t<=p;t++)for(let r=u;r<=d;r++){let s=t*c+r;for(let t=m[s],r=m[s+1];t<r;t++){let r=h[t];if(r===e||!g[r])continue;let s=_[r]-i,c=v[r]-a,l=s*s+c*c;if(l>=o)continue;let u=l,d;if(n&&w[r]===au&&T*S[r]+E*C[r]<0&&s*T+c*E>0&&(u=l*.2),D<wc)d=D++;else if(u>=x[D-1])continue;else d=D-1;for(;d>0&&x[d-1]>u;)x[d]=x[d-1],b[d]=b[d-1],y[d]=y[d-1],d--;x[d]=u,b[d]=l,y[d]=r}}return D}markAwake(){let{wake:e,alive:t,mob:n,vx:r,vz:i,gCell:a}=this,o=this.gridRes,s=Math.ceil((2*this.maxRadius+2.3)/Sc);e.fill(0);for(let c=0,l=this.slotEnd;c<l;c++){if(!t[c])continue;let l=n[c];if(l!==au&&(l!==iu||r[c]===0&&i[c]===0))continue;let u=a[c],d=u%o,f=(u-d)/o,p=d-s<0?0:d-s,m=d+s>=o?o-1:d+s,h=f-s<0?0:f-s,g=f+s>=o?o-1:f+s;for(let t=h;t<=g;t++)for(let n=p,r=t*o;n<=m;n++)e[r+n]=1}}neighbours(e){let t=this.tick,n=e*wc,{nbIdx:r,nbD2:i,nbc:a,px:o,pz:s,alive:c}=this;if(this.nbcTick[e]===t-1&&(e+t&1)==1){let t=this.nbcN[e],l=o[e],u=s[e],d=0;for(let e=0;e<t;e++){let t=a[n+e];if(!c[t])continue;let f=o[t]-l,p=s[t]-u;r[d]=t,i[d]=f*f+p*p,d++}return d}let l=this.gather(e,ml);for(let e=0;e<l;e++)a[n+e]=r[e];return this.nbcN[e]=l,this.nbcTick[e]=t,l}steer(e){let t=this.mob[e];if(this.nvx[e]=0,this.nvz[e]=0,this.softWant[e]=0,this.jam[e]=0,t===ou)return;let n=this.kind[e],r=this.kRadius[n],i=this.team[e],a=this.kAir[n],o=this.group[e],s=this.kSpeed[n],{px:c,pz:l,vx:u,vz:d,mob:f,nbIdx:p,nbD2:m,kRadius:h,kind:g,pvx:_,pvz:v,group:y}=this,b=c[e],x=l[e],S=u[e],C=d[e],w=_[e],T=v[e],E,D=0,O=!1;if(t===iu){if(!this.wake[this.gCell[e]])return;E=this.gather(e,pl);let t=!1,n=0,o=0,y=0;O=!1;let S=this.offPost[e]===1;for(let s=0;s<E;s++){let C=p[s];if(this.team[C]!==i||this.kAir[g[C]]!==a)continue;let w=b-c[C],T=x-l[C],E=Math.sqrt(m[s]),D=r+h[g[C]];if(f[C]===au){if(this.polite[C]&&!S)continue;let r=_[C],i=v[C],a=Math.sqrt(r*r+i*i);if(a<1e-6)continue;let s=r/a,c=i/a,l=w*s+T*c,u=s*T-c*w;this.polite[C]||(O=!0,E-D<.9&&(y=1));let d=D+.3,f=u<0?-u:u;if(l>-.3&&l<2.6&&f<d&&l-D<this.remT[C]*a){t=!0;let r=u>0?1:u<0||e+C&1?-1:1,i=1.25-f/d;n+=(-c*r+s*.15)*i,o+=(s*r+c*.15)*i}}else if(E-D<.15&&(u[C]!==0||d[C]!==0)){let e=w*u[C]+T*d[C];if(e>.3*E&&E>1e-6){t=!0;let r=Math.sqrt(u[C]*u[C]+d[C]*d[C]),i=.7*e/(E*r);n+=u[C]/r*i,o+=d[C]/r*i}}}if(this.softWant[e]=y,!t)return;D=y;let C=Math.sqrt(n*n+o*o);if(C>1e-6){let e=s*(C<1?C:1)/C;w=n*e,T=o*e}}else E=this.neighbours(e);let k=this.remT[e],A=w*w+T*T,j=this.soft,M=j[e],N=rc,P=D,F=0,I=!1;ic(),a||this.addWalls(e);for(let n=0;n<E;n++){let s=p[n];if(this.kAir[g[s]]!==a)continue;let E=f[s],D=this.team[s]===i,O=o!==0&&y[s]===o,L=r+h[g[s]],R,z;if(E===au){if(t===iu){if(!D||this.polite[s]&&!this.offPost[e])continue;R=1,z=el,this.remT[s]<z&&(z=this.remT[s])}else{R=.5,z=Tc;let e=_[s],t=v[s],r=w*e+T*t;r<0&&r*r>.09*A*(e*e+t*t)&&(c[s]-b)*w+(l[s]-x)*T>0&&(I=!0,D&&!O&&(P=1)),Math.sqrt(m[n])-L<.6&&(F=1)}}else E===iu&&D?(t===au?this.polite[e]?R=this.offPost[s]?tl:1:(R=tl,!O&&Math.sqrt(m[n])-L<.9&&(P=1)):R=.5,z=Ec):(R=1,z=Ec);D&&!O&&(L*=M>j[s]?M:j[s]),t===au&&k<z&&(z=k),z<bc&&(z=bc),N[0]=c[s]-b,N[1]=l[s]-x,N[2]=S,N[3]=C,N[4]=u[s],N[5]=d[s],N[6]=L+il,N[7]=1/z,N[8]=R,oc(yc,e<s?1:-1)}if(this.softWant[e]=P,this.jam[e]=F,I&&(this.nbcTick[e]=-1e5),I&&A>1e-9){let e=Math.sqrt(A),t=w-T*rl,n=T+w*rl,r=Math.sqrt(t*t+n*n);w=t/r*e,T=n/r*e}N[0]=w,N[1]=T,N[2]=s,dc();let L=nc[0],R=nc[1];t===iu&&(L*L+R*R<.05*.05?R=L=0:O?(this.settle[e]=3,this.patience[e]=30,this.calmTick[e]=this.tick,this.resigned[e]=0,this.swaps[e]=0):this.settle[e]===0&&(this.resigned[e]||(this.settle[e]=1,this.patience[e]=12))),this.polite[e]&&L*L+R*R<.05*.05&&(R=L=0);let z=this.kAccelDt[n];if(z!==1/0){let e=L-S,t=R-C,n=Math.sqrt(e*e+t*t);n>z&&(L=S+e/n*z,R=C+t/n*z)}this.nvx[e]=L,this.nvz[e]=R}addWalls(e){let t=this.px[e],n=this.pz[e],r=this.kRadius[this.kind[e]],i=this.grid,a=i.res,o=i.cs,s=i.half,c=i.blocked,l=(t+s)*i.invCs,u=(n+s)*i.invCs,d=Math.floor(l),f=Math.floor(u);if(d>=0&&f>=0&&d<a&&f<a&&i.clearance[f*a+d]>r+.75*o+.3)return;let p=r+.3,m=Math.floor(p*i.invCs)+1,h=this.kSpeed[this.kind[e]]*.5;for(let e=f-m;e<=f+m;e++)for(let t=d-m;t<=d+m;t++){if(t>=0&&e>=0&&t<a&&e<a&&!c[e*a+t])continue;let n=l<t?-1:+(l>t+1),i=u<e?-1:+(u>e+1);if(n===0&&i===0||n!==0&&i!==0&&(this.solid(t+n,e)||this.solid(t,e+i)))continue;let s=n<0?t:n>0?t+1:l,d=i<0?e:i>0?e+1:u,f=(l-s)*o,m=(u-d)*o,g=Math.sqrt(f*f+m*m);if(g>=p||g<1e-9)continue;let _=(r-g)*yc;_>h&&(_=h),rc[0]=f/g,rc[1]=m/g,rc[2]=_,ac()}}solid(e,t){let n=this.grid.res;return e<0||t<0||e>=n||t>=n||this.grid.blocked[t*n+e]===1}integrate(){let e=this.slotEnd,{alive:t,px:n,pz:r,ppx:i,ppz:a,nvx:o,nvz:s,vx:c,vz:l,mob:u,kRadius:d,kind:f,team:p,gStart:m,gItems:h,gCell:g,soft:_,group:v,polite:y,offPost:b}=this;for(let i=0;i<e;i++)t[i]&&(n[i]+=o[i]*bc,r[i]+=s[i]*bc);let x=this.gridRes;for(let i=0;i<e;i++){if(!t[i])continue;let e=g[i],a=e%x,o=(e-a)/x,s=d[f[i]],c=o>0?o-1:0,l=o<x-1?o+1:o,S=a>0?a-1:0,C=a<x-1?a+1:a;for(let e=c;e<=l;e++)for(let a=S;a<=C;a++){let o=e*x+a;for(let e=m[o],a=m[o+1];e<a;e++){let a=h[e];if(a<=i||!t[a]||this.kAir[f[a]]!==this.kAir[f[i]])continue;let o=p[i]===p[a],c=s+d[f[a]];o&&(v[i]===0||v[i]!==v[a])&&(c*=_[i]>_[a]?_[i]:_[a]);let l=n[a]-n[i],m=r[a]-r[i],g=l*l+m*m;if(g>=c*c)continue;let x=Math.sqrt(g),S=c-x;if(S<=ru)continue;x<1e-9&&(l=1,m=0,x=1);let C=u[i]===ou||u[i]===iu&&!o?0:1,w=u[a]===ou||u[a]===iu&&!o?0:1;C+w===0?(C=1,w=1):o&&u[i]!==u[a]&&(u[i]===au&&w?y[i]&&!b[a]?w=0:C=.25:u[a]===au&&C&&(y[a]&&!b[i]?C=0:w=.25));let T=(S-ru)*.8/(x*(C+w));n[i]-=l*T*C,r[i]-=m*T*C,n[a]+=l*T*w,r[a]+=m*T*w}}}for(let o=0;o<e;o++)t[o]&&(this.pushOutOfWalls(o),c[o]=(n[o]-i[o])*yc,l[o]=(r[o]-a[o])*yc)}pushOutOfWalls(e){let t=this.kRadius[this.kind[e]],n=this.grid,r=n.res,i=n.cs,a=n.half,o=n.blocked;if(this.kAir[this.kind[e]]){let n=a-t;this.px[e]<-n?this.px[e]=-n:this.px[e]>n&&(this.px[e]=n),this.pz[e]<-n?this.pz[e]=-n:this.pz[e]>n&&(this.pz[e]=n);return}let s=(this.px[e]+a)*n.invCs,c=(this.pz[e]+a)*n.invCs,l=Math.floor(s),u=Math.floor(c),d=l>=0&&u>=0&&l<r&&u<r;if(d&&n.clearance[u*r+l]>t+.75*i)return;if(!d||o[u*r+l]){let t=this.kLayer[this.kind[e]].nearest[as(n,this.px,this.pz,e)];t>=0&&(this.px[e]=rs(n,t),this.pz[e]=is(n,t));return}let f=t*n.invCs,p=Math.floor(f)+1,m=!1;for(let e=0;e<2;e++){for(let e=u-p;e<=u+p;e++)for(let t=l-p;t<=l+p;t++){if(t>=0&&e>=0&&t<r&&e<r&&!o[e*r+t])continue;let n=s<t?t:s>t+1?t+1:s,i=c<e?e:c>e+1?e+1:c,a=s-n,l=c-i,u=a*a+l*l;if(u>=f*f||u<1e-18)continue;let d=Math.sqrt(u),p=(f-d)/d;s+=a*p,c+=l*p,m=!0}if(!m)break;l=Math.floor(s),u=Math.floor(c)}m&&(this.px[e]=s*i-a,this.pz[e]=c*i-a)}post(e,t){let n=this.kind[e],r=this.mob[e],i=this.vx[e],a=this.vz[e],o=i*i+a*a;if(this.following[e]){let n=this.destX[e]-this.px[e],r=this.destZ[e]-this.pz[e],o=n*n+r*r,s=o<=ol*ol;if(!s){let n=this.remainNow[e];if(n<this.bestRemain[e]-.04)this.bestRemain[e]=n,this.stuck[e]=0;else{let n=++this.stuck[e],r=this.arriveR[e];if(this.jam[e]&&(this.jamTick[e]=t),n>cl&&o<r*r)s=!0;else if(n>(t-this.jamTick[e]<90?ul:ll)){let t=this.pvx[e],n=this.pvz[e];i*t+a*n>.5*(t*t+n*n)?this.stuck[e]=240:s=!0}}}if(s){let n=o>ol*ol&&this.stuck[e]<=ll,r=o>ol*ol&&!n,i=this.destX[e],a=this.destZ[e];this.finishOrder(e,t),r&&this.oType[e]===q.None&&(this.resigned[e]=1),n&&this.oType[e]===q.None&&!this.claimed(e,i,a)&&(this.anchorX[e]=i,this.anchorZ[e]=a,this.unsettle(e,t))}}else if(this.homing[e]){let n=this.anchorX[e]-this.px[e],r=this.anchorZ[e]-this.pz[e],i=n*n+r*r,a=Math.sqrt(i);a<=ol?(this.settle[e]=0,this.returning[e]=0):a<this.bestRemain[e]-.04?(this.bestRemain[e]=a,this.stuck[e]=0):++this.stuck[e]>20&&(this.returning[e]=0,this.calmTick[e]=t-15,--this.settle[e]===0&&this.resign(e))}let s=this.soft[e];this.softWant[e]?(s-=.05)<nl&&(s=nl):s<1&&(s+=.02)>1&&(s=1),this.soft[e]=s;let c=0,l=0,u=!1;if(this.wantFace[e])c=this.wfx[e],l=this.wfz[e],u=!0;else if(o>1){let e=Math.sqrt(o);c=i/e,l=a/e,u=!0}if(u){if(this.kTurnInstant[n])this.fx[e]=c,this.fz[e]=l;else{let t=this.fx[e],r=this.fz[e];if(t*c+r*l>=this.kTurnCos[n])this.fx[e]=c,this.fz[e]=l;else{let i=this.kTurnCos[n],a=t*l-r*c>=0?this.kTurnSin[n]:-this.kTurnSin[n],o=t*i-r*a,s=t*a+r*i,u=Math.sqrt(o*o+s*s);this.fx[e]=o/u,this.fz[e]=s/u}}}r===iu&&this.oType[e]===q.None&&this.setState(e,o>.25?fc.Moving:fc.Idle,t)}rand(){return pt(dt(this.seed,this.randCounter++))}};function _u(e){return new gu(e)}var vu={command:67,tactical:23,macro:3.6},yu=2.8,bu=82,xu=Math.PI/180;function Su(e){let t=u(Math.log(yu),Math.log(vu.tactical),Math.log(e));return l(11*xu,42*xu,t)}function Cu(e){return l(1.15,0,u(Math.log(yu),Math.log(12),Math.log(e)))}var wu=0;function Tu(e,t,n,r,i){let a=4*Math.LN2/Math.max(r,1e-5)/2,o=e-t,s=n+o*a,c=Math.exp(-a*i);return wu=c*(n-s*a*i),c*(o+s*i)+t}var Eu=class e{goalX=0;goalZ=0;goalDist=vu.tactical;goalYaw=0;x=0;z=0;dist=vu.tactical;yaw=0;groundY=0;vx=0;vz=0;vd=0;vyaw=0;vg=0;fovY=30*xu;near=.25;bound=180;aspect=16/9;eye=i.create();target=i.create();view=o.create();proj=o.create();viewProj=o.create();invViewProj=o.create();static UP=i.create(0,1,0);setPreset(e,t=!1){this.goalDist=vu[e],t&&this.snap()}lookAt(e,t,n=!1){this.goalX=e,this.goalZ=t,n&&this.snap()}snap(){this.x=this.goalX,this.z=this.goalZ,this.dist=this.goalDist,this.yaw=this.goalYaw,this.vx=this.vz=this.vd=this.vyaw=this.vg=0}pan(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);this.goalX+=-e*r+t*n,this.goalZ+=e*n+t*r,this.goalX=s(this.goalX,-this.bound,this.bound),this.goalZ=s(this.goalZ,-this.bound,this.bound)}zoomBy(e,t){let n=this.goalDist;if(this.goalDist=s(n*e,yu,bu),t){let e=1-this.goalDist/n;this.goalX=s(this.goalX+(t[0]-this.goalX)*e,-this.bound,this.bound),this.goalZ=s(this.goalZ+(t[2]-this.goalZ)*e,-this.bound,this.bound)}}update(n,r){let a=.07;this.x=Tu(this.x,this.goalX,this.vx,a,n),this.vx=wu,this.z=Tu(this.z,this.goalZ,this.vz,a,n),this.vz=wu,this.yaw=Tu(this.yaw,this.goalYaw,this.vyaw,a,n),this.vyaw=wu;let s=Tu(Math.log(this.dist),Math.log(this.goalDist),this.vd,.09,n);this.vd=wu,this.dist=Math.exp(s);let c=r?t(r,this.x,this.z):0;this.groundY=Tu(this.groundY,c,this.vg,.12,n),this.vg=wu;let l=Su(this.dist),u=this.groundY+Cu(this.dist),d=Math.cos(l)*this.dist,f=Math.sin(l)*this.dist,p=Math.sin(this.yaw),m=Math.cos(this.yaw);if(i.set(this.target,this.x,u,this.z),i.set(this.eye,this.x-p*d,u+f,this.z-m*d),r){let e=t(r,this.eye[0],this.eye[2])+.4;this.eye[1]<e&&(this.eye[1]=e)}o.lookAt(this.view,this.eye,this.target,e.UP),o.perspectiveReverseZ(this.proj,this.fovY,this.aspect,this.near),o.mul(this.viewProj,this.proj,this.view),o.invert(this.invViewProj,this.viewProj)}screenRay(e,t,n,r,a){let s=e/n*2-1,c=1-t/r*2;i.set(a,s,c,.5);let l=o.transformPoint(a,this.invViewProj,a);return i.sub(l,l,this.eye),i.normalize(l,l)}pickGround(n,r,a,o,s,c){let l=this.screenRay(n,r,a,o,e.tmp),u=this.eye;if(!c){if(l[1]>=-1e-5)return!1;let e=-u[1]/l[1];return i.addScaled(s,u,l,e),!0}let d=0,f=0,p=Math.max(.25,this.dist*.02),m=!1;for(;f<600;)if(d=f,f+=p,p*=1.03,u[1]+l[1]*f<t(c,u[0]+l[0]*f,u[2]+l[2]*f)){m=!0;break}if(!m)return!1;for(let e=0;e<24;e++){let e=(d+f)*.5;u[1]+l[1]*e<t(c,u[0]+l[0]*e,u[2]+l[2]*e)?f=e:d=e}return i.addScaled(s,u,l,(d+f)*.5),!0}static tmp=i.create();project(e,t,n,r){let i=this.viewProj,a=e[0],o=e[1],s=e[2],c=i[3]*a+i[7]*o+i[11]*s+i[15];return c<=1e-6?!1:(r[0]=((i[0]*a+i[4]*o+i[8]*s+i[12])/c*.5+.5)*t,r[1]=(.5-(i[1]*a+i[5]*o+i[9]*s+i[13])/c*.5)*n,r[2]=c,!0)}pixelsFor(e,t,n){return e/(2*Math.hypot(t[0]-this.eye[0],t[1]-this.eye[1],t[2]-this.eye[2])*Math.tan(this.fovY*.5))*n}},ed=3.4,td=.07,nd=.06,rd=[[16,8.2,1.7],[16,2.6,5]],id=class{count=0;inFlight=0;capacity;shooter;team;birth;started;sx;sy;sz;dx;dy;dz;ex;ey;ez;len;constructor(e){this.capacity=e,this.shooter=new Int32Array(e),this.team=new Uint8Array(e),this.birth=new Float32Array(e),this.started=new Uint8Array(e);let t=()=>new Float32Array(e);this.sx=t(),this.sy=t(),this.sz=t(),this.dx=t(),this.dy=t(),this.dz=t(),this.ex=t(),this.ey=t(),this.ez=t(),this.len=t()}clear(){this.count=0,this.inFlight=0}add(e,t,n,r,i,a){this.count>=this.capacity&&this.remove(0);let o=this.count++;this.shooter[o]=e,this.team[o]=t,this.birth[o]=n,this.started[o]=0,this.ex[o]=r,this.ey[o]=i,this.ez[o]=a}start(e,t,n,r){let i=this.ex[e]-t,a=this.ey[e]-n,o=this.ez[e]-r,s=Math.hypot(i,a,o);s>1e-4?(i/=s,a/=s,o/=s):(a=i=0,o=1),this.sx[e]=t,this.sy[e]=n,this.sz[e]=r,this.dx[e]=i,this.dy[e]=a,this.dz[e]=o,this.len[e]=s,this.started[e]=1}remove(e){let t=--this.count;e!==t&&(this.shooter[e]=this.shooter[t],this.team[e]=this.team[t],this.birth[e]=this.birth[t],this.started[e]=this.started[t],this.sx[e]=this.sx[t],this.sy[e]=this.sy[t],this.sz[e]=this.sz[t],this.dx[e]=this.dx[t],this.dy[e]=this.dy[t],this.dz[e]=this.dz[t],this.ex[e]=this.ex[t],this.ey[e]=this.ey[t],this.ez[e]=this.ez[t],this.len[e]=this.len[t])}life(e){return(this.len[e]+ed)/95+nd}emit(e,t,n){for(let t=this.count-1;t>=0;t--)this.started[t]&&e-this.birth[t]>this.life(t)&&this.remove(t);let r=t.data,i=n.data,a=0;for(let o=0;o<this.count;o++){if(!this.started[o])continue;let s=Math.max(0,e-this.birth[o]),c=rd[this.team[o]]??rd[0],l=this.sx[o],u=this.sy[o],d=this.sz[o],f=this.dx[o],p=this.dy[o],m=this.dz[o],h=this.len[o],g=s*95+.5,_=g<h?g:h,v=Math.max(0,g-ed);if(v<h&&a++,v<h&&t.count<t.capacity){let e=t.count++*12;r[e]=l+f*v,r[e+1]=u+p*v,r[e+2]=d+m*v,r[e+3]=.032,r[e+4]=l+f*_,r[e+5]=u+p*_,r[e+6]=d+m*_,r[e+7]=0,r[e+8]=c[0],r[e+9]=c[1],r[e+10]=c[2],r[e+11]=0}if(s<.07){let e=1-s/td;if(t.count<t.capacity){let n=t.count++*12;r[n]=l-f*.04,r[n+1]=u-p*.04,r[n+2]=d-m*.04,r[n+3]=.1,r[n+4]=l+f*.46,r[n+5]=u+p*.46,r[n+6]=d+m*.46,r[n+7]=1,r[n+8]=22*e,r[n+9]=13*e,r[n+10]=4.5*e,r[n+11]=0}if(n.count<n.capacity){let t=n.count++*8;i[t]=l+f*.25,i[t+1]=u+p*.25+.05,i[t+2]=d+m*.25,i[t+3]=4.5,i[t+4]=5.5*e,i[t+5]=3.4*e,i[t+6]=1.3*e,i[t+7]=0}}let y=s-h/95;if(y>=0&&y<.06&&t.count<t.capacity){let e=1-y/nd,n=t.count++*12,i=this.ex[o],a=this.ey[o],s=this.ez[o];r[n]=i-f*.18,r[n+1]=a-p*.18,r[n+2]=s-m*.18,r[n+3]=.07,r[n+4]=i+f*.1,r[n+5]=a+p*.1,r[n+6]=s+m*.1,r[n+7]=1,r[n+8]=c[0]*.9*e,r[n+9]=c[1]*.9*e,r[n+10]=c[2]*.9*e,r[n+11]=0}}this.inFlight=a}},ad=.55,od={Move:0,Attack:1,Patrol:2},sd=class{count=0;capacity;x;y;z;birth;kind;constructor(e=16){this.capacity=e,this.x=new Float32Array(e),this.y=new Float32Array(e),this.z=new Float32Array(e),this.birth=new Float32Array(e),this.kind=new Uint8Array(e)}clear(){this.count=0}add(e,t,n,r,i){this.count>=this.capacity&&this.remove(0);let a=this.count++;this.x[a]=e,this.y[a]=t,this.z[a]=n,this.kind[a]=r,this.birth[a]=i}remove(e){let t=--this.count;for(let n=e;n<t;n++)this.x[n]=this.x[n+1],this.y[n]=this.y[n+1],this.z[n]=this.z[n+1],this.kind[n]=this.kind[n+1],this.birth[n]=this.birth[n+1]}prune(e){for(let t=this.count-1;t>=0;t--)e-this.birth[t]>.55&&this.remove(t)}progress(e,t){let n=(t-this.birth[e])/ad;return n<0?0:n>1?1:n}},cd=class{sat;res;cell;half;hf;constructor(e,t,n=null){let r=e.res;this.res=r,this.cell=e.cell,this.half=t*.5,this.hf=n;let i=this.sat=new Int32Array((r+1)*(r+1));for(let t=0;t<r;t++){let n=0;for(let a=0;a<r;a++)n+=+!e.data[t*r+a],i[(t+1)*(r+1)+a+1]=i[t*(r+1)+a+1]+n}}blockedIn(e,t,n,r=n){let i=this.res,a=Math.floor((e-n+this.half)/this.cell),o=Math.floor((e+n+this.half)/this.cell),s=Math.floor((t-r+this.half)/this.cell),c=Math.floor((t+r+this.half)/this.cell),l=Math.max(0,a),u=Math.max(0,s),d=Math.min(i-1,o),f=Math.min(i-1,c),p=(o-a+1)*(c-s+1);if(d<l||f<u)return p;let m=this.sat,h=i+1,g=(d-l+1)*(f-u+1);return m[(f+1)*h+d+1]-m[u*h+d+1]-m[(f+1)*h+l]+m[u*h+l]+(p-g)}relief(e,n,r,i=r){if(!this.hf)return 0;let a=1/0,o=-1/0;for(let s=-3;s<=3;s++)for(let c=-3;c<=3;c++){let l=t(this.hf,e+c*r/3,n+s*i/3);l<a&&(a=l),l>o&&(o=l)}return o-a}find(e,t,n,r,i,a,o){let s=Math.ceil(a/2),c=1/0,l=!1;for(let a=-s;a<=s;a++)for(let u=-s;u<=s;u++){let d=u*u+a*a;if(d>=c||d>s*s)continue;let f=e+u*2,p=t+a*2;this.blockedIn(f,p,n,r)>0||this.relief(f,p,n,r)>i||(c=d,o[0]=f,o[1]=p,l=!0)}return l}};function ld(e,t,n,r,i,a,o=1/0){let s=e.res,c=t*.5,l=t=>Math.floor((t+c)/e.cell),u=l(n),d=l(r),f=l(i),p=l(a),m=(e,t)=>e>=0&&t>=0&&e<s&&t<s;if(!m(u,d)||!m(f,p)||!e.data[d*s+u]||!e.data[p*s+f])return 1/0;let h=new Int32Array(s*s).fill(-1),g=new Int32Array(s*s),_=o/e.cell,v=0,y=0;h[d*s+u]=0,g[y++]=d*s+u;let b=p*s+f;for(;v<y;){let t=g[v++],n=h[t];if(t===b)return n*e.cell;if(n>=_)continue;let r=t%s,i=(t-r)/s;r>0&&e.data[t-1]&&h[t-1]<0&&(h[t-1]=n+1,g[y++]=t-1),r<s-1&&e.data[t+1]&&h[t+1]<0&&(h[t+1]=n+1,g[y++]=t+1),i>0&&e.data[t-s]&&h[t-s]<0&&(h[t-s]=n+1,g[y++]=t-s),i<s-1&&e.data[t+s]&&h[t+s]<0&&(h[t+s]=n+1,g[y++]=t+s)}return 1/0}function ud(e,t,n,r,i,a,o,s){let c=Math.ceil(e/t),l=o,u=-a;for(let d=0;d<e;d++){let e=d%t,f=Math.floor(d/t),p=(e-(t-1)/2)*n,m=((c-1)/2-f)*n;s[d*2]=r+l*p+a*m,s[d*2+1]=i+u*p+o*m}}var dd=n,fd={None:0,Alive:1,Corpse:2},pd=1.2,md=class{world;hf;map;maxUnits;open;sim;view;conversion;onConversion=null;pending=[];simMs=0;volleyTick=-1e3;shotsThisTick=0;vis;visId;visTeam;fresh;shot;hit;hitDirX;hitDirZ;hitTime;deathTime;deathX;deathZ;deathYaw;selected;selectedCount=0;selTime;hovered=-1;activeGroup=-1;rx;ry;rz;groups=[];groupCount=new Int32Array(10);tracers=new id(512);markers=new sd(16);renderT=0;scratch;constructor(e,t=512){this.world=e,this.hf=e.height,this.maxUnits=t,this.map={size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},this.open=new cd(e.walk,e.size,e.height);let n=()=>new Uint8Array(t),r=()=>new Float32Array(t);this.vis=n(),this.visId=new Int32Array(t),this.visTeam=n(),this.fresh=n(),this.shot=n(),this.hit=n(),this.hitDirX=r(),this.hitDirZ=r(),this.hitTime=r(),this.deathTime=r(),this.deathX=r(),this.deathZ=r(),this.deathYaw=r(),this.selected=n(),this.selTime=r(),this.rx=r(),this.ry=r(),this.rz=r();for(let e=0;e<10;e++)this.groups.push(new Int32Array(t));this.scratch=new Float32Array(t*2),this.reset(1)}reset(e){this.sim=_u({map:this.map,seed:e,maxUnits:this.maxUnits}),this.view=this.sim.view,this.conversion=br(this.world);for(let e of this.world.starts)this.conversion.addSource(e.x,e.z,e.team,34);this.onConversion?.(this.conversion),this.pending.length=0,this.vis.fill(0),this.fresh.fill(0),this.shot.fill(0),this.hit.fill(0),this.hitTime.fill(-1),this.selected.fill(0),this.selectedCount=0,this.groupCount.fill(0),this.hovered=-1,this.activeGroup=-1,this.tracers.clear(),this.markers.clear(),this.renderT=0,this.simMs=0,this.volleyTick=-1e3}groundY(e,n){return t(this.hf,e,n)}spawn(e,t,n){let r=this.sim.spawn(_c.Rush,e,t,n);return r>=0&&this.occupy(this.sim.slotOf(r),r,e),r}occupy(e,t,n){e<0||(this.vis[e]=fd.Alive,this.visId[e]=t,this.visTeam[e]=n,this.fresh[e]=1,this.shot[e]=0,this.hit[e]=0,this.hitTime[e]=-1,this.selected[e]&&(this.selected[e]=0,this.selectedCount--))}spawnSquad(e,t,n,r,i,a,o=6,s=1.5){let c=this.scratch;ud(t,o,s,n,r,i,a,c);let l=new Int32Array(t),u=0;for(let n=0;n<t;n++){let t=c[n*2],r=c[n*2+1];if(this.open.blockedIn(t,r,.45)>0)continue;let i=this.spawn(e,t,r);i>=0&&(l[u++]=i)}return l.subarray(0,u)}animSeed(e){return dt(this.visId[e],this.sim.seed)}issue(e){this.pending.push(e)}get pendingCommands(){return this.pending.length}step(){let e=performance.now(),t=this.sim;t.step(this.pending.length>0?this.pending:void 0),this.pending.length=0,this.conversion.step();let n=(t.tick-1)*dd,r=t.events,i=this.view,a=0;for(let e=0;e<r.count;e++){let t=r.unitSlot[e];switch(r.type[e]){case pc.Spawn:(this.vis[t]!==fd.Alive||this.visId[t]!==r.unit[e])&&this.occupy(t,r.unit[e],i.team[t]);break;case pc.Shot:{this.shot[t]=1,a++;let o=r.x1[e],s=r.z1[e];this.tracers.add(t,i.team[t],n,o,this.groundY(o,s)+pd,s);break}case pc.Hit:{let i=r.x1[e]-r.x0[e],a=r.z1[e]-r.z0[e],o=Math.hypot(i,a);o>1e-5?(i/=o,a/=o):(i=0,a=0),this.hit[t]=1,this.hitDirX[t]=i,this.hitDirZ[t]=a,this.hitTime[t]=n;break}case pc.Death:this.vis[t]===fd.Alive&&(this.vis[t]=fd.Corpse,this.deathTime[t]=n,this.deathX[t]=r.x0[e],this.deathZ[t]=r.z0[e],this.deathYaw[t]=Math.atan2(r.x1[e],r.z1[e]),this.selected[t]&&(this.selected[t]=0,this.selectedCount--))}}this.shotsThisTick=a,a>=4&&(this.volleyTick=t.tick),this.simMs=performance.now()-e}release(e){this.vis[e]===fd.Corpse&&(this.vis[e]=fd.None)}clearSelection(){this.activeGroup=-1,this.selectedCount>0&&(this.selected.fill(0),this.selectedCount=0)}setSelected(e,t){this.vis[e]===fd.Alive&&this.selected[e]===1!==t&&(this.selected[e]=+!!t,this.selectedCount+=t?1:-1,t&&(this.selTime[e]=this.renderT))}selectIds(e,t=e.length){this.clearSelection();for(let n=0;n<t;n++){let t=this.sim.slotOf(e[n]);t>=0&&this.setSelected(t,!0)}}selectionIds(){let e=new Int32Array(this.selectedCount),t=0,n=this.view.slotEnd;for(let r=0;r<n&&t<e.length;r++)this.selected[r]&&this.vis[r]===fd.Alive&&(e[t++]=this.visId[r]);return t===e.length?e:e.subarray(0,t)}assignGroup(e){let t=this.groups[e],n=0,r=this.view.slotEnd;for(let e=0;e<r;e++)this.selected[e]&&this.vis[e]===fd.Alive&&(t[n++]=this.visId[e]);this.groupCount[e]=n}recallGroup(e){let t=this.groups[e],n=0;for(let r=0;r<this.groupCount[e];r++)this.sim.slotOf(t[r])>=0&&(t[n++]=t[r]);return this.groupCount[e]=n,n!==0&&(this.selectIds(t,n),this.activeGroup=e,!0)}idleCount(e){let t=0,n=this.view,r=n.slotEnd;for(let i=0;i<r;i++)n.alive[i]&&n.team[i]===e&&n.state[i]===fc.Idle&&n.order[i]===q.None&&t++;return t}selectIdle(e){this.clearSelection();let t=this.view,n=t.slotEnd;for(let r=0;r<n;r++)t.alive[r]&&t.team[r]===e&&t.state[r]===fc.Idle&&t.order[r]===q.None&&this.setSelected(r,!0)}selectionCentre(e){let t=0,n=0,r=0,i=this.view.slotEnd;for(let e=0;e<i;e++)this.selected[e]&&this.vis[e]===fd.Alive&&(n+=this.view.x[e],r+=this.view.z[e],t++);return t!==0&&(e[0]=n/t,e[1]=0,e[2]=r/t,!0)}aliveOf(e){let t=0,n=this.view.slotEnd;for(let r=0;r<n;r++)this.view.alive[r]&&this.view.team[r]===e&&t++;return t}},J=new Float64Array(53),Y=new Float64Array(24),hd=Math.PI*2;function gd(e){return(e>Math.PI||e<-Math.PI)&&(e-=hd*Math.round(e/hd)),e}function _d(e,t,n){return e<t?t:e>n?n:e}function vd(e){return e<0?0:e>1?1:e}function yd(e){return(e=e<0?0:e>1?1:e)*e*(3-2*e)}function bd(e,t,n){return yd((n-e)/(t-e))}function xd(e,t,n){return e+(t-e)*n}function Sd(e,t,n,r,i){if(r>=.999){let r=Math.exp(-n*i);e[t]=r*(1+n*i),e[t+1]=r*i,e[t+2]=-r*n*n*i,e[t+3]=r*(1-n*i)}else{let a=n*Math.sqrt(1-r*r),o=Math.exp(-r*n*i),s=Math.cos(a*i),c=Math.sin(a*i),l=r*n/a;e[t]=o*(s+l*c),e[t+1]=o*c/a,e[t+2]=-o*c*n*n/a,e[t+3]=o*(s-l*c)}}function Cd(e,t,n,r,i){let a=J[39],o=e[t]-a,s=e[n];e[t]=a+r[i]*o+r[i+1]*s,e[n]=r[i+2]*o+r[i+3]*s}function wd(e,t,n,r){e[t]=n[r],e[t+1]=n[r+1],e[t+2]=n[r+2],e[t+3]=n[r+3]}function Td(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function Ed(e,t,n,r,i,a){let o=-n[r],s=-n[r+1],c=-n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];e[t]=l*u+o*p+s*f-c*d,e[t+1]=l*d-o*f+s*p+c*u,e[t+2]=l*f+o*d-s*u+c*p,e[t+3]=l*p-o*u-s*d-c*f}function ef(e,t,n,r){let i=J[33],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o-l*a,e[t+1]=u*a+c*o,e[t+2]=l*o+s*a,e[t+3]=u*o-c*a}function tf(e,t,n,r){let i=J[34],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=u*a+s*o,e[t+1]=c*o+l*a,e[t+2]=l*o-c*a,e[t+3]=u*o-s*a}function nf(e,t,n,r){let i=J[35],a=Math.sin(i*.5),o=Math.cos(i*.5),s=n[r],c=n[r+1],l=n[r+2],u=n[r+3];e[t]=s*o+c*a,e[t+1]=c*o-s*a,e[t+2]=u*a+l*o,e[t+3]=u*o-l*a}function rf(e,t,n,r){let i=J[36],a=J[37],o=Math.sqrt(i*i+a*a);if(o<1e-6){(e!==n||t!==r)&&wd(e,t,n,r);return}let s=Math.sin(o*.5)/o,c=Math.cos(o*.5),l=a*s,u=-i*s,d=n[r],f=n[r+1],p=n[r+2],m=n[r+3];e[t]=c*d+l*m-u*f,e[t+1]=c*f+u*d-l*p,e[t+2]=c*p+l*f+u*m,e[t+3]=c*m-l*d-u*p}function af(e,t){let n=J[38];e[t]=0,e[t+1]=Math.sin(n*.5),e[t+2]=0,e[t+3]=Math.cos(n*.5)}function of(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=e[t+3],o=Math.sqrt(n*n+r*r+i*i+a*a);if(o>1e-12){let s=1/o;e[t]=n*s,e[t+1]=r*s,e[t+2]=i*s,e[t+3]=a*s}else e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=1}function sf(e,t,n,r,i,a){let o=J[52],s=n[r]*i[a]+n[r+1]*i[a+1]+n[r+2]*i[a+2]+n[r+3]*i[a+3]<0?-o:o,c=1-o;e[t]=n[r]*c+i[a]*s,e[t+1]=n[r+1]*c+i[a+1]*s,e[t+2]=n[r+2]*c+i[a+2]*s,e[t+3]=n[r+3]*c+i[a+3]*s,of(e,t)}function cf(e,t){let n=J[0],r=J[1],i=J[2],a=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);Y[0]=n+c*l+(o*d-s*u),Y[1]=r+c*u+(s*l-a*d),Y[2]=i+c*d+(a*u-o*l)}function lf(e,t){let n=J[3],r=J[4],i=J[5],a=-e[t],o=-e[t+1],s=-e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);Y[0]=n+c*l+(o*d-s*u),Y[1]=r+c*u+(s*l-a*d),Y[2]=i+c*d+(a*u-o*l)}function uf(e,t){let n=J[43],r=J[44],i=J[45],a=J[46],o=J[47],s=J[48],c=J[49],l=J[50],u=J[51],d=n+o+u;if(d>0){let n=Math.sqrt(d+1)*2;e[t+3]=.25*n,e[t]=(s-l)/n,e[t+1]=(c-i)/n,e[t+2]=(r-a)/n}else if(n>o&&n>u){let d=Math.sqrt(1+n-o-u)*2;e[t+3]=(s-l)/d,e[t]=.25*d,e[t+1]=(a+r)/d,e[t+2]=(c+i)/d}else if(o>u){let d=Math.sqrt(1+o-n-u)*2;e[t+3]=(c-i)/d,e[t]=(a+r)/d,e[t+1]=.25*d,e[t+2]=(l+s)/d}else{let d=Math.sqrt(1+u-n-o)*2;e[t+3]=(r-a)/d,e[t]=(c+i)/d,e[t+1]=(l+s)/d,e[t+2]=.25*d}}var df=new Float64Array(576);function ff(e,t,n,r,i,a,o){let s=Math.hypot(t,n,r);t/=s,n/=s,r/=s;let c=i*t+a*n+o*r;i-=t*c,a-=n*c,o-=r*c,s=Math.hypot(i,a,o),i/=s,a/=s,o/=s;let l=e*9;df[l]=t,df[l+1]=n,df[l+2]=r,df[l+3]=i,df[l+4]=a,df[l+5]=o,df[l+6]=n*o-r*a,df[l+7]=r*i-t*o,df[l+8]=t*a-n*i}function pf(e,t,n){let r=J[6],i=J[7],a=J[8],o=J[9],s=J[10],c=J[11],l=o*r+s*i+c*a;o-=r*l,s-=i*l,c-=a*l;let u=Math.sqrt(o*o+s*s+c*c);if(u<1e-6){Math.abs(i)<.9?(o=-a,s=0,c=r):(o=1,c=s=0);let e=o*r+s*i+c*a;o-=r*e,s-=i*e,c-=a*e,u=Math.sqrt(o*o+s*s+c*c)}o/=u,s/=u,c/=u;let d=i*c-a*s,f=a*o-r*c,p=r*s-i*o,m=n*9,h=df,g=h[m],_=h[m+1],v=h[m+2],y=h[m+3],b=h[m+4],x=h[m+5],S=h[m+6],C=h[m+7],w=h[m+8];J[43]=r*g+o*y+d*S,J[44]=i*g+s*y+f*S,J[45]=a*g+c*y+p*S,J[46]=r*_+o*b+d*C,J[47]=i*_+s*b+f*C,J[48]=a*_+c*b+p*C,J[49]=r*v+o*x+d*w,J[50]=i*v+s*x+f*w,J[51]=a*v+c*x+p*w,uf(e,t)}function mf(){let e=J[12],t=J[13],n=J[14],r=J[15],i=J[16],a=J[17],o=J[18],s=J[19],c=J[20],l=J[21],u=J[22],d=J[23],f=r-e,p=i-t,m=a-n,h=Math.sqrt(f*f+p*p+m*m),g=o+s;if(Y[9]=h/g,h<1e-6)f=0,p=-1,m=0,h=1e-6;else{let e=1/h;f*=e,p*=e,m*=e}let _=Math.abs(o-s)+.02,v=g*d,y=h<_?_:h>v?v:h,b=c*f+l*p+u*m,x=c-f*b,S=l-p*b,C=u-m*b,w=Math.sqrt(x*x+S*S+C*C);w<1e-5&&(Math.abs(p)<.9?(x=-f*p,S=1-p*p,C=-m*p):(x=1-f*f,S=-p*f,C=-m*f),w=Math.sqrt(x*x+S*S+C*C)),x/=w,S/=w,C/=w;let T=(o*o+y*y-s*s)/(2*o*y),E=o*T,D=o*Math.sqrt(Math.max(0,1-T*T));Y[0]=e+f*E+x*D,Y[1]=t+p*E+S*D,Y[2]=n+m*E+C*D,Y[3]=e+f*y,Y[4]=t+p*y,Y[5]=n+m*y,Y[6]=x,Y[7]=S,Y[8]=C}function hf(e,t,n,r,i,a,o,s,c){J[6]=r,J[7]=i,J[8]=a,J[9]=o,J[10]=s,J[11]=c,pf(e,t,n)}var gf=[{name:`cape_l`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[.14,1.45,-.095],dir:[.04,-1,-.09]},{name:`cape_c`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[0,1.47,-.115],dir:[0,-1,-.1]},{name:`cape_r`,kind:`cape`,parent:`chest`,segments:5,segLen:.16,origin:[-.14,1.45,-.095],dir:[-.04,-1,-.09]},{name:`hair`,kind:`hair`,parent:`head`,segments:3,segLen:.075,origin:[0,1.71,-.085],dir:[0,-.45,-.9]}],_f=[[`root`,null,0,0,0],[`pelvis`,`root`,0,1,0],[`spine`,`pelvis`,0,1.12,.005],[`chest`,`spine`,0,1.27,0],[`neck`,`chest`,0,1.49,-.01],[`head`,`neck`,0,1.57,0],[`clavicle_l`,`chest`,.03,1.44,0],[`upperarm_l`,`clavicle_l`,.19,1.45,-.01],[`forearm_l`,`upperarm_l`,.376,1.228,-.01],[`hand_l`,`forearm_l`,.543,1.029,-.01],[`clavicle_r`,`chest`,-.03,1.44,0],[`upperarm_r`,`clavicle_r`,-.19,1.45,-.01],[`forearm_r`,`upperarm_r`,-.376,1.228,-.01],[`hand_r`,`forearm_r`,-.543,1.029,-.01],[`thigh_l`,`pelvis`,.095,.97,0],[`shin_l`,`thigh_l`,.1,.52,.01],[`foot_l`,`shin_l`,.1,.09,-.015],[`toe_l`,`foot_l`,.1,.025,.115],[`thigh_r`,`pelvis`,-.095,.97,0],[`shin_r`,`thigh_r`,-.1,.52,.01],[`foot_r`,`shin_r`,-.1,.09,-.015],[`toe_r`,`foot_r`,-.1,.025,.115],[`weapon`,`hand_r`,-.543,1.029,-.01]];for(let e of gf){let t=Math.hypot(e.dir[0],e.dir[1],e.dir[2]);for(let n=0;n<e.segments;n++){let r=n*e.segLen/t;_f.push([`${e.name}_${n}`,n===0?e.parent:`${e.name}_${n-1}`,e.origin[0]+e.dir[0]*r,e.origin[1]+e.dir[1]*r,e.origin[2]+e.dir[2]*r])}}var vf=_f.map(e=>e[0]),yf=Object.fromEntries(_f.map((e,t)=>[e[0],t]));function bf(e=1){let t=_f.length,n=new Int16Array(t),r=new Float32Array(t*3);for(let i=0;i<t;i++){let[,t,a,o,s]=_f[i];n[i]=t===null?-1:yf[t],r[i*3]=a*e,r[i*3+1]=o*e,r[i*3+2]=s*e}return{names:vf.slice(),parents:n,restPos:r}}var xf=bf(1),Sf=xf.names.length,Cf=yf.root,wf=yf.pelvis,Tf=yf.spine,Ef=yf.chest,ep=yf.neck,tp=yf.head,np=yf.clavicle_l,rp=yf.upperarm_l,ip=yf.forearm_l,ap=yf.hand_l,op=yf.clavicle_r,sp=yf.upperarm_r,cp=yf.forearm_r,lp=yf.hand_r,up=yf.thigh_l,dp=yf.shin_l,fp=yf.foot_l,pp=yf.toe_l,mp=yf.thigh_r,hp=yf.shin_r,gp=yf.foot_r,_p=yf.toe_r,vp=yf.weapon,yp=new Float64Array(Sf*3),bp=new Float64Array(Sf*3);for(let e=0;e<Sf;e++){let t=xf.parents[e];for(let n=0;n<3;n++)yp[e*3+n]=xf.restPos[e*3+n],bp[e*3+n]=xf.restPos[e*3+n]-(t>=0?xf.restPos[t*3+n]:0)}var xp=(e,t)=>Math.hypot(yp[e*3]-yp[t*3],yp[e*3+1]-yp[t*3+1],yp[e*3+2]-yp[t*3+2]),Sp=xp(up,dp),Cp=xp(dp,fp),wp=Sp+Cp,Tp=xp(rp,ip),Ep=xp(ip,ap);Tp+Ep;var em=yp[fp*3+1]-yp[pp*3+1],tm=yp[fp*3+2]-yp[pp*3+2],nm=yp[pp*3+1],rm=Math.hypot(em,tm),im=Math.atan2(em,-tm),am=-nm,om=-.2,sm=yp[up*3]-yp[wf*3],cm=yp[up*3+1]-yp[wf*3+1],lm=yp[up*3+2]-yp[wf*3+2],um={boreY:.05,muzzle:[0,.05,.5],stock:[0,.028,-.27],foregrip:[0,.005,.235],sightY:.105};function dm(e,t,n,r,i,a){ff(e,yp[n*3]-yp[t*3],yp[n*3+1]-yp[t*3+1],yp[n*3+2]-yp[t*3+2],r,i,a)}dm(0,up,dp,0,0,1),dm(1,dp,fp,0,0,1),dm(2,mp,hp,0,0,1),dm(3,hp,gp,0,0,1),dm(4,rp,ip,0,0,-1),dm(5,ip,ap,0,0,-1),dm(6,sp,cp,0,0,-1),dm(7,cp,lp,0,0,-1),ff(11,0,1,0,1,0,0),ff(14,0,1,0,1,0,0),ff(12,0,-em,-tm,1,0,0),ff(13,0,0,1,0,1,0);var fm=yp[ap*3]-yp[ip*3],pm=yp[ap*3+1]-yp[ip*3+1],mm=Math.hypot(fm,pm),hm=fm/mm,gm=pm/mm;ff(9,hm,gm,0,gm,-hm,0),ff(10,-hm,gm,0,-gm,-hm,0);var _m=new Float64Array(4),vm=new Float64Array(4);hf(_m,0,10,0,.42,.9075,1,0,0),hf(vm,0,9,-.62,.12,.775,.1,1,0);var ym=new Float64Array([-_m[0],-_m[1],-_m[2],_m[3]]),bm=new Float64Array([-hm*.078-gm*.028,gm*.078-hm*.028,0]),xm=new Float64Array([hm*.07+gm*.028,gm*.07-hm*.028,0]),Sm=[];{let e=0,t=0;for(let n of gf){let r=Math.hypot(n.dir[0],n.dir[1],n.dir[2]),i=yf[n.parent];Sm.push({kind:n.kind===`cape`?0:1,bone0:yf[`${n.name}_0`],segs:n.segments,segLen:n.segLen,parent:i,ax:n.origin[0]-yp[i*3],ay:n.origin[1]-yp[i*3+1],az:n.origin[2]-yp[i*3+2],dx:n.dir[0]/r,dy:n.dir[1]/r,dz:n.dir[2]/r,p0:e,col:n.kind===`cape`?t++:-1}),e+=n.segments+1}}var Cm=Sm.reduce((e,t)=>e+t.segs+1,0),wm=Sm.filter(e=>e.kind===0),Tm=Math.min(...Sm.map(e=>e.bone0));Sm.reduce((e,t)=>e+t.segs,0);var Em=new Float64Array(Cm*3);for(let e of Sm)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*3;Em[n]=yp[e.parent*3]+e.ax+e.dx*e.segLen*t,Em[n+1]=yp[e.parent*3+1]+e.ay+e.dy*e.segLen*t,Em[n+2]=yp[e.parent*3+2]+e.az+e.dz*e.segLen*t}var eh=new Float64Array(3);function th(e,t,n,r){let i=wm[n>0?n-1:n],a=wm[n<wm.length-1?n+1:n],o=r+1<=i.segs?r+1:i.segs,s=r+1<=a.segs?r+1:a.segs,c=t+(i.p0+r)*3,l=t+(i.p0+o)*3,u=t+(a.p0+r)*3,d=t+(a.p0+s)*3;eh[0]=e[c]+e[l]-e[u]-e[d],eh[1]=e[c+1]+e[l+1]-e[u+1]-e[d+1],eh[2]=e[c+2]+e[l+2]-e[u+2]-e[d+2]}for(let e of Sm)for(let t=0;t<e.segs;t++){let n=16+(e.bone0+t-Tm);e.kind===0&&wm.length>1?(th(Em,0,e.col,t),ff(n,e.dx,e.dy,e.dz,eh[0],eh[1],eh[2])):ff(n,e.dx,e.dy,e.dz,1,0,0)}var nh=1/60,rh=Cm,ih=1.15,ah=24,oh=1.5,sh=9.4,ch=.06,lh=-.07,uh=.26,dh=Sm.length,fh=0,ph=1,mh=2,hh=3,gh=4,_h=5,vh=6,yh=7,bh=8,xh=9,Sh=10,Ch=11,wh=12,Th=13,Eh=14,eg=Eh+dh,tg=[[fh,ph,.118],[mh,hh,.095],[gh,_h,.095],[vh,yh,.066],[bh,xh,.066],[Sh,Ch,.105],[wh,Th,.105],[fh,fh,.155]],ng=new Int32Array(tg.map(e=>e[0]*3)),rg=new Int32Array(tg.map(e=>e[1]*3)),ig=new Float64Array(tg.map(e=>e[2])),ag=new Float64Array(rh),og=new Int32Array(rh),sg=new Int32Array(rh),cg=new Int32Array(rh+1),lg=[],ug=new Int32Array(rh),dg=new Int32Array(rh),fg=new Int32Array(rh),pg=new Int32Array(rh);for(let e=0;e<dh;e++){let t=Sm[e];for(let n=0;n<=t.segs;n++){let r=t.p0+n;if(ag[r]=n===0?0:1,og[r]=e,sg[r]=n,cg[r]=lg.length,ug[r]=t.p0+Math.max(0,n-1),dg[r]=t.p0+Math.min(t.segs,n+1),fg[r]=r,pg[r]=r,t.kind===0&&n>0){let e=Em[t.p0*3]>.03?1:Em[t.p0*3]<-.03?-1:0;e>=0&&lg.push(1),e<=0&&lg.push(2),lg.push(0),e>0&&n<=3&&lg.push(3),e<0&&n<=3&&lg.push(4),n>=2&&lg.push(7),n>=3&&(e>=0&&lg.push(5),e<=0&&lg.push(6));let i=wm[Math.max(0,t.col-1)],a=wm[Math.min(wm.length-1,t.col+1)];fg[r]=i.p0+Math.min(i.segs,n),pg[r]=a.p0+Math.min(a.segs,n)}}}cg[rh]=lg.length;var mg=new Int32Array(lg),hg=[],gg=(e,t)=>Math.hypot(Em[e*3]-Em[t*3],Em[e*3+1]-Em[t*3+1],Em[e*3+2]-Em[t*3+2]),_g=(e,t,n,r,i=1)=>{hg.push(e,t,gg(e,t)*i,n,r)};for(let e of Sm)for(let t=0;t<e.segs;t++)_g(e.p0+t,e.p0+t+1,1,1);for(let e=0;e+1<wm.length;e++){let t=wm[e],n=wm[e+1],r=Math.min(t.segs,n.segs);for(let e=1;e<=r;e++)_g(t.p0+e,n.p0+e,1,.3)}var vg=hg.length/5;for(let e=0;e+1<wm.length;e++){let t=wm[e],n=wm[e+1],r=Math.min(t.segs,n.segs);for(let e=0;e<r;e++)_g(t.p0+e,n.p0+e+1,.7,.15),_g(t.p0+e+1,n.p0+e,.7,.15)}if(wm.length>=3){let e=wm[0],t=wm[wm.length-1],n=Math.min(e.segs,t.segs);for(let r=1;r<=n;r++)_g(e.p0+r,t.p0+r,1,.12)}for(let e of wm)for(let t=0;t+2<=e.segs;t++)_g(e.p0+t,e.p0+t+2,0,.5,.8);var yg=hg.length/5,bg=vg,xg=new Int32Array(yg),Sg=new Int32Array(yg),Cg=new Float64Array(yg),wg=new Float64Array(yg),Tg=new Float64Array(yg),Eg=new Float64Array(yg),e_=new Float64Array(yg);for(let e=0;e<yg;e++){xg[e]=hg[e*5]*3,Sg[e]=hg[e*5+1]*3,Cg[e]=hg[e*5+2],wg[e]=hg[e*5+3],Tg[e]=hg[e*5+4];let t=ag[hg[e*5]],n=ag[hg[e*5+1]],r=t+n;Eg[e]=r>0?t/r:0,e_[e]=r>0?n/r:0}var t_=new Float64Array(yg);for(let e=0;e<yg;e++)t_[e]=Cg[e]*Cg[e];var n_=new Float64Array(rh*4);for(let e of Sm)for(let t=0;t<=e.segs;t++){let n=(e.p0+t)*4,r=t*1.25-e.col*.8,i=t*.8+e.col*1.3;n_[n]=Math.cos(r),n_[n+1]=Math.sin(r),n_[n+2]=Math.cos(i),n_[n+3]=Math.sin(i)}var r_=ng.length,i_=new Float64Array(r_*7),a_=Sm.reduce((e,t)=>e+t.segs,0);function o_(e){return{p:new Float64Array(e*rh*3),q:new Float64Array(e*rh*3),prevKey:new Float64Array(e*eg*3),acc:new Float64Array(e),time:new Float64Array(e),step:new Float64Array(e).fill(nh),init:new Uint8Array(e)}}var s_=new Float64Array(eg*3),c_=new Float64Array(eg*3),l_=new Float64Array(rh*3),u_=new Float64Array(rh*3);function d_(e,t,n){s_[e*3]=t[n],s_[e*3+1]=t[n+1],s_[e*3+2]=t[n+2]}function f_(e,t,n,r,i){let a=J[40],o=J[41],s=J[42];J[0]=a,J[1]=o,J[2]=s,cf(r,i),s_[e*3]=t[n]+Y[0],s_[e*3+1]=t[n+1]+Y[1],s_[e*3+2]=t[n+2]+Y[2]}function p_(e,t){let n=e.p,r=t*rh*3,i=0;for(let e of Sm)for(let t=1;t<=e.segs;t++){let a=r+(e.p0+t)*3,o=a-3,s=Math.abs(Math.hypot(n[a]-n[o],n[a+1]-n[o+1],n[a+2]-n[o+2])-e.segLen);s>i&&(i=s)}return i}function m_(e,t){let n=e.p,r=t*rh*3,i=0;for(let e=a_;e<yg;e++){if(wg[e]<1)continue;let t=r+xg[e],a=r+Sg[e],o=Math.hypot(n[t]-n[a],n[t+1]-n[a+1],n[t+2]-n[a+2])/Cg[e]-1;o>i&&(i=o)}return i}function h_(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=e.p,m=e.q,h=t*rh*3,g=t*eg*3,_=a+Ef*4,v=o+Ef*3,y=a+wf*4,b=o+wf*3;d_(fh,i,b),J[40]=0,J[41]=.14,J[42]=0,f_(ph,i,v,r,_),J[40]=.105,J[41]=.02,J[42]=0,f_(mh,i,b,r,y),J[40]=-.105,J[41]=.02,J[42]=0,f_(gh,i,b,r,y),J[40]=.125,J[41]=.13,J[42]=-.005,f_(hh,i,v,r,_),J[40]=-.125,J[41]=.13,J[42]=-.005,f_(_h,i,v,r,_),d_(vh,i,o+rp*3),d_(yh,i,o+ip*3),d_(bh,i,o+sp*3),d_(xh,i,o+cp*3),d_(Sh,i,o+up*3),d_(Ch,i,o+dp*3),d_(wh,i,o+mp*3),d_(Th,i,o+hp*3);for(let e=0;e<dh;e++){let t=Sm[e];J[40]=t.ax,J[41]=t.ay,J[42]=t.az,f_(Eh+e,i,o+t.parent*3,r,a+t.parent*4)}let x=e.prevKey,S=e.init[t]===0;if(!S){let e=s_[42]-x[g+42],t=s_[43]-x[g+42+1],n=s_[44]-x[g+42+2];e*e+t*t+n*n>2.25&&(S=!0)}if(S){for(let e=0;e<dh;e++){let t=Sm[e];J[0]=t.dx*t.segLen,J[1]=t.dy*t.segLen,J[2]=t.dz*t.segLen,cf(r,a+t.parent*4);let n=Y[0],i=Y[1],o=Y[2];for(let r=0;r<=t.segs;r++){let a=h+(t.p0+r)*3,s=(Eh+e)*3;p[a]=m[a]=s_[s]+n*r,p[a+1]=m[a+1]=s_[s+1]+i*r,p[a+2]=m[a+2]=s_[s+2]+o*r}}for(let e=0;e<eg*3;e++)x[g+e]=s_[e];e.init[t]=1,e.acc[t]=0,e.step[t]=d}if(e.step[t]!==d){let n=d/e.step[t];for(let e=h;e<h+rh*3;e++)m[e]=p[e]-(p[e]-m[e])*n;e.step[t]=d,e.acc[t]=0}let C=e.acc[t]+n,w=Math.floor(C/d),T=e.acc[t];if(w>f&&(w=f,C=w*d),w>0)for(let e=0;e<dh;e++){let t=Sm[e];if(t.kind===1){J[0]=t.dx*t.segLen,J[1]=t.dy*t.segLen,J[2]=t.dz*t.segLen,cf(r,a+t.parent*4);for(let e=1;e<=t.segs;e++){let n=(t.p0+e)*3;u_[n]=Y[0]*e,u_[n+1]=Y[1]*e,u_[n+2]=Y[2]*e}}}let E=d*d,D=1/d;J[0]=0,J[1]=0,J[2]=1,cf(r,_);let O=Y[0],k=Y[1],A=Y[2];for(let r=0;r<w;r++){let i=n>1e-9?((r+1)*d-T)/n:1;i=i<0?0:i>1?1:i;for(let e=0;e<eg*3;e++)c_[e]=x[g+e]+(s_[e]-x[g+e])*i;let a=e.time[t]+=d,o=.6+.4*Math.sin(a*.83+l)+.25*Math.sin(a*2.3+l*1.7),f=s*o,_=c*o,v=a*10.5+l,y=a*6.7+l*.6,b=.1*Math.sin(v),S=.1*Math.cos(v),C=.06*Math.sin(y),w=.06*Math.cos(y);for(let e=0;e<r_;e++){let t=ng[e],n=rg[e],r=e*7,i=c_[n]-c_[t],a=c_[n+1]-c_[t+1],o=c_[n+2]-c_[t+2],s=i*i+a*a+o*o;i_[r]=c_[t],i_[r+1]=c_[t+1],i_[r+2]=c_[t+2],i_[r+3]=i,i_[r+4]=a,i_[r+5]=o,i_[r+6]=s>1e-9?1/s:0}for(let e=0;e<dh;e++){let t=Sm[e],n=h+t.p0*3,r=(Eh+e)*3;if(m[n]=p[n],m[n+1]=p[n+1],m[n+2]=p[n+2],p[n]=c_[r],p[n+1]=c_[r+1],p[n+2]=c_[r+2],t.kind===1)for(let e=1;e<=t.segs;e++){let i=n+e*3,a=(t.p0+e)*3,o=(p[i]-m[i])*.93,s=(p[i+1]-m[i+1])*.93,c=(p[i+2]-m[i+2])*.93;m[i]=p[i],m[i+1]=p[i+1],m[i+2]=p[i+2];let l=(.2-.035*e)*(d*120);p[i]+=o+(c_[r]+u_[a]-p[i])*l+(f-o*D)*.6*E,p[i+1]+=s+(c_[r+1]+u_[a+1]-p[i+1])*l-4*E,p[i+2]+=c+(c_[r+2]+u_[a+2]-p[i+2])*l+(_-c*D)*.6*E}else for(let e=1;e<=t.segs;e++){let n=t.p0+e,r=h+n*3,i=p[r]-m[r],a=p[r+1]-m[r+1],o=p[r+2]-m[r+2],s=i*i+a*a+o*o,c=14*d;if(s>c*c){let e=c/Math.sqrt(s);i*=e,a*=e,o*=e}let l=h+ug[n]*3,u=h+dg[n]*3,g=h+fg[n]*3,v=h+pg[n]*3,y=p[u]-p[l],x=p[u+1]-p[l+1],T=p[u+2]-p[l+2],O=p[g]-p[v],k=p[g+1]-p[v+1],A=p[g+2]-p[v+2],j=k*T-A*x,M=A*y-O*T,N=O*x-k*y,P=Math.sqrt(j*j+M*M+N*N);P>1e-9?(j/=P,M/=P,N/=P):(j=0,M=0,N=-1);let F=f-i*D,I=-a*D,L=_-o*D,R=Math.sqrt(F*F+I*I+L*L),z=e/t.segs,B=(F*j+I*M+L*N)*R*ih;B>ah?B=ah:B<-24&&(B=-24);let V=n*4;B+=R*R*z*(b*n_[V]-S*n_[V+1]+C*n_[V+2]-w*n_[V+3]);let ee=j*B+F*oh,te=M*B+I*oh-sh+R*ch,ne=N*B+L*oh;m[r]=p[r],m[r+1]=p[r+1],m[r+2]=p[r+2],p[r]+=i+ee*E,p[r+1]+=a+te*E,p[r+2]+=o+ne*E}}for(let e=0;e<2;e++){let t=e===0?yg:bg;for(let e=0;e<t;e++){let t=h+xg[e],n=h+Sg[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=t_[e],c=o>s?wg[e]:Tg[e];if(c===0)continue;let l=(o-s)/(o+s)*c,u=l*Eg[e],d=l*e_[e];p[t]+=r*u,p[t+1]+=i*u,p[t+2]+=a*u,p[n]-=r*d,p[n+1]-=i*d,p[n+2]-=a*d}if(e!==0)for(let e=0;e<rh;e++){let t=h+e*3;for(let n=cg[e];n<cg[e+1];n++){let e=mg[n],r=ig[e],i=e*7,a=i_[i+3],o=i_[i+4],s=i_[i+5],c=p[t]-i_[i],l=p[t+1]-i_[i+1],u=p[t+2]-i_[i+2],d=(c*a+l*o+u*s)*i_[i+6];d=d<0?0:d>1?1:d;let f=c-a*d,h=l-o*d,g=u-s*d,_=f*f+h*h+g*g;if(_<r*r&&_>1e-12){let e=Math.sqrt(_),n=(r-e)/e;p[t]+=f*n,p[t+1]+=h*n,p[t+2]+=g*n,m[t]+=(p[t]-m[t])*.22,m[t+1]+=(p[t+1]-m[t+1])*.22,m[t+2]+=(p[t+2]-m[t+2])*.22}}if(u===null&&cg[e+1]>cg[e]){let e=(p[t]-c_[3])*O+(p[t+1]-c_[4])*k+(p[t+2]-c_[5])*A-lh;e>0&&(p[t]-=O*e,p[t+1]-=k*e,p[t+2]-=A*e,m[t]+=(p[t]-m[t])*.3,m[t+1]+=(p[t+1]-m[t+1])*.3,m[t+2]+=(p[t+2]-m[t+2])*.3);let n=p[t+1]-(c_[4]+uh);n>0&&(p[t+1]-=n*.22,m[t+1]+=(p[t+1]-m[t+1])*.25)}if(u!==null&&ag[e]>0){let e=u(p[t],p[t+2])+.025;p[t+1]<e&&(p[t+1]=e,m[t]+=(p[t]-m[t])*.5,m[t+1]=e,m[t+2]+=(p[t+2]-m[t+2])*.5)}}}for(let e=0;e<2;e++){for(let e=a_;e<bg;e++){let t=h+xg[e],n=h+Sg[e],r=p[n]-p[t],i=p[n+1]-p[t+1],a=p[n+2]-p[t+2],o=r*r+i*i+a*a,s=Cg[e]*1.1;if(o<=s*s)continue;let c=1-s/Math.sqrt(o),l=c*Eg[e],u=c*e_[e];p[t]+=r*l,p[t+1]+=i*l,p[t+2]+=a*l,p[n]-=r*u,p[n+1]-=i*u,p[n+2]-=a*u}for(let e=0;e<dh;e++){let t=Sm[e];for(let e=1;e<=t.segs;e++){let n=h+(t.p0+e)*3,r=n-3,i=p[n]-p[r],a=p[n+1]-p[r+1],o=p[n+2]-p[r+2],s=Math.sqrt(i*i+a*a+o*o);s<1e-9&&(i=0,a=-1,o=0,s=1);let c=t.segLen/s;p[n]=p[r]+i*c,p[n+1]=p[r+1]+a*c,p[n+2]=p[r+2]+o*c}}}}e.acc[t]=C-w*d;for(let e=0;e<eg*3;e++)x[g+e]=s_[e];let j=e.acc[t]/d;for(let e=0;e<dh;e++){let t=Sm[e],n=(Eh+e)*3,r=t.p0*3;l_[r]=s_[n],l_[r+1]=s_[n+1],l_[r+2]=s_[n+2];for(let e=1;e<=t.segs;e++){let n=h+(t.p0+e)*3,r=(t.p0+e)*3;l_[r]=p[n]+(p[n]-m[n])*j,l_[r+1]=p[n+1]+(p[n+1]-m[n+1])*j,l_[r+2]=p[n+2]+(p[n+2]-m[n+2])*j}}for(let e=0;e<dh;e++){let t=Sm[e],n=t.p0*3,s=l_[n],c=l_[n+1],l=l_[n+2],u=1,d=0,f=0;(t.kind===1||wm.length<2)&&(J[0]=1,J[1]=0,J[2]=0,cf(r,a+t.parent*4),u=Y[0],d=Y[1],f=Y[2]);for(let e=0;e<t.segs;e++){let n=(t.p0+e+1)*3,p=l_[n]-s,m=l_[n+1]-c,h=l_[n+2]-l,g=Math.sqrt(p*p+m*m+h*h);if(g>1e-9?(p/=g,m/=g,h/=g):(p=0,m=-1,h=0),t.kind===0&&wm.length>1)th(l_,0,t.col,e),u=eh[0],d=eh[1],f=eh[2];else{let e=u*p+d*m+f*h,t=u-p*e,n=d-m*e,r=f-h*e,i=Math.sqrt(t*t+n*n+r*r);i>.05&&(u=t/i,d=n/i,f=r/i)}let _=t.bone0+e;J[6]=p,J[7]=m,J[8]=h,J[9]=u,J[10]=d,J[11]=f,pf(r,a+_*4,16+(_-Tm)),i[o+_*3]=s,i[o+_*3+1]=c,i[o+_*3+2]=l,s+=p*t.segLen,c+=m*t.segLen,l+=h*t.segLen}}}var g_=0,__=1,v_=2,y_=3,b_=4,x_=5,S_=6,C_=7,w_=8,T_=9,E_=10,e1=11,t1=12,n1=13,r1=14,i1=15,a1=16,o1=17,s1=18,c1=new Float64Array([.11,.11,.09,.09,.06,.07,.11,.05,.045,.05,.045,.065,.055,.035,.065,.055,.035,.03,.04]),l1=1/120,u1=5,d1=[],f1=(e,t,n=1)=>d1.push(0,e,t,n,0),p1=(e,t,n)=>d1.push(1,e,t,1,n),m1=[g_,__,v_,y_,b_,x_];for(let e=0;e<m1.length;e++)for(let t=e+1;t<m1.length;t++){let n=m1[e]<=__!=m1[t]<=__&&m1[e]<b_&&m1[t]<b_;f1(m1[e],m1[t],n?.8:1)}f1(S_,v_),f1(S_,y_),f1(S_,b_,.6),f1(S_,x_,.3),f1(v_,C_),f1(C_,w_),f1(y_,T_),f1(T_,E_),f1(g_,e1),f1(e1,t1),f1(t1,n1),f1(e1,n1,.5),f1(__,r1),f1(r1,i1),f1(i1,a1),f1(r1,a1,.5),f1(E_,o1),f1(E_,s1),f1(o1,s1);var h1=d1.length/5;f1(g_,t1,.5),f1(__,i1,.5),p1(w_,v_,.15),p1(E_,y_,.15),p1(e1,r1,.16),p1(t1,i1,.12),p1(e1,b_,.28),p1(r1,b_,.28),p1(e1,x_,.44),p1(r1,x_,.44),p1(C_,b_,.16),p1(T_,b_,.16),p1(w_,b_,.1),p1(E_,b_,.1),p1(t1,g_,.25),p1(i1,__,.25),p1(t1,x_,.2),p1(i1,x_,.2),p1(S_,e1,.2),p1(S_,r1,.2);var g1=d1.length/5,_1=new Uint8Array(g1),v1=new Int32Array(g1),y1=new Int32Array(g1),b1=new Float64Array(g1),x1=new Float64Array(g1);for(let e=0;e<g1;e++)_1[e]=d1[e*5],v1[e]=d1[e*5+1]*3,y1[e]=d1[e*5+2]*3,b1[e]=d1[e*5+3],x1[e]=d1[e*5+4];var S1=[wf,Tf,Ef,ep,tp,np,op,rp,ip,ap,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p],C1=S1.length*4+3;function w1(e){return{p:new Float64Array(e*19*3),q:new Float64Array(e*19*3),rest:new Float64Array(e*g1),off:new Float64Array(e*C1),acc:new Float64Array(e),time:new Float64Array(e),quiet:new Float64Array(e),state:new Uint8Array(e)}}var T1=new Float64Array(57),E1=new Float64Array(24),e0=0,t0=4,n0=8,r0=12;function i0(e,t,n,r,i,a){e[t+n*3]=r,e[t+n*3+1]=i,e[t+n*3+2]=a}function a0(e,t,n,r,i){e[t+n*3]=r[i],e[t+n*3+1]=r[i+1],e[t+n*3+2]=r[i+2]}function o0(e,t,n,r,i,a){let o=e*r+t*i+n*a;if(o<-.9999){let r=0,i=-n,a=t;Math.abs(e)>.9&&(r=-t,i=e,a=0);let o=Math.hypot(r,i,a)||1;E1[t0]=r/o,E1[5]=i/o,E1[6]=a/o,E1[7]=0}else E1[t0]=t*a-n*i,E1[5]=n*r-e*a,E1[6]=e*i-t*r,E1[7]=1+o,of(E1,t0)}var s0,c0,l0=0,u0,d0,f0=0,p0=0,m0=0,h0=0,g0=!1;function _0(e){let t=m0+h0*4;h0++,g0?Ed(s0.off,t,E1,e0,u0,f0+e*4):(Td(u0,f0+e*4,E1,e0,s0.off,t),of(u0,f0+e*4))}function v0(e,t){let n=d0,r=p0;J[0]=bp[e*3],J[1]=bp[e*3+1],J[2]=bp[e*3+2],cf(u0,f0+t*4),n[r+e*3]=n[r+t*3]+Y[0],n[r+e*3+1]=n[r+t*3+1]+Y[1],n[r+e*3+2]=n[r+t*3+2]+Y[2]}function y0(e,t,n,r){let i=c0,a=l0,o=d0,s=p0,c=n<0?0:bp[n*3],l=n<0?1:bp[n*3+1],u=n<0?0:bp[n*3+2],d=Math.hypot(c,l,u);J[0]=c/d,J[1]=l/d,J[2]=u/d,cf(u0,f0+t*4);let f=Y[0],p=Y[1],m=Y[2],h=i[a+r*3]-o[s+e*3],g=i[a+r*3+1]-o[s+e*3+1],_=i[a+r*3+2]-o[s+e*3+2],v=Math.hypot(h,g,_);v>1e-6?(h/=v,g/=v,_/=v,o0(f,p,m,h,g,_)):(E1[t0]=0,E1[5]=0,E1[6]=0,E1[7]=1),Td(E1,e0,E1,t0,u0,f0+t*4),_0(e)}function b0(e,t,n){let r=c0,i=l0,a=r[i+e*3]-r[i+t*3],o=r[i+e*3+1]-r[i+t*3+1],s=r[i+e*3+2]-r[i+t*3+2],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=r[i+6]+r[i+9]-r[i+0]-r[i+3],u=r[i+6+1]+r[i+9+1]-r[i+0+1]-r[i+3+1],d=r[i+6+2]+r[i+9+2]-r[i+0+2]-r[i+3+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;c=Math.hypot(f,p,m)||1,f/=c,p/=c,m/=c;let h=p*s-m*o,g=m*a-f*s,_=f*o-p*a;J[43]=a,J[44]=o,J[45]=s,J[46]=h,J[47]=g,J[48]=_,J[49]=f,J[50]=p,J[51]=m,uf(E1,n)}function x0(e,t,n,r,i,a,o,s,c){let l=e.off,u=t*C1;s0=e,c0=n,l0=r,u0=i,d0=a,f0=o,p0=s,m0=u,h0=0,g0=c,b0(g_,__,e0),_0(wf),J[0]=0,J[1]=-bp[up*3+1],J[2]=-bp[up*3+2],cf(i,o+wf*4),a[s+wf*3]=(n[r+0]+n[r+3])*.5+Y[0],a[s+wf*3+1]=(n[r+0+1]+n[r+3+1])*.5+Y[1],a[s+wf*3+2]=(n[r+0+2]+n[r+3+2])*.5+Y[2],b0(v_,y_,n0),wd(E1,r0,E1,e0),J[52]=.5,sf(E1,e0,E1,r0,E1,n0),_0(Tf),v0(Tf,wf),wd(E1,e0,E1,n0),_0(Ef),v0(Ef,Tf),v0(ep,Ef),y0(ep,Ef,-1,S_),v0(tp,ep),wd(E1,e0,i,o+ep*4),_0(tp),v0(np,Ef),wd(E1,e0,i,o+Ef*4),_0(np),v0(op,Ef),wd(E1,e0,i,o+Ef*4),_0(op),v0(rp,np),y0(rp,np,ip,C_),v0(ip,rp),y0(ip,rp,ap,w_),v0(ap,ip),wd(E1,e0,i,o+ip*4),_0(ap),v0(sp,op),y0(sp,op,cp,T_),v0(cp,sp),y0(cp,sp,lp,E_),v0(lp,cp);{let e=u+S1.length*4,t=n[r+51]-n[r+54],a=n[r+51+1]-n[r+54+1],s=n[r+51+2]-n[r+54+2],d=Math.hypot(t,a,s)||1;t/=d,a/=d,s/=d,c&&(J[3]=t,J[4]=a,J[5]=s,lf(i,o+cp*4),l[e]=Y[0],l[e+1]=Y[1],l[e+2]=Y[2]),J[0]=l[e],J[1]=l[e+1],J[2]=l[e+2],cf(i,o+cp*4),o0(Y[0],Y[1],Y[2],t,a,s),Td(E1,e0,E1,t0,i,o+cp*4),_0(lp)}Td(i,o+vp*4,i,o+lp*4,ym,0),J[0]=bm[0],J[1]=bm[1],J[2]=bm[2],cf(i,o+lp*4),a[s+vp*3]=a[s+lp*3]+Y[0],a[s+vp*3+1]=a[s+lp*3+1]+Y[1],a[s+vp*3+2]=a[s+lp*3+2]+Y[2],v0(up,wf),y0(up,wf,dp,e1),v0(dp,up),y0(dp,up,fp,t1),v0(fp,dp),y0(fp,dp,pp,n1),v0(pp,fp),wd(E1,e0,i,o+fp*4),_0(pp),v0(mp,wf),y0(mp,wf,hp,r1),v0(hp,mp),y0(hp,mp,gp,i1),v0(gp,hp),y0(gp,hp,_p,a1),v0(_p,gp),wd(E1,e0,i,o+gp*4),_0(_p),a[s+Cf*3]=a[s+wf*3],a[s+Cf*3+2]=a[s+wf*3+2]}function S0(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.p,p=e.q,m=t*19*3;a0(f,m,g_,r,a+up*3),a0(f,m,__,r,a+mp*3),a0(f,m,v_,r,a+rp*3),a0(f,m,y_,r,a+sp*3),J[0]=0,J[1]=.1,J[2]=.13,cf(n,i+Ef*4),i0(f,m,b_,r[a+Ef*3]+Y[0],r[a+Ef*3+1]+Y[1],r[a+Ef*3+2]+Y[2]),J[0]=0,J[1]=0,J[2]=-.13,cf(n,i+wf*4),i0(f,m,x_,r[a+wf*3]+Y[0],r[a+wf*3+1]+Y[1],r[a+wf*3+2]+Y[2]),J[0]=0,J[1]=.1,J[2]=.02,cf(n,i+tp*4),i0(f,m,S_,r[a+tp*3]+Y[0],r[a+tp*3+1]+Y[1],r[a+tp*3+2]+Y[2]),a0(f,m,C_,r,a+ip*3),a0(f,m,w_,r,a+ap*3),a0(f,m,T_,r,a+cp*3),a0(f,m,E_,r,a+lp*3),a0(f,m,e1,r,a+dp*3),a0(f,m,t1,r,a+fp*3),a0(f,m,n1,r,a+pp*3),a0(f,m,r1,r,a+hp*3),a0(f,m,i1,r,a+gp*3),a0(f,m,a1,r,a+_p*3);let h=i+vp*4,g=a+vp*3;J[0]=um.muzzle[0],J[1]=um.muzzle[1],J[2]=um.muzzle[2],cf(n,h),i0(f,m,o1,r[g]+Y[0],r[g+1]+Y[1],r[g+2]+Y[2]),J[0]=um.stock[0],J[1]=um.stock[1],J[2]=um.stock[2],cf(n,h),i0(f,m,s1,r[g]+Y[0],r[g+1]+Y[1],r[g+2]+Y[2]);let _=t*g1;for(let t=0;t<g1;t++){let n=m+v1[t],r=m+y1[t],i=Math.hypot(f[n]-f[r],f[n+1]-f[r+1],f[n+2]-f[r+2]);e.rest[_+t]=_1[t]===0?i:Math.min(x1[t],i)}let v=d<.5?-1:1,y=.5+d,b=-l,x=c;for(let e=0;e<19;e++){let t=0,n=0,r=0;e===S_?(t=2.7,n=.9):e===v_?(t=2.4,n=.7,r=v):e===y_?(t=2.4,n=.7,r=-v):e===b_?(t=2.5,n=.6):e===g_||e===__||e===x_?(t=1.1,n=.1):e===C_||e===T_||e===w_||e===E_||e===o1||e===s1?(t=1.6,n=.9):(e===e1||e===r1)&&(t=.4);let i=o*C0+(c*t+b*r*y)*u+(e===S_?b*(d-.5)*1.2:0),a=s*C0+(l*t+x*r*y)*u+(e===S_?x*(d-.5)*1.2:0),h=n*u;p[m+e*3]=f[m+e*3]-i*l1,p[m+e*3+1]=f[m+e*3+1]-h*l1,p[m+e*3+2]=f[m+e*3+2]-a*l1}e.state[t]=1,e.acc[t]=0,e.time[t]=0,e.quiet[t]=0,x0(e,t,f,m,n,r,i,a,!0)}var C0=.5;function w0(e,t,n,r,i,a,o,s){if(e.state[t]!==1)return!1;let c=e.p,l=e.q,u=t*19*3,d=t*g1,f=e.acc[t]+n,p=Math.floor(f/l1);p>4&&(p=4,f=p*l1);let m=-9.8*l1*l1;for(let n=0;n<p;n++){let i=e.time[t]+=l1,o=i<.28?1-i/.28:0,h=0,g=.992-.07*(i<1.4?0:i>3.2?1:(i-1.4)/1.8);for(let e=0;e<19;e++){let t=u+e*3,n=(c[t]-l[t])*g,r=(c[t+1]-l[t+1])*g,i=(c[t+2]-l[t+2])*g;l[t]=c[t],l[t+1]=c[t+1],l[t+2]=c[t+2],c[t]+=n,c[t+1]+=r+m,c[t+2]+=i}J[0]=0,J[1]=0,J[2]=1,cf(r,a+up*4);let _=Y[0],v=Y[1],y=Y[2];J[0]=1,J[1]=0,J[2]=0,cf(r,a+up*4);let b=Y[0],x=Y[1],S=Y[2];J[0]=0,J[1]=0,J[2]=1,cf(r,a+mp*4);let C=Y[0],w=Y[1],T=Y[2];J[0]=1,J[1]=0,J[2]=0,cf(r,a+mp*4);let E=Y[0],D=Y[1],O=Y[2];for(let t=0;t<u1;t++){for(let t=0;t<g1;t++){let n=u+v1[t],r=u+y1[t],i=c[r]-c[n],a=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=Math.sqrt(i*i+a*a+s*s);if(l<1e-9)continue;let f=l-e.rest[d+t],p=b1[t];if(_1[t]===1){if(f>=0)continue}else if(t>=h1&&t<h1+2&&(p*=o)<=0)continue;let m=f/l*.5*p;c[n]+=i*m,c[n+1]+=a*m,c[n+2]+=s*m,c[r]-=i*m,c[r+1]-=a*m,c[r+2]-=s*m}for(let e=0;e<2;e++){let t=u+(e===0?e1:r1)*3,n=u+(e===0?t1:i1)*3,r=u+(e===0?g_:__)*3,i=e===0?_:C,a=e===0?v:w,o=e===0?y:T,s=e===0?b:E,l=e===0?x:D,d=e===0?S:O,f=c[n]-c[t],p=c[n+1]-c[t+1],m=c[n+2]-c[t+2],h=f*i+p*a+m*o;h>0&&(c[n]-=i*h*.4,c[n+1]-=a*h*.4,c[n+2]-=o*h*.4,c[t]+=i*h*.6,c[t+1]+=a*h*.6,c[t+2]+=o*h*.6,c[r]-=i*h*.2,c[r+1]-=a*h*.2,c[r+2]-=o*h*.2);let g=(f*s+p*l+m*d)*.15;c[n]-=s*g,c[n+1]-=l*g,c[n+2]-=d*g,c[t]+=s*g,c[t+1]+=l*g,c[t+2]+=d*g}if(t>=2)for(let e=0;e<19;e++){let t=u+e*3,n=s(c[t],c[t+2])+c1[e];c[t+1]<n&&(c[t+1]=n,l[t+1]<n&&(l[t+1]=n),l[t]+=(c[t]-l[t])*.5,l[t+2]+=(c[t+2]-l[t+2])*.5)}}if(i>3.3){let e=i>4.1?0:(4.1-i)/.8;for(let t=0;t<57;t++)c[u+t]=l[u+t]+(c[u+t]-l[u+t])*e}for(let e=0;e<57;e++){let t=c[u+e]-l[u+e];h+=t*t}if(h<19*11e-8?e.quiet[t]+=l1:e.quiet[t]=0,e.quiet[t]>.4||i>5){for(let e=0;e<57;e++)l[u+e]=c[u+e];e.state[t]=2,f=0,p=n+1;break}}e.acc[t]=e.state[t]===1?f-p*l1:0;let h=e.acc[t]/l1;for(let e=0;e<57;e++)T1[e]=c[u+e]+(c[u+e]-l[u+e])*h;return x0(e,t,T1,0,r,i,a,o,!1),e.state[t]===1}var T0={Idle:0,Moving:1,Windup:2,Backswing:3,Aiming:4,Dead:5};function E0(){return{x:0,z:0,vx:0,vz:0,yaw:0,state:0,hasAim:!1,aimX:0,aimY:0,aimZ:0,hasLook:!1,lookX:0,lookY:0,lookZ:0,shot:!1,hit:!1,hitDirX:0,hitDirZ:0,hitStrength:1,lod:0}}var X=0,ev=X++,tv=X++,nv=X++,rv=X++,iv=X++,av=X++,ov=X++,sv=X++,cv=X++,lv=X++,uv=X++,dv=X++,fv=X++,pv=X++,mv=X++,hv=X++,gv=X++,_v=X++,vv=X++,yv=X++,bv=X++,xv=X++,Sv=X++,Cv=X++,wv=X++,Tv=X++,Ev=X++,ey=X++,ty=X++,ny=X++,ry=X++,iy=X++,ay=X++,oy=X++,sy=X++,cy=X++,ly=X++,uy=X++,dy=X++,fy=X++,py=X++,my=X++,hy=X++,gy=X++,_y=X++,vy=X++,yy=X++,by=X++,xy=X++,Sy=X++,Cy=X++,wy=X++,Ty=X++,Ey=X++,e2=X++,t2=X++,n2=X++,r2=X++,i2=X++,a2=X++,o2=X++,s2=X++,c2=X++,l2=X++,u2=X++,d2=X++,f2=X++,p2=X++,m2=X++,h2=X++,g2=X++,_2=X++,v2=X++,y2=X++,b2=X++,x2=X++,S2=X++,C2=X++,w2=X++,T2=X++,E2=X++,e4=X++,t4=X++,n4=X++,r4=X;X+=6;var i4=X++,a4=X++,o4=X++,s4=X++,c4=X++,l4=X++,u4=X++,d4=X++,f4=X++,p4=X++,m4=X++,h4=X++,g4=X++,_4=X++,v4=X++,y4=X++,b4=X++,x4=X++,S4=X++,C4=X++,w4=X++,T4=X++,E4=X++,e3=X++,t3=X++,n3=X++,r3=X++,i3=X++,a3=X++,o3=X++,s3=X++,c3=X++,l3=0,u3=1,d3=2,f3=3,p3=4,m3=5,h3=6,g3=7,_3=8,v3=9,y3=10,b3=11,x3=12,S3=13,C3=14,w3=15,T3=16,E3=17,e6=18,t6=19,n6=20,r6=21,i6=22,a6=23,o6=24,s6=25,c6=26,l6=27,u6=X;X+=54;var d6=X,f6=0,p6=f6++,m6=f6++,h6=f6++,g6=f6++,_6=f6++,v6=f6++,y6=f6++,b6=f6++,x6=f6++,S6=f6++,C6=f6++,w6=f6++,T6=f6++,E6=f6++,eb=f6++,tb=.35,nb=[.045,.13,.07,.07,.11,.03,.16,.016,.03,.045,.022,.03,4,.022,tb],rb=0,ib=rb++,ab=rb++,ob=rb++,sb=rb++,cb=rb++,lb=rb++,ub=rb++,db=rb++,fb=rb++,pb=rb++,mb=rb++,hb=rb++,gb=[[27,.64],[15,.5],[17,.5],[21,.4],[52,.5],[46,.82],[30,.72],[17,.38],[23,.42],[28,.28],[4.2,1],[24,1]],Z=new Float64Array(48),_b=0,vb=4,yb=8,bb=12,xb=16,Sb=20,Cb=24,wb=28,Tb=32;Z[39]=1;var Eb=wp*.985,e8=.992,t8=1.08,n8=Math.PI*2,r8=mp-up;function i8(){Y[10]=a8(J[24],J[25],J[26],J[27],J[28],J[29],J[30],J[31],J[32])}function a8(e,t,n,r,i,a,o,s,c){let l=e-r,u=t-i,d=n-a,f=-(l*o+d*s),p=(l*l+u*u+d*d+rm*rm-Eb*Eb)/(2*rm),m=im+c;if(f*Math.cos(m)+u*Math.sin(m)>=p)return 0;let h=Math.sqrt(f*f+u*u);if(p>h)return 99;let g=Math.atan2(u,f)-Math.acos(p/h)-m;return g<0?99:g}function o8(e,t,n,r){let i=e[t+y3],a=e[t+b3];return i===0&&a===0?0:Math.atan((i*n+a*r)/Math.sqrt(1-i*i-a*a))}var s8=class{skeleton=xf;boneCount=Sf;maxUnits;origin;secondary;S;BQ;BP;cloth;rag;terrain;flat=!0;windX=.9;windZ=.35;ke=new Float64Array(nb.length);sc=new Float64Array(gb.length*4);coefDt=-1;frame=0;aimInSeconds;constructor(e,t={}){this.maxUnits=e,this.S=new Float64Array(e*d6),this.BQ=new Float64Array(e*Sf*4),this.BP=new Float64Array(e*Sf*3),this.origin=new Float32Array(e*3),this.secondary=new Float32Array(e*4),this.cloth=o_(e),this.rag=w1(e),this.terrain=t.terrain??(()=>0),this.flat=!t.terrain,this.aimInSeconds=Math.max(.02,(t.windupSeconds??.05)*.85)}setTerrain(e){this.terrain=e??(()=>0),this.flat=!e}setWind(e,t){this.windX=e,this.windZ=t}beginFrame(){this.frame++}lodForDistance(e){return e<45?0:e<90?1:2}spawn(e,t,n,r,i){let a=this.S,o=e*d6;a.fill(0,o,o+d6);let s=e=>pt(dt(t,e));a[o+nv]=t>>>0,a[o+o4]=.8+.5*s(1),a[o+s4]=.55+.8*s(2),a[o+c4]=.19+.13*s(3),a[o+l4]=-.05+.15*s(4),a[o+u4]=-.1+.2*s(5),a[o+d4]=.6+.9*s(6),a[o+f4]=-.2+.4*s(7),a[o+p4]=.9+.2*s(8),a[o+m4]=s(9)*6.283,a[o+h4]=s(10)<.7?1:-1,a[o+g4]=.95+.1*s(17),a[o+_4]=.955+.09*s(18),a[o+v4]=.82+.36*s(19),a[o+y4]=.03*s(20)*s(20),a[o+b4]=-.16+.32*s(21),a[o+x4]=.6+.8*s(22),a[o+S4]=-.5+s(23),a[o+C4]=(s(24)-.5)*.5,a[o+l2]=a[o+h4],a[o+_v]=s(11),a[o+s2]=s(12)*6.283,a[o+rv]=s(13)*50,a[o+Ey]=.3+2.5*s(14),a[o+n2]=1+5*s(15),a[o+r2]=s(16)<.5?-1:1,a[o+i2]=a[o+r2],a[o+av]=n,a[o+ov]=r;let c=this.terrain(n,r);a[o+pv]=c;let l=i+this.blade(o);a[o+mv]=l,a[o+gv]=l,a[o+vy]=i-.2,a[o+Sy]=i;for(let e=0;e<2;e++){let t=o+u6+e*l6;this.home(o,e,n,r,l),a[t+l3]=1,a[t+u3]=Y[0],a[t+f3]=Y[1],a[t+p3]=Y[2],a[t+d3]=this.terrain(Y[0],Y[1]),a[t+g3]=1,a[t+e6]=1,a[t+T3]=1,this.groundNormal(t),a[t+y3]=a[t+x3],a[t+b3]=a[t+S3]}a[o+w2]=n,a[o+T2]=c,a[o+E2]=r,this.origin[e*3]=n,this.origin[e*3+1]=c,this.origin[e*3+2]=r,this.cloth.init[e]=0,this.cloth.acc[e]=0,this.cloth.time[e]=0,this.rag.state[e]=0,this.rag.acc[e]=0,this.rag.time[e]=0,this.rag.quiet[e]=0,this.secondary.fill(0,e*4,e*4+4),a[o+t4]=e%6,a[o+ev]=1;let u=e*Sf*4;for(let e=0;e<Sf;e++)this.BQ[u+e*4]=0,this.BQ[u+e*4+1]=0,this.BQ[u+e*4+2]=0,this.BQ[u+e*4+3]=1;c8.x=n,c8.z=r,c8.yaw=i,this.update(e,c8,1e-4)}blade(e){return(this.S[e+l2]>0?-.36:.1)+this.S[e+b4]}home(e,t,n,r,i){let a=this.S,o=t===0?1:-1,s=a[e+l2]>0==(t===0),c=e+u6+t*l6,l=o*(s?.135:.165)*a[e+o4]+a[c+s6],u=.13+(s?.17:-.19)*a[e+s4]+a[c+c6],d=Math.cos(i),f=Math.sin(i);Y[0]=n+d*l+f*u,Y[1]=r-f*l+d*u,Y[2]=i+o*(s?.1:.44)}groundNormal(e){let t=this.S;if(this.flat){t[e+x3]=0,t[e+S3]=0;return}let n=t[e+u3],r=t[e+f3],i=this.terrain,a=.12,o=(i(n+a,r)-i(n-a,r))/(2*a),s=(i(n,r+a)-i(n,r-a))/(2*a),c=1/Math.sqrt(1+o*o+s*s);t[e+x3]=_d(-o*c,-.5,.5),t[e+S3]=_d(-s*c,-.5,.5)}rnd(e){let t=this.S;return pt(ut((t[e+nv]^Math.imul(t[e+iv]++|0,0x9e3779b1))>>>0))}rndK(e,t){return pt(dt(this.S[e+nv],t|0))}prepare(e){if(e!==this.coefDt){this.coefDt=e;for(let t=0;t<nb.length;t++)this.ke[t]=1-Math.exp(-e/nb[t]);for(let t=0;t<gb.length;t++)Sd(this.sc,t*4,gb[t][0],gb[t][1],e)}}update(e,t,n){let r=this.S,i=e*d6;r[i+ev]===0&&this.spawn(e,e*7919+17,t.x,t.z,t.yaw);let a=this.flat?0:this.terrain(t.x,t.z);this.origin[e*3]=t.x,this.origin[e*3+1]=a,this.origin[e*3+2]=t.z;let o=t.lod|0;if(o>0&&!t.shot&&!t.hit&&(t.state!==T0.Dead||r[i+tv]!==0)){if(r[i+e4]+=n,r[i+t4]++%(o+1)!==0)return!1;n=r[i+e4]}else o=o>0?o:0;r[i+e4]=0,n>.1&&(n=.1),n<1e-6&&(n=1e-6);let s=e*Sf*4,c=e*Sf*3;if(t.state===T0.Dead){if(r[i+tv]===0){r[i+tv]=1;let n=t.hit?t.hitDirX:0,a=t.hit?t.hitDirZ:0,o=Math.hypot(n,a);o>1e-6?(n/=o,a/=o):(n=-Math.sin(r[i+mv])*.4,a=-Math.cos(r[i+mv])*.4),S0(this.rag,e,this.BQ,this.BP,s,c,r[i+sv],r[i+cv],n,a,t.hit?Math.max(.6,t.hitStrength):.8,this.rnd(i))}return w0(this.rag,e,n,this.BQ,this.BP,s,c,this.terrain),h_(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+m4],this.terrain,nh,4),!0}return r[i+tv]!==0&&this.spawn(e,r[i+nv],t.x,t.z,t.yaw),this.prepare(n),this.alive(e,t,n),h_(this.cloth,e,n,this.BQ,this.BP,s,c,this.windX,this.windZ,r[i+m4],null,o<2?nh:nh*2,o===0?3:2),r[i+w2]=t.x,r[i+T2]=a,r[i+E2]=t.z,!0}alive(e,t,n){let r=this.S,i=e*d6,a=this.ke,o=this.sc,s=this.BQ,c=this.BP,l=e*Sf*4,u=e*Sf*3,d=this.terrain,f=this.flat,p=t.x,m=t.z,h=t.vx,g=t.vz,_=t.state;r[i+rv]+=n;let v=Math.sqrt(h*h+g*g),y=r[i+vv]>.5,b=v>(y?.2:.4);r[i+vv]=+!!b;let x=r[i+sv],S=r[i+cv],C=h-x,w=g-S,T=Math.sqrt(C*C+w*w),E=Math.sqrt(x*x+S*S),D=p-r[i+av],O=m-r[i+ov];if(D*D+O*O>2.25+4*v*v*n*n){this.spawn(e,r[i+nv],p,m,t.yaw);return}let k=b&&y&&T>.3*Math.max(v,E)+.4;r[i+av]=p,r[i+ov]=m,r[i+sv]=h,r[i+cv]=g,r[i+lv]+=(h-r[i+lv])*a[p6],r[i+uv]+=(g-r[i+uv])*a[p6],r[i+dv]+=(h-r[i+dv])*a[m6],r[i+fv]+=(g-r[i+fv])*a[m6];let A=r[i+lv],j=r[i+uv],M=A-r[i+dv],N=j-r[i+fv],P=f?0:d(p,m);r[i+pv]+=(P-r[i+pv])*a[h6];let F=r[i+pv],I=r[i+yv]+=(+!!b-r[i+yv])*a[g6],L=r[i+bv]+=((b?bd(1.4,4.4,v):0)-r[i+bv])*a[_6];if(r[i+c2]+=((b?vd(v/5):0)-r[i+c2])*a[T6]*(b?1:.35),T>.5&&(r[i+f2]-=C*.5,r[i+p2]-=w*.5,r[i+_2]-=C*.14,r[i+y2]-=w*.14,r[i+v2]-=T*.1,r[i+S2]-=C*.5,r[i+C2]-=w*.5,!b&&y?r[i+oy]-=.2*E:b&&!y?r[i+oy]-=.13*v:r[i+oy]-=.05*T),t.hit){let e=t.hitDirX,n=t.hitDirZ,a=Math.hypot(e,n),o=t.hitStrength>0?t.hitStrength:1;a>1e-6?(e/=a,n/=a):(e=-Math.sin(r[i+mv]),n=-Math.cos(r[i+mv])),r[i+fy]+=e*13*o,r[i+py]+=n*13*o,r[i+yy]+=(e*Math.cos(r[i+mv])-n*Math.sin(r[i+mv]))*7*o,r[i+f2]-=e*6*o,r[i+p2]-=n*6*o,r[i+oy]-=.7*o,r[i+_2]+=e*.5*o,r[i+y2]+=n*.5*o,r[i+v2]-=.35*o,r[i+S2]+=e*1.5,r[i+C2]+=n*1.5}J[39]=0,Cd(r,i+u2,i+f2,o,db*4),J[39]=0,Cd(r,i+d2,i+p2,o,db*4),J[39]=0,Cd(r,i+m2,i+_2,o,fb*4),J[39]=0,Cd(r,i+h2,i+v2,o,fb*4),J[39]=0,Cd(r,i+g2,i+y2,o,fb*4),J[39]=0,Cd(r,i+b2,i+S2,o,pb*4),J[39]=0,Cd(r,i+x2,i+C2,o,pb*4),J[39]=0,Cd(r,i+uy,i+fy,o,sb*4),J[39]=0,Cd(r,i+dy,i+py,o,sb*4),J[39]=0,Cd(r,i+ay,i+oy,o,ob*4),J[39]=0,Cd(r,i+my,i+hy,o,cb*4);let R=r[i+uy],z=r[i+dy],B=r[i+my];this.secondary[e*4]=r[i+b2]*.012,this.secondary[e*4+1]=r[i+oy]*-.01,this.secondary[e*4+2]=r[i+x2]*.012,this.secondary[e*4+3]=B>0?B>1?1:B:0;{let e=Math.sqrt(M*M+N*N),t=Math.sqrt(A*A+j*j),n=e>1e-4&&t>1e-4?.5+.5*(M*A+N*j)/(e*t):.5,a=.114*r[i+p4],s=.075*n,c=A*a+M*s,l=j*a+N*s,u=Math.sqrt(c*c+l*l);u>.78&&(c*=.78/u,l*=.78/u),J[39]=c,Cd(r,i+ty,i+ry,o,ab*4),J[39]=l,Cd(r,i+ny,i+iy,o,ab*4)}let V=r[i+ty],ee=r[i+ny],te=t.yaw,ne=t.hasAim,re=te;if(ne){let e=t.aimX-p,n=t.aimZ-m;e*e+n*n<.16?ne=!1:re=Math.atan2(e,n)}ne||t.shot||_===T0.Windup||_===T0.Backswing||_===T0.Aiming?r[i+Sv]=2.5:r[i+Sv]>0&&(r[i+Sv]-=n);let H=ne&&(r[i+c3]<.5||_===T0.Windup&&r[i+s3]!==T0.Windup);if(r[i+c3]=+!!ne,r[i+s3]=_,!ne)r[i+t3]=0;else if(H){let e=gd(re-.36-r[i+vy]);(Math.abs(e)>.3||r[i+xv]<.85)&&(r[i+n3]=_===T0.Windup?this.aimInSeconds:this.aimInSeconds*(1.3+.9*r[i+x4]),r[i+t3]=1e-9,r[i+r3]=r[i+vy],r[i+i3]=r[i+xv],r[i+o3]=r[i+by],r[i+a3]=Math.abs(e)>2.5||e>=0?1:-1)}let U=-1;if(r[i+t3]>0){let e=(r[i+t3]+=n)/r[i+n3];(e>=1||t.shot)&&(e=1,r[i+t3]=0),U=e*(.55+e*(1.35-.9*e))}{let e=+!!ne,n=r[i+xv];r[i+xv]=U>=0?r[i+i3]+(1-r[i+i3])*U*U:t.shot&&ne?1:n+(e-n)*(e>n?a[v6]:a[y6])}let W=r[i+xv],ie=ne?re:b?Math.atan2(h,g):te,ae;if(b){let e=gd(Math.atan2(h,g)-ie),t=Math.abs(e),n=r[i+Cv]>.5;(n?t<1.75:t>2.15)&&(n=!n),r[i+Cv]=+!!n,ae=n?ie+(e-(e>0?Math.PI:-Math.PI))*.6:ie+_d(e,-.9,.9)*.8}else r[i+Cv]=0,ae=ie+this.blade(i);r[i+gv]=ae;{let e=gd(ae-r[i+mv]);U>=0&&e*r[i+a3]<0&&Math.abs(e)>1.6&&(e+=n8*r[i+a3]);let t=-e,n=r[i+hv],a=ib*4,s=o[a]*t+o[a+1]*n;r[i+hv]=o[a+2]*t+o[a+3]*n,r[i+mv]+=s-t}let G=ie+xd(xd(-.2,0,I),-.36,W);if(U>=0){let e=r[i+a3],t=gd(G-r[i+r3]);t*e<0&&Math.abs(t)>1.6&&(t+=n8*e);let a=r[i+vy];r[i+vy]=r[i+r3]+t*U,r[i+yy]=U>=1?_d(t*9,-16,16)*(.25+.5*r[i+x4]):(r[i+vy]-a)/n;let o=.95,s=gd(r[i+vy]-r[i+mv]);s>o?(r[i+mv]+=s-o,r[i+hv]<3&&(r[i+hv]=3)):s<-.95&&(r[i+mv]+=s+o,r[i+hv]>-3&&(r[i+hv]=-3))}let oe=r[i+mv];if(U<0){let e=-gd(G-r[i+vy]),t=r[i+yy],n=lb*4,a=o[n]*e+o[n+1]*t;r[i+yy]=o[n+2]*e+o[n+3]*t,r[i+vy]+=a-e;let s=gd(r[i+vy]-oe);s>1.3?(r[i+vy]=oe+1.3,r[i+yy]>0&&(r[i+yy]*=.5)):s<-1.3&&(r[i+vy]=oe-1.3,r[i+yy]<0&&(r[i+yy]*=.5))}let se=gd(r[i+vy]-oe),ce=Math.cos(ae),le=Math.sin(ae),ue=.3,de=.2,fe=.5,pe=0,me=.4,he=0,ge=0;if(b){let e=!y||k;e&&(r[i+w4]=-.12+.62*this.rndK(i,313+7*++r[i+T4]));let t=r[i+w4]*a[eb]*(tb/n);r[i+w4]*=1-a[eb],ue=(.262+.19*Math.exp(-v/2.2))*r[i+g4]/(1+t),he=h/v,ge=g/v;let o=he*le+ge*ce,s=o>0?o:0,c=(.6+.24*s)*r[i+_4];de=Math.min(1.2*ue,c/v),fe=de/(2*ue),pe=v*de,me=xd(.5,xd(.37,.285,L),s);let l=n;if(e){let e=D-x*n,t=O-S*n;l=T>1e-6?_d((e*C+t*w)/(T*T),0,n):0,this.resync(i,p-h*l,m-g*l,he,ge,ue,fe,pe,me,ae)}let u=r[i+_v]+l/(2*ue);u-=Math.floor(u),r[i+_v]=u,r[i+wv]=fe}else y&&this.onStop(i,x,S,E);let _e=r[i+_v];{let e=_e*n8,t=a[C6],n=r[i+wv]*.5;r[i+Tv]+=(Math.cos(e)*I-r[i+Tv])*t,r[i+Ev]+=(Math.sin(e)*I-r[i+Ev])*t,r[i+ey]+=(Math.cos(2*(e-n*n8))*I-r[i+ey])*t}let ve=r[i+Tv],ye=r[i+Ev],be=r[i+ey],xe=r[i+wv]*Math.PI,Se=ve*Math.cos(xe)+ye*Math.sin(xe),Ce=r[i+c2];r[i+s2]+=n*n8*(r[i+c4]+.55*Ce);let we=Math.sin(r[i+s2])*(.7+1.5*Ce),Te=(1-I)*(1-.7*W),Ee=r[i+rv],et=r[i+m4]*40,tt=Math.sin(Ee*.83+et)*Te,nt=Math.sin(Ee*.47+et*1.7)*Te;if(!b&&((r[i+n2]-=n)<=0&&(r[i+n2]=2.6+5.5*this.rnd(i),r[i+r2]=(r[i+r2]>0?-1:1)*(.55+.45*this.rnd(i)),this.rnd(i)<.6&&(r[i+o2]=.35+.3*this.rnd(i))),(r[i+Ey]-=n)<=0)){r[i+Ey]=(.9+3.4*this.rnd(i))*r[i+d4];let e=this.rnd(i);r[i+e2]=e<.3?0:(this.rnd(i)-.5)*1.5,r[i+t2]=(this.rnd(i)-.55)*.3}J[39]=r[i+r2],Cd(r,i+i2,i+a2,o,mb*4);let rt=r[i+i2]*(1-I),it=.034-.016*L+(.016*W+r[i+y4])*(1-I)+.016*Math.abs(rt),at=xd(-.012,.024,bd(1.5,3.5,v)),ot=Math.cos(oe),st=Math.sin(oe),ct=Se*xd(.026,.01,L)+rt*.05,lt=p+(r[i+dv]-A)*.03+ot*ct+R*.13,ut=m+(r[i+fv]-j)*.03-st*ct+z*.13;J[39]=r[i+ly],Cd(r,i+sy,i+cy,o,hb*4);let dt=0,ft=F+yp[wf*3+1]-it-at*be+r[i+ay]+we*.004-r[i+sy],pt=-.11*L*ve-.05*(I-L)*ve,mt=.05*Se+.07*rt;J[38]=oe+pt,af(Z,_b),J[35]=mt,nf(Z,_b,Z,_b),J[36]=V*.34+R*.12,J[37]=ee*.34+z*.12,rf(s,l+wf*4,Z,_b),J[0]=sm,J[1]=cm,J[2]=lm,cf(s,l+wf*4);let ht=Y[0],gt=Y[1],_t=Y[2];J[0]=-sm,J[1]=cm,J[2]=lm,cf(s,l+wf*4);let vt=Y[0],yt=Y[1],bt=Y[2],xt=!1;for(let e=0;e<2;e++){let t=i+u6+e*l6,o=e===0?1:-1,s=lt+(e===0?ht:vt),c=ft+(e===0?gt:yt),l=ut+(e===0?_t:bt),u=r[t+l3]>.5,_=0,v=0,y=0,x=0,S=!1;if(b){let a=_e+.5*e;a-=Math.floor(a);let b=r[t+C3];if(r[t+C3]=a,_=(1-a)*2*ue,u){r[t+E3]+=n;let e=a>=fe;if(!e){let n=r[t+p3];J[24]=s,J[25]=c,J[26]=l,J[27]=r[t+u3],J[28]=r[t+d3]+nm,J[29]=r[t+f3],J[30]=Math.sin(n),J[31]=Math.cos(n),J[32]=o8(r,t,Math.sin(n),Math.cos(n)),i8(),Y[10]>t8&&(r[t+u3]-s)*he+(r[t+f3]-l)*ge<.1&&(e=!0)}e&&(u=!1,r[t+l3]=0,r[t+g3]=0,r[t+o6]=0,r[t+_3]=Math.max(_,.06),r[t+w3]=xd(.07,.25,L))}else a<b-.3&&(S=!0,_=-a*2*ue);if(!u){x=ae+o*.07;let e=o*xd(.1,.05,L),n=p+h*_,a=m+g*_;v=n+he*me*pe+ce*e+Math.sin(x)*-tm,y=a+ge*me*pe-le*e+Math.cos(x)*-tm;{let e=v+Math.sin(x)*tm-(s+h*(_>0?_:0)),n=y+Math.cos(x)*tm-(l+g*(_>0?_:0)),a=e*e+n*n,o=Eb*(f?.995:.97),u=(f?0:d(v,y))+em+nm+(a<o*o?Math.sqrt(o*o-a):0),p=(c+r[i+sy]-u)*yd(r[t+g3]*1.6);p>dt&&(dt=p)}}}else u?r[t+E3]+=n:(_=r[t+v3]-=n,this.home(i,e,p,m,ae),v=Y[0],y=Y[1],x=Y[2],_<=0&&(S=!0));if(!u){if(S)r[t+u3]=v,r[t+f3]=y,r[t+p3]=r[t+p3]+gd(x-r[t+p3]),r[t+d3]=f?0:d(v,y),r[t+l3]=1,r[t+g3]=1,r[t+E3]=0,r[t+T3]++,this.groundNormal(t),u=!0,b?r[i+oy]-=.05*L:r[i+n4]=.05;else{xt=!0;let e=r[t+_3],n=1-_/e;n=n<0?0:n>1?1:n;let i=r[t+g3];n<i&&(n=i);let a=yd(n),o=yd(i),s=o<.9995?(a-o)/(1-o):1;r[t+u3]+=(v-r[t+u3])*s,r[t+f3]+=(y-r[t+f3])*s,r[t+p3]+=gd(x-r[t+p3])*s,r[t+g3]=n,r[t+d3]=f?0:d(r[t+u3],r[t+f3])}}let C=r[t+g3],w=u?0:(r[t+o6]+r[t+w3]*6.75*C)*(1-C)*(1-C);r[t+h3]+=(w-r[t+h3])*a[b6];{let e=gd(r[t+p3]-oe-o*.2);e>1.15?r[t+p3]-=e-1.15:e<-1.15&&(r[t+p3]-=e+1.15)}}if(!b&&(r[i+n4]>0&&(r[i+n4]-=n),r[i+o2]>0&&(r[i+o2]-=n)<=0&&(r[i+o2]=-1),!xt&&r[i+n4]<=0)){let e=-1,t=.15,n=0;for(let a=0;a<2;a++){let o=i+u6+a*l6;this.home(i,a,p,m,ae);let s=Math.hypot(r[o+u3]-Y[0],r[o+f3]-Y[1]),c=s+.22*Math.abs(gd(r[o+p3]-Y[2])),l=lt+(a===0?ht:vt),u=ft+(a===0?gt:yt),d=ut+(a===0?_t:bt),f=r[o+p3];J[24]=l,J[25]=u,J[26]=d,J[27]=r[o+u3],J[28]=r[o+d3]+nm,J[29]=r[o+f3],J[30]=Math.sin(f),J[31]=Math.cos(f),J[32]=o8(r,o,Math.sin(f),Math.cos(f)),i8(),Y[10]>t8&&(c+=1),r[i+o2]<0&&r[i+r2]>0==(a===1)&&(r[o+s6]=(this.rnd(i)-.5)*.08,r[o+c6]=(this.rnd(i)-.5)*.11,this.home(i,a,p,m,ae),c=1+Math.hypot(r[o+u3]-Y[0],r[o+f3]-Y[1])),c>t&&(t=c,e=a,n=s)}if(r[i+o2]<0&&(r[i+o2]=0),e>=0){let t=i+u6+e*l6,a=_d(.115+.2*n,.115,.23);r[t+l3]=0,r[t+g3]=0,r[t+o6]=0,r[t+_3]=a,r[t+v3]=a,r[t+w3]=.03+.11*Math.min(n,.7)}}for(let e=0;e<2;e++){let t=i+u6+e*l6;if(r[t+a6]=0,r[t+l3]<.5)continue;let n=lt+(e===0?ht:vt),a=ft+(e===0?gt:yt),o=ut+(e===0?_t:bt),s=r[t+p3],c=Math.sin(s),l=Math.cos(s),u=r[t+u3],d=r[t+d3]+nm,p=r[t+f3],m=o8(r,t,c,l);if(!f){let e=u+c*tm-n,t=p+l*tm-o;if(e*c+t*l>0){let n=e*e+t*t,o=Eb*.97,s=a+r[i+sy]-(d+em+(n<o*o?Math.sqrt(o*o-n):0));s>dt&&(dt=s)}}let h=(J[24]=n,J[25]=a,J[26]=o,J[27]=u,J[28]=d,J[29]=p,J[30]=c,J[31]=l,J[32]=m,i8(),Y[10]);if(h>t8){let e=h>50&&(n-u)*c+(o-p)*l<0?0:t8,t=im+e+m,r=u-c*rm*Math.cos(t),i=d+rm*Math.sin(t),s=p-l*rm*Math.cos(t),f=r-n,g=i-a,_=s-o,v=Math.sqrt(f*f+g*g+_*_),y=v-Eb*.998;y>0&&(lt+=f/v*y,ft+=g/v*y,ut+=_/v*y),h=e}r[t+a6]=h}r[i+ly]=dt>.45?.45:dt,c[u+Cf*3]=p,c[u+Cf*3+1]=F,c[u+Cf*3+2]=m,J[38]=oe,af(s,l+Cf*4),c[u+wf*3]=lt,c[u+wf*3+1]=ft,c[u+wf*3+2]=ut;let St=0;if(ne){let e=t.aimX-p,n=t.aimZ-m;St=Math.atan2(t.aimY-(ft+.42),Math.sqrt(e*e+n*n)),St=_d(St,-1,1)}U>=0?(r[i+by]=r[i+o3]+(St-r[i+o3])*U,r[i+xy]=0):(J[39]=St,Cd(r,i+by,i+xy,o,lb*4)),t.shot&&ne&&(r[i+by]=St);let Ct=r[i+by];se+=(.11*L+.05*(I-L)+.13*L)*ve,se-=.05*B,se+=.06*tt,r[i+a4]=se;let wt=r[i+l4]*(1-.6*I);J[33]=se*.4-pt*.5,ef(Z,_b,s,l+wf*4),J[34]=wt+.03*W-Ct*.12-we*.01+.02*nt,tf(Z,_b,Z,_b),J[35]=-mt*.8,nf(Z,_b,Z,_b),J[36]=V*.28+R*.3,J[37]=ee*.28+z*.3,rf(s,l+Tf*4,Z,_b),J[33]=se*.6-pt*.5,ef(Z,_b,s,l+Tf*4),J[34]=wt*.6+.05*W-Ct*.2-we*.022-.035*B+.015*nt,tf(Z,_b,Z,_b),J[35]=-mt*.6+.03*Se*L,nf(Z,_b,Z,_b),J[36]=V*.38+R*.5,J[37]=ee*.38+z*.5,rf(s,l+Ef*4,Z,_b),this.fk(l,u,Tf,wf),this.fk(l,u,Ef,Tf);let Tt=oe+se,Et=c[u+Ef*3],en=c[u+Ef*3+1],tn=c[u+Ef*3+2];{let e,n=0,a=en+.38;if(ne)e=re,n=St*.9;else if(t.hasLook){let r=t.lookX-p,i=t.lookZ-m;e=Math.atan2(r,i),n=_d(Math.atan2(t.lookY-a,Math.sqrt(r*r+i*i)+.3),-.6,.6)}else b?(e=Math.atan2(h,g),n=.04):(e=te+r[i+e2]+r[i+C4],n=r[i+t2]);{let t=-gd(e-r[i+Sy]),n=r[i+Cy],a=ub*4,s=o[a]*t+o[a+1]*n;r[i+Cy]=o[a+2]*t+o[a+3]*n,r[i+Sy]+=s-t;let c=gd(r[i+Sy]-Tt);c>1.25?r[i+Sy]=Tt+1.25:c<-1.25&&(r[i+Sy]=Tt-1.25)}J[39]=n,Cd(r,i+wy,i+Ty,o,ub*4),J[38]=r[i+Sy],af(Z,wb),J[34]=-r[i+wy]+.1*W-.05*L+.02*B,tf(Z,wb,Z,wb);let c=gd(r[i+Sy]-Tt);J[35]=r[i+u4]*(1-W)+.13*W-c*.08+.035*Se*L,nf(Z,wb,Z,wb),J[36]=V*.26+r[i+u2]*.02-R*.35,J[37]=ee*.26+r[i+d2]*.02-z*.35,rf(s,l+tp*4,Z,wb),J[52]=.45,sf(s,l+ep*4,s,l+Ef*4,s,l+tp*4),this.fk(l,u,ep,Ef),this.fk(l,u,tp,ep)}for(let e=0;e<2;e++){let t=i+u6+e*l6,n=e===0?1:-1,o=e*r8,d=up+o,p=dp+o,m=fp+o,h=pp+o,g=lt+(e===0?ht:vt),_=ft+(e===0?gt:yt),v=ut+(e===0?_t:bt),y=r[t+l3]>.5,x=1;y||(x=yd(r[t+g3]*2-1),!f&&x>0&&this.groundNormal(t)),r[t+y3]+=(r[t+x3]*x-r[t+y3])*a[S6],r[t+b3]+=(r[t+S3]*x-r[t+b3])*a[S6];let S=r[t+y3],C=r[t+b3],w=Math.sqrt(1-S*S-C*C),T=r[t+p3],E=Math.sin(T),D=Math.cos(T);J[38]=T,af(Z,_b);{let e=1+w,t=1/Math.sqrt(C*C+S*S+e*e);Z[Tb]=C*t,Z[33]=0,Z[34]=-S*t,Z[35]=e*t,Td(Z,vb,Z,Tb,Z,_b)}let O=r[t+h3],k=r[t+u3],A=r[t+d3]+nm+O,j=r[t+f3],M=r[t+m3];if(y){J[0]=0,J[1]=em,J[2]=tm,cf(Z,vb);let e=(g-k-Y[0])*E+(v-j-Y[2])*D,n=r[t+a6],i=bd(.1,.5,e)*xd(.55,.95,L)*(b?1:.8);(M+=((i>n?i:n)-M)*a[x6])<n&&(M=n),r[t+e6]+=(1-r[t+e6])*a[w6]}else{let e=r[t+g3],n=xd(.45,1.25,L),i=-xd(.3,.1,L),o=e<.3?n:xd(n,i,yd((e-.3)/.6));M+=(o-M)*a[E6],r[t+e6]+=(0-r[t+e6])*a[w6]}r[t+m3]=M,J[34]=M,tf(Z,yb,Z,vb);let N=k,P=A,F=j;if(M<0){J[0]=0,J[1]=am,J[2]=om,cf(Z,vb);let e=Y[0],t=Y[1],n=Y[2];J[0]=0,J[1]=am,J[2]=om,cf(Z,yb),N+=e-Y[0],P+=t-Y[1],F+=n-Y[2]}J[0]=0,J[1]=em,J[2]=tm,cf(Z,yb);let I=N+Y[0],R=P+Y[1],z=F+Y[2],B=oe+n*.2+_d(gd(r[t+p3]-oe-n*.2),-1.5,1.5)*.5,V=Math.sin(B),ee=Math.cos(B);J[12]=g,J[13]=_,J[14]=v,J[15]=I,J[16]=R,J[17]=z,J[18]=Sp,J[19]=Cp,J[20]=V,J[21]=.06,J[22]=ee,J[23]=e8,mf(),r[t+i6]=Y[9];let te=Y[0],ne=Y[1],re=Y[2],H=Y[6],U=Y[7],W=Y[8];I=Y[3],R=Y[4],z=Y[5],J[6]=(te-g)/Sp,J[7]=(ne-_)/Sp,J[8]=(re-v)/Sp,J[9]=H,J[10]=U,J[11]=W,pf(s,l+d*4,0+e*2),J[6]=(I-te)/Cp,J[7]=(R-ne)/Cp,J[8]=(z-re)/Cp,J[9]=H,J[10]=U,J[11]=W,pf(s,l+p*4,1+e*2),wd(s,l+m*4,Z,yb);let ie=r[t+e6];J[34]=M>0?-M*ie:0,tf(s,l+h*4,Z,yb),c[u+d*3]=g,c[u+d*3+1]=_,c[u+d*3+2]=v,c[u+p*3]=te,c[u+p*3+1]=ne,c[u+p*3+2]=re,c[u+m*3]=I,c[u+m*3+1]=R,c[u+m*3+2]=z,J[0]=0,J[1]=-em,J[2]=-tm,cf(Z,yb);let ae=I+Y[0],G=R+Y[1],se=z+Y[2];c[u+h*3]=ae,c[u+h*3+1]=G,c[u+h*3+2]=se,M<0?(J[0]=0,J[1]=am,J[2]=om,cf(Z,yb),r[t+t6]=ae+Y[0],r[t+n6]=G+Y[1],r[t+r6]=se+Y[2]):(r[t+t6]=ae-S*nm,r[t+n6]=G-w*nm,r[t+r6]=se-C*nm)}let nn=l+Ef*4;{let e=L,n=xd(-.13,-.155,I)+.022*e*ve,a=xd(.075+.03*r[i+S4],0,I)+.016*e*be+we*.0035,o=xd(.06,.09,I)-.035*e*ve,d=xd(.74+r[i+f4],1.12+.3*r[i+f4],I)+.1*e*ye,f=xd(.56+.22*r[i+S4],.1,I)-.07*e*be,p=xd(.12,.32,I);J[33]=d,ef(Z,bb,s,nn),J[34]=f,tf(Z,bb,Z,bb),J[35]=p,nf(Z,bb,Z,bb),J[0]=n,J[1]=a,J[2]=o,cf(s,nn);let m=Et+Y[0],h=en+Y[1],g=tn+Y[2],_=1-.75*W;if(m+=r[i+m2]*_,h+=r[i+h2]*_,g+=r[i+g2]*_,W>.001){J[0]=-.135,J[1]=.19,J[2]=.075,cf(s,nn);let e=Et+Y[0],n=en+Y[1],a=tn+Y[2],o=r[i+vy]+r[i+E4],c=r[i+e3];if(ne){let s=t.aimX-e,l=t.aimZ-a,u=t.aimY-n-um.boreY,d=Math.sqrt(s*s+l*l);d<1e-4&&(s=Math.sin(ie),l=Math.cos(ie)),o=Math.atan2(s,l),c=Math.atan2(u,d>1e-4?d:1),r[i+E4]=gd(o-r[i+vy]),r[i+e3]=c}J[38]=o,af(Z,xb),J[34]=-c,tf(Z,xb,Z,xb),J[35]=.07,nf(Z,xb,Z,xb),J[52]=W,sf(Z,bb,Z,bb,Z,xb),m+=(e-m)*W,h+=(n-h)*W,g+=(a-g)*W}if(ne){J[0]=0,J[1]=0,J[2]=1,cf(Z,bb);let e=Y[0],n=Y[1],a=Y[2];J[0]=um.muzzle[0]-um.stock[0],J[1]=um.muzzle[1]-um.stock[1],J[2]=um.muzzle[2]-um.stock[2],cf(Z,bb);let o=t.aimX-m-Y[0],s=t.aimY-h-Y[1],c=t.aimZ-g-Y[2],l=Math.sqrt(o*o+s*s+c*c)||1;r[i+i4]=Math.acos(_d((e*o+n*s+a*c)/l,-1,1))}else r[i+i4]=0;(B>.001||B<-.001)&&(J[34]=-.075*B,tf(Z,bb,Z,bb),J[33]=.03*B*r[i+gy],ef(Z,bb,Z,bb),J[0]=0,J[1]=0,J[2]=-.05*B,cf(Z,bb),m+=Y[0],h+=Y[1],g+=Y[2]),J[0]=-um.stock[0],J[1]=-um.stock[1],J[2]=-um.stock[2],cf(Z,bb);let v=m+Y[0],y=h+Y[1],b=g+Y[2];J[33]=-.16*W-.1*L-.05*B,ef(Z,_b,s,nn),J[35]=.05*W+.028*we+.05*L,nf(s,l+np*4,Z,_b),J[33]=-.06*W+.1*L-.1*B,ef(Z,_b,s,nn),J[35]=-.13*W-.028*we-.05*L,nf(s,l+op*4,Z,_b),this.fk(l,u,np,Ef),this.fk(l,u,op,Ef),this.fk(l,u,rp,np),this.fk(l,u,sp,op),Td(Z,Sb,Z,bb,_m,0),J[0]=bm[0],J[1]=bm[1],J[2]=bm[2],cf(Z,Sb);let x=v-Y[0],S=y-Y[1],C=b-Y[2],w=c[u+sp*3],T=c[u+sp*3+1],E=c[u+sp*3+2];J[0]=xd(-.5,-.78,W),J[1]=xd(-.8,-.55,W),J[2]=-.3+.15*W,cf(s,nn),J[12]=w,J[13]=T,J[14]=E,J[15]=x,J[16]=S,J[17]=C,J[18]=Tp,J[19]=Ep,J[20]=Y[0],J[21]=Y[1],J[22]=Y[2],J[23]=.985,mf();let D=Y[0],O=Y[1],k=Y[2],A=Y[3],j=Y[4],M=Y[5],N=Y[6],P=Y[7],F=Y[8];J[6]=(D-w)/Tp,J[7]=(O-T)/Tp,J[8]=(k-E)/Tp,J[9]=N,J[10]=P,J[11]=F,pf(s,l+sp*4,6),J[6]=(A-D)/Ep,J[7]=(j-O)/Ep,J[8]=(M-k)/Ep,J[9]=N,J[10]=P,J[11]=F,pf(s,l+cp*4,7),c[u+cp*3]=D,c[u+cp*3+1]=O,c[u+cp*3+2]=k,c[u+lp*3]=A,c[u+lp*3+1]=j,c[u+lp*3+2]=M,wd(s,l+lp*4,Z,Sb);let R=v+(A-x),z=y+(j-S),V=b+(M-C);c[u+vp*3]=R,c[u+vp*3+1]=z,c[u+vp*3+2]=V,wd(s,l+vp*4,Z,bb),J[0]=um.muzzle[0],J[1]=um.muzzle[1],J[2]=um.muzzle[2],cf(Z,bb),r[i+r4]=R+Y[0],r[i+r4+1]=z+Y[1],r[i+r4+2]=V+Y[2],J[0]=0,J[1]=0,J[2]=1,cf(Z,bb),r[i+r4+3]=Y[0],r[i+r4+4]=Y[1],r[i+r4+5]=Y[2],Td(Z,Cb,Z,bb,vm,0),J[0]=um.foregrip[0],J[1]=um.foregrip[1],J[2]=um.foregrip[2],cf(Z,bb);let ee=R+Y[0],te=z+Y[1],re=V+Y[2];J[0]=xm[0],J[1]=xm[1],J[2]=xm[2],cf(Z,Cb);let H=ee-Y[0],U=te-Y[1],ae=re-Y[2],G=c[u+rp*3],oe=c[u+rp*3+1],se=c[u+rp*3+2];J[0]=xd(.45,.3,W),J[1]=xd(-.85,-.95,W),J[2]=-.25+.3*W,cf(s,nn),J[12]=G,J[13]=oe,J[14]=se,J[15]=H,J[16]=U,J[17]=ae,J[18]=Tp,J[19]=Ep,J[20]=Y[0],J[21]=Y[1],J[22]=Y[2],J[23]=.985,mf();let ce=Y[0],le=Y[1],ue=Y[2],de=Y[3],fe=Y[4],pe=Y[5],me=Y[6],he=Y[7],ge=Y[8];J[6]=(ce-G)/Tp,J[7]=(le-oe)/Tp,J[8]=(ue-se)/Tp,J[9]=me,J[10]=he,J[11]=ge,pf(s,l+rp*4,4),J[6]=(de-ce)/Ep,J[7]=(fe-le)/Ep,J[8]=(pe-ue)/Ep,J[9]=me,J[10]=he,J[11]=ge,pf(s,l+ip*4,5),c[u+ip*3]=ce,c[u+ip*3+1]=le,c[u+ip*3+2]=ue,c[u+ap*3]=de,c[u+ap*3+1]=fe,c[u+ap*3+2]=pe,wd(s,l+ap*4,Z,Cb)}if(t.shot){let e=r[i+v4]*(.85+.3*this.rnd(i)),t=(this.rnd(i)-.5)*2.4;r[i+hy]+=92*e,r[i+gy]=t+(t<0?-.4:.4),r[i+_y]=r[i+rv],r[i+oy]-=.12*e;let n=Math.sin(ie),a=Math.cos(ie),o=.7+.6*this.rnd(i);r[i+fy]-=n*.6*e*o,r[i+py]-=a*.6*e*o,r[i+f2]+=n*.8*o,r[i+p2]+=a*.8*o,r[i+yy]-=(2.5+3.5*this.rnd(i))*e}}fk(e,t,n,r){let i=this.BP;J[0]=bp[n*3],J[1]=bp[n*3+1],J[2]=bp[n*3+2],cf(this.BQ,e+r*4),i[t+n*3]=i[t+r*3]+Y[0],i[t+n*3+1]=i[t+r*3+1]+Y[1],i[t+n*3+2]=i[t+r*3+2]+Y[2]}resync(e,t,n,r,i,a,o,s,c,l){let u=this.S,d=e+u6,f=d+l6;for(let e=0;e<2;e++){let t=d+e*l6;u[t+l3]>.5||u[t+g3]<.5||(u[t+l3]=1,u[t+g3]=1,u[t+E3]=0,u[t+T3]++,u[t+d3]=this.flat?0:this.terrain(u[t+u3],u[t+f3]),this.groundNormal(t))}let p=u[d+l3]>.5,m=u[f+l3]>.5,h=(u[d+u3]+Math.sin(u[d+p3])*tm-t)*r+(u[d+f3]+Math.cos(u[d+p3])*tm-n)*i,g=(u[f+u3]+Math.sin(u[f+p3])*tm-t)*r+(u[f+f3]+Math.cos(u[f+p3])*tm-n)*i,_;if(p||m){let t=this.rndK(e,101+7*u[e+T4]),n=this.rndK(e,102+7*u[e+T4]),r=u[d+E3],i=u[f+E3],l=p&&m?r<.1&&i>=.1?1:i<.1&&r>=.1||t<.5==h>=g?0:1:+!p,v=l===0?h:g,y=s>1e-4?(c*s-v)/s:.5;y+=.4*n,y=y<0?0:y>.92?.92:y;let b=y*o;if(u[(l===0?f:d)+l3]<.5){let e=b+.5;e-=Math.floor(e);let t=(1-e)*2*a,n=.09;t<n&&(b=Math.max(0,b-(n-t)/(2*a)))}_=b-.5*l}else{let t=u[d+g3]>=u[f+g3]?0:1;_=1-(.065+.05*this.rndK(e,103+7*u[e+T4]))/(2*a)-.5*t}_-=Math.floor(_),u[e+_v]=_;for(let e=0;e<2;e++){let t=d+e*l6,n=_+.5*e;if(n-=Math.floor(n),u[t+C3]=n,u[t+l3]<.5){let e=(1-n)*2*a;u[t+_3]=Math.max(.06,e),u[t+o6]=u[t+h3],u[t+g3]=0,u[t+w3]=.1}}}onStop(e,t,n,r){let i=this.S,a=e+u6,o=a+l6,s=i[a+l3]>.5,c=i[o+l3]>.5,l=i[e+_v],u=(.262+.19*Math.exp(-r/2.2))*i[e+g4],d=l+.5;d-=Math.floor(d);let f=(1-l)*2*u,p=(1-d)*2*u,m;if(!s&&!c)m=f<=p?0:1;else if(!s)m=0;else if(!c)m=1;else{let e=r>1e-6?1/r:0;m=i[a+u3]*t*e+i[a+f3]*n*e>=i[o+u3]*t*e+i[o+f3]*n*e?0:1}i[e+l2]=m===0?1:-1;for(let e=0;e<2;e++){let t=a+e*l6;if(i[t+l3]>.5)continue;let n=i[t+g3],r=_d(e===0?f:p,.07,.12);e!==m&&(r+=.07),i[t+v3]=r,i[t+_3]=r/Math.max(.08,1-n)}i[e+n4]=.04}writeSkinMatrices(e,t,n=0,r=16,i=`columns`){this.writeMatrices(e,t,n,i===`rows3x4`?12:r,!0,i===`rows3x4`)}writeSkinRows3x4(e,t,n=0){this.writeMatrices(e,t,n,12,!0,!0)}writeBoneMatrices(e,t,n=0,r=16,i=`columns`){this.writeMatrices(e,t,n,i===`rows3x4`?12:r,!1,i===`rows3x4`)}writeMatrices(e,t,n,r,i,a){let o=this.BQ,s=this.BP,c=this.S,l=e*d6,u=c[l+w2],d=c[l+T2],f=c[l+E2],p=e*Sf*4,m=e*Sf*3,h=n,g=r===16;for(let e=0;e<Sf;e++,p+=4,m+=3,h+=r){let n=o[p],r=o[p+1],c=o[p+2],l=o[p+3],_=n*n,v=r*r,y=c*c,b=n*r,x=n*c,S=r*c,C=l*n,w=l*r,T=l*c,E=1-2*(v+y),D=2*(b+T),O=2*(x-w),k=2*(b-T),A=1-2*(_+y),j=2*(S+C),M=2*(x+w),N=2*(S-C),P=1-2*(_+v),F=s[m]-u,I=s[m+1]-d,L=s[m+2]-f;if(i){let t=yp[e*3],n=yp[e*3+1],r=yp[e*3+2];F-=E*t+k*n+M*r,I-=D*t+A*n+N*r,L-=O*t+j*n+P*r}a?(t[h]=E,t[h+1]=k,t[h+2]=M,t[h+3]=F,t[h+4]=D,t[h+5]=A,t[h+6]=N,t[h+7]=I,t[h+8]=O,t[h+9]=j,t[h+10]=P,t[h+11]=L):g?(t[h]=E,t[h+1]=D,t[h+2]=O,t[h+3]=0,t[h+4]=k,t[h+5]=A,t[h+6]=j,t[h+7]=0,t[h+8]=M,t[h+9]=N,t[h+10]=P,t[h+11]=0,t[h+12]=F,t[h+13]=I,t[h+14]=L,t[h+15]=1):(t[h]=E,t[h+1]=D,t[h+2]=O,t[h+3]=k,t[h+4]=A,t[h+5]=j,t[h+6]=M,t[h+7]=N,t[h+8]=P,t[h+9]=F,t[h+10]=I,t[h+11]=L)}}getPoseOrigin(e,t){let n=this.S,r=e*d6;t[0]=n[r+w2],t[1]=n[r+T2],t[2]=n[r+E2]}getPose(e,t){let n=t??{rot:new Float32Array(Sf*4),pos:new Float32Array(Sf*3)},r=this.BQ,i=this.BP,a=this.S,o=e*d6,s=e*Sf*4,c=e*Sf*3,l=xf.parents;for(let e=0;e<Sf;e++){let t=l[e];t<0?(n.rot[e*4]=r[s+e*4],n.rot[e*4+1]=r[s+e*4+1],n.rot[e*4+2]=r[s+e*4+2],n.rot[e*4+3]=r[s+e*4+3],n.pos[e*3]=i[c+e*3]-a[o+w2],n.pos[e*3+1]=i[c+e*3+1]-a[o+T2],n.pos[e*3+2]=i[c+e*3+2]-a[o+E2]):(Ed(Z,_b,r,s+t*4,r,s+e*4),n.rot[e*4]=Z[_b],n.rot[e*4+1]=Z[1],n.rot[e*4+2]=Z[2],n.rot[e*4+3]=Z[3],J[3]=i[c+e*3]-i[c+t*3],J[4]=i[c+e*3+1]-i[c+t*3+1],J[5]=i[c+e*3+2]-i[c+t*3+2],lf(r,s+t*4),n.pos[e*3]=Y[0],n.pos[e*3+1]=Y[1],n.pos[e*3+2]=Y[2])}return n}getMuzzle(e,t){let n=this.S,r=e*d6+r4;for(let e=0;e<6;e++)t[e]=n[r+e]}getBoneWorld(e,t,n){let r=e*Sf*4+t*4,i=e*Sf*3+t*3;n[0]=this.BP[i],n[1]=this.BP[i+1],n[2]=this.BP[i+2],n[3]=this.BQ[r],n[4]=this.BQ[r+1],n[5]=this.BQ[r+2],n[6]=this.BQ[r+3]}getFoot(e,t,n){let r=this.S,i=e*d6+u6+t*l6;return n.planted=r[i+l3]>.5,n.x=r[i+t6],n.y=r[i+n6],n.z=r[i+r6],n.ax=r[i+u3],n.ay=r[i+d3],n.az=r[i+f3],n.yaw=r[i+p3],n.pitch=r[i+m3],n.plants=r[i+T3],n.stretch=r[i+i6],n}aimError(e){return this.S[e*d6+i4]}clothLengthError(e){return p_(this.cloth,e)}clothWidthStretch(e){return m_(this.cloth,e)}ragdollState(e){return this.rag.state[e]}gaitPhase(e){return this.S[e*d6+_v]}},c8=E0();function l8(e,t){return new s8(e,t)}function u8(e,t,n,r=1){let i=e=>Math.max(0,Math.min(255,Math.round(e*255)));return r>=1?`rgb(${i(e)},${i(t)},${i(n)})`:`rgba(${i(e)},${i(t)},${i(n)},${r})`}function d8(e){let[t,n,r]=e,i=.92/Math.max(t,n,r,.001),a=[t*i*.86+.14,n*i*.86+.14,r*i*.86+.14];return{base:u8(t,n,r),bright:u8(a[0],a[1],a[2]),deep:u8(t*.42,n*.42,r*.42),rgb:a}}var f8=r.map(d8),p8=d8([.78,.74,.66]),m8=e=>f8[e]??p8,Q={panelTop:`rgba(27,28,32,0.93)`,panelBottom:`rgba(14,15,17,0.95)`,well:`rgba(7,8,9,0.72)`,raised:`#26282d`,raisedHi:`#34373d`,keyline:`rgba(0,0,0,0.72)`,line:`rgba(239,230,210,0.10)`,lineStrong:`rgba(239,230,210,0.22)`,ivory:`#efe6d2`,ivoryDim:`#b8b09e`,muted:`#8a8477`,faint:`#5d594f`,gold:`#c8a45c`,goldBright:`#ecd08a`,goldDim:`#7f6b40`,amber:`#ffb23a`,amberHot:`#ffd98a`,amberDeep:`#e2701c`,amberGlow:`rgba(255,170,50,0.55)`,danger:`#ff5a48`,dangerDeep:`#b3201c`,violet:`#b08cff`,violetDeep:`#5d3fc0`,ok:`#7fe08a`},h8={radiusPad:.12,radiusScale:1.27,thicknessPx:1.5,outlinePx:1,outlineAlpha:.72,own:[.94,.99,.8],ally:[1,.87,.45],enemy:[1,.56,.47],neutral:[.94,.9,.82],alpha:1,notches:4,notchFraction:.03,notchPhase:.125,hoverDashes:8,hoverDuty:.6,hoverAlpha:.8,facingTickLength:2.4,facingTickWidth:1.4,innerGlow:.35,innerGlowAlpha:0,popScale:1.15,popSeconds:.12,emissive:1};function g8(e){return e+h8.radiusPad}var _8=`modulepreload`,v8=function(e,t){return new URL(e,t).href},y8={},b8={},x8=function(e){return e.pathname.endsWith(`.css`)},S8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},C8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=v8(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=x8(i);return S8(y8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?b8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:_8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete b8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(b8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function w8(){let{makeDemoTrooper:e}=await C8(async()=>{let{makeDemoTrooper:e}=await import(`./model-CgoSLQhw.js`);return{makeDemoTrooper:e}},[],import.meta.url);return{source:`stand-in`,parts:[{name:`trooper`,asset:e()}]}}var T8=class{main;all=[];boneCount;paletteFloats;mirrors=[];viewCount=-1;vT;vC;vP;vB;constructor(e,t,n,r){if(t.parts.length===0)throw Error(`unit art has no parts`);for(let i of t.parts){let t=e.addModel(i.asset);if(t.boneCount!==r)throw Error(`unit part "${i.name}" has ${t.boneCount} bones, the animator drives ${r}`);this.all.push(e.createBatch(t,n))}this.main=this.all[0],this.mirrors=this.all.slice(1),this.boneCount=r,this.paletteFloats=r*12}sync(e){if(this.main.count=e,this.mirrors.length!==0){if(e!==this.viewCount){let t=this.main;this.vT=t.transforms.subarray(0,e*16),this.vC=t.teamColors.subarray(0,e*4),this.vP=t.params.subarray(0,e*4),this.vB=t.bones.subarray(0,e*this.paletteFloats),this.viewCount=e}for(let t of this.mirrors)t.count=e,t.transforms.set(this.vT),t.teamColors.set(this.vC),t.params.set(this.vP),t.bones.set(this.vB)}}},E8=class{anim;boneCount;paletteFloats;tmp=new Float64Array(8);constructor(e,t){this.anim=l8(e,{terrain:t}),this.boneCount=this.anim.boneCount,this.paletteFloats=this.boneCount*12}spawn(e,t,n,r,i,a,o){this.anim.spawn(e,t,n,r,i),this.anim.writeSkinRows3x4(e,a,o)}beginFrame(){this.anim.beginFrame()}update(e,t,n,r,i){return this.anim.update(e,t,n)?(this.anim.writeSkinRows3x4(e,r,i),!0):!1}origin(e,t,n,r){if(t)this.anim.getPoseOrigin(e,this.tmp),n[r]=this.tmp[0],n[r+1]=this.tmp[1],n[r+2]=this.tmp[2];else{let t=this.anim.origin;n[r]=t[e*3],n[r+1]=t[e*3+1],n[r+2]=t[e*3+2]}}muzzle(e,t){this.anim.getMuzzle(e,t)}lodForDistance(e){return this.anim.lodForDistance(e)}},ex={Selected:0,Hover:1,Marker:2},tx=e=>Number.isInteger(e)?e.toFixed(1):String(e),nx=h8,rx=`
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
    let halfW = max(${tx(nx.thicknessPx)} * ui, 1.25) * 0.5 * foot;
    let e = abs(dist - R);
    // Angle around the ring in turns, measured from the facing.
    let turns = atan2(fwd.x * rdir.y - fwd.y * rdir.x, dot(fwd, rdir)) / (2.0 * PI);
    var mask = 1.0;
    if (kind < 0.5) {
      let q = fract((turns - ${tx(nx.notchPhase)}) * ${tx(nx.notches)});
      let arc = min(q, 1.0 - q) / ${tx(nx.notches)} * 2.0 * PI * R;
      let gapHalf = ${tx(nx.notchFraction*.5)} * 2.0 * PI * R;
      mask = smoothstep(gapHalf - mpp * 0.5, gapHalf + mpp * 0.5, arc);
    } else {
      let q = fract(turns * ${tx(nx.hoverDashes)});
      let aa = mpp * ${tx(nx.hoverDashes)} / (2.0 * PI * R);
      mask = smoothstep(0.0, aa, q) * (1.0 - smoothstep(${tx(nx.hoverDuty)}, ${tx(nx.hoverDuty)} + aa, q));
    }
    line = (1.0 - smoothstep(halfW - foot * 0.5, halfW + foot * 0.5, e)) * mask;
    let outW = halfW + ${tx(nx.outlinePx)} * ui * foot;
    keyline = (1.0 - smoothstep(outW - foot * 0.5, outW + foot * 0.5, e)) * mask * ${tx(nx.outlineAlpha)};
    if (kind < 0.5) {
      // Facing tick just outside the ring.
      let a = dot(d.xz, fwd); let c = abs(fwd.x * d.z - fwd.y * d.x);
      let th = halfW * 2.0;
      let a0 = R + halfW; let a1 = a0 + th * ${tx(nx.facingTickLength)};
      let tick = smoothstep(a0 - mpp, a0, a) * (1.0 - smoothstep(a1, a1 + mpp, a)) * (1.0 - smoothstep(th * ${tx(nx.facingTickWidth*.5)}, th * ${tx(nx.facingTickWidth*.5)} + mpp, c));
      line = max(line, tick);
      keyline = max(keyline, tick * ${tx(nx.outlineAlpha)});
      glow = smoothstep(R * ${tx(1-nx.innerGlow)}, R, dist) * (1.0 - smoothstep(R - foot, R, dist)) * ${tx(nx.innerGlowAlpha)};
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
  return Out(vec4f(dc.color.rgb * (lit / a), a), vec4f(dc.color.rgb * (line * ${tx(nx.emissive)} + glow * 0.6) * op, 1.0));
}
`,ix=`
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
`;function ax(e,t,n){let r=e.device,i={data:new Float32Array(t*12),count:0,capacity:t},a={data:new Float32Array(n*12),count:0,capacity:n},o=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,s=r.createBuffer({label:`app-decals`,size:i.data.byteLength,usage:o}),c=r.createBuffer({label:`app-streaks`,size:a.data.byteLength,usage:o}),l=r.createBindGroupLayout({label:`app-fx`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}]}),u=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:s}}]}),d=r.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:c}}]}),f={color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`zero`,dstFactor:`one`}},p=r.createShaderModule({label:`app-decals`,code:rx}),m=r.createRenderPipeline({label:`app-decals`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l,e.layouts.depth]}),vertex:{module:p,entryPoint:`vs`},fragment:{module:p,entryPoint:`fs`,targets:[{format:e.formats.gbuffer[0],blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}}},{format:e.formats.emissive,blend:f}]},primitive:{cullMode:`front`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`always`}}),h=r.createShaderModule({label:`app-streaks`,code:ix}),g=r.createRenderPipeline({label:`app-streaks`,layout:r.createPipelineLayout({bindGroupLayouts:[e.layouts.frame,l]}),vertex:{module:h,entryPoint:`vs`},fragment:{module:h,entryPoint:`fs`,targets:[{format:e.formats.hdr,blend:f}]},primitive:{cullMode:`none`},depthStencil:{format:e.formats.depth,depthWriteEnabled:!1,depthCompare:`greater-equal`}}),_=e.addHooks({decals(e,t){let n=Math.min(i.count,i.capacity);n!==0&&(r.queue.writeBuffer(s,0,i.data,0,n*12),e.setPipeline(m),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,u),e.setBindGroup(2,t.depthBindGroup),e.draw(36,n))},forward(e,t){let n=Math.min(a.count,a.capacity);n!==0&&(r.queue.writeBuffer(c,0,a.data,0,n*12),e.setPipeline(g),e.setBindGroup(0,t.frameBindGroup),e.setBindGroup(1,d),e.draw(6,n))}});return{decals:i,streaks:a,dispose(){_(),s.destroy(),c.destroy()}}}var ox={move:q.Move,attackMove:q.AttackMove,stop:q.Stop,hold:q.Hold,patrol:q.Patrol},sx=e=>e===`move`||e===`attackMove`||e===`patrol`;function cx(e,t,n,r,i,a=-1){return e===`stop`?{type:q.Stop,units:t}:e===`hold`?{type:q.Hold,units:t,queue:i}:e===`move`&&a>=0?{type:q.AttackTarget,units:t,target:a,queue:i}:{type:ox[e],units:t,x:n,z:r,queue:i}}var lx=(()=>{let e=[[fc.Idle,T0.Idle],[fc.Moving,T0.Moving],[fc.Windup,T0.Windup],[fc.Backswing,T0.Backswing],[fc.Aiming,T0.Aiming],[fc.Dead,T0.Dead]],t=new Uint8Array(16).fill(T0.Idle);for(let[n,r]of e)t[n]=r;return t})(),ux=e=>e===fc.Windup||e===fc.Backswing||e===fc.Aiming,dx=class{acc=0;alpha=0;step;maxSteps;constructor(e=n,t=5){this.step=e,this.maxSteps=t}advance(e){if(!(e>0))return this.alpha=this.acc/this.step,0;this.acc+=e;let t=Math.floor(this.acc/this.step+1e-9);return t>this.maxSteps?(t=this.maxSteps,this.acc=0):(this.acc-=t*this.step,this.acc<0&&(this.acc=0)),this.alpha=this.acc/this.step,t}reset(){this.acc=0,this.alpha=0}};function fx(e,t,n,r,i){let a=e+(n-e)*i,o=t+(r-t)*i;return a*a+o*o<1e-4?Math.atan2(n,r):Math.atan2(a,o)}var px=6,mx=1.2,hx=.1,gx=.016,_x=1.8,vx=48,yx=.5,bx=.95,xx=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Sx=class{renderer;game;cam;poser;units;batch;lights;fx;art;overlay=null;groundMarkers=!0;animMs=0;posed=0;drawn=0;flatteners=new Float32Array(128);flattenerCount=0;flatDist=new Float32Array(32);inp=E0();ringOwn=new Float32Array(3);ringEnemy=new Float32Array(3);markerColor=new Float32Array([.62,.86,.42,1,.1,.07,.1,.75,.62]);muz=new Float64Array(8);scr=new Float32Array(3);pt=new Float32Array(3);camera;frame;dirtyReset=!1;hitFlashPeak=.05;constructor(e,t,n,r){this.renderer=e,this.game=t,this.cam=n,this.art=r,this.poser=new E8(t.maxUnits,(e,n)=>t.groundY(e,n)),this.units=new T8(e,r,t.maxUnits,this.poser.boneCount),this.batch=this.units.main,this.lights=e.createPointLights(256),this.fx=ax(e,t.maxUnits+t.markers.capacity+1,t.tracers.capacity*3);for(let e=0;e<3;e++)this.ringOwn[e]=xx(h8.own[e]),this.ringEnemy[e]=xx(h8.enemy[e]);this.camera={eye:n.eye,target:n.target,fovY:n.fovY,near:n.near},this.frame={camera:this.camera,lighting:null,time:0,batches:this.units.all,lights:this.lights,cut:!1};for(let e=0;e<t.maxUnits;e++)this.hide(e)}restart(){let e=this.game;for(let t=0;t<e.maxUnits;t++)this.hide(t);this.units.sync(0),this.fx.decals.count=0,this.fx.streaks.count=0,this.lights.count=0,this.flattenerCount=0}hide(e){let t=this.batch.transforms,n=e*16;t[n+12]=0,t[n+13]=-1e5,t[n+14]=0}setExposure(e){let t=e>.2?e:.2,n=gx/(t*t);this.hitFlashPeak=n>1?1:n}update(e,t,n,i,a){let o=performance.now(),s=this.game,c=s.view,l=this.cam,u=this.poser,d=this.inp,f=this.batch,p=f.transforms,m=f.teamColors,h=f.params,g=f.bones,_=u.paletteFloats,v=c.slotEnd,y=l.eye,b=this.fx.decals,x=b.data,S=this.overlay,C=s.sim.unitDefs,w=s.hovered,T=this.flatteners,E=this.flatDist,D=l.dist<vx,O=0,k=this.pt,A=this.scr,j=0,M=0,N=0,P=0;u.beginFrame();for(let o=0;o<v;o++){let f=s.vis[o];if(f===fd.None){this.hide(o);continue}let v=o*4,F,I,L,R=0;if(f===fd.Alive)F=c.prevX[o]+(c.x[o]-c.prevX[o])*t,I=c.prevZ[o]+(c.z[o]-c.prevZ[o])*t,L=fx(c.prevDirX[o],c.prevDirZ[o],c.dirX[o],c.dirZ[o],t);else{let e=n-s.deathTime[o];if(e>7.2){s.release(o),this.hide(o);continue}R=e>px?(e-px)/mx:0,F=s.deathX[o],I=s.deathZ[o],L=s.deathYaw[o]}if(s.fresh[o]?(s.fresh[o]=0,u.spawn(o,s.animSeed(o),F,I,L,g,o*_),h[v+3]=1,this.dirtyReset=!0):h[v+3]=0,d.x=F,d.z=I,d.yaw=L,d.hasAim=!1,d.hasLook=!1,f===fd.Alive){let e=c.state[o];d.state=lx[e],d.vx=c.velX[o],d.vz=c.velZ[o];let n=c.target[o];if(n>=0&&s.vis[n]===fd.Alive){let r=c.prevX[n]+(c.x[n]-c.prevX[n])*t,i=c.prevZ[n]+(c.z[n]-c.prevZ[n])*t,a=s.groundY(r,i)+pd;ux(e)?(d.hasAim=!0,d.aimX=r,d.aimY=a,d.aimZ=i):(d.hasLook=!0,d.lookX=r,d.lookY=a+.4,d.lookZ=i)}}else d.state=T0.Dead,d.vx=0,d.vz=0;d.shot=s.shot[o]===1,s.shot[o]=0,d.hit=s.hit[o]===1,s.hit[o]=0,d.hitDirX=s.hitDirX[o],d.hitDirZ=s.hitDirZ[o],d.hitStrength=1;let z=F-y[0],B=I-y[2],V=Math.sqrt(z*z+B*B+y[1]*y[1]);d.lod=u.lodForDistance(V),u.update(o,d,e,g,o*_)&&N++,P++;let ee=o*16;p[ee]=1,p[ee+5]=1,p[ee+10]=1,p[ee+15]=1,u.origin(o,f===fd.Corpse,p,ee+12);let te=s.visTeam[o],ne=r[te]??r[0];m[v]=ne[0],m[v+1]=ne[1],m[v+2]=ne[2];let re=s.hitTime[o],H=re>=0&&f===fd.Alive?1-(n-re)/hx:0,U=s.selected[o]===1,W=o===w;if(h[v]=H>0?(H>1?1:H)*this.hitFlashPeak:0,h[v+1]=+!!U,h[v+2]=R,D){let e=O<32?O++:V<E[31]?31:-1;if(e>=0){for(;e>0&&E[e-1]>V;e--){E[e]=E[e-1];let t=e*4;T[t]=T[t-4],T[t+1]=T[t-3],T[t+2]=T[t-2],T[t+3]=T[t-1]}let t=e*4;E[e]=V,T[t]=p[ee+12],T[t+1]=p[ee+13],T[t+2]=p[ee+14],T[t+3]=f===fd.Alive?yx:bx}}if(f!==fd.Alive)continue;let ie=p[ee+13];if(s.rx[o]=F,s.ry[o]=ie,s.rz[o]=I,(U||W)&&j<b.capacity){let e=j++*12,t=te===0?this.ringOwn:this.ringEnemy,r=U?(n-s.selTime[o])/h8.popSeconds:1;x[e]=F,x[e+1]=ie,x[e+2]=I,x[e+3]=g8(C[c.kind[o]].radius),x[e+4]=t[0],x[e+5]=t[1],x[e+6]=t[2],x[e+7]=U?ex.Selected:ex.Hover,x[e+8]=Math.sin(L),x[e+9]=Math.cos(L),x[e+10]=r>=0&&r<1?h8.popScale+(1-h8.popScale)*(1-(1-r)*(1-r)):1,x[e+11]=U?h8.alpha:h8.hoverAlpha}S&&M<S.x.length&&(k[0]=F,k[1]=ie+_x+.12,k[2]=I,l.project(k,i,a,A)&&A[0]>-40&&A[0]<i+40&&A[1]>-20&&A[1]<a+40&&(S.x[M]=A[0],S.y[M]=A[1],S.health[M]=c.hp[o]/C[c.kind[o]].hp,S.team[M]=te,S.flags[M]=!!U|(W?2:0),S.dist[M]=V,M++))}S&&(S.count=M),this.posed=N,this.drawn=P,this.flattenerCount=O,this.units.sync(v);let F=s.markers;if(F.prune(n),this.groundMarkers)for(let e=0;e<F.count&&j<b.capacity;e++){let t=j++*12,r=F.kind[e]===od.Attack?3:F.kind[e]===od.Patrol?6:0;x[t]=F.x[e],x[t+1]=F.y[e],x[t+2]=F.z[e],x[t+3]=1.15,x[t+4]=this.markerColor[r],x[t+5]=this.markerColor[r+1],x[t+6]=this.markerColor[r+2],x[t+7]=ex.Marker,x[t+8]=0,x[t+9]=1,x[t+10]=F.progress(e,n),x[t+11]=1}b.count=j;let I=s.tracers,L=this.muz;for(let e=0;e<I.count;e++)I.started[e]||(u.muzzle(I.shooter[e],L),I.start(e,L[0],L[1],L[2]));let R=this.fx.streaks,z=this.lights;R.count=0,z.count=0,I.emit(n,R,z),this.animMs=performance.now()-o}poseHash(){let e=new Uint32Array(this.batch.bones.buffer,this.batch.bones.byteOffset,this.batch.count*this.poser.paletteFloats),t=new Uint32Array(this.batch.transforms.buffer,this.batch.transforms.byteOffset,this.batch.count*16),n=0x811c9dc5;for(let t=0;t<e.length;t++)n=Math.imul(n^e[t],16777619);for(let e=0;e<t.length;e++)n=Math.imul(n^t[e],16777619);return n>>>0}hold(){if(!this.dirtyReset)return;let e=this.batch.params;for(let t=0;t<this.batch.count;t++)e[t*4+3]=0;this.units.sync(this.batch.count),this.dirtyReset=!1}syncCamera(){let e=this.camera;e.fovY=this.cam.fovY,e.near=this.cam.near}draw(e,t,n){let r=this.frame;this.syncCamera(),r.lighting=e,r.time=t,r.cut=n,this.setExposure(e.exposure),this.renderer.render(r)}},Cx=class{box={active:!1,x0:0,y0:0,x1:0,y1:0};mouseX=-1;mouseY=-1;armed=null;terrain=void 0;anchor=new Float32Array(3);keys=new Set;panDrag=!1;leftDown=!1;lastGroupKey=-1;lastGroupTime=0;lastClickTime=0;lastClickX=0;lastClickY=0;cleanup=[];canvas;cam;h;constructor(e,t,n){this.canvas=e,this.cam=t,this.h=n;let r=(e,t,n,r)=>{e.addEventListener(t,n,r),this.cleanup.push(()=>e.removeEventListener(t,n,r))};r(e,`contextmenu`,e=>e.preventDefault()),r(e,`pointerdown`,e=>this.pointerDown(e)),r(window,`pointermove`,e=>this.pointerMove(e)),r(window,`pointerup`,e=>this.pointerUp(e)),r(e,`pointerleave`,()=>{!this.leftDown&&!this.panDrag&&(this.mouseX=-1,this.mouseY=-1)}),r(e,`wheel`,e=>this.wheel(e),{passive:!1}),r(window,`keydown`,e=>this.keyDown(e)),r(window,`keyup`,e=>this.keys.delete(e.code)),r(window,`blur`,()=>{this.keys.clear(),this.box.active=!1,this.leftDown=!1,this.panDrag=!1})}dispose(){for(let e of this.cleanup)e();this.cleanup.length=0}pos(e){let t=this.canvas.getBoundingClientRect();return[(e.clientX-t.left)*(this.canvas.width/t.width),(e.clientY-t.top)*(this.canvas.height/t.height)]}pointerDown(e){let[t,n]=this.pos(e);this.mouseX=t,this.mouseY=n;try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(e.button===0){if(this.armed){this.h.order(this.armed,t,n,e.shiftKey),e.shiftKey||(this.armed=null);return}this.leftDown=!0,this.box.active=!0,this.box.x0=this.box.x1=t,this.box.y0=this.box.y1=n}else if(e.button===2){if(this.armed){this.armed=null;return}this.h.order(`move`,t,n,e.shiftKey)}else e.button===1&&(this.panDrag=!0,e.preventDefault())}pointerMove(e){let[t,n]=this.pos(e);if(this.panDrag){let e=2*this.cam.dist*Math.tan(this.cam.fovY*.5)/this.canvas.height;this.cam.pan(-(t-this.mouseX)*e,(n-this.mouseY)*e*1.35)}this.mouseX=t,this.mouseY=n,this.leftDown&&(this.box.x1=t,this.box.y1=n)}pointerUp(e){if(e.button===1){this.panDrag=!1;return}if(e.button!==0||!this.leftDown)return;this.leftDown=!1,this.box.active=!1;let t=this.box,n=Math.abs(t.x1-t.x0)<5&&Math.abs(t.y1-t.y0)<5,r=performance.now();n&&r-this.lastClickTime<280&&Math.hypot(t.x1-this.lastClickX,t.y1-this.lastClickY)<8&&this.h.selectAllOfType?this.h.selectAllOfType(t.x1,t.y1):this.h.select(Math.min(t.x0,t.x1),Math.min(t.y0,t.y1),Math.max(t.x0,t.x1),Math.max(t.y0,t.y1),n,e.shiftKey),n&&(this.lastClickTime=r,this.lastClickX=t.x1,this.lastClickY=t.y1)}wheel(e){e.preventDefault();let[t,n]=this.pos(e),r=Math.exp(Math.sign(e.deltaY)*Math.min(Math.abs(e.deltaY),240)*.0016),i=this.anchor;r<1&&this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,i,this.terrain)?this.cam.zoomBy(r,i):this.cam.zoomBy(r)}keyDown(e){if(e.repeat)return;this.keys.add(e.code);let t=this.mouseX,n=this.mouseY;switch(e.code){case`KeyA`:this.armed=`attackMove`;break;case`KeyP`:this.armed=`patrol`;break;case`KeyS`:this.armed=null,this.h.order(`stop`,t,n,e.shiftKey);break;case`KeyH`:this.armed=null,this.h.order(`hold`,t,n,e.shiftKey);break;case`Escape`:this.armed=null;break;case`F1`:this.cam.setPreset(`command`),e.preventDefault();break;case`F2`:this.cam.setPreset(`tactical`),e.preventDefault();break;case`F3`:this.cam.setPreset(`macro`),e.preventDefault();break;default:if(e.code.startsWith(`Digit`)){let t=+e.code.slice(5),n=performance.now(),r=!e.ctrlKey&&this.lastGroupKey===t&&n-this.lastGroupTime<320;this.h.group(t,e.ctrlKey,r),this.lastGroupKey=t,this.lastGroupTime=n,e.ctrlKey&&e.preventDefault()}}}update(e,t=!0){let n=0,r=0;if(this.keys.has(`ArrowLeft`)&&--n,this.keys.has(`ArrowRight`)&&(n+=1),this.keys.has(`ArrowUp`)&&(r+=1),this.keys.has(`ArrowDown`)&&--r,t&&!this.panDrag&&this.mouseX>=0&&document.hasFocus()){let e=this.canvas.width,t=this.canvas.height;this.mouseX<=6?--n:this.mouseX>=e-6&&(n+=1),this.mouseY<=6?r+=1:this.mouseY>=t-6&&--r}if(n||r){let t=this.cam.dist*1.15,i=Math.hypot(n,r);this.cam.pan(n/i*t*e,r/i*t*e)}this.keys.has(`KeyQ`)&&(this.cam.goalYaw-=1.6*e),this.keys.has(`KeyE`)&&(this.cam.goalYaw+=1.6*e)}};function wx(e){return{count:0,slot:new Int32Array(e),fx:new Float32Array(e),fy:new Float32Array(e),hx:new Float32Array(e),hy:new Float32Array(e),r:new Float32Array(e),depth:new Float32Array(e)}}function Tx(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-9?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+o*l-e,d=r+s*l-t;return u*u+d*d}function Ex(e,t,n,r,i,a,o,s){let c=0,l=1,u=n-e,d=r-t;for(let n=0;n<4;n++){let r=n===0?-u:n===1?u:n===2?-d:d,f=n===0?e-i:n===1?o-e:n===2?t-a:s-t;if(r===0){if(f<0)return!1;continue}let p=f/r;if(r<0){if(p>l)return!1;p>c&&(c=p)}else{if(p<c)return!1;p<l&&(l=p)}}return!0}function e5(e,t,n,r=4){let i=-1,a=1/0;for(let o=0;o<e.count;o++){let s=e.r[o]+r;Tx(t,n,e.fx[o],e.fy[o],e.hx[o],e.hy[o])>s*s||e.depth[o]<a&&(a=e.depth[o],i=o)}return i}function t5(e,t,n,r,i,a){if(t>r){let e=t;t=r,r=e}if(n>i){let e=n;n=i,i=e}let o=0;for(let s=0;s<e.count&&o<a.length;s++){let c=e.fx[s]+(e.hx[s]-e.fx[s])*.66,l=e.fy[s]+(e.hy[s]-e.fy[s])*.66,u=e.r[s]*.6;Ex(e.fx[s],e.fy[s],c,l,t-u,n-u,r+u,i+u)&&(a[o++]=s)}return o}function n5(e,t,n,r){let i=0;for(let a=0;a<e.count&&i<r.length;a++)e.fx[a]>=0&&e.fx[a]<=t&&e.hy[a]<=n&&e.fy[a]>=0&&(r[i++]=a);return i}var r5=class{input;onOrder=null;hoverKind=`none`;canvas;cam;game;own;foes;hits;p=new Float32Array(3);s0=new Float32Array(3);s1=new Float32Array(3);ground=new Float32Array(3);constructor(e,t,n){this.canvas=e,this.cam=t,this.game=n,this.own=wx(n.maxUnits),this.foes=wx(n.maxUnits),this.hits=new Int32Array(n.maxUnits),this.input=new Cx(e,t,{select:(e,t,n,r,i,a)=>this.select(e,t,n,r,i,a),order:(e,t,n,r)=>this.order(e,t,n,r),group:(e,t,n)=>this.group(e,t,n),selectAllOfType:(e,t)=>this.selectAll(e,t)}),this.input.terrain=n.hf}dispose(){this.input.dispose()}project(e,t){let n=this.game,r=this.cam,i=this.canvas.width,a=this.canvas.height,o=this.p,s=this.s0,c=this.s1,l=n.view.slotEnd,u=0;for(let d=0;d<l;d++)n.vis[d]===fd.Alive&&n.visTeam[d]===0===t&&(o[0]=n.rx[d],o[1]=n.ry[d],o[2]=n.rz[d],r.project(o,i,a,s)&&(o[1]+=_x,r.project(o,i,a,c)&&(e.slot[u]=d,e.fx[u]=s[0],e.fy[u]=s[1],e.hx[u]=c[0],e.hy[u]=c[1],e.depth[u]=s[2],e.r[u]=r.pixelsFor(.42,o,a),u++)));e.count=u}hover(e){let t=this.game,n=this.input;if(t.hovered=-1,this.hoverKind=`none`,e||n.mouseX<0||n.box.active&&(Math.abs(n.box.x1-n.box.x0)>4||Math.abs(n.box.y1-n.box.y0)>4))return;this.project(this.foes,!1);let r=e5(this.foes,n.mouseX,n.mouseY,6);r>=0?(t.hovered=this.foes.slot[r],this.hoverKind=`enemy`):(this.project(this.own,!0),(r=e5(this.own,n.mouseX,n.mouseY,6))>=0&&(t.hovered=this.own.slot[r],this.hoverKind=`own`))}select(e,t,n,r,i,a){let o=this.game,s=this.own;if(this.project(s,!0),i){let n=e5(s,e,t,6);if(n<0){a||o.clearSelection();return}let r=s.slot[n];a?o.setSelected(r,o.selected[r]===0):(o.clearSelection(),o.setSelected(r,!0));return}let c=t5(s,e,t,n,r,this.hits);if(c===0)a||o.clearSelection();else{a||o.clearSelection();for(let e=0;e<c;e++)o.setSelected(s.slot[this.hits[e]],!0)}}selectAll(e,t){let n=this.game,r=this.own;if(this.project(r,!0),e5(r,e,t,6)<0){n.clearSelection();return}let i=n5(r,this.canvas.width,this.canvas.height,this.hits);n.clearSelection();for(let e=0;e<i;e++)n.setSelected(r.slot[this.hits[e]],!0)}order(e,t,n,r){let i=this.game;if(i.selectedCount===0)return;if(!sx(e)){i.issue(cx(e,i.selectionIds(),0,0,r)),this.onOrder?.(e,-1,t,n);return}let a=-1;if(e===`move`){this.project(this.foes,!1);let e=e5(this.foes,t,n,6);e>=0&&(a=this.foes.slot[e])}let o=this.ground;if(a>=0)o[0]=i.rx[a],o[1]=i.ry[a],o[2]=i.rz[a];else if(!this.cam.pickGround(t,n,this.canvas.width,this.canvas.height,o,i.hf))return;this.orderAt(e,o[0],o[2],r,a,t,n)}orderAt(e,t,n,r,i=-1,a=NaN,o=NaN){let s=this.game;if(s.selectedCount===0)return;let c=s.selectionIds();if(c.length===0)return;s.issue(cx(e,c,t,n,r,i>=0?s.visId[i]:-1));let l=i>=0||e===`attackMove`?od.Attack:e===`patrol`?od.Patrol:od.Move;s.markers.add(t,s.groundY(t,n),n,l,s.renderT),this.onOrder?.(e,l,a,o)}command(e){let t=this.input;sx(e)?t.armed=e:(t.armed=null,this.order(e,t.mouseX,t.mouseY,!1))}group(e,t,n){let r=this.game;t?r.assignGroup(e):r.recallGroup(e)&&n&&r.selectionCentre(this.p)&&this.cam.lookAt(this.p[0],this.p[2])}},i5=.5523;function a5(e,t=1,n=1,r=0,i=0){let a=new Path2D,o=0,s=e.length;for(;o<s;)switch(e[o]){case 0:a.moveTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 1:a.lineTo(e[o+1]*t+r,e[o+2]*n+i),o+=3;break;case 2:a.quadraticCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i),o+=5;break;case 3:a.bezierCurveTo(e[o+1]*t+r,e[o+2]*n+i,e[o+3]*t+r,e[o+4]*n+i,e[o+5]*t+r,e[o+6]*n+i),o+=7;break;default:a.closePath(),o+=1}return a}function o5(e,t,n,r,i,a,o){let s=0,c=e.length;for(;s<c;){let c=e[s],l=c===0||c===1?1:c===2?2:c===3?3:0;for(let c=0;c<l;c++){let l=e[s+1+c*2],u=e[s+2+c*2];e[s+1+c*2]=t*l+r*u+a,e[s+2+c*2]=n*l+i*u+o}s+=1+l*2}return e}var s5=class{d=[];k;constructor(e=i5){this.k=e}poly(e,t=!1){let n=e.length/3;if(n<3)return this;let r=0;for(let t=0;t<n;t++){let i=(t+1)%n;r+=e[t*3]*e[i*3+1]-e[i*3]*e[t*3+1]}let i=r>0!==t,a=this.d,o=this.k;for(let t=0;t<n;t++){let r=i?n-1-t:t,s=i?(r+1)%n:(r+n-1)%n,c=i?(r+n-1)%n:(r+1)%n,l=e[r*3],u=e[r*3+1],d=e[r*3+2];if(d>0){let n=e[s*3]-l,r=e[s*3+1]-u,i=e[c*3]-l,f=e[c*3+1]-u,p=Math.hypot(n,r),m=Math.hypot(i,f),h=e[s*3+2]>0?p*.5:p,g=e[c*3+2]>0?m*.5:m;d=Math.min(d,h,g),n/=p,r/=p,i/=m,f/=m;let _=l+n*d,v=u+r*d,y=l+i*d,b=u+f*d;a.push(t===0?0:1,_,v),a.push(3,_+(l-_)*o,v+(u-v)*o,y+(l-y)*o,b+(u-b)*o,y,b)}else a.push(t===0?0:1,l,u)}return a.push(4),this}rect(e,t,n,r,i=0,a=!1){return this.poly([e,t,i,n,t,i,n,r,i,e,r,i],a)}ellipse(e,t,n,r,i=!1,a=i5){let o=this.d,s=i?-1:1;return o.push(0,e,t+r),o.push(3,e+s*n*a,t+r,e+s*n,t+r*a,e+s*n,t),o.push(3,e+s*n,t-r*a,e+s*n*a,t-r,e,t-r),o.push(3,e-s*n*a,t-r,e-s*n,t-r*a,e-s*n,t),o.push(3,e-s*n,t+r*a,e-s*n*a,t+r,e,t+r),o.push(4),this}},c5=16,l5=3.2,u5=class{subs=[];cur=null;x=0;y=0;w=1;k;constructor(e=i5){this.k=e}m(e,t,n=1){return this.cur={pts:[e,t,n],closed:!1,cap0:0,cap1:0},this.subs.push(this.cur),this.x=e,this.y=t,this.w=n,this}l(e,t,n=this.w){return this.cur.pts.push(e,t,n),this.x=e,this.y=t,this.w=n,this}c(e,t,n,r,i,a,o=this.w){let s=this.cur.pts,c=this.x,l=this.y,u=this.w;for(let d=1;d<=c5;d++){let f=d/c5,p=1-f,m=p*p*p,h=3*p*p*f,g=3*p*f*f,_=f*f*f;s.push(m*c+h*e+g*n+_*i,m*l+h*t+g*r+_*a,u+(o-u)*f)}return this.x=i,this.y=a,this.w=o,this}a(e,t,n,r,i=this.w,a=this.k){let o=this.x,s=this.y;return this.c(o+(e-o)*a,s+(t-s)*a,n+(e-n)*a,r+(t-r)*a,n,r,i)}ap(e,t,n,r,i,a,o,s,c=!1,l=this.w,u=this.k){let d=e+(n-e)*u,f=t+(r-t)*u,p=i+(n-i)*u,m=a+(r-a)*u,h=this.w;for(let n=0;n<=c5;n++){let r=n/c5,u=o+(s-o)*r,g=1-u,_=g*g*g,v=3*g*g*u,y=3*g*u*u,b=u*u*u,x=_*e+v*d+y*p+b*i,S=_*t+v*f+y*m+b*a;n===0?c&&this.m(x,S,l):(this.cur.pts.push(x,S,c?l:h+(l-h)*r),this.x=x,this.y=S)}return this.w=l,this}z(){return this.cur.closed=!0,this}caps(e,t){return this.cur.cap0=e,this.cur.cap1=t,this}map(e){for(let t of this.subs)for(let n=0;n<t.pts.length;n+=3){let r=e(t.pts[n],t.pts[n+1]);t.pts[n]=r[0],t.pts[n+1]=r[1]}return this}expand(e,t){for(let n of this.subs)d5(n,e,t);return t}};function d5(e,t,n){let r=e.pts,i=[];for(let e=0;e<r.length;e+=3){let t=i.length;t&&Math.abs(i[t-3]-r[e])<1e-4&&Math.abs(i[t-2]-r[e+1])<1e-4||i.push(r[e],r[e+1],r[e+2])}let a=i.length/3;if(e.closed&&a>2&&Math.abs(i[0]-i[a*3-3])<1e-4&&Math.abs(i[1]-i[a*3-2])<1e-4&&(i.length-=3,a--),a<2)return;let o=[],s=[],c=(e,t)=>{let n=i[t*3]-i[e*3],r=i[t*3+1]-i[e*3+1],a=Math.hypot(n,r)||1;return[n/a,r/a]};for(let n=0;n<a;n++){let r=i[n*3],l=i[n*3+1],u=t*i[n*3+2],d=n===0,f=n===a-1;if(!e.closed&&(d||f)){let[t,n]=d?c(0,1):c(a-2,a-1),i=-n,f=t,p=d?e.cap0:e.cap1,m=0,h=0;p===1&&Math.abs(n)>.05?(m=-(f*u)/n,h=f*u/n):p===2&&Math.abs(t)>.05&&(m=-(i*u)/t,h=i*u/t),o.push(r+i*u+t*m,l+f*u+n*m),s.push(r-i*u+t*h,l-f*u+n*h);continue}let[p,m]=c((n+a-1)%a,n),[h,g]=c(n,(n+1)%a),_=-m,v=p,y=-g,b=h,x=_+y,S=v+b,C=x*x+S*S;if(C<1e-5)o.push(r+y*u,l+b*u),s.push(r-y*u,l-b*u);else if(2/Math.sqrt(C)<=l5){let e=2*u/C;o.push(r+x*e,l+S*e),s.push(r-x*e,l-S*e)}else{let e=l5*u/Math.sqrt(C);p*g-m*h>0?(o.push(r+x*e,l+S*e),s.push(r-_*u,l-v*u,r-y*u,l-b*u)):(o.push(r+_*u,l+v*u,r+y*u,l+b*u),s.push(r-x*e,l-S*e))}}if(e.closed){n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);n.push(4),n.push(0,s[s.length-2],s[s.length-1]);for(let e=s.length-4;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}else{n.push(0,o[0],o[1]);for(let e=2;e<o.length;e+=2)n.push(1,o[e],o[e+1]);for(let e=s.length-2;e>=0;e-=2)n.push(1,s[e],s[e+1]);n.push(4)}}function f5(e,t){let n=t.size/1e3;return t.hint===!1||t.size>28?n:Math.max(1,Math.round(e.cap*n))/e.cap}function p5(e,t,n,r,i){let a=i.tracking??0,o=i.kerning!==!1,s=0,c=0;for(let i=0;i<r;i++){let l=t===null?n[i]:t.charCodeAt(i),u=e.glyphs.get(l)??e.missing;o&&c&&(s+=e.kern.get(c<<16|l)??0),s+=u.adv,i<r-1&&(s+=a),c=l}return s}function m5(e,t,n){return p5(e,t,null,t.length,n)*f5(e,n)}function h5(e,t,n,r,i,a,o,s){let c=f5(t,s),l=p5(t,n,r,i,s)*c;if(i===0)return 0;let u=s.hint!==!1&&s.size<=28;s.align===`center`?a-=l*.5:s.align===`right`&&(a-=l),s.baseline===`middle`?o+=t.cap*c*.5:s.baseline===`top`&&(o+=t.cap*c),u&&(a=Math.round(a),o=Math.round(o));let d=s.tracking??0,f=s.kerning!==!1,p=t.glyphs,m=t.kern,h=t.missing,g=s.stroke&&s.strokeWidth?2:1;e.save(),e.translate(a,o),e.scale(c,-c);for(let t=0;t<g;t++){let a=g===2&&t===0;if(a)e.strokeStyle=s.stroke,e.lineWidth=s.strokeWidth*2/c,e.lineJoin=`round`;else{if(s.fill===null)break;s.fill!==void 0&&(e.fillStyle=s.fill),s.glow&&(e.shadowColor=s.glow,e.shadowBlur=s.glowBlur??8)}let o=0,l=0,u=0;for(let t=0;t<i;t++){let i=n===null?r[t]:n.charCodeAt(t),s=p.get(i)??h;f&&u&&(o+=m.get(u<<16|i)??0),s.d.length&&(s.p===null&&(s.p=a5(s.d)),o!==l&&(e.translate(o-l,0),l=o),a?e.stroke(s.p):e.fill(s.p)),o+=s.adv+d,u=i}t===0&&g===2&&e.translate(-l,0)}return e.restore(),l}function g5(e){for(let t of e.glyphs.values())t.p===null&&(t.p=a5(t.d));e.missing.p===null&&(e.missing.p=a5(e.missing.d))}function _5(e,t,n,r,i,a){return h5(e,t,n,null,n.length,r,i,a)}var v5=class{codes;len=0;constructor(e=48){this.codes=new Uint16Array(e)}clear(){return this.len=0,this}ch(e){return this.len<this.codes.length&&(this.codes[this.len++]=e),this}str(e){for(let t=0;t<e.length;t++)this.ch(e.charCodeAt(t));return this}int(e,t=1,n=0){e=Math.max(0,Math.floor(e+1e-6));let r=1;for(let t=e;t>=10;t=Math.floor(t/10))r++;r<t&&(r=t);let i=this.len,a=n?Math.floor((r-1)/3):0,o=r+a;if(i+o>this.codes.length)return this;let s=i+o-1;for(let t=0;t<r;t++)n&&t>0&&t%3==0&&(this.codes[s--]=n),this.codes[s--]=48+e%10,e=Math.floor(e/10);return this.len=i+o,this}fixed(e,t){let n=1;for(let e=0;e<t;e++)n*=10;let r=Math.max(0,Math.round(e*n));return this.int(Math.floor(r/n)),t>0&&(this.ch(46),this.int(r%n,t)),this}clock(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?this.int(n).ch(58).int(r,2):this.int(r,2),this.ch(58).int(i,2)}toString(){return String.fromCharCode(...this.codes.subarray(0,this.len))}};function y5(e,t,n){return p5(e,null,t.codes,t.len,n)*f5(e,n)}function b5(e,t,n,r,i,a){return h5(e,t,null,n.codes,n.len,r,i,a)}function x5(e,t,n,r){let i=[];for(let a of t.split(`
`)){let t=``;for(let o of a.split(` `)){let a=t?t+` `+o:o;t&&m5(e,a,n)>r?(i.push(t),t=o):t=a}i.push(t)}return i}function S5(e,t,n,r,i){return{name:e,cap:t,xh:n,asc:r,desc:i,glyphs:new Map,kern:new Map,missing:{adv:500,d:[],p:null}}}function C5(e,t,n,r){for(let i=0;i<t.length;i++)for(let a=0;a<n.length;a++)e.kern.set(t.charCodeAt(i)<<16|n.charCodeAt(a),r)}var w5=700,T5=548,E5=.205,e7=-.205*w5*.36,t7=class{o=new s5(.6);put(e,t){let n=[];for(let t of e)n.push(t[0],t[1],t[2]??0);this.o.poly(n,t)}solid(...e){return this.put(e,!1),this}hole(...e){return this.put(e,!0),this}bar(e,t,n,r,i){return this.solid([e,t],[e+i,t],[n+i,r],[n,r])}box(e,t,n,r,i=0){return this.solid([e,t,i],[n,t,i],[n,r,i],[e,r,i])}},n7=700,r7=510,i7=736,a7=-190,o7=10,s7=.61,c7=570;function l7(e,t){let n=S5(e,n7,r7,i7,a7),r=t,i=r/2,a=i,o=r7-i,s=n7-i,c=a7+i,l=s+o7,u=a-o7,d=o+o7,f=.8,p=r*1.24,m=(e,t,r,a,o)=>{let s=new u5(s7),c=new s5;o(s,c,r,r+t);let l=[];s.expand(i,l);for(let e=0;e<c.d.length;e++)l.push(c.d[e]);for(let i=0;i<e.length;i++)n.glyphs.set(e.charCodeAt(i),{adv:r+t+a,d:l,p:null})},h=(e,t,n,r=0)=>{let i=(c7-t)/2+r;m(e,t,i,c7-t-i,n)},g=(e,t,n,r,a,o=0,s=0,c=1,l=1,u=1)=>{let d=t,f=r;for(let e=0;e<4;e++){let e=f-d,c=a-n,l=Math.hypot(e,c),p=i*u*l/Math.abs(c);d=t-o*p,f=r-s*p}e.m(d,n,u).l(f,a).caps(c,l)},_=(e,t,n,r,i,a=1)=>{let o=(t+r)/2,s=(n+i)/2;e.m(o,i,a).a(r,i,r,s).a(r,n,o,n).a(t,n,t,s).a(t,i,o,i).z()},v=(e,t,n,r=p)=>e.rect(t-r/2,n,t+r/2,n+r);n.glyphs.set(32,{adv:248,d:[],p:null}),n.glyphs.set(160,{adv:248,d:[],p:null}),n.glyphs.set(8199,{adv:c7,d:[],p:null}),n.glyphs.set(8201,{adv:120,d:[],p:null}),m(`A`,604,16,16,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,0,i,n7,-1,0),g(e,r,0,i,n7,1,0);let a=196/n7,o=n+52+(i-n-52)*a;e.m(o,196).l(n+r-o,196)}),m(`B`,492,74,40,(e,t,n,r)=>{let o=n+i,c=r-i,l=c-34,u=o+(l-o)*.44,d=o+(c-o)*.44;e.m(o,366).l(o,s).l(u,s).a(l,s,l,(s+366)/2).a(l,366,u,366).z(),e.m(o,a).l(o,366).l(d,366).a(c,366,c,(366+a)/2).a(c,a,d,a).z()}),m(`C`,520,46,28,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+10,c=(l+u)/2;e.ap(o,c,o,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.62)}),m(`D`,540,74,46,(e,t,n,r)=>{let o=n+i,c=r-i,l=o+(c-o)*.3;e.m(o,a).l(o,s).l(l,s).a(c,s,c,n7/2).a(c,a,l,a).z()}),m(`E`,424,74,38,(e,t,n,r)=>{let o=n+i;e.m(r,s).l(o,s).l(o,a).l(r,a),e.m(o,358).l(r-36,358)}),m(`F`,408,74,28,(e,t,n,r)=>{let a=n+i;e.m(r,s).l(a,s).l(a,0),e.m(a,344).l(r-44,344)}),m(`G`,548,46,62,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+6,c=(l+u)/2;e.ap(o-6,c,o-6,l,s,l,.38,1,!0).a(a,l,a,c).a(a,u,s,u).a(o,u,o,212).l(o,322).l(s+30,322)}),m(`H`,524,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,n7),e.m(o,0).l(o,n7),e.m(a,358).l(o,358)}),m(`I`,r,78,78,(e,t,n)=>{e.m(n+i,0).l(n+i,n7)}),m(`J`,336,6,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,n7).l(o,206).a(o,u,s,u).ap(s,u,a,u,a,206,0,.6)}),m(`K`,524,74,14,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,n7),g(e,a,262,r,n7,0,1,0,1);let o=438/(r-60-a),s=a+142,c=262+142*o;g(e,s,c,r+6,0,0,1,0,1)}),m(`L`,396,74,22,(e,t,n,r)=>{e.m(n+i,n7).l(n+i,a).l(r,a)}),m(`M`,684,74,74,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,0).l(a,n7),e.m(o,0).l(o,n7),g(e,n,n7,s,130,-1,0),g(e,r,n7,s,130,1,0)}),m(`N`,544,74,74,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,n7),e.m(o,0).l(o,n7),g(e,n,n7,r,0,-1,1)}),m(`O`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),m(`P`,476,74,34,(e,t,n,r)=>{let a=n+i,o=r-i,c=a+(o-a)*.44;e.m(a,316).l(a,s).l(c,s).a(o,s,o,(s+316)/2).a(o,316,c,316).z(),e.m(a,0).l(a,316)}),m(`Q`,600,46,46,(e,t,n,r)=>{_(e,n+i,u,r-i,l),e.m((n+r)/2+44,196).l(r-2,-52)}),m(`R`,500,74,28,(e,t,n,r)=>{let a=n+i,o=r-i-22,c=a+(o-a)*.44;e.m(a,338).l(a,s).l(c,s).a(o,s,o,(s+338)/2).a(o,338,c,338).z(),e.m(a,0).l(a,338),g(e,c+26,338,r,0,0,1,0,1)}),m(`S`,484,40,42,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+10,d=o-14,f=(l+360)/2,p=(360+u)/2;e.ap(d,f,d,l,s,l,.36,1,!0).a(c,l,c,f).a(c,360,s,360).a(o,360,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.64)}),m(`T`,504,22,22,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,s).l(r,s),e.m(i,0).l(i,s)}),m(`U`,520,70,70,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.m(a,n7).l(a,236).a(a,u,s,u).a(o,u,o,236).l(o,n7)}),m(`V`,560,14,14,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,n7,i,0,-1,0),g(e,r,n7,i,0,1,0)}),m(`W`,836,16,16,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.272,o=r-(r-n)*.272;g(e,n,n7,a,0,-1,0),g(e,i,n7,a,0,0,0),g(e,i,n7,o,0,0,0),g(e,r,n7,o,0,1,0)}),m(`X`,540,18,18,(e,t,n,r)=>{g(e,n,n7,r,0,-1,1),g(e,r,n7,n,0,1,-1)}),m(`Y`,540,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,n7,i,296,-1,0,1,0),g(e,r,n7,i,296,1,0,1,0),e.m(i,0).l(i,316)}),m(`Z`,480,34,34,(e,t,n,r)=>{e.m(n+10,s).l(r,s),e.m(n,a).l(r+4,a),g(e,r,n7,n,0,1,-1)}),m(`a`,416,42,66,(e,t,n,r)=>{let a=n+i,s=r-i,c=(n+r)/2;e.m(a+22,o-92).c(a+62,o-18,c-70,d,c+2,d).a(s,d,s,o-172).l(s,0),e.m(s,300,f).l(c-6,300,1).a(a,300,a,(300+u)/2).a(a,u,c-14,u).a(s,u,s,186,f)});let y=(e,t,n)=>{let r=(t+n)/2+6,i=(d+u)/2;e.m(t,o-150,f).a(t,d,r,d,1).a(n,d,n,i).a(n,u,r,u).a(t,u,t,150,f)},b=(e,t,n)=>{let r=(t+n)/2-6,i=(d+u)/2;e.m(n,o-150,f).a(n,d,r,d,1).a(t,d,t,i).a(t,u,r,u).a(n,u,n,150,f)};m(`b`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,i7),y(e,a,o)}),m(`c`,410,44,24,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2+8,c=(d+u)/2;e.ap(o,c,o,d,s,d,.4,1,!0).a(a,d,a,c).a(a,u,s,u).ap(s,u,o,u,o,c,0,.6)}),m(`d`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,0).l(o,i7),b(e,a,o)}),m(`e`,444,44,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=(d+u)/2;e.m(a,268).l(o,268).a(o,d,s,d).a(a,d,a,c).a(a,u,s+4,u).ap(s+4,u,o,u,o,c-20,0,.6)}),m(`f`,296,22,4,(e,t,n,r)=>{let a=n+86+i,s=i7-i;e.m(r,s).l(a+122,s).a(a,s,a,s-136).l(a,0),e.m(n,o).l(r-24,o)}),m(`g`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2-8;e.m(o,r7).l(o,c+138).a(o,c-o7,s,c-o7).ap(s,c-o7,a,c-o7,a,c+138,0,.58),b(e,a,o)});let x=(e,t,n)=>{let r=(t+n)/2+8;e.m(t,o-156,f).a(t,d,r,d,1).a(n,d,n,o-166).l(n,0)};m(`h`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,i7),x(e,a,o)}),m(`i`,r,68,68,(e,t,n)=>{e.m(n+i,0).l(n+i,r7),v(t,n+i,602)}),m(`j`,196,-40,68,(e,t,n,r)=>{let a=r-i;e.m(a,r7).l(a,c+122).a(a,c,a-118,c).l(n,c),v(t,a,602)}),m(`k`,428,68,10,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,i7),g(e,a,196,r-8,r7,0,1,0,1);let o=314/(r-62-a),s=a+118,c=196+118*o;g(e,s,c,r+4,0,0,1,0,1)}),m(`l`,186,68,26,(e,t,n,r)=>{let o=n+i;e.m(o,i7).l(o,132).a(o,a,o+112,a).l(r,a)}),m(`m`,692,68,64,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2;e.m(a,0).l(a,r7),x(e,a,s),x(e,s,o)}),m(`n`,432,68,64,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,0).l(a,r7),x(e,a,o)}),m(`o`,470,44,44,(e,t,n,r)=>{_(e,n+i,u,r-i,d)}),m(`p`,458,68,44,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(a,a7).l(a,r7),y(e,a,o)}),m(`q`,458,44,68,(e,t,n,r)=>{let a=n+i,o=r-i;e.m(o,a7).l(o,r7),b(e,a,o)}),m(`r`,276,68,16,(e,t,n,r)=>{let a=n+i;e.m(a,0).l(a,r7),e.m(a,o-156,f).a(a,o+4,r-36,o+4,1).l(r,o+4)}),m(`s`,384,36,36,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=a+6,l=o-10,f=(d+258)/2,p=(258+u)/2;e.ap(l,f,l,d,s,d,.3,1,!0).a(c,d,c,f).a(c,258,s,258).a(o,258,o,p).a(o,u,s,u).ap(s,u,a,u,a,p,0,.7)}),m(`t`,292,16,22,(e,t,n,r)=>{let s=n+84+i;e.m(s,660).l(s,136).a(s,a,s+112,a).l(r,a),e.m(n,o).l(r-12,o)}),m(`u`,432,64,68,(e,t,n,r)=>{let a=n+i,o=r-i,s=(a+o)/2-8;e.m(a,r7).l(a,166).a(a,u,s,u).a(o,u,o,156,f),e.m(o,0).l(o,r7)}),m(`v`,444,12,12,(e,t,n,r)=>{let i=(n+r)/2;g(e,n,r7,i,0,-1,0),g(e,r,r7,i,0,1,0)}),m(`w`,680,14,14,(e,t,n,r)=>{let i=(n+r)/2,a=n+(r-n)*.268,o=r-(r-n)*.268;g(e,n,r7,a,0,-1,0),g(e,i,r7,a,0,0,0),g(e,i,r7,o,0,0,0),g(e,r,r7,o,0,1,0)}),m(`x`,424,16,16,(e,t,n,r)=>{g(e,n,r7,r,0,-1,1),g(e,r,r7,n,0,1,-1)}),m(`y`,444,12,12,(e,t,n,r)=>{let a=(n+r)/2,o=a-(r-i*1.1-a)*(190/r7);g(e,r,r7,o,a7,1,0),g(e,n,r7,a+4,6,-1,0,1,0)}),m(`z`,384,34,34,(e,t,n,r)=>{e.m(n+8,o).l(r,o),e.m(n,a).l(r+4,a),g(e,r,r7,n,0,1,-1)}),h(`0`,452,(e,t,n,r)=>{_(e,n+i,u,r-i,l)}),h(`1`,268,(e,t,n,r)=>{let a=r-i;e.m(a,0).l(a,n7),g(e,n+24,532,r,n7,0,1,0,1)},-34),h(`2`,436,(e,t,n,r)=>{let o=n+i,s=r-i,c=(n+r)/2;e.ap(o+4,500,o+4,l,c,l,.42,1,!0).a(s,l,s,506).c(s,372,o+170,196,o+18,0).caps(0,1),e.m(n,a).l(r,a)}),h(`3`,436,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2,c=o-14;e.ap(a+12,520,a+12,l,s-4,l,.44,1,!0).a(c,l,c,(l+374)/2).a(c,374,s-28,374),e.m(s-28,374).a(o,374,o,(374+u)/2).a(o,u,s-4,u).ap(s-4,u,a,u,a,(374+u)/2-10,0,.6)}),h(`4`,476,(e,t,n,r)=>{let a=r-104-i;e.m(a,0).l(a,n7),g(e,a+i,n7,n,184-i,1,-1),e.m(n,184).l(r,184)}),h(`5`,436,(e,t,n,r)=>{let a=n+i,o=r-i,c=(n+r)/2;e.m(r-22,s).l(a+28,s).l(a+12,352),e.m(a+10,356).c(a+76,420,c-78,452,c-4,452).a(o,452,o,(452+u)/2).a(o,u,c-4,u).ap(c-4,u,a,u,a,(452+u)/2-10,0,.6)});let S=(e,t,n)=>{let r=t+i,a=n-i,o=(t+n)/2,s=(446+u)/2;e.ap(a-8,520,a-8,l,o+8,l,.42,1,!0).a(r,l,r,330).l(r,s).a(r,u,o,u).a(a,u,a,s).a(a,446,o,446).a(r,446,r,s-10,f)};h(`6`,448,(e,t,n,r)=>{S(e,n,r)}),h(`7`,432,(e,t,n,r)=>{e.m(n,s).l(r,s),g(e,r,n7,(n+r)/2-76,0,1,0)}),h(`8`,452,(e,t,n,r)=>{let a=n+i,o=r-i;_(e,a+18,374,o-18,l),_(e,a,u,o,374)}),h(`9`,448,(e,t,n,r)=>{S(e,n,r),e.map((e,t)=>[n+r-e,n7-t])}),m(`.`,p,62,62,(e,t,n)=>{v(t,n+p/2,0)});let C=(e,t)=>{e.m(t+10,p,1.22).l(t-36,-126,.9).caps(1,0)};m(`,`,p,62,62,(e,t,n)=>{C(e,n+p/2)}),m(`:`,p,70,70,(e,t,n)=>{v(t,n+p/2,0),v(t,n+p/2,r7-p-30)}),m(`;`,p,70,70,(e,t,n)=>{C(e,n+p/2),v(t,n+p/2,r7-p-30)}),m(`!`,p,82,82,(e,t,n)=>{let r=n+p/2;e.m(r,n7).l(r,208),v(t,r,0)}),m(`?`,388,36,40,(e,t,n,r)=>{let a=n+i,o=r-i,s=(n+r)/2;e.ap(a+4,520,a+4,l,s,l,.42,1,!0).a(o,l,o,528).c(o,424,s-6,420,s-6,300).l(s-6,212),v(t,s-6,0)}),m(`/`,330,14,14,(e,t,n,r)=>{g(e,r,740,n,-110,1,-1)}),m(`\\`,330,14,14,(e,t,n,r)=>{g(e,n,740,r,-110,-1,1)}),m(`|`,r,100,100,(e,t,n)=>{e.m(n+i,-150).l(n+i,760)}),m(`_`,460,0,0,(e,t,n,r)=>{e.m(n,-90).l(r,-90)}),h(`+`,420,(e,t,n,r)=>{let i=(n+r)/2;e.m(n,330).l(r,330),e.m(i,120).l(i,540)}),h(`=`,420,(e,t,n,r)=>{e.m(n,422).l(r,422),e.m(n,238).l(r,238)}),h(`<`,400,(e,t,n,r)=>{e.m(r,566).l(n+i*1.5,330).l(r,94).caps(2,2)}),h(`>`,400,(e,t,n,r)=>{e.m(n,566).l(r-i*1.5,330).l(n,94).caps(2,2)}),h(`×`,380,(e,t,n,r)=>{e.m(n+30,490).l(r-30,170),e.m(r-30,490).l(n+30,170)}),m(`-`,268,50,50,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`–`,500,40,40,(e,t,n,r)=>{e.m(n,268).l(r,268)}),m(`·`,p,90,90,(e,t,n)=>{v(t,n+p/2,268-p/2)}),m(`•`,p*1.5,80,80,(e,t,n)=>{v(t,n+p*.75,268-p*.75,p*1.5)}),m(`%`,720,40,40,(e,t,n,r)=>{let a=.86,o=i*a;_(e,n+o,384+o,n+236-o,s+o7-(i-o),a),_(e,r-236+o,u+(i-o),r-o,316-o,a),g(e,r-150,n7,n+150,0,1,-1,1,1,a)}),m(`(`,236,56,22,(e,t,n,r)=>{let a=n+i;e.m(r-20,770).c(a-26,560,a-26,60,r-20,-150)}),m(`)`,236,22,56,(e,t,n,r)=>{let a=r-i;e.m(n+20,770).c(a+26,560,a+26,60,n+20,-150)}),m(`[`,220,78,26,(e,t,n,r)=>{let a=n+i;e.m(r,760-i).l(a,760-i).l(a,-150+i).l(r,-150+i)}),m(`]`,220,26,78,(e,t,n,r)=>{let a=r-i;e.m(n,760-i).l(a,760-i).l(a,-150+i).l(n,-150+i)}),m(`'`,r,64,64,(e,t,n)=>{e.m(n+i,710).l(n+i,484)}),m(`"`,r+170,64,64,(e,t,n,r)=>{e.m(n+i,710).l(n+i,484),e.m(r-i,710).l(r-i,484)}),m(`#`,580,30,30,(e,t,n,r)=>{let i=.9;g(e,n+220,n7,n+130,0,0,0,1,1,i),g(e,r-130,n7,r-220,0,0,0,1,1,i),e.m(n+26,470,i).l(r,470),e.m(n,230,i).l(r-26,230)}),m(`&`,612,40,14,(e,t,n,r)=>{let a=n+i,o=r-i-44,s=a+56,c=o-110,d=(s+c)/2;e.m(r-8,0).l(s+46,478).c(s+6,536,s,560,s,572).a(s,l,d,l).a(c,l,c,566).c(c,452,a,388,a,196).a(a,u,(a+o)/2-20,u).c((a+o)/2+110,u,o-6,150,o+6,340).caps(1,0)}),m(`*`,330,40,40,(e,t,n,r)=>{let i=(n+r)/2,a=.86;e.m(i,390,a).l(i,690),e.m(i-129.9,465,a).l(i+129.9,615),e.m(i-129.9,615,a).l(i+129.9,465)}),m(`@`,800,50,50,(e,t,n,r)=>{let a=.84,o=i*a,s=n+o,c=r-o,l=(n+r)/2,u=-120,d=l-150,f=l+110;_(e,d,110,f,450,a),e.m(f,480,a).l(f,170).a(f,100,f+80,100).a(c,100,c,288).a(c,656,l,656).a(s,656,s,268).a(s,u,l,u).ap(l,u,c,u,c,268,0,.42)}),m(`→`,620,50,50,(e,t,n,r)=>{e.m(n,320).l(r-i,320),e.m(r-190,498).l(r-i*1.3,320).l(r-190,142)}),m(`←`,620,50,50,(e,t,n,r)=>{e.m(r,320).l(n+i,320),e.m(n+190,498).l(n+i*1.3,320).l(n+190,142)}),m(`↑`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,10).l(a,630-i),e.m(n+32,440).l(a,630-i*1.3).l(r-32,440)}),m(`↓`,420,60,60,(e,t,n,r)=>{let a=(n+r)/2;e.m(a,630).l(a,10+i),e.m(n+32,200).l(a,10+i*1.3).l(r-32,200)});{let e=new u5(s7),t=[];e.m(60+i,a).l(60+i,s).l(440-i,s).l(440-i,a).z(),e.expand(i*.7,t),n.missing={adv:500,d:t,p:null}}let w=(e,t,r)=>C5(n,e,t,r),T=`acdegoqs`,E=`mnprux`,D=`CGOQ`;return w(`A`,`TY`,-72),w(`A`,`VW`,-52),w(`A`,`vwy`,-30),w(`A`,`CGOQU`,-14),w(`A`,`'"`,-70),w(`TY`,`A`,-72),w(`VW`,`A`,-52),w(`CGOQD`,`AVWXY`,-14),w(`D`,`T`,-10),w(`L`,`TVWY`,-74),w(`L`,`vwy`,-40),w(`L`,D,-24),w(`L`,`'"`,-90),w(`T`,T,-88),w(`T`,`mnpruxvwyz`,-62),w(`T`,`.,`,-84),w(`T`,`:;`,-40),w(`T`,`-–`,-60),w(`T`,D,-16),w(`Y`,T,-80),w(`Y`,`mnpruxvwyz`,-46),w(`Y`,`.,`,-100),w(`Y`,`-–`,-56),w(`Y`,D,-20),w(`V`,T,-46),w(`V`,E,-28),w(`V`,`.,`,-92),w(`V`,`-–`,-30),w(`W`,T,-30),w(`W`,E,-16),w(`W`,`.,`,-60),w(`F`,`A`,-54),w(`F`,`.,`,-104),w(`F`,T,-22),w(`F`,`J`,-60),w(`P`,`A`,-58),w(`P`,`.,`,-116),w(`P`,T,-12),w(`P`,`J`,-70),w(`K`,T+D,-26),w(`K`,`vwy`,-36),w(`X`,T+D,-22),w(`X`,`vwy`,-24),w(`R`,`TVWY`,-22),w(`R`,T,-8),w(`r`,`.,`,-76),w(`r`,T,-10),w(`f`,`.,`,-50),w(`f`,T,-8),w(`vwy`,`.,`,-62),w(`vwy`,T,-10),w(T+`bp`,`vwyx`,-10),w(`k`,T,-22),w(`x`,T,-14),w(`/`,`/`,-60),w(`-–`,`TVWY`,-50),w(`.,`,`'"`,-60),n}var u7=function(e){let t=S5(e,w5,T5,w5,-150),n=(e,n,r,i,a)=>{let o=new t7;a(o);let s=o5(o.o.d,1,0,E5,1,r+e7,0);for(let a=0;a<e.length;a++)t.glyphs.set(e.charCodeAt(a),{adv:r+n+i,d:s,p:null})};t.glyphs.set(32,{adv:200,d:[],p:null}),t.glyphs.set(160,{adv:200,d:[],p:null}),t.glyphs.set(8201,{adv:90,d:[],p:null});let r=(e,t)=>{let{H:r,S:i,T:a,W:o,rA:s,rB:c,RI:l,bs:u,br:d,bd:f}=e,p=e=>t?e.toLowerCase():e,m=a*.4,h=i*.34,g=r/2-a/2+4,_=g+a;n(p(`A`),o+44,f,f,e=>{let t=o+44,n=t/2,s=i*.97,c=n-i*.5,l=e=>s+c*e/r,u=(n-s)*r/c,d=r*.19,f=d+a*.9;e.solid([0,0],[c,r],[t-c,r],[t,0],[t-s,0],[t-l(d),d],[l(d),d],[s,0]),e.hole([l(f),f],[t-l(f),f],[n,Math.min(u,r-a*.9)])}),n(p(`B`),o,u,d,e=>{let t=o-16,n=r/2+8;e.solid([0,0],[o,0,s],[o,n-36,34],[o-26,n],[t,n+36,34],[t,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,n-a/2,l],[i,n-a/2]),e.hole([i,n+a/2],[t-i,n+a/2,l],[t-i,r-a,l],[i,r-a])}),n(p(`C`),o-8,d,d-4,e=>{let t=o-8,n=r*.32,u=r-n;e.solid([t,0,s],[t,n],[t-i,n-h],[t-i,a,l],[i,a,l],[i,r-a,l],[t-i,r-a,l],[t-i,u],[t,u+h],[t,r,c],[0,r,s],[0,0,c])}),n(p(`D`),o,u,d,e=>{e.solid([0,0],[o,0,s],[o,r,c],[0,r]),e.hole([i,a],[o-i,a,l],[o-i,r-a,l],[i,r-a])}),n(p(`E`),o*.88,u,d-8,e=>{let t=o*.88,n=t-34;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,g],[n-m,g],[n,_],[i,_],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`F`),o*.86,u,d-14,e=>{let t=o*.86,n=t-40,s=g-14,c=s+a;e.solid([0,0],[i,0],[i,s],[n-m,s],[n,c],[i,c],[i,r-a],[t-m,r-a],[t,r],[0,r])}),n(p(`G`),o,d,d,e=>{let t=r*.53,n=r-r*.3,u=o*.5;e.solid([o,0,s],[o,t],[u,t],[u,t-a*.86],[o-i,t-a*.86],[o-i,a,l],[i,a,l],[i,r-a,l],[o-i,r-a,l],[o-i,n],[o,n+h],[o,r,c],[0,r,s],[0,0,c])}),n(p(`H`),o+6,u,u,e=>{let t=o+6;e.solid([0,0],[i,0],[i,g],[t-i,g],[t-i,0],[t,0],[t,r],[t-i,r],[t-i,_],[i,_],[i,r],[0,r])}),n(p(`I`),i,u,u,e=>{e.box(0,0,i,r)}),n(p(`J`),o*.84,d-8,u,e=>{let t=o*.84,n=r*.36;e.solid([t-i,r],[t,r],[t,0,s],[0,0,c],[0,n-h],[i,n],[i,a,l],[t-i,a,l])}),n(p(`K`),o+26,u,f-6,e=>{let t=o+26,n=i*.98,a=i*1.04,s=r*.26,c=r*.5;e.box(0,0,i,r),e.bar(i-n,s,t-n,r,n),e.bar(t+8-a,0,(e=>i-n+(t-i)*(e-s)/(r-s))(c),c,a)}),n(p(`L`),o*.82,u,d-12,e=>{let t=o*.82;e.solid([0,0],[t-m,0],[t,a],[i,a],[i,r],[0,r])}),n(p(`M`),o*1.36,u,u,e=>{let t=o*1.36,n=t/2,a=i+30,s=r*.4,c=i*.9,l=(n-a)/(r-s),u=r-(c-(a-i))/l,d=Math.max(34,n-i-u*l);e.solid([0,0],[0,r],[a,r],[n,s],[t-a,r],[t,r],[t,0],[t-i,0],[t-i,u],[n+d,0],[n-d,0],[i,u],[i,0])}),n(p(`N`),o+20,u,u,e=>{let t=o+20,n=i+36,a=r*.39;e.solid([0,0],[0,r],[n,r],[t-i,a],[t-i,r],[t,r],[t,0],[t-n,0],[i,r-a],[i,0])}),n(p(`O`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l])}),n(p(`P`),o-6,u,d-6,e=>{let t=o-6,n=r*.36;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a])}),n(p(`Q`),o,d,d,e=>{e.solid([0,0,c],[o,0,s],[o,r,c],[0,r,s]),e.hole([i,a,l],[o-i,a,l],[o-i,r-a,l],[i,r-a,l]),e.bar(o-96,-r*.11,o*.5,r*.25,i*.84)}),n(p(`R`),o,u,d-6,e=>{let t=o-8,n=r*.39,u=i*1.03;e.solid([0,0],[i,0],[i,n],[t,n,s],[t,r,c],[0,r]),e.hole([i,n+a],[t-i,n+a,l],[t-i,r-a,l],[i,r-a]),e.bar(o+10-u,0,o*.36,n+a*.5,u)}),n(p(`S`),o-10,d,d,e=>{let t=o-10,n=r*.115,u=r-a-n,d=a+n;e.solid([0,r,s],[t,r,c],[t,u+h],[t-i,u],[t-i,r-a,l],[i,r-a,l],[i,_,l],[t,_,c],[t,0,s],[0,0,c],[0,d-h],[i,d],[i,a,l],[t-i,a,l],[t-i,g,l],[0,g,c])}),n(p(`T`),o*.98,d-10,d-10,e=>{let t=o*.98,n=t/2;e.solid([0,r-a],[0,r],[t,r],[t-m,r-a],[n+i/2,r-a],[n+i/2,0],[n-i/2,0],[n-i/2,r-a])}),n(p(`U`),o+2,u,u-2,e=>{let t=o+2;e.solid([0,r],[i,r],[i,a,l],[t-i,a,l],[t-i,r],[t,r],[t,0,s],[0,0,c])});let v=(e,t,n,i,a)=>{let o=n/2,s=(o-a)/r,c=r-(o-i)/s;e.solid([t,r],[t+i,r],[t+o,c],[t+n-i,r],[t+n,r],[t+o+a,0],[t+o-a,0])};n(p(`V`),o+40,f,f,e=>{v(e,0,o+40,i*.96,i*.37)}),n(p(`W`),o*1.56,f,f,e=>{let t=o*1.56,n=i*.88,r=(t+n*.86)/4;v(e,0,r*2,n,n*.36),v(e,t-r*2,r*2,n,n*.36)}),n(p(`X`),o+36,f,f,e=>{let t=o+36,n=t/2,a=+i,s=r*n/(t-a);e.solid([0,r],[a,r],[n,s],[t-a,r],[t,r],[n+a/2,r/2],[t,0],[t-a,0],[n,r-s],[a,0],[0,0],[n-a/2,r/2])}),n(p(`Y`),o+36,f,f,e=>{let t=o+36,n=t/2,a=i*.98,s=r*.4,c=(n-i/2)/(r-s),l=r-(n-a)/c;e.solid([0,r],[a,r],[n,l],[t-a,r],[t,r],[n+i/2,s],[n+i/2,0],[n-i/2,0],[n-i/2,s])}),n(p(`Z`),o-6,d,d,e=>{let t=o-6,n=i*1.08;e.solid([0,r-a],[0,r],[t,r],[t,r-a],[n,a],[t,a],[t-m,0],[0,0],[0,a],[t-n,r-a])})};r({H:w5,S:150,T:122,W:452,rA:122,rB:122,RI:36,bs:34,br:27,bd:10},!1),r({H:T5,S:140,T:110,W:408,rA:104,rB:104,RI:30,bs:32,br:26,bd:10},!0);{let e=w5,t=499.5,r=200.5,i=(e,t)=>n(e,436,30,30,t);i(`0`,t=>{t.solid([0,0,118],[436,0,118],[436,e,118],[0,e,118]),t.hole([146,120,34],[290,120,34],[290,580,34],[146,580,34])}),i(`1`,t=>{let n=174.4;t.solid([320.4,0],[320.4,e],[208.4,e],[38.400000000000006,572],[38.400000000000006,450],[n,504],[n,0])}),i(`2`,n=>{n.solid([0,e,118],[436,e,118],[436,294,118],[146,294,34],[146,120],[436,120],[388,0],[0,0],[0,414,118],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`3`,n=>{let i=148.24;n.solid([0,e,118],[436,e,118],[436,390,34],[412,354],[436,318,34],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,294,34],[i-48*.6,294],[i,414],[290,414,34],[290,580,34],[146,580,34],[146,t],[0,449.86])}),i(`4`,t=>{let n=e*.2;t.solid([228,0],[374,0],[374,n],[436,n],[436,260],[374,260],[374,e],[204,e],[0,284],[0,n],[228,n]),t.hole([134.23076923076923,260],[228,260],[228,451.21568627450984])}),i(`5`,t=>{t.solid([0,e],[422,e],[374,580],[146,580],[146,440],[436,440,118],[436,0,118],[0,0,118],[0,150.86],[146,r],[146,120,34],[290,120,34],[290,320,34],[0,320])});let a=(n,r)=>{let i=t=>r?t.map(t=>[436-t[0],e-t[1],t[2]]):t;n.solid(...i([[0,0,118],[436,0,118],[436,432,118],[146,432,34],[146,580,34],[290,580,34],[290,t],[436,549.14],[436,e,118],[0,e,118]])),n.hole(...i([[146,120,34],[290,120,34],[290,312,34],[146,312,34]]))};i(`6`,e=>a(e,!1)),i(`7`,t=>{t.solid([0,580],[0,e],[436,e],[436,574],[224.52000000000004,0],[69.76,0],[277.24,580])}),i(`8`,t=>{t.solid([0,0,118],[436,0,118],[436,326,32],[409,360],[426,394,32],[426,e,118],[10,e,118],[10,394,32],[27,360],[0,326,32]),t.hole([146,120,34],[290,120,34],[290,300,34],[146,300,34]),t.hole([156,420,34],[280,420,34],[280,580,34],[156,580,34])}),i(`9`,e=>a(e,!0));let o=e/2,s=(e,t)=>e.solid([t,146],[t+146,146],[t+146,6],[t+67.16,-150],[t-8,-150],[t+49.64,0],[t,0]);n(`.`,146,28,28,e=>{e.box(0,0,146,146)}),n(`,`,146,28,28,e=>{s(e,0)}),n(`:`,146,32,32,e=>{e.box(0,0,146,146),e.box(0,330,146,476)}),n(`;`,146,32,32,e=>{s(e,0),e.box(0,330,146,476)}),n(`!`,146,36,36,t=>{t.solid([0,222],[146,222],[146,e],[0,e]),t.box(0,0,146,146)}),n(`?`,406,26,26,n=>{let r=e*.36,i=121.8;n.solid([0,e,118],[406,e,118],[406,r,118],[267.8,r],[267.8,222],[i,222],[i,372,34],[260,372,34],[260,580,34],[146,580,34],[146,t],[0,449.86]),n.box(i,0,267.8,146)}),n(`/`,300,4,4,e=>{e.bar(0,-70,176,750,124)}),n(`\\`,300,4,4,e=>{e.bar(176,-70,0,750,124)}),n(`|`,116,40,40,e=>{e.box(0,-90,116,760)}),n(`_`,420,0,0,e=>{e.box(0,-150,420,-54)});let c=110.4,l=(e,t)=>n(e,356,70,70,t);l(`+`,e=>{e.solid([0,294.8],[122.8,294.8],[122.8,172],[233.2,172],[233.2,294.8],[356,294.8],[356,405.2],[233.2,405.2],[233.2,528],[122.8,528],[122.8,405.2],[0,405.2])}),l(`=`,e=>{e.box(0,384,356,494.4),e.box(0,205.6,356,316)}),l(`<`,e=>{e.solid([356,600],[356,450],[176,o],[356,250],[356,100],[0,298],[0,402])}),l(`>`,e=>{e.solid([0,600],[0,450],[180,o],[0,250],[0,100],[356,298],[356,402])}),l(`×`,e=>{e.solid([13,520],[133,520],[178,447.14285714285717],[223,520],[343,520],[238,o],[343,180],[223,180],[178,252.85714285714283],[133,180],[13,180],[118,o])}),n(`-`,250,30,30,e=>{e.solid([0,o-c/2],[202,o-c/2],[250,405.2],[48,405.2])}),n(`–`,420,30,30,e=>{e.solid([0,o-c/2],[372,o-c/2],[420,405.2],[48,405.2])}),n(`·`,146,40,40,e=>{e.box(0,o-73,146,423)}),n(`•`,189.8,40,40,e=>{e.box(0,o-94.9,189.8,444.9)}),n(`%`,690,24,24,t=>{let n=(e,n)=>{t.solid([e,n,70],[e+250,n,70],[e+250,n+318,70],[e,n+318,70]),t.hole([e+82,n+74,14],[e+250-82,n+74,14],[e+250-82,n+318-74,14],[e+82,n+318-74,14])};n(0,382),n(440,0),t.bar(145,0,435,e,110)});let u=(e,t)=>{let n=-100,r=[[216,n],[0,n,150],[0,760,150],[216,760],[216,668],[128,668,46],[128,-8,46],[216,-8]];e.solid(...t?r.map(e=>[216-e[0],e[1],e[2]]):r)};n(`(`,216,30,14,e=>u(e,!1)),n(`)`,216,14,30,e=>u(e,!0)),n(`[`,216,34,14,e=>{let t=-100;e.solid([200,t],[0,t],[0,760],[200,760],[200,668],[125.56,668],[125.56,-8],[200,-8])}),n(`]`,216,14,34,e=>{let t=-100;e.solid([0,t],[200,t],[200,760],[0,760],[0,668],[74.44,668],[74.44,-8],[0,-8])}),n(`'`,120,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460])}),n(`"`,290,30,30,t=>{t.solid([0,e],[120,e],[98,460],[14,460]),t.solid([170,e],[290,e],[268,460],[184,460])}),n(`#`,520,24,24,t=>{t.box(96,0,192,e),t.box(328,0,424,e),t.box(0,180,520,276),t.box(0,424,520,520)}),n(`&`,540,26,10,t=>{t.solid([0,0,118],[392,0,20],[392,354,30],[340,384],[344,414,30],[344,e,118],[44,e,118],[44,414,30],[64,384],[0,354,30]),t.hole([146,120,34],[246,120,34],[246,324,34],[146,324,34]),t.hole([182,444,34],[206,444,34],[206,580,34],[182,580,34]),t.solid([296,196],[414,196],[540,0],[408,0]),t.solid([332,150],[436,150],[540,356],[428,356])}),n(`*`,340,30,30,e=>{for(let t=0;t<3;t++){let n=t*Math.PI/3,r=Math.cos(n),i=Math.sin(n);e.solid([170-i*172-r*52,520+r*172-i*52],[170-i*172+r*52,520+r*172+i*52],[170+i*172+r*52,520-r*172+i*52],[170+i*172-r*52,520-r*172-i*52])}}),n(`@`,760,28,28,e=>{let t=-130;e.solid([760,60,60],[760,680,190],[0,680,190],[0,t,190],[670,t,30],[644,-38],[152,-38,110],[92,22,0],[92,588,110],[668,588,110],[668,96,0],[524,96,0],[524,0,60]),e.solid([236,96,40],[534,96,0],[534,470,0],[236,470,40]),e.hole([340,184,10],[428,184,10],[428,382,10],[340,382,10])});let d=(e,t)=>{let n=[[0,o-59],[370,o-59],[370,o-59-150],[600,o],[370,559],[370,409],[0,409]];e.solid(...n.map(e=>{let n=e[0]-300,r=e[1]-o;return t===0?[300+n,o+r]:t===1?[300-r,o+n]:t===2?[300-n,o-r]:[300+r,o-n]}))};n(`→`,600,30,30,e=>d(e,0)),n(`↑`,600,30,30,e=>d(e,1)),n(`←`,600,30,30,e=>d(e,2)),n(`↓`,600,30,30,e=>d(e,3))}{let e=new t7;e.box(0,0,380,w5),e.hole([70,70],[310,70],[310,630],[70,630]),t.missing={adv:440,d:o5(e.o.d,1,0,E5,1,-21.659999999999997,0),p:null}}let i=(e,n,r)=>{C5(t,e,n,r),C5(t,e.toLowerCase(),n.toLowerCase(),Math.round(r*.8)),C5(t,e,n.toLowerCase(),Math.round(r*.6))};return i(`A`,`TVWY`,-58),i(`TVWY`,`A`,-58),i(`L`,`TVWY`,-62),i(`L`,`OCGQU`,-12),i(`T`,`OCGQS`,-10),i(`FP`,`A`,-52),i(`K`,`OCGQ`,-18),i(`R`,`TVWY`,-14),i(`A`,`OCGQU`,-8),i(`OCGQD`,`AVWXY`,-10),i(`T`,`J`,-40),i(`Y`,`OCGQS`,-22),i(`V`,`OCGQS`,-12),C5(t,`FPTVWY`,`.,`,-70),C5(t,`fptvwy`,`.,`,-56),C5(t,`L`,`'"`,-60),C5(t,`A`,`'"`,-44),t}(`Sunbreak Display`),d7=l7(`Sunbreak Text`,84),f7=l7(`Sunbreak Text Medium`,98),p7=l7(`Sunbreak Text Bold`,118),m7={main:Q.ivory,accent:Q.amber,shade:`rgba(0,0,0,0.34)`,team:`#12b8a2`,skin:`#e6b890`,dark:`#15130f`,gold:Q.gold,light:`#4b3f37`};function h7(e){return{...m7,...e}}var g7=1;function $(e,t,n=g7){let r=new u5,i=new s5;t(r,i);let a=[];r.expand(n,a);for(let e=0;e<i.d.length;e++)a.push(i.d[e]);return{role:e,d:a,p:null}}var _7=(e,...t)=>({grid:e,layers:t}),v7=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},y7=(e,t,n,r,i=1)=>{e.m(t,n-r,i).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()},b7=(e,t,n,r,i,a,o=1)=>{let s=Math.max(4,Math.ceil(Math.abs(a-i)*48));for(let c=0;c<=s;c++){let l=(i+(a-i)*c/s)*Math.PI*2,u=t+Math.sin(l)*r,d=n-Math.cos(l)*r;c===0?e.m(u,d,o):e.l(u,d)}e.caps(0,0)},x7=(e,t,n,r,i,a)=>{let o=Math.acos(a/r),s=i*Math.PI*2,c=[];for(let e=0;e<=28;e++){let i=s-o+2*o*e/28;c.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}e.poly(c)},S7=(e,t,n,r,i,a)=>{let o=[],s=a*Math.PI*2,c=t+Math.sin(s)*i,l=n-Math.cos(s)*i,u=Math.acos(i/(2*r));for(let e=0;e<=24;e++){let i=s+u+(2*Math.PI-2*u)*e/24;o.push(t+Math.sin(i)*r,n-Math.cos(i)*r,0)}for(let e=1;e<24;e++){let t=s-(Math.PI-u)-2*u*e/24;o.push(c+Math.sin(t)*r,l-Math.cos(t)*r,0)}e.poly(o)},C7=_7(24,$(`accent`,(e,t)=>{x7(t,12,12,8.6,-.1,1.5),x7(t,12,12,8.6,.4,1.5)}),$(`main`,(e,t)=>{let n=.15*Math.PI*2,r=Math.sin(n),i=-Math.cos(n),a=12.4,o=.62;v7(t,[12-r*a,12-i*a],[12+i*o,12-r*o],[12+r*a,12+i*a],[12-i*o,12+r*o])})),w7=_7(24,$(`main`,e=>{e.m(8,12).l(19,12),e.m(13.5,5.6).l(20,12).l(13.5,18.4)}),$(`accent`,e=>{e.m(3,8).l(7.5,8),e.m(3,16).l(7.5,16),e.m(2,12).l(5,12)})),T7=_7(24,$(`main`,e=>{e.m(8.2,3).l(15.8,3).l(21,8.2).l(21,15.8).l(15.8,21).l(8.2,21).l(3,15.8).l(3,8.2).z()}),$(`accent`,(e,t)=>{t.rect(8.6,8.6,15.4,15.4)})),E7=_7(24,$(`main`,e=>{e.m(12,2.6).l(20,5.6).l(20,12.4).l(12,21.6).l(4,12.4).l(4,5.6).z()}),$(`accent`,(e,t)=>{v7(t,[12,7],[15.6,10.4],[12,15.6],[8.4,10.4])})),e9=_7(24,$(`main`,e=>{y7(e,12,12,6.6),e.m(12,1.5).l(12,7.4),e.m(12,16.6).l(12,22.5),e.m(1.5,12).l(7.4,12),e.m(16.6,12).l(22.5,12)}),$(`accent`,(e,t)=>{v7(t,[12,9.6],[14.4,12],[12,14.4],[9.6,12])})),t9=_7(24,$(`main`,e=>{e.m(3,8).l(18.5,8),e.m(14.4,3.6).l(19.4,8).l(14.4,12.4),e.m(21,16).l(5.5,16),e.m(9.6,11.6).l(4.6,16).l(9.6,20.4)})),n9=_7(24,$(`accent`,(e,t)=>{v7(t,[10.4,1.6],[15.6,8.6],[13.2,22],[6.6,22],[4.6,10.4]),v7(t,[18.2,9.8],[21.6,14.6],[20,22],[15,22],[15.8,13.4])}),$(`shade`,(e,t)=>{v7(t,[10.4,1.6],[15.6,8.6],[13.2,22],[9.8,22],[10.2,10.2]),v7(t,[18.2,9.8],[21.6,14.6],[20,22],[17.8,22],[18,14.6])}),$(`main`,(e,t)=>{v7(t,[10.4,1.6],[10.2,10.2],[4.6,10.4])})),r9=_7(24,$(`main`,e=>{b7(e,12,12,8.8,.17,.53),b7(e,12,12,8.8,.67,1.03)}),$(`accent`,(e,t)=>{v7(t,[15.4,1.6],[6.6,13.4],[11.3,13.4],[8.6,22.4],[17.4,10.6],[12.7,10.6])})),i9=_7(24,$(`main`,(e,t)=>{v7(t,[8.4,3,3],[15.6,3,3],[15.6,10.6,3],[8.4,10.6,3]),v7(t,[3.6,21.5],[5.6,14.2,2.4],[18.4,14.2,2.4],[20.4,21.5])})),a9=_7(24,$(`main`,e=>{e.m(6,2.5).l(6,21.5)}),$(`accent`,(e,t)=>{v7(t,[7,4],[20.5,4],[16.6,9],[20.5,14],[7,14])})),o9=_7(24,$(`main`,e=>{e.m(3.4,10).l(12,10).l(4.2,20).l(12.8,20)}),$(`accent`,e=>{e.m(14.2,3.4).l(20.4,3.4).l(14.8,10.6).l(21,10.6)},.85)),s9=_7(24,$(`main`,e=>{e.m(12,2.5).l(13,2.5).a(18,2.5,18,7.5).l(18,16).a(18,21.5,12,21.5).a(6,21.5,6,16).l(6,7.5).a(6,2.5,11,2.5).z(),e.m(6,10.5).l(18,10.5)},.75),$(`accent`,(e,t)=>{v7(t,[12.4,3.2],[13.2,3.2,0],[17.3,3.2,4],[17.3,9.8],[12.4,9.8])}));$(`main`,e=>{e.m(8,4).l(16,12).l(8,20)});var c9=(e,...t)=>{let n=t.length,r=0;for(let e=0;e<n;e++){let i=t[e],a=t[(e+1)%n];r+=i[0]*a[1]-a[0]*i[1]}let i=r>0?t.slice().reverse():t,a=e.d,o=1/6;a.push(0,i[0][0],i[0][1]);for(let e=0;e<n;e++){let t=i[(e+n-1)%n],r=i[e],s=i[(e+1)%n],c=i[(e+2)%n],l=r[2]?r[0]:r[0]+(s[0]-t[0])*o,u=r[2]?r[1]:r[1]+(s[1]-t[1])*o,d=s[2]?s[0]:s[0]-(c[0]-r[0])*o,f=s[2]?s[1]:s[1]-(c[1]-r[1])*o;a.push(3,l,u,d,f,s[0],s[1])}a.push(4)},l9=e=>v7(e,[15,30.5],[36.5,30.2],[44.2,35.6,2.5],[46.6,48],[2.4,48],[4.6,37.2,2.5]),u9=e=>c9(e,[16.4,29.6,1],[9.6,32.2],[4.4,36.4],[.4,39.6,1],[3.8,41.4],[.2,46.6,1],[2.8,48,1],[27.6,48,1],[30.6,40],[34.4,31.2,1],[27,33.8],[20.6,32.8]),d9=e=>v7(e,[34.4,31.2],[30.6,40],[27.6,48],[22.4,48],[26.8,39],[30.2,33]),f9=e=>v7(e,[36.2,31.4],[37.8,31],[42.2,48],[40.2,48]),p9=e=>v7(e,[21.4,24],[30,27.6],[30.6,33.4],[21.2,32.8]),m9=e=>v7(e,[21.4,24.6],[30,28],[30.3,31],[21.3,28.6]),h9=e=>{v7(e,[17.4,26.2,.5],[21.8,29.8],[25.8,35.8],[15.8,33.2]),v7(e,[34.6,26.4,.5],[31,30],[26.2,35.8],[36,32.8])},g9=e=>{v7(e,[17.4,26.2],[18.3,25.8],[26.4,35.2],[25.8,35.8]),v7(e,[34.6,26.4],[33.7,26],[25.6,35.2],[26.2,35.8])},_9=e=>c9(e,[20,12.4],[30.4,10.4],[33.2,13.6],[33.7,17.6],[34.1,21],[33.3,25.2],[30.9,28.7],[27.5,29.8],[22.5,26.6],[20.2,22.2],[19.4,16.6]),v9=e=>c9(e,[20,13,1],[21.5,18],[21.7,23.2],[23.8,27.6,1],[22.5,26.6],[20.2,22.2],[19.4,16.6]),y9=e=>v7(e,[31.4,18.8],[33.3,22.4],[30.7,23.1]),b9=e=>c9(e,[31.4,10.8,1],[35.2,5.2,1],[31.4,4.4],[27.6,2.2],[22,1.2],[16.4,2.6],[8.2,.5,1],[12.8,5.6],[2.4,4.6,1],[9.6,9.8],[.3,12.4,1],[8.8,14.6],[1.6,20.8,1],[9.8,19.8],[4.8,27.6,1],[12.2,24.6],[10.4,32.2,1],[16.2,28],[19.8,29.2,1],[20.5,24.4],[21.8,20.6,1],[21,15.6],[23.2,12.2,1],[25.6,15.4,1],[27.2,11.8,1],[30,14,1],[30.6,10.9,1]),x9=e=>{c9(e,[28,4.4,1],[18,4.2],[9.4,1.6,1],[17.6,6.2],[27.4,6,1]),c9(e,[18.4,9.4,1],[10.6,10.4],[2.8,6.2,1],[10.6,12.2],[18.6,11.4,1]),c9(e,[17.2,16.2,1],[10.4,16.6],[2.8,19.6,1],[10.8,19.2],[17.4,18.2,1])},S9=e=>c9(e,[18.6,15.3,1],[25.8,14.1],[34.8,13,1],[35.4,17.2,1],[31,18.9],[29.2,17.3,1],[26.4,19.8],[20.2,19.3,1]),C9=e=>{v7(e,[21.4,18.8],[24,15],[25.4,14.8],[22.8,18.9]),v7(e,[31.6,18],[33,14],[33.8,13.9],[32.5,17.6])},w9=e=>c9(e,[25,24.7,1],[28.5,25.6],[32.4,23.5,1],[31.2,26.3],[28.4,27.3],[26,26.5]),T9=e=>c9(e,[26,25.3,1],[28.6,26.1],[31.6,24.5,1],[30.7,25.9],[28.4,26.6],[26.7,26.1]),E9=e=>S7(e,12.4,40.4,4.9,3.2,.2),eS=_7(48,$(`dark`,(e,t)=>l9(t)),$(`gold`,(e,t)=>f9(t)),$(`team`,(e,t)=>u9(t)),$(`shade`,(e,t)=>d9(t)),$(`main`,(e,t)=>E9(t)),$(`skin`,(e,t)=>p9(t)),$(`shade`,(e,t)=>m9(t)),$(`dark`,(e,t)=>h9(t)),$(`gold`,(e,t)=>g9(t)),$(`skin`,(e,t)=>_9(t)),$(`shade`,(e,t)=>{v9(t),y9(t)}),$(`dark`,(e,t)=>{b9(t),w9(t)}),$(`light`,(e,t)=>x9(t)),$(`main`,(e,t)=>T9(t)),$(`accent`,(e,t)=>S9(t)),$(`main`,(e,t)=>C9(t))),tS=_7(48,$(`dark`,(e,t)=>l9(t)),$(`team`,(e,t)=>u9(t)),$(`main`,(e,t)=>E9(t)),$(`skin`,(e,t)=>{p9(t),_9(t)}),$(`dark`,(e,t)=>{h9(t),b9(t),w9(t)}),$(`main`,(e,t)=>T9(t)),$(`accent`,(e,t)=>S9(t)));function nS(e,t,n,r,i,a=m7,o=1){let s=i/t.grid;e.save(),e.translate(n,r),e.scale(s,s),o<1&&(e.globalAlpha*=o);for(let n=0;n<t.layers.length;n++){let r=t.layers[n];r.p===null&&(r.p=a5(r.d)),e.fillStyle=a[r.role],e.fill(r.p)}e.restore()}function rS(e){for(let t of e.layers)t.p===null&&(t.p=a5(t.d))}var iS={emblem:C7,move:w7,stop:T7,hold:E7,attack:e9,patrol:t9,crystal:n9,flux:r9,supply:i9,group:a9,idle:o9,rmb:s9,rush:eS,rushMark:tS},aS=[`default`,`friendly`,`enemy`,`attack`,`patrol`,`move`,`invalid`],oS=32;function sS(e,t,n,r){let i=new u5,a=new s5;r(i,a);let o=[];i.expand(n,o);for(let e=0;e<a.d.length;e++)o.push(a.d[e]);return{d:o,fill:e,outline:t,p:null}}var cS=(e,...t)=>{let n=[];for(let e of t)n.push(e[0],e[1],e[2]??0);e.poly(n)},lS=(e,t,n,r)=>{e.m(t,n-r).a(t+r,n-r,t+r,n).a(t+r,n+r,t,n+r).a(t-r,n+r,t-r,n).a(t-r,n-r,t,n-r).z()};function uS(e,t,n){let r=[sS(e,!0,0,(e,t)=>cS(t,[2.5,2],[24.5,13.2,.8],[14.6,15.8],[11.2,25.6,.8])),sS(t,!1,0,(e,t)=>cS(t,[2.5,2],[14.6,15.8],[11.2,25.6,.8]))];return n&&r.push(n),{hotX:2.5,hotY:2,layers:r}}function dS(e,t,n){return{hotX:16,hotY:16,layers:[sS(e,!0,1.15,e=>{if(n)for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.m(16+t*5,16+n*11).l(16+t*11,16+n*11).l(16+t*11,16+n*5);else for(let[t,n]of[[0,-1],[1,0],[0,1],[-1,0]]){let r=-n,i=t;e.m(16+t*12.5+r*4.6,16+n*12.5+i*4.6).l(16+t*7,16+n*7).l(16+t*12.5-r*4.6,16+n*12.5-i*4.6)}}),sS(t,!0,0,(e,t)=>cS(t,[16,13.4],[18.6,16],[16,18.6],[13.4,16]))]}}var fS=u8(h8.own[0],h8.own[1],h8.own[2]),pS={default:uS(Q.ivory,`#b9ad94`),friendly:uS(m8(0).bright,m8(0).base,sS(fS,!0,1,e=>{lS(e,23.5,23.5,4.4)})),enemy:dS(Q.danger,Q.amberHot,!0),attack:dS(Q.amber,Q.danger,!1),patrol:dS(m8(0).bright,Q.ivory,!1),move:dS(fS,Q.ivory,!1),invalid:{hotX:16,hotY:16,layers:[sS(`#9a948a`,!0,1.3,e=>{lS(e,16,16,9.4),e.m(9.4,22.6).l(22.6,9.4)})]}},mS=`rgba(8,8,10,0.92)`;function hS(e,t,n,r,i=32){let a=pS[t],o=i/oS;e.save(),e.translate(n-a.hotX*o,r-a.hotY*o),e.scale(o,o),e.lineJoin=`round`,e.strokeStyle=mS,e.lineWidth=2.6;for(let t of a.layers)t.outline&&(t.p===null&&(t.p=a5(t.d)),e.stroke(t.p));for(let t of a.layers)t.p===null&&(t.p=a5(t.d)),e.fillStyle=t.fill,e.fill(t.p);e.restore()}function gS(e,t=32){let n=pS[e];return[n.hotX*t/oS,n.hotY*t/oS]}var _S=new Map;function vS(e,t=32){let n=e+`@`+t,r=_S.get(n);if(r===void 0){let i=document.createElement(`canvas`);i.width=i.height=t+6;let[a,o]=gS(e,t);hS(i.getContext(`2d`),e,a+3,o+3,t),r=`url(${i.toDataURL(`image/png`)}) ${Math.round(a+3)} ${Math.round(o+3)}, ${e==="default"||e===`friendly`?`default`:`crosshair`}`,_S.set(n,r)}return r}var yS=class{owner=0;held=0;down(e,t){return this.held===0&&(this.owner=t?1:2),this.held|=1<<(e&7),this.owner}up(e){let t=1<<(e&7);if((this.held&t)===0)return this.held===0?0:this.owner;let n=this.owner;return this.held&=~t,this.held===0&&(this.owner=0),n}cancel(){this.owner=0,this.held=0}},bS=()=>({x:0,y:0,w:0,h:0}),xS=(e,t,n,r,i)=>(e.x=Math.round(t),e.y=Math.round(n),e.w=Math.round(r),e.h=Math.round(i),e),SS=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h;function CS(){let e=[];for(let t=0;t<15;t++)e.push(bS());return{width:0,height:0,u:1,resources:bS(),resCrystal:bS(),resFlux:bS(),resSupply:bS(),clock:bS(),dev:bS(),minimap:bS(),map:bS(),idle:bS(),selection:bS(),portrait:bS(),tile0:bS(),tileStepX:0,tileStepY:0,group0:bS(),groupStep:0,card:bS(),buttons:e,buttonCount:0,tipX:0,tipY:0}}function wS(e,t,n=1){let r=Math.min(t/1080,e/1500)*n;return Math.max(.6,Math.min(4,r))}function TS(e,t,n,r,i=1){let a=wS(t,n,i);e.width=t,e.height=n,e.u=a;let o=Math.round(12*a),s=366*a,c=36*a;xS(e.resources,t-o-s,o,s,c);let l=e.resources.w/3;xS(e.resCrystal,e.resources.x,e.resources.y,l*1.02,e.resources.h),xS(e.resFlux,e.resources.x+l*1.02,e.resources.y,l*.9,e.resources.h),xS(e.resSupply,e.resources.x+l*1.92,e.resources.y,l*1.08,e.resources.h);let u=118*a;xS(e.clock,(t-u)/2,o,u,32*a),xS(e.dev,o,o,388*a,24*a);let d=224*a,f=7*a;xS(e.minimap,o,n-o-d,d,d),xS(e.map,e.minimap.x+f,e.minimap.y+f,e.minimap.w-Math.round(f)*2,e.minimap.h-Math.round(f)*2),xS(e.idle,e.minimap.x,e.minimap.y-34*a,62*a,26*a);let p=548*a,m=96*a;xS(e.selection,(t-p)/2,n-o-m,p,m),xS(e.portrait,e.selection.x+10*a,e.selection.y+10*a,76*a,76*a);let h=32*a,g=35*a,_=3*a;e.tileStepX=Math.round(h+_),e.tileStepY=Math.round(g+_),xS(e.tile0,e.selection.x+e.selection.w-11*a-e.tileStepX*12+_,e.selection.y+(m-(e.tileStepY*2-_))/2,h,g),e.groupStep=Math.round(54*a),xS(e.group0,e.selection.x+2*a,e.selection.y-28*a,50*a,22*a);let v=54*a,y=6*a,b=9*a,x=Math.max(0,Math.min(r,15)),S=Math.max(1,Math.ceil(x/5)),C=5*v+4*y+b*2,w=S*v+(S-1)*y+b*2;xS(e.card,t-o-C,n-o-w,C,w),e.buttonCount=x;for(let t=0;t<e.buttons.length;t++){let n=t%5,r=Math.floor(t/5);xS(e.buttons[t],e.card.x+b+n*(v+y),e.card.y+b+r*(v+y),v,v)}return e.tipX=e.card.x+e.card.w,e.tipY=e.card.y-Math.round(8*a),e}function ES(e,t,n,r){return SS(e.minimap,n,r)?`minimap`:t.commands&&SS(e.card,n,r)?`commands`:t.selection&&SS(e.selection,n,r)?`selection`:t.groupMask&&nC(e,t.groupMask,n,r)>=0?`groups`:SS(e.resources,n,r)?`resources`:SS(e.clock,n,r)?`clock`:t.idle&&SS(e.idle,n,r)?`idle`:t.dev&&SS(e.dev,n,r)?`dev`:null}function eC(e,t,n){for(let r=0;r<e.buttonCount;r++)if(SS(e.buttons[r],t,n))return r;return-1}function tC(e,t,n,r){let i=Math.floor((n-e.tile0.x)/e.tileStepX),a=Math.floor((r-e.tile0.y)/e.tileStepY);if(i<0||a<0||i>=12||a>=2||n-(e.tile0.x+i*e.tileStepX)>=e.tile0.w||r-(e.tile0.y+a*e.tileStepY)>=e.tile0.h)return-1;let o=a*12+i;return o<t?o:-1}function nC(e,t,n,r){if(r<e.group0.y||r>=e.group0.y+e.group0.h)return-1;let i=0;for(let r=0;r<10;r++){let a=(r+1)%10;if(!(t&1<<a))continue;let o=e.group0.x+i*e.groupStep;if(n>=o&&n<o+e.group0.w)return a;i++}return-1}function rC(e,t,n,r,i,a,o){let s=(i-e.map.x)/e.map.w,c=(a-e.map.y)/e.map.h;return s=s<0?0:s>1?1:s,c=c<0?0:c>1?1:c,o[0]=((n?1-s:s)-.5)*t,o[1]=((r?1-c:c)-.5)*t,o}var iC=[{id:`move`,name:`Move`,hotkey:``,icon:w7,description:`Go to the target point. Units will not stop to fight on the way.`},{id:`stop`,name:`Stop`,hotkey:`S`,icon:T7,description:`Cancel all orders. The squad stands and returns fire.`},{id:`hold`,name:`Hold`,hotkey:`H`,icon:E7,description:`Hold position. Fire at enemies in range without giving chase.`},{id:`attackMove`,name:`Attack`,hotkey:`A`,icon:e9,description:`Advance to the target point and engage everything on the way.`},{id:`patrol`,name:`Patrol`,hotkey:`P`,icon:t9,description:`March between here and the target point, engaging on contact.`}],aC={name:`Rush`,index:`01`,role:`Core infantry`,portrait:eS,mark:tS,maxHealth:45,damage:6,range:9,speed:5.6,armor:0,cooldown:.6,segments:5};function oC(e=2048,t=512){return{crystal:0,flux:0,supplyUsed:0,supplyCap:0,clock:0,selection:{count:0,type:new Uint8Array(t),health:new Float32Array(t)},groups:{count:new Uint16Array(10),active:-1},idleCount:0,commands:null,commandsDisabled:0,armed:null,units:{count:0,x:new Float32Array(e),y:new Float32Array(e),health:new Float32Array(e),team:new Uint8Array(e),flags:new Uint8Array(e),dist:new Float32Array(e)},dragBox:{active:!1,x0:0,y0:0,x1:0,y1:0},markers:{count:0,kind:new Uint8Array(16),x:new Float32Array(16),y:new Float32Array(16)},groundSquash:.67,cursor:{x:-1,y:-1,visible:!1,mode:`default`},minimap:{image:null,imageVersion:0,worldSize:256,unitCount:0,unitX:new Float32Array(e),unitZ:new Float32Array(e),unitTeam:new Uint8Array(e),view:new Float32Array(8),pings:{count:0,kind:new Uint8Array(8),x:new Float32Array(8),z:new Float32Array(8)}},dev:{visible:!1,frameMs:0,gpuMs:0,unitCount:0}}}var sC=class{c;g;x=0;y=0;w=0;h=0;dirty=!0;constructor(){this.c=document.createElement(`canvas`),this.c.width=this.c.height=1,this.g=this.c.getContext(`2d`)}place(e,t){let n=e.w+t*2,r=e.h+t*2;if(n>this.c.width||r>this.c.height){let e=Math.max(this.c.width,n),t=Math.max(this.c.height,r);this.c.width=e,this.c.height=t}this.x=e.x-t,this.y=e.y-t,this.w=n,this.h=r,this.dirty=!0}begin(){let e=this.g;return e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.c.width,this.c.height),e.setTransform(1,0,0,1,-this.x,-this.y),e.globalAlpha=1,e.shadowBlur=0,e.shadowColor=`transparent`,this.dirty=!1,e}};function cC(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i-a),e.lineTo(t+r-a,n+i),e.lineTo(t,n+i),e.lineTo(t,n+a),e.closePath()}function lC(e,t,n,r,i=!0){let{x:a,y:o,w:s,h:c}=t;e.save(),i&&(e.shadowColor=`rgba(0,0,0,0.5)`,e.shadowBlur=16*n,e.shadowOffsetY=3*n);let l=e.createLinearGradient(0,o,0,o+c);l.addColorStop(0,Q.panelTop),l.addColorStop(1,Q.panelBottom),e.fillStyle=l,cC(e,a,o,s,c,r),e.fill(),e.restore(),e.lineWidth=1,e.strokeStyle=Q.keyline,cC(e,a-.5,o-.5,s+1,c+1,r),e.stroke(),e.strokeStyle=Q.line,cC(e,a+.5,o+.5,s-1,c-1,r),e.stroke();let u=e.createLinearGradient(a,0,a+s,0);u.addColorStop(0,`rgba(236,208,138,0.95)`),u.addColorStop(.35,`rgba(200,164,92,0.75)`),u.addColorStop(1,`rgba(200,164,92,0.12)`),e.strokeStyle=u,e.lineWidth=Math.max(1,Math.round(n));let d=e.lineWidth/2;e.beginPath(),e.moveTo(a+d,o+r+d),e.lineTo(a+r+d,o+d),e.lineTo(a+s,o+d),e.stroke()}function uC(e,t,n,r,i){e.fillStyle=Q.well,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,0.5)`,e.fillRect(t,n,r,1),e.fillStyle=`rgba(239,230,210,0.07)`,e.fillRect(t,n+i-1,r,1)}function dC(e,t,n,r,i,a){let o=(r-n)*.21;e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.moveTo(t-o/2,r),e.lineTo(t+o/2,n),e.stroke()}var fC=h7({accent:Q.violet,main:`#eee4ff`,shade:`rgba(40,14,110,0.45)`}),pC=h7({main:Q.gold,accent:Q.amber}),mC=h7({main:Q.ivoryDim}),hC=h7({main:Q.ivory,accent:Q.amber}),gC=h7({main:`#fffaf0`,accent:Q.amberHot}),_C=h7({main:Q.amberHot,accent:`#fff6dc`}),vC=h7({main:Q.faint,accent:Q.faint});h7({main:Q.muted,accent:Q.gold});var yC=h7({main:Q.ivory,accent:Q.amber}),bC=h7({main:Q.goldBright,accent:Q.goldBright}),xC=[`#57553f`,`#8c5c1c`,`#86291f`],SC=[`#716e52`,`#a97224`,`#a8382b`],CC=[`rgba(239,230,210,0.16)`,`rgba(255,196,96,0.85)`,`rgba(255,120,100,0.9)`],wC=u8(h8.own[0],h8.own[1],h8.own[2]),TC=[],EC=24,ew=12,tw=.5,nw=1.4,rw=8;function iw(e,t={},n={}){let r=e.getContext(`2d`),i=CS(),a=n.unitTypes??[aC],o=n.scale??1,s=n.minimapFlipX??!0,c=n.minimapFlipZ??!0,l=n.barFadeStart??105,u=n.barFadeEnd??150,d=n.barsDamagedOnly??!0,f=new yS,p=n.cursorTarget===void 0?e.parentElement:n.cursorTarget,m={cpuMs:0,maxMs:0,frames:0},h=new v5(48),g=new Float32Array(2),_=0,v=1,y=new sC,b=new sC,x=new sC,S=new sC,C=new sC,w=new sC,T=new sC,E=new sC,D=new sC,O=new sC,k=new sC,A=[y,b,x,S,C,w,T,E,D,O,k],j={size:20,fill:Q.ivory,tracking:12,baseline:`middle`},M={size:16,fill:Q.muted,tracking:12,baseline:`middle`},N={size:20,fill:Q.amber,tracking:12,baseline:`middle`},P={size:20,fill:Q.ivory,tracking:14,baseline:`middle`},F={size:10,fill:Q.muted,tracking:130},I={size:10.5,fill:Q.gold,tracking:150},L={size:14,fill:Q.ivory},R={size:9.5,fill:Q.muted,tracking:120,baseline:`middle`},z={size:12.5,fill:Q.ivory,baseline:`middle`},B={size:28,fill:Q.amber,tracking:10},V={size:28,fill:Q.ivory,tracking:12},ee={size:22,fill:Q.ivory,tracking:12,align:`right`},te={size:15,fill:Q.muted,tracking:12,align:`right`},ne={size:40,fill:Q.ivory,tracking:8},re={size:15,fill:Q.amber,tracking:14},H={size:15,fill:Q.ivory,tracking:14},U={size:12,fill:Q.muted},W={size:15,fill:Q.amber,baseline:`middle`},ie={size:11.5,fill:Q.ivory,baseline:`middle`,align:`right`},ae={size:11.5,fill:Q.goldBright},G={size:11.5,fill:Q.faint},oe={size:19,fill:Q.ivory,tracking:14},se={size:12.5,fill:Q.ivoryDim},ce={size:11.5,fill:Q.goldBright,align:`center`,baseline:`middle`},le={size:14,fill:Q.muted,align:`center`,baseline:`middle`,tracking:10},ue={size:10.5,fill:Q.amberHot,tracking:150,baseline:`middle`,stroke:`rgba(8,8,10,0.9)`,strokeWidth:2},de={size:15,fill:Q.ivory,baseline:`middle`,tracking:10},fe=[[j,20],[M,15],[N,20],[P,20],[F,9.5],[I,10.5],[L,14],[R,9.5],[z,12.5],[B,28],[V,28],[ee,22],[te,15],[ne,40],[re,15],[H,15],[U,12],[W,15],[ie,11.5],[ae,11.5],[G,11.5],[oe,19],[se,12.5],[ce,11.5],[le,14],[ue,10.5],[de,15]],pe=-1,me=-1,he=-1,ge=-1,_e=-1,ve=-1,ye=-1,be=null,xe=1e9,Se=0,Ce=-1,we=-1,Te=0,Ee=0,et=new Uint16Array(24),tt=new Int16Array(24).fill(-1),nt=new Uint8Array(rw),rt=new Uint16Array(rw),it=0,at=-1,ot=0,st=-1,ct=TC,lt=TC,ut=-2,dt=null,ft=-1,pt=null,mt=``,ht=-1,gt=-1,_t=-1,vt=-1,yt=-1,bt=-1,xt=!1,St=-1,Ct=-1,wt=-1,Tt=0,Et={selection:!1,commands:!1,dev:!1,idle:!1,groupMask:0},en=null,tn=new Uint8Array(EC),nn=new Float32Array(EC),rn=new Float32Array(EC),an=new Float32Array(EC).fill(9),K=new Uint8Array(ew),on=new Float32Array(ew),sn=new Float32Array(ew),cn=new Float32Array(ew).fill(9),ln=new Map,un=32;function dn(e,t,n){TS(i,e,t,n,o),v=i.u;for(let e=0;e<fe.length;e++)fe[e][0].size=fe[e][1]*v;ue.strokeWidth=Math.max(1.5,2*v);let r=Math.ceil(22*v);y.place(i.resources,r),b.place(i.clock,r),x.place(i.dev,r),S.place(i.minimap,r),C.place(i.map,0),w.place(i.selection,r),E.place(i.card,r),O.place(i.idle,r),fn.x=i.group0.x,fn.y=i.group0.y,fn.w=i.groupStep*10,fn.h=i.group0.h,T.place(fn,Math.ceil(8*v)),ln.clear(),un=Math.round(32*Math.max(1,v)),pe=_e=ve=ye=at=st=ft=-1,ut=-2,Ce=-1,pt=null,mt=``,xe=1e9}let fn={x:0,y:0,w:0,h:0},pn={x:0,y:0,w:0,h:0},mn={x:0,y:0,w:0,h:0};function hn(e){if(!y.dirty&&e.crystal===pe&&e.flux===me&&e.supplyUsed===he&&e.supplyCap===ge)return;pe=e.crystal,me=e.flux,he=e.supplyUsed,ge=e.supplyCap;let t=y.begin();lC(t,i.resources,v,9*v);let n=i.resources.y+i.resources.h/2,r=Math.round(19*v),a=Math.round(13*v),o=Math.round(9*v),s=i.resCrystal.x+a;nS(t,n9,s,Math.round(n-r/2),r,fC),b5(t,u7,h.clear().int(e.crystal,1,44),s+r+o,n,j),dC(t,i.resFlux.x,i.resources.y+9*v,i.resources.y+i.resources.h-9*v,Q.lineStrong,Math.max(1,v)),s=i.resFlux.x+a,nS(t,r9,s,Math.round(n-r/2),r,pC),b5(t,u7,h.clear().int(e.flux,1,44),s+r+o,n,j),dC(t,i.resSupply.x,i.resources.y+9*v,i.resources.y+i.resources.h-9*v,Q.lineStrong,Math.max(1,v)),s=i.resSupply.x+a,nS(t,i9,s,Math.round(n-r/2),r,mC);let c=e.supplyCap>0&&e.supplyUsed>=e.supplyCap;s+=r+o,s+=b5(t,u7,h.clear().int(e.supplyUsed),s,n,c?N:j),b5(t,u7,h.clear().ch(47).int(e.supplyCap),s+2*v,n+1.5*v,M)}function gn(e){let t=Math.floor(e.clock);if(!b.dirty&&t===_e)return;_e=t;let n=b.begin();lC(n,i.clock,v,8*v);let r=i.clock.y+i.clock.h/2,a=Math.round(18*v);h.clear().clock(t);let o=y5(u7,h,P),s=a+9*v+o,c=Math.round(i.clock.x+(i.clock.w-s)/2);nS(n,C7,c,Math.round(r-a/2),a),b5(n,u7,h,c+a+9*v,r,P)}function _n(e){if(!e.dev.visible||!x.dirty&&_-ve<.25)return;ve=_;let t=x.begin(),n=i.dev;t.fillStyle=`rgba(14,15,17,0.78)`,cC(t,n.x,n.y,n.w,n.h,6*v),t.fill(),t.fillStyle=Q.goldDim,t.fillRect(n.x+6*v,n.y,n.w-6*v,Math.max(1,Math.round(v))),vn=t,bn=n.y+n.h/2+.5*v,yn=n.x+12*v,xn(`FRAME`,e.dev.frameMs,2,` ms`),xn(`GPU`,e.dev.gpuMs,2,` ms`),xn(`UNITS`,e.dev.unitCount,0,``),xn(`HUD`,m.cpuMs,2,` ms`)}let vn=r,yn=0,bn=0;function xn(e,t,n,r){yn+=_5(vn,p7,e,yn,bn,R)+6*v,h.clear().fixed(t,n),r&&h.str(r),b5(vn,p7,h,yn,bn,z),yn+=y5(p7,h.clear().str(n?`00.00`:`0000`).str(r),z)+12*v}function Sn(e){let t=e.minimap;if(!S.dirty&&t.imageVersion===ye)return;if(t.image&&t.imageVersion!==ye){be||=document.createElement(`canvas`),be.width=t.image.width,be.height=t.image.height;let e=new ImageData(new Uint8ClampedArray(t.image.data),t.image.width,t.image.height);be.getContext(`2d`).putImageData(e,0,0)}ye=t.imageVersion;let n=S.begin();lC(n,i.minimap,v,11*v);let r=i.map;n.save(),cC(n,r.x,r.y,r.w,r.h,6*v),n.clip(),n.fillStyle=`#101214`,n.fillRect(r.x,r.y,r.w,r.h),t.image&&be&&(n.imageSmoothingEnabled=!0,n.imageSmoothingQuality=`high`,n.translate(r.x+(s?r.w:0),r.y+(c?r.h:0)),n.scale(s?-1:1,c?-1:1),n.drawImage(be,0,0,r.w,r.h),n.setTransform(1,0,0,1,-S.x,-S.y));let a=n.createRadialGradient(r.x+r.w/2,r.y+r.h/2,r.w*.38,r.x+r.w/2,r.y+r.h/2,r.w*.78);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,0.5)`),n.fillStyle=a,n.fillRect(r.x,r.y,r.w,r.h),n.restore(),n.strokeStyle=`rgba(0,0,0,0.8)`,n.lineWidth=1,cC(n,r.x+.5,r.y+.5,r.w-1,r.h-1,6*v),n.stroke()}let Cn=(e,t)=>i.map.x+(s?.5-e/t:.5+e/t)*i.map.w,wn=(e,t)=>i.map.y+(c?.5-e/t:.5+e/t)*i.map.h;function Tn(e,t){if((xe+=t)<.066&&!C.dirty)return;xe=0;let n=C.begin(),r=e.minimap,i=r.unitCount,a=r.worldSize,o=Math.max(2,Math.round(3.2*v)),s=o/2;n.fillStyle=`rgba(0,0,0,0.75)`;for(let e=0;e<i;e++)n.fillRect(Math.round(Cn(r.unitX[e],a)-s)-1,Math.round(wn(r.unitZ[e],a)-s)-1,o+2,o+2);for(let e=f8.length;e>=0;e--){n.fillStyle=e<f8.length?f8[e].bright:p8.bright;for(let t=0;t<i;t++)(r.unitTeam[t]<f8.length?r.unitTeam[t]:f8.length)===e&&n.fillRect(Math.round(Cn(r.unitX[t],a)-s),Math.round(wn(r.unitZ[t],a)-s),o,o)}}function En(e,t){let n=e.minimap,a=n.worldSize,o=i.map;Er(C),r.save(),r.beginPath(),r.rect(o.x,o.y,o.w,o.h),r.clip();let s=n.view;r.beginPath(),r.moveTo(Cn(s[0],a),wn(s[1],a)),r.lineTo(Cn(s[2],a),wn(s[3],a)),r.lineTo(Cn(s[4],a),wn(s[5],a)),r.lineTo(Cn(s[6],a),wn(s[7],a)),r.closePath(),r.lineJoin=`miter`,r.strokeStyle=`rgba(0,0,0,0.6)`,r.lineWidth=Math.max(2,2.6*v)+1,r.stroke(),r.strokeStyle=Q.ivory,r.lineWidth=Math.max(1,1.4*v),r.stroke();for(let e=0;e<ew;e++){if(cn[e]>=nw)continue;let n=cn[e]/nw;cn[e]+=t;let i=Cn(on[e],a),o=wn(sn[e],a),s=K[e]===1?Q.danger:K[e]===2?Q.ivory:Q.amber;r.strokeStyle=s,r.fillStyle=s;for(let e=0;e<2;e++){let t=n*2-e*.5;t<=0||t>=1||(r.globalAlpha=(1-t)*.95,r.lineWidth=Math.max(1.5,2*v),r.beginPath(),r.arc(i,o,(3+t*22)*v,0,6.2832),r.stroke())}r.globalAlpha=Math.min(1,(1-n)*3);let c=2.6*v;r.beginPath(),r.moveTo(i,o-c),r.lineTo(i+c,o),r.lineTo(i,o+c),r.lineTo(i-c,o),r.closePath(),r.fill()}r.restore()}function er(e){if(e.idleCount<=0||!O.dirty&&e.idleCount===ft)return;ft=e.idleCount;let t=O.begin(),n=i.idle;lC(t,n,v,6*v);let r=Math.round(16*v),a=n.y+n.h/2;nS(t,o9,n.x+Math.round(9*v),Math.round(a-r/2),r,yC),b5(t,u7,h.clear().int(e.idleCount),n.x+9*v+r+6*v,a,de)}let tr=e=>Math.max(0,Math.min(32,Math.ceil(e*32)));function nr(e,t,n,r,a){let o=i.tile0.x+t%12*i.tileStepX,s=i.tile0.y+Math.floor(t/12)*i.tileStepY,c=i.tile0.w,l=i.tile0.h,u=r>.66?0:r>.33?1:2,d=Math.max(2,Math.round(3*v)),f=Math.round(3*v),p=s+l-d-f;e.fillStyle=a?SC[u]:xC[u],e.fillRect(o,s,c,l),e.save(),e.beginPath(),e.rect(o,s,c,p-1-s),e.clip();let m=c-Math.round(2*v);nS(e,n.mark,o+Math.round(v),s,m,ir),e.restore(),e.fillStyle=a?`rgba(255,250,235,0.85)`:CC[u],e.fillRect(o,s,c,Math.max(1,Math.round(v))),e.fillStyle=`#0b0c0d`,e.fillRect(o,p-1,c,s+l-p+1),e.fillStyle=u===0?m8(0).bright:u===1?Q.amber:Q.danger,e.fillRect(o+f,p,Math.max(1,Math.round((c-f*2)*r)),d)}function rr(e){let t=w.begin(),n=i.selection,r=e.selection;if(lC(t,n,v,11*v),r.count===1){let e=a[r.type[0]]??a[0],o=r.health[0],s=i.portrait,c=m8(0);t.save(),cC(t,s.x,s.y,s.w,s.h,7*v),t.clip();let l=t.createLinearGradient(s.x,s.y,s.x+s.w*.4,s.y+s.h);l.addColorStop(0,`#5a6258`),l.addColorStop(1,`#262c2c`),t.fillStyle=l,t.fillRect(s.x,s.y,s.w,s.h);let u=t.createRadialGradient(s.x+s.w*.78,s.y+s.h*.2,0,s.x+s.w*.78,s.y+s.h*.2,s.w*.8);u.addColorStop(0,`rgba(255,190,90,0.42)`),u.addColorStop(1,`rgba(255,170,50,0)`),t.fillStyle=u,t.fillRect(s.x,s.y,s.w,s.h),nS(t,e.portrait,s.x+Math.round(+v),s.y+Math.round(2*v),s.w-Math.round(+v),ir),t.restore(),t.strokeStyle=`rgba(0,0,0,0.7)`,t.lineWidth=1,cC(t,s.x-.5,s.y-.5,s.w+1,s.h+1,7*v),t.stroke(),t.strokeStyle=`rgba(200,164,92,0.55)`,cC(t,s.x+.5,s.y+.5,s.w-1,s.h-1,7*v),t.stroke();let d=s.x+s.w+Math.round(16*v),f=n.x+n.w-Math.round(16*v),p=n.y+Math.round(36*v),m=d+_5(t,u7,e.index,d,p,B)+9*v;m+=_5(t,u7,e.name.toUpperCase(),m,p,V)+16*v,_5(t,p7,e.role.toUpperCase(),m,p,I);let g=Math.max(0,Math.ceil(o*e.maxHealth-1e-6));h.clear().ch(47).int(e.maxHealth);let _=b5(t,u7,h,f,p,te);b5(t,u7,h.clear().int(g),f-_-3*v,p,ee);let y=n.y+Math.round(46*v),b=Math.round(9*v),x=f-d;uC(t,d-1,y-1,x+2,b+2);let S=e.segments,C=Math.max(1,Math.round(1.5*v)),w=Math.round(x*Math.max(0,Math.min(1,o)));t.fillStyle=o>.66?c.bright:o>.33?Q.amber:Q.danger,t.fillRect(d,y,w,b),t.fillStyle=`rgba(255,255,255,0.28)`,t.fillRect(d,y,w,Math.max(1,Math.round(1.5*v))),t.fillStyle=`rgba(0,0,0,0.25)`,t.fillRect(d,y+b-Math.max(1,Math.round(2*v)),w,Math.max(1,Math.round(2*v))),t.fillStyle=`#0a0b0c`;for(let e=1;e<S;e++)t.fillRect(d+Math.round(x*e/S)-Math.floor(C/2),y,C,b);let T=n.y+Math.round(71*v),E=n.y+Math.round(87*v),D=x/5,O=(e,n,r,i,a)=>{let o=d+Math.round(D*e);e>0&&dC(t,o-10*v,T-8*v,E+1*v,Q.line,Math.max(1,v)),_5(t,p7,n,o,T,F),h.clear().fixed(r,i),a&&h.str(a),b5(t,p7,h,o,E,L)};O(0,`DAMAGE`,e.damage,0,``),O(1,`RANGE`,e.range,0,` m`),O(2,`SPEED`,e.speed,1,``),O(3,`ARMOR`,e.armor,0,``),O(4,`RELOAD`,e.cooldown,1,` s`);return}let o=n.x+Math.round(17*v);b5(t,u7,h.clear().int(r.count),o,n.y+Math.round(46*v),ne);let s=n.y+Math.round(67*v);for(let e=0;e<it&&e<2;e++){let n=a[nt[e]]??a[0],r=o+_5(t,u7,n.index,o,s,re)+6*v;r+=_5(t,u7,n.name.toUpperCase(),r,s,H)+6*v,it>1&&(h.clear().ch(215).int(rt[e]),b5(t,p7,h,r,s,U)),s+=Math.round(17*v)}it===1&&_5(t,p7,`SELECTED`,o,s-+v,F),dC(t,i.tile0.x-13*v,n.y+16*v,n.y+n.h-16*v,Q.lineStrong,Math.max(1,v));for(let e=0;e<Te;e++){let n=et[e],i=r.health[n];nr(t,e,a[r.type[n]]??a[0],i,e===vt),tt[e]=tr(i)}if(Ee>0){let e=i.tile0.x+11*i.tileStepX,n=i.tile0.y+1*i.tileStepY;t.fillStyle=`#16171a`,t.fillRect(e,n,i.tile0.w,i.tile0.h),b5(t,u7,h.clear().ch(43).int(Ee),e+i.tile0.w/2-+v,n+i.tile0.h/2,le)}}let ir=function(e){return h7({team:e.base})}(m8(0));function ar(e){let t=e.selection,n=t.count;if(Et.selection=n>0,n===0){Ce=0;return}let r=n|0;for(let e=0;e<n;e++)r=Math.imul(r,33)+t.type[e]|0;let i=w.dirty;if(n!==Ce||r!==Se){Ce=n,Se=r,i=!0,it=0;for(let e=0;e<n;e++){let n=t.type[e],r=0;for(;r<it&&nt[r]!==n;)r++;if(r===it){if(it>=rw)continue;nt[r]=n,rt[r]=0,it++}rt[r]++}for(let e=1;e<it;e++)for(let t=e;t>0&&nt[t-1]>nt[t];t--){let e=nt[t];nt[t]=nt[t-1],nt[t-1]=e;let n=rt[t];rt[t]=rt[t-1],rt[t-1]=n}Te=n>24?23:n,Ee=n-Te;let e=0;for(let r=0;r<it&&e<Te;r++)for(let i=0;i<n&&e<Te;i++)t.type[i]===nt[r]&&(et[e++]=i);we=-1}if(n===1){let n=a[t.type[0]]??a[0],r=Math.ceil(t.health[0]*n.maxHealth-1e-6);r!==we&&(we=r,i=!0),i&&rr(e);return}if(vt!==St&&(i=!0,St=vt),i){rr(e);return}let o=null;for(let e=0;e<Te;e++){let n=et[e],r=tr(t.health[n]);r!==tt[e]&&(o===null&&(o=w.g).setTransform(1,0,0,1,-w.x,-w.y),nr(o,e,a[t.type[n]]??a[0],t.health[n],e===vt),tt[e]=r)}}function or(e){let t=e.groups.count,n=0,r=e.groups.active+2|0;for(let e=0;e<10;e++)t[e]>0&&(n|=1<<e),r=Math.imul(r,131)+t[e]|0;if(r=Math.imul(r,131)+yt+1|0,ot=n,Et.groupMask=n,!T.dirty&&r===at)return;at=r;let a=T.begin(),o=0,s=i.group0.w,c=i.group0.h,l=Math.round(5*v);for(let r=0;r<10;r++){let u=(r+1)%10;if(!(n&1<<u))continue;let d=i.group0.x+o*i.groupStep,f=i.group0.y,p=u===e.groups.active,m=u===yt;o++,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-l,f+c),a.lineTo(d,f+c),a.closePath(),a.fillStyle=p?`rgba(52,47,36,0.95)`:m?`rgba(40,42,48,0.95)`:`rgba(18,19,22,0.9)`,a.fill(),a.strokeStyle=Q.keyline,a.lineWidth=1,a.stroke(),a.fillStyle=p?Q.goldBright:`rgba(200,164,92,0.45)`,a.beginPath(),a.moveTo(d+l,f),a.lineTo(d+s,f),a.lineTo(d+s-.4*v,f+Math.max(1,Math.round((p?2:1)*v))),a.lineTo(d+l-.4*v,f+Math.max(1,Math.round((p?2:1)*v))),a.closePath(),a.fill();let g=f+c/2+.5*v;b5(a,u7,h.clear().int(u),d+l+5*v,g,W),ie.fill=p?Q.ivory:Q.ivoryDim,b5(a,p7,h.clear().int(t[u]),d+s-l-4*v,g,ie)}}function sr(e,t,n,r){cC(e,t.x+r,t.y+r,t.w-r*2,t.h-r*2,n)}function cr(e){if(Et.commands=lt.length>0,!Et.commands)return;let t=-1;if(e.armed!==null)for(let n=0;n<lt.length;n++)lt[n].id===e.armed&&(t=n);wt>=0&&_>Tt&&(wt=-1);let n=bt>=0&&bt===_t?bt:wt,r=(_t+1|n+1<<5|t+1<<10)^Math.imul(e.commandsDisabled+1,0x9e3779b1);if(!E.dirty&&r===st&&lt===ct)return;st=r,ct=lt;let a=E.begin();lC(a,i.card,v,11*v);let o=6*v,s=Math.round(30*v);for(let r=0;r<i.buttonCount&&r<lt.length;r++){let c=i.buttons[r],l=lt[r],u=!!(e.commandsDisabled&1<<r),d=r===t,f=!u&&r===n,p=!u&&r===_t,m=a.createLinearGradient(0,c.y,0,c.y+c.h);u?(m.addColorStop(0,`#191a1d`),m.addColorStop(1,`#151619`)):f?(m.addColorStop(0,`#15161a`),m.addColorStop(1,`#1f2126`)):d?(m.addColorStop(0,`#4a3415`),m.addColorStop(1,`#2a1d0e`)):p?(m.addColorStop(0,`#3c3f47`),m.addColorStop(1,`#282a30`)):(m.addColorStop(0,`#2c2e34`),m.addColorStop(1,`#1e2024`)),a.fillStyle=m,sr(a,c,o,0),a.fill(),a.lineWidth=1,a.strokeStyle=`rgba(0,0,0,0.75)`,sr(a,c,o,-.5),a.stroke(),d?(a.save(),a.shadowColor=Q.amberGlow,a.shadowBlur=10*v,a.strokeStyle=Q.amber,a.lineWidth=Math.max(1,Math.round(1.5*v)),sr(a,c,o,a.lineWidth/2),a.stroke(),a.restore()):u||(a.strokeStyle=p?`rgba(239,230,210,0.55)`:`rgba(239,230,210,0.13)`,sr(a,c,o,.5),a.stroke(),f||(a.fillStyle=p?`rgba(255,255,255,0.20)`:`rgba(255,255,255,0.10)`,a.fillRect(c.x+o+1,c.y+1,c.w-o-2,1)));let h=f?Math.round(v):0,g=c.x+Math.round((c.w-s)/2),_=c.y+Math.round((c.h-s)/2+3*v)+h;d&&(a.save(),a.shadowColor=Q.amberGlow,a.shadowBlur=8*v),nS(a,l.icon,g,_,s,u?vC:d?_C:p?gC:hC),d&&a.restore(),l.hotkey?_5(a,p7,l.hotkey,c.x+6*v,c.y+14*v+h,u?G:ae):nS(a,s9,c.x+Math.round(3*v),c.y+Math.round(3.5*v)+h,Math.round(14*v),u?vC:bC)}}function lr(){let e=Et.commands&&_t>=0&&_t<lt.length?_t:-1;if(e===ut&&lt===dt&&!D.dirty||(ut=e,dt=lt,e<0))return;let t=lt[e],n=Math.round(292*v),r=Math.round(13*v),a=Math.round(18*v),o=x5(f7,t.description,se,n-r*2),s=Math.round(r+22*v+8*v+o.length*a+r-5*v);pn.w=n,pn.h=s,pn.x=i.tipX-n,pn.y=i.tipY-s,D.place(pn,Math.ceil(22*v));let c=D.begin();lC(c,pn,v,9*v);let l=pn.x+r,u=pn.y+r,d=_5(c,u7,t.name.toUpperCase(),l,u+15*v,oe),f=Math.round(18*v),p=pn.x+n-r,m=u+Math.round(+v);if(t.hotkey){let e=Math.max(f,Math.round(m5(p7,t.hotkey,ce)+12*v));c.fillStyle=`rgba(200,164,92,0.14)`,c.fillRect(p-e,m,e,f),c.strokeStyle=Q.goldDim,c.lineWidth=1,c.strokeRect(p-e+.5,m+.5,e-1,f-1),_5(c,p7,t.hotkey,p-e/2,m+f/2+.5,ce)}else nS(c,s9,p-Math.round(18*v),m-Math.round(+v),Math.round(20*v),bC);c.fillStyle=Q.line,c.fillRect(l,u+Math.round(24*v),n-r*2,1),c.fillStyle=Q.amber,c.fillRect(l,u+Math.round(24*v),Math.min(d,n-r*2),Math.max(1,Math.round(v)));let h=u+Math.round(24*v)+Math.round(19*v);for(let e of o)_5(c,f7,e,l,h,se),h+=a}function ur(e){let t=ln.get(e);if(t)return t;let n=Math.round(34*v),r=Math.max(3,Math.round(4.5*v)),i=n+4,a=r+4,o=f8.length+1,s=document.createElement(`canvas`);s.width=i*(n+1),s.height=a*o;let c=s.getContext(`2d`),l=Math.max(1,Math.round(v));for(let t=0;t<o;t++){let o=t<f8.length?f8[t]:p8;for(let s=0;s<=n;s++){let u=s*i,d=t*a;c.fillStyle=`rgba(0,0,0,0.9)`,c.fillRect(u+1,d+1,i-2,a-2),c.fillStyle=`rgba(0,0,0,0.35)`,c.fillRect(u,d,i,a),c.fillStyle=o.deep,c.globalAlpha=.55,c.fillRect(u+2,d+2,n,r),c.globalAlpha=1,c.fillStyle=o.bright,c.fillRect(u+2,d+2,s,r),c.fillStyle=`rgba(255,255,255,0.38)`,c.fillRect(u+2,d+2,s,1),c.fillStyle=`rgba(0,0,0,0.9)`;for(let t=1;t<e;t++)c.fillRect(u+2+Math.round(n*t/e)-(l>>1),d+2,l,r)}}return t={c:s,cw:i,ch:a,inner:n},ln.set(e,t),t}function dr(e){let t=e.units,n=t.count;if(n===0)return;let{c:i,cw:o,ch:s,inner:c}=ur((a[0]??aC).segments),f=Math.round(3*v),p=1/(u-l),m=f8.length,h=d&&e.selection.count!==1?2:3;for(let e=0;e<n;e++){let n=t.health[e],a=t.flags[e];if(n<=0||n>=.999&&(a&h)===0)continue;let u=1-(t.dist[e]-l)*p;if(u<=.03)continue;u>1&&(u=1),a&3||(u*=.9);let d=Math.ceil(n*c);d>c&&(d=c),d<1&&(d=1);let g=t.team[e]<m?t.team[e]:m;r.globalAlpha=u,r.drawImage(i,d*o,g*s,o,s,Math.round(t.x[e]-o/2),Math.round(t.y[e]-s-f),o,s)}r.globalAlpha=1}function fr(e){let t=e.dragBox;if(!t.active)return;let n=Math.round(Math.min(t.x0,t.x1)),i=Math.round(Math.min(t.y0,t.y1)),a=Math.round(Math.max(t.x0,t.x1)),o=Math.round(Math.max(t.y0,t.y1)),s=a-n,c=o-i;if(s<3&&c<3)return;r.fillStyle=`rgba(230,247,184,0.075)`,r.fillRect(n,i,s,c);let l=Math.max(1,Math.round(1.25*v));r.strokeStyle=`rgba(0,0,0,0.55)`,r.lineWidth=l+2,r.strokeRect(n+.5,i+.5,s-1,c-1),r.strokeStyle=`rgba(232,246,190,0.85)`,r.lineWidth=l,r.strokeRect(n+l/2,i+l/2,s-l,c-l);let u=Math.min(Math.round(9*v),s/2,c/2),d=Math.max(2,Math.round(2.5*v));r.fillStyle=wC,r.fillRect(n,i,u,d),r.fillRect(n,i,d,u),r.fillRect(a-u,i,u,d),r.fillRect(a-d,i,d,u),r.fillRect(n,o-d,u,d),r.fillRect(n,o-u,d,u),r.fillRect(a-u,o-d,u,d),r.fillRect(a-d,o-u,d,u)}function pr(e,t,n){r.beginPath();for(let i=0;i<4;i++){let a=.7854+i*1.5708,o=Math.cos(a),s=Math.sin(a),c=-s,l=o;r.moveTo(o*(e+t)+c*n,s*(e+t)+l*n),r.lineTo(o*e,s*e),r.lineTo(o*(e+t)-c*n,s*(e+t)-l*n)}}function mr(e,t){let n=e.markers;for(let e=0;e<n.count;e++)hr(n.kind[e],n.x[e],n.y[e]);n.count=0;let i=e.groundSquash;for(let e=0;e<EC;e++){let n=an[e];if(n>=tw)continue;an[e]=n+t;let a=n/tw,o=1-(1-a)*(1-a)*(1-a),s=tn[e],c=s===1,l=a<.55?1:1-(a-.55)/.45,u=c?Q.danger:s===2?m8(0).bright:wC,d=c?Q.amber:Q.ivory;r.save(),r.translate(Math.round(nn[e]),Math.round(rn[e])),r.scale(v,v*i),r.globalAlpha=l,r.lineJoin=`miter`,r.lineCap=`butt`,pr(30-20*o,9,6.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.6,r.stroke(),r.strokeStyle=u,r.lineWidth=3,r.stroke(),r.globalAlpha=l*(1-o)*.9,r.beginPath(),r.arc(0,0,8+30*o,0,6.2832),r.strokeStyle=u,r.lineWidth=1.6,r.stroke(),r.globalAlpha=l;let f=4.2*(1-.35*o);r.beginPath(),c?(r.moveTo(-f*1.5,-f*1.5),r.lineTo(f*1.5,f*1.5),r.moveTo(f*1.5,-f*1.5),r.lineTo(-f*1.5,f*1.5),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=5.4,r.stroke(),r.strokeStyle=d,r.lineWidth=2.8,r.stroke()):(r.moveTo(0,-f*1.2),r.lineTo(f*1.2,0),r.lineTo(0,f*1.2),r.lineTo(-f*1.2,0),r.closePath(),r.strokeStyle=`rgba(0,0,0,0.65)`,r.lineWidth=2.6,r.stroke(),r.fillStyle=d,r.fill()),r.restore()}}function hr(e,t,n){let r=0,i=-1;for(let e=0;e<EC;e++){if(an[e]>=tw){r=e,i=1e9;break}an[e]>i&&(i=an[e],r=e)}tn[r]=e,nn[r]=t,rn[r]=n,an[r]=0}function gr(e,t,n){let r=0,i=-1;for(let e=0;e<ew;e++){if(cn[e]>=nw){r=e;break}cn[e]>i&&(i=cn[e],r=e)}K[r]=e,on[r]=t,sn[r]=n,cn[r]=0}function _r(e,t){let i=e.cursor,a=i.mode;if(t?a=`default`:a!==`invalid`&&e.armed!==null&&(a=e.armed===`attackMove`?`attack`:e.armed===`patrol`?`patrol`:`move`),e.armed!==null&&!t&&i.visible){if(e.armed!==pt||k.dirty){pt=e.armed;let t=function(e){return e===`attackMove`?`ATTACK-MOVE`:e===`patrol`?`PATROL`:e===`move`?`MOVE`:e.toUpperCase()}(e.armed);ue.fill=e.armed===`attackMove`?Q.amberHot:Q.ivory,mn.w=Math.ceil(m5(p7,t,ue))+8,mn.h=Math.ceil(16*v),mn.x=0,mn.y=0,k.place(mn,0);let n=k.begin();n.setTransform(1,0,0,1,0,0),_5(n,p7,t,4,mn.h/2,ue)}r.drawImage(k.c,0,0,k.w,k.h,Math.round(i.x-mn.w/2),Math.round(i.y+20*v),k.w,k.h)}if(n.softwareCursor)i.visible&&hS(r,a,i.x,i.y,un);else if(p){let e=vS(a,un>64?64:un);e!==mt&&(mt=e,p.style.cursor=e)}}function vr(e,t){ht=e,gt=t,_t=Et.commands?eC(i,e,t):-1,vt=Et.selection&&Ce>1?tC(i,Te,e,t):-1,(yt=ot?nC(i,ot,e,t):-1)!==Ct&&(Ct=yt,at=-1)}function yr(e,t){return ES(i,Et,e,t)}function br(e,n,r){let a=en?en.minimap.worldSize:1;rC(i,a,s,c,e,n,g),r?t.onMinimapOrder?.(g[0],g[1]):t.onMinimapNavigate?.(g[0],g[1])}function xr(){_t=vt=-1,yt!==-1&&(yt=-1,Ct=-1,at=-1)}function Sr(e,n,r,a=!1){if(f.down(r,yr(e,n)!==null)===2)return ht=e,gt=n,xr(),!1;vr(e,n);let o=yr(e,n);return o===`minimap`?SS(i.map,e,n)&&(r===0?(xt=!0,br(e,n,!1)):r===2&&br(e,n,!0)):o!==null&&r===0&&(o===`commands`?_t>=0&&!(en&&en.commandsDisabled&1<<_t)&&(bt=_t):o===`selection`?vt>=0&&t.onSelectTile?.(et[vt],a):o===`groups`?yt>=0&&t.onControlGroup?.(yt):o===`idle`&&t.onIdle?.()),!0}function Cr(e,t){return f.owner===2?(ht=e,gt=t,!1):(vr(e,t),xt&&br(e,t,!1),f.owner===1)}function wr(e,n,r){if(f.up(r)!==1)return f.owner===0?vr(e,n):(ht=e,gt=n),!1;if(vr(e,n),r===0&&(xt=!1,bt>=0)){let e=bt;bt=-1,e===_t&&e<lt.length&&t.onCommand?.(lt[e].id)}return!0}function Tr(){f.cancel(),xt=!1,bt=-1}function Er(e){r.drawImage(e.c,0,0,e.w,e.h,e.x,e.y,e.w,e.h)}function ei(t,n){let a=performance.now();en=t,_+=n;let s=e.width,c=e.height;lt=t.commands??(t.selection.count>0?iC:TC),s!==i.width||c!==i.height?dn(s,c,lt.length):Math.min(lt.length,i.buttons.length)!==i.buttonCount&&(TS(i,s,c,lt.length,o),E.place(i.card,Math.ceil(22*v)),st=-1,ut=-2),Et.dev=t.dev.visible,Et.idle=t.idleCount>0,Et.commands=lt.length>0,Et.selection=t.selection.count>0,t.cursor.visible&&(t.cursor.x!==ht||t.cursor.y!==gt)&&!xt&&f.owner!==2&&vr(t.cursor.x,t.cursor.y);for(let e=0;e<t.minimap.pings.count;e++)gr(t.minimap.pings.kind[e],t.minimap.pings.x[e],t.minimap.pings.z[e]);t.minimap.pings.count=0,hn(t),gn(t),_n(t),Sn(t),Tn(t,n),er(t),ar(t),or(t),cr(t),lr(),r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.clearRect(0,0,s,c),mr(t,n),dr(t),fr(t),Er(y),Er(b),Et.dev&&Er(x),Er(S),En(t,n),Et.idle&&Er(O),ot&&Er(T),Et.selection&&Er(w),Et.commands&&(Er(E),ut>=0&&Er(D)),_r(t,t.cursor.visible&&f.owner!==2&&yr(t.cursor.x,t.cursor.y)!==null);let l=performance.now()-a;m.frames++,m.cpuMs+=(l-m.cpuMs)*(m.frames<20?1/m.frames:.05),l>m.maxMs&&(m.maxMs=l)}return dn(e.width,e.height,0),{render:ei,hitTest:yr,prewarm:function(t){for(let e of[u7,d7,f7,p7])g5(e);for(let e in iS)rS(iS[e]);for(let e of a)rS(e.portrait),rS(e.mark);let o=e.width,s=e.height;(o!==i.width||s!==i.height)&&dn(o,s,iC.length);for(let e of aS)n.softwareCursor?hS(r,e,o/2,s/2,un):vS(e,un>64?64:un);for(let e of a)ur(e.segments);let c=oC(8,32),l=t&&t.commands?[iC,t.commands]:[iC];c.crystal=1250,c.flux=480,c.supplyUsed=60,c.supplyCap=60,c.clock=4e3,c.dev.visible=!0,c.dev.frameMs=6.9,c.dev.gpuMs=3.1,c.dev.unitCount=400,c.idleCount=3,c.groundSquash=.67;for(let e=0;e<10;e++)c.groups.count[e]=e+1;t&&(c.minimap.image=t.minimap.image,c.minimap.imageVersion=t.minimap.imageVersion,c.minimap.worldSize=t.minimap.worldSize);let u=c.units;u.count=6;for(let e=0;e<6;e++)u.x[e]=o*.5+e*40,u.y[e]=s*.4,u.health[e]=.15+e*.17,u.team[e]=e%3,u.flags[e]=e&3,u.dist[e]=40;c.minimap.unitCount=6;for(let e=0;e<6;e++)c.minimap.unitX[e]=e*3,c.minimap.unitZ[e]=e*2,c.minimap.unitTeam[e]=e%3;let d=e=>{c.markers.count=3;for(let e=0;e<3;e++)c.markers.kind[e]=[0,1,2][e],c.markers.x[e]=o*.4+e*90,c.markers.y[e]=s*.5;c.minimap.pings.count=3;for(let e=0;e<3;e++)c.minimap.pings.kind[e]=[0,1,2][e],c.minimap.pings.x[e]=e*9,c.minimap.pings.z[e]=e*7;ei(c,e)};c.cursor.visible=!0,c.cursor.mode=`default`,c.cursor.x=o*.5,c.cursor.y=s*.5,c.dragBox={active:!0,x0:o*.3,y0:s*.3,x1:o*.6,y1:s*.6},d(.016);for(let e of[1,2,13,24,30]){c.selection.count=e;for(let t=0;t<e;t++)c.selection.type[t]=t%a.length,c.selection.health[t]=t*7%10/10+.05;for(let e of l)c.commands=e,d(.1);c.cursor.x=i.tile0.x+4,c.cursor.y=i.tile0.y+4,d(.1),c.cursor.x=o*.5,c.cursor.y=s*.5}for(let e of l){c.commands=e,ei(c,.016);for(let t=0;t<i.buttonCount&&t<e.length;t++)c.cursor.x=i.buttons[t].x+4,c.cursor.y=i.buttons[t].y+4,c.commandsDisabled=0,d(.1),bt=t,d(.1),bt=-1,c.commandsDisabled=1<<t,d(.1);c.commandsDisabled=0}c.cursor.x=o*.5,c.cursor.y=s*.5;for(let e of[`move`,`attackMove`,`patrol`])c.armed=e,d(.1);for(let e of aS)c.cursor.mode=e,c.armed=null,d(.1);c.cursor.x=i.group0.x+2,c.cursor.y=i.group0.y+2,d(.1),an.fill(9),cn.fill(9),ht=gt=-1,xr(),St=-1,bt=-1,wt=-1,xt=!1,f.cancel(),en=null,t&&ei(t,0),r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,o,s),m.cpuMs=0,m.maxMs=0,m.frames=0},pointerDown:Sr,pointerMove:Cr,pointerUp:wr,pointerCancel:Tr,attach:function(){let t=e.getBoundingClientRect(),n=()=>{t=e.getBoundingClientRect()},r=n=>(n.clientX-t.left)*e.width/(t.width||1),i=n=>(n.clientY-t.top)*e.height/(t.height||1),a=e=>{n(),Sr(r(e),i(e),e.button,e.shiftKey)&&(e.stopPropagation(),e.preventDefault())},o=e=>{e.buttons===0&&f.held!==0&&Tr(),Cr(r(e),i(e))&&e.stopPropagation()},s=e=>{wr(r(e),i(e),e.button)&&e.stopPropagation()},c=e=>{let t=e;n(),(f.owner===1||yr(r(t),i(t))!==null)&&e.preventDefault()};return window.addEventListener(`pointerdown`,a,!0),window.addEventListener(`pointermove`,o,!0),window.addEventListener(`pointerup`,s,!0),window.addEventListener(`pointercancel`,Tr,!0),window.addEventListener(`blur`,Tr),window.addEventListener(`contextmenu`,c,!0),window.addEventListener(`resize`,n),()=>{window.removeEventListener(`pointerdown`,a,!0),window.removeEventListener(`pointermove`,o,!0),window.removeEventListener(`pointerup`,s,!0),window.removeEventListener(`pointercancel`,Tr,!0),window.removeEventListener(`blur`,Tr),window.removeEventListener(`contextmenu`,c,!0),window.removeEventListener(`resize`,n)}},spawnMarker:hr,ping:gr,flashCommand(e){for(let t=0;t<lt.length;t++)lt[t].id===e&&(wt=t,Tt=_+.12)},setUnitTypes(e){a=e;for(let e of A)e.dirty=!0;Ce=-1,ln.clear()},layout:i,stats:m,dispose(){p&&(p.style.cursor=``);for(let e of A)e.c.width=e.c.height=1;ln.clear()}}}var aw={crystal:450,flux:125,supplyCap:60,supplyCapLarge:200},ow=[0,1,2],sw=[`move`,`attackMove`,`stop`,`hold`,`patrol`],cw=class{hud;state;shown=!1;canvas;game;cam;view;controls;minimap;wasArmed=null;ray=new Float32Array(3);detach=null;cleared=!0;constructor(e,t,n,r,i,a,o,s={}){this.canvas=e,this.game=n,this.cam=r,this.view=i,this.controls=a,this.minimap=o;let c=a.input;this.hud=iw(e,{onCommand:e=>{sw.includes(e)&&a.command(e)},onMinimapNavigate:(e,t)=>r.lookAt(e,t),onMinimapOrder:(e,t)=>a.orderAt(c.armed&&sx(c.armed)?c.armed:`move`,e,t,!1),onSelectTile:(e,t)=>this.selectTile(e,t),onControlGroup:e=>{n.recallGroup(e)},onIdle:()=>n.selectIdle(0)},{softwareCursor:s.softwareCursor??!1,cursorTarget:t});let l=this.state=oC(n.maxUnits,n.maxUnits);l.dragBox=c.box,l.minimap.worldSize=n.world.size,l.minimap.image=o.image,l.dev.visible=s.dev??!1,l.crystal=aw.crystal,l.flux=aw.flux,i.overlay=l.units,i.groundMarkers=!1,a.onOrder=(e,t,r,i)=>{this.hud.flashCommand(e),t>=0&&r===r?this.hud.spawnMarker(ow[t]??0,r,i):t>=0&&this.hud.ping(2,n.markers.x[n.markers.count-1],n.markers.z[n.markers.count-1])},this.visible=!0}get visible(){return this.shown}set visible(e){e!==this.shown&&(this.shown=e,e?this.detach=this.hud.attach():(this.detach?.(),this.detach=null,this.hud.pointerCancel()))}prewarm(){this.minimap.refresh(this.game.conversion),this.state.minimap.imageVersion=this.minimap.version,this.hud.prewarm(this.state)}dispose(){this.visible=!1,this.hud.dispose(),this.view.overlay=null,this.view.groundMarkers=!0,this.controls.onOrder=null}overInterface(){let e=this.controls.input;return this.visible&&e.mouseX>=0&&this.hud.hitTest(e.mouseX,e.mouseY)!==null}selectTile(e,t){let n=this.game,r=n.view.slotEnd,i=0;for(let a=0;a<r;a++)if(n.selected[a]&&n.vis[a]===fd.Alive&&i++===e){t?n.setSelected(a,!1):(n.clearSelection(),n.setSelected(a,!0));return}}resize(e,t){this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t)}frame(e,t,n){if(!this.visible){this.cleared||=(this.canvas.getContext(`2d`).clearRect(0,0,this.canvas.width,this.canvas.height),!0);return}this.cleared=!1;let r=this.state,i=this.game,a=i.view,o=this.cam,s=this.controls.input,c=i.sim.unitDefs,l=a.slotEnd,u=this.canvas.width,d=this.canvas.height,f=0,p=0,m=0,h=0,g=r.selection,_=r.minimap;for(let e=0;e<l;e++){if(!a.alive[e])continue;let t=a.team[e];_.unitX[h]=a.x[e],_.unitZ[h]=a.z[e],_.unitTeam[h]=t,h++,t===0&&(f++,a.state[e]===fc.Idle&&a.order[e]===q.None&&p++,i.selected[e]&&m<g.type.length&&(g.type[m]=0,g.health[m]=a.hp[e]/c[a.kind[e]].hp,m++))}_.unitCount=h,g.count=m,r.supplyUsed=f,r.supplyCap=f>aw.supplyCap?aw.supplyCapLarge:aw.supplyCap,r.clock=a.tick/60,r.idleCount=p;for(let e=0;e<10;e++)r.groups.count[e]=i.groupCount[e];r.groups.active=i.activeGroup;let v=s.armed;v!==this.wasArmed&&(v&&this.hud.flashCommand(v),this.wasArmed=v),r.armed=v,r.cursor.x=s.mouseX,r.cursor.y=s.mouseY,r.cursor.visible=s.mouseX>=0;let y=`default`;v===`attackMove`?y=`attack`:v===`patrol`?y=`patrol`:v===`move`?y=`move`:this.controls.hoverKind===`enemy`?y=i.selectedCount>0?`attack`:`enemy`:this.controls.hoverKind===`own`&&(y=`friendly`),r.cursor.mode=y,r.groundSquash=Math.sin(Su(o.dist)),this.minimap.update(i.conversion),_.imageVersion=this.minimap.version,this.corner(0,0,u,d,0),this.corner(u,0,u,d,1),this.corner(u,d,u,d,2),this.corner(0,d,u,d,3),r.dev.frameMs=t,r.dev.gpuMs=n,r.dev.unitCount=a.unitCount,this.hud.render(r,e)}corner(e,t,n,r,i){let a=this.cam,o=a.screenRay(e,t,n,r,this.ray),s=a.eye,c=this.state.minimap.view,l=s[1]-a.groundY,u=o[1]<-.03?Math.min(l/-o[1],500):500;c[i*2]=s[0]+o[0]*u,c[i*2+1]=s[2]+o[2]*u}restart(){this.minimap.refresh(this.game.conversion),this.hud.pointerCancel()}},lw=[.36,.5,.2],uw=[.22,.37,.15],dw=[.55,.56,.26],fw=[.42,.33,.22],pw=[.44,.42,.39],mw=[.5,.46,.4],hw=[.6,.5,.33],gw=[.2,.42,.5],_w=[.17,.18,.2],vw=[[.1,.62,.56],[.86,.2,.2]],yw=class{image;version=1;base;world;res;row=0;changed=!1;settle=0;sample={team:0,amount:0};constructor(e,t=256){this.world=e,this.res=t,this.base=new Uint8ClampedArray(t*t*4),this.image={width:t,height:t,data:new Uint8ClampedArray(t*t*4)},this.renderBase(),this.image.data.set(this.base)}renderBase(){let e=this.world,n=e.masks,r=n.res,i=this.res,a=e.size,o=e.height,s=this.base,c=e.walk,l=a/i;for(let e=0;e<i;e++){let u=((e+.5)/i-.5)*a,d=Math.min(r-1,Math.max(0,Math.round((u/a+.5)*(r-1))));for(let f=0;f<i;f++){let p=((f+.5)/i-.5)*a,m=d*r+Math.min(r-1,Math.max(0,Math.round((p/a+.5)*(r-1)))),h=n.grassLong[m]/255,g=n.dry[m]/255,_=lw[0]+(uw[0]-lw[0])*h,v=lw[1]+(uw[1]-lw[1])*h,y=lw[2]+(uw[2]-lw[2])*h;_+=(dw[0]-_)*g*.6,v+=(dw[1]-v)*g*.6,y+=(dw[2]-y)*g*.6;let b=n.soil[m]/255,x=n.rock[m]/255,S=n.scree[m]/255;_+=(fw[0]-_)*b,v+=(fw[1]-v)*b,y+=(fw[2]-y)*b,_+=(mw[0]-_)*S,v+=(mw[1]-v)*S,y+=(mw[2]-y)*S,_+=(pw[0]-_)*x,v+=(pw[1]-v)*x,y+=(pw[2]-y)*x;let C=Math.max(0,n.track[m]/255-.45)/.55*(1-x);_+=(hw[0]-_)*C*.8,v+=(hw[1]-v)*C*.8,y+=(hw[2]-y)*C*.8;let w=Math.min(1,Math.max(0,(n.wet[m]/255-.35)/.4));_+=(gw[0]-_)*w,v+=(gw[1]-v)*w,y+=(gw[2]-y)*w;let T=1+(t(o,p+l,u)-t(o,p-l,u)-(t(o,p,u+l)-t(o,p,u-l)))/(2*l)*.55;T=Math.min(1.45,Math.max(.45,T))*(.62+.38*(n.ao[m]/255));let E=Math.min(c.res-1,Math.floor((p+a*.5)/c.cell)),D=Math.min(c.res-1,Math.floor((u+a*.5)/c.cell));!c.data[D*c.res+E]&&w<.5&&(T*=.8);let O=(e*i+f)*4;s[O]=_*T*255,s[O+1]=v*T*255,s[O+2]=y*T*255,s[O+3]=255}}}refresh(e){for(let t=0;t<this.res;t++)this.rows(e,t,1);this.row=0,this.changed=!1,this.settle=0,this.version++}rows(e,t,n){let r=this.res,i=this.world.size,a=this.base,o=this.image.data,s=this.sample;for(let c=0;c<n;c++){let n=(t+c)%r,l=((n+.5)/r-.5)*i;for(let t=0;t<r;t++){let c=((t+.5)/r-.5)*i,u=(n*r+t)*4;e.sample(c,l,s);let d=a[u],f=a[u+1],p=a[u+2],m=s.amount;if(m>.02){let e=vw[s.team]??vw[0],t=m<.85?.75:.16,n=(_w[0]+(e[0]-_w[0])*t)*255,r=(_w[1]+(e[1]-_w[1])*t)*255,i=(_w[2]+(e[2]-_w[2])*t)*255,a=Math.min(1,m*1.6);d+=(n-d)*a,f+=(r-f)*a,p+=(i-p)*a}let h=d+.5|0,g=f+.5|0,_=p+.5|0;(o[u]!==h||o[u+1]!==g||o[u+2]!==_)&&(o[u]=h,o[u+1]=g,o[u+2]=_,this.changed=!0)}}}update(e,t=4){e.activeCount===0&&this.settle>=2||(this.rows(e,this.row,t),this.row+=t,this.row>=this.res&&(this.row=0,this.changed?(this.version++,this.changed=!1,this.settle=0):e.activeCount===0&&this.settle++))}},bw=`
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
`,xw=[`skirmish`,`seam`,`battle`,`stress`,`meadow`,`meadowRun`,`seamBattle`];function Sw(e,t){let[n,...r]=e.split(`-`),i=r.includes(`more`)?47:40,a=r.find(e=>/^t\d+$/.test(e)),o=a?Number(a.slice(1)):-1,s=(e,n,r=!1,a=!1,s=t)=>({scenario:e,zoom:n,dusk:r,hud:a,units:s,rest:i,ticks:o});switch(n){case`command`:return s(`seam`,`command`);case`tactical`:return s(`seam`,`tactical`);case`macro`:return s(`seam`,`macro`);case`dusk_tactical`:return s(`seam`,`tactical`,!0);case`dusk_command`:return s(`seam`,`command`,!0);case`battle_tactical`:return s(`battle`,`tactical`);case`battle_command`:return s(`battle`,`command`);case`battle_macro`:return s(`battle`,`macro`);case`dusk_battle`:case`dusk_battle_tactical`:return s(`battle`,`tactical`,!0);case`meadow_squad`:return s(`meadow`,`tactical`);case`meadow_sprint`:return s(`meadowRun`,`tactical`);case`meadow_macro`:return s(`meadowRun`,`macro`);case`dusk_meadow`:return s(`meadow`,`tactical`,!0);case`seam_battle`:return s(`seamBattle`,`tactical`);case`seam_battle_command`:return s(`seamBattle`,`command`);case`dusk_seam_battle`:return s(`seamBattle`,`tactical`,!0);case`hud_seam_battle`:return s(`seamBattle`,`tactical`,!1,!0);case`stress`:return s(`stress`,`command`,!1,!1,250);case`stress_tactical`:return s(`stress`,`tactical`,!1,!1,250);case`hud_tactical`:return s(`seam`,`tactical`,!1,!0);case`hud_command`:return s(`seam`,`command`,!1,!0);case`hud_battle`:return s(`battle`,`tactical`,!1,!0);case`skirmish`:return s(`skirmish`,`tactical`);default:return null}}var Cw=Math.SQRT1_2,ww=[.936,.351],Tw=e=>Math.max(1,Math.min(e,Math.ceil(Math.sqrt(e*2.2))));function Ew(e,t,n,r){let i=e.world,a=i.starts[0],o=br(i);o.addSource(a.x,a.z,a.team,34);for(let e=0;e<r;e++)o.step();let s={team:0,amount:0},c=2;for(;c<40&&!(o.sample(a.x+t*c,a.z+n*c,s).amount<.5);c+=.25);return c}function eT(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=r.starts[1],o=Math.hypot(i.x,i.z)||1,s=Math.hypot(a.x,a.z)||1,c=-i.x/o,l=-i.z/o,u=-a.x/s,d=-a.z/s,f=e.spawnSquad(0,n,i.x+c*12,i.z+l*12,c,l,Tw(n)),p=e.spawnSquad(1,n,a.x+u*12,a.z+d*12,u,d,Tw(n)),m=t.enemyAdvance?[{tick:1200,run:e=>e.issue({type:q.AttackMove,units:p,x:i.x+c*10,z:i.z+l*10})}]:[];return{focusX:i.x+c*12,focusZ:i.z+l*12,yaw:0,ticks:0,follow:-1,heroSlot:e.sim.slotOf(f[0]??-1),volley:!1,script:m}}function tT(e,t){let n=Math.max(2,t.units>>1),r=e.world,i=r.starts[0],a=[[Cw,-Cw],[.26,-.966],[.966,-.26],[Cw,Cw],[0,1],[1,0]],o=a[0][0],s=a[0][1],c=0;for(let t of a){let n=Ew(e,t[0],t[1],590),r=i.x+t[0]*n,a=i.z+t[1]*n;if(e.open.blockedIn(r,a,13)===0&&e.open.relief(r,a,13)<1.2){o=t[0],s=t[1],c=n;break}c===0&&(o=t[0],s=t[1],c=n)}for(let t=0;t<440;t++)e.conversion.step();let l=i.x+o*c,u=i.z+s*c,d=s,f=-o,p=n>>1,m=n-p,h=e.spawnSquad(0,p,l-o*6,u-s*6,o,s,Tw(p),1.6);e.issue({type:q.Move,units:h,x:l+o*.4,z:u+s*.4}),e.selectIds(h);let g=-13.5,_=4.4,v=e.spawnSquad(0,m,l+d*g-o*_,u+f*g-s*_,d,f,2,1.5);e.issue({type:q.Move,units:v,x:l+d*24-o*_,z:u+f*24-s*_});let y=r.starts[1],b=Math.hypot(y.x,y.z)||1;e.spawnSquad(1,Math.max(1,t.units-n),y.x-y.x/b*12,y.z-y.z/b*12,-y.x/b,-y.z/b,Tw(t.units-n));let x=h[Math.min(h.length-1,Tw(p)>>1)]??-1;return{focusX:l,focusZ:u,yaw:0,ticks:150,follow:-1,heroSlot:e.sim.slotOf(x),volley:!1,script:[]}}function nT(e,t,n,r,i,a,o){let s=iT(e.world),c=Math.atan2(t[0],t[1]),l=Math.ceil(a/2),u=1/0;for(let t=-l;t<=l;t++)for(let a=-l;a<=l;a++){let l=a*2,d=t*2,f=Math.sqrt(l*l+d*d)*.02;if(f>=u||e.open.blockedIn(l,d,n,r)>0||e.open.relief(l,d,n,r)>i)continue;let p=f+aT(s,l,d,0,-(r+22),-2,n*.7)*3+aT(s,l,d,c,-n*.6,n*.6+26,r+5);p<u&&(u=p,o[0]=l,o[1]=d)}return u<1/0}function rT(e,t,n){let r=Math.max(1,t.units>>1),i=[0,0],a=n?Math.ceil(Math.sqrt(r*1.4)):Tw(r),o=Math.ceil(r/a)*1.5,s=a*1.5,c=n?13:22,l=c+o+3,u=s*.5+4;nT(e,t.sun??ww,l,u,2,128,i)||e.open.find(0,0,l,u,2,120,i)||e.open.find(0,0,l,u,6,150,i)||e.open.find(0,0,l*.7,u*.7,8,170,i)||(i[0]=0,i[1]=0);let d=i[0],f=i[1],p=c+o*.5,m=e.spawnSquad(0,r,d+p,f,-1,0,a),h=e.spawnSquad(1,r,d-p,f,1,0,a);return n?(e.issue({type:q.Move,units:m,x:d-p,z:f}),e.issue({type:q.Move,units:h,x:d+p,z:f})):(e.issue({type:q.AttackMove,units:m,x:d-4,z:f}),e.issue({type:q.AttackMove,units:h,x:d+4,z:f}),e.selectIds(m)),{focusX:d,focusZ:f,yaw:0,ticks:n?Math.round((c+o*.5)/5.6*60):440,follow:n?-1:2,heroSlot:e.sim.slotOf(m[a>>1]??-1),volley:!n,script:[]}}function iT(e){let t=e.vegetation,n=[];for(let e=0;e<t.count;e++)(t.species[e]===vn.Pine||t.species[e]===vn.Maple)&&n.push(t.positions[e*3],t.positions[e*3+2]);return n}function aT(e,t,n,r,i,a,o){let s=Math.sin(r),c=Math.cos(r),l=0;for(let r=0;r<e.length;r+=2){let u=e[r]-t,d=e[r+1]-n,f=u*s+d*c,p=-u*c+d*s;f>i&&f<a&&Math.abs(p)<o&&l++}return l}function oT(e,t,n){let r=e.size*.5,i=iT(e),a=e.starts[0],o=e.starts[1],s={density:0,height:0,tint:[0,0,0],flowers:0,flowerColor:[0,0,0],clover:0},c=-1/0;for(let l=-r+30;l<=r-30;l+=3)for(let u=-r+30;u<=r-30;u+=3){let r=Math.hypot(u-a.x,l-a.z);if(r<52||r>190||Math.hypot(u-o.x,l-o.z)<80||t.blockedIn(u,l,7,5)>0||t.blockedIn(u-7,l-1,14,6)>3||t.relief(u-5,l,14,8)>2.6)continue;let d=0,f=0,p=0,m=!1;for(let t=-2;t<=2&&!m;t++)for(let n=-5;n<=2;n++){if(er(e,u+n*3,l+t*2.5,s),s.density<.6){m=!0;break}d+=s.height,f+=s.flowers,p++}if(m)continue;let h=aT(i,u-4,l,0,6,26,24),g=aT(i,u-4,l,0,-30,-1,18),_=1.6*(d/p-wn.heightShort)/(wn.heightLong-wn.heightShort)+.8*f/p+.3*Math.min(h,4)-2*g;_>c&&(c=_,n[0]=u,n[1]=l)}return c>-1/0}function sT(e,t,n){let r=Math.max(1,t.units>>1),i=e.world,a=[0,0];!oT(i,e.open,a)&&!e.open.find(-40,-40,17,9,3,120,a)&&(a[0]=-40,a[1]=-40);let o=a[0],s=a[1],c=Math.hypot(.42,.9),l=-.42/c,u=-.9/c,d=Tw(r),f=e.spawnSquad(0,r,o-l*5,s-u*5,l,u,d,1.7);e.issue({type:q.Move,units:f,x:o,z:s}),e.selectIds(f);let p=i.starts[1],m=Math.hypot(p.x,p.z)||1;e.spawnSquad(1,Math.max(1,t.units-r),p.x-p.x/m*12,p.z-p.z/m*12,-p.x/m,-p.z/m,Tw(t.units-r));let h=n?[{tick:170,run:e=>e.issue({type:q.Move,units:f,x:o-30,z:s-4})}]:[],g=f[Math.min(f.length-1,d>>1)]??-1;return{focusX:o,focusZ:s,yaw:0,ticks:n?266:170,follow:n?0:-1,heroSlot:e.sim.slotOf(g),volley:!1,script:h}}function cT(e,t,n){return-t*n[0]+e*n[1]>=0?Math.atan2(-t,e):Math.atan2(t,-e)}function lT(e,t){let n=Math.max(1,t.units>>1),r=e.world,i=r.starts[0],a=iT(r),o=t.sun??ww,s=0,c=1,l=0,u=1/0;for(let t=0;t<36&&u>0;t++){let n=(t+1>>1)*(t&1?-1:1)*(Math.PI/18)+Math.PI/2,d=Math.cos(n),f=Math.sin(n),p=Ew(e,d,f,785),m=i.x+d*(p-2.5),h=i.z+f*(p-2.5),g=i.x+d*(p+30),_=i.z+f*(p+30);if(e.open.blockedIn(g,_,6)>2||e.open.blockedIn(i.x+d*(p-6),i.z+f*(p-6),6)>0||ld(r.walk,r.size,g,_,m,h,71.5)>56.875)continue;let v=i.x+d*(p+3),y=i.z+f*(p+3),b=2*(e.open.relief(i.x+d*(p+8),i.z+f*(p+8),14)>3.5)+3*aT(a,v,y,cT(d,f,o),-30,-1,22)+t*.01;b<u&&(u=b,s=d,c=f,l=p)}l===0&&(l=Ew(e,s,c,785));for(let t=0;t<440;t++)e.conversion.step();let d=Tw(n),f=e=>[i.x+s*e,i.z+c*e],[p,m]=f(l-8),[h,g]=f(l-2.5),[_,v]=f(l+30),y=e.spawnSquad(0,n,p,m,s,c,d),b=e.spawnSquad(1,n,_,v,-s,-c,d);e.issue({type:q.AttackMove,units:y,x:h,z:g}),e.issue({type:q.AttackMove,units:b,x:h,z:g}),e.selectIds(y);let[x,S]=f(l+3);return{focusX:x,focusZ:S,yaw:cT(s,c,o),ticks:345,follow:-1,heroSlot:e.sim.slotOf(y[d>>1]??-1),volley:!0,script:[]}}function uT(e,t,n,r=1){switch(e.reset(r),t){case`seam`:return tT(e,n);case`battle`:return rT(e,n,!1);case`stress`:return rT(e,n,!0);case`meadow`:return sT(e,n,!1);case`meadowRun`:return sT(e,n,!0);case`seamBattle`:return lT(e,n);default:return eT(e,n)}}function dT(e,t,n){let r=e.view,i=r.slotEnd,a=0,o=0,s=0;for(let n=0;n<i;n++)e.vis[n]!==fd.Alive||t<2&&r.team[n]!==t||(o+=r.x[n],s+=r.z[n],a++);return a!==0&&(n[0]=o/a,n[1]=0,n[2]=s/a,!0)}async function fT(e){let{canvas:t,game:n,cam:r,controls:i,hud:a}=e,o=i.input,s={},c=[],l=(e,t,n)=>{s[e]=n===void 0?t:{ok:t,detail:n},t||c.push(e)},u=()=>t.getBoundingClientRect(),d=e=>u().left+e/t.width*u().width,f=e=>u().top+e/t.height*u().height,p=(e,n,r,i=0,a={})=>{(e===`pointerdown`?t:window).dispatchEvent(new PointerEvent(e,{clientX:d(n),clientY:f(r),button:i,buttons:e===`pointerup`?0:i===2?2:1,pointerId:77,pointerType:`mouse`,bubbles:!0,cancelable:!0,shiftKey:!!a.shift,ctrlKey:!!a.ctrl}))},m=(e,t={})=>{window.dispatchEvent(new KeyboardEvent(`keydown`,{code:e,bubbles:!0,cancelable:!0,ctrlKey:!!t.ctrl,shiftKey:!!t.shift})),window.dispatchEvent(new KeyboardEvent(`keyup`,{code:e,bubbles:!0,cancelable:!0}))},h=async(t=1)=>{for(let n=0;n<t;n++)e.tick();e.render(.5),await e.nextFrame()},g=new Float32Array(3),_=new Float32Array(3),v=(e,n,i)=>(_[0]=e,_[1]=n,_[2]=i,r.project(_,t.width,t.height,g),[g[0],g[1]]);await h(2);let y=n.view,b=[];for(let e=0;e<y.slotEnd;e++)n.vis[e]===fd.Alive&&y.team[e]===0&&n.selected[e]&&b.push(e);n.clearSelection(),l(`standingUnitsFound`,b.length>=2,b.length);let x=1/0,S=1/0,C=-1/0,w=-1/0;for(let e of b){let[t,r]=v(n.rx[e],n.ry[e],n.rz[e]),[,i]=v(n.rx[e],n.ry[e]+_x,n.rz[e]);x=Math.min(x,t),C=Math.max(C,t),S=Math.min(S,i),w=Math.max(w,r)}p(`pointerdown`,x-30,S-20),p(`pointermove`,(x+C)/2,(S+w)/2),l(`dragBoxActiveWhileDragging`,o.box.active),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20),l(`boxSelectsSquad`,n.selectedCount>=b.length,{selected:n.selectedCount,standing:b.length}),l(`dragBoxClearedOnRelease`,!o.box.active),e.render(.5),l(`ringsOnNextFrame`,e.hud.state.selection.count===n.selectedCount&&e.view.fx.decals.count===n.selectedCount,{rings:e.view.fx.decals.count,hudSelection:e.hud.state.selection.count}),await e.nextFrame();let T=b[0],E=b[b.length-1],[D,O]=v(n.rx[T],n.ry[T]+1,n.rz[T]);p(`pointerdown`,D,O),p(`pointerup`,D,O),l(`clickSelectsOne`,n.selectedCount===1&&n.selected[T]===1,n.selectedCount);let[k,A]=v(n.rx[E],n.ry[E]+1,n.rz[E]);p(`pointerdown`,k,A,0,{shift:!0}),p(`pointerup`,k,A,0,{shift:!0}),l(`shiftClickAdds`,n.selectedCount===2&&n.selected[E]===1,n.selectedCount),await h(1),p(`pointerdown`,x-30,S-20),p(`pointermove`,C+30,w+20),p(`pointerup`,C+30,w+20);let j=n.selectedCount;m(`Digit1`,{ctrl:!0}),l(`groupAssigned`,n.groupCount[1]===j,n.groupCount[1]),p(`pointerdown`,40,t.height*.45),p(`pointerup`,40,t.height*.45),l(`clickOnGroundDeselects`,n.selectedCount===0,n.selectedCount),m(`Digit1`),l(`groupRecalled`,n.selectedCount===j,n.selectedCount),await h(1);let M=0,N=0;for(let e of b)M+=y.x[e],N+=y.z[e];M/=b.length,N/=b.length;let[P,F]=[t.width*.5,t.height*.3],I=new Float32Array(3);r.pickGround(P,F,t.width,t.height,I,n.hf);let L=n.pendingCommands,R=n.markers.count;p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2),l(`orderQueuedInsideEvent`,n.pendingCommands===L+1,n.pendingCommands),l(`markerPlacedInsideEvent`,n.markers.count===R+1,n.markers.count),e.tick();let z=0;for(let e of b)y.order[e]===q.Move&&z++;l(`orderObeyedOnNextTick`,z===b.length,{moving:z,of:b.length}),l(`destinationMatchesClick`,Math.hypot(y.destX[b[0]]-I[0],y.destZ[b[0]]-I[2])<6,{dest:[y.destX[b[0]],y.destZ[b[0]]],click:[I[0],I[2]]});let B=Math.hypot(M-I[0],N-I[2]);await h(1);for(let e=0;e<6;e++)await h(10);let V=0,ee=0;for(let e of b)V+=y.x[e],ee+=y.z[e];let te=Math.hypot(V/b.length-I[0],ee/b.length-I[2]);l(`unitsTravelTowardsClick`,te<B-3,{before:+B.toFixed(2),after:+te.toFixed(2)}),m(`KeyA`),l(`attackMoveArmed`,o.armed===`attackMove`),e.render(.5),l(`cursorShowsAttack`,e.hud.state.cursor.mode===`attack`||e.hud.state.armed===`attackMove`),p(`pointerdown`,t.width*.42,t.height*.36),p(`pointerup`,t.width*.42,t.height*.36),l(`armedClickDoesNotStartBox`,!o.box.active&&o.armed===null),e.tick();let ne=0;for(let e of b)y.order[e]===q.AttackMove&&ne++;l(`attackMoveObeyed`,ne===b.length,ne),l(`selectionKeptAfterOrder`,n.selectedCount===j,n.selectedCount),m(`KeyS`),e.tick();let re=0;for(let e of b)(y.order[e]===q.None||y.order[e]===q.Stop)&&re++;l(`stopObeyed`,re===b.length,re),m(`KeyH`),e.tick();let H=0;for(let e of b)y.order[e]===q.Hold&&H++;l(`holdObeyed`,H===b.length,H),await h(1);let U=a.hud.layout,W=U.buttons[1],ie=n.pendingCommands;p(`pointerdown`,W.x+W.w/2,W.y+W.h/2),l(`cardPressStartsNoBox`,!o.box.active),p(`pointerup`,W.x+W.w/2,W.y+W.h/2),l(`cardButtonIssuesItsOrder`,n.pendingCommands===ie+1,n.pendingCommands-ie),l(`cardClickKeepsSelection`,n.selectedCount===j,n.selectedCount),e.tick();let ae=U.buttons[3];p(`pointerdown`,ae.x+ae.w/2,ae.y+ae.h/2),p(`pointerup`,ae.x+ae.w/2,ae.y+ae.h/2),l(`cardAttackArmsLikeHotkey`,o.armed===`attackMove`&&n.pendingCommands===0,{armed:o.armed,pending:n.pendingCommands}),m(`Escape`);let G=U.map,oe=new Float32Array(2),se=G.x+G.w*.42,ce=G.y+G.h*.6;rC(U,n.world.size,!0,!0,se,ce,oe);let le=[r.goalX,r.goalZ];p(`pointerdown`,se,ce),p(`pointerup`,se,ce),l(`minimapClickMovesCamera`,Math.hypot(r.goalX-oe[0],r.goalZ-oe[1])<.5,{goal:[r.goalX,r.goalZ],expected:[oe[0],oe[1]]}),l(`minimapClickLeavesBattlefieldAlone`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0),r.lookAt(le[0],le[1],!0),r.update(0,n.hf);let ue=rC(U,n.world.size,!0,!0,G.x+G.w*.3,G.y+G.h*.5,new Float32Array(2)),de=rC(U,n.world.size,!0,!0,G.x+G.w*.7,G.y+G.h*.5,new Float32Array(2)),fe=rC(U,n.world.size,!0,!0,G.x+G.w*.5,G.y+G.h*.3,new Float32Array(2)),pe=rC(U,n.world.size,!0,!0,G.x+G.w*.5,G.y+G.h*.7,new Float32Array(2)),me=Math.cos(r.yaw),he=Math.sin(r.yaw),ge=e=>-e[0]*me+e[1]*he,_e=e=>e[0]*he+e[1]*me;l(`minimapOrientationMatchesCamera`,ge(de)>ge(ue)&&_e(fe)>_e(pe),{rightDelta:ge(de)-ge(ue),upDelta:_e(fe)-_e(pe)}),p(`pointerdown`,se,ce,2),p(`pointerup`,se,ce,2),l(`minimapRightClickOrders`,n.pendingCommands===1,n.pendingCommands),e.tick(),l(`minimapOrderDestination`,Math.hypot(y.destX[b[0]]-oe[0],y.destZ[b[0]]-oe[1])<8,{dest:[y.destX[b[0]],y.destZ[b[0]]],expected:[oe[0],oe[1]]}),m(`KeyS`),e.tick();let ve=()=>{let e=1/0,t=1/0,r=-1/0,i=-1/0;for(let a of b){if(n.vis[a]!==fd.Alive)continue;let[o,s]=v(n.rx[a],n.ry[a],n.rz[a]),[,c]=v(n.rx[a],n.ry[a]+_x,n.rz[a]);e=Math.min(e,o),r=Math.max(r,o),t=Math.min(t,c),i=Math.max(i,s)}return[e,t,r,i]},ye=e=>[e.x+e.w/2,e.y+e.h/2],be=async(t,i,a)=>{await h(1),n.clearSelection();let[s,c,u]=ve(),d=[r.goalX,r.goalZ],f=n.pendingCommands,m=o.armed,g=i>(s+u)/2?s-30:u+30;p(`pointerdown`,g,c-20),p(`pointermove`,(g+i)/2,(c+a)/2),p(`pointermove`,i,a);let _=o.box.active;e.render(.5);let v=e.hud.state.dragBox.active;p(`pointerup`,i,a),l(t,_&&v&&!o.box.active&&n.selectedCount>0&&n.pendingCommands===f&&o.armed===m&&r.goalX===d[0]&&r.goalZ===d[1],{dragging:_,hudSawBox:v,boxEnded:!o.box.active,selected:n.selectedCount,newCommands:n.pendingCommands-f,cameraMoved:r.goalX!==d[0]||r.goalZ!==d[1]}),await e.nextFrame()};await be(`boxReleasedOverCommandCard`,...ye(U.buttons[1])),await be(`boxReleasedOverMinimap`,...ye(U.map)),m(`Digit1`),e.render(.5),await be(`boxReleasedOverSelectionPanel`,...ye(U.selection)),m(`Digit1`),e.render(.5),await e.nextFrame();let xe=n.pendingCommands;p(`pointermove`,U.tile0.x+U.tile0.w/2,U.tile0.y+U.tile0.h/2),p(`pointerdown`,U.tile0.x+U.tile0.w/2,U.tile0.y+U.tile0.h/2),p(`pointerup`,U.tile0.x+U.tile0.w/2,U.tile0.y+U.tile0.h/2),l(`tileClickSelectsThatUnit`,n.selectedCount===1&&!o.box.active&&n.pendingCommands===xe,n.selectedCount),e.render(.5),await e.nextFrame();let Se=-1;for(let e=U.group0.x;e<U.group0.x+U.groupStep*10&&Se<0;e+=4)a.hud.hitTest(e,U.group0.y+U.group0.h/2)===`groups`&&(Se=e+6);p(`pointermove`,Se,U.group0.y+U.group0.h/2),p(`pointerdown`,Se,U.group0.y+U.group0.h/2),p(`pointerup`,Se,U.group0.y+U.group0.h/2),l(`groupTabRecallsGroup`,Se>=0&&n.selectedCount===j&&!o.box.active,{tabX:Se,selected:n.selectedCount}),m(`KeyS`),e.tick(),await h(2);let Ce=n.idleCount(0);n.clearSelection(),p(`pointermove`,...ye(U.idle)),p(`pointerdown`,...ye(U.idle)),p(`pointerup`,...ye(U.idle)),l(`idleChipSelectsIdle`,Ce>0&&n.selectedCount===Ce&&!o.box.active,{idle:Ce,selected:n.selectedCount}),m(`Digit1`);let we=[G.x+G.w*.4,G.y+G.h*.55],Te=[G.x+G.w*.55,G.y+G.h*.45],Ee=rC(U,n.world.size,!0,!0,Te[0],Te[1],new Float32Array(2)),et=[r.goalX,r.goalZ];p(`pointerdown`,we[0],we[1]),p(`pointermove`,(we[0]+Te[0])/2,(we[1]+Te[1])/2),p(`pointermove`,Te[0],Te[1]);let tt=o.box.active;l(`minimapDragPansCamera`,Math.hypot(r.goalX-Ee[0],r.goalZ-Ee[1])<.5&&!tt,{goal:[r.goalX,r.goalZ],expected:[Ee[0],Ee[1]]}),p(`pointermove`,t.width*.5,t.height*.4),p(`pointerup`,t.width*.5,t.height*.4),l(`minimapDragNeverBoxSelects`,!o.box.active&&n.selectedCount===j&&n.pendingCommands===0,{selected:n.selectedCount,pending:n.pendingCommands}),r.lookAt(et[0],et[1],!0),r.update(0,n.hf),await h(1),m(`Digit1`),p(`pointerdown`,P,F,2),p(`pointerup`,P,F,2);for(let e=0;e<20;e++)await h(1);return s.failed=c,s.passed=c.length===0,s}var pT=n,mT=new URLSearchParams(location.search),hT=(e,t)=>mT.has(e)&&Number.isFinite(Number(mT.get(e)))?Number(mT.get(e)):t,gT=()=>new Promise(e=>requestAnimationFrame(e));function _T(e,t){let n=()=>({world:Promise.resolve(Cn(e)),material:Promise.resolve(null)});if(mT.get(`worker`)===`0`||typeof Worker>`u`)return n();let r;try{r=new Worker(new URL(new URL(`worldWorker-GLB8AN-E.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return n()}let i,a,o=!1,s=new Promise(e=>{i=e}),c=new Promise(e=>{a=e});return r.onmessage=e=>{let t=e.data;t.world&&(o=!0,i(t.world)),t.material!==void 0&&(r.terminate(),a(t.material))},r.onerror=()=>{try{r.terminate()}catch{}o||i(Cn(e)),a(null)},r.postMessage({seed:e,material:t}),{world:s,material:c}}function vT(e){let t=[],n=[],r=!0,i=performance.now(),a=e(),o=0,s=``,c=()=>{let n=performance.now(),c=n-i;i=n,c>o&&(o=c,s=a),c>50&&t.push({stage:a,ms:Math.round(c)}),a=e(),r&&l.port2.postMessage(0)},l=new MessageChannel;l.port1.onmessage=c,l.port2.postMessage(0);let u=performance.now(),d=e(),f=0,p=``,m=()=>{let t=performance.now(),i=t-u;u=t,i>f&&(f=i,p=d),i>50&&n.push({stage:d,ms:Math.round(i)}),d=e(),r&&requestAnimationFrame(m)};return requestAnimationFrame(m),{stop:()=>(r=!1,l.port1.onmessage=null,{longestMainThreadBlockMs:Math.round(o),longestMainThreadBlockStage:s,mainThreadBlocksOver50Ms:t,longestFrameGapMs:Math.round(f),longestFrameGapStage:p,frameGapsOver50Ms:n})}}async function yT(e){let t=_u({map:{size:e.size,cellSize:e.walk.cell,walkable:e.walk.data},seed:99,maxUnits:128}),n=e.starts[0],r=e.starts[1],i=[],a=[];for(let e=0;e<24;e++){let o=e%6*1.5-4,s=Math.floor(e/6)*1.5+8,c=t.spawn(_c.Rush,0,n.x+o,n.z+s),l=t.spawn(_c.Rush,1,r.x-o,r.z-s);c>=0&&i.push(c),l>=0&&a.push(l)}t.step([{type:q.AttackMove,units:i,x:r.x,z:r.z},{type:q.Move,units:a,x:n.x,z:n.z}]);for(let e=0;e<4;e++){for(let e=0;e<90;e++)t.step();await gT()}}var bT=function(e=document.body){let t=document.createElement(`style`);t.textContent=bw,document.head.appendChild(t);let n=document.createElement(`div`);n.className=`sb-load`;let r=document.createElement(`div`);r.className=`sb-stack`;let i=document.createElement(`canvas`),a=1240;i.width=a,i.height=420;let o=document.createElement(`div`);o.className=`sb-track`;let s=document.createElement(`div`);s.className=`sb-fill`;let c=document.createElement(`div`);c.className=`sb-sheen`,o.append(s,c),r.append(i,o),n.append(r),e.appendChild(n);let l=i.getContext(`2d`),u=(e,t)=>{l.clearRect(0,0,a,420),nS(l,C7,a/2-78,6,156),_5(l,u7,`SUNBREAK`,a/2,286,{size:92,fill:Q.ivory,tracking:150,align:`center`}),_5(l,p7,e,a/2,366,{size:22,fill:t,tracking:260,align:`center`})};return u(``,Q.muted),{stage(e,t){s.style.transform=`scaleX(${Math.min(1,Math.max(0,e)).toFixed(3)})`,u(t,Q.muted)},done(){n.classList.add(`sb-done`),setTimeout(()=>{n.remove(),t.remove()},520)},fail(e){n.classList.add(`sb-fail`),u(e.toUpperCase().slice(0,64),Q.danger)}}}();(async function(e){let t=document.getElementById(`game`),r=document.getElementById(`hud`),i=()=>[Math.max(1,Math.round(innerWidth*devicePixelRatio)),Math.max(1,Math.round(innerHeight*devicePixelRatio))];[t.width,t.height]=i();let a=``,o=(t,n)=>{a=n,e.stage(t,n)};if(o(.06,`SURVEYING THE VALLEY`),await gT(),mT.get(`loading`)===`hold`){e.stage(.42,`SURVEYING THE VALLEY`),window.__ready=!0;return}let s=performance.now(),c=vT(()=>a),l=_T(hT(`seed`,7),mT.get(`prep`)!==`main`),[u,d]=await Promise.all([ct(t),w8()]);o(.2,`SURVEYING THE VALLEY`);let f=await l.world,p=performance.now()-s;o(.42,`MUSTERING`),await gT();let m=new md(f,512);await yT(f),o(.56,`GROWING THE MEADOW`),await gT(),await gT();let h=mT.get(`veg`)===`0`?null:vo(u,f,m.conversion);h&&u.addHooks(h.hooks),o(.78,`LAYING GROUND`),await gT();let g=await l.material,_=performance.now()-s;await gT();let v=performance.now(),y=yr(f,m.conversion,g?{data:g}:{}),b=0;u.setTerrain(f.height,{wgsl:e=>y.wgsl(e),createBindGroupLayout:e=>y.createBindGroupLayout(e),createBindGroup:(e,t)=>{let n=performance.now(),r=y.createBindGroup(e,t);return b=performance.now()-n,r}}),m.onConversion=e=>{y.setConversion(e),h?.setConversion(e)};let x=performance.now()-v;o(.9,`RAISING BANNERS`),await gT();let S=new Eu;S.bound=f.size*.5-12;let C=new Sx(u,m,S,d),w=new r5(t,S,m),T=new yw(f),E={active:!1},D=new cw(r,t,m,S,C,w,T,{dev:mT.get(`dev`)===`1`}),O=mT.get(`hud`)!==`0`;D.visible=O,C.groundMarkers=!O;let k=()=>{let[e,n]=i();(t.width!==e||t.height!==n)&&u.resize(e,n),D.resize(e,n),S.aspect=e/n};addEventListener(`resize`,k),k(),D.prewarm(),await gT();let A=mT.get(`preset`)===`dusk`?tt.dusk:tt.goldenHour,j,M=0,N=new dx,P=new Float32Array(3),F={frameMs:0,cpuMs:0,gpuMs:0},I={ticks:0,shots:0,maxPerTick:0},L={time:0,dt:0,camera:C.camera,lighting:A,flatteners:C.flatteners,flattenerCount:0,wetness:0};function R(e){A=e?tt.dusk:tt.goldenHour,y.params.wetness=e?1:.3,y.params.glow=e?1.2:1,C.setExposure(A.exposure)}R(mT.get(`preset`)===`dusk`);function z(e,t){let n=tt.goldenHour.sunDirection,r=Math.hypot(n[0],n[2])||1;j=uT(m,e,{units:Math.max(2,Math.min(250,t)),enemyAdvance:mT.get(`enemy`)!==`hold`,sun:[n[0]/r,n[2]/r]}),M=0,I.ticks=0,I.shots=0,I.maxPerTick=0,N.reset(),C.restart(),D.restart()}function B(e,t){if(S.goalYaw=t.yaw,S.lookAt(t.focusX,t.focusZ),t.follow>=0&&dT(m,t.follow,P)&&S.lookAt(P[0],P[2]),e===`macro`&&t.heroSlot>=0&&m.vis[t.heroSlot]===fd.Alive){let e=m.view,n=t.heroSlot;S.lookAt(e.x[n],e.z[n]),S.goalYaw=Math.atan2(e.dirX[n],e.dirZ[n])+Math.PI+.62}S.setPreset(e),S.snap(),S.update(10,f.height),S.update(0,f.height)}function V(){for(;M<j.script.length&&j.script[M].tick<=m.sim.tick;)j.script[M++].run(m);m.step();let e=m.shotsThisTick;e>0&&(I.ticks++,I.shots+=e,e>I.maxPerTick&&(I.maxPerTick=e))}function ee(e,t){h&&(L.time=t,L.dt=e,L.lighting=A,L.flattenerCount=C.flattenerCount,L.wetness=y.params.wetness,C.syncCamera(),h.update(L))}function te(e,r,i){let a=t.width,o=t.height,s=Math.max(0,function(e,t){return(e-1+t)*n}(m.sim.tick,r));m.renderT=s,S.update(e,f.height),w.hover(E.active||D.overInterface()),C.update(e,r,s,a,o);let c=y.params;c.pixelAngle=2*Math.tan(S.fovY*.5)/o;let l=c.eye??=[0,0,0];l[0]=S.eye[0],l[1]=S.eye[1],l[2]=S.eye[2],y.update(u.device),ee(e,s),C.draw(A,s,i),D.frame(e,F.frameMs,F.gpuMs)}let ne={width:t.width,height:t.height,unitModel:d.source,unitParts:d.parts.map(e=>e.name),bones:C.units.boneCount,load:{worldMs:+p.toFixed(0),materialDataReadyMs:+_.toFixed(0),materialDataOn:g?`worker`:`main thread`,terrainMaterialMs:+x.toFixed(0),terrainTextureUploadMs:+b.toFixed(0),detailTexturesMs:+y.detailMs.toFixed(0),vegetationBuildMs:h?+h.stats.buildMs.toFixed(0):0},shots:{}};window.__metrics=ne;let re=0,H=!0;window.__shot=async e=>{let n=++re;if(H=!1,E.active=!0,e.split(`-`)[0]===`input`){for(z(`seam`,hT(`units`,48)),R(!1),D.visible=!0,C.groundMarkers=!1,B(`tactical`,j);m.sim.tick<j.ticks;)V(),m.renderT=m.sim.tick*pT,C.update(pT,1,m.renderT,t.width,t.height);D.restart(),ne.input=await fT({canvas:t,hudCanvas:r,game:m,cam:S,controls:w,hud:D,view:C,tick:V,render:e=>te(pT,e,!1),nextFrame:gT});return}let i=Sw(e,hT(`units`,48));if(!i)throw Error(`unknown shot "${e}"`);z(i.scenario,i.units),i.ticks>=0&&(j.ticks=i.ticks,j.volley=!1),R(i.dusk),D.visible=i.hud,C.groundMarkers=!i.hud,B(i.zoom,j);let a=t.width,o=t.height;for(;m.sim.tick<Math.max(0,j.ticks-72);)V(),m.renderT=m.sim.tick*pT,C.update(pT,1,m.renderT,a,o);i.hud&&D.restart();let s={},c=0,l=u.stats.gpuSerial,d=0,f=0,p=0,g=0,_=0,v=0,b=0,x=0,T=0,O=0;for(let e=0;e<72||j.volley&&e<222&&m.tracers.inFlight<4;e++){if(n!==re)return;let t=performance.now();V(),j.follow>=0&&i.zoom!==`macro`&&dT(m,j.follow,P)?(S.lookAt(P[0],P[2]),S.snap()):i.zoom===`macro`&&B(`macro`,j),te(pT,.5,e===0);let r=performance.now();if(T=await gT(),e===12&&(O=T),e<12)l=u.stats.gpuSerial;else if(x++,d+=r-t,f+=m.simMs,p+=C.animMs,g+=u.stats.cpuMs,_+=h?h.stats.cpuMs:0,m.simMs>v&&(v=m.simMs),r-t>b&&(b=r-t),u.stats.gpuSerial!==l){l=u.stats.gpuSerial,c++;for(let e in u.stats.gpuMs)s[e]=(s[e]??0)+u.stats.gpuMs[e]}}let k=_/Math.max(1,x),M={},N=0;for(let e in s)M[e]=+(s[e]/c).toFixed(3),N+=s[e]/c;ne.shots[e]={rafIntervalMs:+((T-O)/Math.max(1,x-1)).toFixed(3),cpuFrameMs:+(d/x).toFixed(3),cpuFrameMaxMs:+b.toFixed(3),simTickMs:+(f/x).toFixed(3),simTickMaxMs:+v.toFixed(3),animMs:+(p/x).toFixed(3),renderCpuMs:+(g/x).toFixed(3),hudMs:D.visible?+D.hud.stats.cpuMs.toFixed(3):0,gpuPassMs:M,gpuTotalMs:+N.toFixed(3),gpuSamples:c,units:m.view.unitCount,drawn:C.drawn,posed:C.posed,alive:[m.aliveOf(0),m.aliveOf(1)],drawCalls:u.stats.drawCalls,triangles:u.stats.triangles,visibleInstances:u.stats.visibleInstances,tick:m.sim.tick,simHash:m.sim.hash(),poseHash:C.poseHash(),fire:{ticksWithShots:I.ticks,shots:I.shots,maxShotsInOneTick:I.maxPerTick,tracersInFlight:m.tracers.inFlight},grassFlatteners:C.flattenerCount,vegetation:h?{cpuMs:+k.toFixed(3),grassComputeGpuMs:+h.stats.grassComputeMs.toFixed(3),grassCandidates:h.stats.grassCandidates,staticVisible:h.stats.staticVisible,staticTriangles:h.stats.staticTriangles,staticDrawCalls:h.stats.staticDrawCalls}:null};for(let e=0;e<i.rest;e++){if(n!==re)return;C.hold(),y.update(u.device),ee(0,m.renderT),C.draw(A,m.renderT,!1),await gT()}await u.device.queue.onSubmittedWorkDone(),await gT()};let U=mT.get(`scenario`),W=U&&xw.includes(U)?U:`skirmish`;z(W,hT(`units`,W===`stress`?250:48)),B(W===`stress`?`command`:`tactical`,j);for(let e=0;e<6;e++)te(pT,0,e===0),await gT();await u.device.queue.onSubmittedWorkDone(),Object.assign(ne.load,c.stop(),{totalMs:Math.round(performance.now()-s),hudSlowestFrameMs:+D.hud.stats.maxMs.toFixed(2)}),e.stage(1,``),e.done(),window.__ready=!0;let ie=performance.now(),ae=u.stats.gpuSerial,G=e=>{if(!H)return;let t=Math.min(.25,Math.max(0,(e-ie)/1e3));F.frameMs+=(e-ie-F.frameMs)*.1,ie=e,w.input.update(t,document.hasFocus());let n=N.advance(t);for(let e=0;e<n;e++)V();j.follow===2&&m.sim.tick<j.ticks&&dT(m,2,P)&&S.lookAt(P[0],P[2]),te(t,N.alpha,!1),u.stats.gpuSerial!==ae&&(ae=u.stats.gpuSerial,F.gpuMs+=(u.stats.gpuTotalMs-F.gpuMs)*.2),requestAnimationFrame(G)};addEventListener(`keydown`,e=>{e.code===`F9`?(D.state.dev.visible=!D.state.dev.visible,e.preventDefault()):e.code===`F10`?(D.visible=!D.visible,C.groundMarkers=!D.visible,e.preventDefault()):e.code===`F6`&&(R(A!==tt.dusk),e.preventDefault())}),requestAnimationFrame(G)})(bT).catch(e=>{console.error(e),bT.fail(e instanceof Error?e.message:String(e))});export{i as a,a as i,yf as n,e as o,bf as r,gf as t};