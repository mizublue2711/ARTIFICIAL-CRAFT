import React, { useEffect, useRef } from 'react';
import '../../sub_assemblies/banner-ui/banner-keepsake-suite/style.css';

import { KeepsakeBannerSuite } from '../../sub_assemblies/banner-ui/banner-keepsake-suite/index.js';

interface Props {
  config: Record<string, unknown>;
  className?: string;
}

interface KeepsakeBannerSuiteInstance {
  destroy?: () => void;
}

export const KeepsakeBannerSuiteWrapper: React.FC<Props> = ({ config, className }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<KeepsakeBannerSuiteInstance | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    try {
      instanceRef.current = new KeepsakeBannerSuite({
        ...config,
        containerSelector: mountRef.current,
      });
    } catch (err) {
      console.error('[KeepsakeBannerSuite] Mount error:', err);
    }

    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy?.();
        instanceRef.current = null;
      }
    };
  }, [config]);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full relative overflow-hidden rounded-xl ${className || ''}`}
      style={{ minHeight: '320px' }}
    />
  );
};
