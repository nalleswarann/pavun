import React, { useRef } from 'react';
import posterFilm2 from '../assets/new_banner_sarees/saree_temple_tissue_desktop.jpg';
import './SareeCinemaSection.css';

interface SareeCinemaSectionProps {
  onOpenCustomerCare?: () => void;
  onExploreCollection?: () => void;
}

export const SareeCinemaSection: React.FC<SareeCinemaSectionProps> = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  return (
    <section
      className="pavun-cinema"
      id="saree-cinema"
      aria-label="Saree Showcase Video"
    >
      <div className="pavun-cinema__video-wrap" onClick={togglePlay}>
        <video
          ref={videoRef}
          className="pavun-cinema__video"
          src="/videos/saree_film_2.mp4"
          poster={posterFilm2}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

export default SareeCinemaSection;
