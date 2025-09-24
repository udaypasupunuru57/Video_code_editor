import React from "react";
import { Video, ImageKitProvider } from "@imagekit/react";

const ImageKitBasicPlayer = () => {
  return (
    <ImageKitProvider urlEndpoint="https://ik.imagekit.io/lwp2inybl">
      <div style={{ margin: "20px 0" }}>
        <h2>ImageKit Basic Video Player</h2>

        <Video
          src="https://ik.imagekit.io/lwp2inybl/todo%20list.mp4"
          controls
          width={1200}
          height={1080}
          transformation={[{ quality: 80 }, { format: "auto" }]}
          poster="https://ik.imagekit.io/lwp2inybl/todo%20list.mp4/ik-thumbnail.jpg?tr=w-800,h-450"
        />
      </div>
    </ImageKitProvider>
  );
};

export default ImageKitBasicPlayer;