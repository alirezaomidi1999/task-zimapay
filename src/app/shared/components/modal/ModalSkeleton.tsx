import React from "react";
import Modal from "./Modal";

const ModalSkeleton = () => {
  return (
    <Modal>
      {/* بالا */}
      <div className="h-5 w-29.5 bg-gray3 rounded-4xl animate-pulse mb-8"></div>
      <div className="grid grid-cols-2 w-full">
        <div className="flex flex-col gap-8">
          <div className="flex gap-2">
            <div className="h-5 w-7.5 bg-gray3 rounded-4xl animate-pulse"></div>
            <div className="h-5 w-29.5 bg-gray3 rounded-4xl animate-pulse"></div>
          </div>
          <div className="w-78 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="w-55.5 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="w-71 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="w-78 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
        </div>
            <div className="flex flex-col gap-8">
          <div className="flex gap-2">
            <div className="h-5 w-7.5 bg-gray3 rounded-4xl animate-pulse"></div>
            <div className="h-5 w-29.5 bg-gray3 rounded-4xl animate-pulse"></div>
          </div>
          <div className="w-78 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="w-55.5 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="w-71 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="w-78 h-5 bg-gray3 rounded-4xl animate-pulse"></div>
        </div>
      </div>
    </Modal>
  );
};

export default ModalSkeleton;
