import { useState } from "react";

const OverlayForm = ({ onAddOverlay, onClose }) => {
  const [overlayType, setOverlayType] = useState("text");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (overlayType === "text" && !content.trim()) {
      alert("Please enter text content");
      return;
    }
    if (overlayType === "image" && !imageFile) {
      alert("Please select an image");
      return;
    }

    // Save default as percentages
    const overlayData = {
      type: overlayType,
      content: overlayType === "text" ? content : imagePreview,
      x: 0.1, // 10% from left
      y: 0.1, // 10% from top
      width: overlayType === "text" ? 0.25 : 0.2, // 25% / 20% of container width
      height: overlayType === "text" ? 0.1 : 0.15, // relative height
    };

    onAddOverlay(overlayData);
    handleClose();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleClose = () => {
    setContent("");
    setImageFile(null);
    setImagePreview("");
    setOverlayType("text");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-full mx-4">
        {/* header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Add New Overlay
          </h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✖
          </button>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Overlay Type
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="text"
                  checked={overlayType === "text"}
                  onChange={(e) => setOverlayType(e.target.value)}
                  className="mr-2"
                />
                Text
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="image"
                  checked={overlayType === "image"}
                  onChange={(e) => setOverlayType(e.target.value)}
                  className="mr-2"
                />
                Image
              </label>
            </div>
          </div>

          {/* Content */}
          {overlayType === "text" ? (
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter overlay text..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="mt-2 w-20 h-20 object-cover rounded border"
                />
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm bg-gray-200 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md"
            >
              Add Overlay
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OverlayForm;
