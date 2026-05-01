import { useRef } from "react";

export default function Photo() {
  const imgRef = useRef(null);

  const zoomIn = () => {
    imgRef.current.style.transform = "scale(1.3)";
    imgRef.current.style.transition = "0.3s ease";
  };

  const zoomOut = () => {
    imgRef.current.style.transform = "scale(1)";
  };

  return (
    <div className="photo">
      <img
        ref={imgRef}
        src="/react.png"
        alt="photo"
        onMouseEnter={zoomIn}
        onMouseLeave={zoomOut}
        style={{ width: "300px" }}
      />
    </div>
  );
}