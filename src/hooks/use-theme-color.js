'use client';

import { useEffect } from 'react';
import { useTheme } from 'next-themes';

export function useThemeColor() {
   const { resolvedTheme } = useTheme();

   useEffect(() => {
      if (!resolvedTheme) return;

      // - Sync cookie for SSR
      document.cookie = `theme=${resolvedTheme}; path=/; max-age=31536000`;

      // - Update browser theme color
      const color = resolvedTheme === 'dark' ? '#27251F' : '#fafafa';
      const metas = document.querySelectorAll('meta[name="theme-color"]');

      if (metas.length) {
         metas.forEach((m) => {
            m.removeAttribute('media');
            m.setAttribute('content', color);
         });
      } else {
         const meta = document.createElement('meta');
         meta.name = 'theme-color';
         meta.content = color;
         document.head.appendChild(meta);
      }
   }, [resolvedTheme]);
}
