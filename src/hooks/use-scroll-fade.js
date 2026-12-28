import { useEffect, useState } from 'react';

export function useScrollFade(ref, isOpen) {
   const [fade, setFade] = useState({ top: false, bottom: false });

   useEffect(() => {
      const el = ref.current;
      if (!isOpen || !el) return;

      const update = () =>
         setFade({
            top: el.scrollTop > 1,
            bottom: el.scrollHeight - el.scrollTop - el.clientHeight > 1,
         });

      // also fires once as soon as it starts observing
      const observer = new ResizeObserver(update);
      observer.observe(el);
      el.addEventListener('scroll', update, { passive: true });

      return () => {
         observer.disconnect();
         el.removeEventListener('scroll', update);
      };
   }, [ref, isOpen]);

   return fade;
}
