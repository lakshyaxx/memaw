import { useEffect, useRef } from "react";

export function GlobeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let rotation = 0;
    const radius = Math.min(canvas.width, canvas.height) * 0.35;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation);

      // Draw latitude lines
      ctx.strokeStyle = "rgba(17, 17, 17, 0.08)";
      ctx.lineWidth = 1;
      
      for (let i = -4; i <= 4; i++) {
        const y = (i / 4) * radius;
        const width = Math.sqrt(radius * radius - y * y) * 2;
        
        ctx.beginPath();
        ctx.ellipse(0, y, width / 2, width / 8, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw longitude lines
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        ctx.save();
        ctx.rotate(angle);
        
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 0.3, radius, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.restore();
      }

      ctx.restore();

      rotation += 0.001;
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.4 }}
    />
  );
}
