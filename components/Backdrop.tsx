"use client";
// Animated backdrop: one fragment shader, coloured from the active palette. Mode 0 draws soft blobs, 1 contour lines,
// 2 a halftone dot field. Paused when the tab is hidden; drawn once and frozen in Calm mode; 30 fps on phones.
// Loaded with next/dynamic only by themes that set `fx` in the registry.
import { useEffect, useRef } from "react";

const FRAG = `precision highp float;uniform vec2 r;uniform float t,m,k,s;uniform vec3 c1,c2,c3;
vec3 pm(vec3 x){return mod(((x*34.0)+1.0)*x,289.0);}
float sn(vec2 v){const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.0);
vec3 p=pm(pm(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
vec3 mm=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);mm=mm*mm;mm=mm*mm;
vec3 x=2.0*fract(p*C.www)-1.0;vec3 h=abs(x)-0.5;vec3 ox=floor(x+0.5);vec3 a0=x-ox;
mm*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.0*dot(mm,g);}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv;q.x*=r.x/r.y;
float n1=sn(q*1.05+vec2(t*.035,t*.022));float n2=sn(q*1.6+vec2(-t*.028,t*.04)+n1*.5);
float v=n2*.5+.5;vec3 col=c1;float a=0.;
if(m<.5){float w1=smoothstep(.28,.95,v);float w2=smoothstep(.42,1.,sn(q*1.25+vec2(t*.02,-t*.035)-n1*.45)*.5+.5);
col=mix(c1,c2,w2/(w1+w2+.001));a=clamp(w1+w2,0.,1.)*k*mix(.55,1.,uv.y);}
else if(m<1.5){float f=v*10.;float d=abs(fract(f)-.5);
#ifdef DER
float w=fwidth(f);
#else
float w=.05;
#endif
float ln=1.-smoothstep(w*.6,w*1.8,d);float ix=step(.75,fract(f*.25+.125));
col=mix(c3,c1,ix);a=ln*k*mix(.55,1.6,ix);}
else{vec2 c=fract(gl_FragCoord.xy/s)-.5;float rad=.06+.36*smoothstep(.25,.9,v);
a=(1.-smoothstep(rad-.07,rad,length(c)))*k;col=c3;}
gl_FragColor=vec4(col*a,a);}`;

function rgb(c: string): [number, number, number] {
  const m = /^#([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return [0.5, 0.5, 0.5];
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function Backdrop({ mode, strength, calm, paletteKey }: { mode: number; strength: number; calm: boolean; paletteKey: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const gl = c?.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!c || !gl) return;
    const der = !!gl.getExtension("OES_standard_derivatives");
    const mk = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, (der ? "#extension GL_OES_standard_derivatives : enable\n#define DER 1\n" : "") + FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    document.documentElement.classList.add("gl"); // hides the CSS fallback decorations

    // Colours come from the theme's CSS tokens, so the shader always matches the palette on screen.
    const css = getComputedStyle(c.closest(".site") ?? document.documentElement);
    const light = css.colorScheme === "light";
    const sc = mode === 0 ? 0.5 : Math.min(1.5, devicePixelRatio || 1);
    const size = () => {
      c.width = Math.max(2, Math.round(innerWidth * sc));
      c.height = Math.max(2, Math.round(innerHeight * sc));
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(u("r"), c.width, c.height);
    };
    size();
    gl.uniform1f(u("m"), mode);
    gl.uniform1f(u("k"), strength * (light && mode === 0 ? 0.8 : 1));
    gl.uniform1f(u("s"), 26 * sc);
    gl.uniform3fv(u("c1"), rgb(css.getPropertyValue("--accent")));
    gl.uniform3fv(u("c2"), rgb(css.getPropertyValue("--accent2")));
    gl.uniform3fv(u("c3"), rgb(css.getPropertyValue("--fg")));
    gl.clearColor(0, 0, 0, 0);

    const t0 = performance.now();
    const draw = (ts: number) => {
      gl.uniform1f(u("t"), (ts - t0) / 1000);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const minGap = matchMedia("(pointer: coarse)").matches ? 1000 / 30 : 0;
    let raf = 0;
    let last = 0;
    const frame = (ts: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || ts - last < minGap) return;
      last = ts;
      draw(ts);
    };
    if (calm) draw(t0 + 20000);
    else raf = requestAnimationFrame(frame);
    let rs: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rs);
      rs = setTimeout(() => (size(), calm && draw(t0 + 20000)), 150);
    };
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      document.documentElement.classList.remove("gl");
    };
  }, [mode, strength, calm, paletteKey]);
  return <canvas id="fx" ref={ref} aria-hidden="true" />;
}
