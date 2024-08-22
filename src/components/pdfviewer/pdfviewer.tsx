'use client'

import { useEffect, useMemo, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('../../../node_modules/pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

export default function PdfViewer() {

    const containerRef = useRef<HTMLDivElement>(null)
    const [containerWidth, setContainerWidth] = useState(100);

    const memoizedDocument = useMemo(() => (
        <Document file="http://localhost:3000/1.pdf">
          <Page width={containerWidth} pageNumber={1} />
        </Document>
      ), [containerWidth]);

    useEffect(() => {
        const handleResize = () => {
          if (containerRef.current) {
            setContainerWidth(containerRef.current.clientWidth);
          }
        };
    
        handleResize(); // Initial call to set size on mount
    
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }, []);

    return (
      <div ref={containerRef} className='w-full'>
        {
            memoizedDocument
        }
      </div>
       
    )
}