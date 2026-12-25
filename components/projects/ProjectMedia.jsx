"use client";

import React from "react";

const VIDEO_EXT_REGEX = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;

/**
 * Renders a looping, muted inline video when a project specifies `video`
 * (or a video URL in `image`/`imageUrl`), otherwise renders the project image.
 */
export default function ProjectMedia({
  project,
  className = "w-full h-full object-cover",
}) {
  const imageSrc = project?.image || project?.imageUrl || "";
  const videoSrc =
    project?.video || (VIDEO_EXT_REGEX.test(imageSrc) ? imageSrc : "");

  if (videoSrc) {
    const posterSrc =
      project?.poster || (VIDEO_EXT_REGEX.test(imageSrc) ? "" : imageSrc);

    return (
      <video
        src={videoSrc}
        poster={posterSrc || undefined}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-label={project?.title || "Project preview video"}
        onEnded={(e) => {
          e.currentTarget.currentTime = 0;
          e.currentTarget.play().catch(() => {});
        }}
        className={className}
      />
    );
  }

  return <img src={imageSrc} alt={project?.title || "Project"} className={className} />;
}
