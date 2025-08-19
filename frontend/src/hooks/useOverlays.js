import { useState, useEffect, useRef } from "react";
import {
  getOverlays,
  createOverlay,
  updateOverlay,
  deleteOverlay,
} from "../services/apiService";

export const useOverlays = () => {
  const [overlays, setOverlays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const pendingSavesRef = useRef({});
  const debounceTimerRef = useRef(null);

  const flushPendingSaves = async () => {
    const pending = pendingSavesRef.current;
    pendingSavesRef.current = {};
    const ids = Object.keys(pending);
    for (const id of ids) {
      try {
        await updateOverlay(id, pending[id]);
      } catch (e) {
        // ignore; next interaction can try again
        console.error("Failed to persist overlay position", e);
      }
    }
  };

  const scheduleFlush = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(flushPendingSaves, 400);
  };

  const fetchOverlays = async () => {
    try {
      setLoading(true);
      const data = await getOverlays();
      setOverlays(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch overlays");
      console.error("Error fetching overlays:", err);
    } finally {
      setLoading(false);
    }
  };

  const addOverlay = async (overlayData) => {
    try {
      setLoading(true);
      const newOverlay = await createOverlay(overlayData);
      if (newOverlay && newOverlay.id) {
        setOverlays((prev) => [...prev, newOverlay]);
        setError(null);
        return newOverlay;
      } else {
        throw new Error("Invalid overlay response from server");
      }
    } catch (err) {
      setError("Failed to create overlay");
      console.error("Error creating overlay:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editOverlay = async (id, updateData) => {
    try {
      setLoading(true);
      const updatedOverlay = await updateOverlay(id, updateData);
      if (updatedOverlay && updatedOverlay.id) {
        setOverlays((prev) =>
          prev.map((o) => (o.id === id ? updatedOverlay : o))
        );
        setError(null);
        return updatedOverlay;
      } else {
        throw new Error("Invalid update response from server");
      }
    } catch (err) {
      setError("Failed to update overlay");
      console.error("Error updating overlay:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeOverlay = async (id) => {
    try {
      setLoading(true);
      await deleteOverlay(id);
      // Remove from local state immediately after successful deletion
      setOverlays((prev) => prev.filter((o) => o.id !== id));
      setError(null);
    } catch (err) {
      setError("Failed to delete overlay");
      console.error("Error deleting overlay:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update overlay position/size (local + schedule persist)
  const updateOverlayPosition = (id, position) => {
    setOverlays((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...position } : o))
    );
    pendingSavesRef.current[id] = {
      ...(pendingSavesRef.current[id] || {}),
      ...position,
    };
    scheduleFlush();
  };

  useEffect(() => {
    fetchOverlays();
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  return {
    overlays,
    loading,
    error,
    addOverlay,
    editOverlay,
    removeOverlay,
    updateOverlayPosition,
    fetchOverlays,
  };
};
