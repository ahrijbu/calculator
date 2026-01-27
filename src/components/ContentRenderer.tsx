import React from "react";
import { ContentBlock, FeatureItemData } from "../types/blog";
import { FeatureItem } from "./FeatureList";
import ProTip from "./ProTip";

interface ContentRendererProps {
  content: ContentBlock[];
}

export default function ContentRenderer({ content }: ContentRendererProps) {
  return (
    <>
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="font-montserrat mt-2 rounded-lg bg-white p-3 text-base shadow-[0_8px_12px_rgba(0,0,0,0.20),0_-5px_12px_1px_rgba(0,0,0,0.20)] sm:rounded-xl sm:shadow-[0_9px_13px_rgba(0,0,0,0.22),0_-6px_13px_1.5px_rgba(0,0,0,0.22)] md:mt-4 md:rounded-2xl md:p-5 md:text-xl md:shadow-[0_10px_14px_rgba(0,0,0,0.25),0_-7px_14px_2px_rgba(0,0,0,0.25)] lg:mt-6 lg:rounded-3xl lg:p-7 lg:text-2xl lg:shadow-[0_11px_15px_rgba(0,0,0,0.27),0_-8px_15px_2px_rgba(0,0,0,0.27)] xl:mt-8 xl:rounded-4xl xl:p-9 xl:shadow-[0_12px_16px_rgba(0,0,0,0.30),0_-9px_16px_2.5px_rgba(0,0,0,0.30)]"
                dangerouslySetInnerHTML={{ __html: block.content || "" }}
              />
            );

          case "heading":
            return (
              <h1
                key={index}
                className="font-anton text-secondary mt-4 md:mt-8 lg:mt-12 xl:mt-14 xl:text-4xl"
              >
                {block.content}
              </h1>
            );

          case "image":
            return (
              <div key={index}>
                <img src={block.src} alt={block.alt || ""} />
              </div>
            );

          case "features":
            return (
              <div key={index}>
                {(block.items as FeatureItemData[])?.map((item, idx) => (
                  <FeatureItem key={idx}>
                    <>
                      <b className="text-primary">{item.title}:</b> {item.description}
                    </>
                  </FeatureItem>
                ))}
              </div>
            );

          case "protip":
            return (
              <div
                key={index}
                className="mt-4 drop-shadow-[0_8px_18px_rgba(0,0,0,0.25)] filter sm:drop-shadow-[0_9px_20px_rgba(0,0,0,0.28)] md:mt-6 md:drop-shadow-[0_10px_22px_rgba(0,0,0,0.32)] lg:mt-8 lg:drop-shadow-[0_11px_24px_rgba(0,0,0,0.35)] xl:mt-10 xl:drop-shadow-[0_12px_26px_rgba(0,0,0,0.38)]"
              >
                <ProTip>
                  <div dangerouslySetInnerHTML={{ __html: block.content || "" }} />
                </ProTip>
              </div>
            );

          case "list":
            return (
              <div
                key={index}
                className="font-montserrat mt-2 rounded-lg bg-white p-3 text-base shadow-[0_8px_12px_rgba(0,0,0,0.20),0_-5px_12px_1px_rgba(0,0,0,0.20)] sm:rounded-xl sm:shadow-[0_9px_13px_rgba(0,0,0,0.22),0_-6px_13px_1.5px_rgba(0,0,0,0.22)] md:mt-4 md:rounded-2xl md:p-5 md:text-xl md:shadow-[0_10px_14px_rgba(0,0,0,0.25),0_-7px_14px_2px_rgba(0,0,0,0.25)] lg:mt-6 lg:rounded-3xl lg:p-7 lg:text-2xl"
              >
                {block.heading && <p>{block.heading}</p>}
                <ul className="m-6 list-disc space-y-4 xl:mt-8">
                  {(block.items as string[])?.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-primary"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  ))}
                </ul>
              </div>
            );

          case "sections":
            return (
              <div key={index} className="flex flex-col gap-8 md:flex-row">
                <div className="w-full md:w-8/12">
                  <div className="font-montserrat mt-2 space-y-6 rounded-lg bg-white p-3 text-base shadow-[0_8px_12px_rgba(0,0,0,0.20),0_-5px_12px_1px_rgba(0,0,0,0.20)] sm:rounded-xl sm:shadow-[0_9px_13px_rgba(0,0,0,0.22),0_-6px_13px_1.5px_rgba(0,0,0,0.22)] md:mt-4 md:rounded-2xl md:p-5 md:text-xl md:shadow-[0_10px_14px_rgba(0,0,0,0.25),0_-7px_14px_2px_rgba(0,0,0,0.25)] lg:mt-6 lg:rounded-3xl lg:p-7 lg:text-2xl lg:shadow-[0_11px_15px_rgba(0,0,0,0.27),0_-8px_15px_2px_rgba(0,0,0,0.27)] xl:mt-8 xl:rounded-4xl xl:p-9 xl:shadow-[0_12px_16px_rgba(0,0,0,0.30),0_-9px_16px_2.5px_rgba(0,0,0,0.30)]">
                    {block.sections?.map((section, idx) => (
                      <React.Fragment key={idx}>
                        <div className="space-y-4">
                          <h1 className="text-secondary font-bold">
                            {section.title}
                          </h1>
                          <p>
                            <b className="text-primary">What It Is: </b>
                            {section.whatItIs}
                          </p>
                          <p>
                            <b className="text-primary">How to Do It: </b>
                            {section.howToDoIt}
                          </p>
                        </div>
                        {block.images && idx < block.images.length - 1 && (
                          <img
                            src={block.images[idx].src}
                            className={block.images[idx].className || "mx-auto md:hidden md:w-full"}
                            alt={block.images[idx].alt}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {block.images && block.images.length > 0 && (
                  <div className="mt-5 hidden w-full items-center justify-center md:flex md:w-4/12 md:flex-col">
                    {block.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img.src}
                        className="hidden w-1/2 md:block md:w-full"
                        alt={img.alt}
                      />
                    ))}
                  </div>
                )}
              </div>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
