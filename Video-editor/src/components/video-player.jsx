import React from "react";

const BasicVideoPlayer = () => {
  return (
    <div style={{ margin: "20px" }}>
      <h2>Basic HTML5 Video Player</h2>

      <video
        src="https://ik.imagekit.io/lwp2inybl/todo%20list.mp4"
        // src="https://ik.imagekit.io/roadsidecoder/yt/example.mp4?tr=l-subtitles,i-yt/english.srt,l-end"
        width="1200"
        height="1080"
        controls
        poster="https://ik.imagekit.io/lwp2inybl/todo%20list.mp4/ik-thumbnail.jpg"
      >
      </video>
    </div>
  );
};

export default BasicVideoPlayer;