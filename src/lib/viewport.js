import { cookies } from 'next/headers';

const COLORS = { light: '#fafafa', dark: '#27251F' };

export async function getViewport() {
   const theme = (await cookies()).get('theme')?.value;
   const base = { viewportFit: 'cover', colorScheme: 'light dark' };

   if (theme === 'light' || theme === 'dark') {
      return { ...base, themeColor: COLORS[theme] };
   }
   return {
      ...base,
      themeColor: [
         { media: '(prefers-color-scheme: light)', color: COLORS.light },
         { media: '(prefers-color-scheme: dark)', color: COLORS.dark },
      ],
   };
}
