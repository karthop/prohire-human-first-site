import { useEffect, useRef } from "react";

/** Existing constellation, with bounded draw work and a static reduced-motion composition. */
export const HeroAmbient = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const layer = canvas.parentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let width = 0, height = 0, raf = 0, last = 0, visible = true;
    let cursor: { x: number; y: number } | null = null;
    type Point = { x: number; y: number; vx: number; vy: number; r: number; accent: number };
    let points: Point[] = [];
    let colors: string[] = [];
    const readColors = () => {
      const css = getComputedStyle(canvas);
      colors = ["--hero-node", "--hero-blue", "--hero-warm"].map(token => `hsl(${css.getPropertyValue(token).trim()})`);
    };
    const paint = (delta: number) => {
      ctx.clearRect(0, 0, width, height);
      const distance = Math.min(185, Math.max(115, Math.min(width, height) * 0.24));
      for (const p of points) {
        p.x += p.vx * delta; p.y += p.vy * delta;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d2 = (a.x-b.x)**2 + (a.y-b.y)**2;
          if (d2 >= distance**2) continue;
          ctx.globalAlpha = (1 - d2 / distance**2) * 0.42;
          ctx.strokeStyle = colors[a.accent || b.accent ? 1 : 0];
          ctx.lineWidth = 0.75; ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
      for (const p of points) {
        const near = cursor ? Math.max(0, 1 - Math.hypot(cursor.x-p.x, cursor.y-p.y)/160) : 0;
        ctx.fillStyle = colors[p.accent];
        if (p.accent || near > 0) {
          ctx.globalAlpha = 0.12 + near * 0.12;
          ctx.beginPath();ctx.arc(p.x,p.y,p.r * (3 + near),0,Math.PI*2);ctx.fill();
        }
        ctx.globalAlpha = p.accent ? 0.95 : 0.56 + near * 0.35;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r + near * 0.8,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const tick = (time: number) => {
      if (!visible || document.hidden || motion.matches) return;
      if (time-last >= 1000/30) { paint(last ? Math.min(time-last, 80)/1000 : 0);last=time; }
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(raf);last=0;
      const paused = !visible || document.hidden || motion.matches;
      layer?.setAttribute("data-paused", String(paused));
      if (motion.matches) paint(0);
      else if (!paused) raf=requestAnimationFrame(tick);
    };
    const resize = () => {
      const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;
      const dpr=Math.min(window.devicePixelRatio || 1, width < 640 ? 1 : 1.5);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
      const count=Math.min(90,Math.max(28,Math.round(width*height/14000)));
      points=Array.from({length:count},(_,i)=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*15,r:i%8===0?2.2:0.9+Math.random(),accent:i%16===0?2:i%8===0?1:0}));
      readColors();paint(0);sync();
    };
    const onPointer=(event:PointerEvent)=>{
      if (!pointer.matches || motion.matches) return;
      const rect=canvas.getBoundingClientRect();
      cursor=event.clientY>=rect.top && event.clientY<=rect.bottom?{x:event.clientX-rect.left,y:event.clientY-rect.top}:null;
    };
    const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting ?? false;sync();});observer.observe(canvas);
    const sizes=new ResizeObserver(resize);sizes.observe(canvas);
    const theme=new MutationObserver(()=>{readColors();if(motion.matches)paint(0);});theme.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
    document.addEventListener("visibilitychange",sync);
    window.addEventListener("pointermove",onPointer,{passive:true});
    motion.addEventListener("change",sync);resize();
    return ()=>{cancelAnimationFrame(raf);observer.disconnect();sizes.disconnect();theme.disconnect();document.removeEventListener("visibilitychange",sync);window.removeEventListener("pointermove",onPointer);motion.removeEventListener("change",sync);};
  }, []);
  return <div className="hero-ambient-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><div className="hero-aurora hero-aurora-1"/><div className="hero-aurora hero-aurora-2"/><canvas ref={canvasRef} className="absolute inset-0 h-full w-full"/><div className="hero-vignette absolute inset-0"/></div>;
};