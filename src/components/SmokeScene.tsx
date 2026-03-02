'use client';

import { useEffect, useRef } from 'react';

export default function SmokeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Set initial black background
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Holi colors
    const colors = [
      { r: 255, g: 20, b: 147 },   // Deep Pink
      { r: 155, g: 89, b: 214 },   // Purple  
      { r: 255, g: 107, b: 53 },   // Orange
      { r: 255, g: 215, b: 0 },    // Gold
      { r: 50, g: 205, b: 50 },    // Lime Green
      { r: 30, g: 144, b: 255 },   // Dodger Blue
      { r: 255, g: 105, b: 180 },  // Hot Pink
      { r: 138, g: 43, b: 226 },   // Blue Violet
      { r: 0, g: 255, b: 127 },    // Spring Green
      { r: 255, g: 69, b: 0 },     // Red Orange
    ];

    interface ColorBlob {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: { r: number; g: number; b: number };
      life: number;
      growthRate: number;
    }

    const blobs: ColorBlob[] = [];
    let animationId: number;

    // Create color spreading blobs continuously
    function createColorBlob() {
      if (!canvas) return;
      
      const color = colors[Math.floor(Math.random() * colors.length)];
      const edge = Math.floor(Math.random() * 4); // 0=top, 1=right, 2=bottom, 3=left
      
      let x, y, vx, vy;
      
      switch(edge) {
        case 0: // top
          x = Math.random() * canvas.width;
          y = -50;
          vx = (Math.random() - 0.5) * 3;
          vy = Math.random() * 2 + 1;
          break;
        case 1: // right
          x = canvas.width + 50;
          y = Math.random() * canvas.height;
          vx = -(Math.random() * 2 + 1);
          vy = (Math.random() - 0.5) * 3;
          break;
        case 2: // bottom
          x = Math.random() * canvas.width;
          y = canvas.height + 50;
          vx = (Math.random() - 0.5) * 3;
          vy = -(Math.random() * 2 + 1);
          break;
        default: // left
          x = -50;
          y = Math.random() * canvas.height;
          vx = Math.random() * 2 + 1;
          vy = (Math.random() - 0.5) * 3;
      }

      blobs.push({
        x, y, vx, vy,
        size: 50 + Math.random() * 80,
        color,
        life: 1,
        growthRate: 1.5 + Math.random() * 2
      });
    }

    // Create initial blobs in center for immediate visibility
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        if (!canvas) return;
        const color = colors[Math.floor(Math.random() * colors.length)];
        blobs.push({
          x: canvas.width / 2 + (Math.random() - 0.5) * 400,
          y: canvas.height / 2 + (Math.random() - 0.5) * 300,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          size: 50 + Math.random() * 80,
          color,
          life: 1,
          growthRate: 1.5 + Math.random() * 2
        });
      }, i * 50);
    }

    // Continuously create new blobs
    const blobInterval = setInterval(() => {
      createColorBlob();
      createColorBlob(); // Create 2 at a time for fuller effect
      if (blobs.length > 200) {
        blobs.splice(0, 10); // Remove old blobs
      }
    }, 200);

    function animate() {
      if (!ctx || !canvas) return;
      
      animationId = requestAnimationFrame(animate);

      // Very light fade for longer trails
      ctx.fillStyle = 'rgba(0, 0, 0, 0.01)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw blobs
      for (let i = blobs.length - 1; i >= 0; i--) {
        const blob = blobs[i];

        // Move
        blob.x += blob.vx;
        blob.y += blob.vy;

        // Grow and spread
        blob.size += blob.growthRate;
        
        // Fade out slowly
        blob.life -= 0.001;

        if (blob.life <= 0 || blob.size > 500) {
          blobs.splice(i, 1);
          continue;
        }

        // Draw spreading color with glow effect
        const { r, g, b } = blob.color;
        const alpha = Math.min(blob.life * 1.2, 0.95); // Much more visible

        // Multiple layers for glow/spread effect
        for (let layer = 3; layer > 0; layer--) {
          const layerSize = blob.size * (1 + layer * 0.3);
          const layerAlpha = alpha / (layer * 1.5);

          const gradient = ctx.createRadialGradient(
            blob.x, blob.y, 0,
            blob.x, blob.y, layerSize
          );

          gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${layerAlpha})`);
          gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${layerAlpha * 0.5})`);
          gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(blob.x, blob.y, layerSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(blobInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
    />
  );
}
