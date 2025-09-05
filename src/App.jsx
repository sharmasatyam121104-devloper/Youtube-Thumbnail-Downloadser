import React, { useState } from "react";
import "remixicon/fonts/remixicon.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import getYouTubeID from "get-youtube-id";

const App = () => {
  const urlModel = [
    { width: 120, height: 90, filename: "default.jpg" },
    { width: 320, height: 180, filename: "mqdefault.jpg" },
    { width: 480, height: 360, filename: "hqdefault.jpg" },
    { width: 640, height: 480, filename: "sddefault.jpg" },
    { width: 1280, height: 720, filename: "maxresdefault.jpg" },
  ];

  const [url, setUrl] = useState("");
  const [thumb, setThumb] = useState([]);

  const fetchThumbnail = () => {
    const id = getYouTubeID(url);

    if (!id) {
      toast.error("❌ Invalid YouTube URL!", {
        position: "top-right",
        autoClose: 2000,
      });
      setThumb([]);
      return;
    }

    const model = urlModel.map((item) => ({
      ...item,
      url: `https://img.youtube.com/vi/${id}/${item.filename}`,
    }));

    setThumb(model);
    toast.success("✅ Thumbnails fetched successfully!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleDownload = (url, title) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = title || "thumbnail";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("🎉 Download started!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <div className="flex flex-col bg-gray-100 min-h-screen gap-3">
      {/* Heading */}
      <div className="flex justify-center mt-4">
        <h1 className="font-bold text-2xl sm:text-3xl text-center">
          🎥 YouTube Thumbnail Downloader
        </h1>
      </div>

      {/* Input + Button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchThumbnail();
        }}
        className="flex flex-col sm:flex-row justify-center items-center p-4 gap-2"
      >
        <input
          type="url"
          className="border rounded-lg sm:rounded-l-lg sm:rounded-r-none h-10 w-full sm:w-[400px] bg-white px-2"
          required
          placeholder="Enter YouTube Video URL..."
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          type="submit"
          className="rounded-lg sm:rounded-r-lg sm:rounded-l-none bg-indigo-600 h-10 text-white w-full sm:w-[120px] cursor-pointer hover:bg-cyan-500"
        >
          <i className="ri-download-fill mr-1"></i>Fetch
        </button>
      </form>

      {/* Grid Thumbnails */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 sm:px-12 lg:px-20">
        {thumb.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden"
          >
            <img
              src={item.url}
              alt={`${item.width}x${item.height}`}
              className="h-[200px] w-full object-cover"
            />
            <h2 className="bg-gray-200 p-3 text-center font-medium">
              {item.width}x{item.height}
            </h2>
            <button
              onClick={() => handleDownload(item.url, `thumb-${item.width}x${item.height}`)}
              className="bg-green-500 h-10 w-full cursor-pointer hover:bg-indigo-500 text-lg font-bold text-white"
            >
              <i className="ri-download-fill mr-1"></i> Download
            </button>
          </div>
        ))}
      </div>

      <ToastContainer />
      {/* Footer with GitHub link */}
<div className="flex justify-center items-center mt-10 mb-6">
  <a
    href="https://github.com/sharmasatyam121104-devloper" 
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 font-semibold"
  >
    <i className="ri-github-fill text-2xl"></i>
    Visit My GitHub
  </a>
</div>

    </div>
  );
};

export default App;
