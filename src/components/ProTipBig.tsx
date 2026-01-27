import React from "react";

export default function ProTipBig({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-primary container mx-auto mt-4 max-w-7xl rounded-lg p-4 md:mt-6 md:rounded-xl md:p-5 lg:mt-8 lg:rounded-2xl lg:p-7 xl:mt-10 xl:rounded-3xl xl:p-10">
      <div className="drop-shadow-[2px_-3px_6px_rgba(0,0,0,0.3),-1px_1px_4px_rgba(0,0,0,0.25)] filter sm:drop-shadow-[3px_-4px_8px_rgba(0,0,0,0.35),-2px_2px_6px_rgba(0,0,0,0.3)] md:drop-shadow-[4px_-6px_10px_rgba(0,0,0,0.3),6px_5px_10px_rgba(0,0,0,0.3),-2px_1px_14px_rgba(0,0,0,0.12)] lg:drop-shadow-[5px_-8px_12px_rgba(0,0,0,0.3),8px_7px_12px_rgba(0,0,0,0.3),-3px_2px_17.9px_rgba(0,0,0,0.15),-7px_5px_4px_rgba(0,0,0,0.25),-4px_-6px_4px_rgba(0,0,0,0.20)]">
        <div className="flex items-start gap-2 rounded-lg bg-white p-4 [clip-path:polygon(0_0,100%_0,100%_80%,82%_100%,0_100%)] sm:rounded-xl sm:p-6 md:[clip-path:polygon(0_0,100%_0,100%_72%,92%_100%,0_100%)] lg:rounded-2xl lg:p-8 xl:rounded-3xl xl:p-10.5">
          <img
            className="w-4 md:w-6 lg:w-8 xl:w-10"
            src="/images/info.png"
            alt=""
          />

          <div className="font-montserrat text-[clamp(1rem,2vw,2rem)] lg:text-2xl">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
