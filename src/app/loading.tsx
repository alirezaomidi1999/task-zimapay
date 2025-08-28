import React from "react";

export default function Loading() {
  return (
    <div className="bg-white w-full h-full mb-7 shadow-sm rounded-2xl px-6">
      <div className="flex flex-col w-full min-h-screen">
        {/* Header */}
        <div className="flex gap-12 pb-28 pt-6">
          <div className="h-5 w-35 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="h-5 w-35 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="h-5 w-35 bg-gray3 rounded-4xl animate-pulse"></div>
          <div className="h-5 w-35 bg-gray3 rounded-4xl animate-pulse"></div>
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-12">
          {[...Array(6)].map((_, i) => (
            <React.Fragment key={i}>
              <div className="flex gap-12">
                <div
                  className="h-4 w-30 bg-gray3 rounded-4xl animate-pulse "
                ></div>
                <div
               
                  className="h-4 w-148.5 bg-gray3 rounded-4xl animate-pulse "
                ></div>
              </div>
              <div className="flex gap-12">
                <div
                  className="h-4 w-30 bg-gray3 rounded-4xl animate-pulse "
                ></div>
                <div
                  className="h-4 w-full bg-gray3 rounded-4xl animate-pulse "
                ></div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
