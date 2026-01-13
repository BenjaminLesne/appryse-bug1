'use client';

import { useRef, useEffect } from 'react';
import { useCoreInstance } from '../hooks/useCoreInstance';

export const ViewerCanvas = () => {
   const scrollViewRef = useRef<HTMLDivElement>(null);
   const viewerRef = useRef<HTMLDivElement>(null);
   const { documentViewer } = useCoreInstance();

   useEffect(() => {
      if (scrollViewRef.current) {
         documentViewer.setScrollViewElement(scrollViewRef.current);
      }

      if (viewerRef.current) {
         documentViewer.setViewerElement(viewerRef.current);
      }
   }, [documentViewer]);

   return (
      <>
         <button
            onClick={() => {
               if (!!scrollViewRef.current && !!viewerRef.current) {
                  documentViewer.setScrollViewElement(scrollViewRef.current);
                  documentViewer.setViewerElement(viewerRef.current);
                  console.log('set done');
               } else {
                  console.log('scrollview or viewer refs is null');
               }
            }}
         >
            set scroll and viewer element
         </button>
         <div ref={scrollViewRef} style={{ flex: 1, overflow: 'auto', position: 'relative' }}>
            <div ref={viewerRef} style={{ width: '100%', height: '100%', minHeight: '100%' }} />
         </div>
      </>
   );
};
