'use client';

import './globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <div className="p-8 text-center">
          <h1 className="text-3xl font-bold">404 - Page Not Found</h1>

          <p className="my-6 text-gray-600">
            The page you are looking for does not exist. Please check the URL and try again.
          </p>

          <button
            onClick={() => (window.location.href = '/')}
            className="inline-block text-blue-600 hover:underline"
          >
            ← Back to Pokédex
          </button>
        </div>
      </body>
    </html>
  );
}
