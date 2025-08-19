import { useState } from "react";
import OverlayForm from "../../components/OverlayForm";
import OverlayList from "../../components/OverlayList";
import { useOverlayContext } from "../../context/OverlayContext";

const OverlayManager = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingOverlay, setEditingOverlay] = useState(null);
  const { overlays, loading, error, addOverlay, editOverlay, removeOverlay } =
    useOverlayContext();

  const handleAddOverlay = async (overlayData) => {
    try {
      await addOverlay(overlayData);
      setShowForm(false);
    } catch (error) {
      console.error("Failed to add overlay:", error);
    }
  };

  const handleEditOverlay = (overlay) => {
    setEditingOverlay(overlay);
    setShowForm(true);
  };

  const handleUpdateOverlay = async (overlayData) => {
    try {
      await editOverlay(editingOverlay.id, overlayData);
      setEditingOverlay(null);
      setShowForm(false);
    } catch (error) {
      console.error("Failed to update overlay:", error);
    }
  };

  const handleDeleteOverlay = async (id) => {
    try {
      await removeOverlay(id);
    } catch (error) {
      console.error("Failed to delete overlay:", error);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingOverlay(null);
  };

  const handleFormSubmit = (overlayData) => {
    if (editingOverlay) {
      handleUpdateOverlay(overlayData);
    } else {
      handleAddOverlay(overlayData);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <h2 className="text-2xl font-bold text-gray-900">Overlay Manager</h2>
        </div>
        <div className="flex">
          <button
            onClick={() => setShowForm(true)}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + Add Overlay
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Overlay List */}
      <OverlayList
        overlays={overlays}
        onEdit={handleEditOverlay}
        onDelete={handleDeleteOverlay}
        onSelect={() => {}}
        loading={loading}
      />

      {/* Add/Edit Overlay Form */}
      {showForm && (
        <OverlayForm
          overlay={editingOverlay}
          onAddOverlay={handleFormSubmit}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default OverlayManager;
