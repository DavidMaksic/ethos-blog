import { useIntersectionObserver } from '@/src/hooks/use-intersection-observer';
import { useEffect, useState } from 'react';
import { EXCLUDED_HEADINGS } from '@/src/utils/config';

export function useHeadings() {
   const [headings, setHeadings] = useState([]);
   const [activeId, setActiveId] = useState();

   useEffect(() => {
      const headingElements = Array.from(document.querySelectorAll('h2, h3'))
         .slice(1, -1)
         .filter((item) => {
            const text = item.innerText.trim().toLowerCase();
            return !EXCLUDED_HEADINGS.some((word) => text.includes(word));
         })
         .map((item, index) => {
            const slug = item.innerText
               .toLowerCase()
               .replace(/\s+/g, '-')
               .replace(/[^\w\-]+/g, '');

            const id = `${slug}-${index}`;
            item.setAttribute('id', id);

            return { id, innerText: item.innerText, localName: item.localName };
         });

      setHeadings(headingElements);
   }, []);

   useIntersectionObserver(setActiveId, activeId);

   return { headings, activeId };
}
