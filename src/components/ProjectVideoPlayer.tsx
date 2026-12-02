'use client';

import { useEffect, useRef, useState } from 'react';

interface ProjectVideoPlayerProps {
  videoSrc: string;
}

export default function ProjectVideoPlayer({ videoSrc }: ProjectVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isTilted, setIsTilted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            if (error.name !== 'AbortError') {
              console.error('Video play failed:', error);
            }
          });
        }
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="project-right-col">
      <div className={`project-video-wrapper ${isTilted ? 'tilted' : ''}`}>
        <button
          type="button"
          className={`project-tilt-btn ${isTilted ? 'active' : ''}`}
          aria-label={isTilted ? 'Normal View' : 'Tilt Video'}
          title={isTilted ? 'Normal View' : 'Tilt Video'}
          aria-pressed={isTilted}
          onClick={() => setIsTilted((prev) => !prev)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
        </button>
        <video
          ref={videoRef}
          controls
          loop
          muted
          playsInline
          preload="metadata"
          className="project-video"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
