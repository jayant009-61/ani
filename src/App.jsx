import { useEffect, useRef } from "react";

export default function ParticleText() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Draw text invisibly to get particle source points
    ctx.font = "bold 150px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff";
    ctx.fillText("GLOW", canvas.width / 2, canvas.height / 2);
    const textData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    // Particle store
    let particles = [];

    const draw = () => {
      // Emit particles from letter pixels
      Array(10).fill(0).forEach(() => {
        let tries = 50;
        while (tries--) {
          const x = Math.random() * canvas.width | 0;
          const y = Math.random() * canvas.height | 0;
          const a = (y * canvas.width + x) * 4 + 3;
          if (textData[a] > 128) {
            particles.push({
              x,
              y,
              dx: Math.random() * 4 - 2,
              dy: Math.random() * 4 - 2,
              life: 100
            });
            break;
          }
        }
      });

      // Limit max particles to ~1000
      if (particles.length > 1000) particles = particles.slice(-1000);

      // Clear canvas and draw particles
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#fff";

      const next = [];
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        p.life -= 1;
        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
      });

      particles = next;
      requestAnimationFrame(draw);
    };

    draw();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        background: "#000"
      }}
    />
  );
}
