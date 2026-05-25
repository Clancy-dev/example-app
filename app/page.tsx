import { Globe, LayoutDashboard, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <span className="mb-4 rounded-full border border-zinc-700 px-4 py-1 text-sm text-zinc-300">
          Modern Next.js Website
        </span>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight sm:text-6xl">
          Build Stunning Websites <br />
          With Next.js & Tailwind CSS
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-zinc-400">
          Create fast, modern, and responsive web applications with a clean UI,
          powerful performance, and scalable architecture.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200">
            Get Started
          </button>

          <button className="rounded-full border border-zinc-700 px-6 py-3 font-semibold transition hover:bg-zinc-900">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <LayoutDashboard className="mb-4 h-10 w-10 text-white" />

          <h2 className="mb-2 text-2xl font-semibold">Modern Dashboard</h2>

          <p className="text-zinc-400">
            Build beautiful admin dashboards and management systems with ease.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <Globe className="mb-4 h-10 w-10 text-white" />

          <h2 className="mb-2 text-2xl font-semibold">Fast Performance</h2>

          <p className="text-zinc-400">
            Optimized for speed, SEO, and smooth user experience across devices.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <ShieldCheck className="mb-4 h-10 w-10 text-white" />

          <h2 className="mb-2 text-2xl font-semibold">Secure & Scalable</h2>

          <p className="text-zinc-400">
            Build production-ready applications with secure and scalable
            architecture.
          </p>
        </div>
      </section>
    </div>
  );
}