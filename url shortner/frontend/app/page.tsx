'use client';

import { useState, useEffect } from 'react';

interface ShortenedUrl {
  id: string;
  long_url: string;
  short_url: string;
  created_at?: string;
}

export default function Home() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [urlHistory, setUrlHistory] = useState<ShortenedUrl[]>([]);
  const [copied, setCopied] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('urlHistory');
    if (saved) {
      try {
        setUrlHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history:', e);
      }
    }
  }, []);

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleShortenUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShortenedUrl(null);

    if (!originalUrl.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!isValidUrl(originalUrl)) {
      setError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:4000/api/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ originalUrl }),
      });

      if (!response.ok) {
        throw new Error('Failed to shorten URL');
      }

      const data = await response.json();
      setShortenedUrl(data.short_code);
      
      // Update history
      const newUrl = {
        id: data.id,
        long_url: data.long_url,
        short_url: data.short_code,
        created_at: new Date().toISOString(),
      };
      
      const updatedHistory = [newUrl, ...urlHistory];
      setUrlHistory(updatedHistory);
      localStorage.setItem('urlHistory', JSON.stringify(updatedHistory));
      
      setOriginalUrl('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClearHistory = () => {
    setUrlHistory([]);
    localStorage.removeItem('urlHistory');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">⚡</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            URL Shortener
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Shorten your long URLs instantly and share them easily
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
          <form onSubmit={handleShortenUrl} className="space-y-6">
            {/* Input Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                Enter Your URL
              </label>
              <div className="relative flex">
                <input
                  type="text"
                  value={originalUrl}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                  placeholder="https://example.com/very/long/url"
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-r-lg hover:from-blue-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? 'Shortening...' : 'Shorten'}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4">
                <p className="text-sm font-medium text-red-800 dark:text-red-300">
                  ❌ {error}
                </p>
              </div>
            )}

            {/* Success Message with Short URL */}
            {shortenedUrl && (
              <div className="rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-2">
                      ✅ URL Shortened Successfully!
                    </p>
                    <p className="text-lg font-mono font-semibold text-gray-900 dark:text-white break-all">
                      {`http://localhost/${shortenedUrl}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyToClipboard(`http://localhost/${shortenedUrl}`)}
                    className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* History Section */}
        {urlHistory.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Recent URLs
              </h2>
              <button
                onClick={handleClearHistory}
                className="text-sm px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors cursor-pointer"
              >
                Clear History
              </button>
            </div>

            <div className="space-y-3">
              {urlHistory.map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 min-w-max">
                    #{index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1 truncate">
                      Original: {item.long_url}
                    </p>
                    <p className="text-sm font-mono text-blue-600 dark:text-blue-400 break-all">
                      Shortened: {`http://localhost/${item.short_url}`}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCopyToClipboard(`http://localhost/${item.short_url}`)}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Instant
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get short URLs in seconds
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Easy to Copy
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              One-click copy to clipboard
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              History
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Keep track of shortened URLs
            </p>
          </div>
        </div>
      </div>
    </div>
           
      
  );
}
