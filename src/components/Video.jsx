import { useRef } from "react";

export default function Video() {
  const videoRef = useRef(null);

  const handleStart = () => {
    videoRef.current.currentTime = 0;
    videoRef.current.play();
  };

  const handlePause = () => {
    videoRef.current.pause();
  };

  const handleContinue = () => {
    videoRef.current.play();
  };

  return (
    <div className="video">
      <video
        ref={videoRef}
        width="400"
        src="https://www.w3schools.com/html/mov_bbb.mp4"></video>

      <div>
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleContinue}>Continue</button>
      </div>
    </div>
  );
}