import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import * as THREE from "three";

interface ParticleHeroProps {
  logoUrl?: string;
  tagline?: string;
  onScrollToContent?: () => void;
}

export default function ParticleHero({
  logoUrl = "https://storage.googleapis.com/webild/users/user_3NXkQvzCzodOpCCunHriFsxMAuy/uploaded-1797956774556-kcj93u13.png",
  tagline = "Engineering Digital Experiences",
}: ParticleHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollProgressRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Track scroll position inside hero section
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScroll = containerRef.current.clientHeight - window.innerHeight;
      if (totalScroll <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(Math.max(currentScroll / totalScroll, 0), 1);
      scrollProgressRef.current = progress;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Setup Three.js WebGL Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId: number;
    let pointsMesh: THREE.Points;
    let particlesGeometry: THREE.BufferGeometry;

    // Mouse coordinates in Normalized Device Coordinates (-1 to 1)
    const mouse = new THREE.Vector2(-9999, -9999);
    const targetMouse = new THREE.Vector2(-9999, -9999);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(x, y);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((touch.clientY - rect.top) / rect.height) * 2 - 1);
        targetMouse.set(x, y);
      }
    };

    const handleMouseLeave = () => {
      targetMouse.set(-9999, -9999);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove);

    // Scene & Camera setup
    const scene = new THREE.Scene();

    const width = window.innerWidth;
    const height = window.innerHeight;
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle storage arrays
    let targetPositions: Float32Array;
    let originPositions: Float32Array;
    let currentPositions: Float32Array;
    let velocities: Float32Array;
    let sizes: Float32Array;
    let colors: Float32Array;
    let particleCount = 0;

    // Helper: Build fallback particles for DL monogram & DEADLOCK wordmark
    const buildFallbackParticles = () => {
      const points: THREE.Vector3[] = [];

      // Monogram D-L outer bounds
      // Outer D curve
      for (let i = 0; i < 4000; i++) {
        const theta = (Math.PI * 1.5 * i) / 4000 - Math.PI * 0.75;
        if (theta >= -Math.PI * 0.5 && theta <= Math.PI * 0.5) {
          const r = 3.5;
          const x = Math.cos(theta) * r - 0.5;
          const y = Math.sin(theta) * r + 1.2;
          const z = (Math.random() - 0.5) * 0.4;
          points.push(new THREE.Vector3(x, y, z));
        }
      }

      // Straight verticals & horizontals of DL
      for (let i = 0; i < 3000; i++) {
        // Vertical left spine
        const y = (Math.random() - 0.5) * 7 + 1.2;
        const x = -3.8 + (Math.random() - 0.5) * 0.8;
        const z = (Math.random() - 0.5) * 0.4;
        points.push(new THREE.Vector3(x, y, z));
      }

      for (let i = 0; i < 2500; i++) {
        // Horizontal top spine
        const x = (Math.random() - 0.5) * 6 - 0.5;
        const y = 4.7 + (Math.random() - 0.5) * 0.8;
        const z = (Math.random() - 0.5) * 0.4;
        points.push(new THREE.Vector3(x, y, z));
      }

      for (let i = 0; i < 2500; i++) {
        // Bottom L horizontal
        const x = (Math.random() - 0.5) * 6.5 + 0.2;
        const y = -2.3 + (Math.random() - 0.5) * 0.8;
        const z = (Math.random() - 0.5) * 0.4;
        points.push(new THREE.Vector3(x, y, z));
      }

      // Wordmark DEADLOCK points
      const text = "DEADLOCK";
      const charWidth = 1.2;
      const startX = -((text.length * charWidth) / 2);
      for (let c = 0; c < text.length; c++) {
        const cx = startX + c * charWidth + charWidth / 2;
        const cy = -4.5;
        for (let p = 0; p < 400; p++) {
          const px = cx + (Math.random() - 0.5) * 0.9;
          const py = cy + (Math.random() - 0.5) * 0.9;
          const pz = (Math.random() - 0.5) * 0.2;
          points.push(new THREE.Vector3(px, py, pz));
        }
      }

      return points;
    };

    // Load and sample image pixels for exact DL monogram + DEADLOCK logo
    const initParticles = (sampledPoints: THREE.Vector3[]) => {
      particleCount = sampledPoints.length;
      targetPositions = new Float32Array(particleCount * 3);
      originPositions = new Float32Array(particleCount * 3);
      currentPositions = new Float32Array(particleCount * 3);
      velocities = new Float32Array(particleCount * 3);
      sizes = new Float32Array(particleCount);
      colors = new Float32Array(particleCount * 3);

      const colorWhite = new THREE.Color(0x141418);
      const colorSilver = new THREE.Color(0x27272a);
      const colorPlatinum = new THREE.Color(0x3f3f46);

      for (let i = 0; i < particleCount; i++) {
        const pt = sampledPoints[i];
        targetPositions[i * 3] = pt.x;
        targetPositions[i * 3 + 1] = pt.y;
        targetPositions[i * 3 + 2] = pt.z;

        // Random emergence positions in 3D space
        const angle = Math.random() * Math.PI * 2;
        const dist = 15 + Math.random() * 30;
        originPositions[i * 3] = Math.cos(angle) * dist;
        originPositions[i * 3 + 1] = Math.sin(angle) * dist;
        originPositions[i * 3 + 2] = (Math.random() - 0.5) * 40;

        currentPositions[i * 3] = originPositions[i * 3];
        currentPositions[i * 3 + 1] = originPositions[i * 3 + 1];
        currentPositions[i * 3 + 2] = originPositions[i * 3 + 2];

        // Dispersion velocity vectors
        const vAngle = Math.random() * Math.PI * 2;
        const vSpeed = 5 + Math.random() * 15;
        velocities[i * 3] = Math.cos(vAngle) * vSpeed + (Math.random() - 0.5) * 5;
        velocities[i * 3 + 1] = Math.sin(vAngle) * vSpeed + (Math.random() - 0.5) * 5;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 20;

        sizes[i] = 1.5 + Math.random() * 2.2;

        // Palette variations
        const randColor = Math.random();
        let c = colorWhite;
        if (randColor > 0.7) c = colorSilver;
        else if (randColor > 0.9) c = colorPlatinum;

        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      particlesGeometry = new THREE.BufferGeometry();
      particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(currentPositions, 3)
      );
      particlesGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
      );

      // Create glowing circular particle texture
      const pCanvas = document.createElement("canvas");
      pCanvas.width = 32;
      pCanvas.height = 32;
      const pCtx = pCanvas.getContext("2d");
      if (pCtx) {
        const grad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
        grad.addColorStop(0, "rgba(255,255,255,1)");
        grad.addColorStop(0.4, "rgba(255,255,255,0.8)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        pCtx.fillStyle = grad;
        pCtx.beginPath();
        pCtx.arc(16, 16, 16, 0, Math.PI * 2);
        pCtx.fill();
      }

      const pTexture = new THREE.CanvasTexture(pCanvas);

      const pMaterial = new THREE.PointsMaterial({
        size: 0.18,
        vertexColors: true,
        map: pTexture,
        transparent: true,
        blending: THREE.NormalBlending,
        depthWrite: false,
      });

      pointsMesh = new THREE.Points(particlesGeometry, pMaterial);
      scene.add(pointsMesh);
      setIsLoaded(true);
    };

    // Image pixel sampling
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = logoUrl;

    img.onload = () => {
      const sampleCanvas = document.createElement("canvas");
      const sampleWidth = 320;
      const sampleHeight = Math.round((img.height / img.width) * 320);
      sampleCanvas.width = sampleWidth;
      sampleCanvas.height = sampleHeight;

      const sCtx = sampleCanvas.getContext("2d");
      if (!sCtx) {
        initParticles(buildFallbackParticles());
        return;
      }

      sCtx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const imgData = sCtx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imgData.data;

      const points: THREE.Vector3[] = [];
      const scaleX = 13.5;
      const scaleY = (sampleHeight / sampleWidth) * scaleX;
      const yOffset = 1.2;

      // Sample pixels with threshold
      for (let y = 0; y < sampleHeight; y += 2) {
        for (let x = 0; x < sampleWidth; x += 2) {
          const idx = (y * sampleWidth + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          // White logo pixels (luminance & alpha)
          if (a > 100 && r + g + b > 250) {
            const worldX = (x / sampleWidth - 0.5) * scaleX;
            const worldY = (0.5 - y / sampleHeight) * scaleY + yOffset;
            const worldZ = (Math.random() - 0.5) * 0.3;
            points.push(new THREE.Vector3(worldX, worldY, worldZ));
          }
        }
      }

      if (points.length > 1000) {
        initParticles(points);
      } else {
        initParticles(buildFallbackParticles());
      }
    };

    img.onerror = () => {
      initParticles(buildFallbackParticles());
    };

    // Animation Loop Variables
    const startTime = performance.now();
    let currentScrollProgress = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = (performance.now() - startTime) * 0.001;
      const assembleDuration = 2.0;
      const assembleFactor = Math.min(time / assembleDuration, 1);
      // Easing cubic out for initial assembly
      const easedAssemble = 1 - Math.pow(1 - assembleFactor, 3);

      // Smooth mouse lerping
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Unproject 3D mouse vector
      const mouse3D = new THREE.Vector3(mouse.x, mouse.y, 0.5);
      mouse3D.unproject(camera);
      const dir = mouse3D.sub(camera.position).normalize();
      const distanceToZ0 = -camera.position.z / dir.z;
      const mousePlanePos = camera.position.clone().add(dir.multiplyScalar(distanceToZ0));

      if (particlesGeometry && currentPositions) {
        // Read current scroll progress ref
        const pRef = scrollProgressRef.current;
        currentScrollProgress += (pRef - currentScrollProgress) * 0.1;

        const positionsAttr = particlesGeometry.attributes.position as THREE.BufferAttribute;
        const posArray = positionsAttr.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          const tx = targetPositions[i3];
          const ty = targetPositions[i3 + 1];
          const tz = targetPositions[i3 + 2];

          const ox = originPositions[i3];
          const oy = originPositions[i3 + 1];
          const oz = originPositions[i3 + 2];

          // 1. Assembled position between origin and target
          let px = ox + (tx - ox) * easedAssemble;
          let py = oy + (ty - oy) * easedAssemble;
          let pz = oz + (tz - oz) * easedAssemble;

          // 2. Continuous 3D floating movement & turbulence
          const floatX = Math.sin(time * 1.5 + i * 0.1) * 0.08;
          const floatY = Math.cos(time * 1.2 + i * 0.15) * 0.08;
          const floatZ = Math.sin(time * 2.0 + i * 0.05) * 0.05;

          px += floatX;
          py += floatY;
          pz += floatZ;

          // 3. Cursor Repulsion
          const dx = px - mousePlanePos.x;
          const dy = py - mousePlanePos.y;
          const distSq = dx * dx + dy * dy;
          const repelRadius = 3.5;

          if (distSq < repelRadius * repelRadius && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 2.5;
            px += (dx / dist) * force;
            py += (dy / dist) * force;
            pz += force * 0.5;
          }

          // 4. Scroll Dispersion
          if (currentScrollProgress > 0) {
            const dispMult = currentScrollProgress * 3.5;
            const vx = velocities[i3];
            const vy = velocities[i3 + 1];
            const vz = velocities[i3 + 2];

            const turbX = Math.sin(time * 3 + i) * currentScrollProgress * 1.5;
            const turbY = Math.cos(time * 3 + i * 1.2) * currentScrollProgress * 1.5;

            px += (vx + turbX) * dispMult;
            py += (vy + turbY) * dispMult;
            pz += vz * dispMult;
          }

          posArray[i3] = px;
          posArray[i3 + 1] = py;
          posArray[i3 + 2] = pz;
        }

        positionsAttr.needsUpdate = true;
      }

      // Gentle camera sway
      camera.position.x = Math.sin(time * 0.3) * 0.3;
      camera.position.y = Math.cos(time * 0.4) * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer) renderer.dispose();
    };
  }, [logoUrl]);

  return (
    <div ref={containerRef} className="relative h-[220vh] w-full bg-transparent">
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between items-center text-[#141418] select-none">
        {/* Three.js Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0 cursor-crosshair"
        />

        {/* Top Header Placeholder / Badge */}
        <div className="relative z-20 pt-24 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : -20 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#141418]/20 bg-[#141418]/5 backdrop-blur-md text-xs uppercase tracking-widest text-[#141418]/80"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            DEADLOCK DIGITAL AGENCY
          </motion.div>
        </div>

        {/* Hero Tagline & Interactive Prompts */}
        <div className="relative z-20 pb-12 text-center max-w-4xl px-6 flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#141418] mb-4"
          >
            {tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 0.75 : 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-sm md:text-base text-[#141418]/75 max-w-lg mb-8 font-mono tracking-wide"
          >
            Precision engineering • WebGL Experiences • Autonomous Web Solutions
          </motion.p>

          {/* Minimal Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col items-center gap-2 cursor-pointer group"
            onClick={() => {
              if (containerRef.current) {
                window.scrollTo({
                  top: containerRef.current.offsetTop + containerRef.current.clientHeight * 0.8,
                  behavior: "smooth",
                });
              }
            }}
          >
            <span className="text-[10px] uppercase tracking-widest text-[#141418]/65 group-hover:text-[#141418] transition-colors">
              Scroll to explore
            </span>
            <div className="w-5 h-9 rounded-full border border-[#141418]/30 flex justify-center p-1 group-hover:border-[#141418] transition-colors">
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-2 bg-[#141418] rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
