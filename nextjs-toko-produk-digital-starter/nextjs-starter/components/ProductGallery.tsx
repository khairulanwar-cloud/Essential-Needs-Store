"use client";

import { useState } from "react";
import Image from "next/image";
import { extractYouTubeId, getYouTubeThumbnail, getYouTubeEmbedUrl } from "@/lib/youtube";

interface ProductGalleryProps {
  imageUrl: string;
  galleryUrls: string[];
  productName: string;
  videoUrl?: string; // ADD THIS
}

export default function ProductGallery({
  imageUrl,
  galleryUrls,
  productName,
  videoUrl,
}: ProductGalleryProps) {
  const videoId = videoUrl ? extractYouTubeId(videoUrl) : null;
  const allImages = [imageUrl, ...galleryUrls].filter(Boolean).slice(0, 3);
  
  const [selectedImage, setSelectedImage] = useState(allImages[0]);
  const [showVideo, setShowVideo] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  if (allImages.length === 0) {
    return (
      <div className="bg-surface-container rounded-2xl aspect-[4/3] border border-outline-variant/30 flex items-center justify-center">
        <span className="material-symbols-outlined text-outline text-5xl">image</span>
      </div>
    );
  }

  return (
    <div>
      {/* MAIN DISPLAY AREA */}
      {showVideo && videoId ? (
        <div className="w-full rounded-2xl overflow-hidden bg-black aspect-video">
          <iframe
            src={getYouTubeEmbedUrl(videoId)}
            title={productName}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      ) : (
        <div className="w-full rounded-2xl overflow-hidden bg-surface-container">
          <Image
            src={selectedImage}
            alt={productName}
            width={1200}
            height={1200}
            unoptimized
            className="w-full h-auto block"
          />
        </div>
      )}

      {/* THUMBNAIL ROW */}
      <div className="grid grid-cols-3 gap-3 mt-3">
        {/* IMAGE THUMBNAILS */}
        {allImages.map((img, i) => (
          <div
            key={i}
            onClick={() => {
              setSelectedImage(img);
              setShowVideo(false);
            }}
            className={`rounded-xl overflow-hidden cursor-pointer border-2 transition-colors aspect-[4/3] ${
              !showVideo && selectedImage === img
                ? "border-secondary"
                : "border-outline-variant/30 hover:border-secondary/50"
            }`}
          >
            <Image
              src={img}
              alt=""
              width={300}
              height={300}
              unoptimized
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* VIDEO THUMBNAIL — only if videoId exists */}
        {videoId && (
          <div
            onClick={() => setShowVideo(true)}
            className={`rounded-xl overflow-hidden cursor-pointer border-2 transition-colors aspect-[4/3] relative group ${
              showVideo
                ? "border-secondary"
                : "border-outline-variant/30 hover:border-secondary/50"
            }`}
          >
            {/* YouTube thumbnail as background */}
            {thumbError ? (
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant text-3xl">play_circle</span>
              </div>
            ) : (
              <Image
                src={getYouTubeThumbnail(videoId)}
                alt="Video preview"
                width={300}
                height={300}
                unoptimized
                className="w-full h-full object-cover"
                onError={() => setThumbError(true)}
              />
            )}

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span
                  className="material-symbols-outlined text-on-surface text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </div>
            </div>

            {/* "VIDEO" label */}
            <div className="absolute bottom-2 left-2">
              <span className="font-label-caps text-label-caps text-white bg-black/60 px-2 py-0.5 rounded-md text-[10px]">
                VIDEO
              </span>
            </div>
          </div>
        )}

        {/* EMPTY PLACEHOLDER SLOTS */}
        {(() => {
          const filled = allImages.length + (videoId ? 1 : 0);
          const empty = Math.max(0, 3 - filled);
          return Array.from({ length: empty }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="rounded-xl bg-surface-container-low border border-outline-variant/20 aspect-[4/3]"
            />
          ));
        })()}
      </div>
    </div>
  );
}
