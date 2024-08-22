'use client'

import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('../../node_modules/pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

export default function Hujan() {

    const containerRef = useRef<HTMLElement>(null)
    const [containerWidth, setContainerWidth] = useState(100);

    useEffect(() => {
      if(containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth)
      }
      
    },[containerWidth])

    return (
      <main ref={containerRef} className='w-full max-w-screen-lg'>
        <Document className="w-full" file="1.pdf" options={

            {cMapUrl: '/cmaps/',
            standardFontDataUrl: '/standard_fonts/',}
        }>
          <Page width={containerWidth} className="w-full" pageNumber={1} />
       </Document>
      </main>
       
    )
}