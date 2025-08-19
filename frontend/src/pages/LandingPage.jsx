import { useState } from "react";
import VideoPlayerContainer from "../features/video/VideoPlayerContainer";
import OverlayManager from "../features/overlays/OverlayManager";
import { OverlayProvider } from "../context/OverlayContext";

const LandingPage = () => {
  const [streamUrl, setStreamUrl] = useState(
    "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
  );
  const [inputUrl, setInputUrl] = useState("");

  const handleStreamSubmit = (e) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      setStreamUrl(inputUrl.trim());
    }
  };

  const handleDemoStream = () => {
    setStreamUrl("https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8");
    setInputUrl("https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Livestream Overlay App
              </h1>
              <p className="text-gray-600 mt-1">
                Professional streaming with dynamic overlays
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <OverlayProvider>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Video Player Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Live Stream Player
                  </h2>

                  {/* Stream URL Input */}
                  <form
                    onSubmit={handleStreamSubmit}
                    className="flex space-x-3 mb-4"
                  >
                    <input
                      type="url"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      placeholder="Enter RTSP/HLS stream URL..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                    >
                      Load Stream
                    </button>
                  </form>

                  {/* Demo Stream Button */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handleDemoStream}
                      className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                    >
                      Use Demo Stream
                    </button>
                    <span className="text-sm text-gray-500">
                      Current:{" "}
                      {streamUrl.length > 50
                        ? `${streamUrl.substring(0, 50)}...`
                        : streamUrl}
                    </span>
                  </div>
                </div>

                {/* Video Player */}
                <VideoPlayerContainer streamUrl={streamUrl} />
              </div>
            </div>

            {/* Overlay Manager Section */}
            <div className="lg:col-span-1">
              <OverlayManager />
            </div>
          </div>
        </OverlayProvider>

        {/* Features Info */}
        <div className="mt-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">🎥</div>
              <h4 className="font-medium text-gray-900">HLS Streaming</h4>
              <p className="text-sm text-gray-600">
                Support for HLS streams with low latency
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📝</div>
              <h4 className="font-medium text-gray-900">Text Overlays</h4>
              <p className="text-sm text-gray-600">
                Add dynamic text overlays to your stream
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🖼️</div>
              <h4 className="font-medium text-gray-900">Image Overlays</h4>
              <p className="text-sm text-gray-600">
                Upload and position logo overlays
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
