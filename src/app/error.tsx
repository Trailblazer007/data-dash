"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h2 className="text-xl font-semibold mb-4">Something went wrong</h2>
      <p className="mb-6 text-sm opacity-80">{error.message}</p>
      <button onClick={reset} className="px-4 py-2 bg-black text-white rounded">
        Try again
      </button>
    </div>
  );
}
