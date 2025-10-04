import React from 'react';

const VideoBackground = () => {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      >
        <source src="P:\Gamify\gamify\public\end-of-daylight.1920x1080.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* Optional: Add a dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black opacity-30"></div>
    </div>
  );
};

export default VideoBackground;