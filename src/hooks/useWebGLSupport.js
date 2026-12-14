import { useMemo } from 'react';

export function useWebGLSupport() {
  return useMemo(() => {
    if (typeof window === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      return Boolean(gl && typeof gl.getParameter === 'function');
    } catch {
      return false;
    }
  }, []);
}
