import React from "react";

export default function SidebarSkeleton() {
  return (
    <div className="flex flex-col gap-16 pt-12 px-4 h-screen">
      <div className="bg-gray3 w-35 h-5 rounded-4xl  animate-pulse"></div>
      {[...Array(4)].map((_,i) => (
        <React.Fragment key={i}>
          <div className="flex gap-2">
            <div className="bg-gray3 w-7.5 h-5 rounded-4xl animate-pulse"></div>
            <div className="bg-gray3 w-35 h-5 rounded-4xl  animate-pulse"></div>
          </div>
          <div className="flex gap-2">
            <div className="bg-gray3 w-7.5 h-5 rounded-4xl  animate-pulse"></div>
            <div className="bg-gray3 w-42.5 h-5 rounded-4xl  animate-pulse"></div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
