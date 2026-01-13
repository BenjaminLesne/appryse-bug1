import { useCallback, useEffect, useRef } from 'react';

// source: https://youtu.be/sruNQZXUedg?si=xwvvc66B8MdGm_vv&t=434
export function useRefSync<TCallback extends (...args: unknown[]) => void>(callback: TCallback) {
   const ref = useRef<TCallback>(callback);
   useEffect(() => {
      ref.current = callback;
   });
   return useCallback((...args: Parameters<TCallback>) => ref.current(...args), []);
}
