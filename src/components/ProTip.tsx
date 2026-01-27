import React from "react";

export default function ProTip({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-primary rounded-lg p-4 shadow-[0_8px_12px_rgba(0,0,0,0.20)] sm:rounded-xl sm:p-5 sm:shadow-[0_9px_13px_rgba(0,0,0,0.22)] md:rounded-2xl md:p-6 md:shadow-[0_10px_14px_rgba(0,0,0,0.25)] lg:rounded-3xl lg:p-7 lg:shadow-[0_11px_15px_rgba(0,0,0,0.27)] xl:rounded-4xl xl:p-8 xl:shadow-[0_12px_16px_rgba(0,0,0,0.30)]">
      <div className="flex items-start gap-2">
        <img
          className="w-4 md:w-6 lg:w-8 xl:w-10"
          src="/images/info.png"
          alt=""
        />
        <div className="font-montserrat text-base md:text-xl lg:text-2xl">
          {children}
        </div>
      </div>
    </div>
  );
}
