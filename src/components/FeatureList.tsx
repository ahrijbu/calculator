import React from "react";

export function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-2 flex items-center gap-4 rounded-lg p-5 shadow-[0_0_10px_rgba(0,0,0,0.20)] sm:shadow-[0_0_12px_rgba(0,0,0,0.22)] md:mt-4 md:rounded-xl md:shadow-[0_0_14px_rgba(0,0,0,0.25)] lg:mt-6 lg:rounded-2xl lg:shadow-[0_0_16px_rgba(0,0,0,0.27)] xl:mt-9 xl:rounded-3xl xl:shadow-[0_0_18px_rgba(0,0,0,0.30)]">
      <img
        src="/images/arrow.png"
        className="w-4 md:w-6 lg:w-8 xl:w-10"
        alt="arrow"
      />
      <div className="font-montserrat text-base md:text-xl lg:text-2xl">
        {children}
      </div>
    </div>
  );
}
