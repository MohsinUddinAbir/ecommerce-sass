import { FaX } from "react-icons/fa6";
import { createPortal } from "react-dom";
import React, { Dispatch, RefObject, SetStateAction, useCallback, useEffect, useRef, useState } from "react";

type PageProps = {
  children: React.ReactNode;
  visible: boolean;
  setVisible?: Dispatch<SetStateAction<boolean>>;
  disabled?: boolean;
  closeBtn?: boolean;
  bodyClass?: string;
  modalClass?: string;
};

function listenForOutsideClicks(
  listening: boolean,
  setListening: Dispatch<SetStateAction<boolean>>,
  menuRef: RefObject<HTMLDivElement | null>,
  setIsOpen: Dispatch<SetStateAction<boolean>>
) {
  if (!listening) {
    setListening(true);
    [`click`, `touchstart`].forEach((type) => {
      document.addEventListener(type, (evt) => {
        if (menuRef.current && !menuRef.current.contains(evt.target as Node)) {
          setIsOpen(false);
        }
      });
    });
  }
  return () => {
    [`click`, `touchstart`].forEach((type) => {
      document.removeEventListener(type, (evt) => {
        if (menuRef.current && !menuRef.current.contains(evt.target as Node)) {
          setIsOpen(false);
        }
      });
    });
  };
}

const Modal = ({ children, bodyClass, modalClass, visible = false, disabled = false, closeBtn = true, setVisible = () => {} }: PageProps) => {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [listening, setListening] = useState(false);

  const escFunction = useCallback(
    (ev: KeyboardEvent) => {
      if (ev.code === "27") {
        setVisible(false);
      }
    },
    [setVisible]
  );

  useEffect(() => listenForOutsideClicks(listening, setListening, menuRef, setVisible), []);

  useEffect(() => {
    if (typeof window === "object" && !disabled) {
      document.addEventListener("keydown", escFunction, false);
    }
    return () => {
      document.removeEventListener("keydown", escFunction, false);
    };
  }, [escFunction, disabled]);

  return typeof window !== "undefined" && visible
    ? createPortal(
        <div className={"z-50 fixed top-0 left-0 w-screen h-screen bg-gray-500/10 backdrop-blur flex items-center justify-center p-3 " + modalClass}>
          <div ref={menuRef} className={"max-h-[96vh] max-w-screen overflow-y-auto bg-gray-800 rounded-lg border border-gray-600 p-5 relative " + bodyClass}>
            {children}
            {closeBtn && (
              <button className="absolute top-4 right-4" onClick={() => setVisible(false)}>
                <FaX name="close" size={14} />
              </button>
            )}
          </div>
        </div>,
        document.body
      )
    : null;
};

export default Modal;
