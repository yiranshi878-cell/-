function launchBalloons() {
  const canvas = document.getElementById('balloons');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const balloons = [];
  for (let i = 0; i < 30; i++) {
    balloons.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      size: 20 + Math.random() * 20,
      color: `hsl(${Math.random() * 360}, 80%, 60%)`,
      speed: 1 + Math.random() * 2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let b of balloons) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      ctx.fillStyle = b.color;
      ctx.fill();
      b.y -= b.speed;
      if (b.y < -50) b.y = canvas.height + 50;
    }
    requestAnimationFrame(draw);
  }
  draw();
}
