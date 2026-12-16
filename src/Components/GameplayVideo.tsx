import React from "react";

const GameplayVideo = () => {
  return (
    <div className="video-section">
      <div className="section-heading">
        <span className="section-kicker">Gameplay Preview</span>
        <h2 className="p3-heading">Trailer</h2>
      </div>
      <div className="DemoVideoWrapper">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/RdMd5_-FYPQ?si=93_AHiz0-9ImiD8N"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default GameplayVideo;
