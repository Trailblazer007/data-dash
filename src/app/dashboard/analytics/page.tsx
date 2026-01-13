export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-sm text-gray-500">Active Users</p>
          <p className="text-2xl font-bold">1,284</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-sm text-gray-500">Conversion Rate</p>
          <p className="text-2xl font-bold">3.4%</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p className="text-sm text-gray-500">Avg. Session</p>
          <p className="text-2xl font-bold">4m 12s</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
        <h2 className="font-semibold mb-2">Traffic Overview</h2>
        <p className="text-sm text-gray-500">
          This page shows high level engagement and conversion metrics. In a
          real SaaS, this data would be sourced from analytics providers such as
          Mixpanel or Google Analytics.
        </p>
      </div>
    </div>
  );
}
