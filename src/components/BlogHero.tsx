import React from "react";

interface BlogHeroProps {
  bannerImage: string;
  title: string;
  authorName: string;
  authorAvatar: string;
}

export default function BlogHero({
  bannerImage,
  title,
  authorName,
  authorAvatar,
}: BlogHeroProps) {
  return (
    <div className="mb-8">
      <img
        src={bannerImage}
        alt="Blog banner"
        className="w-full rounded-lg object-cover"
      />
      <h1 className="font-anton text-secondary mt-4 text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h1>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={authorAvatar}
          alt={authorName}
          className="h-12 w-12 rounded-full"
        />
        <span className="font-montserrat text-lg">{authorName}</span>
      </div>
    </div>
  );
}
