import { useState } from "react";
import { Rnd } from "react-rnd";

const OverlayItem = ({ overlay, onUpdate, onDelete, containerRef }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(overlay.content);

  const container = containerRef?.current;
  const cw = container?.offsetWidth || 800;
  const ch = container?.offsetHeight || 450;

  // convert % → px for rendering
  const pxX = overlay.x * cw;
  const pxY = overlay.y * ch;
  const pxW = overlay.width * cw;
  const pxH = overlay.height * ch;

  const handleDragStop = (e, d) => {
    // Calculate raw percentage
    let newX = d.x / cw;
    let newY = d.y / ch;

    const currentWidth = overlay.width;
    const currentHeight = overlay.height;
    newX = Math.max(0, Math.min(newX, 1 - currentWidth));
    newY = Math.max(0, Math.min(newY, 1 - currentHeight));

    onUpdate(overlay.id, {
      x: newX,
      y: newY,
    });
  };

  const handleResizeStop = (e, direction, ref, delta, position) => {
    const newWidth = parseInt(ref.style.width, 10) / cw;
    const newHeight = parseInt(ref.style.height, 10) / ch;

    let newX = position.x / cw;
    let newY = position.y / ch;

    newX = Math.max(0, Math.min(newX, 1 - newWidth));
    newY = Math.max(0, Math.min(newY, 1 - newHeight));

    onUpdate(overlay.id, {
      width: newWidth,
      height: newHeight,
      x: newX,
      y: newY,
    });
  };

  const handleSaveEdit = () => {
    onUpdate(overlay.id, { content: editContent });
    setIsEditing(false);
  };

  const renderOverlayContent = () => {
    if (overlay.type === "text") {
      if (isEditing) {
        return (
          <div className="flex flex-col space-y-2 bg-black/70 p-2 rounded w-full h-full">
            <input
              type="text"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="px-2 py-1 text-sm border rounded bg-white text-black"
              autoFocus
              onClick={(e) => e.stopPropagation()} // Prevent drag from starting when clicking input
            />
            <div className="flex space-x-2">
              <button
                onClick={handleSaveEdit}
                className="px-2 py-1 text-xs bg-green-500 text-white rounded"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-2 py-1 text-xs bg-gray-500 text-white rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        );
      }
      return (
        <div className="text-white text-center font-bold text-lg p-2">
          {overlay.content}
        </div>
      );
    }

    if (overlay.type === "image") {
      return (
        <img
          src={overlay.content}
          alt="Overlay"
          className="w-full h-full object-contain pointer-events-none" // Kept pointer-events-none here to ensure drag works on the image itself
        />
      );
    }
    return null;
  };

  return (
    <Rnd
      position={{ x: pxX, y: pxY }}
      size={{ width: pxW, height: pxH }}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      minWidth={50}
      minHeight={30}
      bounds="parent"
      className="pointer-events-auto" // <-- KEY FIX 1
    >
      <div className="relative w-full h-full border-2 border-dashed border-transparent hover:border-blue-400 group">
        {/* Content */}
        <div className="w-full h-full flex items-center justify-center">
          {renderOverlayContent()}
        </div>

        {/* Buttons */}
        <div className="absolute -top-8 right-0 bg-gray-800 text-white rounded px-2 py-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1 z-10">
          {!isEditing && overlay.type === "text" && (
            <button
              onClick={() => setIsEditing(true)}
              className="hover:text-blue-400"
              title="Edit"
            >
              ✏️
            </button>
          )}
          <button
            onClick={() => onDelete(overlay.id)}
            className="hover:text-red-400"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </Rnd>
  );
};

export default OverlayItem;
