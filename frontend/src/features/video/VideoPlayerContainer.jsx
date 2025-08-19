import { useRef } from "react";
import VideoPlayer from "../../components/VideoPlayer";
import OverlayItem from "../../components/OverlayItem";
import { useOverlayContext } from "../../context/OverlayContext";

const VideoPlayerContainer = ({ streamUrl }) => {
  const { overlays, updateOverlayPosition, removeOverlay, editOverlay } =
    useOverlayContext();

  const containerRef = useRef(null);

  const handleOverlayUpdate = (id, data) => {
    if (data.x !== undefined || data.y !== undefined) {
      updateOverlayPosition(id, data);
    } else {
      editOverlay(id, data);
    }
  };

  return (
    <div className="w-full">
      <div ref={containerRef} className="relative w-full h-full">
        <VideoPlayer streamUrl={streamUrl}>
          {overlays.map((overlay) => (
            <OverlayItem
              key={overlay.id}
              overlay={overlay}
              containerRef={containerRef}
              onUpdate={handleOverlayUpdate}
              onDelete={removeOverlay}
            />
          ))}
        </VideoPlayer>
      </div>
    </div>
  );
};

export default VideoPlayerContainer;
