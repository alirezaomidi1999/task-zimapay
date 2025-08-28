"use client";
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";

const Modal = ({ children, onClose }:{children:React.ReactNode,onClose?:() => void}) => {
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-xl shadow-xl p-6 w-[875px] z-10">
        <button
          className="absolute top-2 left-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          ✖
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
