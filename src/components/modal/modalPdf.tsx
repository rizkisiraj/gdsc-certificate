import { useMemo } from "react";
import Modal from "react-responsive-modal";
import 'react-responsive-modal/styles.css';

export default function ModalPdf({ pdfLink, open, onCloseModal }: { pdfLink: string,  open: boolean, onCloseModal: () => void}) {

  // const memoizedModal = useMemo(() => (
    
  // ), [pdfLink]);


    return (
        <Modal classNames={
            {
              modal: 'w-full relative overflow-hidden pt-[75%] min-h-[500px]'
            }
          } open={open} onClose={onCloseModal} center>
            <iframe src={pdfLink} className="absolute top-0 bottom-0 left-0 right-0 w-full h-full">
    Your browser does not support iframes.
  </iframe>
          </Modal>
    )
}