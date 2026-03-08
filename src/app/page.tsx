"use client";

import { useState } from "react";

interface Video {
  channel: string;
  title: string;
  url: string;
  videoId: string;
  publishedAt?: string;
}

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetched, setLastFetched] = useState<string | null>(null);

  const fetchVideos = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/fetch-videos", { method: "POST" });
      const data = await res.json();

      if (data.success) {
        setVideos(data.videos);
        setLastFetched(new Date().toLocaleString("zh-TW"));
      } else {
        setError(data.error || "取得影片時發生錯誤");
      }
    } catch {
      setError("無法連線到伺服器，請稍後再試");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          📺 YouTube 訂閱影片 Dashboard
        </h1>
        <p className="text-gray-500">
          查看你的 YouTube 訂閱頻道在過去 24 小時內發布的最新影片
        </p>
      </div>

      {/* Action Bar */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={fetchVideos}
          disabled={loading}
          className="px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              正在取得影片...
            </span>
          ) : (
            "🔄 取得最新影片"
          )}
        </button>

        {lastFetched && (
          <span className="text-sm text-gray-400">
            上次更新：{lastFetched}
          </span>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          ❌ {error}
        </div>
      )}

      {/* Stats */}
      {videos.length > 0 && (
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-red-600">
              {videos.length}
            </div>
            <div className="text-sm text-gray-500">新影片數量</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-blue-600">
              {new Set(videos.map((v) => v.channel)).size}
            </div>
            <div className="text-sm text-gray-500">活躍頻道</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-green-600">24h</div>
            <div className="text-sm text-gray-500">時間範圍</div>
          </div>
        </div>
      )}

      {/* Video List */}
      {videos.length > 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  頻道
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  影片標題
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {videos.map((video, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-700 whitespace-nowrap">
                    {video.channel}
                  </td>
                  <td className="px-6 py-4">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {video.title}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !loading && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-4">📡</div>
            <p>點擊上方按鈕取得最新影片</p>
          </div>
        )
      )}
    </main>
  );
}
