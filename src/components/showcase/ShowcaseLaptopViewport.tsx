import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useInViewport } from '@/hooks/useInViewport';
import { MacBookPro3DStage } from '@/sub_assemblies/3d/MacBookPro3DStage';
import { StudioLightingRig } from '@/sub_assemblies/3d/StudioLightingRig';

interface ShowcaseLaptopViewportProps {
  videoSrc: string;
  title: string;
  className?: string;
}

interface LaptopStageRigProps {
  screenTexture: THREE.VideoTexture | null;
  isZoomed: boolean;
}

const CameraRig: React.FC<{ isZoomed: boolean }> = ({ isZoomed }) => {
  const lookTargetRef = useRef(new THREE.Vector3(0, 0.72, -0.3));

  const standardPos = useMemo(() => new THREE.Vector3(0, 1.4, 2.8), []);
  const zoomedPos = useMemo(() => new THREE.Vector3(0, 1.15, 1.6), []);
  const standardLook = useMemo(() => new THREE.Vector3(0, 0.72, -0.3), []);
  const zoomedLook = useMemo(() => new THREE.Vector3(0, 1.15, 0), []);

  useFrame(({ camera }) => {
    const targetPos = isZoomed ? zoomedPos : standardPos;
    const targetLook = isZoomed ? zoomedLook : standardLook;
    camera.position.lerp(targetPos, 0.08);
    lookTargetRef.current.lerp(targetLook, 0.08);
    camera.lookAt(lookTargetRef.current);
  });

  return null;
};

const LaptopStageRig: React.FC<LaptopStageRigProps> = ({ screenTexture, isZoomed }) => {
  const laptopRef = useRef<THREE.Group>(null);
  const initialY = -0.18;

  useFrame((state) => {
    if (!laptopRef.current) return;
    if (isZoomed) {
      laptopRef.current.position.y = THREE.MathUtils.lerp(laptopRef.current.position.y, 0, 0.08);
      laptopRef.current.rotation.y = THREE.MathUtils.lerp(laptopRef.current.rotation.y, 0, 0.08);
      laptopRef.current.rotation.x = THREE.MathUtils.lerp(laptopRef.current.rotation.x, 0, 0.08);
      return;
    }

    const t = state.clock.elapsedTime;
    laptopRef.current.position.y = Math.sin(t * 0.6) * 0.04;
    const targetRotY = initialY + Math.sin(t * 0.4) * 0.05 + state.pointer.x * 0.08;
    const targetRotX = 0.04 - state.pointer.y * 0.04;
    laptopRef.current.rotation.y = THREE.MathUtils.lerp(laptopRef.current.rotation.y, targetRotY, 0.06);
    laptopRef.current.rotation.x = THREE.MathUtils.lerp(laptopRef.current.rotation.x, targetRotX, 0.06);
  });

  return (
    <group ref={laptopRef} position={[0, 0, 0]} rotation={[0.04, initialY, 0]}>
      <MacBookPro3DStage
        progress={1.0}
        floating={!isZoomed}
        screenTexture={screenTexture}
        finish="space-gray"
        screenEmissive={0.25}
        openAngleDeg={115}
        scale={0.88}
      />
    </group>
  );
};

export const ShowcaseLaptopViewport: React.FC<ShowcaseLaptopViewportProps> = ({
  videoSrc,
  title,
  className = '',
}) => {
  const { ref, isInView } = useInViewport({ threshold: 0.05 });
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoTexture, setVideoTexture] = useState<THREE.VideoTexture | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const video = document.createElement('video');
    video.src = videoSrc;
    video.crossOrigin = 'anonymous';
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    videoRef.current = video;

    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = false;

    setVideoTexture(texture);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay policy fallback: video stays cued for interaction
      });
    }

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      videoRef.current = null;
      texture.dispose();
      setVideoTexture(null);
    };
  }, [videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore autoplay interruption
        });
      }
    } else {
      video.pause();
    }
  }, [isInView]);

  return (
    <div
      ref={ref}
      aria-label={`${title} 3D Laptop Stage`}
      onClick={() => setIsZoomed((prev) => !prev)}
      className={`relative aspect-video w-full bg-[#06070b] border border-zinc-800 overflow-hidden select-none ${
        isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
      } ${className}`}
    >
      {/* Vignette & Ambient Cyan/Indigo Backdrop Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0, 229, 255, 0.1) 0%, rgba(83, 34, 255, 0.06) 38%, rgba(6, 7, 11, 0.96) 78%)',
        }}
      />

      {/* 3D WebGL MacBook Pro Stage */}
      <div className="relative z-10 w-full h-full">
        <Canvas
          frameloop={isInView ? 'always' : 'never'}
          dpr={[1, 2]}
          shadows
          camera={{ position: [0, 1.4, 2.8], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <fog attach="fog" args={['#06070b', 5.5, 13.5]} />
          <CameraRig isZoomed={isZoomed} />

          {/* Spatial 3D Perspective Floor Grid */}
          <gridHelper args={[18, 36, '#1E2235', '#0D101A']} position={[0, -0.05, 0]} />

          <StudioLightingRig progress={1.0} />

          <LaptopStageRig screenTexture={videoTexture} isZoomed={isZoomed} />
        </Canvas>
      </div>

      {/* Top-Right Viewport Status Pill */}
      <div className="absolute top-2 right-2 pointer-events-none type-telemetry-tag font-bold bg-black/80 px-2.5 py-0.5 border border-zinc-800 z-20 flex items-center gap-1.5">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isInView ? 'bg-[#00E5FF] animate-pulse' : 'bg-zinc-600'
          }`}
        />
        <span>{isInView ? '[ 3D STAGE // 60FPS ]' : '[ 3D STAGE // PAUSED ]'}</span>
      </div>

      {/* Bottom-Left Viewport HUD Watermark */}
      <div className="absolute bottom-2 left-2 pointer-events-none type-telemetry-tag text-zinc-400 bg-black/80 px-2 py-0.5 border border-zinc-800 z-20">
        STAGE // MACBOOK_PRO_3D // WEBM_LOOP
      </div>

      {/* Bottom-Right Click-to-Zoom HUD Toggle */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsZoomed((prev) => !prev);
        }}
        className={`absolute bottom-2 right-2 type-telemetry-tag font-bold px-2.5 py-1 border z-20 transition-colors cursor-pointer ${
          isZoomed
            ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
            : 'bg-black/85 border-zinc-700 text-zinc-200 hover:border-[#00E5FF] hover:text-[#00E5FF]'
        }`}
      >
        {isZoomed ? '[ ↩ RESET VIEW ]' : '[ 🔍 ZOOM SCREEN ]'}
      </button>
    </div>
  );
};

export default ShowcaseLaptopViewport;
