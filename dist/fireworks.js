(() => {
  const button = document.getElementById("celebrate");
  const canvas = document.createElement("canvas");
  canvas.className = "fireworks-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const colors = ["#ffcd55", "#ff6c81", "#63d3fa", "#ffffff", "#c29bff"];
  const maxParticles = 360;
  let particles = [];
  let running = false;
  let lastTime = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function addParticle(particle) {
    if (particles.length >= maxParticles) particles.shift();
    particles.push(particle);
  }

  function launch(side) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    // Keep repeated clicks responsive without letting rockets pile up.
    if (particles.filter((particle) => particle.rocket).length >= 12) {
      const oldestRocket = particles.findIndex((particle) => particle.rocket);
      particles.splice(oldestRocket, 1);
    }
    addParticle({
      rocket: true,
      x: width * (side === 0 ? 0.04 : 0.96),
      y: height + 8,
      targetX: width * (side === 0 ? 0.16 : 0.84),
      targetY: height * (0.18 + Math.random() * 0.2),
      progress: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  function burst(rocket) {
    const count = reducedMotion.matches ? 16 : 44;
    const color = rocket.color;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 4 + Math.random() * 4;
      addParticle({
        x: rocket.x, y: rocket.y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 1, color: i % 5 === 0 ? "#ffffff" : color,
      });
    }
    if (!reducedMotion.matches) {
      for (let i = 0; i < 10; i++) {
        addParticle({
          confetti: true, x: rocket.x, y: rocket.y,
          vx: (Math.random() - 0.5) * 7, vy: -2 - Math.random() * 4,
          life: 1, rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.25,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }
  }

  function frame(time) {
    const delta = Math.min((time - (lastTime || time)) / 16.67, 2);
    lastTime = time;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const current = particles;
    particles = [];
    for (const p of current) {
      if (p.rocket) {
        const oldX = p.x, oldY = p.y;
        p.progress += 0.045 * delta;
        p.x += (p.targetX - p.x) * 0.06 * delta;
        p.y += (p.targetY - p.y) * 0.095 * delta;
        if (p.progress >= 1) { burst(p); continue; }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(oldX, oldY + 12); ctx.lineTo(p.x, p.y); ctx.stroke();
        addParticle(p);
      } else {
        p.x += p.vx * delta; p.y += p.vy * delta;
        p.vy += (p.confetti ? 0.08 : 0.045) * delta;
        p.life -= (p.confetti ? 0.009 : 0.014) * delta;
        if (p.life <= 0) continue;
        ctx.globalAlpha = p.life;
        if (p.confetti) {
          p.rotation += p.spin * delta;
          ctx.fillStyle = p.color;
          const width = 2 + Math.abs(Math.cos(p.rotation)) * 6;
          ctx.fillRect(p.x - width / 2, p.y - 2, width, 4);
        } else {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.5;
          ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(p.x - p.vx * 3, p.y - p.vy * 3);
          ctx.lineTo(p.x, p.y); ctx.stroke();
          p.vx *= Math.pow(0.985, delta);
          p.vy *= Math.pow(0.985, delta);
        }
        addParticle(p);
      }
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    if (particles.length) requestAnimationFrame(frame);
    else { running = false; lastTime = 0; }
  }

  resize();
  window.addEventListener("resize", resize);
  button.addEventListener("click", () => {
    launch(0); launch(1);
    if (!running) { running = true; requestAnimationFrame(frame); }
  });
})();
