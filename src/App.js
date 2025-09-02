import "./styles.css";
import { useState } from "react";

const videos = {
  deer: "https://s3.amazonaws.com/codecademy-content/courses/React/react_video-fast.mp4",
  snail:
    "https://s3.amazonaws.com/codecademy-content/courses/React/react_video-slow.mp4",
  cat: "https://s3.amazonaws.com/codecademy-content/courses/React/react_video-cute.mp4",
  spider:
    "https://s3.amazonaws.com/codecademy-content/courses/React/react_video-eek.mp4",
};

const videoNames = Object.keys(videos);
export default function App() {
  const [videoSrc, setVideoSrc] = useState(videos.spider);

  function handleSelectVideo(video) {
    const v = videos[video];
    setVideoSrc(v);
  }
  return (
    <div>
      <h1>Video Player</h1>
      <Menu onSelectVideo={handleSelectVideo} videoNames={videoNames} />
      <Video videoSrc={videoSrc} />
    </div>
  );
}
function Menu({ onSelectVideo, videoNames }) {
  return (
    <form onClick={(e) => onSelectVideo(e.target.value)}>
      {videoNames.map((value, i) => (
        <div className="video-input">
          <input type="radio" name="src" key={i} value={value} />
          {value}
        </div>
      ))}
    </form>
  );
}
function Video({ videoSrc }) {
  return (
    <div>
      <video loop controls autostart="true" autoPlay muted src={videoSrc} />
    </div>
  );
}
