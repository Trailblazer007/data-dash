import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation Header */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10  rounded-lg flex items-center justify-center text-white font-bold">
            <Image
              src={"/dashboard-svgrepo-com.svg"}
              width={40}
              height={40}
              alt="Logo"
            ></Image>
          </div>
          <span className="text-xl font-bold tracking-tight">DataDash</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Log in
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center mt-32 px-4 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
          Manage your users and <span className="text-blue-600">data</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl">
          The all-in-one dashboard for modern SaaS teams. Track growth, manage
          permissions, and visualize data in real-time.
        </p>
        <div className="mt-10">
          <a
            href="/login"
            className="group text-sm font-semibold leading-6 text-slate-900 hover:text-blue-600 transition-colors duration-200"
          >
            Go to Dashboard
            <span
              className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
