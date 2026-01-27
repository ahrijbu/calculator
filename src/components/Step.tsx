import React from "react";

type Props = {
  number: number | string;
  title: string;
  children?: React.ReactNode;
  right?: React.ReactNode;
};

export default function Step({ number, title, children, right }: Props) {
  return (
    <div className="rounded-xl p-4 shadow-[1px_0px_10px_rgba(0,0,0,0.5)] sm:rounded-2xl sm:shadow-[1px_0px_11px_rgba(0,0,0,0.55)] md:rounded-3xl md:p-9 md:shadow-[1px_0px_13px_rgba(0,0,0,0.65)] lg:rounded-4xl lg:p-10 lg:shadow-[1px_0px_15px_rgba(0,0,0,0.75)] xl:mt-10 xl:p-12.5 xl:shadow-[1px_0px_17px_rgba(0,0,0,0.85)]">
      <div className="flex gap-2 rounded-lg p-4 shadow-[0_8px_12px_rgba(0,0,0,0.25),0_-5px_12px_1px_rgba(0,0,0,0.25)] sm:rounded-xl sm:shadow-[0_9px_13px_rgba(0,0,0,0.28),0_-6px_13px_1.5px_rgba(0,0,0,0.28)] md:gap-3 md:rounded-2xl md:p-6 md:shadow-[0_10px_14px_rgba(0,0,0,0.35),0_-7px_14px_2px_rgba(0,0,0,0.35)] lg:gap-5 lg:rounded-3xl lg:p-8 lg:shadow-[0_11px_15px_rgba(0,0,0,0.40),0_-8px_15px_2px_rgba(0,0,0,0.40)] xl:gap-7.5 xl:rounded-4xl xl:p-10 xl:shadow-[0_12px_16px_rgba(0,0,0,0.45),0_-9px_16px_2.5px_rgba(0,0,0,0.45)]">
        <div>
          <div className="bg-primary/20 font-anton text-secondary hidden aspect-square w-10 items-center justify-center rounded-full text-[clamp(1rem,3.5vw,4rem)] md:flex md:w-18 lg:w-24 xl:w-28">
            {number}
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 font-anton text-secondary flex aspect-square w-10 items-center justify-center rounded-full text-[clamp(1rem,3.5vw,4rem)] md:hidden md:w-18 lg:w-24 xl:w-28">
              {number}
            </div>
            <h1 className="font-anton text-secondary text-[clamp(1rem,3.15vw,3.7rem)]">
              {title}
            </h1>
          </div>
          {children}
        </div>
        {right && <div className="ml-4 hidden md:block">{right}</div>}
      </div>
    </div>
  );
}
