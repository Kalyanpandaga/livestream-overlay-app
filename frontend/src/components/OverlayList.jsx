import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useState } from "react";

const OverlayList = ({
  overlays,
  onEdit,
  onDelete,
  onSelect,
  loading = false,
}) => {
  const [selectedOverlay, setSelectedOverlay] = useState(null);

  const handleSelect = (overlay) => {
    setSelectedOverlay(overlay.id);
    onSelect(overlay);
  };

  const handleEdit = (overlay) => {
    onEdit(overlay);
  };

  const handleDelete = (overlay) => {
    if (
      window.confirm(
        `Are you sure you want to delete this ${overlay.type} overlay?`
      )
    ) {
      onDelete(overlay.id);
      if (selectedOverlay === overlay.id) {
        setSelectedOverlay(null);
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p>Loading overlays...</p>
      </div>
    );
  }

  if (overlays.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="text-4xl mb-2">📺</div>
        <p>No overlays yet</p>
        <p className="text-sm">Create your first overlay to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Saved Overlays ({overlays.length})
      </h3>

      {overlays.map((overlay) => (
        <div
          key={overlay.id}
          className={`p-4 border rounded-lg cursor-pointer transition-all ${
            selectedOverlay === overlay.id
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
          }`}
          onClick={() => handleSelect(overlay)}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    overlay.type === "text"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {overlay.type}
                </span>
                <span className="text-sm text-gray-500">
                  {overlay.width?.toFixed(2)} × {overlay.height?.toFixed(2)}
                </span>
              </div>

              <div className="text-sm text-gray-900">
                {overlay.type === "text" ? (
                  <span className="font-medium">{overlay.content}</span>
                ) : (
                  <div className="flex items-center space-x-2">
                    <img
                      src={overlay.content}
                      alt="Overlay"
                      className="w-8 h-8 object-cover rounded border"
                    />
                    <span className="text-gray-600">Image overlay</span>
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500 mt-1">
                Position: ({overlay.x?.toFixed(2)}, {overlay.y?.toFixed(2)})
              </div>
            </div>

            <div className="flex space-x-2 ml-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(overlay);
                }}
                className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="Edit overlay"
              >
                <FiEdit className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(overlay);
                }}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Delete overlay"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OverlayList;
