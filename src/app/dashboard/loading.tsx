export default function Loading() {
  return (
    <div className="p-8">
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-40 bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-24 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-24 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-24 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
        <div className="h-64 bg-gray-300 dark:bg-gray-700 rounded mt-6" />
      </div>
    </div>
  );
}
